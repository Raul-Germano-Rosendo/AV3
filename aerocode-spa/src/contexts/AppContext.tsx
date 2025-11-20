import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { Aeronave } from '../models/Aeronave.ts';
import { Peca } from '../models/Peca.ts';
import { Etapa } from '../models/Etapa.ts';
import { Funcionario } from '../models/Funcionario.ts';
import { Teste } from '../models/Teste.ts';
import { TipoAeronave } from '../enums/TipoAeronave.ts';
import { TipoPeca } from '../enums/TipoPeca.ts';
import { StatusPeca } from '../enums/StatusPeca.ts';

interface AppContextType {
  aeronaves: Aeronave[];
  pecas: Peca[];
  etapas: Etapa[];
  funcionarios: Funcionario[];
  testes: Teste[];
  addAeronave: (aeronave: Aeronave) => Promise<void>;
  addPeca: (peca: Peca) => Promise<void>;
  addEtapa: (etapa: Etapa) => void;
  addFuncionario: (funcionario: Funcionario) => void;
  addTeste: (teste: Teste) => void;
  saveData: () => void;
  loadData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [aeronaves, setAeronaves] = useState<Aeronave[]>([]);
  const [pecas, setPecas] = useState<Peca[]>([]);
  const [etapas, setEtapas] = useState<Etapa[]>([]);
  const [funcionarios, setFuncionarios] = useState<Funcionario[]>([]);
  const [testes, setTestes] = useState<Teste[]>([]);

  const addAeronave = (aeronave: Aeronave) => {
    ;(async () => {
      try {
        const resp = await fetch('http://localhost:3333/aeronaves', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ codigo: aeronave.codigo, modelo: aeronave.modelo, tipo: aeronave.tipo, capacidade: aeronave.capacidade, alcance: aeronave.alcance })
        })
        if (!resp.ok) throw new Error('Failed to create aeronave')
        const data = await resp.json()
        const created = new Aeronave(data.codigo ?? aeronave.codigo, data.modelo ?? aeronave.modelo, aeronave.tipo ?? TipoAeronave.COMERCIAL, data.capacidade ?? aeronave.capacidade, data.alcance ?? aeronave.alcance)
        setAeronaves(prev => [...prev, created])
      } catch (err) {
        // fallback to local state if backend unavailable
        setAeronaves(prev => [...prev, aeronave])
      }
    })()
  };

  const addPeca = (peca: Peca) => {
    ;(async () => {
      try {
        const resp = await fetch('http://localhost:3333/pecas', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ nome: peca.nome, tipo: peca.tipo, fornecedor: peca.fornecedor, status: peca.status })
        })
        if (!resp.ok) throw new Error('Failed to create peca')
        const data = await resp.json()
        const created = new Peca(data.nome ?? peca.nome, peca.tipo ?? TipoPeca.NACIONAL, data.fornecedor ?? peca.fornecedor, data.status ?? peca.status)
        setPecas(prev => [...prev, created])
      } catch (err) {
        setPecas(prev => [...prev, peca])
      }
    })()
  };

  const addEtapa = (etapa: Etapa) => {
    setEtapas(prev => [...prev, etapa]);
  };

  const addFuncionario = (funcionario: Funcionario) => {
    setFuncionarios(prev => [...prev, funcionario]);
  };

  const addTeste = (teste: Teste) => {
    setTestes(prev => [...prev, teste]);
  };

  const saveData = useCallback(() => {
    // Keep saveData available as manual fallback (no automatic cloud save here)
    localStorage.setItem('aeronaves', JSON.stringify(aeronaves.map(a => a.salvar())));
    localStorage.setItem('pecas', JSON.stringify(pecas.map(p => p.salvar())));
    localStorage.setItem('etapas', JSON.stringify(etapas.map(e => e.salvar())));
    localStorage.setItem('funcionarios', JSON.stringify(funcionarios.map(f => f.salvar())));
    localStorage.setItem('testes', JSON.stringify(testes.map(t => t.salvar())));
  }, [aeronaves, pecas, etapas, funcionarios, testes]);

  const loadData = () => {
    // Try loading from backend first, fallback to localStorage
    (async () => {
      try {
        const respA = await fetch('http://localhost:3333/aeronaves')
        if (respA.ok) {
          const list = await respA.json()
          const loaded = list.map((a: any) => {
            const aeronave = new Aeronave(a.codigo ?? a.serial ?? '', a.modelo ?? a.model ?? '', (a.tipo as TipoAeronave) ?? TipoAeronave.COMERCIAL, a.capacidade ?? 0, a.alcance ?? 0)
            if (Array.isArray(a.pecas)) {
              aeronave.pecas = a.pecas.map((p: any) => new Peca(p.nome ?? p.name ?? '', (p.tipo as TipoPeca) ?? TipoPeca.NACIONAL, p.fornecedor ?? p.description ?? '', (p.status as StatusPeca) ?? StatusPeca.EM_PRODUCAO))
            }
            return aeronave
          })
          setAeronaves(loaded)
        } else {
          throw new Error('aeronaves fetch failed')
        }

        const respP = await fetch('http://localhost:3333/pecas')
        if (respP.ok) {
          const listP = await respP.json()
          const loadedP = listP.map((p: any) => new Peca(p.nome ?? p.name ?? '', (p.tipo as TipoPeca) ?? TipoPeca.NACIONAL, p.fornecedor ?? p.description ?? '', (p.status as StatusPeca) ?? StatusPeca.EM_PRODUCAO))
          setPecas(loadedP)
        } else {
          throw new Error('pecas fetch failed')
        }
      } catch (err) {
        // fallback to localStorage if backend unavailable
        const aeronavesData = localStorage.getItem('aeronaves');
        if (aeronavesData) {
          const loadedAeronaves = JSON.parse(aeronavesData).map((data: string) => Aeronave.carregar(data));
          setAeronaves(loadedAeronaves);
        }
        const pecasData = localStorage.getItem('pecas');
        if (pecasData) {
          const loadedPecas = JSON.parse(pecasData).map((data: string) => Peca.carregar(data));
          setPecas(loadedPecas);
        }
        const etapasData = localStorage.getItem('etapas');
        if (etapasData) {
          const loadedEtapas = JSON.parse(etapasData).map((data: string) => Etapa.carregar(data));
          setEtapas(loadedEtapas);
        }
        const funcionariosData = localStorage.getItem('funcionarios');
        if (funcionariosData) {
          const loadedFuncionarios = JSON.parse(funcionariosData).map((data: string) => Funcionario.carregar(data));
          setFuncionarios(loadedFuncionarios);
        }
        const testesData = localStorage.getItem('testes');
        if (testesData) {
          const loadedTestes = JSON.parse(testesData).map((data: string) => Teste.carregar(data));
          setTestes(loadedTestes);
        }
      }
    })()
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <AppContext.Provider value={{
      aeronaves,
      pecas,
      etapas,
      funcionarios,
      testes,
      addAeronave,
      addPeca,
      addEtapa,
      addFuncionario,
      addTeste,
      saveData,
      loadData,
    }}>
      {children}
    </AppContext.Provider>
  );
};
