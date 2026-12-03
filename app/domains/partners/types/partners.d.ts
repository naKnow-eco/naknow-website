export {};

declare module '@/domains/partners' {
  interface Partner {
    name: string;
    logo: string;
    logoWidth: number;
    logoHeight: number;
    url: string;
  }
}
