FROM node:22.22.2-alpine

WORKDIR /app

# Instala ferramentas necessárias para debugging
RUN npm install -g nodemon

# Copia package.json
COPY package*.json ./

# Instala dependências
RUN npm install

# Copia código da aplicação
COPY . .

# Expõe a porta da aplicação
EXPOSE 3000

# Expõe a porta de debug (9229 é padrão do Node Inspector)
EXPOSE 9229

# Comando padrão
CMD ["npm", "start"]
