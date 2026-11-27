/**
 * Generates a clean, standards-compliant minimal PDF buffer for a product's
 * Technical Datasheet when no custom PDF has been uploaded in the Admin Dashboard.
 */
function escapePdfText(input: string): string {
  return input
    .replace(/[^\x20-\x7E]/g, '-')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    if ((current + ' ' + word).trim().length <= maxChars) {
      current = (current + ' ' + word).trim();
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export interface DatasheetPdfInput {
  name: string;
  categoryLabel: string;
  bisStandard: string;
  packaging: string;
  overview: string;
  specs: Array<{ parameter: string; standardRef: string; requirement: string; verifiedResult: string }>;
  applications: string[];
  contactPhone: string;
  contactEmail: string;
}

export function generateProductDatasheetPdf(data: DatasheetPdfInput): Buffer {
  const lines: Array<{ text: string; size: number; bold?: boolean }> = [];

  lines.push({ text: 'CONCEAD TECHNOLOGIES PRIVATE LIMITED', size: 10, bold: true });
  lines.push({ text: 'SAFE CEMENT - TECHNICAL PRODUCT DATASHEET', size: 15, bold: true });
  lines.push({ text: `Product: ${data.name}`, size: 12, bold: true });
  lines.push({ text: `Classification: ${data.categoryLabel}`, size: 10 });
  lines.push({ text: `Standard Reference: ${data.bisStandard}`, size: 10 });
  lines.push({ text: `Available Packaging: ${data.packaging}`, size: 10 });
  lines.push({ text: ' ', size: 8 });

  lines.push({ text: 'PRODUCT OVERVIEW', size: 11, bold: true });
  for (const l of wrapText(data.overview, 85)) {
    lines.push({ text: l, size: 9.5 });
  }
  lines.push({ text: ' ', size: 8 });

  lines.push({ text: 'TECHNICAL SPECIFICATIONS & STANDARD REFERENCES', size: 11, bold: true });
  if (data.specs.length === 0) {
    lines.push({
      text: 'Verified specification values are pending company entry via Admin Dashboard.',
      size: 9.5,
    });
  } else {
    for (const s of data.specs.slice(0, 12)) {
      lines.push({
        text: `- ${s.parameter} (${s.standardRef}): Req ${s.requirement} | Verified: ${s.verifiedResult}`,
        size: 9,
      });
    }
  }
  lines.push({ text: ' ', size: 8 });

  lines.push({ text: 'TYPICAL APPLICATIONS', size: 11, bold: true });
  if (data.applications.length === 0) {
    lines.push({ text: 'Approved applications pending company entry.', size: 9.5 });
  } else {
    for (const app of data.applications.slice(0, 10)) {
      lines.push({ text: `- ${app}`, size: 9.5 });
    }
  }
  lines.push({ text: ' ', size: 10 });
  lines.push({
    text: `Sales & Technical Desk: ${data.contactPhone} | ${data.contactEmail}`,
    size: 9,
  });
  lines.push({
    text: 'Note: Batch-specific test certificates are supplied upon dispatch confirmation.',
    size: 8.5,
  });

  // Build PDF content stream
  const ops: string[] = ['BT'];
  let y = 760;
  for (const line of lines) {
    if (y < 50) break;
    const font = line.bold ? '/F2' : '/F1';
    ops.push(`${font} ${line.size} Tf`);
    ops.push(`1 0 0 1 48 ${y} Tm`);
    ops.push(`(${escapePdfText(line.text)}) Tj`);
    y -= line.size + 6;
  }
  ops.push('ET');
  const streamContent = ops.join('\n');

  const objects: string[] = [];
  objects.push('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  objects.push('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');
  objects.push(
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n'
  );
  objects.push('4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n');
  objects.push('5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n');
  objects.push(
    `6 0 obj\n<< /Length ${Buffer.byteLength(streamContent, 'utf8')} >>\nstream\n${streamContent}\nendstream\nendobj\n`
  );

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, 'utf8'));
    pdf += obj;
  }
  const xrefOffset = Buffer.byteLength(pdf, 'utf8');
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return Buffer.from(pdf, 'utf8');
}
