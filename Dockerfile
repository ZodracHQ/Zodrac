FROM node:24-slim
ENV NODE_ENV=production
WORKDIR /app
RUN npm install --global pnpm@10.28.0
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/server/package.json apps/server/
COPY packages/core/package.json packages/core/
RUN pnpm install --frozen-lockfile --prod
COPY packages/core/src packages/core/src
COPY apps/server/src apps/server/src
COPY apps/server/migrations apps/server/migrations
USER node
EXPOSE 3000
CMD ["node", "apps/server/src/main.ts"]
