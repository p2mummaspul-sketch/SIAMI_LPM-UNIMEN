export interface ParsedGoogleLink {
  isValid: boolean;
  normalizedUrl: string;
  serviceLabel: string;
  hostname: string;
  error?: string;
}

const ALLOWED_EXACT_HOSTS = new Set(['google.com', 'goo.gl', 'g.co', 'forms.gle']);

function isAllowedGoogleHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  if (ALLOWED_EXACT_HOSTS.has(host)) return true;
  return host.endsWith('.google.com');
}

function detectGoogleServiceLabel(url: URL): string {
  const host = url.hostname.toLowerCase();
  const path = url.pathname.toLowerCase();

  if (host === 'drive.google.com') return 'Google Drive';
  if (host === 'docs.google.com') {
    if (path.includes('/spreadsheets')) return 'Google Sheets';
    if (path.includes('/presentation')) return 'Google Slides';
    if (path.includes('/forms')) return 'Google Forms';
    return 'Google Docs';
  }
  if (host === 'sheets.google.com') return 'Google Sheets';
  if (host === 'slides.google.com') return 'Google Slides';
  if (host === 'forms.google.com' || host === 'forms.gle') return 'Google Forms';
  if (host === 'sites.google.com') return 'Google Sites';
  if (host === 'photos.google.com') return 'Google Photos';
  if (host === 'classroom.google.com') return 'Google Classroom';
  if (host === 'colab.research.google.com') return 'Google Colab';
  if (host === 'scholar.google.com') return 'Google Scholar';
  return 'Tautan Google';
}

export function parseGoogleEvidenceLink(raw: string): ParsedGoogleLink {
  const trimmed = raw.trim();
  if (!trimmed) {
    return {
      isValid: false,
      normalizedUrl: '',
      serviceLabel: '',
      hostname: '',
      error: 'Masukkan tautan Google yang valid.',
    };
  }

  let candidate = trimmed;
  if (/^(drive|docs|sheets|slides|forms|sites|photos|classroom)\.google\.com\//i.test(candidate) || /^forms\.gle\//i.test(candidate)) {
    candidate = `https://${candidate}`;
  }

  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    return {
      isValid: false,
      normalizedUrl: '',
      serviceLabel: '',
      hostname: '',
      error: 'Format tautan tidak valid. Gunakan tautan lengkap https://drive.google.com/... atau https://docs.google.com/...',
    };
  }

  if (parsed.protocol !== 'https:') {
    return {
      isValid: false,
      normalizedUrl: '',
      serviceLabel: '',
      hostname: parsed.hostname,
      error: 'Tautan bukti wajib menggunakan protokol https://.',
    };
  }

  if (parsed.username || parsed.password) {
    return {
      isValid: false,
      normalizedUrl: '',
      serviceLabel: '',
      hostname: parsed.hostname,
      error: 'Format tautan Google tidak valid.',
    };
  }

  if (!isAllowedGoogleHost(parsed.hostname)) {
    return {
      isValid: false,
      normalizedUrl: '',
      serviceLabel: '',
      hostname: parsed.hostname,
      error: 'Auditee hanya diperbolehkan mengisi tautan Google (misal: drive.google.com, docs.google.com, forms.gle).',
    };
  }

  if (parsed.toString().length > 3000) {
    return {
      isValid: false,
      normalizedUrl: '',
      serviceLabel: '',
      hostname: parsed.hostname,
      error: 'Panjang tautan melebihi batas maksimum 3000 karakter.',
    };
  }

  return {
    isValid: true,
    normalizedUrl: parsed.toString(),
    serviceLabel: detectGoogleServiceLabel(parsed),
    hostname: parsed.hostname,
  };
}

export function extractGoogleLinksFromText(text: string): ParsedGoogleLink[] {
  if (!text.trim()) return [];
  const matches = text.match(/https:\/\/[^\s<>"']+/gi) || [];
  const results: ParsedGoogleLink[] = [];
  const seen = new Set<string>();
  for (const m of matches) {
    const cleaned = m.replace(/[),.;]+$/, '');
    const parsed = parseGoogleEvidenceLink(cleaned);
    if (parsed.isValid && !seen.has(parsed.normalizedUrl)) {
      seen.add(parsed.normalizedUrl);
      results.push(parsed);
    }
  }
  return results;
}
