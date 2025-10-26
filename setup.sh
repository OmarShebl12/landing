#!/bin/bash

echo "🚀 KingTut Setup Script"
echo "======================"
echo ""

# Check if node is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 20+ first."
    exit 1
fi

echo "✅ Node.js $(node -v) detected"

# Check if pnpm is installed
if ! command -v pnpm &> /dev/null; then
    echo "📦 Installing pnpm..."
    npm install -g pnpm@9.5.0
fi

echo "✅ pnpm $(pnpm -v) detected"

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
pnpm install

# Create environment files
echo ""
echo "🔧 Creating environment files..."

# Landing app
if [ ! -f "apps/landing/.env.local" ]; then
    cat > apps/landing/.env.local << EOL
NEXT_PUBLIC_API_URL=http://localhost:8080/api
NEXT_PUBLIC_APP_URL=http://localhost:3000
EOL
    echo "✅ Created apps/landing/.env.local"
else
    echo "⏭️  apps/landing/.env.local already exists"
fi

# Student app
if [ ! -f "apps/student/.env.local" ]; then
    cat > apps/student/.env.local << EOL
NEXT_PUBLIC_API_URL=http://localhost:8080/api
NEXT_PUBLIC_APP_URL=http://localhost:3001
EOL
    echo "✅ Created apps/student/.env.local"
else
    echo "⏭️  apps/student/.env.local already exists"
fi

# Tutor app
if [ ! -f "apps/tutor/.env.local" ]; then
    cat > apps/tutor/.env.local << EOL
NEXT_PUBLIC_API_URL=http://localhost:8080/api
NEXT_PUBLIC_APP_URL=http://localhost:3002
EOL
    echo "✅ Created apps/tutor/.env.local"
else
    echo "⏭️  apps/tutor/.env.local already exists"
fi

echo ""
echo "✨ Setup complete!"
echo ""
echo "📝 Next steps:"
echo "  1. Update the NEXT_PUBLIC_API_URL in .env.local files to point to your Java backend"
echo "  2. Run 'pnpm dev' to start all applications"
echo "  3. Open:"
echo "     - Landing: http://localhost:3000"
echo "     - Student: http://localhost:3001"
echo "     - Tutor: http://localhost:3002"
echo ""
echo "Happy coding! 🎉"
