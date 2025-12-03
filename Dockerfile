FROM node:18-alpine as frontend-build

WORKDIR /app

# Copy frontend files
COPY package*.json ./
COPY src ./src
COPY public ./public
COPY index.html ./
COPY vite.config.js ./
COPY tailwind.config.js ./
COPY postcss.config.js ./

# Install dependencies and build
RUN npm ci
RUN npm run build

# Production stage
FROM node:18-alpine

WORKDIR /app

# Copy backend
COPY backend/package*.json ./backend/
WORKDIR /app/backend
RUN npm ci --production

# Copy backend source
COPY backend/*.js ./

# Copy built frontend
WORKDIR /app
COPY --from=frontend-build /app/dist ./public

# Install simple HTTP server for frontend
RUN npm install -g serve

# Expose ports
EXPOSE 3000 3001

# Environment variables
ENV HC3_HOST=192.168.1.100
ENV HC3_USERNAME=admin
ENV HC3_PASSWORD=change-me
ENV PORT=3001

# Start script
COPY docker-entrypoint.sh /
RUN chmod +x /docker-entrypoint.sh

ENTRYPOINT ["/docker-entrypoint.sh"]
