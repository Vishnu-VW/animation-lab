# Quick Setup Guide

## 1. Install Dependencies

```bash
npm install
```

## 2. Add Your GLB File

Place your `house.glb` file in:
```
assets/models/house.glb
```

If your file has a different name, update the path in `app/index.tsx`:

```typescript
modelPath = require('../assets/models/your-file-name.glb');
```

## 3. Start the App

```bash
npm start
```

Then:
- Press `i` for iOS simulator
- Press `a` for Android emulator  
- Scan QR code with Expo Go app on your device

## Features

✅ GLB/GLTF model loading
✅ Touch controls (rotate, zoom, pan)
✅ Automatic model centering and scaling
✅ Optimized for mobile performance
✅ Neutral indoor lighting

## Troubleshooting

**Model not loading?**
- Check that the file path is correct
- Ensure the GLB file is in the `assets/models/` directory
- Check console for any error messages

**Performance issues?**
- Ensure your model has low-to-medium poly count
- Textures should be optimized (2K max)
- Consider reducing model complexity if needed

