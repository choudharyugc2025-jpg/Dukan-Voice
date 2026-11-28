FROM node:20-bookworm-slim

WORKDIR /app

# System dependencies for native modules
RUN apt-get update && apt-get install -y --no-install-recommends \
    python3 \
    make \
    g++ \
    && rm -rf /var/lib/apt/lists/*

COPY package*.json ./

RUN npm install --omit=dev

COPY . .

# Ensure data directory exists
RUN mkdir -p /app/data

EXPOSE 3000

ENV PORT=3000
ENV HOST=0.0.0.0
ENV NODE_ENV=production
ENV DB_PATH=/app/data/dukaanvoice.db

CMD ["node", "server/index.js"]
