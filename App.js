import { setAudioModeAsync } from 'expo-audio';
import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  useEffect(() => {
    setAudioModeAsync({ playsInSilentMode: true });
  }, []);

  return (
    <View style={styles.container}>
      <Text>expo-audio loaded</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
});
