export function languageAlternates(path = ""): Record<string, string> {
  const clean = path.replace(/^\/+|\/+$/g, "");
  const suffix = clean.length > 0 ? `${clean}/` : "";

  return {
    en: `/en/${suffix}`,
    ha: `/ha/${suffix}`,
    ar: `/ar/${suffix}`,
    "x-default": `/en/${suffix}`,
  };
}

export function canonicalPath(locale: string, path = ""): string {
  const clean = path.replace(/^\/+|\/+$/g, "");
  return clean.length > 0 ? `/${locale}/${clean}/` : `/${locale}/`;
}

export function safeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
