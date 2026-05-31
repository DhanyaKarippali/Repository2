/**
 * Unit tests for palindrome.js
 * Uses Jest testing framework
 */

const {
  isPalindrome,
  findPalindromes,
  getNextPalindrome,
  getPreviousPalindrome
} = require('../src/palindrome');

describe('Palindrome Number Finder Tests', () => {
  
  // ===== Tests for isPalindrome() =====
  describe('isPalindrome()', () => {
    
    test('should return true for single digit numbers', () => {
      expect(isPalindrome(0)).toBe(true);
      expect(isPalindrome(5)).toBe(true);
      expect(isPalindrome(9)).toBe(true);
    });

    test('should return true for two digit palindromes', () => {
      expect(isPalindrome(11)).toBe(true);
      expect(isPalindrome(22)).toBe(true);
      expect(isPalindrome(99)).toBe(true);
    });

    test('should return true for three digit palindromes', () => {
      expect(isPalindrome(101)).toBe(true);
      expect(isPalindrome(121)).toBe(true);
      expect(isPalindrome(131)).toBe(true);
      expect(isPalindrome(171)).toBe(true);
      expect(isPalindrome(999)).toBe(true);
    });

    test('should return true for large palindromes', () => {
      expect(isPalindrome(1001)).toBe(true);
      expect(isPalindrome(12321)).toBe(true);
      expect(isPalindrome(123321)).toBe(true);
      expect(isPalindrome(9876789)).toBe(true);
    });

    test('should return false for non-palindromes', () => {
      expect(isPalindrome(10)).toBe(false);
      expect(isPalindrome(12)).toBe(false);
      expect(isPalindrome(123)).toBe(false);
      expect(isPalindrome(1234)).toBe(false);
    });

    test('should return false for negative numbers', () => {
      expect(isPalindrome(-1)).toBe(false);
      expect(isPalindrome(-11)).toBe(false);
      expect(isPalindrome(-121)).toBe(false);
    });

    test('should handle edge cases', () => {
      expect(isPalindrome(0)).toBe(true);
    });
  });

  // ===== Tests for findPalindromes() =====
  describe('findPalindromes()', () => {
    
    test('should find palindromes in range 1-10', () => {
      const result = findPalindromes(1, 10);
      expect(result).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    });

    test('should find palindromes in range 10-20', () => {
      const result = findPalindromes(10, 20);
      expect(result).toEqual([11]);
    });

    test('should find palindromes in range 1-150', () => {
      const result = findPalindromes(1, 150);
      expect(result).toContain(1);
      expect(result).toContain(11);
      expect(result).toContain(101);
      expect(result).toContain(121);
      expect(result.length).toBe(18);
    });

    test('should return empty array when no palindromes in range', () => {
      const result = findPalindromes(200, 210);
      expect(result).toEqual([]);
    });

    test('should handle single number range', () => {
      const result = findPalindromes(121, 121);
      expect(result).toEqual([121]);
    });

    test('should return empty array for single non-palindrome range', () => {
      const result = findPalindromes(123, 123);
      expect(result).toEqual([]);
    });

    test('should handle start equals end', () => {
      const result = findPalindromes(11, 11);
      expect(result).toEqual([11]);
    });
  });

  // ===== Tests for getNextPalindrome() =====
  describe('getNextPalindrome()', () => {
    
    test('should return next palindrome after single digits', () => {
      expect(getNextPalindrome(5)).toBe(6);
      expect(getNextPalindrome(9)).toBe(11);
    });

    test('should return next palindrome after two digits', () => {
      expect(getNextPalindrome(10)).toBe(11);
      expect(getNextPalindrome(20)).toBe(22);
      expect(getNextPalindrome(99)).toBe(101);
    });

    test('should return next palindrome after three digits', () => {
      expect(getNextPalindrome(100)).toBe(101);
      expect(getNextPalindrome(120)).toBe(121);
      expect(getNextPalindrome(151)).toBe(161);
    });

    test('should return next palindrome after a palindrome', () => {
      expect(getNextPalindrome(121)).toBe(131);
      expect(getNextPalindrome(11)).toBe(22);
    });

    test('should return next palindrome after 0', () => {
      expect(getNextPalindrome(0)).toBe(1);
    });

    test('should handle large numbers', () => {
      expect(getNextPalindrome(1000)).toBe(1001);
      expect(getNextPalindrome(12345)).toBe(12421);
    });
  });

  // ===== Tests for getPreviousPalindrome() =====
  describe('getPreviousPalindrome()', () => {
    
    test('should return null for numbers 0 and below', () => {
      expect(getPreviousPalindrome(0)).toBeNull();
      expect(getPreviousPalindrome(-1)).toBeNull();
      expect(getPreviousPalindrome(-100)).toBeNull();
    });

    test('should return previous palindrome for single digits', () => {
      expect(getPreviousPalindrome(2)).toBe(1);
      expect(getPreviousPalindrome(11)).toBe(9);
    });

    test('should return previous palindrome for two digits', () => {
      expect(getPreviousPalindrome(20)).toBe(11);
      expect(getPreviousPalindrome(100)).toBe(99);
    });

    test('should return previous palindrome for three digits', () => {
      expect(getPreviousPalindrome(102)).toBe(101);
      expect(getPreviousPalindrome(150)).toBe(141);
    });

    test('should return previous palindrome from a palindrome', () => {
      expect(getPreviousPalindrome(121)).toBe(111);
      expect(getPreviousPalindrome(22)).toBe(11);
    });

    test('should handle large numbers', () => {
      expect(getPreviousPalindrome(1002)).toBe(1001);
      expect(getPreviousPalindrome(12421)).toBe(12321);
    });
  });

  // ===== Integration Tests =====
  describe('Integration Tests', () => {
    
    test('should find palindromes and navigate between them', () => {
      const palindromes = findPalindromes(1, 200);
      expect(palindromes.length).toBeGreaterThan(0);
      
      // Verify each element is indeed a palindrome
      palindromes.forEach(num => {
        expect(isPalindrome(num)).toBe(true);
      });
    });

    test('next and previous palindrome should be consistent', () => {
      const num = 150;
      const next = getNextPalindrome(num);
      const previous = getPreviousPalindrome(next);
      
      expect(previous).toBe(141);
      expect(isPalindrome(next)).toBe(true);
    });

    test('should handle sequence of operations', () => {
      let current = 100;
      
      // Get next palindrome after 100
      current = getNextPalindrome(current);
      expect(current).toBe(101);
      expect(isPalindrome(current)).toBe(true);
      
      // Get next palindrome after 101
      current = getNextPalindrome(current);
      expect(current).toBe(111);
      expect(isPalindrome(current)).toBe(true);
      
      // Get previous palindrome before 111
      const prev = getPreviousPalindrome(current);
      expect(prev).toBe(101);
      expect(isPalindrome(prev)).toBe(true);
    });
  });
});
