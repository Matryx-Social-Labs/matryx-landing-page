# Product Demo Mockup Guide

## Overview
The Product Demo section (Section 4) now includes interactive placeholders where you can add your product screenshots or videos. This guide explains how to add your mockups.

## Two Options for Adding Mockups

### Option 1: Individual Screen Mockups (Recommended for Step-by-Step Demo)

Create PNG or JPG images for each step and place them in the `/public/demo/` folder:

#### Required Files:
```
/public/demo/
  ├── checkin-screen.png      (Step 1: Auto Check-in)
  ├── chatroom-screen.png     (Step 2: Anonymous Chatroom)
  ├── wave-screen.png         (Step 3: Wave to Connect)
  ├── analytics-screen.png    (Step 4: Live Analytics)
  └── sponsor-screen.png      (Step 5: Sponsor Integration)
```

#### Image Specifications:
- **Format**: PNG or JPG
- **Dimensions**: 1080x1920px (9:16 aspect ratio - standard mobile screen)
- **File Size**: Keep under 500KB per image for fast loading
- **Content**: Should show the actual app screen for that step
- **Style**: 
  - Use your actual app design
  - Can include device frame or just the screen
  - Ensure text is readable
  - Use high contrast for better visibility

#### How to Update:
1. Create your mockup images following the specifications above
2. Name them exactly as listed above
3. Place them in `/public/demo/` folder
4. The component will automatically detect and display them

---

### Option 2: Pre-recorded Video (Recommended for Complete Flow Demo)

Record a single video showing the complete user flow from check-in to sponsor interaction.

#### Required File:
```
/public/demo/product-demo-video.mp4
```

#### Video Specifications:
- **Format**: MP4 (H.264 codec recommended)
- **Duration**: 30-60 seconds (optimal: 45 seconds)
- **Dimensions**: 1080x1920px (9:16 aspect ratio - portrait)
- **File Size**: Keep under 10MB for fast loading
- **Audio**: Silent or with subtle background music (no voiceover needed)
- **Content**: Should show the complete flow:
  1. User arrives and auto check-in
  2. Entering anonymous chatroom
  3. Waving at people
  4. Unlocking profiles and chatting
  5. Organizer seeing analytics
  6. Sponsor integration appearing

#### Recording Tips:
1. **Use a screen recording tool**:
   - iOS: Built-in screen recording
   - Android: Built-in screen recording or third-party app
   - Emulator: Use screen recording software

2. **Recording Best Practices**:
   - Record in portrait mode
   - Use a real device or high-quality emulator
   - Show smooth transitions between screens
   - Highlight key features with brief pauses
   - Keep it concise - investors want to see the flow quickly

3. **Post-Production (Optional)**:
   - Add subtle zoom-ins on key features
   - Add text overlays for step numbers (optional)
   - Ensure smooth transitions
   - Optimize file size without losing quality

#### How to Update:
1. Record your video following the specifications
2. Name it `product-demo-video.mp4`
3. Place it in `/public/demo/` folder
4. Update the component code to use video mode (see below)

---

## Technical Implementation

### For Individual Screen Mockups:
The component automatically detects PNG/JPG files. No code changes needed.

### For Video Mode:
If you want to use the video option, you'll need to update the component:

1. Open `/components/pitch/ProductDemoSection.tsx`
2. Find the `playVideo` state (line ~20)
3. Change `const [playVideo, setPlayVideo] = useState(false);` to `const [playVideo, setPlayVideo] = useState(true);`

Or add a toggle button to let users choose between step-by-step and video mode.

---

## Recommended Approach

**For Investor Pitch**: We recommend **Option 2 (Video)** because:
- Shows the complete flow in one seamless experience
- More engaging and professional
- Faster to consume (30-60 seconds vs clicking through 5 steps)
- Better demonstrates the "aha moment"
- Investors can see the product in action immediately

**For Detailed Demo**: Use **Option 1 (Individual Screens)** if you want investors to:
- Study each step in detail
- Understand the flow step-by-step
- See specific features highlighted

---

## Current Placeholder Behavior

Right now, the component shows:
- Step numbers in gradient circles
- Step titles and descriptions
- Placeholder UI elements
- Instructions for adding mockups

Once you add your files, they will automatically replace the placeholders.

---

## File Structure After Adding Mockups

```
/public/
  ├── demo/
  │   ├── checkin-screen.png
  │   ├── chatroom-screen.png
  │   ├── wave-screen.png
  │   ├── analytics-screen.png
  │   ├── sponsor-screen.png
  │   └── product-demo-video.mp4 (optional)
  └── blendn-logo-animation.mp4 (already added)
```

---

## Need Help?

If you need assistance with:
- Creating mockups: Use design tools like Figma, Sketch, or even screenshots from your app
- Recording videos: Use built-in screen recording on your device
- Optimizing files: Use tools like ImageOptim (images) or HandBrake (videos)

---

## Quick Start Checklist

- [ ] Decide: Individual screens or video?
- [ ] Create/record your mockups following specifications
- [ ] Name files correctly
- [ ] Place files in `/public/demo/` folder
- [ ] Test locally: `npm run dev` and visit `/pitch`
- [ ] Verify images/videos load correctly
- [ ] Optimize file sizes if needed
- [ ] Deploy and test on production

---

**Note**: The component is designed to gracefully handle missing files - it will show placeholders until you add your mockups. This allows you to deploy the pitch page immediately and add mockups later.

