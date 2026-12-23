# Build stage: Poetry installs into /app/.venv.
FROM ghcr.io/quenchworks/images/poetry:2.5.3 AS build
WORKDIR /app
ENV POETRY_VIRTUALENVS_IN_PROJECT=true \
    POETRY_NO_INTERACTION=1

COPY pyproject.toml poetry.lock ./
RUN ["poetry", "install", "--only", "main", "--no-root"]
COPY . .
RUN ["poetry", "install", "--only", "main"]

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
