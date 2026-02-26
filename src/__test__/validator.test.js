import Validator from '../validator.js';

const validator = new Validator();

test.each([
  ['user-name', true],
  ['user_123_name', true],
  ['UserName', true],
  ['user1234name', false], // 4 цифры подряд
  ['1username', false],    // начинается с цифры
  ['username1', false],    // заканчивается цифрой
  ['-username', false],    // начинается с тире
  ['username_', false],    // заканчивается подчёркиванием
  ['имяПользователя', false], // кириллица
  ['user@name', false],    // спецсимвол
  ['U_1-2', false],       // заканчивается цифрой (ожидаем false)
])('should validate username %s correctly', (username, expected) => {
  expect(validator.validateUsername(username)).toBe(expected);
});