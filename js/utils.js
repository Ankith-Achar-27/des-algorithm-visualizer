/**
 * DES Cryptographic Utilities & Bitwise Operations
 * Faithful JavaScript port of Permutation.java.
 *
 * NOTE: Preserves String-based '0'/'1' bit representation, character-by-character XOR,
 * 1-based table indexing semantics, and exact uppercase hex conversion behavior.
 */

// Handle environment import for Node.js testing while supporting browser globals
let tablesRef = typeof DESTables !== "undefined" ? DESTables : null;
if (!tablesRef && typeof require !== "undefined") {
  tablesRef = require("./desTables.js");
}

const DESUtils = {
  /**
   * Permutes a binary string according to a 1-based permutation matrix table.
   * Mirrors: Permutation.permute(String input, int[] table)
   *
   * @param {string} input - Binary string of '0' and '1'
   * @param {number[]} table - Array of 1-based bit target positions
   * @returns {string} Permuted binary string
   */
  permute(input, table) {
    let output = "";
    for (let i = 0; i < table.length; i++) {
      const position = table[i];
      // DES tables use 1-based positions.
      // String indexing uses 0-based positions.
      output += input.charAt(position - 1);
    }
    return output;
  },

  /**
   * Applies Initial Permutation (IP) to a 64-bit binary block.
   * Mirrors: Permutation.initialPermutation()
   *
   * @param {string} input - 64-bit binary string
   * @returns {string} 64-bit permuted binary string
   */
  initialPermutation(input) {
    const tables = tablesRef || (typeof DESTables !== "undefined" ? DESTables : window.DESTables);
    return this.permute(input, tables.IP);
  },

  /**
   * Applies Final Permutation (FP / IP^-1) to a 64-bit pre-output binary block.
   * Mirrors: Permutation.finalPermutation()
   *
   * @param {string} input - 64-bit binary string
   * @returns {string} 64-bit permuted ciphertext binary string
   */
  finalPermutation(input) {
    const tables = tablesRef || (typeof DESTables !== "undefined" ? DESTables : window.DESTables);
    return this.permute(input, tables.FP);
  },

  /**
   * Expands a 32-bit right-half register into a 48-bit binary block.
   * Mirrors: Permutation.expansion()
   *
   * @param {string} input - 32-bit binary string
   * @returns {string} 48-bit expanded binary string
   */
  expansion(input) {
    const tables = tablesRef || (typeof DESTables !== "undefined" ? DESTables : window.DESTables);
    return this.permute(input, tables.EXPANSION);
  },

  /**
   * Applies the straight 32-bit P-box permutation to the S-Box substitution output.
   * Mirrors: Permutation.straightPermutation()
   *
   * @param {string} input - 32-bit binary string
   * @returns {string} 32-bit permuted binary string
   */
  straightPermutation(input) {
    const tables = tablesRef || (typeof DESTables !== "undefined" ? DESTables : window.DESTables);
    return this.permute(input, tables.P);
  },

  /**
   * Character-by-character bitwise XOR of two binary strings of equal length.
   * Mirrors: Permutation.xor(String a, String b)
   *
   * @param {string} a - Binary string
   * @param {string} b - Binary string
   * @returns {string} Resulting binary string
   */
  xor(a, b) {
    if (a.length !== b.length) {
      throw new Error(`XOR operands length mismatch: ${a.length} vs ${b.length}`);
    }
    let result = "";
    for (let i = 0; i < a.length; i++) {
      if (a.charAt(i) === b.charAt(i)) {
        result += "0";
      } else {
        result += "1";
      }
    }
    return result;
  },

  /**
   * Extracts the left half of a binary block.
   * Mirrors: Permutation.splitLeft()
   *
   * @param {string} block - Binary string
   * @returns {string} Left half
   */
  splitLeft(block) {
    return block.substring(0, Math.floor(block.length / 2));
  },

  /**
   * Extracts the right half of a binary block.
   * Mirrors: Permutation.splitRight()
   *
   * @param {string} block - Binary string
   * @returns {string} Right half
   */
  splitRight(block) {
    return block.substring(Math.floor(block.length / 2));
  },

  /**
   * Concatenates two binary strings.
   * Mirrors: Permutation.combine()
   *
   * @param {string} left
   * @param {string} right
   * @returns {string} Combined binary string
   */
  combine(left, right) {
    return left + right;
  },

  /**
   * Performs circular left shift by given positions on a binary string.
   * Mirrors: Permutation.leftCircularShift()
   *
   * @param {string} input - Binary string (e.g. 28-bit C or D register)
   * @param {number} positions - Shift amount (1 or 2)
   * @returns {string} Shifted binary string
   */
  leftCircularShift(input, positions) {
    const effPositions = positions % input.length;
    return input.substring(effPositions) + input.substring(0, effPositions);
  },

  /**
   * Converts a hexadecimal string into an unspaced binary string.
   * Mirrors: Permutation.hexToBinary()
   *
   * @param {string} hex - Hexadecimal string (case-insensitive)
   * @returns {string} Binary string
   */
  hexToBinary(hex) {
    if (!hex) return "";
    let binary = "";
    const cleanHex = hex.trim().toUpperCase();

    for (let i = 0; i < cleanHex.length; i++) {
      const c = cleanHex.charAt(i);
      switch (c) {
        case "0": binary += "0000"; break;
        case "1": binary += "0001"; break;
        case "2": binary += "0010"; break;
        case "3": binary += "0011"; break;
        case "4": binary += "0100"; break;
        case "5": binary += "0101"; break;
        case "6": binary += "0110"; break;
        case "7": binary += "0111"; break;
        case "8": binary += "1000"; break;
        case "9": binary += "1001"; break;
        case "A": binary += "1010"; break;
        case "B": binary += "1011"; break;
        case "C": binary += "1100"; break;
        case "D": binary += "1101"; break;
        case "E": binary += "1110"; break;
        case "F": binary += "1111"; break;
        default:
          throw new Error("Invalid hexadecimal character: " + c);
      }
    }
    return binary;
  },

  /**
   * Converts a binary string into an uppercase hexadecimal string.
   * Mirrors: Permutation.binaryToHex()
   *
   * @param {string} binary - Binary string
   * @returns {string} Uppercase hexadecimal string
   */
  binaryToHex(binary) {
    if (!binary || binary.length === 0) {
      return "";
    }

    let bin = binary;
    const remainder = bin.length % 4;
    if (remainder !== 0) {
      bin = "0".repeat(4 - remainder) + bin;
    }

    let hex = "";
    for (let i = 0; i < bin.length; i += 4) {
      const group = bin.substring(i, i + 4);
      const value = parseInt(group, 2);
      hex += value.toString(16).toUpperCase();
    }

    return hex;
  }
};

// Global browser assignment and Node.js module export compatibility
if (typeof window !== "undefined") {
  window.DESUtils = DESUtils;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = DESUtils;
}

