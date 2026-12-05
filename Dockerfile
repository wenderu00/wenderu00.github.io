FROM node:24-bookworm-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
# Vazio por padrão: o portfólio fica na raiz de https://marciowendell.com.br.
ARG NEXT_PUBLIC_BASE_PATH=""
ENV NEXT_PUBLIC_BASE_PATH=$NEXT_PUBLIC_BASE_PATH
RUN npm run build
# .gz ao lado de cada arquivo de texto, servidos pelo gzip_static do nginx.
RUN find out -type f \( -name '*.html' -o -name '*.js' -o -name '*.css' -o -name '*.txt' -o -name '*.json' -o -name '*.svg' \) -size +1k -exec gzip -9 -k {} +

FROM nginx:stable-alpine-slim
# Tira as páginas padrão da imagem (index.html e 50x.html): só o site fica servido.
RUN rm -rf /usr/share/nginx/html/*
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/out /usr/share/nginx/html
