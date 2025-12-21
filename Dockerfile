# Stage 1 — Build Angular App
FROM node:20-alpine AS build

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm ci

# Copy source and build
COPY . .
RUN npm run build --prod


# Stage 2 — Nginx Web Server
FROM nginx:alpine

RUN rm /etc/nginx/conf.d/default.conf

COPY nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=build app/dist/event-management /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
