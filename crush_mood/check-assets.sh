#!/bin/bash

# 🎮 Game Assets Checker
# Run this script to check which assets you still need to add

echo "🎮 Checking Game Assets for Day 18..."
echo ""

CHAR_DIR="public/character"
ENV_DIR="public/env"

# Character sprites
echo "👾 CHARACTER SPRITES ($CHAR_DIR):"
SPRITES=("front.png" "walk1.png" "walk2.png" "jump-start.png" "jump.png" "jump-end.png")

for sprite in "${SPRITES[@]}"; do
    if [ -f "$CHAR_DIR/$sprite" ]; then
        echo "  ✅ $sprite"
    else
        echo "  ❌ $sprite - MISSING"
    fi
done

echo ""
echo "🌍 ENVIRONMENT ASSETS ($ENV_DIR):"

if [ -f "$ENV_DIR/background.png" ]; then
    echo "  ✅ background.png"
else
    echo "  ❌ background.png - MISSING"
fi

if [ -f "$ENV_DIR/start-button.svg" ]; then
    echo "  ✅ start-button.svg"
else
    echo "  ❌ start-button.svg - MISSING"
fi

echo ""
echo "📋 NEXT STEPS:"
echo "  1. Add missing assets to the folders above"
echo "  2. Run: npm run dev"
echo "  3. Open: http://localhost:3000"
echo "  4. Play! Use A/D to move, SPACE to jump"
echo ""
echo "💡 TIP: Check SETUP.md for detailed instructions"
