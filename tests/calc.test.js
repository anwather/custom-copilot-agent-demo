const { add } = require('../src/calc');

describe('add', () => {
  test('add(2, 2) returns 4', () => {
    expect(add(2, 2)).toBe(4);
  });

  test('add(10, 5) returns 15', () => {
    expect(add(10, 5)).toBe(15);
  });

  test('add(0, 0) returns 0', () => {
    expect(add(0, 0)).toBe(0);
  });
});
