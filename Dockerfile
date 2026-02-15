# Stage 1: Dependencies
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files (changes rarely - good for caching)
COPY package*.json ./

# Install dependencies
RUN npm install --production

# Stage 2: Runtime
FROM node:18-alpine

WORKDIR /app

# Copy dependencies from builder stage
COPY --from=builder /app/node_modules ./node_modules

# Copy package files
COPY package*.json ./

# Copy server (changes rarely)
COPY server.js ./

# Copy assets (images and sounds - change rarely)
COPY src/assets ./src/assets

# Copy static files (HTML, CSS - change occasionally)
COPY public/*.html public/*.css ./public/

# Copy JavaScript files (change frequently)
COPY public/*.js ./public/
COPY public/modules ./public/modules

# Expose port
EXPOSE 8080

# Set environment variable
ENV PORT=8080 \
    NODE_ENV=production

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD node -e "require('http').get('http://localhost:8080', (r) => {process.exit(r.statusCode === 200 ? 0 : 1)})"

# Run as non-root user for security
USER node

# Start the application
CMD ["node", "server.js"]
