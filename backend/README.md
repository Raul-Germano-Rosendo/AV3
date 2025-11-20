# Aerocode Backend (AV3 - Prisma)

Instruções para rodar o backend com Prisma (MySQL).

1. Atualize `backend/.env` com sua `DATABASE_URL` MySQL.
2. No PowerShell, dentro de `backend`, rode:

```powershell
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run dev
```

Se você não tiver MySQL local, pode apontar `DATABASE_URL` para um servidor MySQL acessível.
