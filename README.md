# KingTut - Online Tutoring Platform

A modern monorepo application for connecting students with expert tutors, built with Next.js, TypeScript, and Turborepo.

## 🏗️ Architecture

This project uses a **monorepo structure** with Turborepo for efficient build orchestration and code sharing.

### Apps

- **`landing`** - Public-facing marketing website (Next.js)
- **`student`** - Student dashboard application (Next.js)
- **`tutor`** - Tutor dashboard application (Next.js)

### Packages

- **`@kingtut/ui`** - Shared UI components and design system
- **`@kingtut/api-client`** - Java backend API integration with React Query
- **`@kingtut/utils`** - Shared utility functions
- **`@kingtut/config`** - Shared configurations (TypeScript, ESLint, Tailwind)

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **State Management**: 
  - TanStack Query (server state)
  - Zustand (client state)
- **Forms**: React Hook Form + Zod
- **Build Tool**: Turborepo
- **Package Manager**: pnpm

## 📦 Installation

### Prerequisites

- Node.js 20+
- pnpm 9.5.0+

### Setup

1. Clone the repository:
```bash
git clone <your-repo-url>
cd KingTut
```

2. Install dependencies:
```bash
pnpm install
```

3. Set up environment variables:

Create `.env.local` files in each app directory:

```bash
# apps/landing/.env.local
NEXT_PUBLIC_API_URL=http://localhost:8080/api
NEXT_PUBLIC_APP_URL=http://localhost:3000

# apps/student/.env.local
NEXT_PUBLIC_API_URL=http://localhost:8080/api
NEXT_PUBLIC_APP_URL=http://localhost:3001

# apps/tutor/.env.local
NEXT_PUBLIC_API_URL=http://localhost:8080/api
NEXT_PUBLIC_APP_URL=http://localhost:3002
```

## 🛠️ Development

Run all apps in development mode:
```bash
pnpm dev
```

Run specific app:
```bash
pnpm dev --filter=@kingtut/landing
pnpm dev --filter=@kingtut/student
pnpm dev --filter=@kingtut/tutor
```

### Available Ports

- Landing: http://localhost:3000
- Student Dashboard: http://localhost:3001
- Tutor Dashboard: http://localhost:3002

## 🏭 Build

Build all apps:
```bash
pnpm build
```

Build specific app:
```bash
pnpm build --filter=@kingtut/landing
```

## 🧪 Scripts

- `pnpm dev` - Start all apps in development mode
- `pnpm build` - Build all apps
- `pnpm lint` - Lint all packages
- `pnpm type-check` - Run TypeScript type checking
- `pnpm format` - Format code with Prettier
- `pnpm clean` - Clean all build artifacts and node_modules

## 📁 Project Structure

```
KingTut/
├── apps/
│   ├── landing/          # Marketing website
│   │   ├── src/
│   │   │   ├── app/     # Next.js app router
│   │   │   ├── components/
│   │   │   └── styles/
│   │   └── package.json
│   ├── student/          # Student dashboard
│   └── tutor/           # Tutor dashboard
├── packages/
│   ├── ui/              # Shared UI components
│   ├── api-client/      # Java backend integration
│   ├── utils/           # Shared utilities
│   └── config/          # Shared configurations
├── turbo.json           # Turborepo configuration
├── package.json         # Root package.json
└── pnpm-workspace.yaml  # pnpm workspace configuration
```

## 🔌 Java Backend Integration

The frontend is designed to work with a Java backend API. The API client is configured in `packages/api-client` with:

- Axios for HTTP requests
- JWT token management
- Automatic token refresh
- React Query hooks for data fetching
- Type-safe API endpoints

### API Configuration

Update the `NEXT_PUBLIC_API_URL` in your `.env.local` files to point to your Java backend:

```bash
NEXT_PUBLIC_API_URL=https://api.your-domain.com
```

## 🚢 Deployment

### Static Export (for static hosting)

1. Update `next.config.js` in each app:
```javascript
module.exports = {
  output: 'export',
  // ... other config
}
```

2. Build the apps:
```bash
pnpm build
```

3. Deploy the `out` directories to your static host

### Node.js Server

1. Build the apps:
```bash
pnpm build
```

2. Start the production server:
```bash
pnpm start
```

### Docker

Dockerfiles are configured for containerized deployment. Build and run:

```bash
docker build -t kingtut-landing ./apps/landing
docker run -p 3000:3000 kingtut-landing
```

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Run tests and linting
4. Submit a pull request

## 📄 License

MIT

## 🆘 Support

For questions or issues, please open an issue on GitHub.
