# Stage 1: Dependencies
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
# Usa 'npm install' se non hai package-lock.json
# Usa 'npm ci' se hai package-lock.json (più veloce e affidabile)
RUN npm install --production --no-optional && \
    npm cache clean --force

# Stage 2: Runtime (ottimizzato)
FROM node:18-alpine

# Install wget for healthcheck (più leggero di node -e)
RUN apk add --no-cache wget

WORKDIR /app

# Copy dependencies from builder
COPY --from=builder /app/node_modules ./node_modules

# Copy package files
COPY package*.json ./

# Copy server
COPY server.js ./

# Copy assets (images and sounds)
COPY src/assets ./src/assets

# Copy static files
COPY public/*.html public/*.css ./public/

# Copy JavaScript files
COPY public/*.js ./public/
COPY public/modules ./public/modules

# Create logs directory
RUN mkdir -p /app/logs && chown -R node:node /app/logs

# Expose port and volume
EXPOSE 8080
VOLUME ["/app/logs"]

# Environment variables
ENV PORT=8080 \
    NODE_ENV=production

# Healthcheck con wget (più affidabile)
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
    CMD wget --no-verbose --tries=1 --spider http://localhost:8080 || exit 1

# Security: run as non-root
USER node

# Start application
CMD ["node", "server.js"]
