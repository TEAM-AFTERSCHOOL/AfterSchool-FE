export const colors = {
  gray: {
    0: '#FFFFFF',
    50: '#F9FAFB',
    100: '#F2F4F7',
    200: '#E4E7EC',
    300: '#D0D5DD',
    400: '#98A2B3',
    500: '#667085',
    600: '#475467',
    700: '#344054',
    900: '#101828',
  },

  brand: {
    base: '#1E3A8A',
    hover: '#172E6E',
    pressed: '#0F1F4D',
    soft: '#E3EAF9',
    subtle: '#F2F5FC',
    'soft-hover': '#C6D4F1',
    'soft-pressed': '#9AB1E3',
  },

  text: {
    strong: '#101828',
    body: '#344054',
    sub: '#667085',
    disabled: '#98A2B3',
    'on-brand': '#FFFFFF',
  },

  surface: {
    page: '#FFFFFF',
    subtle: '#F9FAFB',
    muted: '#F2F4F7',
    hover: '#F9FAFB',
    pressed: '#F2F4F7',
  },

  line: {
    default: '#E4E7EC',
    input: '#667085',
    strong: '#98A2B3',
    'input-hover': '#475467',
    focus: '#1E3A8A',
    error: '#CF2F40',
  },

  status: {
    error: '#CF2F40',
    'error-soft': '#FDECEE',
    info: '#2F6FDE',
    'info-soft': '#E8F0FD',
    success: '#17794B',
    'success-soft': '#E6F4EC',
  },

  button: {
    'primary-bg': '#1E3A8A',
    'primary-fg': '#FFFFFF',
    'secondary-bg': '#E3EAF9',
    'secondary-fg': '#1E3A8A',
    'tertiary-bg': '#FFFFFF',
    'tertiary-fg': '#344054',
    'tertiary-stroke': '#98A2B3',
    'disabled-bg': '#F2F4F7',
    'disabled-fg': '#98A2B3',
  },
} as const

export default colors
