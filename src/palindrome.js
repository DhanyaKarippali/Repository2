/**
 * Checks if a number is a palindrome
 * A palindrome number reads the same forwards and backwards
 * 
 * @param {number} num - The number to check
 * @returns {boolean} - True if the number is a palindrome, false otherwise
 */
function isPalindrome(num) {
  // Handle negative numbers - they are not palindromes
  if (num < 0) {
    return false;
  }

  // Convert number to string and reverse it
  const str = num.toString();
  const reversed = str.split('').reverse().join('');

  // Compare original with reversed
  return str === reversed;
}

/**
 * Finds all palindrome numbers in a given range
 * 
 * @param {number} start - The start of the range (inclusive)
 * @param {number} end - The end of the range (inclusive)
 * @returns {array} - Array of palindrome numbers in the range
 */
function findPalindromes(start, end) {
  const palindromes = [];

  for (let i = start; i <= end; i++) {
    if (isPalindrome(i)) {
      palindromes.push(i);
    }
  }

  return palindromes;
}

/**
 * Gets the next palindrome number after a given number
 * 
 * @param {number} num - The number to start searching from
 * @returns {number} - The next palindrome number
 */
function getNextPalindrome(num) {
  let current = num + 1;

  while (!isPalindrome(current)) {
    current++;
  }

  return current;
}

/**
 * Gets the previous palindrome number before a given number
 * 
 * @param {number} num - The number to start searching from
 * @returns {number|null} - The previous palindrome number, or null if none exists
 */
function getPreviousPalindrome(num) {
  if (num <= 0) {
    return null;
  }

  let current = num - 1;

  while (current >= 0) {
    if (isPalindrome(current)) {
      return current;
    }
    current--;
  }

  return null;
}

// Example usage
console.log('=== Palindrome Number Finder ===\n');

console.log('Single number checks:');
console.log(`121 is palindrome: ${isPalindrome(121)}`);      // true
console.log(`123 is palindrome: ${isPalindrome(123)}`);      // false
console.log(`9 is palindrome: ${isPalindrome(9)}`);          // true
console.log(`-121 is palindrome: ${isPalindrome(-121)}`);    // false

console.log('\nFind palindromes in range 1-150:');
console.log(findPalindromes(1, 150));

console.log('\nNext palindrome after 100:');
console.log(getNextPalindrome(100));

console.log('\nPrevious palindrome before 150:');
console.log(getPreviousPalindrome(150));

// Export functions for use as a module
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    isPalindrome,
    findPalindromes,
    getNextPalindrome,
    getPreviousPalindrome
  };
}
