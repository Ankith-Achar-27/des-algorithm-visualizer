/**
 * Data Encryption Standard (DES) Core Engine
 * Faithful JavaScript port of the reference Java implementation:
 * - DESTables.java
 * - Permutation.java
 * - KeySchedule.java
 * - SBox.java
 * - DESFunction.java
 * - Mixer.java
 * - DES.java
 *
 * NOTE: Preserves String-based '0'/'1' bit representations,
 * exact 1-based indexing table lookups, and NIST FIPS 46-3 semantics.
 */

// Environment imports for Node.js testing while supporting browser globals
let tables = typeof DESTables !== "undefined" ? DESTables : null;
let utils = typeof DESUtils !== "undefined" ? DESUtils : null;

if (!tables && typeof require !== "undefined") {
  tables = require("./desTables.js");
}
if (!utils && typeof require !== "undefined") {
  utils = require("./utils.js");
}

const DESEngine = {
  /**
   * Generates 16 48-bit round subkeys from a 64-bit hexadecimal key.
   * Mirrors: KeySchedule.generateKeys(String key)
   *
   * @param {string} keyHex - 64-bit hexadecimal key
   * @returns {{roundKeys: string[], scheduleTrace: object}} 16 48-bit binary strings and trace
   */
  generateKeySchedule(keyHex) {
    const binaryKey = utils.hexToBinary(keyHex);

    // Permuted Choice 1 (PC-1): 64 bits -> 56 bits (omitting 8 parity bits)
    const permutedKey = utils.permute(binaryKey, tables.PC1);

    // Split into C0 (28 bits) and D0 (28 bits)
    let C = utils.splitLeft(permutedKey);
    let D = utils.splitRight(permutedKey);

    const roundKeys = [];
    const subkeysTrace = [];

    // 16 Rounds of left circular shifts and PC-2 compression
    for (let round = 0; round < 16; round++) {
      const shift = tables.SHIFT_SCHEDULE[round];

      C = utils.leftCircularShift(C, shift);
      D = utils.leftCircularShift(D, shift);

      const combined = C + D; // 56 bits

      // Permuted Choice 2 (PC-2): 56 bits -> 48-bit round subkey
      const roundKey = utils.permute(combined, tables.PC2);
      roundKeys.push(roundKey);

      subkeysTrace.push({
        round: round + 1,
        shift,
        cBinary: C,
        cHex: utils.binaryToHex(C),
        dBinary: D,
        dHex: utils.binaryToHex(D),
        cdBinary: combined,
        cdHex: utils.binaryToHex(combined),
        kBinary: roundKey,
        kHex: utils.binaryToHex(roundKey)
      });
    }

    return {
      roundKeys,
      trace: {
        binaryKey,
        pc1Binary: permutedKey,
        pc1Hex: utils.binaryToHex(permutedKey),
        c0Binary: utils.splitLeft(permutedKey),
        c0Hex: utils.binaryToHex(utils.splitLeft(permutedKey)),
        d0Binary: utils.splitRight(permutedKey),
        d0Hex: utils.binaryToHex(utils.splitRight(permutedKey)),
        subkeys: subkeysTrace
      }
    };
  },

  /**
   * Substitutes 48-bit expanded XOR result via 8 substitution boxes (S1 to S8).
   * Mirrors: SBox.substitute(String input)
   *
   * @param {string} input - 48-bit binary string
   * @returns {{output: string, boxDetails: object[]}} 32-bit substituted binary string & 8 S-Box records
   */
  substituteSBoxes(input) {
    let output = "";
    const boxDetails = [];

    // Process all 8 S-Boxes (6 bits input each -> 4 bits output)
    for (let i = 0; i < 8; i++) {
      const sixBits = input.substring(i * 6, i * 6 + 6);

      // Row: first bit (index 0) + last bit (index 5)
      const rowBits = sixBits.charAt(0) + sixBits.charAt(5);
      const row = parseInt(rowBits, 2);

      // Column: middle 4 bits (indices 1 to 4)
      const colBits = sixBits.substring(1, 5);
      const column = parseInt(colBits, 2);

      // Value lookup in S_BOXES[box][row][column]
      const value = tables.S_BOXES[i][row][column];

      // Format as 4-bit binary string with leading zeros
      const fourBits = value.toString(2).padStart(4, "0");
      output += fourBits;

      boxDetails.push({
        boxIndex: i + 1, // 1 to 8
        input6Bit: sixBits,
        rowBits,
        row,
        colBits,
        column,
        valueDecimal: value,
        output4Bit: fourBits,
        outputHex: value.toString(16).toUpperCase()
      });
    }

    return {
      output,
      boxDetails
    };
  },

  /**
   * Evaluates the Feistel cipher function f(R, K).
   * Mirrors: DESFunction.function(String input, String roundKey)
   *
   * Steps:
   * 1. Expansion E (32 bits -> 48 bits)
   * 2. XOR with 48-bit round subkey
   * 3. S-Box substitution (48 bits -> 32 bits)
   * 4. Straight P permutation (32 bits -> 32 bits)
   *
   * @param {string} r32Bit - 32-bit right-half binary string
   * @param {string} subkey48Bit - 48-bit round subkey binary string
   * @returns {{output: string, details: object}}
   */
  feistelFunction(r32Bit, subkey48Bit) {
    // Step 1: Expansion Permutation E (32b -> 48b)
    const expanded = utils.expansion(r32Bit);

    // Step 2: XOR with 48-bit Round Subkey
    const xored = utils.xor(expanded, subkey48Bit);

    // Step 3: S-Box Substitution (48b -> 32b)
    const sBoxResult = this.substituteSBoxes(xored);
    const substituted = sBoxResult.output;

    // Step 4: Straight Permutation P (32b -> 32b)
    const output = utils.straightPermutation(substituted);

    return {
      output,
      details: {
        expandedBinary: expanded,
        expandedHex: utils.binaryToHex(expanded),
        xoredBinary: xored,
        xoredHex: utils.binaryToHex(xored),
        substitutedBinary: substituted,
        substitutedHex: utils.binaryToHex(substituted),
        sBoxes: sBoxResult.boxDetails,
        outputBinary: output,
        outputHex: utils.binaryToHex(output)
      }
    };
  },

  /**
   * Computes the Feistel Mixer transformation: T3 = left XOR f(right, roundKey).
   * Mirrors: Mixer.mixer(String leftBlock, String rightBlock, String roundKey)
   *
   * @param {string} leftBlock - 32-bit binary string
   * @param {string} rightBlock - 32-bit binary string
   * @param {string} roundKey - 48-bit binary string
   * @returns {{newRight: string, fDetails: object}}
   */
  mixer(leftBlock, rightBlock, roundKey) {
    const fResult = this.feistelFunction(rightBlock, roundKey);
    const newRight = utils.xor(leftBlock, fResult.output);

    return {
      newRight,
      fDetails: fResult
    };
  },

  /**
   * Core DES Encryption returning 64-bit ciphertext hex.
   * Mirrors: DES.encrypt(String plaintext, String key)
   *
   * @param {string} plaintextHex - 16-char hex string
   * @param {string} keyHex - 16-char hex string
   * @returns {string} 16-char hex ciphertext
   */
  encrypt(plaintextHex, keyHex) {
    const result = this.encryptWithTrace(plaintextHex, keyHex);
    return result.ciphertextHex;
  },

  /**
   * Full DES encryption with detailed intermediate execution trace.
   * Captures every register state across IP, 16 Feistel rounds, and FP.
   *
   * @param {string} plaintextHex - 16-char hex string
   * @param {string} keyHex - 16-char hex string
   * @returns {object} Complete trace object and ciphertext
   */
  encryptWithTrace(plaintextHex, keyHex) {
    const cleanPt = plaintextHex.trim().toUpperCase();
    const cleanKey = keyHex.trim().toUpperCase();

    // 1. Key Schedule Generation
    const keyScheduleRes = this.generateKeySchedule(cleanKey);
    const roundKeys = keyScheduleRes.roundKeys;

    // 2. Plaintext Hex -> 64-bit Binary
    const binaryPlaintext = utils.hexToBinary(cleanPt);

    // 3. Initial Permutation (IP)
    const permutedBlock = utils.initialPermutation(binaryPlaintext);

    // 4. Split into L0 (32 bits) and R0 (32 bits)
    let left = utils.splitLeft(permutedBlock);
    let right = utils.splitRight(permutedBlock);

    const initialPermutationTrace = {
      ipBinary: permutedBlock,
      ipHex: utils.binaryToHex(permutedBlock),
      l0Binary: left,
      l0Hex: utils.binaryToHex(left),
      r0Binary: right,
      r0Hex: utils.binaryToHex(right)
    };

    const roundsTrace = [];

    // 5. 16 Feistel Rounds
    for (let round = 0; round < 16; round++) {
      const shift = tables.SHIFT_SCHEDULE[round];
      const currentSubkey = roundKeys[round];

      const inputL = left;
      const inputR = right;

      // Old right becomes new left
      const oldRight = right;

      // Feistel Mixer: compute L XOR f(R, K)
      const mixerResult = this.mixer(left, right, currentSubkey);
      const newRight = mixerResult.newRight;

      // Register swap for next round
      left = oldRight;
      right = newRight;

      roundsTrace.push({
        round: round + 1,
        shift,
        inputLBinary: inputL,
        inputLHex: utils.binaryToHex(inputL),
        inputRBinary: inputR,
        inputRHex: utils.binaryToHex(inputR),
        subkeyBinary: currentSubkey,
        subkeyHex: utils.binaryToHex(currentSubkey),
        expandedRBinary: mixerResult.fDetails.details.expandedBinary,
        expandedRHex: mixerResult.fDetails.details.expandedHex,
        xorResultBinary: mixerResult.fDetails.details.xoredBinary,
        xorResultHex: mixerResult.fDetails.details.xoredHex,
        sBoxOutputBinary: mixerResult.fDetails.details.substitutedBinary,
        sBoxOutputHex: mixerResult.fDetails.details.substitutedHex,
        sBoxes: mixerResult.fDetails.details.sBoxes,
        fOutputBinary: mixerResult.fDetails.output,
        fOutputHex: mixerResult.fDetails.details.outputHex,
        lXorFBinary: newRight,
        lXorFHex: utils.binaryToHex(newRight),
        outputLBinary: left,
        outputLHex: utils.binaryToHex(left),
        outputRBinary: right,
        outputRHex: utils.binaryToHex(right)
      });
    }

    // 6. Pre-output Halves Combination (Swapped: R16 || L16)
    // Note: At the end of round 16 loop: left = R15, right = L15 XOR f = R16.
    // In Java DES.java:
    // String swapped = right + left; (which is R16 + L16)
    // String combined = Permutation.combine(right, left);
    const preOutputBinary = utils.combine(right, left);
    const preOutputHex = utils.binaryToHex(preOutputBinary);

    // 7. Final Permutation (FP / IP^-1)
    const cipherBinary = utils.finalPermutation(preOutputBinary);
    const ciphertextHex = utils.binaryToHex(cipherBinary);

    return {
      plaintextHex: cleanPt,
      plaintextBinary: binaryPlaintext,
      keyHex: cleanKey,
      keyBinary: utils.hexToBinary(cleanKey),
      keySchedule: keyScheduleRes.trace,
      initialPermutation: initialPermutationTrace,
      rounds: roundsTrace,
      finalSwap: {
        l16Binary: left,
        l16Hex: utils.binaryToHex(left),
        r16Binary: right,
        r16Hex: utils.binaryToHex(right),
        preOutputBinary,
        preOutputHex
      },
      ciphertextBinary: cipherBinary,
      ciphertextHex,
      isVerified: ciphertextHex === "85E813540F0AB405"
    };
  }
};

// Global browser assignment and Node.js module export compatibility
if (typeof window !== "undefined") {
  window.DESEngine = DESEngine;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = DESEngine;
}

