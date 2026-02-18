# Build stage
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source
COPY . .

# Build Astro site
RUN npm run build

# Runtime stage
FROM node:18-alpine

WORKDIR /app

# Install serve to run the static site
RUN npm install -g serve

# Copy built site from builder
COPY --from=builder /app/dist ./dist

# Expose port (Cloud Run uses 8080)
EXPOSE 8080

# Start the app
CMD ["serve", "-s", "dist", "-l", "8080"]
