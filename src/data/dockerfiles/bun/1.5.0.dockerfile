# Production dependencies only: the set the final image ships.
FROM ghcr.io/quenchworks/images/bun:1.5.0 AS deps
WORKDIR /app
COPY package.json bun.lock ./
RUN ["bun", "install", "--frozen-lockfile", "--production", "--ignore-scripts"]

# Every dependency, then the build. `bun run` needs a system shell, which this image does not have, so call the bundler.
FROM ghcr.io/quenchworks/images/bun:1.5.0 AS build
WORKDIR /app
COPY package.json bun.lock ./
RUN ["bun", "install", "--frozen-lockfile", "--ignore-scripts"]
COPY . .
RUN ["bun", "build", "src/server.ts", "--outdir", "dist", "--target", "bun", "--packages", "external"]

# Runtime stage: production dependencies and dist, nonroot.
FROM ghcr.io/quenchworks/images/bun:1.5.0 AS runtime
WORKDIR /app
ENV NODE_ENV=production
COPY --from=deps /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY --from=build /app/package.json ./package.json
USER 1001
EXPOSE 3000
# The entrypoint is bun.
CMD ["run", "dist/server.js"]
