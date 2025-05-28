import { UAParser } from "ua-parser-js";


export const cancelEnterSubmit = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
        e.preventDefault();
    }
};

export function isMobileFromUserAgent(userAgent: string): boolean {
  const parser = new UAParser(userAgent);
  return parser.getDevice().type === 'mobile';
}