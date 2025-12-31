# 3D House Model Viewer - Expo App

A React Native Expo application for viewing 3D residential house interior models optimized for mobile devices.

## Features

- **3D Model Rendering**: Load and display GLB/GLTF 3D models
- **Camera Controls**: 
  - Orbit rotation (one finger)
  - Pan (two finger drag)
  - Zoom (pinch gesture)
- **Optimized for Mobile**: Low-to-medium poly count, optimized textures
- **Real-world Scale**: Models use meter-based scaling
- **Modern UI**: Clean interface with gesture-based controls

## Setup

1. Install dependencies:
```bash
npm install
```

2. Add your GLB file:
   - Place your `house.glb` file in `assets/models/house.glb`
   - Or update the path in `app/index.tsx` to point to your model file

3. Start the development server:
```bash
npm start
```

4. Run on your device:
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app on your physical device

## Project Structure

```
├── app/
│   ├── _layout.tsx      # Root layout
│   └── index.tsx        # Main screen
├── components/
│   └── HouseModelViewer.tsx  # 3D viewer component
├── assets/
│   └── models/
│       └── house.glb    # Your 3D model file (add here)
└── package.json
```

## Model Requirements

- Format: GLB or GLTF
- Scale: Real-world meters
- Pivot: Centered
- Poly count: Low-to-medium for mobile performance
- Textures: Baked and optimized (2K max)

## Camera Controls

- **Rotate**: Single finger drag
- **Zoom**: Pinch gesture
- **Pan**: Two finger drag

## Dependencies

- `expo`: Expo SDK
- `@react-three/fiber`: React renderer for Three.js
- `@react-three/drei`: Useful helpers for react-three/fiber
- `three`: 3D graphics library
- `expo-gl`: WebGL support for Expo
- `react-native-gesture-handler`: Gesture handling

## Notes

- The app is optimized for mobile viewing with performance considerations
- Models are automatically centered and scaled on load
- Lighting is configured for indoor viewing with neutral tones
- Grid helper is included for spatial reference

