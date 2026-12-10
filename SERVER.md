# Servidor

Comandos para iniciar o site do zero:

```sh
# Ter o node instalado
# Instalar todos os pacotes
  npm i

# Configure o .env.local
  Copie o .env.local-example, altere o nome e adicione as keys
  usar o src/utils/generate-hashed-password.ts

# Fazer a migração da base de dados
  npm run migrate
  npm run seed # Seed é opcional

# Build do next
  npm run build
  npm start # apenas para teste
```
