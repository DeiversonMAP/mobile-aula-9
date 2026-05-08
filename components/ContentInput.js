import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { COLORS, MONO, PLACEHOLDERS, KEYBOARD_TYPES } from '../constants/theme';

/**
 * Campo de texto para o conteúdo do QR Code.
 * Adapta placeholder e tipo de teclado conforme a aba ativa.
 *
 * @prop {string}   activeTab   - Aba ativa (define placeholder e teclado)
 * @prop {string}   value       - Valor atual do input
 * @prop {Function} onChangeText - Callback de mudança de texto
 * @prop {Function} onSubmit    - Callback ao pressionar "Done" no teclado
 */
export default function ContentInput({ activeTab, value, onChangeText, onSubmit }) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>CONTEÚDO</Text>
      <TextInput
        style={styles.input}
        placeholder={PLACEHOLDERS[activeTab]}
        placeholderTextColor={COLORS.muted}
        value={value}
        onChangeText={onChangeText}
        keyboardType={KEYBOARD_TYPES[activeTab]}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="done"
        onSubmitEditing={onSubmit}
      />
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
  input: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 14,
    color: COLORS.text,
    fontSize: 14,
  },
});