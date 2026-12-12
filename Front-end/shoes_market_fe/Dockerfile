FROM node:26-alpine AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

ARG VITE_USE_MOCK_API=true
ARG VITE_API_BASE_URL=http://localhost:8000/api
ARG VITE_FEATURE_AI_TRY_ON=false

ENV VITE_USE_MOCK_API=$VITE_USE_MOCK_API \
    VITE_API_BASE_URL=$VITE_API_BASE_URL \
    VITE_FEATURE_AI_TRY_ON=$VITE_FEATURE_AI_TRY_ON

RUN npm run build

FROM nginx:1.27-alpine AS runtime

COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --retries=3 CMD wget -qO- http://127.0.0.1/healthz || exit 1

CMD ["nginx", "-g", "daemon off;"]
