# Build stage: a venv with every dependency installed into it.
FROM ghcr.io/quenchworks/images/python:3.13.18 AS build
WORKDIR /app
ENV PATH="/app/.venv/bin:$PATH"

RUN ["python3", "-m", "venv", "/app/.venv"]
COPY requirements.txt ./
RUN ["pip", "install", "--no-cache-dir", "-r", "requirements.txt"]
COPY . .

# Runtime stage: the app and its venv on a clean python base, nonroot.
# Same Python line and same path as the build stage: a venv does not move.
FROM ghcr.io/quenchworks/images/python:3.13.18 AS runtime
WORKDIR /app
ENV PATH="/app/.venv/bin:$PATH" \
    PYTHONUNBUFFERED=1
COPY --from=build /app /app
USER 1001
EXPOSE 8000
ENTRYPOINT ["python"]
CMD ["-m", "app"]
