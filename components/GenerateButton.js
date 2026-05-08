import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { COLORS, MONO } from '../constants/theme';

/**
 * Botão principal para gerar o QR Code.
 *
 * @prop {Function} onPress - Callback ao pressionar o botão
 */
export default function GenerateButton({ onPress }) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress} activeOpacity={0.8}>
      <Text style={styles.label}>GERAR QR CODE</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: COLORS.accent,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 24,
  },
  label: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 2,
    fontFamily: MONO,
  },
});