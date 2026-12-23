# Production dependencies only: the set the final image ships.
# Needs `nodeLinker: node-modules` in .yarnrc.yml, so the runtime stage works without Yarn.
FROM ghcr.io/quenchworks/images/yarn:4.18.0 AS deps
WORKDIR /app
COPY package.json yarn.lock .yarnrc.yml ./
RUN ["yarn", "workspaces", "focus", "--all", "--production"]

# Every dependency, then the build. The yarn image carries a small shell, so package scripts run here.
FROM ghcr.io/quenchworks/images/yarn:4.18.0 AS build
WORKDIR /app
COPY package.json yarn.lock .yarnrc.yml ./
RUN ["yarn", "install", "--immutable"]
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
