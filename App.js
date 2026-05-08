import React, { useState, useRef } from 'react';
import { SafeAreaView, ScrollView, StatusBar, Alert, StyleSheet } from 'react-native';

// ── Constantes ─────────────────────────────────────────────────────────────
import { COLORS, QR_COLORS } from './constants/theme';

// ── Utilitários ────────────────────────────────────────────────────────────
import { buildQRValue, saveQRToGallery, shareQRCode } from './utils/qrHelpers';

// ── Componentes ────────────────────────────────────────────────────────────
import Header         from './components/Header';
import TabBar         from './components/TabBar';
import ContentInput   from './components/ContentInput';
import ColorPicker    from './components/ColorPicker';
import GenerateButton from './components/GenerateButton';
import QRDisplay      from './components/QRDisplay';
import ActionButtons  from './components/ActionButtons';

/**
 * App — orquestrador principal.
 * Mantém apenas o estado global e conecta os componentes entre si.
 */
export default function App() {
  const [activeTab, setActiveTab] = useState('URL');
  const [inputText, setInputText] = useState('');
  const [qrValue,   setQrValue]   = useState('');
  const [qrColor,   setQrColor]   = useState(QR_COLORS[0].value);

  const viewShotRef = useRef(null);

  // ── Troca de aba: limpa input e QR gerado ─────────────────────────────
  function handleTabSelect(tab) {
    setActiveTab(tab);
    setInputText('');
    setQrValue('');
  }

  // ── Gera o valor do QR Code a partir do input ─────────────────────────
  function handleGenerate() {
    const value = buildQRValue(activeTab, inputText);
    if (!value) {
      Alert.alert('Campo vazio', 'Digite um conteúdo para gerar o QR Code.');
      return;
    }
    setQrValue(value);
  }

  // ── Salva na galeria ──────────────────────────────────────────────────
  async function handleSave() {
    if (!qrValue) {
      Alert.alert('Nenhum QR Code', 'Gere um QR Code antes de salvar.');
      return;
    }
    await saveQRToGallery(viewShotRef);
  }

  // ── Compartilha via menu nativo ───────────────────────────────────────
  async function handleShare() {
    if (!qrValue) {
      Alert.alert('Nenhum QR Code', 'Gere um QR Code antes de compartilhar.');
      return;
    }
    await shareQRCode(viewShotRef, qrValue);
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.surface} />

      <Header />

      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >
        <TabBar
          activeTab={activeTab}
          onSelect={handleTabSelect}
        />

        <ContentInput
          activeTab={activeTab}
          value={inputText}
          onChangeText={setInputText}
          onSubmit={handleGenerate}
        />

        <ColorPicker
          selectedColor={qrColor}
          onSelect={setQrColor}
        />

        <GenerateButton onPress={handleGenerate} />

        <QRDisplay
          ref={viewShotRef}
          qrValue={qrValue}
          qrColor={qrColor}
          caption={inputText}
        />

        <ActionButtons
          onSave={handleSave}
          onShare={handleShare}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  scroll: {
    padding: 20,
    paddingBottom: 40,
  },
});