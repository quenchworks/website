# Build stage: Bundler installs the gems next to the app.
# The image has no shell and no compiler: gems with precompiled Linux builds work, gems that compile C do not.
FROM ghcr.io/quenchworks/images/ruby:4.0.10 AS build
WORKDIR /app
ENV BUNDLE_PATH=/app/vendor/bundle \
    BUNDLE_DEPLOYMENT=true \
    BUNDLE_WITHOUT=development:test
COPY Gemfile Gemfile.lock ./
RUN ["ruby", "/usr/bin/bundle", "install"]
COPY . .

# Runtime stage: the app and its gems on a clean ruby base, nonroot.
FROM ghcr.io/quenchworks/images/ruby:4.0.10 AS runtime
WORKDIR /app
ENV BUNDLE_PATH=/app/vendor/bundle \
    BUNDLE_DEPLOYMENT=true \
    BUNDLE_WITHOUT=development:test
COPY --from=build /app /app
USER 1001
EXPOSE 3000
# The entrypoint is ruby; bundler/setup loads the locked gems.
CMD ["-rbundler/setup", "app.rb"]
