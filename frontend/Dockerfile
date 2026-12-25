# Importando la imagen base del contenedor
FROM node:24-alpine

# Creando el directorio de trabajo
WORKDIR /app

# Copiando el package con la información de las dependencias
COPY package*.json .

# Instalando las dependencias dentro del contenedor
RUN npm install

# Copiando los archivos restantes al contenedor
COPY . .

EXPOSE 5173

CMD ["npm", "run", "dev"]
