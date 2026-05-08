import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';

/**
 * Par de botões secundários: Salvar e Compartilhar.
 *
 * @prop {Function} onSave  - Callback do botão Salvar
 * @prop {Function} onShare - Callback do botão Compartilhar
 */
export default function ActionButtons({ onSave, onShare }) {
  return (
    <View style={styles.row}>
      <TouchableOpacity style={styles.button} onPress={onSave} activeOpacity={0.8}>
        <Text style={styles.label}>💾  Salvar</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={onShare} activeOpacity={0.8}>
        <Text style={styles.label}>↗  Compartilhar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  button: {
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
    backgroundColor: COLORS.surface,
  },
  label: {
    color: COLORS.accent,
    fontSize: 13,
    fontWeight: '500',
  },
});