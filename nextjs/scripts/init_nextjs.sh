#!/bin/bash
# Next.js Project Initialization Script
# Ensures correct Next.js setup with required options

echo "Initializing Next.js project with strict settings..."
echo ""
echo "This script will run: npx create-next-app@latest"
echo ""
echo "When prompted, select:"
echo "  ✓ TypeScript"
echo "  ✓ ESLint"
echo "  ✓ Tailwind CSS"
echo "  ✓ src/ directory"
echo "  ✓ App Router"
echo "  ✓ Import alias (@/*)"
echo ""
echo "Starting in 3 seconds..."
sleep 3

npx create-next-app@latest

echo ""
echo "✓ Next.js project initialized"
echo ""
echo "Next steps:"
echo "  1. cd into your project directory"
echo "  2. Follow Next.js naming conventions (snake_case files, PascalCase components)"
echo "  3. Use Server Components by default"
echo "  4. Add 'use client' only when needed"
