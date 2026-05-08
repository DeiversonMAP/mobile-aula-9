import { Platform } from 'react-native';

// ── Paleta de cores do app ─────────────────────────────────────────────────
export const COLORS = {
  bg:      '#0f0e17',
  surface: '#1a1a2e',
  border:  '#2d2b55',
  accent:  '#a78bfa',
  text:    '#e2e8f0',
  muted:   '#6b7280',
  white:   '#ffffff',
};

// ── Família de fontes mono ─────────────────────────────────────────────────
export const MONO = Platform.OS === 'ios' ? 'Courier New' : 'monospace';

// ── Opções de cor para o QR Code ───────────────────────────────────────────
export const QR_COLORS = [
  { label: 'Escuro', value: '#1a1a2e' },
  { label: 'Roxo',   value: '#7c3aed' },
  { label: 'Verde',  value: '#059669' },
  { label: 'Âmbar',  value: '#d97706' },
  { label: 'Azul',   value: '#2563eb' },
  { label: 'Coral',  value: '#e11d48' },
];

// ── Abas de tipo de conteúdo ───────────────────────────────────────────────
export const TABS = ['URL', 'Texto', 'E-mail', 'Telefone'];

// ── Placeholder de cada aba ────────────────────────────────────────────────
export const PLACEHOLDERS = {
  URL:      'https://exemplo.com.br',
  Texto:    'Digite seu texto aqui...',
  'E-mail': 'seuemail@exemplo.com',
  Telefone: '+55 32 99999-0000',
};

// ── Tipo de teclado de cada aba ────────────────────────────────────────────
export const KEYBOARD_TYPES = {
  URL:      'default',
  Texto:    'default',
  'E-mail': 'email-address',
  Telefone: 'phone-pad',
};

// ── Tamanho padrão do QR Code ──────────────────────────────────────────────
export const QR_SIZE = 200;