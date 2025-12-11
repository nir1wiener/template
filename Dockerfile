FROM node:22-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install production dependencies
RUN npm install --omit=dev

# Copy source and generated files
COPY src ./src
COPY generated ./generated
COPY protos ./protos

# Create non-root user
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001 && \
    chown -R nodejs:nodejs /app

USER nodejs

# Expose the port
EXPOSE 3000

# Set environment
ENV NODE_ENV=production

# Start the server
CMD ["npx", "tsx", "src/server.ts"]
