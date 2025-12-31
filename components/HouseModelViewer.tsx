import React from 'react';
import { View, StyleSheet } from 'react-native';
import {
  FilamentScene,
  FilamentView,
  DefaultLight,
  Model,
  Camera,
} from 'react-native-filament';

interface HouseModelViewerProps {
  modelPath: any;
}

export default function HouseModelViewer({ modelPath }: HouseModelViewerProps) {
  return (
    <View style={styles.container}>
      <FilamentScene>
        <FilamentView style={styles.view}>
          {/* Light source */}
          <DefaultLight />
          
          {/* 3D Model */}
          <Model source={modelPath} />
          
          {/* Camera */}
          <Camera />
        </FilamentView>
      </FilamentScene>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
  },
  view: {
    flex: 1,
  },
});

