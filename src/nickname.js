class Validator {
  /**
   * Проверяет, соответствует ли имя пользователя правилам:
   * - только латинские буквы, цифры, символы '-' и '_';
   * - не начинается и не заканчивается на цифру, '-' или '_';
   * - не содержит более трёх цифр подряд.
   * @param {any} username - проверяемое значение
   * @returns {boolean} true, если имя корректно, иначе false
   */
  static validateUsername(username) {
    if (typeof username !== 'string') {
      return false;
    }

    if (username.length === 0) {
      return false;
    }

    if (!/^[a-zA-Z0-9_-]+$/.test(username)) {
      return false;
    }

    if (/^[0-9_-]/.test(username)) {
      return false;
    }

    if (/[0-9_-]$/.test(username)) {
      return false;
    }

    if (/\d{4}/.test(username)) {
      return false;
    }

    return true;
  }
}

module.exports = Validator;
