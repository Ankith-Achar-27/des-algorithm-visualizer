> **Note:** This project was generated primarily with AI tools as a learning exercise. I did not independently implement it.
# DES Cryptographic Studio & Visualizer (FIPS PUB 46-3)

A high-precision, interactive cryptographic laboratory and Feistel network visualizer for the **Data Encryption Standard (DES)** as specified in **NBS FIPS PUB 46-3**.

![DES Studio Preview](index.html)

## Features

- **Authoritative Cryptographic Core**: Verified against official NBS / NIST FIPS PUB 46-3 test vectors (e.g., Plaintext `0123456789ABCDEF` + Key `133457799BBCDFF1` = Ciphertext `85E813540F0AB405`).
- **Linear Obsidian & Cobalt Design System**: Restrained, institutional dark theme built for clarity, zero clutter, and high contrast.
- **Unified Command Workbench**: Side-by-side hexadecimal input block controls with instant format validation and a prominent digital ciphertext register with 1-click copy.
- **Progressive Disclosure & Workspace Tabs**:
  - **Stage 03: 16 Feistel Rounds**: Dedicated round strip (`Round 01` to `Round 16`), Feistel function $f(R_{i-1}, K_i)$ breakdown, interactive S-Box laboratory with 4×16 matrix coordinate highlighting, and full comparative table.
  - **Stage 02: Key Schedule**: 56-bit PC-1 parity bit removal, $C_0 / D_0$ 28-bit circular left-shift schedule, and complete 16-round subkeys ($K_1 - K_{16}$).
  - **Stage 01: Initial Permutation (IP)**: 64-bit plaintext permutation and 32-bit $L_0 / R_0$ register split.
  - **Stage 04: Final Permutation (IP⁻¹)**: 32-bit swap ($R_{16} \parallel L_{16}$) pre-output recombination and inverse initial permutation.
  - **64-Bit Binary Registers**: Bit-level byte streams partitioned into bytes 0 through 7 for Plaintext, Key, and Ciphertext.
  - **Pipeline Overview**: High-level visual walkthrough connecting all 4 major transformations.
- **Java Reference Implementation**: Includes verified academic reference implementation in `Java reference files/`.

## Architecture & File Structure

```text
DES-Web/
├── index.html                 # Modern studio layout & semantic UI components
├── css/
│   └── styles.css             # Obsidian & Cobalt design system
├── js/
│   ├── des.js                 # Authoritative DES cryptographic engine & trace generator
│   ├── desTables.js           # Standard FIPS 46-3 permutation & S-Box tables
│   ├── utils.js               # Hexadecimal, binary bit-manipulation utilities
│   └── app.js                 # Application controller & progressive disclosure state
├── Java reference files/      # Academic Java implementation for cross-verification
└── README.md
```

## Getting Started

No build tools or package managers required. Simply serve the directory with any static HTTP server or open directly:

```bash
# Using Python
python -m http.server 8080

# Using Node.js (npx)
npx serve .
```

Open `http://localhost:8080` in any modern web browser.

## Standard Test Vector

- **Plaintext Block (M)**: `0123456789ABCDEF`
- **Cipher Key (K)**: `133457799BBCDFF1`
- **Ciphertext (C)**: `85E813540F0AB405`

## Specification

- **Standard**: National Bureau of Standards (NBS) FIPS PUB 46-3
- **Block Size**: 64 bits (8 bytes)
- **Key Size**: 64 bits (56 effective bits + 8 parity bits)
- **Rounds**: 16 Feistel rounds
- **S-Boxes**: 8 non-linear substitution boxes (6-bit input to 4-bit output)
