# Production dependencies only: the set the final image ships.
FROM ghcr.io/quenchworks/images/pnpm:11.29.1 AS deps
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN ["pnpm", "install", "--prod", "--frozen-lockfile", "--ignore-scripts"]

# Every dependency, then the build.
# `pnpm run` needs a shell, which this image does not have, so call the tool's own script with node.
FROM ghcr.io/quenchworks/images/pnpm:11.29.1 AS build
WORKDIR /app
# The base sets NODE_ENV=production, which would skip the dev dependencies.
ENV NODE_ENV=development
COPY package.json pnpm-lock.yaml ./
RUN ["pnpm", "install", "--frozen-lockfile", "--ignore-scripts"]
COPY . .
RUN ["node", "node_modules/typescript/bin/tsc"]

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
