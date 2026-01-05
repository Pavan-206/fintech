FROM node:22-alpine

WORKDIR /app

# Copy package files
COPY package.json pnpm-lock.yaml ./

# Install dependencies
RUN npm install -g pnpm && pnpm install --frozen-lockfile

# Copy source code
COPY . .

# Build both client and server
RUN npm run build

# Expose port
EXPOSE 8080

# Start the server
CMD ["npm", "start"]
