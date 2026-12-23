export {};

declare module '@/domains/executive-office' {
  interface ExecutiveOfficeMember {
    name: string;
    role: string;
    photo: string;
    photoWidth: number;
    photoHeight: number;
    linkedInUrl?: string;
    email?: string;
  }
}
