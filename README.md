# ✅ Express V5 template for future projects

## 🛠️ Installation

After cloning the repository make install dependancies:

```cmd
pnpm i
// or
npm i
```

Then create a `.env` file and copy `.env.example` to on it.

If you use docker make :

```cmd
docker compose up -d
```

Run Prisma command to push schema into your data :

```cmd
pnpm dlx prisma db push
// or
npm dlx prisma db push
```

Then run the server:

```cmd
pnpm dev
// or
npm run dev
```

For see OpenAPI documentation go on `http://localhost:${PORT}/api-docs`.
