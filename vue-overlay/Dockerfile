# Stage 1: Build the Vue app
FROM node:18-alpine AS build
WORKDIR /app
COPY package.json .
RUN npm install
# Install Vue CLI globally inside the container
RUN npm install -g @vue/cli
COPY . .
RUN npm run build

# Stage 2: Serve the static files with Nginx
FROM nginx:1.23-alpine
# The output dir is 'dist' for vue-cli
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
