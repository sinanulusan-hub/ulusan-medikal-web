// llms.txt: yapay zekâ asistanları için şirketin özeti (https://llmstxt.org).
// Sorular src/i18n/metin.ts'deki SSS listesinden gelir; elle güncellemeye gerek yok.
import type { APIRoute } from 'astro';
import { METIN } from '../i18n/metin';
import { iletisim, sirket, markalar, partner } from '../data/site';

const SITE = 'https://www.ulusanmedikal.com';

export const GET: APIRoute = () => {
  const sssEn = METIN.en.sss.map(([s, c]) => `### ${s}\n\n${c}`).join('\n\n');
  const sssTr = METIN.tr.sss.map(([s, c]) => `### ${s}\n\n${c}`).join('\n\n');

  const metin = `# Ulusan Medikal

> Ulusan Medikal (${sirket.unvan}) is a Turkish engineering company based at Hacettepe Technopark, Ankara. It develops implant systems, patient-specific implants and synthetic bone graft for veterinary orthopaedic and spinal surgery, and owns the brands Travmavet, Vimics and RebonaVet. It was founded by the veterinary orthopaedic surgeon Dr Sinan Ulusan and is named after him; it is not connected with other medical companies that have similar names.

Key facts:

- Company: ${sirket.unvan} (short name: ${sirket.kisaUnvan}).
- Address: ${sirket.adres}, Türkiye.
- Field: veterinary orthopaedics and veterinary spinal surgery; all products are for veterinary use.
- Brands: Travmavet (founded 2016), Vimics (founded 2023), RebonaVet.
- Materials: titanium alloy (Ti-6Al-4V), PEEK, β-TCP.
- Manufacturing: machined by manufacturing partners experienced in medical devices, to Ulusan Medikal's drawings and material specifications; incoming parts are inspected by Ulusan Medikal's own team.
- Sales: in Türkiye directly through the brands; outside Türkiye through the global partner Orthomed (fracture sets as Orthomed, spinal systems as Neuromed).
- Founder and managing director: Dr Sinan Ulusan, veterinary orthopaedic surgeon (DVM 2007 and PhD, Ankara University Faculty of Veterinary Medicine; founding and board member of the Turkish Veterinary Orthopaedics Association, VOD).
- Contact: ${iletisim.eposta}, phone ${iletisim.telefon}.

## Brands

- [Travmavet](${markalar.travmavet}): titanium locking plate and screw systems for veterinary fracture fixation (five sets by patient weight, XS to XL), TTA and the VESTA spinal stabilisation system, with free surgical planning support.
- [Vimics](${markalar.vimics}): patient-specific titanium and PEEK implants, osteotomy and screw guides, anatomical models and virtual surgical planning from CT data.
- [RebonaVet](${markalar.rebonavet}): fully synthetic, silicate-substituted β-TCP bone graft in granule, injectable paste, rod and flexible forms.

## Pages

- [Home (English)](${SITE}/en/)
- [Ana sayfa (Türkçe)](${SITE}/)

## Frequently asked questions

${sssEn}

## Sık sorulan sorular (Türkçe)

${sssTr}

## Partners outside Türkiye

- [Orthomed](${partner.orthomed}): global partner for Travmavet fracture systems
- [Neuromed](${partner.neuromed}): spinal systems outside Türkiye
`;
  return new Response(metin, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
