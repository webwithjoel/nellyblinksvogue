export const giftRecipients = [
  'Wife / Partner', 'Girlfriend', 'Boyfriend', 'Husband', 'Mum', 'Dad', 'Sister', 'Brother',
  'Friend', 'Colleague or Boss', 'Child', 'Myself', 'Other',
];

export const giftOccasions = [
  'Birthday', 'Anniversary', 'Wedding', "Valentine's Day", "Mother's or Father's Day",
  'Graduation', 'Baby shower', 'Thank you', 'Congratulations', 'Just because', 'Other',
];

export const giftTypes = ['Jewelry', 'Watch', 'Jewelry set', 'Outfit', 'Surprise me'];
export const giftStyles = ['Classic', 'Trendy', 'Minimal', 'Bold', 'Not sure'];
export const giftBudgetSuggestions = [5000, 10000, 20000, 50000];

export const giftDeliveryCities = [
  'Pickup at our shop', 'Osogbo', 'Ede', 'Ikirun', 'Iwo', 'Ilesa', 'Ile-Ife',
  'Ibadan', 'Lagos', 'Abuja', 'Other states (courier)',
];

export function getGiftBudgetHint(budget) {
  if (!budget || Number(budget) < 2000) return '';
  if (Number(budget) < 5000) return 'A ring, pendant or hand band';
  if (Number(budget) < 15000) return 'A watch, bracelet or earrings';
  if (Number(budget) < 30000) return 'A full jewelry set or a dress';
  return 'A premium set with an outfit and luxury wrapping';
}
