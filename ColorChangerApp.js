import React, { useState } from 'react';
import { View, Button, StyleSheet } from 'react-native';

export default function ColorChangerApp() {
  const [color, setColor] = useState('white');

  return (
    <View style={[styles.container, { backgroundColor: color }]}>
      <Button title="White" onPress={() => setColor('white')} />
      <Button title="Light Blue" onPress={() => setColor('lightblue')} />
      <Button title="Light Green" onPress={() => setColor('lightgreen')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' }
});