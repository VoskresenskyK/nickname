export default class Validator {
  validateUsername(username) {
    // 1. Начинается с буквы, заканчивается буквой
    // 2. Внутри латинские буквы, цифры, - и _
    // 3. i - регистронезависимость (чтобы U_1-2 работало)
    const validSymbols = /^[a-z][\w-]*[a-z]$/i;
    
    // 4. Проверка на отсутствие более 3 цифр подряд
    const excessiveDigits = /\d{4,}/;

    return validSymbols.test(username) && !excessiveDigits.test(username);
  }
}
