import React from 'react';
import {C} from '../theme';

// Simple line icons (stroke based) on a 48x48 grid.
const S: React.FC<{size: number; color?: string; children: React.ReactNode; sw?: number}> = ({size, color = C.blueLight, children, sw = 2.6}) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={{display: 'block', flexShrink: 0}}>
    {children}
  </svg>
);

export type IconName =
  | 'van'
  | 'reefer'
  | 'flatbed'
  | 'fuel'
  | 'road'
  | 'truck'
  | 'box'
  | 'negotiate'
  | 'calculator'
  | 'route'
  | 'document'
  | 'shield'
  | 'check';

export const Icon: React.FC<{name: IconName | string; size: number; color?: string}> = ({name, size, color}) => {
  switch (name) {
    case 'van':
      return (
        <S size={size} color={color}>
          <rect x="3" y="12" width="28" height="20" rx="2" />
          <path d="M31 18h7l6 7v7H31z" />
          <circle cx="11" cy="36" r="3.5" />
          <circle cx="37" cy="36" r="3.5" />
        </S>
      );
    case 'reefer':
      return (
        <S size={size} color={color}>
          <rect x="3" y="12" width="28" height="20" rx="2" />
          <path d="M31 18h7l6 7v7H31z" />
          <circle cx="11" cy="36" r="3.5" />
          <circle cx="37" cy="36" r="3.5" />
          <path d="M17 16v12M12 19l10 6M22 19l-10 6" />
        </S>
      );
    case 'flatbed':
      return (
        <S size={size} color={color}>
          <path d="M3 30h28" />
          <rect x="7" y="21" width="9" height="9" rx="1" />
          <rect x="18" y="24" width="9" height="6" rx="1" />
          <path d="M31 18h7l6 7v7H31z" />
          <path d="M3 30v2h28" />
          <circle cx="11" cy="36" r="3.5" />
          <circle cx="37" cy="36" r="3.5" />
        </S>
      );
    case 'fuel':
      return (
        <S size={size} color={color}>
          <rect x="8" y="8" width="18" height="34" rx="2" />
          <path d="M12 16h10" />
          <path d="M26 20h5a3 3 0 0 1 3 3v11a3 3 0 0 0 6 0V18l-5-6" />
        </S>
      );
    case 'road':
      return (
        <S size={size} color={color}>
          <path d="M16 6 8 42M32 6l8 36M24 8v6M24 20v8M24 34v6" />
        </S>
      );
    case 'truck':
      return (
        <S size={size} color={color}>
          <rect x="3" y="12" width="28" height="20" rx="2" />
          <path d="M31 18h7l6 7v7H31z" />
          <circle cx="11" cy="36" r="3.5" />
          <circle cx="37" cy="36" r="3.5" />
        </S>
      );
    case 'box':
      return (
        <S size={size} color={color}>
          <path d="M24 4 42 13v22L24 44 6 35V13z" />
          <path d="M6 13l18 9 18-9M24 22v22" />
        </S>
      );
    case 'negotiate':
      return (
        <S size={size} color={color}>
          <path d="M6 10h22a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H15l-6 5v-5H6a3 3 0 0 1-3-3V13a3 3 0 0 1 3-3z" />
          <path d="M35 18h7a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3h-2v5l-6-5h-9a3 3 0 0 1-3-3v-2" />
          <path d="M17 13v10M20 15h-4a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4h-4" />
        </S>
      );
    case 'calculator':
      return (
        <S size={size} color={color}>
          <rect x="9" y="4" width="30" height="40" rx="3" />
          <rect x="14" y="9" width="20" height="9" rx="1" />
          <path d="M16 25h2M24 25h2M32 25h0M16 32h2M24 32h2M16 39h2M24 39h2M32 31v8" />
        </S>
      );
    case 'route':
      return (
        <S size={size} color={color}>
          <circle cx="11" cy="37" r="4" />
          <path d="M37 18c0 7-8 14-8 14s-8-7-8-14a8 8 0 0 1 16 0z" />
          <circle cx="29" cy="18" r="2.5" />
          <path d="M15 37h10a6 6 0 0 0 0-12h-2" strokeDasharray="3 4" />
        </S>
      );
    case 'document':
      return (
        <S size={size} color={color}>
          <path d="M28 4H11a3 3 0 0 0-3 3v34a3 3 0 0 0 3 3h26a3 3 0 0 0 3-3V16z" />
          <path d="M28 4v12h12M15 24h18M15 31h12" />
          <path d="M28 40l3-1 9-9-2-2-9 9z" />
        </S>
      );
    case 'shield':
      return (
        <S size={size} color={color}>
          <path d="M24 4 40 10v12c0 10-7 18-16 22C15 40 8 32 8 22V10z" />
          <path d="M18 18l12 12M30 18 18 30" />
        </S>
      );
    case 'check':
      return (
        <S size={size} color={color} sw={4}>
          <path d="M11 25l9 9 17-19" />
        </S>
      );
    default:
      return null;
  }
};
