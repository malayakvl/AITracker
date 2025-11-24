export const LOAD_FILE_TYPES = {
  rateConfirmation: 'rate_confirmation',
  loadInfo: 'load_info',
} as const;

export type LoadFileType = (typeof LOAD_FILE_TYPES)[keyof typeof LOAD_FILE_TYPES];
