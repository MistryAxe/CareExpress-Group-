import { StyleSheet } from 'react-native';



export const tokens = {
  spacing: {
    xs: 6,
    sm: 10,
    md: 16,
    base: 16,
    lg: 20,
    xl: 28,
    '2xl': 32,
    '3xl': 40,
    '4xl': 48,
  },
  typography: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 28,
    '4xl': 32,
  },
  radius: {
    sm: 8,
    md: 12,
    lg: 16,
    full: 9999,
  },
  shadows: {
    sm: {
      shadowColor: 'rgba(0,0,0,0.06)',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 1,
      shadowRadius: 2,
      elevation: 1,
    },
    md: {
      shadowColor: 'rgba(0,0,0,0.1)',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 1,
      shadowRadius: 6,
      elevation: 3,
    },
    lg: {
      shadowColor: 'rgba(0,0,0,0.15)',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 1,
      shadowRadius: 12,
      elevation: 6,
    },
  },
};

export const lightTheme = {
  mode: 'light',
  colors: {
    primary: '#6C63FF',     
    primaryAccent: '#f97316', 
    secondary: '#8B5CF6',
    background: '#F8F9FB',
    surface: '#FFFFFF',
    border: '#E6E9EE',
    text: '#111827',
    subtext: '#4B5563',
    placeholder: '#9CA3AF',
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    muted: '#F3F4F6',
    shadow: 'rgba(16,24,40,0.06)',
  },
};

export const darkTheme = {
  mode: 'dark',
  colors: {
    primary: '#8B80FF',
    primaryAccent: '#fb923c',
    secondary: '#A78BFA',
    background: '#0B0B0D',
    surface: '#111215',
    border: '#1F2937',
    text: '#F8FAFC',
    subtext: '#9CA3AF',
    placeholder: '#6B7280',
    success: '#34D399',
    warning: '#FBBF24',
    error: '#F87171',
    muted: '#0F1724',
    shadow: 'rgba(255,255,255,0.03)',
  },
};

export const getTheme = (colorScheme) => (colorScheme === 'dark' ? darkTheme : lightTheme);

export function createStyles(theme = lightTheme) {
  const { colors } = theme;
  const s = StyleSheet.create({

    button: {
      base: {
        height: 56,
        borderRadius: tokens.radius.md,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: tokens.spacing.xl,
      },
      primary: {
        backgroundColor: colors.primary,
        ...tokens.shadows.lg,
      },
      primaryDisabled: {
        backgroundColor: lighten(colors.primary, 0.35),
        opacity: 0.7,
      },
      primaryText: {
        color: theme.mode === 'dark' ? '#0B0B0D' : '#FFFFFF',
        fontSize: tokens.typography.lg,
        fontWeight: '600',
      },
      secondary: {
        backgroundColor: colors.surface,
        borderWidth: 2,
        borderColor: colors.primary,
      },
      secondaryText: {
        color: colors.primary,
        fontSize: tokens.typography.lg,
        fontWeight: '600',
      },
      ghost: {
        backgroundColor: 'transparent',
      },
      ghostText: {
        color: colors.primary,
        fontSize: tokens.typography.base,
        fontWeight: '500',
      },
    },

    input: {
      container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.mode === 'dark' ? colors.surface : colors.muted,
        borderRadius: tokens.radius.md,
        borderWidth: 1,
        borderColor: colors.border,
        marginBottom: tokens.spacing.md,
        paddingHorizontal: tokens.spacing.base,
        height: 56,
      },
      containerFocused: {
        borderColor: colors.primary,
        backgroundColor: theme.mode === 'dark' ? adjustOpacity(colors.surface, 0.96) : '#FFFFFF',
      },
      input: {
        flex: 1,
        fontSize: tokens.typography.base,
        color: colors.text,
      },
      label: {
        fontSize: tokens.typography.sm,
        color: colors.subtext,
        marginBottom: tokens.spacing.xs,
      },
      placeholder: {
        color: colors.placeholder,
      },
    },

    layout: {
      safeArea: {
        flex: 1,
        backgroundColor: colors.background,
      },
      container: {
        flex: 1,
        maxWidth: 900,
        width: '100%',
        alignSelf: 'center',
        paddingHorizontal: tokens.spacing.md,
      },
      keyboardView: {
        flex: 1,
      },
      scrollContainer: {
        flexGrow: 1,
        paddingHorizontal: tokens.spacing.lg,
        paddingTop: tokens.spacing['3xl'],
        paddingBottom: tokens.spacing.lg,
      },
      card: {
        backgroundColor: colors.surface,
        borderRadius: tokens.radius.lg,
        padding: tokens.spacing.lg,
        marginBottom: tokens.spacing.md,
        borderWidth: 1,
        borderColor: colors.border,
        ...tokens.shadows.md,
      },
      footerSection: {
        marginTop: tokens.spacing.lg,
        alignItems: 'center',
      },
    },

    text: {
      h1: {
        fontSize: tokens.typography['4xl'],
        fontWeight: '700',
        color: colors.text,
      },
      h2: {
        fontSize: tokens.typography['3xl'],
        fontWeight: '600',
        color: colors.text,
      },
      h3: {
        fontSize: tokens.typography['2xl'],
        fontWeight: '600',
        color: colors.text,
      },
      body: {
        fontSize: tokens.typography.base,
        color: colors.text,
      },
      bodySmall: {
        fontSize: tokens.typography.sm,
        color: colors.subtext,
      },
      link: {
        color: colors.primary,
        fontWeight: '600',
      },
      error: {
        color: colors.error,
      },
    },

    util: {
      row: { flexDirection: 'row' },
      center: { alignItems: 'center', justifyContent: 'center' },
      alignCenter: { alignItems: 'center' },
      justifyCenter: { justifyContent: 'center' },
      mt1: { marginTop: tokens.spacing.xs },
      mt2: { marginTop: tokens.spacing.sm },
      mt3: { marginTop: tokens.spacing.md },
      mb1: { marginBottom: tokens.spacing.xs },
      mb2: { marginBottom: tokens.spacing.sm },
      mb3: { marginBottom: tokens.spacing.md },
      fullWidth: { width: '100%' },
      roundedFull: { borderRadius: tokens.radius.full },
    },

    badge: {
      container: {
        paddingVertical: 6,
        paddingHorizontal: 10,
        borderRadius: tokens.radius.full,
        backgroundColor: colors.primary,
      },
      text: {
        color: theme.mode === 'dark' ? '#0B0B0D' : '#fff',
        fontWeight: '600',
      },
    },

    tabBar: {
      background: {
        position: 'absolute',
        left: 12,
        right: 12,
        bottom: 12,
        height: 72,
        borderRadius: 20,
        backgroundColor: theme.mode === 'dark' ? adjustOpacity(colors.surface, 0.98) : '#FFFFFF',
        borderWidth: 1,
        borderColor: colors.border,
        alignItems: 'center',
        justifyContent: 'center',
        ...tokens.shadows.md,
      },
      item: {
        alignItems: 'center',
        justifyContent: 'center',
      },
      label: {
        fontSize: tokens.typography.sm,
        color: colors.subtext,
      },
    },
  });

  return s;
}

function clamp(n, min = 0, max = 1) {
  return Math.min(max, Math.max(min, n));
}

function hexToRgb(hex) {
  const h = hex.replace('#', '');
  const bigint = parseInt(h, 16);
  if (h.length === 6) {
    return { r: (bigint >> 16) & 255, g: (bigint >> 8) & 255, b: bigint & 255 };
  }
  return { r: 0, g: 0, b: 0 };
}

function rgbToHex(r, g, b) {
  return (
    '#' +
    [r, g, b]
      .map((x) => {
        const hex = x.toString(16);
        return hex.length === 1 ? '0' + hex : hex;
      })
      .join('')
  );
}

function lighten(hex, amount = 0.2) {
  const { r, g, b } = hexToRgb(hex);
  const nr = Math.round(r + (255 - r) * clamp(amount));
  const ng = Math.round(g + (255 - g) * clamp(amount));
  const nb = Math.round(b + (255 - b) * clamp(amount));
  return rgbToHex(nr, ng, nb);
}

function adjustOpacity(hex, alpha = 0.9) {
  const { r, g, b } = hexToRgb(hex);

  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export default {
  tokens,
  lightTheme,
  darkTheme,
  getTheme,
  createStyles,
};
