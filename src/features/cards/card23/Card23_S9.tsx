import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, NativeModules, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ActionButton from '../../../components/common/ActionButton';
import SuccessScreen from '../../../components/common/SuccessScreen';
import { Colors, Spacing, FontSize, FontWeight } from '../../../theme';

const { SecureScreen } = NativeModules;

// Android: real FLAG_SECURE via a small native module (see android/.../SecureScreenModule.kt).
// iOS has no equivalent screenshot-blocking API pre-iOS 17 — renders without enforcement.
const Card23_S9 = () => {
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (Platform.OS === 'android') {
      SecureScreen?.enable?.();
      return () => SecureScreen?.disable?.();
    }
    return undefined;
  }, []);

  if (completed) {
    return <SuccessScreen />;
  }

  return (
    <SafeAreaView style={s.container}>
      <View style={s.header}>
        <Text style={s.heading}>Secure Screen</Text>
        <Text style={s.hint}>
          {Platform.OS === 'android'
            ? 'This screen blocks screenshots (FLAG_SECURE). Attempting to capture it should fail or return a blank image.'
            : 'iOS has no equivalent screenshot-blocking API pre-iOS 17 — this screen renders without enforcement.'}
        </Text>
      </View>
      <View style={s.body}>
        <Text style={s.sensitive}>🔒 Sensitive Content</Text>
      </View>
      <ActionButton label="Continue →" testID="c23-s9-continue" onPress={() => setCompleted(true)} />
    </SafeAreaView>
  );
};

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, padding: Spacing.base },
  header:    { marginBottom: Spacing.xl },
  heading:   { fontSize: FontSize['4xl'], fontWeight: FontWeight.bold, color: Colors.textPrimary, marginBottom: Spacing.xs },
  hint:      { fontSize: FontSize.base, color: Colors.textSecondary },
  body:      { flex: 1, alignItems: 'center', justifyContent: 'center' },
  sensitive: { fontSize: FontSize['2xl'], fontWeight: FontWeight.bold, color: Colors.textPrimary },
});

export default Card23_S9;
