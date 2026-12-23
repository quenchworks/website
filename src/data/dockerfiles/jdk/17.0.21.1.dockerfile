# Build stage: compile and package with the JDK alone.
FROM ghcr.io/quenchworks/images/jdk:17.0.21.1 AS build
WORKDIR /app
# sources.txt lists the .java files, one per line: find src -name '*.java' > sources.txt
COPY . .
RUN ["javac", "-d", "/app/out", "@sources.txt"]
RUN ["jar", "--create", "--file", "/app/app.jar", "--main-class", "Main", "-C", "/app/out", "."]

# Runtime stage: the jar on the slim JRE base, nonroot.
FROM ghcr.io/quenchworks/images/jre:17.0.21.1 AS runtime
WORKDIR /app
COPY --from=build /app/app.jar /app/app.jar
USER 1001
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
