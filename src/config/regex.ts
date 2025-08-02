export interface RegexPatterns {
  password: RegExp;
  url: RegExp;
}

export const regex: RegexPatterns = {
  password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\\$%\\^&\\*])(?=.{8,})/,
  url: /^(https?|ftp):\/\/[^\s/$.?#].[^\s]*$/i,
};
