# 🎮 Platformer Game Assets Checklist

## What You Need

### 1. Character Sprites (6 files)
All PNG format, transparent background, 64x64px recommended:

- [ ] `front.png` - Character facing forward (idle)
- [ ] `walk1.png` - First walking frame
- [ ] `walk2.png` - Second walking frame  
- [ ] `jump-start.png` - Jump beginning
- [ ] `jump.png` - Mid-air
- [ ] `jump-end.png` - Landing

**Save to**: `public/character/`

### 2. Environment Assets (2 files)

- [ ] `background.png` - Game background (1200x600+ pixels)
- [ ] `start-button.svg` - START button graphic

**Save to**: `public/env/`

---

## After Adding Assets

### 1. Position the Button
Edit `app/page.tsx` line ~44:
```typescript
const START_BUTTON_POS = { x: 610, y: 480, width: 150, height: 60 };
```
Adjust `x` and `y` to match your background!

### 2. Adjust Platform Height
Edit `app/page.tsx` line ~40:
```typescript
const PLATFORM_Y = 350;  // Height where character walks
```
Match this to your background's ground/platform level!

### 3. Run the Game
```bash
npm run dev
```

### 4. Test & Tune
- Use debug info (bottom-left) to check positions
- Adjust physics constants if needed
- Make sure character can reach the button when jumping!

---

## Tips

✅ Keep sprite sizes consistent  
✅ Use transparent backgrounds for character  
✅ Test each sprite individually  
✅ Match your art style across all assets  
✅ Start with simple shapes if creating from scratch

---

**Ready? Add your assets and let's play! 🚀**
