# 🚀 KingTut Deployment Guide

## Deployment Options for Non-Vercel Hosting

Since you mentioned you have your own hosting provider, here are multiple deployment strategies tailored for different hosting types.

---

## 📋 Table of Contents

1. [Pre-Deployment Checklist](#pre-deployment-checklist)
2. [VPS/Cloud Server Deployment](#vpscloud-server-deployment)
3. [Static Hosting Deployment](#static-hosting-deployment)
4. [Docker Container Deployment](#docker-container-deployment)
5. [Individual App Deployment](#individual-app-deployment)
6. [CI/CD Setup](#cicd-setup)
7. [Domain Configuration](#domain-configuration)

---

## ✅ Pre-Deployment Checklist

### 1. Environment Variables

Create production env files for each app:

```bash
# apps/landing/.env.production
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
NEXT_PUBLIC_APP_URL=https://yourdomain.com

# apps/student/.env.production
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
NEXT_PUBLIC_APP_URL=https://app.yourdomain.com/student

# apps/tutor/.env.production
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
NEXT_PUBLIC_APP_URL=https://app.yourdomain.com/tutor
```

### 2. Build Test

```bash
# Test production build locally
NODE_ENV=production pnpm build
```

---

## 🖥️ VPS/Cloud Server Deployment

### Option 1: Node.js Server Deployment

#### Step 1: Prepare Your Server

```bash
# SSH into your server
ssh user@yourserver.com

# Install Node.js 20+
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install pnpm
npm install -g pnpm

# Install PM2 for process management
npm install -g pm2

# Install Nginx (for reverse proxy)
sudo apt-get install nginx
```

#### Step 2: Upload Your Code

```bash
# On your local machine
# Create deployment package
pnpm build
tar -czf kingtut-deploy.tar.gz \
  apps/ \
  packages/ \
  package.json \
  pnpm-lock.yaml \
  pnpm-workspace.yaml \
  turbo.json

# Upload to server
scp kingtut-deploy.tar.gz user@yourserver.com:/var/www/

# On server
cd /var/www
tar -xzf kingtut-deploy.tar.gz
pnpm install --production
```

#### Step 3: Create PM2 Ecosystem File

```javascript
// ecosystem.config.js
module.exports = {
  apps: [
    {
      name: 'kingtut-landing',
      cwd: './apps/landing',
      script: 'node_modules/.bin/next',
      args: 'start -p 3000',
      env: {
        NODE_ENV: 'production',
        PORT: 3000,
      },
    },
    {
      name: 'kingtut-student',
      cwd: './apps/student',
      script: 'node_modules/.bin/next',
      args: 'start -p 3001',
      env: {
        NODE_ENV: 'production',
        PORT: 3001,
      },
    },
    {
      name: 'kingtut-tutor',
      cwd: './apps/tutor',
      script: 'node_modules/.bin/next',
      args: 'start -p 3002',
      env: {
        NODE_ENV: 'production',
        PORT: 3002,
      },
    },
  ],
};
```

#### Step 4: Start Applications

```bash
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

#### Step 5: Configure Nginx

```nginx
# /etc/nginx/sites-available/kingtut
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}

server {
    listen 80;
    server_name app.yourdomain.com;

    location /student {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    location /tutor {
        proxy_pass http://localhost:3002;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

## 📁 Static Hosting Deployment

### Converting to Static Sites

#### Step 1: Update Next.js Config

```javascript
// apps/landing/next.config.js
module.exports = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  // Remove API routes if using static export
  trailingSlash: true,
};
```

#### Step 2: Build Static Files

```bash
# Build all as static
pnpm build

# Files will be in:
# apps/landing/out/
# apps/student/out/
# apps/tutor/out/
```

#### Step 3: Deploy to Static Host

```bash
# For Apache/cPanel hosting
# Upload contents of 'out' folders to:
# public_html/ (landing)
# public_html/student/ (student app)
# public_html/tutor/ (tutor app)

# Using rsync
rsync -avz apps/landing/out/ user@server:/var/www/html/
rsync -avz apps/student/out/ user@server:/var/www/html/student/
rsync -avz apps/tutor/out/ user@server:/var/www/html/tutor/
```

---

## 🐳 Docker Container Deployment

### Multi-App Docker Compose

```yaml
# docker-compose.yml
version: '3.8'

services:
  landing:
    build:
      context: .
      dockerfile: apps/landing/Dockerfile
    ports:
      - '3000:3000'
    environment:
      - NODE_ENV=production
      - NEXT_PUBLIC_API_URL=https://api.yourdomain.com
    restart: unless-stopped

  student:
    build:
      context: .
      dockerfile: apps/student/Dockerfile
    ports:
      - '3001:3001'
    environment:
      - NODE_ENV=production
      - NEXT_PUBLIC_API_URL=https://api.yourdomain.com
    restart: unless-stopped

  tutor:
    build:
      context: .
      dockerfile: apps/tutor/Dockerfile
    ports:
      - '3002:3002'
    environment:
      - NODE_ENV=production
      - NEXT_PUBLIC_API_URL=https://api.yourdomain.com
    restart: unless-stopped

  nginx:
    image: nginx:alpine
    ports:
      - '80:80'
      - '443:443'
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./ssl:/etc/nginx/ssl
    depends_on:
      - landing
      - student
      - tutor
    restart: unless-stopped
```

### Optimized Dockerfile for Each App

```dockerfile
# apps/landing/Dockerfile
FROM node:20-alpine AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app
RUN npm install -g pnpm

# Copy workspace files
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY turbo.json ./

# Copy package.json files
COPY apps/landing/package.json ./apps/landing/
COPY packages/ui/package.json ./packages/ui/
COPY packages/api-client/package.json ./packages/api-client/
COPY packages/utils/package.json ./packages/utils/
COPY packages/config/package.json ./packages/config/

# Install dependencies
RUN pnpm install --frozen-lockfile

# Builder stage
FROM node:20-alpine AS builder
WORKDIR /app
RUN npm install -g pnpm
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Build the app
RUN pnpm build --filter=@kingtut/landing

# Runner stage
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Copy built application
COPY --from=builder /app/apps/landing/.next/standalone ./
COPY --from=builder /app/apps/landing/.next/static ./apps/landing/.next/static
COPY --from=builder /app/apps/landing/public ./apps/landing/public

USER nextjs

EXPOSE 3000
ENV PORT 3000

CMD ["node", "apps/landing/server.js"]
```

---

## 🎯 Individual App Deployment

### Deploy Only What Changed

#### Script for Selective Deployment

```bash
#!/bin/bash
# deploy-changed.sh

# Check which apps changed
CHANGED_LANDING=$(git diff HEAD^ HEAD --name-only | grep "apps/landing" | wc -l)
CHANGED_STUDENT=$(git diff HEAD^ HEAD --name-only | grep "apps/student" | wc -l)
CHANGED_TUTOR=$(git diff HEAD^ HEAD --name-only | grep "apps/tutor" | wc -l)
CHANGED_PACKAGES=$(git diff HEAD^ HEAD --name-only | grep "packages" | wc -l)

# If packages changed, rebuild all
if [ $CHANGED_PACKAGES -gt 0 ]; then
    echo "Shared packages changed, rebuilding all apps..."
    pnpm build
    DEPLOY_ALL=true
else
    DEPLOY_ALL=false
fi

# Deploy landing if changed
if [ $CHANGED_LANDING -gt 0 ] || [ $DEPLOY_ALL = true ]; then
    echo "Deploying landing app..."
    pnpm build --filter=@kingtut/landing
    # Add your deployment command here
    rsync -avz apps/landing/.next/ user@server:/var/www/landing/
    ssh user@server "cd /var/www/landing && pm2 restart kingtut-landing"
fi

# Deploy student if changed
if [ $CHANGED_STUDENT -gt 0 ] || [ $DEPLOY_ALL = true ]; then
    echo "Deploying student app..."
    pnpm build --filter=@kingtut/student
    rsync -avz apps/student/.next/ user@server:/var/www/student/
    ssh user@server "cd /var/www/student && pm2 restart kingtut-student"
fi

# Deploy tutor if changed
if [ $CHANGED_TUTOR -gt 0 ] || [ $DEPLOY_ALL = true ]; then
    echo "Deploying tutor app..."
    pnpm build --filter=@kingtut/tutor
    rsync -avz apps/tutor/.next/ user@server:/var/www/tutor/
    ssh user@server "cd /var/www/tutor && pm2 restart kingtut-tutor"
fi
```

---

## 🔄 CI/CD Setup

### GitHub Actions for Automated Deployment

```yaml
# .github/workflows/deploy.yml
name: Deploy Changed Apps

on:
  push:
    branches: [main]

jobs:
  detect-changes:
    runs-on: ubuntu-latest
    outputs:
      landing: ${{ steps.filter.outputs.landing }}
      student: ${{ steps.filter.outputs.student }}
      tutor: ${{ steps.filter.outputs.tutor }}
      packages: ${{ steps.filter.outputs.packages }}
    steps:
      - uses: actions/checkout@v3
      - uses: dorny/paths-filter@v2
        id: filter
        with:
          filters: |
            landing:
              - 'apps/landing/**'
            student:
              - 'apps/student/**'
            tutor:
              - 'apps/tutor/**'
            packages:
              - 'packages/**'

  deploy-landing:
    needs: detect-changes
    if: needs.detect-changes.outputs.landing == 'true' || needs.detect-changes.outputs.packages == 'true'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: pnpm/action-setup@v2
        with:
          version: 9.5.0
      - name: Install and Build
        run: |
          pnpm install
          pnpm build --filter=@kingtut/landing
      - name: Deploy to Server
        run: |
          # Your deployment script here
          echo "Deploying landing app..."

  deploy-student:
    needs: detect-changes
    if: needs.detect-changes.outputs.student == 'true' || needs.detect-changes.outputs.packages == 'true'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: pnpm/action-setup@v2
        with:
          version: 9.5.0
      - name: Install and Build
        run: |
          pnpm install
          pnpm build --filter=@kingtut/student
      - name: Deploy to Server
        run: |
          echo "Deploying student app..."

  deploy-tutor:
    needs: detect-changes
    if: needs.detect-changes.outputs.tutor == 'true' || needs.detect-changes.outputs.packages == 'true'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: pnpm/action-setup@v2
        with:
          version: 9.5.0
      - name: Install and Build
        run: |
          pnpm install
          pnpm build --filter=@kingtut/tutor
      - name: Deploy to Server
        run: |
          echo "Deploying tutor app..."
```

---

## 🌐 Domain Configuration

### Recommended Domain Structure

```
Main Domain:         kingtut.com           → Landing Page
Student App:         app.kingtut.com/student  → Student Dashboard
Tutor App:          app.kingtut.com/tutor    → Tutor Dashboard
API:                api.kingtut.com          → Java Backend

Alternative:
Student Subdomain:  student.kingtut.com      → Student Dashboard
Tutor Subdomain:    tutor.kingtut.com        → Tutor Dashboard
```

### DNS Configuration

```
A    @        YOUR_SERVER_IP
A    app      YOUR_SERVER_IP
A    api      YOUR_BACKEND_IP
CNAME www     kingtut.com
```

---

## 📝 Deployment Commands Quick Reference

```bash
# Build for production
NODE_ENV=production pnpm build

# Build specific app
pnpm build --filter=@kingtut/landing

# Deploy with rsync
rsync -avz --delete apps/landing/.next/ user@server:/path/

# Deploy with SCP
scp -r apps/landing/.next/* user@server:/path/

# SSH and restart
ssh user@server "pm2 restart kingtut-landing"

# Docker deployment
docker-compose up -d --build

# Check deployment
curl https://yourdomain.com
```

---

## 🔒 Security Checklist

- [ ] Set secure environment variables
- [ ] Enable HTTPS/SSL certificates
- [ ] Configure CORS properly
- [ ] Set up rate limiting
- [ ] Enable security headers
- [ ] Regular dependency updates
- [ ] Set up monitoring and alerts

---

This guide should help you deploy your apps efficiently to any hosting provider!
