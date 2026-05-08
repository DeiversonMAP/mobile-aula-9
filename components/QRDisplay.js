import React, { forwardRef } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import ViewShot from 'react-native-view-shot';
import { COLORS, MONO, QR_SIZE } from '../constants/theme';

/**
 * Área de exibição do QR Code.
 * Encapsula o ViewShot (para captura de imagem) e mostra
 * um placeholder quando ainda não há valor gerado.
 *
 * A ref é encaminhada para o ViewShot, permitindo que o pai
 * chame viewShotRef.current.capture() na hora de salvar/compartilhar.
 *
 * @prop {string} qrValue   - Valor codificado no QR (vazio = placeholder)
 * @prop {string} qrColor   - Cor de frente do QR Code (hex)
 * @prop {string} caption   - Texto exibido abaixo do QR (geralmente o input do usuário)
 */
const QRDisplay = forwardRef(function QRDisplay({ qrValue, qrColor, caption }, ref) {
  return (
    <View style={styles.container}>
      <ViewShot ref={ref} options={{ format: 'png', quality: 1 }} style={styles.shot}>
        <View style={styles.box}>
          {qrValue ? (
            <QRCode
              value={qrValue}
              size={QR_SIZE}
              color={qrColor}
              backgroundColor={COLORS.white}
              quietZone={10}
            />
          ) : (
            <View style={styles.placeholder}>
              <Text style={styles.placeholderText}>QR aparecerá aqui</Text>
            </View>
          )}
        </View>
      </ViewShot>

      {qrValue ? (
        <Text style={styles.caption} numberOfLines={1}>{caption}</Text>
      ) : null}
    </View>
  );
});

export default QRDisplay;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  shot: {
    backgroundColor: COLORS.white,
    borderRadius: 10,
    padding: 10,
  },
  box: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 220,
    minHeight: 220,
  },
  placeholder: {
    width: QR_SIZE,
    height: QR_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#e5e7eb',
    borderStyle: 'dashed',
    borderRadius: 8,
  },
  placeholderText: {
    color: '#9ca3af',
    fontSize: 13,
    textAlign: 'center',
  },
  caption: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 12,
    fontFamily: MONO,
    maxWidth: 260,
    textAlign: 'center',
  },
});