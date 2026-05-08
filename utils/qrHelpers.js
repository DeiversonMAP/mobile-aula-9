import { Alert, Share } from 'react-native';
import * as MediaLibrary from 'expo-media-library';
import * as Sharing from 'expo-sharing';

/**
 * Monta o valor do QR Code com prefixo correto para cada tipo de aba.
 * @param {string} tab   - Aba ativa ('URL' | 'Texto' | 'E-mail' | 'Telefone')
 * @param {string} input - Texto digitado pelo usuário
 * @returns {string} Valor final para o QR Code, ou '' se vazio
 */
export function buildQRValue(tab, input) {
  if (!input.trim()) return '';
  switch (tab) {
    case 'E-mail':   return `mailto:${input}`;
    case 'Telefone': return `tel:${input}`;
    default:         return input;
  }
}

/**
 * Captura o QR Code via ViewShot e salva na galeria do dispositivo.
 * @param {React.RefObject} viewShotRef - Ref do componente ViewShot
 */
export async function saveQRToGallery(viewShotRef) {
  try {
    const { status } = await MediaLibrary.requestPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permissão negada', 'Precisamos de acesso à galeria para salvar.');
      return;
    }
    const uri = await viewShotRef.current.capture();
    await MediaLibrary.saveToLibraryAsync(uri);
    Alert.alert('Salvo! ✅', 'QR Code salvo na galeria com sucesso.');
  } catch {
    Alert.alert('Erro', 'Não foi possível salvar a imagem.');
  }
}

/**
 * Captura o QR Code via ViewShot e abre o menu de compartilhamento nativo.
 * @param {React.RefObject} viewShotRef - Ref do componente ViewShot
 * @param {string}          qrValue     - Valor textual do QR (fallback)
 */
export async function shareQRCode(viewShotRef, qrValue) {
  try {
    const uri = await viewShotRef.current.capture();
    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(uri, { mimeType: 'image/png' });
    } else {
      await Share.share({ message: qrValue });
    }
  } catch {
    Alert.alert('Erro', 'Não foi possível compartilhar.');
  }
}