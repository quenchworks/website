# Build stage: link the C library into the binary, so it runs on a base without one.
FROM ghcr.io/quenchworks/images/rust:1.100.1 AS build
WORKDIR /src
ENV RUSTFLAGS="-C target-feature=+crt-static -C linker=/usr/bin/gcc"
COPY Cargo.toml Cargo.lock ./
COPY src ./src
# Naming the target keeps the flag off build scripts and macros. On arm64 use aarch64-unknown-linux-gnu.
RUN ["cargo", "build", "--release", "--locked", "--target", "x86_64-unknown-linux-gnu"]

# Runtime stage: one static binary, nonroot.
FROM ghcr.io/quenchworks/images/static:20260621 AS runtime
COPY --from=build /src/target/x86_64-unknown-linux-gnu/release/app /app
USER 1001
EXPOSE 8080
ENTRYPOINT ["/app"]
