# Build stage: mix assembles a release with the BEAM inside it.
FROM ghcr.io/quenchworks/images/elixir:1.19.7 AS build
WORKDIR /app
ENV MIX_ENV=prod
RUN ["mix", "local.hex", "--force"]
RUN ["mix", "local.rebar", "--force"]
COPY mix.exs mix.lock ./
RUN ["mix", "deps.get", "--only", "prod"]
RUN ["mix", "deps.compile"]
COPY . .
RUN ["mix", "release"]

# Runtime stage: only the release, nonroot. Its start script needs the small shell this image carries.
FROM ghcr.io/quenchworks/images/elixir:1.19.7 AS runtime
WORKDIR /app
ENV RELEASE_TMP=/tmp
COPY --from=build /app/_build/prod/rel/app ./
USER 1001
EXPOSE 4000
ENTRYPOINT ["bin/app"]
CMD ["start"]
