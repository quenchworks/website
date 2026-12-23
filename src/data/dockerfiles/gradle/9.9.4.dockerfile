# Build stage: build the jar with Gradle.
FROM ghcr.io/quenchworks/images/gradle:9.9.4 AS build
WORKDIR /app

# Cache dependencies before copying the full source.
COPY build.gradle.kts settings.gradle.kts ./
RUN ["gradle", "dependencies", "--no-daemon"]
COPY src ./src
RUN ["gradle", "bootJar", "--no-daemon", "-x", "test"]

FROM ghcr.io/quenchworks/images/jre:21.0.13.1 AS runtime
WORKDIR /app
COPY --from=build /app/build/libs/*.jar /app/app.jar
USER 1001
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
