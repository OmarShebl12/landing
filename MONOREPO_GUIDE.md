# 📚 KingTut Monorepo Complete Guide

## Table of Contents

1. [Understanding the Monorepo Structure](#understanding-the-monorepo-structure)
2. [Daily Development Workflow](#daily-development-workflow)
3. [Creating Shared Components](#creating-shared-components)
4. [Managing Dependencies](#managing-dependencies)
5. [Configuration Management](#configuration-management)
6. [Deployment Strategies](#deployment-strategies)
7. [Individual App Deployment](#individual-app-deployment)
8. [Best Practices](#best-practices)
9. [Troubleshooting](#troubleshooting)

---

## 🏗️ Understanding the Monorepo Structure

### What is a Monorepo?

A monorepo (monolithic repository) contains multiple projects in a single repository. In your case:

- **3 Applications**: Each can be deployed independently
- **4 Packages**: Shared code used across applications

### Your Structure:

```
KingTut/
├── apps/                    # Deployable applications
│   ├── landing/            # Public marketing site
│   ├── student/            # Student dashboard
│   └── tutor/              # Tutor dashboard
├── packages/               # Shared code
│   ├── ui/                # Shared components
│   ├── api-client/        # Backend API integration
│   ├── utils/             # Utility functions
│   └── config/            # Shared configurations
├── turbo.json             # Build orchestration
├── package.json           # Root dependencies
└── pnpm-workspace.yaml    # Workspace configuration
```

---

## 💻 Daily Development Workflow

### Starting Development

```bash
# Start all apps simultaneously
pnpm dev

# Start specific app only
pnpm dev --filter=@kingtut/landing
pnpm dev --filter=@kingtut/student
pnpm dev --filter=@kingtut/tutor

# Start multiple specific apps
pnpm dev --filter=@kingtut/landing --filter=@kingtut/student
```

### Building Projects

```bash
# Build everything
pnpm build

# Build specific app
pnpm build --filter=@kingtut/landing

# Build app and its dependencies
pnpm build --filter=@kingtut/landing...
```

### Running Scripts

```bash
# Lint all projects
pnpm lint

# Type check everything
pnpm type-check

# Run script in specific package
pnpm --filter=@kingtut/ui lint

# Clean everything
pnpm clean
```

---

## 🧩 Creating Shared Components

### Step 1: Create Component in UI Package

Create new file: `packages/ui/src/components/card.tsx`

```tsx
import * as React from 'react';
import { cn } from '../lib/utils';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'outlined' | 'elevated';
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'rounded-lg p-6 bg-card text-card-foreground',
          {
            border: variant === 'outlined',
            'shadow-lg': variant === 'elevated',
          },
          className
        )}
        {...props}
      />
    );
  }
);
Card.displayName = 'Card';

export { Card };
```

### Step 2: Export from UI Package

Update `packages/ui/src/index.ts`:

```typescript
// Components
export * from './components/button';
export * from './components/card'; // Add this line

// Utilities
export { cn } from './lib/utils';
```

### Step 3: Use in Any App

In `apps/landing/src/app/page.tsx`:

```tsx
import { Button, Card } from '@kingtut/ui';

export default function HomePage() {
  return (
    <Card variant="elevated">
      <h2>Welcome to KingTut</h2>
      <Button>Get Started</Button>
    </Card>
  );
}
```

---

## 📦 Managing Dependencies

### Adding Dependencies

#### To Root (available everywhere):

```bash
pnpm add -w eslint prettier
```

#### To Specific App:

```bash
pnpm add stripe --filter=@kingtut/landing
```

#### To Shared Package:

```bash
pnpm add date-fns --filter=@kingtut/utils
```

### Dependency Types

```json
// packages/ui/package.json
{
  "dependencies": {
    // Runtime dependencies
    "clsx": "^2.1.0"
  },
  "devDependencies": {
    // Build-time only
    "typescript": "^5.3.3"
  },
  "peerDependencies": {
    // Must be provided by consuming app
    "react": "^18.2.0"
  }
}
```

### Sharing Internal Packages

```json
// apps/landing/package.json
{
  "dependencies": {
    "@kingtut/ui": "workspace:*", // Use any version from workspace
    "@kingtut/api-client": "workspace:*",
    "@kingtut/utils": "workspace:*"
  }
}
```

---

## ⚙️ Configuration Management

### Environment Variables

#### Development Setup

```bash
# apps/landing/.env.local
NEXT_PUBLIC_API_URL=http://localhost:8080/api
NEXT_PUBLIC_APP_URL=http://localhost:3000
STRIPE_SECRET_KEY=sk_test_...

# apps/student/.env.local
NEXT_PUBLIC_API_URL=http://localhost:8080/api
NEXT_PUBLIC_APP_URL=http://localhost:3001
```

#### Production Setup

```bash
# apps/landing/.env.production
NEXT_PUBLIC_API_URL=https://api.kingtut.com
NEXT_PUBLIC_APP_URL=https://kingtut.com
STRIPE_SECRET_KEY=sk_live_...
```

### Shared Configurations

#### TypeScript Config

```json
// packages/config/tsconfig/base.json - Shared base config
{
  "compilerOptions": {
    "strict": true,
    "esModuleInterop": true
  }
}

// apps/landing/tsconfig.json - Extends base
{
  "extends": "@kingtut/config/tsconfig/nextjs.json",
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

#### Tailwind Config

```typescript
// packages/config/tailwind/tailwind.config.ts
export default {
  theme: {
    colors: {
      primary: 'your-brand-color',
    },
  },
};

// apps/landing/tailwind.config.ts
import sharedConfig from '@kingtut/config/tailwind/tailwind.config';

export default {
  ...sharedConfig,
  content: [
    './src/**/*.{ts,tsx}',
    '../../packages/ui/src/**/*.{ts,tsx}', // Include UI package
  ],
};
```

---

## 🚀 Deployment Strategies

### Option 1: Vercel (Recommended for Next.js)

#### Deploy All Apps

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy landing
cd apps/landing
vercel

# Deploy student dashboard
cd ../student
vercel

# Deploy tutor dashboard
cd ../tutor
vercel
```

#### Vercel Configuration

Create `apps/landing/vercel.json`:

```json
{
  "framework": "nextjs",
  "buildCommand": "cd ../.. && pnpm build --filter=@kingtut/landing",
  "installCommand": "pnpm install",
  "outputDirectory": "apps/landing/.next"
}
```

### Option 2: Docker Deployment

#### Individual Dockerfiles

```dockerfile
# apps/landing/Dockerfile
FROM node:20-alpine AS deps
RUN npm install -g pnpm
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
COPY apps/landing/package.json ./apps/landing/
COPY packages/ui/package.json ./packages/ui/
COPY packages/api-client/package.json ./packages/api-client/
COPY packages/utils/package.json ./packages/utils/
COPY packages/config/package.json ./packages/config/
RUN pnpm install --frozen-lockfile

FROM node:20-alpine AS builder
RUN npm install -g pnpm
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN pnpm build --filter=@kingtut/landing

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV production
COPY --from=builder /app/apps/landing/.next ./apps/landing/.next
COPY --from=builder /app/apps/landing/public ./apps/landing/public
COPY --from=builder /app/apps/landing/package.json ./apps/landing/
COPY --from=builder /app/node_modules ./node_modules

EXPOSE 3000
CMD ["pnpm", "--filter=@kingtut/landing", "start"]
```

#### Build and Run

```bash
# Build image
docker build -f apps/landing/Dockerfile -t kingtut-landing .

# Run container
docker run -p 3000:3000 kingtut-landing
```

### Option 3: Static Export (Netlify, GitHub Pages, S3)

```javascript
// apps/landing/next.config.js
module.exports = {
  output: 'export',
  images: {
    unoptimized: true,
  },
};
```

```bash
# Build static files
pnpm build --filter=@kingtut/landing

# Output will be in apps/landing/out/
# Upload this folder to any static host
```

---

## 🎯 Individual App Deployment

### Deploy Only Changed Apps

#### Using GitHub Actions

```yaml
# .github/workflows/deploy-landing.yml
name: Deploy Landing

on:
  push:
    branches: [main]
    paths:
      - 'apps/landing/**'
      - 'packages/**' # Redeploy if shared packages change

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - uses: pnpm/action-setup@v2
        with:
          version: 9.5.0

      - name: Install dependencies
        run: pnpm install

      - name: Build landing
        run: pnpm build --filter=@kingtut/landing

      - name: Deploy to Vercel
        run: |
          cd apps/landing
          vercel --prod --token=${{ secrets.VERCEL_TOKEN }}
```

### Manual Selective Deployment

```bash
# Check what changed
git status

# If only landing changed
cd apps/landing
vercel --prod

# If shared UI changed, rebuild dependents
pnpm build --filter=@kingtut/ui
pnpm build --filter=@kingtut/landing
pnpm build --filter=@kingtut/student
# Then deploy each affected app
```

### Deployment Environments

```bash
# Development
vercel --env preview

# Staging
vercel --prod --env staging

# Production
vercel --prod
```

---

## 📊 Best Practices

### 1. Shared Code Organization

```typescript
// ✅ GOOD: Shared business logic
// packages/utils/src/validators.ts
export const validateEmail = (email: string) => {
  /* ... */
};

// ❌ BAD: App-specific logic in shared package
// packages/utils/src/student-specific.ts
export const calculateStudentGrade = () => {
  /* ... */
};
```

### 2. Version Management

```bash
# Update all packages versions together
pnpm changeset

# Publish changes
pnpm changeset publish
```

### 3. Type Safety Across Apps

```typescript
// packages/api-client/src/types/user.ts
export interface User {
  id: string;
  email: string;
  role: 'STUDENT' | 'TUTOR';
}

// Use everywhere with confidence
import { User } from '@kingtut/api-client';
```

### 4. Testing Strategy

```bash
# Test everything
pnpm test

# Test specific app with dependencies
pnpm test --filter=@kingtut/landing...

# Test only changed packages
pnpm test --filter=[origin/main]
```

---

## 🔧 Troubleshooting

### Common Issues and Solutions

#### Issue: "Module not found: @kingtut/ui"

```bash
# Solution: Rebuild packages
pnpm build --filter=@kingtut/ui
pnpm dev
```

#### Issue: Types not updating

```bash
# Solution: Clear TypeScript cache
pnpm clean
pnpm install
pnpm build
```

#### Issue: Deployment missing dependencies

```bash
# Solution: Ensure all workspace dependencies are built
pnpm build --filter=@kingtut/landing...
```

#### Issue: Different behavior in production

```bash
# Solution: Test production build locally
pnpm build --filter=@kingtut/landing
pnpm --filter=@kingtut/landing start
```

---

## 🚦 Quick Commands Reference

```bash
# Development
pnpm dev                          # Start all
pnpm dev --filter=@kingtut/landing  # Start one

# Building
pnpm build                        # Build all
pnpm build --filter=@kingtut/ui   # Build package
pnpm build --filter=...@kingtut/landing  # Build with deps

# Testing
pnpm test                         # Test all
pnpm test --filter=[origin/main]  # Test changed

# Deployment
pnpm build --filter=@kingtut/landing && vercel  # Deploy one
pnpm build && vercel --prod      # Deploy all

# Maintenance
pnpm clean                        # Clean all
pnpm install                      # Install deps
pnpm update                       # Update deps
```

---

## 📈 Scaling Tips

1. **Add New App**: Copy existing app structure, update package.json name
2. **Share More Code**: Move common logic to packages
3. **Optimize Builds**: Use Turborepo remote caching
4. **Monitor Performance**: Set up build time tracking
5. **Document Changes**: Keep README files in each package

---

## 🎯 Next Steps

1. Set up CI/CD pipelines
2. Add testing frameworks
3. Configure monitoring
4. Set up error tracking
5. Implement feature flags

Need help with any specific aspect? The monorepo structure is designed to scale with your needs!
