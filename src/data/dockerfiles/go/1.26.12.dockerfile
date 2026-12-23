# Build stage: compile a fully static binary.
FROM ghcr.io/quenchworks/images/go:1.26.12 AS build
WORKDIR /src

# CGO off makes the binary static so it runs on the static base with no libc.
# The build runs as uid 1001, so the caches go to /tmp.
ENV CGO_ENABLED=0 \
    GOOS=linux \
    GOCACHE=/tmp/gocache \
    GOMODCACHE=/tmp/gomodcache

# Download modules first so the layer caches when only code changes.
COPY go.mod go.sum ./
RUN ["go", "mod", "download"]
COPY . .
RUN ["go", "build", "-trimpath", "-ldflags=-s -w", "-o", "/src/bin/app", "./cmd/app"]

# Runtime stage: just the binary on the tiny static base.
FROM ghcr.io/quenchworks/images/static:20260621
COPY --from=build /src/bin/app /app
USER 1001
EXPOSE 8080
ENTRYPOINT ["/app"]
