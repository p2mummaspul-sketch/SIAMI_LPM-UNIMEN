import QRCode from 'qrcode';

export interface QrSignatureInput {
  roleLabel: string;
  name: string;
  nuptk?: string;
  unitLabel: string;
  periode: string;
  dateLabel: string;
}

export function buildSignatureQrPayload(input: QrSignatureInput): string {
  const cleanName = input.name.trim() || 'Belum ditetapkan';
  const cleanNuptk = input.nuptk?.trim() || '-';
  return [
    'TANDA TANGAN DIGITAL SAH - SI-AMI UNIMEN',
    `Peran: ${input.roleLabel}`,
    `Nama: ${cleanName}`,
    `NUPTK: ${cleanNuptk}`,
    `Unit: ${input.unitLabel}`,
    `Periode: ${input.periode}`,
    `Tanggal: ${input.dateLabel}`,
  ].join('\n');
}

export async function generateQrSignatureDataUrl(input: QrSignatureInput): Promise<string> {
  const text = buildSignatureQrPayload(input);
  return QRCode.toDataURL(text, {
    width: 200,
    margin: 1,
    errorCorrectionLevel: 'M',
    color: {
      dark: '#0F172A',
      light: '#FFFFFF',
    },
  });
}
