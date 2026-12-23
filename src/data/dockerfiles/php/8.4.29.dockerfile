# Build stage: Composer resolves the production dependencies.
FROM ghcr.io/quenchworks/images/composer:2.11.4 AS build
WORKDIR /app
COPY composer.json composer.lock ./
# --ignore-platform-reqs: the runtime image, not this one, has your PHP version and extensions.
RUN ["composer", "install", "--no-dev", "--no-scripts", "--prefer-dist", "--no-progress", "--ignore-platform-reqs"]
COPY . .
RUN ["composer", "dump-autoload", "--optimize", "--no-dev", "--ignore-platform-reqs"]

# Runtime stage: vendor and the app on a clean php base, nonroot.
FROM ghcr.io/quenchworks/images/php:8.4.29 AS runtime
WORKDIR /app
COPY --from=build /app /app
USER 1001
EXPOSE 8080
# The entrypoint is php. This is its built-in server; use FrankenPHP or php-fpm behind a web server for production load.
CMD ["-S", "0.0.0.0:8080", "-t", "public"]
