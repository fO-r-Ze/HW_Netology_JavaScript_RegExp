function cleanPhoneNumber(input) {
  if (typeof input !== 'string') {
    return '';
  }

  const digits = input.replace(/\D/g, '');

  if (digits.length === 0) {
    return '';
  }

  // Российский номер с '8'
  if (digits.startsWith('8') && digits.length === 11) {
    return `+7${digits.slice(1)}`;
  }

  // Российский номер с '7'
  if (digits.startsWith('7') && digits.length === 11) {
    return `+${digits}`;
  }

  // Китайский номер с '86'
  if (digits.startsWith('86') && digits.length === 12) {
    return `+${digits}`;
  }

  // Остальные страны (добавляем '+')
  return `+${digits}`;
}

module.exports = cleanPhoneNumber;
