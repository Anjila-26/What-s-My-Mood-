# 🎮 Platformer Game - Day 18

A pixel-art style platformer game built with Next.js, React, and TypeScript where your character can walk, jump, and interact with the environment!

## ✨ Features

- 🏃 **Character Movement**: Walk left/right using arrow keys or A/D
- 🦘 **Jump Mechanics**: Press SPACE to jump with realistic physics
- 🎯 **Interactive Elements**: Jump and hit the START button to activate
- 🔄 **State Transitions**: START button transforms to PREDICT button with smooth animation
- 🎬 **Smooth Animations**: Walking cycles, jump sequences, and screen transitions
- 🎨 **Pixel Perfect**: Crisp pixel art rendering
- 🐛 **Debug Mode**: Position and state info in development

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Add Your Game Assets

#### Character Sprites (PNG format, 64x64 recommended)
Place in `/public/character/`:
- `front.png` - Idle/front-facing sprite
- `walk1.png` - Walk animation frame 1
- `walk2.png` - Walk animation frame 2  
- `jump-start.png` - Jump start animation
- `jump.png` - Mid-air jump
- `jump-end.png` - Landing animation

#### Environment Assets
Place in `/public/env/`:
- `background.png` - Your game background (like your pixel art scene)
- `start-button.svg` - The START button SVG

### 3. Run the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to play!

## 🎮 Controls

| Key | Action |
|-----|--------|
| **← →** or **A D** | Move left/right |
| **SPACE** | Jump |

## 🎯 Game Flow

1. **Initial State**: Character stands on platform, START button pulses
2. **Jump Action**: Use SPACE to jump and aim for the START button
3. **Hit START**: When character collides with button:
   - ✅ Screen shifts up smoothly (50px)
   - ✅ "LET'S GO!" text appears with bounce animation
   - ✅ START button transforms to PREDICT button
   - ✅ Game officially starts!

## 🛠️ Customization

All game constants are in `app/page.tsx`:

### Physics Settings
```typescript
const GRAVITY = 0.6;           // Falling speed (higher = faster fall)
const JUMP_FORCE = -15;        // Jump power (more negative = higher)
const MOVE_SPEED = 4;          // Walking speed
const PLATFORM_Y = 350;        // Platform height (adjust for your background)
```

### Button Position
```typescript
const START_BUTTON_POS = { 
  x: 610,      // Horizontal position
  y: 480,      // Vertical position  
  width: 150,  // Button width
  height: 60   // Button height
};
```

### Character Size
```typescript
const CHARACTER_WIDTH = 64;
const CHARACTER_HEIGHT = 64;
```

## 📁 Project Structure

```
day18/
├── app/
│   ├── page.tsx          # 🎮 Main game component
│   ├── layout.tsx        # Layout wrapper
│   ├── globals.css       # Global styles + pixel font
│   └── favicon.ico
├── public/
│   ├── character/        # 👾 Character sprite PNGs
│   │   ├── front.png
│   │   ├── walk1.png
│   │   ├── walk2.png
│   │   ├── jump-start.png
│   │   ├── jump.png
│   │   └── jump-end.png
│   └── env/              # 🌍 Environment assets
│       ├── background.png
│       └── start-button.svg
├── package.json
├── tsconfig.json
└── README.md
```

## 🎨 Character Animation States

1. **idle** - Standing still (`front.png`)
2. **walk** - Moving left/right (alternates `walk1.png` ↔ `walk2.png`)
3. **jumpStart** - Beginning of jump (`jump-start.png`)
4. **jump** - In mid-air (`jump.png`)
5. **jumpEnd** - Landing (`jump-end.png` → idle)

## 🐛 Troubleshooting

### Images not showing?
- Verify PNGs are in `/public/character/` with exact filenames (case-sensitive)
- Check browser console for 404 errors
- Make sure files have `.png` extension

### Background not displaying?
- Confirm `background.png` is in `/public/env/`
- Check file size isn't too large (optimize if needed)
- Try a different image to test

### Button collision not working?
- Adjust `START_BUTTON_POS` coordinates to match your background
- Enable debug mode to see character position (bottom-left corner)
- Make sure character can physically reach the button

### Walk animation choppy?
- Ensure both `walk1.png` and `walk2.png` exist
- Check animation interval (150ms default in useEffect)
- Verify PNG files load correctly in browser

## 💡 Tips for Best Results

1. **Test Collision**: Use debug mode to see exact character coordinates
2. **Sprite Consistency**: Keep all sprites the same size (64x64)
3. **Platform Height**: Adjust `PLATFORM_Y` to match where your wall/ground is
4. **Jump Tuning**: Increase `JUMP_FORCE` (more negative) for higher jumps
5. **Pixel Perfect**: The `.pixelated` CSS class keeps sprites crisp

## 🚀 Extension Ideas

- [ ] Add sound effects (jump, collision, background music)
- [ ] Create multiple levels with different backgrounds
- [ ] Add collectible items or power-ups
- [ ] Implement enemies or moving obstacles
- [ ] Add scoring system
- [ ] Create mobile touch controls
- [ ] Add particle effects for collisions
- [ ] Implement double jump mechanic
- [ ] Add checkpoints or save system

## 📝 Asset Specifications

### Character Sprites
- **Format**: PNG with transparency
- **Size**: 64x64 pixels (or consistent aspect ratio)
- **Style**: Pixel art, cartoon, or sprite-based
- **Background**: Transparent

### Environment
- **Background**: PNG, 1200x600px minimum
- **Button**: SVG for crisp scaling
- **Style**: Should match your character aesthetic

## 🎓 Technical Stack

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Custom CSS
- **Animation**: CSS transitions + requestAnimationFrame
- **Physics**: Custom gravity/velocity system
- **Collision**: AABB (Axis-Aligned Bounding Box)
- **Font**: Press Start 2P (Google Fonts)

---

**Happy Gaming! 🎮✨**

Built as part of the 30 Days 30 Projects challenge!
