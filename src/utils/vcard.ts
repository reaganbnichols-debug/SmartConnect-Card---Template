import { REAGAN_CONTACT } from '../data/contactData';

export function generateVCardString(): string {
  const mobileClean = '+27731711284';

  const vcardLines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:Nichols;Reagan;;;',
    `FN:${REAGAN_CONTACT.name}`,
    `ORG:${REAGAN_CONTACT.organisation}`,
    `TITLE:${REAGAN_CONTACT.title}`,
    `TEL;TYPE=CELL,VOICE,MSG:${mobileClean}`,
    `EMAIL;TYPE=WORK,INTERNET:${REAGAN_CONTACT.email}`,
    `URL:${REAGAN_CONTACT.website}`,
    `X-SOCIALPROFILE;TYPE=facebook:${REAGAN_CONTACT.facebook}`,
    `X-SOCIALPROFILE;TYPE=instagram:${REAGAN_CONTACT.instagram}`,
    `NOTE:${REAGAN_CONTACT.subtitle} | ${REAGAN_CONTACT.slogan} | ${REAGAN_CONTACT.qualifications.join(', ')}`,
    'END:VCARD',
  ];

  return vcardLines.join('\r\n');
}

export function downloadVCard(): void {
  const vcardData = generateVCardString();
  const blob = new Blob([vcardData], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'Reagan-Nichols-Rexus-Digital.vcf');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

