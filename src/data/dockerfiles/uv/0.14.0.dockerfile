# Build stage: uv resolves and installs into /app/.venv, fast.
FROM ghcr.io/quenchworks/images/uv:0.14.0 AS build
WORKDIR /app
ENV UV_COMPILE_BYTECODE=1

COPY pyproject.toml uv.lock ./
RUN ["uv", "sync", "--frozen", "--no-install-project", "--no-dev"]
COPY . .
RUN ["uv", "sync", "--frozen", "--no-dev"]

# Runtime stage: the app and its venv on a clean python base, nonroot.
# The uv and poetry images carry Python 3.13, so the runtime must be 3.13 too.
FROM ghcr.io/quenchworks/images/python:3.13.18 AS runtime
WORKDIR /app
ENV PATH="/app/.venv/bin:$PATH" \
    PYTHONUNBUFFERED=1
COPY --from=build /app /app
USER 1001
EXPOSE 8000
ENTRYPOINT ["python"]
CMD ["-m", "app"]
