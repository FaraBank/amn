ARG OG_VER
ARG ND_VER
ARG NX_VER

# ---------- API client stage ----------
# Keep OG_VER in sync with openapitools.json.
FROM --platform=$BUILDPLATFORM openapitools/openapi-generator-cli:v${OG_VER} AS api
WORKDIR /api
COPY deps/ProtectedVersion1.json ./
RUN /usr/local/bin/docker-entrypoint.sh generate -i ProtectedVersion1.json -g typescript-fetch -o gen/pro
COPY deps/PublicVersion1.json ./
RUN /usr/local/bin/docker-entrypoint.sh generate -i PublicVersion1.json -g typescript-fetch -o gen/pub


# ---------- Build stage ----------
FROM node:${ND_VER} AS build

WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
COPY --from=api /api/gen ./src/api/gen
RUN npm run build


# ---------- Runtime stage ----------
FROM nginx:${NX_VER} AS runtime
COPY --from=build /app/dist /usr/share/nginx/html
COPY docker-entrypoint.sh /docker-entrypoint.sh
RUN chmod +x /docker-entrypoint.sh
EXPOSE 80
ENTRYPOINT ["/docker-entrypoint.sh"]
CMD ["nginx", "-g", "daemon off;"]