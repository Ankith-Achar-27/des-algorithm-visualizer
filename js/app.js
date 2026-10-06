/**
 * DES Cryptographic Studio - Phase 5 Application Controller
 * Professional Cryptographic Workspace, Tabbed Architecture & Feistel/S-Box Studio.
 *
 * NOTE: app.js contains NO cryptographic calculations; all states, registers,
 * and 8 S-box substitutions are rendered directly from the authoritative trace
 * returned by DESEngine.encryptWithTrace().
 */

document.addEventListener("DOMContentLoaded", () => {
  // --- Input and Form Controls ---
  const plaintextInput = document.getElementById("plaintext-input");
  const keyInput = document.getElementById("key-input");
  const plaintextCounter = document.getElementById("plaintext-counter");
  const keyCounter = document.getElementById("key-counter");
  const plaintextMsg = document.getElementById("plaintext-msg");
  const keyMsg = document.getElementById("key-msg");

  // --- Output Register Elements ---
  const ciphertextDisplay = document.getElementById("ciphertext-display");
  const outputStatusBadge = document.getElementById("output-status-badge");
  const btnCopyCipher = document.getElementById("btn-copy-cipher");

  // --- Action Toolbar Buttons ---
  const btnEncrypt = document.getElementById("btn-encrypt");
  const btnExample = document.getElementById("btn-example");
  const btnClear = document.getElementById("btn-clear");

  // --- Studio Tabs Navigation ---
  const studioTabs = document.querySelectorAll(".studio-tab");
  const studioPanes = document.querySelectorAll(".studio-tab-pane");

  // --- Binary Register Inspector Elements ---
  const ptBitsCount = document.getElementById("pt-bits-count");
  const keyBitsCount = document.getElementById("key-bits-count");
  const cipherBitsCount = document.getElementById("cipher-bits-count");
  const ptHexPreview = document.getElementById("pt-hex-preview");
  const keyHexPreview = document.getElementById("key-hex-preview");
  const cipherHexPreview = document.getElementById("cipher-hex-preview");
  const binaryPlaintext = document.getElementById("binary-plaintext");
  const binaryKey = document.getElementById("binary-key");
  const binaryCiphertext = document.getElementById("binary-ciphertext");

  // --- Stage Header Summary & Tab Chip Elements ---
  const summaryIp = document.getElementById("summary-ip");
  const summaryL0 = document.getElementById("summary-l0");
  const summaryR0 = document.getElementById("summary-r0");
  const summaryPc1 = document.getElementById("summary-pc1");
  const summaryK1 = document.getElementById("summary-k1");
  const summaryK16 = document.getElementById("summary-k16");
  const summaryL16 = document.getElementById("summary-l16");
  const summaryR16 = document.getElementById("summary-r16");
  const summaryPreoutput = document.getElementById("summary-preoutput");
  const summaryCipher = document.getElementById("summary-cipher");

  const summaryTabK1 = document.getElementById("summary-tab-k1");
  const summaryTabIp = document.getElementById("summary-tab-ip");
  const summaryTabFp = document.getElementById("summary-tab-fp");

  const overviewIpVal = document.getElementById("overview-ip-val");
  const overviewSubkeysVal = document.getElementById("overview-subkeys-val");
  const overviewRoundsVal = document.getElementById("overview-rounds-val");
  const overviewCipherVal = document.getElementById("overview-cipher-val");

  // --- Stage 01 Elements ---
  const stage1PtHex = document.getElementById("stage1-pt-hex");
  const stage1PtBin = document.getElementById("stage1-pt-bin");
  const stage1IpHex = document.getElementById("stage1-ip-hex");
  const stage1IpBin = document.getElementById("stage1-ip-bin");
  const stage1L0Hex = document.getElementById("stage1-l0-hex");
  const stage1L0Bin = document.getElementById("stage1-l0-bin");
  const stage1R0Hex = document.getElementById("stage1-r0-hex");
  const stage1R0Bin = document.getElementById("stage1-r0-bin");

  // --- Stage 02 Elements & Subkeys Table Controls ---
  const stage2Pc1Hex = document.getElementById("stage2-pc1-hex");
  const stage2C0Hex = document.getElementById("stage2-c0-hex");
  const stage2D0Hex = document.getElementById("stage2-d0-hex");
  const btnToggleSubkeys = document.getElementById("btn-toggle-subkeys");
  const subkeysTableWrap = document.getElementById("subkeys-table-wrap");
  const subkeysBtnText = document.getElementById("subkeys-btn-text");
  const subkeysBtnArrow = document.getElementById("subkeys-btn-arrow");
  const subkeysTableBody = document.getElementById("subkeys-table-body");

  // --- Stage 03 16-Rounds Elements & Quick Strip ---
  const roundStripPills = document.getElementById("round-strip-pills");
  const btnToggleRoundsTable = document.getElementById("btn-toggle-rounds-table");
  const roundsTableWrap = document.getElementById("rounds-table-wrap");
  const roundsTableBtnText = document.getElementById("rounds-table-btn-text");
  const roundsTableBody = document.getElementById("rounds-table-body");

  // --- Feistel Round Inspector Container & Prompt Elements ---
  const inspectorPromptBox = document.getElementById("inspector-prompt-box");
  const roundInspectorPanel = document.getElementById("round-inspector-panel");

  const inspectorRoundTitle = document.getElementById("inspector-round-title");
  const inspectorRoundShift = document.getElementById("inspector-round-shift");
  const inspectorNavLabel = document.getElementById("inspector-nav-label");
  const btnPrevRound = document.getElementById("btn-prev-round");
  const btnNextRound = document.getElementById("btn-next-round");
  const btnFormatHex = document.getElementById("btn-format-hex");
  const btnFormatBin = document.getElementById("btn-format-bin");

  const inspInputL = document.getElementById("insp-input-l");
  const inspInputR = document.getElementById("insp-input-r");
  const inspSubkey = document.getElementById("insp-subkey");
  const inspExpR = document.getElementById("insp-exp-r");
  const inspXor = document.getElementById("insp-xor");
  const inspSbox = document.getElementById("insp-sbox");
  const inspFOut = document.getElementById("insp-f-out");
  const inspLXorF = document.getElementById("insp-l-xor-f");
  const inspOutL = document.getElementById("insp-out-l");
  const inspOutR = document.getElementById("insp-out-r");

  // --- S-Box Multi-Level Disclosure Elements ---
  const btnToggleSboxDetails = document.getElementById("btn-toggle-sbox-details");
  const sboxDetailsPanel = document.getElementById("sbox-details-panel");
  const sboxDetailsToggleText = document.getElementById("sbox-details-toggle-text");
  const sboxDetailsToggleArrow = document.getElementById("sbox-details-toggle-arrow");

  const sboxBlocksFlowGrid = document.getElementById("sbox-blocks-flow-grid");

  const btnToggleSboxTable = document.getElementById("btn-toggle-sbox-table");
  const sboxTableMatrixPanel = document.getElementById("sbox-table-matrix-panel");
  const sboxTableToggleText = document.getElementById("sbox-table-toggle-text");
  const sboxTableToggleArrow = document.getElementById("sbox-table-toggle-arrow");

  const sboxTableBody = document.getElementById("sbox-table-body");
  const matrixTitle = document.getElementById("matrix-title");
  const matrixSelectionBadge = document.getElementById("matrix-selection-badge");
  const matrixTableBody = document.getElementById("matrix-table-body");

  // --- Stage 04 Elements ---
  const stage4L16Hex = document.getElementById("stage4-l16-hex");
  const stage4R16Hex = document.getElementById("stage4-r16-hex");
  const stage4PreoutputHex = document.getElementById("stage4-preoutput-hex");
  const stage4CipherHex = document.getElementById("stage4-cipher-hex");

  // --- Active Application State ---
  let currentTrace = null;
  let selectedRoundIndex = -1; // -1: no round selected initially (shows calm prompt card)
  let selectedSBoxIndex = 0;   // 0 to 7 (S1 default)
  let displayFormat = "HEX";    // 'HEX' or 'BINARY'

  // Standard FIPS PUB 46-3 Test Vector
  const TEST_VECTOR_PT = "0123456789ABCDEF";
  const TEST_VECTOR_KEY = "133457799BBCDFF1";

  /**
   * Switches the active workspace tab cleanly
   * @param {string} targetTabId - ID of pane (e.g. 'tab-stage3')
   */
  function switchTab(targetTabId) {
    studioTabs.forEach((tab) => {
      tab.classList.toggle("active", tab.getAttribute("data-tab") === targetTabId);
    });

    studioPanes.forEach((pane) => {
      pane.classList.toggle("active", pane.id === targetTabId);
    });
  }

  /**
   * Formats a binary string into 8-bit spaced chunks for readability
   * @param {string} binaryStr
   * @returns {string} Spaced binary string
   */
  function formatBinarySpaced(binaryStr) {
    if (!binaryStr) return "—";
    const chunks = [];
    for (let i = 0; i < binaryStr.length; i += 8) {
      chunks.push(binaryStr.substring(i, i + 8));
    }
    return chunks.join(" ");
  }

  /**
   * Formats a 64-bit binary string into 8 HTML byte chunk spans
   * @param {string} binaryStr
   * @returns {string} HTML markup
   */
  function formatBinaryBytesHtml(binaryStr) {
    if (!binaryStr) {
      return '<span class="byte-chunk">--------</span>'.repeat(8);
    }
    const padded = binaryStr.padEnd(64, "0");
    const chunks = [];
    for (let i = 0; i < 64; i += 8) {
      chunks.push(`<span class="byte-chunk">${padded.substring(i, i + 8)}</span>`);
    }
    return chunks.join("");
  }

  /**
   * Returns value formatted according to the current displayFormat toggle
   * @param {string} hexVal
   * @param {string} binVal
   * @returns {string}
   */
  function formatRegisterValue(hexVal, binVal) {
    if (!hexVal && !binVal) return "—";
    if (displayFormat === "BINARY") {
      return formatBinarySpaced(binVal);
    }
    return hexVal || "—";
  }

  /**
   * Validates a 64-bit hexadecimal register input
   * @param {string} value
   * @param {string} fieldName
   * @returns {{isValid: boolean, cleanVal: string, message: string}}
   */
  function validateHex(value, fieldName) {
    const cleanVal = value.trim().toUpperCase();
    const hexRegex = /^[0-9A-F]*$/;

    if (cleanVal.length === 0) {
      return {
        isValid: false,
        cleanVal,
        message: `${fieldName} is empty. Enter 16 hexadecimal digits.`
      };
    }

    if (!hexRegex.test(cleanVal)) {
      return {
        isValid: false,
        cleanVal,
        message: `Illegal character. Only hexadecimal characters (0-9, A-F) allowed.`
      };
    }

    if (cleanVal.length !== 16) {
      return {
        isValid: false,
        cleanVal,
        message: `Length: ${cleanVal.length}/16 hex characters (${cleanVal.length * 4}/64 bits).`
      };
    }

    return {
      isValid: true,
      cleanVal,
      message: `Verified: Valid 64-bit hexadecimal block.`
    };
  }

  /**
   * Synchronizes input field styling, live character counters, and binary preview
   */
  function syncInput(inputEl, counterEl, msgEl, bitsCountEl, hexPreviewEl, binaryStreamEl, fieldName) {
    inputEl.value = inputEl.value.toUpperCase();
    const raw = inputEl.value;
    const v = validateHex(raw, fieldName);

    const len = raw.length;
    const bits = len * 4;

    counterEl.textContent = `${len} / 16 hex`;
    if (bitsCountEl) bitsCountEl.textContent = `${bits} / 64 bits`;
    if (hexPreviewEl) hexPreviewEl.textContent = len > 0 ? raw : "--";

    if (binaryStreamEl && window.DESUtils) {
      const bin = window.DESUtils.hexToBinary(raw);
      binaryStreamEl.innerHTML = formatBinaryBytesHtml(bin);
    }

    if (raw.trim().length === 0) {
      inputEl.classList.remove("is-valid", "is-invalid");
      counterEl.className = "counter-badge";
      msgEl.textContent = "";
      msgEl.className = "validation-feedback";
      return false;
    }

    if (v.isValid) {
      inputEl.classList.remove("is-invalid");
      inputEl.classList.add("is-valid");
      counterEl.className = "counter-badge valid";
      msgEl.textContent = v.message;
      msgEl.className = "validation-feedback success";
      return true;
    } else {
      inputEl.classList.remove("is-valid");
      inputEl.classList.add("is-invalid");
      counterEl.className = "counter-badge invalid";
      msgEl.textContent = v.message;
      msgEl.className = "validation-feedback error";
      return false;
    }
  }

  /**
   * Builds the 16 Round Pill buttons in the quick round strip
   */
  function initRoundStripPills() {
    if (!roundStripPills) return;
    roundStripPills.innerHTML = "";

    for (let i = 0; i < 16; i++) {
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = "round-pill";
      pill.id = `pill-round-${i + 1}`;
      pill.innerHTML = `
        <span class="pill-num">${String(i + 1).padStart(2, "0")}</span>
      `;
      pill.title = `Inspect Feistel Round ${i + 1}`;

      pill.addEventListener("click", () => {
        selectRound(i);
      });

      roundStripPills.appendChild(pill);
    }
  }

  /**
   * Updates active state in the round strip pills
   */
  function updateRoundStripActive() {
    if (!roundStripPills) return;
    const pills = roundStripPills.querySelectorAll(".round-pill");
    pills.forEach((pill, idx) => {
      pill.classList.toggle("active", idx === selectedRoundIndex);
    });
  }

  /**
   * Renders the 48-bit to 32-bit transformation visual block flow (Level 2)
   * @param {object} roundTrace - Trace record for current round
   */
  function renderSBoxTransformationFlow(roundTrace) {
    if (!sboxBlocksFlowGrid) return;
    sboxBlocksFlowGrid.innerHTML = "";
    if (!roundTrace || !roundTrace.sBoxes) return;

    roundTrace.sBoxes.forEach((box, i) => {
      const blockEl = document.createElement("div");
      blockEl.className = `sbox-block-item ${i === selectedSBoxIndex ? "active-box" : ""}`;
      blockEl.style.cursor = "pointer";
      blockEl.title = `Click to inspect S-Box ${box.boxIndex} Matrix`;

      blockEl.innerHTML = `
        <div class="sbox-block-name">S${box.boxIndex}</div>
        <div class="sbox-block-in">${box.input6Bit}</div>
        <div class="sbox-block-arrow">&darr;</div>
        <div class="sbox-block-out">${box.output4Bit}</div>
      `;

      blockEl.addEventListener("click", () => {
        selectedSBoxIndex = i;
        // Automatically reveal Level 3 detailed matrix on box click
        if (sboxTableMatrixPanel) {
          sboxTableMatrixPanel.style.display = "block";
          if (sboxTableToggleText) sboxTableToggleText.textContent = "Hide S-Box Substitution Table & Matrix";
          if (sboxTableToggleArrow) sboxTableToggleArrow.innerHTML = "&#9650;";
        }
        renderSBoxTransformationFlow(roundTrace);
        renderSBoxTable(roundTrace);
        renderSBoxMatrix(roundTrace);
      });

      sboxBlocksFlowGrid.appendChild(blockEl);
    });
  }

  /**
   * Renders the detailed S-Box substitution table (S1 to S8, Level 3)
   * @param {object} roundTrace - Trace record for current round
   */
  function renderSBoxTable(roundTrace) {
    if (!sboxTableBody) return;
    sboxTableBody.innerHTML = "";
    if (!roundTrace || !roundTrace.sBoxes) {
      sboxTableBody.innerHTML = `
        <tr>
          <td colspan="7" style="text-align: center; color: var(--text-muted); padding: 1rem;">
            Waiting for encryption to generate S-box transformations
          </td>
        </tr>
      `;
      return;
    }

    roundTrace.sBoxes.forEach((box, i) => {
      const tr = document.createElement("tr");
      if (i === selectedSBoxIndex) {
        tr.classList.add("active-sbox-row");
      }

      tr.innerHTML = `
        <td style="font-weight: 700; color: var(--accent-primary-hover);">S${box.boxIndex}</td>
        <td><code>${box.input6Bit}</code></td>
        <td><code>${box.rowBits}</code> &rarr; <strong>${box.row}</strong></td>
        <td><code>${box.colBits}</code> &rarr; <strong>${box.column}</strong></td>
        <td style="font-weight: 600;">${box.valueDecimal}</td>
        <td><code style="color: var(--color-success); font-weight: 700;">${box.output4Bit}</code></td>
        <td style="font-weight: 700;">${box.outputHex}</td>
      `;

      tr.addEventListener("click", () => {
        selectedSBoxIndex = i;
        renderSBoxTransformationFlow(roundTrace);
        renderSBoxTable(roundTrace);
        renderSBoxMatrix(roundTrace);
      });

      sboxTableBody.appendChild(tr);
    });
  }

  /**
   * Renders the 4x16 S-Box matrix grid with the active cell highlighted (Level 3)
   * @param {object} roundTrace - Trace record for current round
   */
  function renderSBoxMatrix(roundTrace) {
    if (!matrixTableBody) return;
    matrixTableBody.innerHTML = "";
    if (!roundTrace || !roundTrace.sBoxes) {
      if (matrixTitle) matrixTitle.textContent = "S-Box Substitution Matrix (4 × 16)";
      if (matrixSelectionBadge) matrixSelectionBadge.textContent = "Waiting for encryption";
      return;
    }

    const box = roundTrace.sBoxes[selectedSBoxIndex];
    const sBoxMatrix = (window.DESTables || DESTables).S_BOXES[selectedSBoxIndex];

    if (matrixTitle) matrixTitle.textContent = `S-Box ${box.boxIndex} Substitution Matrix (4 × 16)`;
    if (matrixSelectionBadge) {
      matrixSelectionBadge.textContent = `Selected: S${box.boxIndex}[Row ${box.row}][Col ${box.column}] = ${box.valueDecimal} (Binary: ${box.output4Bit}, Hex: ${box.outputHex})`;
    }

    for (let r = 0; r < 4; r++) {
      const tr = document.createElement("tr");

      // Row Header
      const th = document.createElement("td");
      th.className = "matrix-row-label";
      th.textContent = `Row ${r}`;
      tr.appendChild(th);

      for (let c = 0; c < 16; c++) {
        const td = document.createElement("td");
        td.textContent = sBoxMatrix[r][c];

        if (r === box.row && c === box.column) {
          td.className = "matrix-cell-selected";
          td.title = `S${box.boxIndex}[${r}][${c}] = ${sBoxMatrix[r][c]}`;
        }

        tr.appendChild(td);
      }

      matrixTableBody.appendChild(tr);
    }
  }

  /**
   * Renders the complete Feistel Round Inspector including S-box table and matrix
   */
  function renderRoundInspector() {
    updateRoundStripActive();

    if (!currentTrace || !currentTrace.rounds || selectedRoundIndex < 0 || !currentTrace.rounds[selectedRoundIndex]) {
      if (roundInspectorPanel) roundInspectorPanel.style.display = "none";
      if (inspectorPromptBox) inspectorPromptBox.style.display = "flex";

      // Clear row selection in comparative table
      if (roundsTableBody) {
        const allRows = roundsTableBody.querySelectorAll("tr");
        allRows.forEach((row) => row.classList.remove("selected-round"));
      }
      return;
    }

    if (roundInspectorPanel) roundInspectorPanel.style.display = "block";
    if (inspectorPromptBox) inspectorPromptBox.style.display = "none";

    const r = currentTrace.rounds[selectedRoundIndex];

    // Navigation and header state
    if (inspectorRoundTitle) inspectorRoundTitle.textContent = `Feistel Round Inspector • Round ${String(r.round).padStart(2, "0")} of 16`;
    if (inspectorRoundShift) inspectorRoundShift.textContent = `Shift: ${r.shift} bit${r.shift > 1 ? "s" : ""}`;
    if (inspectorNavLabel) inspectorNavLabel.textContent = `Round ${String(r.round).padStart(2, "0")} / 16`;
    if (btnPrevRound) btnPrevRound.disabled = selectedRoundIndex === 0;
    if (btnNextRound) btnNextRound.disabled = selectedRoundIndex === 15;

    // Registers in current display format (HEX or BINARY)
    if (inspInputL) inspInputL.textContent = formatRegisterValue(r.inputLHex, r.inputLBinary);
    if (inspInputR) inspInputR.textContent = formatRegisterValue(r.inputRHex, r.inputRBinary);
    if (inspSubkey) inspSubkey.textContent = formatRegisterValue(r.subkeyHex, r.subkeyBinary);

    if (inspExpR) inspExpR.textContent = formatRegisterValue(r.expandedRHex, r.expandedRBinary);
    if (inspXor) inspXor.textContent = formatRegisterValue(r.xorResultHex, r.xorResultBinary);
    if (inspSbox) inspSbox.textContent = formatRegisterValue(r.sBoxOutputHex, r.sBoxOutputBinary);
    if (inspFOut) inspFOut.textContent = formatRegisterValue(r.fOutputHex, r.fOutputBinary);

    if (inspLXorF) inspLXorF.textContent = formatRegisterValue(r.lXorFHex, r.lXorFBinary);
    if (inspOutL) inspOutL.textContent = formatRegisterValue(r.outputLHex, r.outputLBinary);
    if (inspOutR) inspOutR.textContent = formatRegisterValue(r.outputRHex, r.outputRBinary);

    // Highlight active row in main 16-round comparative table
    if (roundsTableBody) {
      const allRows = roundsTableBody.querySelectorAll("tr");
      allRows.forEach((row, idx) => {
        row.classList.toggle("selected-round", idx === selectedRoundIndex);
      });
    }

    // Render S-Box breakdown (Level 2 & Level 3 data updated)
    renderSBoxTransformationFlow(r);
    renderSBoxTable(r);
    renderSBoxMatrix(r);
  }

  /**
   * Sets the active round by 0-based index and reveals the inspector
   * @param {number} idx - 0 to 15
   */
  function selectRound(idx) {
    if (idx < 0 || idx > 15) return;
    selectedRoundIndex = idx;
    renderRoundInspector();
  }

  /**
   * Populates all UI components and register sections from the authoritative trace
   * @param {object} trace - DES execution trace returned by DESEngine.encryptWithTrace()
   */
  function populateUIFromTrace(trace) {
    currentTrace = trace;

    // 1. Output Register & Status
    if (ciphertextDisplay) ciphertextDisplay.textContent = trace.ciphertextHex;
    if (outputStatusBadge) {
      outputStatusBadge.textContent = "VERIFIED";
      outputStatusBadge.className = "badge-status valid";
    }

    // 2. Binary Register Inspector
    if (cipherBitsCount) cipherBitsCount.textContent = "64 / 64 bits";
    if (cipherHexPreview) cipherHexPreview.textContent = trace.ciphertextHex;
    if (binaryCiphertext) binaryCiphertext.innerHTML = formatBinaryBytesHtml(trace.ciphertextBinary);

    if (ptBitsCount) ptBitsCount.textContent = "64 / 64 bits";
    if (ptHexPreview) ptHexPreview.textContent = trace.plaintextHex;
    if (binaryPlaintext) binaryPlaintext.innerHTML = formatBinaryBytesHtml(trace.plaintextBinary);

    if (keyBitsCount) keyBitsCount.textContent = "64 / 64 bits";
    if (keyHexPreview) keyHexPreview.textContent = trace.keyHex;
    if (binaryKey) binaryKey.innerHTML = formatBinaryBytesHtml(trace.keyBinary);

    // 3. Stage Header Summaries & Tab Chips
    if (summaryIp) summaryIp.textContent = trace.initialPermutation.ipHex;
    if (summaryL0) summaryL0.textContent = trace.initialPermutation.l0Hex;
    if (summaryR0) summaryR0.textContent = trace.initialPermutation.r0Hex;

    if (summaryPc1) summaryPc1.textContent = trace.keySchedule.pc1Hex;
    if (summaryK1) summaryK1.textContent = trace.keySchedule.subkeys[0].kHex;
    if (summaryK16) summaryK16.textContent = trace.keySchedule.subkeys[15].kHex;

    if (summaryL16) summaryL16.textContent = trace.finalSwap.l16Hex;
    if (summaryR16) summaryR16.textContent = trace.finalSwap.r16Hex;

    if (summaryPreoutput) summaryPreoutput.textContent = trace.finalSwap.preOutputHex;
    if (summaryCipher) summaryCipher.textContent = trace.ciphertextHex;

    if (summaryTabK1) summaryTabK1.textContent = `K₁: ${trace.keySchedule.subkeys[0].kHex.substring(0, 6)}..`;
    if (summaryTabIp) summaryTabIp.textContent = `IP: ${trace.initialPermutation.ipHex.substring(0, 6)}..`;
    if (summaryTabFp) summaryTabFp.textContent = `C: ${trace.ciphertextHex.substring(0, 6)}..`;

    // Overview cards values
    if (overviewIpVal) overviewIpVal.textContent = trace.initialPermutation.ipHex;
    if (overviewSubkeysVal) overviewSubkeysVal.textContent = `K₁: ${trace.keySchedule.subkeys[0].kHex} | K₁₆: ${trace.keySchedule.subkeys[15].kHex}`;
    if (overviewRoundsVal) overviewRoundsVal.textContent = `L₁₆: ${trace.finalSwap.l16Hex} | R₁₆: ${trace.finalSwap.r16Hex}`;
    if (overviewCipherVal) overviewCipherVal.textContent = trace.ciphertextHex;

    // 4. Stage 01: Initial Permutation (IP) Detailed Content
    if (stage1PtHex) stage1PtHex.textContent = trace.plaintextHex;
    if (stage1PtBin) stage1PtBin.textContent = formatBinarySpaced(trace.plaintextBinary);
    if (stage1IpHex) stage1IpHex.textContent = trace.initialPermutation.ipHex;
    if (stage1IpBin) stage1IpBin.textContent = `${trace.initialPermutation.l0Hex} || ${trace.initialPermutation.r0Hex}`;
    if (stage1L0Hex) stage1L0Hex.textContent = trace.initialPermutation.l0Hex;
    if (stage1L0Bin) stage1L0Bin.textContent = formatBinarySpaced(trace.initialPermutation.l0Binary);
    if (stage1R0Hex) stage1R0Hex.textContent = trace.initialPermutation.r0Hex;
    if (stage1R0Bin) stage1R0Bin.textContent = formatBinarySpaced(trace.initialPermutation.r0Binary);

    // 5. Stage 02: Key Schedule Detailed Content
    if (stage2Pc1Hex) stage2Pc1Hex.textContent = trace.keySchedule.pc1Hex;
    if (stage2C0Hex) stage2C0Hex.textContent = trace.keySchedule.c0Hex;
    if (stage2D0Hex) stage2D0Hex.textContent = trace.keySchedule.d0Hex;

    if (subkeysTableBody) {
      subkeysTableBody.innerHTML = "";
      trace.keySchedule.subkeys.forEach((sk) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td style="font-weight: 600;">Round ${String(sk.round).padStart(2, "0")}</td>
          <td>${sk.shift} bit${sk.shift > 1 ? "s" : " "}</td>
          <td>${sk.cHex}</td>
          <td>${sk.dHex}</td>
          <td style="color: var(--text-primary); font-weight: 600;">${sk.kHex}</td>
        `;
        subkeysTableBody.appendChild(tr);
      });
    }

    // 6. Stage 03: 16 Feistel Rounds Table
    if (roundsTableBody) {
      roundsTableBody.innerHTML = "";
      trace.rounds.forEach((rd, idx) => {
        const tr = document.createElement("tr");
        tr.id = `round-row-${rd.round}`;
        tr.setAttribute("data-round-idx", idx);

        tr.innerHTML = `
          <td class="round-idx">Round ${String(rd.round).padStart(2, "0")}</td>
          <td class="shift-info">${rd.shift}b</td>
          <td class="register-val">${rd.subkeyHex}</td>
          <td class="register-val">${rd.inputLHex}</td>
          <td class="register-val">${rd.inputRHex}</td>
          <td class="register-val">${rd.fOutputHex}</td>
          <td class="register-val" style="color: var(--text-primary);">${rd.outputLHex}</td>
          <td class="register-val" style="color: var(--text-primary);">${rd.outputRHex}</td>
          <td class="status-cell" style="color: var(--color-success);">Computed</td>
        `;

        tr.addEventListener("click", () => {
          selectRound(idx);
        });

        roundsTableBody.appendChild(tr);
      });
    }

    // Reset round selection to unselected prompt state for initial clarity
    selectedRoundIndex = -1;
    renderRoundInspector();
    updateRoundStripActive();

    // 7. Stage 04: Final Permutation & Pre-Output Swap Detailed Content
    if (stage4L16Hex) stage4L16Hex.textContent = trace.finalSwap.l16Hex;
    if (stage4R16Hex) stage4R16Hex.textContent = trace.finalSwap.r16Hex;
    if (stage4PreoutputHex) stage4PreoutputHex.textContent = trace.finalSwap.preOutputHex;
    if (stage4CipherHex) stage4CipherHex.textContent = trace.ciphertextHex;
  }

  /**
   * Resets all UI fields, tables, registers, and trace states back to neutral placeholders
   */
  function resetAll() {
    currentTrace = null;
    selectedRoundIndex = -1;
    selectedSBoxIndex = 0;

    plaintextInput.value = "";
    keyInput.value = "";

    syncInput(plaintextInput, plaintextCounter, plaintextMsg, ptBitsCount, ptHexPreview, binaryPlaintext, "Plaintext");
    syncInput(keyInput, keyCounter, keyMsg, keyBitsCount, keyHexPreview, binaryKey, "Cipher Key");

    // Output Register
    if (ciphertextDisplay) ciphertextDisplay.textContent = "-- -- -- -- -- -- -- --";
    if (outputStatusBadge) {
      outputStatusBadge.textContent = "Awaiting Input";
      outputStatusBadge.className = "badge-status";
    }

    // Binary Inspector
    if (cipherBitsCount) cipherBitsCount.textContent = "0 / 64 bits";
    if (cipherHexPreview) cipherHexPreview.textContent = "--";
    if (binaryCiphertext) binaryCiphertext.innerHTML = formatBinaryBytesHtml("");

    // Stage Header Summaries Reset
    if (summaryIp) summaryIp.textContent = "—";
    if (summaryL0) summaryL0.textContent = "—";
    if (summaryR0) summaryR0.textContent = "—";
    if (summaryPc1) summaryPc1.textContent = "—";
    if (summaryK1) summaryK1.textContent = "—";
    if (summaryK16) summaryK16.textContent = "—";
    if (summaryL16) summaryL16.textContent = "—";
    if (summaryR16) summaryR16.textContent = "—";
    if (summaryPreoutput) summaryPreoutput.textContent = "—";
    if (summaryCipher) summaryCipher.textContent = "—";

    if (summaryTabK1) summaryTabK1.textContent = "K₁..K₁₆";
    if (summaryTabIp) summaryTabIp.textContent = "IP • L₀/R₀";
    if (summaryTabFp) summaryTabFp.textContent = "IP⁻¹";

    if (overviewIpVal) overviewIpVal.textContent = "—";
    if (overviewSubkeysVal) overviewSubkeysVal.textContent = "16 × 48-bit keys";
    if (overviewRoundsVal) overviewRoundsVal.textContent = "Pending Encryption";
    if (overviewCipherVal) overviewCipherVal.textContent = "—";

    // Stage 01
    if (stage1PtHex) stage1PtHex.textContent = "—";
    if (stage1PtBin) stage1PtBin.textContent = "Waiting for encryption";
    if (stage1IpHex) stage1IpHex.textContent = "—";
    if (stage1IpBin) stage1IpBin.textContent = "Waiting for encryption";
    if (stage1L0Hex) stage1L0Hex.textContent = "—";
    if (stage1L0Bin) stage1L0Bin.textContent = "Bits 1–32 of IP";
    if (stage1R0Hex) stage1R0Hex.textContent = "—";
    if (stage1R0Bin) stage1R0Bin.textContent = "Bits 33–64 of IP";

    // Stage 02
    if (stage2Pc1Hex) stage2Pc1Hex.textContent = "—";
    if (stage2C0Hex) stage2C0Hex.textContent = "—";
    if (stage2D0Hex) stage2D0Hex.textContent = "—";
    if (subkeysTableBody) {
      subkeysTableBody.innerHTML = `
        <tr>
          <td colspan="5" style="text-align: center; color: var(--text-muted); padding: 1rem;">
            Waiting for encryption to generate subkeys K₁ through K₁₆
          </td>
        </tr>
      `;
    }

    // Stage 03 Main Table
    if (roundsTableBody) {
      roundsTableBody.innerHTML = "";
      const shiftSchedule = [1, 1, 2, 2, 2, 2, 2, 2, 1, 2, 2, 2, 2, 2, 2, 1];
      for (let r = 1; r <= 16; r++) {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td class="round-idx">Round ${String(r).padStart(2, "0")}</td>
          <td class="shift-info">${shiftSchedule[r - 1]}b</td>
          <td class="register-val">-- -- -- -- -- --</td>
          <td class="register-val">-- -- -- --</td>
          <td class="register-val">-- -- -- --</td>
          <td class="register-val">-- -- -- --</td>
          <td class="register-val">-- -- -- --</td>
          <td class="register-val">-- -- -- --</td>
          <td class="status-cell">Pending</td>
        `;
        roundsTableBody.appendChild(row);
      }
    }

    // Reset Round Inspector & Progressive Panels
    renderRoundInspector();
    updateRoundStripActive();

    if (subkeysTableWrap) subkeysTableWrap.style.display = "none";
    if (subkeysBtnText) subkeysBtnText.textContent = "View All 16 Subkeys (K₁ – K₁₆)";
    if (subkeysBtnArrow) subkeysBtnArrow.innerHTML = "&#9660;";

    if (sboxDetailsPanel) sboxDetailsPanel.style.display = "none";
    if (sboxDetailsToggleText) sboxDetailsToggleText.textContent = "View S-Box Details (S₁ – S₈ Flow)";
    if (sboxDetailsToggleArrow) sboxDetailsToggleArrow.innerHTML = "&#9660;";

    if (sboxTableMatrixPanel) sboxTableMatrixPanel.style.display = "none";
    if (sboxTableToggleText) sboxTableToggleText.textContent = "Inspect Detailed S-Box Substitution Table & Matrix";
    if (sboxTableToggleArrow) sboxTableToggleArrow.innerHTML = "&#9660;";

    // Stage 04
    if (stage4L16Hex) stage4L16Hex.textContent = "—";
    if (stage4R16Hex) stage4R16Hex.textContent = "—";
    if (stage4PreoutputHex) stage4PreoutputHex.textContent = "—";
    if (stage4CipherHex) stage4CipherHex.textContent = "—";
  }

  /**
   * Sets up accessible interactive listeners for tabs, toggles, and disclosures
   */
  function setupInteractiveListeners() {
    // Studio Tab Switching
    studioTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const targetId = tab.getAttribute("data-tab");
        switchTab(targetId);
      });
    });

    // Overview cards jump-to-tab buttons
    const overviewCards = document.querySelectorAll(".overview-stage-card");
    overviewCards.forEach((card) => {
      card.addEventListener("click", () => {
        const switchTarget = card.getAttribute("data-switch");
        if (switchTarget) {
          switchTab(switchTarget);
        }
      });
    });

    // Toggle 16-Round Comparative Table visibility
    if (btnToggleRoundsTable && roundsTableWrap) {
      btnToggleRoundsTable.addEventListener("click", () => {
        const isHidden = roundsTableWrap.style.display === "none";
        roundsTableWrap.style.display = isHidden ? "block" : "none";
        if (roundsTableBtnText) {
          roundsTableBtnText.textContent = isHidden ? "Hide 16-Round Table" : "Show Full 16-Round Table";
        }
      });
    }

    // Subkeys Table Toggle (Stage 2)
    if (btnToggleSubkeys && subkeysTableWrap) {
      btnToggleSubkeys.addEventListener("click", (e) => {
        e.stopPropagation();
        const isHidden = subkeysTableWrap.style.display === "none";
        subkeysTableWrap.style.display = isHidden ? "block" : "none";
        if (subkeysBtnText) subkeysBtnText.textContent = isHidden ? "Hide Subkeys Table" : "View All 16 Subkeys (K₁ – K₁₆)";
        if (subkeysBtnArrow) subkeysBtnArrow.innerHTML = isHidden ? "&#9650;" : "&#9660;";
      });
    }

    // S-Box Level 2 Toggle
    if (btnToggleSboxDetails && sboxDetailsPanel) {
      btnToggleSboxDetails.addEventListener("click", () => {
        const isHidden = sboxDetailsPanel.style.display === "none";
        sboxDetailsPanel.style.display = isHidden ? "block" : "none";
        if (sboxDetailsToggleText) sboxDetailsToggleText.textContent = isHidden ? "Hide S-Box Details" : "View S-Box Details (S₁ – S₈ Flow)";
        if (sboxDetailsToggleArrow) sboxDetailsToggleArrow.innerHTML = isHidden ? "&#9650;" : "&#9660;";
      });
    }

    // S-Box Level 3 Toggle
    if (btnToggleSboxTable && sboxTableMatrixPanel) {
      btnToggleSboxTable.addEventListener("click", () => {
        const isHidden = sboxTableMatrixPanel.style.display === "none";
        sboxTableMatrixPanel.style.display = isHidden ? "block" : "none";
        if (sboxTableToggleText) sboxTableToggleText.textContent = isHidden ? "Hide S-Box Table & Matrix" : "Inspect Detailed S-Box Substitution Table & Matrix";
        if (sboxTableToggleArrow) sboxTableToggleArrow.innerHTML = isHidden ? "&#9650;" : "&#9660;";
      });
    }
  }

  // --- Event Listeners ---

  // Live input synchronization
  plaintextInput.addEventListener("input", () => {
    syncInput(plaintextInput, plaintextCounter, plaintextMsg, ptBitsCount, ptHexPreview, binaryPlaintext, "Plaintext");
  });

  keyInput.addEventListener("input", () => {
    syncInput(keyInput, keyCounter, keyMsg, keyBitsCount, keyHexPreview, binaryKey, "Cipher Key");
  });

  // Round Navigation Controls
  if (btnPrevRound) {
    btnPrevRound.addEventListener("click", () => {
      if (selectedRoundIndex > 0) {
        selectRound(selectedRoundIndex - 1);
      }
    });
  }

  if (btnNextRound) {
    btnNextRound.addEventListener("click", () => {
      if (selectedRoundIndex < 15) {
        selectRound(selectedRoundIndex + 1);
      }
    });
  }

  // Display Format Toggle (HEX vs BINARY)
  if (btnFormatHex) {
    btnFormatHex.addEventListener("click", () => {
      displayFormat = "HEX";
      btnFormatHex.classList.add("active");
      if (btnFormatBin) btnFormatBin.classList.remove("active");
      renderRoundInspector();
    });
  }

  if (btnFormatBin) {
    btnFormatBin.addEventListener("click", () => {
      displayFormat = "BINARY";
      btnFormatBin.classList.add("active");
      if (btnFormatHex) btnFormatHex.classList.remove("active");
      renderRoundInspector();
    });
  }

  // Load Test Vector
  btnExample.addEventListener("click", () => {
    plaintextInput.value = TEST_VECTOR_PT;
    keyInput.value = TEST_VECTOR_KEY;

    syncInput(plaintextInput, plaintextCounter, plaintextMsg, ptBitsCount, ptHexPreview, binaryPlaintext, "Plaintext");
    syncInput(keyInput, keyCounter, keyMsg, keyBitsCount, keyHexPreview, binaryKey, "Cipher Key");
  });

  // Reset Button
  btnClear.addEventListener("click", () => {
    resetAll();
  });

  // Copy Ciphertext Value
  btnCopyCipher.addEventListener("click", () => {
    const val = ciphertextDisplay.textContent.replace(/\s+/g, "");
    if (!val || val.includes("-")) return;

    navigator.clipboard.writeText(val).then(() => {
      const orig = btnCopyCipher.textContent;
      btnCopyCipher.textContent = "Copied!";
      setTimeout(() => {
        btnCopyCipher.textContent = orig;
      }, 1400);
    });
  });

  // Run DES Encryption Trigger
  btnEncrypt.addEventListener("click", () => {
    const ptValid = syncInput(plaintextInput, plaintextCounter, plaintextMsg, ptBitsCount, ptHexPreview, binaryPlaintext, "Plaintext");
    const keyValid = syncInput(keyInput, keyCounter, keyMsg, keyBitsCount, keyHexPreview, binaryKey, "Cipher Key");

    if (!ptValid) {
      plaintextInput.focus();
      return;
    }

    if (!keyValid) {
      keyInput.focus();
      return;
    }

    // Call the authoritative DES engine
    const engine = window.DESEngine || (typeof DESEngine !== "undefined" ? DESEngine : null);
    if (!engine) {
      alert("DES Engine module not loaded.");
      return;
    }

    const trace = engine.encryptWithTrace(plaintextInput.value, keyInput.value);
    populateUIFromTrace(trace);
  });

  // Keyboard shortcut: Ctrl+Enter to run encryption
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      btnEncrypt.click();
    }
  });

  // --- Projector Theme Controller ---
  const btnThemeToggle = document.getElementById("btn-theme-toggle");
  const themeBtnIcon = document.getElementById("theme-btn-icon");
  const themeBtnText = document.getElementById("theme-btn-text");
  const projectorBadge = document.getElementById("projector-badge");
  const projectorBadgeText = document.getElementById("projector-badge-text");

  function applyTheme(theme) {
    const isDark = theme === "dark";
    if (isDark) {
      document.documentElement.setAttribute("data-theme", "dark");
      if (themeBtnIcon) themeBtnIcon.textContent = "🌙";
      if (themeBtnText) themeBtnText.textContent = "Dark Mode";
      if (projectorBadge) projectorBadge.style.opacity = "0.75";
      if (projectorBadgeText) projectorBadgeText.textContent = "Obsidian Dark";
    } else {
      document.documentElement.setAttribute("data-theme", "light");
      if (themeBtnIcon) themeBtnIcon.textContent = "☀️";
      if (themeBtnText) themeBtnText.textContent = "White Mode";
      if (projectorBadge) projectorBadge.style.opacity = "1";
      if (projectorBadgeText) projectorBadgeText.textContent = "📽️ Projector Mode Active";
    }
    try {
      localStorage.setItem("des_theme", isDark ? "dark" : "light");
    } catch (e) {}
  }

  function initTheme() {
    let savedTheme = "light";
    try {
      savedTheme = localStorage.getItem("des_theme") || "light";
    } catch (e) {}
    applyTheme(savedTheme);

    if (btnThemeToggle) {
      btnThemeToggle.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme");
        const next = current === "dark" ? "light" : "dark";
        applyTheme(next);
      });
    }
  }

  initTheme();

  // Initialize UI components
  initRoundStripPills();
  setupInteractiveListeners();
  resetAll();

  // Load default test vector into inputs for instant usability
  btnExample.click();
  window.scrollTo(0, 0);
});
