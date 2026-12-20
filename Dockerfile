# syntax=docker/dockerfile:1

# Imagem de produção do site do NARA (Next.js em modo standalone).
#
# No Coolify: Build Pack "Dockerfile", porta exposta 3000.
# O Coolify lê o HEALTHCHECK abaixo e só troca o container antigo pelo novo
# quando o novo responde em /api/health, então um deploy quebrado não derruba o site.
#
# Para testar localmente:
#   docker build -t site-nara .
#   docker run --rm -p 3000:3000 site-nara

ARG NODE_VERSION=22-alpine

# ---------- 1. Dependências ----------
FROM node:${NODE_VERSION} AS deps
WORKDIR /app
# libc6-compat: algumas dependências nativas (ex.: sharp, SWC) precisam dela no Alpine
RUN apk add --no-cache libc6-compat
COPY package.json package-lock.json ./
RUN npm ci

# ---------- 2. Build ----------
FROM node:${NODE_VERSION} AS builder
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# ---------- 3. Execução ----------
FROM node:${NODE_VERSION} AS runner
WORKDIR /app

ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0

# Usuário sem privilégios para rodar o servidor
RUN addgroup -S -g 1001 nodejs && adduser -S -u 1001 -G nodejs nextjs

# O modo standalone já traz só o necessário de node_modules;
# public/ e .next/static precisam ser copiados à parte.
COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000

# Saúde do container: a cada 30 s, consulta /api/health.
# start-period dá tempo do servidor subir; 3 falhas seguidas marcam o container como unhealthy.
# Usa o próprio Node (sem curl/wget) para não depender de pacotes extras na imagem.
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
    CMD node -e "fetch('http://127.0.0.1:' + (process.env.PORT || 3000) + '/api/health').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

CMD ["node", "server.js"]
