import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, MONO } from '../constants/theme';

/**
 * Cabeçalho fixo do app com título e subtítulo.
 */
export default function Header() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>QR FORGE</Text>
      <Text style={styles.subtitle}>gerador de qr CODE</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.surface,
    paddingVertical: 16,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  title: {
    color: COLORS.accent,
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 4,
    fontFamily: MONO,
  },
  subtitle: {
    color: COLORS.muted,
    fontSize: 11,
    letterSpacing: 2,
    marginTop: 2,
  },
});