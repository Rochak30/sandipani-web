import QRCode from 'qrcode';

/**
 * A QR code drawn at build time (the site is a static export, so the `qrcode`
 * package never ships to the browser). Dark modules take `currentColor`, so the
 * code wears whatever ink its parent sets.
 */
export async function QrCode({ value, label, className }: { value: string; label: string; className?: string }) {
  const svg = await QRCode.toString(value, { type: 'svg', margin: 0, errorCorrectionLevel: 'M', color: { dark: '#000000ff', light: '#00000000' } });
  const themed = svg
    .replace('<svg ', `<svg role="img" aria-label="${label.replace(/"/g, '&quot;')}" `)
    .replace(/stroke="#000000"/g, 'stroke="currentColor"')
    .replace(/fill="#000000"/g, 'fill="currentColor"');
  return <span className={className} dangerouslySetInnerHTML={{ __html: themed }} />;
}
