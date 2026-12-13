
    (function () {
      'use strict';

      // =======================================================================
      // 1. CONSTANTS & PRESETS
      // =======================================================================
      const ALGOS = {
        FIFO: { name: 'FIFO', full: 'First In, First Out', color: '#1D4ED8' },
        LRU:  { name: 'LRU',  full: 'Least Recently Used', color: '#B45309' },
        MRU:  { name: 'MRU',  full: 'Most Recently Used',  color: '#C2410C' },
        OPT:  { name: 'Optimal', full: 'Optimal (OPT)',    color: '#15803D' }
      };
      const ALGO_KEYS = ['FIFO', 'LRU', 'MRU', 'OPT'];
      const STUDY_NOTES = {
        FIFO: {
          title: 'FIFO — First In, First Out',
          rule: 'On a fault with full frames, replace the page that entered RAM earliest.',
          choice: 'Choose the resident page with the oldest arrival step. A hit does not change its place in the queue.',
          note: 'Easy to track, but adding more frames can sometimes increase faults (Belady’s anomaly).'
        },
        LRU: {
          title: 'LRU — Least Recently Used',
          rule: 'On a fault with full frames, replace the page that has gone unused for the longest time.',
          choice: 'Choose the resident page with the smallest last-used step. Every hit refreshes that page’s timestamp.',
          note: 'Uses only past references; it relies on recently used pages being likely to be used again.'
        },
        MRU: {
          title: 'MRU — Most Recently Used',
          rule: 'On a fault with full frames, replace the page that was used most recently.',
          choice: 'Choose the resident page with the largest last-used step. Every hit refreshes that page’s timestamp.',
          note: 'This is the opposite recency choice from LRU; its usefulness depends on the access pattern.'
        },
        OPT: {
          title: 'Optimal (OPT)',
          rule: 'On a fault with full frames, replace the page whose next request is farthest in the future.',
          choice: 'Look ahead in the remaining reference string; evict the page used latest, or never used again.',
          note: 'OPT needs future knowledge, so it is a theoretical benchmark rather than a practical online rule.'
        }
      };

      const PRESETS = {
        fifo1:   { str: '1, 3, 0, 3, 5, 6, 3', frames: 3, algo: 'FIFO' },
        slide24: { str: '7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 3', frames: 4, algo: 'OPT' },
        classic: { str: '7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1', frames: 3, algo: 'FIFO' },
        belady:  { str: '1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5', frames: 3, algo: 'FIFO' }
      };

      // =======================================================================
      // 2. APPLICATION STATE
      //    currentStep = 0 means initial empty state (before Step 1).
      //    currentStep = k (1..N) means steps 1..k have been executed.
      // =======================================================================
      const state = {
        refs: [],
        frameCount: 4,
        algo: 'OPT',
        sim: null,
        currentStep: 0,
        lastRenderedStep: 0,
        isPlaying: false,
        speedMs: 700,
        timer: null,
        outputTab: 'step' // 'step' | 'compare'
      };

      // =======================================================================
      // 3. DOM REFERENCES
      // =======================================================================
      const el = {
        refInput: document.getElementById('refInput'),
        parsedCount: document.getElementById('parsedCount'),
        decFrameBtn: document.getElementById('decFrameBtn'),
        incFrameBtn: document.getElementById('incFrameBtn'),
        frameVal: document.getElementById('frameVal'),
        algoBtns: document.querySelectorAll('#algoSelector button'),
        studyAlgoCard: document.getElementById('studyAlgoCard'),
        studyAlgoTitle: document.getElementById('studyAlgoTitle'),
        studyAlgoRule: document.getElementById('studyAlgoRule'),
        studyAlgoChoice: document.getElementById('studyAlgoChoice'),
        studyAlgoNote: document.getElementById('studyAlgoNote'),
        initBtn: document.getElementById('initBtn'),
        inputError: document.getElementById('inputError'),
        presetBtns: document.querySelectorAll('[data-preset]'),
        randomBtn: document.getElementById('randomBtn'),
        pushPageInput: document.getElementById('pushPageInput'),
        pushPageBtn: document.getElementById('pushPageBtn'),

        resetBtn: document.getElementById('resetBtn'),
        prevBtn: document.getElementById('prevBtn'),
        nextBtn: document.getElementById('nextBtn'),
        playBtn: document.getElementById('playBtn'),
        speedBtns: document.querySelectorAll('.speed-pills button'),
        finishBtn: document.getElementById('finishBtn'),
        progressPill: document.getElementById('progressPill'),
        visualizerWorkspace: document.getElementById('visualizerWorkspace'),
        workspaceDivider: document.getElementById('workspaceDivider'),

        tapeStatus: document.getElementById('tapeStatus'),
        tapeTrack: document.getElementById('tapeTrack'),

        cpuStepTag: document.getElementById('cpuStepTag'),
        cpuPageId: document.getElementById('cpuPageId'),
        cpuBadge: document.getElementById('cpuBadge'),
        cpuNarration: document.getElementById('cpuNarration'),
        ramUsageTag: document.getElementById('ramUsageTag'),
        ramFramesList: document.getElementById('ramFramesList'),
        decisionTitle: document.getElementById('decisionTitle'),
        algoBadge: document.getElementById('algoBadge'),
        decisionList: document.getElementById('decisionList'),
        diskChips: document.getElementById('diskChips'),

        mProcessed: document.getElementById('mProcessed'),
        mFaults: document.getElementById('mFaults'),
        mHits: document.getElementById('mHits'),
        mFaultRate: document.getElementById('mFaultRate'),
        mHitRate: document.getElementById('mHitRate'),

        tabStepOut: document.getElementById('tabStepOut'),
        tabCompareOut: document.getElementById('tabCompareOut'),
        exportCsvBtn: document.getElementById('exportCsvBtn'),
        stepOutPanel: document.getElementById('stepOutPanel'),
        compareOutPanel: document.getElementById('compareOutPanel'),
        tableEmptyState: document.getElementById('tableEmptyState'),
        tableScrollWrap: document.getElementById('tableScrollWrap'),
        outputTable: document.getElementById('outputTable'),
        execLog: document.getElementById('execLog'),

        beladyBanner: document.getElementById('beladyBanner'),
        compareTableBody: document.getElementById('compareTableBody'),
        compareChartLegend: document.getElementById('compareChartLegend'),
        compareChartHost: document.getElementById('compareChartHost')
      };

      // =======================================================================
      // 4. CORE SIMULATION ENGINE (Accurate FIFO, LRU, MRU, Optimal)
      // =======================================================================
      function runSimulation(algo, refs, frameCount) {
        const frames = new Array(frameCount).fill(null);
        const arrivalStep = new Map();  // page -> 1-based step arrived
        const lastUsedStep = new Map(); // page -> 1-based step last accessed
        const fifoQueue = [];           // arrival order: index 0 is oldest

        const allUniquePages = Array.from(new Set(refs));
        const steps = [];
        let faults = 0;
        let hits = 0;

        for (let i = 0; i < refs.length; i++) {
          const stepNum = i + 1;
          const page = refs[i];
          const existingIdx = frames.indexOf(page);

          let outcome = 'HIT'; // 'HIT' | 'LOAD' | 'REPLACE'
          let affectedFrame = -1;
          let evictedPage = null;
          let victimReasonShort = '';
          let narration = '';

          if (existingIdx !== -1) {
            outcome = 'HIT';
            hits++;
            affectedFrame = existingIdx;
            lastUsedStep.set(page, stepNum);
            narration = `Page ${page} is already in Frame ${existingIdx}. Direct RAM access — no disk I/O required.`;
          } else {
            faults++;
            const emptyIdx = frames.indexOf(null);

            if (emptyIdx !== -1) {
              outcome = 'LOAD';
              frames[emptyIdx] = page;
              affectedFrame = emptyIdx;
              arrivalStep.set(page, stepNum);
              lastUsedStep.set(page, stepNum);
              fifoQueue.push(page);
              narration = `Page ${page} is not in RAM. Loaded from disk into empty Frame ${emptyIdx}.`;
            } else {
              outcome = 'REPLACE';
              let victimPage = null;
              let victimIdx = -1;

              if (algo === 'FIFO') {
                victimPage = fifoQueue.shift();
                victimIdx = frames.indexOf(victimPage);
                const arr = arrivalStep.get(victimPage);
                fifoQueue.push(page);
                victimReasonShort = `FIFO arrived #${arr}`;
                narration = `RAM is full. FIFO evicts Page ${victimPage} from Frame ${victimIdx} (oldest, arrived at step ${arr}) and loads Page ${page}.`;
              } else if (algo === 'LRU') {
                let minUsed = Infinity;
                for (let f = 0; f < frameCount; f++) {
                  const p = frames[f];
                  const lu = lastUsedStep.get(p);
                  if (lu < minUsed) {
                    minUsed = lu;
                    victimPage = p;
                    victimIdx = f;
                  }
                }
                victimReasonShort = `LRU @ step ${minUsed}`;
                narration = `RAM is full. LRU evicts Page ${victimPage} from Frame ${victimIdx} (least recently used at step ${minUsed}) and loads Page ${page}.`;
              } else if (algo === 'MRU') {
                let maxUsed = -1;
                for (let f = 0; f < frameCount; f++) {
                  const p = frames[f];
                  const lu = lastUsedStep.get(p);
                  if (lu > maxUsed) {
                    maxUsed = lu;
                    victimPage = p;
                    victimIdx = f;
                  }
                }
                victimReasonShort = `MRU @ step ${maxUsed}`;
                narration = `RAM is full. MRU evicts Page ${victimPage} from Frame ${victimIdx} (most recently used at step ${maxUsed}) and loads Page ${page}.`;
              } else if (algo === 'OPT') {
                let farthestNext = -1;
                let earliestArr = Infinity;
                for (let f = 0; f < frameCount; f++) {
                  const p = frames[f];
                  let nextUse = Infinity;
                  for (let k = i + 1; k < refs.length; k++) {
                    if (refs[k] === p) {
                      nextUse = k + 1; // 1-based step
                      break;
                    }
                  }
                  const arr = arrivalStep.get(p);
                  if (nextUse > farthestNext || (nextUse === farthestNext && arr < earliestArr)) {
                    farthestNext = nextUse;
                    earliestArr = arr;
                    victimPage = p;
                    victimIdx = f;
                  }
                }
                victimReasonShort = farthestNext === Infinity ? 'OPT never used again' : `OPT next @ step ${farthestNext}`;
                const detail = farthestNext === Infinity
                  ? 'never used again'
                  : `not needed until step ${farthestNext}`;
                narration = `RAM is full. Optimal evicts Page ${victimPage} from Frame ${victimIdx} (${detail}) and loads Page ${page}.`;
              }

              evictedPage = victimPage;
              arrivalStep.delete(victimPage);
              lastUsedStep.delete(victimPage);

              frames[victimIdx] = page;
              affectedFrame = victimIdx;
              arrivalStep.set(page, stepNum);
              lastUsedStep.set(page, stepNum);
            }
          }

          // Compute per-frame metadata & next victim for live display
          const frameMeta = frames.map((p) => {
            if (p === null) return null;
            let nextUse = Infinity;
            for (let k = i + 1; k < refs.length; k++) {
              if (refs[k] === p) {
                nextUse = k + 1;
                break;
              }
            }
            return {
              page: p,
              arrived: arrivalStep.get(p),
              lastUsed: lastUsedStep.get(p),
              nextUse
            };
          });

          // Identify which resident page would be the next victim if a fault occurred next
          let nextVictimPage = null;
          if (!frames.includes(null)) {
            if (algo === 'FIFO') {
              nextVictimPage = fifoQueue[0];
            } else if (algo === 'LRU') {
              let minU = Infinity;
              frameMeta.forEach((m) => { if (m && m.lastUsed < minU) { minU = m.lastUsed; nextVictimPage = m.page; } });
            } else if (algo === 'MRU') {
              let maxU = -1;
              frameMeta.forEach((m) => { if (m && m.lastUsed > maxU) { maxU = m.lastUsed; nextVictimPage = m.page; } });
            } else if (algo === 'OPT') {
              let far = -1, minA = Infinity;
              frameMeta.forEach((m) => {
                if (m && (m.nextUse > far || (m.nextUse === far && m.arrived < minA))) {
                  far = m.nextUse; minA = m.arrived; nextVictimPage = m.page;
                }
              });
            }
          }

          // Disk pages (all unique pages in reference string not currently in RAM)
          const diskPages = allUniquePages.filter((p) => !frames.includes(p));

          // Build log line
          const padStep = String(stepNum).padStart(2, '0');
          const ramStr = '[' + frames.map((x) => (x === null ? '-' : x)).join(', ') + ']';
          let logLine = '';
          if (outcome === 'HIT') {
            logLine = `[Step ${padStep}] Req: Page ${page} \u2192 HIT (Frame ${affectedFrame}) | RAM: ${ramStr}`;
          } else if (outcome === 'LOAD') {
            logLine = `[Step ${padStep}] Req: Page ${page} \u2192 MISS (Fault #${faults}) | Frame ${affectedFrame}: Loaded Page ${page} | RAM: ${ramStr}`;
          } else {
            logLine = `[Step ${padStep}] Req: Page ${page} \u2192 MISS (Fault #${faults}) | Frame ${affectedFrame}: Evicted Page ${evictedPage} (${victimReasonShort}) \u2192 Loaded Page ${page} | RAM: ${ramStr}`;
          }

          steps.push({
            stepNum,
            page,
            frames: [...frames],
            frameMeta,
            fifoOrder: [...fifoQueue],
            nextVictimPage,
            outcome,
            isHit: outcome === 'HIT',
            affectedFrame,
            evictedPage,
            narration,
            diskPages,
            faultsSoFar: faults,
            hitsSoFar: hits,
            logLine
          });
        }

        return {
          algo,
          frameCount,
          totalRefs: refs.length,
          totalFaults: faults,
          totalHits: hits,
          hitRate: refs.length ? (hits / refs.length) * 100 : 0,
          faultRate: refs.length ? (faults / refs.length) * 100 : 0,
          allUniquePages,
          steps
        };
      }

      // =======================================================================
      // 5. INPUT PARSING & INITIALIZATION (Resets cleanly to Step 0)
      // =======================================================================
      function parseRefs(raw) {
        return raw.split(/[\s,;|]+/).map((s) => s.trim()).filter(Boolean);
      }

      function validateAndLoad(resetToStepZero = true) {
        stopPlay();
        const tokens = parseRefs(el.refInput.value);

        if (tokens.length === 0) {
          el.refInput.classList.add('invalid');
          el.inputError.textContent = 'Please enter at least one page ID (e.g., 7, 0, 1, 2, 0, 3).';
          el.inputError.classList.add('visible');
          el.parsedCount.textContent = '0 pages';
          return false;
        }
        if (tokens.length > 60) {
          el.refInput.classList.add('invalid');
          el.inputError.textContent = 'Maximum 60 page references supported for step-by-step visualization.';
          el.inputError.classList.add('visible');
          return false;
        }

        el.refInput.classList.remove('invalid');
        el.inputError.classList.remove('visible');
        el.parsedCount.textContent = `${tokens.length} page${tokens.length === 1 ? '' : 's'}`;

        state.refs = tokens;
        state.sim = runSimulation(state.algo, state.refs, state.frameCount);
        if (resetToStepZero) {
          state.currentStep = 0;
          state.lastRenderedStep = 0;
        } else {
          state.currentStep = Math.min(state.currentStep, state.refs.length);
        }

        el.frameVal.textContent = state.frameCount;
        el.decFrameBtn.disabled = state.frameCount <= 1;
        el.incFrameBtn.disabled = state.frameCount >= 7;
        el.algoBtns.forEach((b) => b.classList.toggle('active', b.dataset.algo === state.algo));

        renderAll();
        return true;
      }

      // =======================================================================
      // 6. RENDERING — STEP-BY-STEP VISUALIZER & PROGRESSIVE OUTPUT
      // =======================================================================
      function renderAll() {
        if (!state.sim) return;
        renderStudyGuide();
        renderControls();
        renderTape();
        renderArchitecture();
        renderMetrics();
        renderProgressiveTable();
        renderExecutionLog();
        if (state.outputTab === 'compare') {
          renderComparePanel();
        }
        state.lastRenderedStep = state.currentStep;
      }

      function renderStudyGuide() {
        const note = STUDY_NOTES[state.algo];
        el.studyAlgoCard.dataset.algo = state.algo;
        el.studyAlgoTitle.textContent = note.title;
        el.studyAlgoRule.textContent = note.rule;
        el.studyAlgoChoice.textContent = note.choice;
        el.studyAlgoNote.textContent = note.note;
      }

      function renderControls() {
        const total = state.sim.totalRefs;
        const cur = state.currentStep;
        el.progressPill.textContent = `Step ${cur} of ${total}`;
        el.prevBtn.disabled = cur <= 0;
        el.resetBtn.disabled = cur <= 0;
        el.nextBtn.disabled = cur >= total;
        el.finishBtn.disabled = cur >= total;
      }

      function renderTape() {
        const sim = state.sim;
        const cur = state.currentStep;
        el.tapeStatus.textContent = cur === 0
          ? 'Ready at Step 0 (not started)'
          : `Active: Step ${cur} (Page ${sim.steps[cur - 1].page})`;

        el.tapeTrack.innerHTML = sim.steps.map((st) => {
          const isDone = st.stepNum < cur;
          const isActive = st.stepNum === cur;
          const isUpcoming = st.stepNum > cur;
          const cls = ['tape-chip', isDone ? 'done' : '', isActive ? 'active' : '', isUpcoming ? 'upcoming' : ''].join(' ');
          const dot = (isDone || isActive)
            ? `<span class="tape-dot ${st.isHit ? 'hit' : 'miss'}"></span>`
            : '';
          return `
            <div class="${cls}" data-step="${st.stepNum}" title="Step ${st.stepNum}: Page ${st.page}">
              ${dot}
              <span class="step-num">#${st.stepNum}</span>
              <span>${st.page}</span>
            </div>
          `;
        }).join('');

        el.tapeTrack.querySelectorAll('.tape-chip.done, .tape-chip.active').forEach((chip) => {
          chip.addEventListener('click', () => {
            stopPlay();
            setStep(parseInt(chip.dataset.step, 10));
          });
        });

        const activeChip = el.tapeTrack.querySelector('.tape-chip.active');
        if (activeChip) {
          activeChip.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        }
      }

      function renderArchitecture() {
        const sim = state.sim;
        const cur = state.currentStep;
        el.algoBadge.textContent = ALGOS[state.algo].name;

        // STEP 0 (Initial Empty State)
        if (cur === 0) {
          el.cpuStepTag.textContent = 'STEP 0';
          el.cpuPageId.textContent = '\u2014';
          el.cpuBadge.className = 'status-badge waiting';
          el.cpuBadge.textContent = 'WAITING';
          el.cpuNarration.innerHTML = 'Input loaded and memory frames are empty. Click <strong>Next Step &rarr;</strong> or press <strong>Space</strong> to begin.';

          el.ramUsageTag.textContent = `0 / ${sim.frameCount} used`;
          el.ramFramesList.innerHTML = Array.from({ length: sim.frameCount }, (_, f) => `
            <div class="frame-card">
              <div class="frame-top">
                <span class="frame-id">Frame ${f}</span>
                <span class="frame-page-val empty">Empty</span>
              </div>
              <div class="frame-meta"><span>Waiting for page load</span></div>
            </div>
          `).join('');

          el.decisionTitle.textContent = `${ALGOS[state.algo].name} Decision State`;
          el.decisionList.innerHTML = `<div class="decision-item" style="color:var(--ink-secondary);">No pages loaded in RAM yet.</div>`;

          el.diskChips.innerHTML = sim.allUniquePages.map((p) => `<span class="disk-chip">Page ${p}</span>`).join('');
          return;
        }

        // ACTIVE STEP (1..N)
        const st = sim.steps[cur - 1];
        el.cpuStepTag.textContent = `STEP ${st.stepNum}`;
        el.cpuPageId.textContent = `Page ${st.page}`;
        el.cpuNarration.textContent = st.narration;

        if (st.outcome === 'HIT') {
          el.cpuBadge.className = 'status-badge hit';
          el.cpuBadge.textContent = 'PAGE HIT';
        } else if (st.outcome === 'LOAD') {
          el.cpuBadge.className = 'status-badge load';
          el.cpuBadge.textContent = 'PAGE FAULT \u2014 LOAD';
        } else {
          el.cpuBadge.className = 'status-badge replace';
          el.cpuBadge.textContent = 'PAGE FAULT \u2014 REPLACE';
        }

        // RAM Frames
        const usedCount = st.frames.filter((x) => x !== null).length;
        el.ramUsageTag.textContent = `${usedCount} / ${sim.frameCount} used`;

        el.ramFramesList.innerHTML = st.frames.map((p, f) => {
          const isAffected = st.affectedFrame === f;
          const meta = st.frameMeta[f];
          const isNextVictim = p !== null && p === st.nextVictimPage;

          const cardCls = ['frame-card'];
          if (isAffected && st.outcome === 'HIT') cardCls.push('is-hit');
          if (isAffected && st.outcome === 'LOAD') cardCls.push('is-loaded');
          if (isAffected && st.outcome === 'REPLACE') cardCls.push('is-replaced');

          let actionTag = '';
          if (isAffected && st.outcome === 'HIT') actionTag = '<span class="mini-tag hit">HIT</span>';
          else if (isAffected && st.outcome === 'LOAD') actionTag = '<span class="mini-tag loaded">LOADED</span>';
          else if (isAffected && st.outcome === 'REPLACE') actionTag = '<span class="mini-tag loaded">REPLACED</span>';

          let victimTag = '';
          if (isNextVictim) {
            const labelMap = {
              FIFO: 'OLDEST / NEXT VICTIM',
              LRU: 'LEAST RECENT',
              MRU: 'MOST RECENT',
              OPT: 'FARTHEST'
            };
            victimTag = `<span class="mini-tag victim">${labelMap[state.algo]}</span>`;
          }

          let metaLine = 'Empty slot';
          if (meta) {
            if (state.algo === 'FIFO') metaLine = `Arrived #${meta.arrived}`;
            else if (state.algo === 'LRU' || state.algo === 'MRU') metaLine = `Last used @ step ${meta.lastUsed}`;
            else if (state.algo === 'OPT') metaLine = meta.nextUse === Infinity ? 'Next use: Never (\u221E)' : `Next use: step ${meta.nextUse}`;
          }

          const swapHtml = (isAffected && st.outcome === 'REPLACE')
            ? `<div class="swap-indicator"><span>Evicted Page ${st.evictedPage} &rarr; Disk</span><span>Loaded Page ${st.page} &larr; Disk</span></div>`
            : '';

          return `
            <div class="${cardCls.join(' ')}">
              <div class="frame-top">
                <span class="frame-id">Frame ${f}</span>
                <div class="frame-tags">${actionTag}${victimTag}</div>
              </div>
              <div style="display:flex; align-items:baseline; justify-content:space-between; gap:8px;">
                <span class="frame-page-val ${p === null ? 'empty' : ''}">${p !== null ? 'Page ' + p : 'Empty'}</span>
                <span class="frame-meta">${metaLine}</span>
              </div>
              ${swapHtml}
            </div>
          `;
        }).join('');

        // Right Column: Algorithm Decision State
        if (state.algo === 'FIFO') {
          el.decisionTitle.textContent = 'FIFO Queue (Oldest \u2192 Newest)';
          el.decisionList.innerHTML = st.fifoOrder.map((p, idx) => {
            const m = st.frameMeta.find((x) => x && x.page === p);
            const isVic = p === st.nextVictimPage;
            return `
              <div class="decision-item ${isVic ? 'next-victim' : ''}">
                <span>${idx + 1}. <strong>Page ${p}</strong> ${isVic ? '(Next Victim)' : ''}</span>
                <span style="color:var(--ink-secondary);">in #${m ? m.arrived : '?'}</span>
              </div>
            `;
          }).join('');
        } else if (state.algo === 'LRU' || state.algo === 'MRU') {
          const isLRU = state.algo === 'LRU';
          el.decisionTitle.textContent = isLRU ? 'LRU Stack (Least \u2192 Most Recent)' : 'MRU Stack (Most \u2192 Least Recent)';
          const items = st.frameMeta.filter(Boolean).sort((a, b) => isLRU ? a.lastUsed - b.lastUsed : b.lastUsed - a.lastUsed);
          el.decisionList.innerHTML = items.map((m) => {
            const isVic = m.page === st.nextVictimPage;
            return `
              <div class="decision-item ${isVic ? 'next-victim' : ''}">
                <span><strong>Page ${m.page}</strong> ${isVic ? '(Next Victim)' : ''}</span>
                <span style="color:var(--ink-secondary);">step ${m.lastUsed}</span>
              </div>
            `;
          }).join('');
        } else {
          el.decisionTitle.textContent = 'Optimal Future Lookahead';
          const items = st.frameMeta.filter(Boolean).sort((a, b) => b.nextUse - a.nextUse);
          el.decisionList.innerHTML = items.map((m) => {
            const isVic = m.page === st.nextVictimPage;
            const distText = m.nextUse === Infinity ? 'Never (\u221E)' : `step ${m.nextUse}`;
            return `
              <div class="decision-item ${isVic ? 'next-victim' : ''}">
                <span><strong>Page ${m.page}</strong> ${isVic ? '(Next Victim)' : ''}</span>
                <span style="color:var(--ink-secondary);">${distText}</span>
              </div>
            `;
          }).join('');
        }

        // Disk / Backing Store
        const diskHtml = st.diskPages.map((p) => {
          const justEvicted = st.evictedPage === p;
          return `<span class="disk-chip ${justEvicted ? 'just-evicted' : ''}">Page ${p}${justEvicted ? ' \u2190 evicted' : ''}</span>`;
        });
        if (st.outcome !== 'HIT') {
          diskHtml.unshift(`<span class="disk-chip just-fetched">Page ${st.page} \u2192 RAM</span>`);
        }
        el.diskChips.innerHTML = diskHtml.length
          ? diskHtml.join('')
          : '<span style="font-size:12px; color:var(--ink-muted);">All referenced pages are in RAM.</span>';
      }

      function renderMetrics() {
        const sim = state.sim;
        const cur = state.currentStep;
        if (cur === 0) {
          el.mProcessed.textContent = `0 / ${sim.totalRefs}`;
          el.mFaults.textContent = '0';
          el.mHits.textContent = '0';
          el.mFaultRate.textContent = '0.0%';
          el.mHitRate.textContent = '0.0%';
          return;
        }
        const st = sim.steps[cur - 1];
        const fRate = ((st.faultsSoFar / cur) * 100).toFixed(1);
        const hRate = ((st.hitsSoFar / cur) * 100).toFixed(1);
        el.mProcessed.textContent = `${cur} / ${sim.totalRefs}`;
        el.mFaults.textContent = st.faultsSoFar;
        el.mHits.textContent = st.hitsSoFar;
        el.mFaultRate.textContent = `${fRate}%`;
        el.mHitRate.textContent = `${hRate}%`;
      }

      function renderProgressiveTable() {
        const sim = state.sim;
        const cur = state.currentStep;

        if (cur === 0) {
          el.tableEmptyState.classList.remove('hidden');
          el.tableScrollWrap.classList.add('hidden');
          el.outputTable.innerHTML = '';
          return;
        }

        el.tableEmptyState.classList.add('hidden');
        el.tableScrollWrap.classList.remove('hidden');

        const animateNew = cur > state.lastRenderedStep;
        const revealed = sim.steps.slice(0, cur);

        let html = '<thead>';
        // Row: Step #
        html += '<tr><th class="row-hdr">Step #</th>';
        revealed.forEach((st) => {
          const isNew = animateNew && st.stepNum === cur;
          html += `<th class="out-col out-step-idx ${isNew ? 'is-new' : ''}" data-step="${st.stepNum}">${st.stepNum}</th>`;
        });
        html += '</tr>';

        // Row: Page Ref
        html += '<tr><th class="row-hdr">Page Ref</th>';
        revealed.forEach((st) => {
          const isNew = animateNew && st.stepNum === cur;
          const isCur = st.stepNum === cur;
          html += `<th class="out-col out-ref ${isCur ? 'current' : ''} ${isNew ? 'is-new' : ''}" data-step="${st.stepNum}">${st.page}</th>`;
        });
        html += '</tr></thead><tbody>';

        // Rows: Frame 0 .. Frame N-1
        for (let f = 0; f < sim.frameCount; f++) {
          const isLast = f === sim.frameCount - 1;
          html += `<tr><td class="row-hdr">Frame ${f}</td>`;
          revealed.forEach((st) => {
            const val = st.frames[f];
            const isCur = st.stepNum === cur;
            const isNew = animateNew && st.stepNum === cur;
            const isAff = st.affectedFrame === f;
            const cls = ['out-col', 'out-slot'];
            if (isLast) cls.push('last');
            if (isCur) cls.push('current');
            if (isNew) cls.push('is-new');
            if (isAff && st.isHit) cls.push('hit');
            if (isAff && !st.isHit) cls.push('miss');
            const title = (isAff && st.evictedPage !== null) ? `Evicted Page ${st.evictedPage}` : '';
            html += `<td class="${cls.join(' ')}" data-step="${st.stepNum}" title="${title}">${val !== null ? val : '&ndash;'}</td>`;
          });
          html += '</tr>';
        }

        // Row: Result (Hit / Miss)
        html += '<tr><td class="row-hdr">Result</td>';
        revealed.forEach((st) => {
          const isNew = animateNew && st.stepNum === cur;
          const pill = st.isHit
            ? '<span class="res-pill hit">Hit</span>'
            : '<span class="res-pill miss">Miss</span>';
          html += `<td class="out-col out-res ${isNew ? 'is-new' : ''}" data-step="${st.stepNum}">${pill}</td>`;
        });
        html += '</tr>';

        // Row: Evicted Indicator
        html += '<tr><td class="row-hdr"></td>';
        revealed.forEach((st) => {
          const txt = st.evictedPage !== null ? `&larr; evict ${st.evictedPage}` : '';
          html += `<td class="out-col out-evict" data-step="${st.stepNum}">${txt}</td>`;
        });
        html += '</tr></tbody>';

        el.outputTable.innerHTML = html;

        // Click any revealed column to rewind/inspect
        el.outputTable.querySelectorAll('.out-col').forEach((cell) => {
          cell.addEventListener('click', () => {
            stopPlay();
            setStep(parseInt(cell.dataset.step, 10));
          });
        });

        // Auto-scroll horizontally to newest column
        el.tableScrollWrap.scrollLeft = el.tableScrollWrap.scrollWidth;
      }

      function renderExecutionLog() {
        const sim = state.sim;
        const cur = state.currentStep;

        if (cur === 0) {
          el.execLog.innerHTML = `
            <div class="log-entry" style="color:var(--ink-secondary); cursor:default;">
              [Step 00] System initialized (${ALGOS[state.algo].name}, ${sim.frameCount} frames). Ready for Step 1.
            </div>
          `;
          return;
        }

        const revealed = sim.steps.slice(0, cur).reverse(); // latest at top
        el.execLog.innerHTML = revealed.map((st, idx) => {
          const formatted = st.logLine
            .replace('HIT', '<span class="log-hit">HIT</span>')
            .replace('MISS', '<span class="log-miss">MISS</span>');
          return `<div class="log-entry ${idx === 0 ? 'latest' : ''}" data-step="${st.stepNum}">${formatted}</div>`;
        }).join('');

        el.execLog.querySelectorAll('.log-entry[data-step]').forEach((row) => {
          row.addEventListener('click', () => {
            stopPlay();
            setStep(parseInt(row.dataset.step, 10));
          });
        });
      }

      // =======================================================================
      // 7. COMPARE ALL 4 ALGORITHMS & BÉLÁDY'S ANOMALY DETECTION
      // =======================================================================
      function renderComparePanel() {
        const results = {};
        let minFaults = Infinity;
        ALGO_KEYS.forEach((k) => {
          results[k] = runSimulation(k, state.refs, state.frameCount);
          if (results[k].totalFaults < minFaults) minFaults = results[k].totalFaults;
        });

        el.compareTableBody.innerHTML = ALGO_KEYS.map((k) => {
          const r = results[k];
          const isBest = r.totalFaults === minFaults;
          return `
            <tr class="${isBest ? 'best' : ''}">
              <td style="font-weight:600;">
                <span class="legend-swatch" style="display:inline-block; background:${ALGOS[k].color}; margin-right:8px; vertical-align:middle;"></span>
                ${ALGOS[k].full}
                ${isBest ? '<span class="best-tag">Best</span>' : ''}
              </td>
              <td class="mono" style="text-align:right; font-weight:600; color:var(--fault-ink);">${r.totalFaults}</td>
              <td class="mono" style="text-align:right; font-weight:600; color:var(--hit-ink);">${r.totalHits}</td>
              <td class="mono" style="text-align:right;">${r.hitRate.toFixed(1)}%</td>
              <td class="mono" style="text-align:right;">${r.faultRate.toFixed(1)}%</td>
            </tr>
          `;
        }).join('');

        // Compute 1..7 frames for Bélády's Anomaly detection & SVG chart
        const frameRange = [1, 2, 3, 4, 5, 6, 7];
        const series = {};
        const anomalies = [];

        ALGO_KEYS.forEach((k) => {
          series[k] = frameRange.map((f) => runSimulation(k, state.refs, f).totalFaults);
          for (let i = 1; i < frameRange.length; i++) {
            if (series[k][i] > series[k][i - 1]) {
              anomalies.push({
                algo: ALGOS[k].name,
                fromF: frameRange[i - 1],
                toF: frameRange[i],
                fromVal: series[k][i - 1],
                toVal: series[k][i]
              });
            }
          }
        });

        if (anomalies.length > 0) {
          el.beladyBanner.classList.remove('hidden');
          const details = anomalies
            .map((a) => `<strong>${a.algo}</strong> (${a.fromF} &rarr; ${a.toF} frames: ${a.fromVal} &rarr; ${a.toVal} faults)`)
            .join(', ');
          el.beladyBanner.innerHTML = `<strong>B&eacute;l&aacute;dy&rsquo;s Anomaly Detected:</strong> Increasing frame count increased page faults in ${details}.`;
        } else {
          el.beladyBanner.classList.add('hidden');
        }

        // Legend
        el.compareChartLegend.innerHTML = ALGO_KEYS.map((k) => `
          <span class="legend-item">
            <span class="legend-swatch" style="background:${ALGOS[k].color};"></span>
            ${ALGOS[k].name}
          </span>
        `).join('');

        // Compact inline SVG Chart
        const W = 720, H = 220, padL = 38, padR = 20, padT = 18, padB = 30;
        const cW = W - padL - padR, cH = H - padT - padB;
        const maxY = Math.max(2, ...ALGO_KEYS.flatMap((k) => series[k]));
        const xOf = (idx) => padL + (idx / (frameRange.length - 1)) * cW;
        const yOf = (val) => padT + cH - (val / maxY) * cH;

        let svg = `<svg viewBox="0 0 ${W} ${H}" style="width:100%; height:auto; display:block;">`;
        for (let t = 0; t <= 4; t++) {
          const v = Math.round((maxY * t) / 4);
          const y = yOf(v);
          svg += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#E4DFD5" stroke-dasharray="2 3" />`;
          svg += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" fill="#6B655E" font-family="JetBrains Mono, monospace" font-size="10.5">${v}</text>`;
        }
        frameRange.forEach((f, idx) => {
          const x = xOf(idx);
          const isCur = f === state.frameCount;
          svg += `<text x="${x}" y="${H - 8}" text-anchor="middle" fill="${isCur ? '#1C1917' : '#6B655E'}" font-weight="${isCur ? '700' : '400'}" font-family="JetBrains Mono, monospace" font-size="10.5">${f}f</text>`;
        });
        ALGO_KEYS.forEach((k) => {
          const pts = series[k].map((v, idx) => `${xOf(idx)},${yOf(v)}`).join(' ');
          svg += `<polyline fill="none" stroke="${ALGOS[k].color}" stroke-width="2.2" points="${pts}" />`;
          series[k].forEach((v, idx) => {
            svg += `<circle cx="${xOf(idx)}" cy="${yOf(v)}" r="3.5" fill="#FFFFFF" stroke="${ALGOS[k].color}" stroke-width="2"><title>${ALGOS[k].name} (${frameRange[idx]}f): ${v} faults</title></circle>`;
          });
        });
        svg += '</svg>';
        el.compareChartHost.innerHTML = svg;
      }

      // =======================================================================
      // 8. STEP & PLAYBACK ENGINE
      // =======================================================================
      function setStep(step) {
        if (!state.sim) return;
        state.currentStep = Math.max(0, Math.min(state.sim.totalRefs, step));
        renderAll();
      }

      function startPlay() {
        if (!state.sim || state.sim.totalRefs === 0) return;
        if (state.currentStep >= state.sim.totalRefs) {
          state.currentStep = 0;
          state.lastRenderedStep = 0;
          renderAll();
        }
        state.isPlaying = true;
        el.playBtn.innerHTML = '&#10074;&#10074; Pause';
        tick();
      }

      function tick() {
        if (!state.isPlaying) return;
        state.timer = setTimeout(() => {
          if (state.currentStep < state.sim.totalRefs) {
            setStep(state.currentStep + 1);
            tick();
          } else {
            stopPlay();
          }
        }, state.speedMs);
      }

      function stopPlay() {
        state.isPlaying = false;
        if (state.timer) {
          clearTimeout(state.timer);
          state.timer = null;
        }
        el.playBtn.innerHTML = '&#9654; Play';
      }

      // =======================================================================
      // 9. EXPORT CSV / COPY OUTPUT (No alert(), uses execCommand('copy'))
      // =======================================================================
      function exportCsv() {
        if (!state.sim) return;
        const sim = state.sim;
        const cur = state.currentStep;
        const rows = [];
        rows.push(`Algorithm,${ALGOS[state.algo].full}`);
        rows.push(`Frames,${sim.frameCount}`);
        rows.push(`Processed Steps,${cur} / ${sim.totalRefs}`);
        if (cur > 0) {
          const last = sim.steps[cur - 1];
          rows.push(`Page Faults,${last.faultsSoFar}`);
          rows.push(`Page Hits,${last.hitsSoFar}`);
          rows.push(`Hit Ratio,${((last.hitsSoFar / cur) * 100).toFixed(1)}%`);
        }
        rows.push('');
        const header = ['Step', 'Page Ref', ...Array.from({ length: sim.frameCount }, (_, i) => `Frame ${i}`), 'Result', 'Evicted'];
        rows.push(header.join(','));
        sim.steps.slice(0, cur).forEach((st) => {
          const line = [
            st.stepNum,
            st.page,
            ...st.frames.map((x) => (x === null ? '-' : x)),
            st.isHit ? 'Hit' : 'Miss',
            st.evictedPage !== null ? st.evictedPage : ''
          ];
          rows.push(line.join(','));
        });

        const csvText = rows.join('\n');
        const ta = document.createElement('textarea');
        ta.value = csvText;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand('copy');
          const orig = el.exportCsvBtn.textContent;
          el.exportCsvBtn.textContent = 'Copied CSV!';
          setTimeout(() => { el.exportCsvBtn.textContent = orig; }, 1600);
        } catch (e) {
          // ignore
        }
        document.body.removeChild(ta);
      }

      // =======================================================================
      // 10. EVENT LISTENERS
      // =======================================================================
      function initializeWorkspaceResizer() {
        const minSize = 32;
        const maxSize = 50;
        const divider = el.workspaceDivider;
        const workspace = el.visualizerWorkspace;
        let activePointerId = null;

        function setLeftPanelSize(size) {
          const clampedSize = Math.min(maxSize, Math.max(minSize, size));
          const roundedSize = Math.round(clampedSize);
          workspace.style.setProperty('--left-panel-size', `${clampedSize}%`);
          divider.setAttribute('aria-valuenow', String(roundedSize));
          divider.setAttribute('aria-valuetext', `Output panel ${roundedSize}%`);
        }

        function resizeFromPointer(event) {
          const bounds = workspace.getBoundingClientRect();
          setLeftPanelSize(((event.clientX - bounds.left) / bounds.width) * 100);
        }

        divider.addEventListener('pointerdown', (event) => {
          if (window.matchMedia('(max-width: 1149px)').matches) return;
          activePointerId = event.pointerId;
          divider.setPointerCapture(activePointerId);
          divider.classList.add('is-dragging');
          resizeFromPointer(event);
          event.preventDefault();
        });

        divider.addEventListener('pointermove', (event) => {
          if (event.pointerId === activePointerId) resizeFromPointer(event);
        });

        function stopResizing(event) {
          if (event.pointerId !== activePointerId) return;
          activePointerId = null;
          divider.classList.remove('is-dragging');
          if (divider.hasPointerCapture(event.pointerId)) {
            divider.releasePointerCapture(event.pointerId);
          }
        }

        divider.addEventListener('pointerup', stopResizing);
        divider.addEventListener('pointercancel', stopResizing);
        divider.addEventListener('keydown', (event) => {
          const currentSize = parseFloat(getComputedStyle(workspace).getPropertyValue('--left-panel-size'));
          if (event.key === 'ArrowLeft') setLeftPanelSize(currentSize - 2);
          else if (event.key === 'ArrowRight') setLeftPanelSize(currentSize + 2);
          else if (event.key === 'Home') setLeftPanelSize(minSize);
          else if (event.key === 'End') setLeftPanelSize(maxSize);
          else return;
          event.preventDefault();
        });
      }

      initializeWorkspaceResizer();

      el.initBtn.addEventListener('click', () => validateAndLoad(true));
      el.refInput.addEventListener('input', () => {
        const count = parseRefs(el.refInput.value).length;
        el.parsedCount.textContent = `${count} page${count === 1 ? '' : 's'}`;
      });
      el.refInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') validateAndLoad(true);
      });

      el.decFrameBtn.addEventListener('click', () => {
        if (state.frameCount > 1) {
          state.frameCount--;
          validateAndLoad(true);
        }
      });

      el.incFrameBtn.addEventListener('click', () => {
        if (state.frameCount < 7) {
          state.frameCount++;
          validateAndLoad(true);
        }
      });

      el.algoBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          state.algo = btn.dataset.algo;
          validateAndLoad(true);
        });
      });

      el.presetBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const p = PRESETS[btn.dataset.preset];
          if (!p) return;
          el.refInput.value = p.str;
          state.frameCount = p.frames;
          state.algo = p.algo;
          validateAndLoad(true);
        });
      });

      el.randomBtn.addEventListener('click', () => {
        const arr = Array.from({ length: 12 }, () => Math.floor(Math.random() * 7));
        el.refInput.value = arr.join(', ');
        validateAndLoad(true);
      });

      // Live Push Mode: append new page dynamically and step forward
      function pushNewPage() {
        const val = el.pushPageInput.value.trim();
        if (!val) return;
        stopPlay();
        const currentTokens = parseRefs(el.refInput.value);
        if (currentTokens.length >= 60) return;
        currentTokens.push(val);
        el.refInput.value = currentTokens.join(', ');
        el.pushPageInput.value = '';
        state.refs = currentTokens;
        state.sim = runSimulation(state.algo, state.refs, state.frameCount);
        el.parsedCount.textContent = `${currentTokens.length} pages`;
        setStep(state.currentStep + 1);
      }

      el.pushPageBtn.addEventListener('click', pushNewPage);
      el.pushPageInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') pushNewPage();
      });

      // Step Controls
      el.resetBtn.addEventListener('click', () => { stopPlay(); setStep(0); });
      el.prevBtn.addEventListener('click', () => { stopPlay(); setStep(state.currentStep - 1); });
      el.nextBtn.addEventListener('click', () => { stopPlay(); setStep(state.currentStep + 1); });
      el.finishBtn.addEventListener('click', () => { stopPlay(); setStep(state.sim.totalRefs); });
      el.playBtn.addEventListener('click', () => {
        if (state.isPlaying) stopPlay();
        else startPlay();
      });

      el.speedBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          el.speedBtns.forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          state.speedMs = parseInt(btn.dataset.speed, 10);
        });
      });

      // Output Tabs
      el.tabStepOut.addEventListener('click', () => {
        state.outputTab = 'step';
        el.tabStepOut.classList.add('active');
        el.tabCompareOut.classList.remove('active');
        el.stepOutPanel.classList.remove('hidden');
        el.compareOutPanel.classList.add('hidden');
      });

      el.tabCompareOut.addEventListener('click', () => {
        state.outputTab = 'compare';
        el.tabCompareOut.classList.add('active');
        el.tabStepOut.classList.remove('active');
        el.compareOutPanel.classList.remove('hidden');
        el.stepOutPanel.classList.add('hidden');
        renderComparePanel();
      });

      el.exportCsvBtn.addEventListener('click', exportCsv);

      // Keyboard Shortcuts
      document.addEventListener('keydown', (e) => {
        if (
          document.activeElement === el.refInput ||
          document.activeElement === el.pushPageInput ||
          document.activeElement === el.workspaceDivider
        ) return;
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          stopPlay();
          setStep(state.currentStep + 1);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          stopPlay();
          setStep(state.currentStep - 1);
        } else if (e.code === 'Space') {
          e.preventDefault();
          if (state.isPlaying) stopPlay();
          else startPlay();
        } else if (e.key === 'r' || e.key === 'R') {
          e.preventDefault();
          stopPlay();
          setStep(0);
        }
      });

      // Boot at Step 0 (empty progressive output ready to step through)
      validateAndLoad(true);
    })();
  