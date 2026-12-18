// Palette from the "Expense Sharing App – Proposed Design" canvas.

export const colors = {
  // Surfaces
  pageBg: '#F4F5F7',
  surface: '#FFFFFF',
  surfaceMuted: '#F9FAFB',

  // Borders
  border: '#E5E7EB',
  borderStrong: '#D1D5DB',
  divider: '#F3F4F6',

  // Text
  text: '#111827',
  textSecondary: '#374151',
  textMuted: '#4B5563',

  // Brand / actions
  primary: '#2563EB',
  primaryText: '#1D4ED8',
  primaryHover: '#1E3A8A',
  primarySoft: '#EFF6FF',
  onPrimary: '#FFFFFF',

  // Balance states
  positive: '#047857', // gets back
  negative: '#B91C1C', // owes, remove
  neutral: '#4B5563', // settled up

  // Overlays
  backdrop: 'rgba(17, 24, 39, 0.55)', // dark layer behind modals
} as const;

export type AvatarTone = { bg: string; fg: string };

// Member avatar colours, assigned in order and repeated after the fourth.
export const avatarTones: readonly AvatarTone[] = [
  { bg: '#DBEAFE', fg: '#1E3A8A' }, // blue
  { bg: '#FEF3C7', fg: '#78350F' }, // amber
  { bg: '#CCFBF1', fg: '#115E59' }, // teal
  { bg: '#EDE9FE', fg: '#4C1D95' }, // violet
];

export const avatarTone = (index: number): AvatarTone =>
  avatarTones[index % avatarTones.length];

export const balanceColor = (amount: number): string =>
  amount > 0 ? colors.positive : amount < 0 ? colors.negative : colors.neutral;
