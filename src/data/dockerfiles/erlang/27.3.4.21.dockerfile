# Build stage: rebar3 assembles a release with the runtime system inside it.
FROM ghcr.io/quenchworks/images/erlang:27.3.4.21 AS build
WORKDIR /app
# The image carries Erlang/OTP without rebar3, so take the project's own build of it, pinned by checksum.
ADD --chmod=755 --checksum=sha256:e4946e0906c5116dc2fabf80ea4831adab69137b43c8aa1aed719d2e91093122 https://github.com/erlang/rebar3/releases/download/3.28.1/rebar3 /usr/local/bin/rebar3
COPY rebar.config rebar.lock ./
RUN ["rebar3", "get-deps"]
COPY . .
RUN ["rebar3", "as", "prod", "release"]

# Runtime stage: only the release, nonroot. Its start script needs the small shell this image carries.
FROM ghcr.io/quenchworks/images/erlang:27.3.4.21 AS runtime
WORKDIR /app
ENV RELX_OUT_FILE_PATH=/tmp
COPY --from=build /app/_build/prod/rel/app ./
USER 1001
EXPOSE 8080
ENTRYPOINT ["bin/app"]
CMD ["foreground"]
