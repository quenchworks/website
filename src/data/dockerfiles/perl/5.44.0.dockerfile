# Build stage: the official Perl image, because ours carries neither cpanm nor a compiler.
# Keep both on the same Perl line.
FROM docker.io/library/perl:5.44 AS build
WORKDIR /app
COPY cpanfile ./
RUN ["cpanm", "--notest", "--local-lib-contained=/app/local", "--installdeps", "."]

# Runtime stage: the app and its modules on the hardened perl base, nonroot.
FROM ghcr.io/quenchworks/images/perl:5.44.0 AS runtime
WORKDIR /app
ENV PERL5LIB=/app/local/lib/perl5
COPY --from=build /app/local ./local
COPY . .
USER 1001
EXPOSE 5000
# The entrypoint is perl.
CMD ["app.pl"]
