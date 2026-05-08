import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, MONO, QR_COLORS } from '../constants/theme';

/**
 * Grade de opções de cor para o QR Code.
 *
 * @prop {string}   selectedColor - Cor atualmente selecionada (hex)
 * @prop {Function} onSelect      - Callback chamado com o hex da cor escolhida
 */
export default function ColorPicker({ selectedColor, onSelect }) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>COR DO QR CODE</Text>
      <View style={styles.grid}>
        {QR_COLORS.map(c => {
          const isActive = selectedColor === c.value;
          return (
            <TouchableOpacity
              key={c.value}
              style={[styles.option, isActive && styles.optionActive]}
              onPress={() => onSelect(c.value)}
              activeOpacity={0.7}
            >
              <View style={[styles.dot, { backgroundColor: c.value }]} />
              <Text style={[styles.optionLabel, isActive && styles.optionLabelActive]}>
                {c.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  label: {
    color: COLORS.accent,
    fontSize: 10,
    letterSpacing: 2,
    fontFamily: MONO,
    marginBottom: 8,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  option: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 10,
    alignItems: 'center',
    minWidth: 60,
  },
  optionActive: {
    borderColor: COLORS.accent,
    backgroundColor: '#1e1b3a',
  },
  dot: {
    width: 18,
    height: 18,
    borderRadius: 9,
    marginBottom: 4,
  },
  optionLabel: {
    color: COLORS.muted,
    fontSize: 9,
    fontFamily: MONO,
  },
  optionLabelActive: {
    color: COLORS.accent,
  },
});