# Build stage: restore, then publish the worker/console app.
FROM ghcr.io/quenchworks/images/dotnet:10.0.116 AS build
WORKDIR /src

COPY ["Worker.csproj", "./"]
RUN ["dotnet", "restore", "Worker.csproj"]
COPY . .
RUN ["dotnet", "publish", "Worker.csproj", "-c", "Release", "-o", "/src/publish", "--no-restore"]

# Runtime stage: the plain .NET runtime, no ASP.NET Core stack.
FROM ghcr.io/quenchworks/images/dotnet-runtime:10.0.116 AS runtime
WORKDIR /app
COPY --from=build /src/publish ./
USER 1001
ENTRYPOINT ["dotnet", "Worker.dll"]
