export const COMPANY = {
  legalName: 'Zeloite Technologies Private Limited',
  email: 'support@zyqora.in',
  phoneDisplay: '+91 92177 58442',
  phoneTel: '+919217758442',
  addressLines: ['100 Feet Rd, HAL 2nd Stage,', 'Indiranagar, Bengaluru,', 'Karnataka 560038'],
};

export const WA_LINK = `https://wa.me/919217758442?text=${encodeURIComponent(
  'Hi, I want to know more about Zyqora for the official WhatsApp Business API.',
)}`;

export const MAIL_LINK = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
  'Zyqora for the official WhatsApp Business API',
)}`;

export function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/** Smooth-scroll to a section of the home page, leaving room for the fixed navbar. */
export function goTo(hash: string) {
  const el = document.getElementById(hash.replace('#', ''));
  if (!el) return;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 76, behavior: 'smooth' });
}
