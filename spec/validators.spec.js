const {
  isRequired,
  normalizeUsername,
  isValidOrangeHRMUsername,
  isValidOrangeHRMPassword,
} = require('../src/validators');

describe('OrangeHRM Validators', () => {
  describe('isRequired()', () => {
    it('should return true for non-empty value', () => {
      expect(isRequired('Admin')).toBe(true);
      expect(isRequired('  Admin  ')).toBeTruthy();
    });

    it('should return false for empty or blank string', () => {
      expect(isRequired('')).toBe(false);
      expect(isRequired('   ')).toBeFalsy();
    });
  });

  describe('normalizeUsername()', () => {
    it('should trim spaces around username', () => {
      expect(normalizeUsername('  Admin  ')).toBe('Admin');
    });

    it('should throw error when username is not a string', () => {
      expect(() => normalizeUsername(null))
        .toThrowError('Username phải là chuỗi');
    });
  });

  describe('isValidOrangeHRMUsername()', () => {
    it('should accept valid username like Admin', () => {
      expect(isValidOrangeHRMUsername('Admin')).toBe(true);
    });

    it('should reject too-short username', () => {
      expect(isValidOrangeHRMUsername('ad')).toBe(false);
      expect(isValidOrangeHRMUsername('ad')).not.toBe(true);
    });
  });

  describe('isValidOrangeHRMPassword()', () => {
    it('should accept valid password', () => {
      expect(isValidOrangeHRMPassword('admin123')).toBe(true);
      expect('admin123').toMatch(/\d+/);
    });

    it('should reject short password', () => {
      expect(isValidOrangeHRMPassword('123')).toBe(false);
    });
  });
});