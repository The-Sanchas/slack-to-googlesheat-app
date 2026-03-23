# syntax=docker/dockerfile:1

FROM node:20-alpine AS builder

WORKDIR /app

# Install dependencies first for better layer caching
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile

# Copy the rest of the source code
COPY tsconfig*.json nest-cli.json ./
COPY src ./src

# Build the NestJS app
RUN yarn build


FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production

# Copy only production dependencies and built output
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile --production

COPY --from=builder /app/dist ./dist

# If your app uses runtime files (like .env), pass them at run time
# via docker run --env-file .env or Docker Compose, not by baking them in.

EXPOSE 3000

CMD ["node", "dist/main"]