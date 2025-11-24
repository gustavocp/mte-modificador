# MTE Modificador LLV

Uma API simples em Express para renomear arquivos PNG em arquivos ZIP.

## Funcionalidades

- 📤 Upload de arquivos ZIP
- 🔍 Detecta arquivos com extensão `.png_`
- ✏️ Renomeia para `.png`
- ⬇️ Download do ZIP modificado
- 🎨 Interface web simples e responsiva

## Instalação

### Local

```bash
# Instalar dependências
npm install

# Modo desenvolvimento
npm run dev

# Modo produção
npm start
```

A aplicação estará disponível em `http://localhost:3000`

### Docker

```bash
# Build da imagem
docker build -t mte-modificador .

# Executar container
docker run -p 3000:3000 mte-modificador
```

### Dokploy

1. Faça upload do repositório no seu Dokploy
2. Configure a variável de ambiente `PORT` (padrão: 3000)
3. Dokploy detectará automaticamente o `Dockerfile` e fará o deploy

## Como usar

1. Acesse `http://localhost:3000`
2. Selecione ou arraste um arquivo ZIP
3. Clique em "Processar"
4. O arquivo modificado será baixado automaticamente

## Dependências

- **express**: Framework web
- **multer**: Middleware para upload de arquivos
- **adm-zip**: Biblioteca para manipular arquivos ZIP

## Variáveis de Ambiente

- `PORT`: Porta da aplicação (padrão: 3000)

## Estrutura do Projeto

```
.
├── server.js          # Servidor Express
├── public/
│   └── index.html     # Interface web
├── Dockerfile         # Configuração Docker
├── package.json       # Dependências
└── README.md          # Este arquivo
```

## Licença

MIT
