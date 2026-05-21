# Node Docker Debug Project

Projeto Node.js com Docker e Debug integrado ao VS Code.

## Pré-requisitos

- Docker instalado
- Docker Compose instalado
- VS Code com a extensão de debug do Node (geralmente já vem)

## Como usar

### 1. Iniciar o container

```bash
docker-compose up -d
```

Isso irá:
- Construir a imagem Docker com Node 22.22.2
- Iniciar o container expondo a porta 3000 (aplicação) e 9229 (debug)
- Montar seu código-fonte em tempo real

### 2. Conectar o debugger no VS Code

1. Abra a paleta de comandos (`Ctrl+Shift+D` ou `Cmd+Shift+D`)
2. Selecione "Docker Debug" na dropdown
3. Clique no botão play verde para iniciar o debug

O debugger irá conectar ao Node.js rodando no container.

### 3. Usar breakpoints

- Clique na margem esquerda do editor para adicionar breakpoints
- Quando o código atingir o breakpoint, a execução pausará
- Use o painel de debug para inspecionar variáveis, executar step-over, etc.

### 4. Testar a aplicação

```bash
# GET /
curl http://localhost:3000

# GET /api/hello?name=Rafael
curl http://localhost:3000/api/hello?name=Rafael

# POST /api/echo
curl -X POST http://localhost:3000/api/echo \
  -H "Content-Type: application/json" \
  -d '{"mensagem": "Olá!"}'
```

### 5. Parar o container

```bash
docker-compose down
```

### 6. Ver logs

```bash
docker-compose logs -f
```

## Estrutura do projeto

```
node-docker-debug/
├── Dockerfile           # Imagem Docker com Node 22.22.2
├── docker-compose.yml   # Orquestração do container
├── package.json         # Dependências Node
├── app.js              # Aplicação Express
├── .vscode/
│   └── launch.json     # Configuração de debug do VS Code
└── node_modules/       # Dependências (criado automaticamente)
```

## Dicas de debug

- Adicione breakpoints clicando na margem esquerda
- Use `console.log()` para logar valores
- O painel "Watch" permite monitorar variáveis
- A seção "Call Stack" mostra a pilha de execução
- Pressione F10 para step over, F11 para step into

## Modificações no código

Como o código está montado via volume (`-v`), qualquer mudança no `app.js` será refletida no container em tempo real. O Node não reinicia automaticamente por padrão, mas você pode:

1. Usar `nodemon` no Dockerfile para reinicio automático
2. Parar e reiniciar manualmente com `docker-compose restart`
