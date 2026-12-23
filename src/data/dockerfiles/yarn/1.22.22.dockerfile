# Production dependencies only: the set the final image ships.
FROM ghcr.io/quenchworks/images/yarn:1.22.22 AS deps
WORKDIR /app
COPY package.json yarn.lock ./
RUN ["yarn", "install", "--frozen-lockfile", "--production"]

# Every dependency, then the build.
# The yarn image does carry a small shell, so package scripts run here.
FROM ghcr.io/quenchworks/images/yarn:1.22.22 AS build
WORKDIR /app
# The base sets NODE_ENV=production, which would skip the dev dependencies.
ENV NODE_ENV=development
COPY package.json yarn.lock ./
RUN ["yarn", "install", "--frozen-lockfile"]
COPY . .
RUN ["yarn", "build"]

# Runtime stage: production dependencies and dist, nonroot.
FROM ghcr.io/quenchworks/images/node:26.14.0 AS runtime
WORKDIR /app
ENV NODE_ENV=production
COPY --from=deps /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY --from=build /app/package.json ./package.json
USER 1001
EXPOSE 3000
CMD ["dist/server.js"]
