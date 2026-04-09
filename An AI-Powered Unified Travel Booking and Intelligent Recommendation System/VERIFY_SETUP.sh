#!/bin/bash
# AI ASSISTANT - VERIFICATION & TESTING SCRIPT
# This script verifies the AI Assistant setup and tests the system

echo "╔════════════════════════════════════════════════════════════╗"
echo "║     🤖 Sanjay Travel Hub - AI Assistant Verification       ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

# Color codes
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${YELLOW}[STEP 1]${NC} Checking Node.js installation..."
if command -v node &> /dev/null; then
    echo -e "${GREEN}✓${NC} Node.js found: $(node --version)"
else
    echo -e "${RED}✗${NC} Node.js not found. Please install Node.js"
    exit 1
fi

echo ""
echo -e "${YELLOW}[STEP 2]${NC} Checking project structure..."
if [ -f "backend/server.js" ]; then
    echo -e "${GREEN}✓${NC} backend/server.js found"
else
    echo -e "${RED}✗${NC} backend/server.js not found"
    exit 1
fi

if [ -f "backend/.env" ]; then
    echo -e "${GREEN}✓${NC} backend/.env found"
else
    echo -e "${RED}✗${NC} backend/.env not found"
    exit 1
fi

if [ -f "assi.html" ]; then
    echo -e "${GREEN}✓${NC} assi.html found"
else
    echo -e "${RED}✗${NC} assi.html not found"
    exit 1
fi

echo ""
echo -e "${YELLOW}[STEP 3]${NC} Checking dependencies..."
cd backend
if [ -d "node_modules" ]; then
    echo -e "${GREEN}✓${NC} Dependencies already installed"
else
    echo -e "${YELLOW}Installing dependencies...${NC}"
    npm install
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✓${NC} Dependencies installed successfully"
    else
        echo -e "${RED}✗${NC} Failed to install dependencies"
        exit 1
    fi
fi
cd ..

echo ""
echo -e "${YELLOW}[STEP 4]${NC} Checking .env configuration..."
if grep -q "GEMINI_API_KEY" backend/.env; then
    APIKEY=$(grep GEMINI_API_KEY backend/.env | cut -d'=' -f2 | cut -c1-10)...
    echo -e "${GREEN}✓${NC} GEMINI_API_KEY configured: $APIKEY"
else
    echo -e "${RED}✗${NC} GEMINI_API_KEY not configured in .env"
    exit 1
fi

if grep -q "PORT=5000" backend/.env; then
    echo -e "${GREEN}✓${NC} PORT configured: 5000"
else
    echo -e "${RED}✗${NC} PORT not configured correctly"
    exit 1
fi

echo ""
echo -e "${YELLOW}[STEP 5]${NC} Starting backend server..."
echo ""
echo "To start the backend server, run:"
echo ""
echo -e "${GREEN}cd backend${NC}"
echo -e "${GREEN}npm run dev${NC}"
echo ""
echo "Then open in browser:"
echo -e "${GREEN}http://localhost:5000/assi.html${NC}"
echo ""
echo "Test queries:"
echo "  1. 'Best places to visit in Goa'"
echo "  2. 'Famous food in Chennai'"
echo "  3. 'Plan a 3-day trip to Kerala'"
echo ""
echo -e "${YELLOW}[READY]${NC} All checks passed! System is ready to run."
echo ""
