#!/bin/bash
# Vercel deployment script

echo ""
echo "╔════════════════════════════════════════╗"
echo "║   STREAMER CLIPS - VERCEL DEPLOY      ║"
echo "╚════════════════════════════════════════╝"
echo ""

# Check if git is initialized
if [ ! -d .git ]; then
    echo "📍 Initializing git repository..."
    git init
    git add .
    git commit -m "Initial commit"
    echo "✅ Git repository created"
fi

# Check for GitHub remote
if ! git remote | grep -q origin; then
    echo ""
    echo "⚠️  GitHub remote not configured"
    echo "Please set up your GitHub repository first:"
    echo ""
    echo "1. Create a new repo on https://github.com/new"
    echo "2. Then run:"
    echo "   git remote add origin https://github.com/YOUR_USERNAME/streamer-clips.git"
    echo "   git branch -M main"
    echo "   git push -u origin main"
    echo ""
    exit 1
fi

echo "📍 Checking Vercel CLI..."
if ! command -v vercel &> /dev/null; then
    echo "📦 Installing Vercel CLI..."
    npm i -g vercel
fi

echo ""
echo "🚀 Starting Vercel deployment..."
echo ""
echo "Choose deployment type:"
echo "1. Production"
echo "2. Preview (staging)"
echo ""
read -p "Enter choice (1 or 2): " choice

if [ "$choice" = "1" ]; then
    echo ""
    echo "🔧 Deploying to PRODUCTION..."
    vercel --prod
elif [ "$choice" = "2" ]; then
    echo ""
    echo "🔧 Deploying to PREVIEW..."
    vercel
else
    echo "❌ Invalid choice"
    exit 1
fi

echo ""
echo "✅ Deployment complete!"
echo ""
echo "📊 Next steps:"
echo "1. Visit your deployment URL"
echo "2. Test all features"
echo "3. Configure custom domain (optional)"
echo ""
