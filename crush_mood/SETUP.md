# 🎮 Quick Setup Guide

## Step-by-Step Instructions

### 1. ✅ Dependencies (Already Done!)
```bash
npm install
```

### 2. 📦 Add Your Assets

You need to add these files to make the game work:

#### In `public/character/` folder:
```
✓ front.png       - Character idle sprite
✓ walk1.png       - Walk frame 1
✓ walk2.png       - Walk frame 2
✓ jump-start.png  - Jump start
✓ jump.png        - Mid-air
✓ jump-end.png    - Landing
```

#### In `public/env/` folder:
```
✓ background.png      - Game background
✓ start-button.svg    - START button
```

### 3. 🎯 Adjust Button Position

Open `app/page.tsx` and find this line (around line 44):

```typescript
const START_BUTTON_POS = { x: 610, y: 480, width: 150, height: 60 };
```

Adjust `x` and `y` to match where you want the button in your background!

### 4. 🏃 Run the Game

```bash
npm run dev
```

Open: http://localhost:3000

### 5. 🎮 Play!

- **A/D** or **← →**: Move
- **SPACE**: Jump
- **Goal**: Jump and hit the START button!

---

## 🔧 Quick Tweaks

### Make character jump higher?
```typescript
const JUMP_FORCE = -18;  // Default: -15
```

### Make character walk faster?
```typescript
const MOVE_SPEED = 6;  // Default: 4
```

### Adjust where character walks?
```typescript
const PLATFORM_Y = 350;  // Change to match your background
```

---

## ❓ Still Need Help?

1. Check `README.md` for full documentation
2. Look in `public/character/README.md` for asset specs
3. Look in `public/env/README.md` for background specs
4. Enable debug mode (bottom-left) to see character position

---

**Ready to play? Just add your assets and run `npm run dev`! 🚀**
