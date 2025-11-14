#!/bin/bash

echo "🚀 OASIS Analytics - Quick Deployment Script"
echo "============================================="
echo ""

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

cd /home/user/webapp/oasis-analytics/frontend-nextjs

echo -e "${BLUE}📋 Checking project status...${NC}"
echo ""

# Check if git is initialized
if [ -d .git ]; then
    echo -e "${GREEN}✅ Git repository initialized${NC}"
else
    echo -e "${RED}❌ Git not initialized${NC}"
    exit 1
fi

# Check if build works
echo -e "${BLUE}🔨 Testing build...${NC}"
npm run build

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Build successful${NC}"
else
    echo -e "${RED}❌ Build failed${NC}"
    exit 1
fi

echo ""
echo -e "${GREEN}✅ PROJECT READY TO DEPLOY!${NC}"
echo ""
echo "============================================="
echo "🎯 NEXT STEPS:"
echo "============================================="
echo ""
echo "OPTION 1: Deploy via GitHub + Vercel Dashboard (RECOMMENDED)"
echo "  1. Create GitHub repo: https://github.com/new"
echo "  2. Run: git remote add origin https://github.com/YOUR_USERNAME/oasis-analytics-frontend.git"
echo "  3. Run: git push -u origin main"
echo "  4. Import to Vercel: https://vercel.com/new"
echo ""
echo "OPTION 2: Deploy via Vercel CLI"
echo "  1. Install: npm install -g vercel (or sudo npm install -g vercel)"
echo "  2. Login: vercel login"
echo "  3. Deploy: vercel --prod"
echo ""
echo "📖 Full instructions: See DEPLOYMENT-GUIDE.md"
echo ""
echo -e "${GREEN}🎉 Good luck with deployment!${NC}"
