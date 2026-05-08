import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, MONO, TABS } from '../constants/theme';

/**
 * Barra de abas para selecionar o tipo de conteúdo do QR Code.
 *
 * @prop {string}   activeTab  - Aba atualmente selecionada
 * @prop {Function} onSelect   - Callback chamado com o nome da nova aba
 */
export default function TabBar({ activeTab, onSelect }) {
  return (
    <View style={styles.container}>
      {TABS.map(tab => (
        <TouchableOpacity
          key={tab}
          style={[styles.tab, activeTab === tab && styles.tabActive]}
          onPress={() => onSelect(tab)}
          activeOpacity={0.7}
        >
          <Text style={[styles.label, activeTab === tab && styles.labelActive]}>
            {tab}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 4,
    marginBottom: 20,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 8,
  },
  tabActive: {
    backgroundColor: COLORS.border,
  },
  label: {
    color: COLORS.muted,
    fontSize: 12,
    fontFamily: MONO,
  },
  labelActive: {
    color: COLORS.accent,
  },
});