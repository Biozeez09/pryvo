export const siteConfig = {
  name: "Pryvo Logistics",
  shortName: "Pryvo",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/+$/, ""),
  email: "",
  phone: "",
  address: "",
  social: {
    x: "",
    instagram: "",
    facebook: "",
    linkedin: "",
  },
} as const;

export function hasValue(value: string): boolean {
  return value.trim().length > 0;
}
