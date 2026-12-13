
    (function () {
      'use strict';

        const LECTURE_NOTES = [
          {
            number: 13,
            group: 'Process communication',
            title: 'Processes and communication models',
            summary: 'Processes cooperate by exchanging information or sharing data. The operating system provides mechanisms that control how data moves and how processes coordinate.',
            topics: ['Interprocess communication', 'Shared memory', 'Message passing', 'Communication models'],
            points: ['Shared memory lets processes communicate through a common region; synchronization is the programmer’s responsibility.', 'Message passing uses send/receive operations and can be direct or mailbox-based.', 'Communication can be blocking (synchronous) or non-blocking (asynchronous); buffering may be zero, bounded, or unbounded.'],
            steps: ['Identify the communicating processes and data.', 'Choose shared memory or message passing.', 'Define synchronization and buffer behavior.', 'Handle ordering, data consistency, and process failure.'],
            exam: 'Compare shared memory and message passing; classify direct/indirect and blocking/non-blocking communication.'
          },
          {
            number: 14,
            group: 'Process synchronization',
            title: 'Producer–consumer, race conditions, and critical sections',
            summary: 'Concurrent operations can interleave unpredictably. If the result depends on timing, a race condition exists; shared state must be protected by a correct critical-section protocol.',
            topics: ['Producer–consumer', 'Race conditions', 'Critical sections', 'Bounded buffer'],
            points: ['The bounded-buffer producer waits when the buffer is full; the consumer waits when it is empty.', 'A critical section accesses shared data and needs mutual exclusion.', 'A correct solution must also provide progress and bounded waiting; mutual exclusion alone is not enough.'],
            steps: ['Mark shared variables and critical sections.', 'Show a possible interleaving of process operations.', 'Check whether the interleaving violates an invariant.', 'Protect the shared update and check all critical-section requirements.'],
            exam: 'Trace a bounded buffer and explain a lost update or race using a concrete interleaving.'
          },
          {
            number: 15,
            group: 'Mutual exclusion',
            title: 'Interrupt disabling, locks, strict alternation, and Peterson',
            summary: 'Software and hardware techniques attempt to ensure that only one process at a time executes a critical section. Each technique has assumptions and limitations.',
            topics: ['Disabling interrupts', 'Lock variables', 'Strict alternation', 'Peterson’s solution'],
            points: ['Disabling interrupts can protect short kernel sections on a single processor, but is unsuitable as a general user-level solution or for multiprocessors.', 'A plain lock variable is itself racy unless its test-and-set is atomic.', 'Strict alternation can violate progress when the other process is not interested.', 'Peterson’s two-process algorithm combines intent flags and a turn variable.'],
            steps: ['Set flag[i] to show intent to enter.', 'Set turn to the other process.', 'Wait while the other process wants entry and has priority.', 'Enter the critical section, then clear flag[i] on exit.'],
            exam: 'State Peterson’s entry condition and identify why strict alternation fails the progress requirement.'
          },
          {
            number: 16,
            group: 'Synchronization primitives',
            title: 'Sleep/wakeup and binary or counting semaphores',
            summary: 'Blocking primitives coordinate processes without busy-waiting. Correct atomicity and ordering prevent lost wakeups and protect shared resources.',
            topics: ['Sleep and wakeup', 'Binary semaphore', 'Counting semaphore'],
            points: ['A binary semaphore represents one available permit; a counting semaphore represents multiple identical resources.', 'wait/down decrements or blocks; signal/up increments and may wake a waiter.', 'A mutex has ownership semantics; a semaphore is a signaling/counting primitive.', 'The classic sleep/wakeup race occurs if a wakeup happens before the consumer actually sleeps.'],
            steps: ['Initialize the semaphore to the number of available permits.', 'Call wait before entering the protected region or consuming a resource.', 'Perform the operation while holding the permit.', 'Call signal on every exit path to release the permit.'],
            exam: 'Trace semaphore values and blocked processes for the producer–consumer problem; distinguish mutex from counting semaphore.'
          },
          {
            number: 17,
            group: 'Deadlocks',
            title: 'Deadlock, resource-allocation graphs, and necessary conditions',
            summary: 'A deadlock is a set of processes permanently waiting for resources held by one another. Resource-allocation graphs make requests and ownership visible.',
            topics: ['Deadlock', 'Resource-allocation graphs (RAG)', 'Necessary conditions', 'Deadlock handling methods'],
            points: ['The four necessary conditions are mutual exclusion, hold-and-wait, no preemption, and circular wait.', 'A request edge goes process → resource; an assignment edge goes resource → process.', 'With one instance per resource type, a cycle implies deadlock; with multiple instances, a cycle indicates the possibility, not proof, of deadlock.', 'The main handling approaches are ignoring deadlocks, prevention, avoidance, and detection followed by recovery.'],
            steps: ['Draw process and resource nodes with instance counts.', 'Add assignment edges for held resources.', 'Add request edges for outstanding requests.', 'Inspect cycles and apply the correct single-instance or multi-instance interpretation.'],
            exam: 'Name all four Coffman conditions and determine what a cycle means for the stated resource-instance model.'
          },
          {
            number: 18,
            group: 'Deadlock handling',
            title: 'Prevention, avoidance, safe states, and Banker’s algorithm',
            summary: 'Deadlock prevention breaks a necessary condition; avoidance grants a request only when the resulting state remains safe.',
            topics: ['Prevention', 'Avoidance', 'Safe and unsafe states', 'Banker’s algorithm'],
            points: ['Prevention denies at least one necessary deadlock condition; avoidance evaluates each request and grants it only if the resulting state remains safe.', 'A safe state has an order in which every process can finish with available resources plus resources released by earlier finishers.', 'An unsafe state is not necessarily deadlocked; it means no safe completion order is currently established.', 'Banker’s algorithm requires each process to declare its maximum demand. Detection and recovery instead allow deadlock, then recover by preemption, rollback, or termination.'],
            steps: ['Compute Need = Maximum − Allocation.', 'Set Work = Available and mark every process unfinished.', 'Find an unfinished process with Need ≤ Work.', 'Assume it finishes, add its Allocation to Work, and repeat.', 'If all finish, the state is safe; otherwise the state is unsafe.'],
            exam: 'Calculate Need and show each Work vector when finding a safe sequence; do not call every unsafe state deadlocked.'
          },
          {
            number: 19,
            group: 'Memory management',
            title: 'Multiprogramming, swapping, and contiguous allocation',
            summary: 'Memory management tracks which parts of RAM are free or assigned. Multiprogramming keeps several processes resident; swapping moves a process between RAM and backing storage.',
            topics: ['Multiprogramming', 'Swapping', 'Contiguous allocation', 'Fixed and variable partitioning'],
            points: ['Multiprogramming keeps multiple jobs in memory so the CPU can switch when one waits; the degree of multiprogramming is the number of resident processes.', 'Swapping moves a process image between RAM and backing storage, freeing memory for another process.', 'Contiguous allocation gives each process one continuous physical region; fixed partitions may be equal or unequal in size, while variable partitions are created to fit processes.', 'Fixed partitions can waste space inside an allocated partition (internal fragmentation); variable partitions can leave separated free holes (external fragmentation).', 'Base and limit registers support relocation and bounds checking.'],
            steps: ['Track each free region and process size.', 'Choose a region large enough for the process.', 'Split a variable-size hole when allocating.', 'On release, merge adjacent free regions when possible.'],
            exam: 'Compare fixed and variable partitions; classify a given memory waste as internal or external fragmentation.'
          },
          {
            number: 20,
            group: 'Memory allocation',
            title: 'Fragmentation, compaction, and fit strategies',
            summary: 'Placement policies choose a free hole for each process. They differ in search cost and in the shape of the remaining free space.',
            topics: ['Internal and external fragmentation', 'Compaction', 'First fit', 'Best fit', 'Next fit', 'Worst fit'],
            points: ['First fit chooses the first adequate free hole or partition from the search start.', 'Best fit chooses the smallest adequate free hole or partition; in fixed partitions, the unused remainder becomes internal fragmentation.', 'Next fit resumes searching after the previous placement.', 'Worst fit chooses the largest adequate free hole or partition.', 'Variable partitions split a selected hole and can leave external fragmentation; fixed partitions assign each partition to at most one process.', 'Compaction moves allocated regions to combine variable-size free holes when relocation is supported.'],
            steps: ['List free holes in address order.', 'For each process, apply the selected search rule.', 'Allocate from the chosen hole and retain the remainder.', 'Record failures and compare leftover free space after each choice.'],
            exam: 'Run all four fit algorithms against the same hole list and explain why first fit and best fit can produce different layouts.'
          },
          {
            number: 21,
            group: 'Address translation',
            title: 'Paging, segmentation, and logical-to-physical addresses',
            summary: 'Paging uses fixed-size pages and frames; segmentation uses variable-size logical regions. Both translate logical addresses, but their metadata and bounds checks differ.',
            topics: ['Paging architecture', 'Logical-to-physical translation', 'Segmentation architecture', 'Address conversion'],
            points: ['Paging divides logical memory into fixed-size pages and physical memory into same-size frames; the page table maps each page number p to a frame f.', 'Split a logical address into page number and offset using the page size; physical address = (frame number × page size) + offset.', 'Segmentation presents logical memory as variable-size sections; a segment table stores each segment’s base and limit.', 'A segment offset is valid only when offset < limit; physical address = base + offset. An invalid page or out-of-range segment offset causes a fault/trap.'],
            steps: ['For paging, divide by page size to get page number and remainder offset.', 'Check that the page-table entry exists.', 'Replace the page number with its frame number and preserve the offset.', 'For segmentation, check the offset against the segment limit before adding the base.'],
            exam: 'Translate one address using a page table and one using a segment table; show invalid-page and limit-violation cases.'
          },
          {
            number: 22,
            group: 'Virtual memory',
            title: 'Page replacement: FCFS/FIFO, LRU, and Optimal',
            summary: 'When a requested page is absent and every frame is full, a replacement policy chooses which resident page to evict.',
            topics: ['Virtual memory', 'FCFS/FIFO', 'LRU', 'Optimal'],
            points: ['FCFS/FIFO evicts the page that entered memory earliest; FIFO is the standard name for this page-replacement rule, and it can exhibit Belady’s anomaly.', 'LRU evicts the page whose last use is farthest in the past.', 'Optimal evicts the page whose next use is farthest in the future; it is a benchmark, not an online policy.', 'A hit is not a fault; an empty-frame load is a fault but is not a replacement.'],
            steps: ['Read one reference and test whether it is in RAM.', 'Record a hit or fault.', 'On a fault, load into an empty frame or select the victim by the chosen rule.', 'Update recency or arrival metadata, then continue.'],
            exam: 'Build the frame table and count hits/faults; keep FIFO arrival order separate from LRU last-use order.'
          },
          {
            number: 23,
            group: 'Disk scheduling',
            title: 'FCFS and SSTF disk scheduling',
            summary: 'Disk scheduling orders pending cylinder requests to reduce head movement while balancing responsiveness and fairness.',
            topics: ['Disk architecture', 'Disk scheduling', 'FCFS', 'SSTF'],
            points: ['A rotating disk is organized into platters, tracks, and sectors; tracks at the same radius form a cylinder. The head moves between cylinders to access a request.', 'Access time includes seek time (moving the head), rotational latency (waiting for the sector), and transfer time.', 'FCFS services requests in arrival order; it is simple and fair but can cause long movement.', 'SSTF chooses the pending request nearest the current head; it often lowers movement but can starve distant requests.', 'Total head movement is the sum of absolute differences between consecutive head positions.'],
            steps: ['Record the initial head and request queue.', 'Apply the scheduling rule to choose the next request.', 'Add the distance from the current head.', 'Move the head and repeat until the queue is empty.'],
            exam: 'Write the service order separately from the total seek-distance calculation.'
          },
          {
            number: 24,
            group: 'Disk scheduling',
            title: 'SCAN, C-SCAN, LOOK, and C-LOOK',
            summary: 'Elevator-style algorithms service requests in a direction, then reverse or wrap around. Their boundary behavior distinguishes the variants.',
            topics: ['SCAN', 'C-SCAN', 'LOOK', 'C-LOOK'],
            points: ['SCAN moves to the physical end before reversing; C-SCAN returns to the opposite end and continues in one direction.', 'LOOK reverses at the last pending request rather than traveling to the physical end.', 'C-LOOK wraps from the last request in one direction to the first pending request at the other side.', 'Whether a boundary or wrap movement counts depends on the specified seek metric; state your convention.'],
            steps: ['Sort pending requests around the current head.', 'Choose an initial direction.', 'Service requests in direction order.', 'Apply the algorithm’s reverse, boundary, or wrap rule.', 'Sum every head movement, including a wrap if the question counts it.'],
            exam: 'Compare SCAN vs LOOK and C-SCAN vs C-LOOK; include endpoint and wrap movement consistently.'
          }
        ];

        function renderLectureLibrary(searchTerm = '') {
          const query = searchTerm.trim().toLowerCase();
          const matches = LECTURE_NOTES.filter((lecture) => {
            const searchable = [
              lecture.number,
              lecture.group,
              lecture.title,
              lecture.summary,
              ...lecture.topics,
              ...lecture.points,
              ...lecture.steps,
              lecture.exam
            ].join(' ').toLowerCase();
            return searchable.includes(query);
          });
          const map = document.getElementById('lectureGrid');
          const notes = document.getElementById('lectureNotes');
          const empty = document.getElementById('lectureSearchEmpty');
          const count = document.getElementById('lectureCount');

          map.innerHTML = matches.map((lecture) => `
            <a class="lecture-map-card" href="#lecture-${lecture.number}">
              <span class="lecture-map-top"><span>Lecture ${lecture.number}</span><span>${lecture.group}</span></span>
              <strong>${lecture.title}</strong>
              <span class="lecture-map-summary">${lecture.summary}</span>
              <span class="lecture-map-topics">Topics: ${lecture.topics.join(' · ')}</span>
            </a>
          `).join('');
          notes.innerHTML = matches.map((lecture) => `
            <article id="lecture-${lecture.number}" class="lecture-note">
              <div class="lecture-note-top">
                <span class="lecture-number">LECTURE ${lecture.number}</span>
                <span class="lecture-group">${lecture.group}</span>
              </div>
              <h3>${lecture.title}</h3>
              <p>${lecture.summary}</p>
              <h4>Key ideas</h4>
              <ul>${lecture.points.map((point) => `<li>${point}</li>`).join('')}</ul>
              <h4>How to reason through it</h4>
              <ol>${lecture.steps.map((step) => `<li>${step}</li>`).join('')}</ol>
              <div class="lecture-exam-focus"><strong>Exam focus:</strong> ${lecture.exam}</div>
            </article>
          `).join('');
          count.textContent = query ? `${matches.length} of ${LECTURE_NOTES.length} lectures` : `${LECTURE_NOTES.length} lectures`;
          empty.classList.toggle('hidden', matches.length > 0);
        }

        const PETERSON_TRACE = [
          { flags: [true, false], turn: 0, critical: null, waiting: null, actor: 0, message: 'P0 raises flag[0] to announce that it wants to enter.' },
          { flags: [true, true], turn: 0, critical: null, waiting: null, actor: 1, message: 'P1 raises flag[1]. Both processes now want the critical section.' },
          { flags: [true, true], turn: 1, critical: null, waiting: null, actor: 0, message: 'P0 sets turn = 1, giving P1 priority if both are competing.' },
          { flags: [true, true], turn: 0, critical: null, waiting: null, actor: 1, message: 'P1 sets turn = 0. P0 now has priority in this interleaving.' },
          { flags: [true, true], turn: 0, critical: 0, waiting: null, actor: 0, message: 'P0 checks flag[1] && turn == 1. It is false, so P0 enters the critical section.' },
          { flags: [true, true], turn: 0, critical: 0, waiting: 1, actor: 1, message: 'P1 checks flag[0] && turn == 0. It is true, so P1 waits while P0 is inside.' },
          { flags: [false, true], turn: 0, critical: null, waiting: null, actor: 0, message: 'P0 exits and clears flag[0], allowing the waiting process to proceed.' },
          { flags: [false, true], turn: 0, critical: 1, waiting: null, actor: 1, message: 'P1 checks again. flag[0] is false, so P1 enters the critical section.' },
          { flags: [false, false], turn: 0, critical: null, waiting: null, actor: 1, message: 'P1 exits and clears flag[1]. Neither process is in the critical section.' }
        ];
        let petersonCursor = 0;

        function renderPeterson() {
          const event = PETERSON_TRACE[petersonCursor - 1];
          const flags = event ? event.flags : [false, false];
          const turn = event ? event.turn : 0;
          const critical = event ? event.critical : null;
          const waiting = event ? event.waiting : null;

          [0, 1].forEach((process) => {
            const card = document.getElementById(`petersonP${process}`);
            const flag = document.getElementById(`petersonFlag${process}`);
            const status = card.querySelector('.process-state');
            card.classList.toggle('is-critical', critical === process);
            card.classList.toggle('is-waiting', waiting === process);
            card.classList.toggle('is-active', Boolean(event && event.actor === process));
            flag.textContent = `flag[${process}] = ${flags[process]}`;
            status.textContent = critical === process
              ? 'Inside critical section'
              : waiting === process
                ? 'Waiting at entry condition'
                : flags[process]
                  ? 'Wants to enter'
                  : 'Outside critical section';
          });

          document.getElementById('petersonTurn').textContent = `turn = ${turn}`;
          document.getElementById('petersonStep').textContent = `Step ${petersonCursor} / ${PETERSON_TRACE.length}`;
          document.getElementById('petersonNarration').textContent = event
            ? event.message
            : 'Start the trace to see how the two flags and turn variable protect the critical section.';
          document.getElementById('petersonPrev').disabled = petersonCursor === 0;
          document.getElementById('petersonNext').disabled = petersonCursor === PETERSON_TRACE.length;
        }

        function initializePetersonLab() {
          document.getElementById('petersonReset').addEventListener('click', () => {
            petersonCursor = 0;
            renderPeterson();
          });
          document.getElementById('petersonPrev').addEventListener('click', () => {
            petersonCursor = Math.max(0, petersonCursor - 1);
            renderPeterson();
          });
          document.getElementById('petersonNext').addEventListener('click', () => {
            petersonCursor = Math.min(PETERSON_TRACE.length, petersonCursor + 1);
            renderPeterson();
          });
          renderPeterson();
        }

        const BANKER = {
          available: [3, 3, 2],
          allocation: [[0, 1, 0], [2, 0, 0], [3, 0, 2], [2, 1, 1], [0, 0, 2]],
          maximum: [[7, 5, 3], [3, 2, 2], [9, 0, 2], [2, 2, 2], [4, 3, 3]]
        };
        BANKER.need = BANKER.maximum.map((row, process) => row.map((value, resource) => value - BANKER.allocation[process][resource]));

        function buildBankerPlan() {
          const work = [...BANKER.available];
          const finished = new Array(BANKER.allocation.length).fill(false);
          const plan = [];
          let scanStart = 0;

          while (true) {
            let nextProcess = -1;
            for (let process = scanStart; process < BANKER.need.length; process++) {
              if (!finished[process] && BANKER.need[process].every((amount, resource) => amount <= work[resource])) {
                nextProcess = process;
                break;
              }
            }
            if (nextProcess === -1) {
              if (scanStart !== 0) {
                scanStart = 0;
                continue;
              }
              break;
            }

            const before = [...work];
            BANKER.allocation[nextProcess].forEach((amount, resource) => { work[resource] += amount; });
            finished[nextProcess] = true;
            plan.push({
              process: nextProcess,
              need: [...BANKER.need[nextProcess]],
              before,
              released: [...BANKER.allocation[nextProcess]],
              after: [...work]
            });
            scanStart = nextProcess + 1;
            if (scanStart >= BANKER.need.length) scanStart = 0;
          }

          return { plan, isSafe: finished.every(Boolean), finalWork: work };
        }

        const BANKER_RESULT = buildBankerPlan();
        let bankerCursor = 0;

        function formatVector(vector) {
          return vector.join(', ');
        }

        function renderBanker() {
          const completed = BANKER_RESULT.plan.slice(0, bankerCursor);
          const finishedProcesses = new Set(completed.map((step) => step.process));
          const currentWork = bankerCursor ? completed[bankerCursor - 1].after : BANKER.available;
          const nextStep = BANKER_RESULT.plan[bankerCursor];
          const rows = BANKER.allocation.map((allocation, process) => {
            const isFinished = finishedProcesses.has(process);
            const isNext = Boolean(nextStep && nextStep.process === process);
            const state = isFinished ? 'Finished' : isNext ? 'Can finish next' : 'Waiting';
            return `<tr class="${isFinished ? 'banker-done' : ''} ${isNext ? 'banker-next' : ''}">
              <td>P${process}</td>
              <td>${formatVector(allocation)}</td>
              <td>${formatVector(BANKER.maximum[process])}</td>
              <td>${formatVector(BANKER.need[process])}</td>
              <td>${state}</td>
            </tr>`;
          }).join('');

          document.getElementById('bankerRows').innerHTML = rows;
          document.getElementById('bankerAvailable').textContent = formatVector(currentWork);
          document.getElementById('bankerSequence').textContent = completed.length
            ? completed.map((step) => `P${step.process}`).join(' → ')
            : '—';
          document.getElementById('bankerVerdict').textContent = bankerCursor === BANKER_RESULT.plan.length
            ? (BANKER_RESULT.isSafe ? 'Safe state' : 'Unsafe state')
            : bankerCursor ? 'Checking…' : 'Not checked';
          document.getElementById('bankerStep').textContent = `Step ${bankerCursor} / ${BANKER_RESULT.plan.length}`;

          let narration = 'Need = Maximum − Allocation. Choose a process whose Need is no greater than Available; after it finishes, release its allocation.';
          if (nextStep) {
            narration = `P${nextStep.process} can finish: Need [${formatVector(nextStep.need)}] ≤ Available [${formatVector(nextStep.before)}]. It releases [${formatVector(nextStep.released)}], so Work becomes [${formatVector(nextStep.after)}].`;
          } else if (bankerCursor) {
            narration = BANKER_RESULT.isSafe
              ? `All processes can finish. One safe sequence is ${completed.map((step) => `P${step.process}`).join(' → ')}.`
              : 'No unfinished process has Need ≤ Work. The current state is unsafe.';
          }
          document.getElementById('bankerNarration').textContent = narration;
          document.getElementById('bankerPrev').disabled = bankerCursor === 0;
          document.getElementById('bankerNext').disabled = bankerCursor === BANKER_RESULT.plan.length;
        }

        function initializeBankerLab() {
          document.getElementById('bankerReset').addEventListener('click', () => {
            bankerCursor = 0;
            renderBanker();
          });
          document.getElementById('bankerPrev').addEventListener('click', () => {
            bankerCursor = Math.max(0, bankerCursor - 1);
            renderBanker();
          });
          document.getElementById('bankerNext').addEventListener('click', () => {
            bankerCursor = Math.min(BANKER_RESULT.plan.length, bankerCursor + 1);
            renderBanker();
          });
          renderBanker();
        }

        let memoryConfig = null;
        let memoryModel = [];
        let memoryCursor = 0;
        let memoryNextFitIndex = 0;
        let memoryHistory = [];

        function parsePositiveList(value) {
          const parts = value.split(/[\s,;|]+/).filter(Boolean);
          if (!parts.length || parts.length > 12) return null;
          const numbers = parts.map(Number);
          if (numbers.some((number) => !Number.isSafeInteger(number) || number < 1 || number > 100000)) return null;
          return numbers;
        }

        function resetMemoryModel() {
          memoryModel = memoryConfig.holes.map((size, index) => ({
            id: index + 1,
            size,
            segments: [{ type: 'free', size }]
          }));
          memoryCursor = 0;
          memoryNextFitIndex = 0;
          memoryHistory = [];
        }

        function allocateMemoryProcess(index) {
          const processSize = memoryConfig.processes[index];
          const strategy = memoryConfig.strategy;
          const fixedPartitions = memoryConfig.partitionMode === 'fixed';
          const candidates = [];
          let flatIndex = 0;
          let segmentCount = 0;
          memoryModel.forEach((block, blockIndex) => {
            block.segments.forEach((segment, segmentIndex) => {
              const availableSize = fixedPartitions ? block.size : segment.size;
              if (segment.type === 'free' && availableSize >= processSize) {
                candidates.push({ blockIndex, segmentIndex, flatIndex: flatIndex + segmentIndex, size: availableSize });
              }
            });
            flatIndex += block.segments.length;
            segmentCount += block.segments.length;
          });

          let candidate = null;
          if (strategy === 'first') {
            candidate = candidates[0] || null;
          } else if (strategy === 'best') {
            candidate = candidates.reduce((best, item) => !best || item.size < best.size ? item : best, null);
          } else if (strategy === 'worst') {
            candidate = candidates.reduce((worst, item) => !worst || item.size > worst.size ? item : worst, null);
          } else if (strategy === 'next' && candidates.length) {
            const ordered = candidates.sort((a, b) => {
              const aDistance = (a.flatIndex - memoryNextFitIndex + segmentCount) % segmentCount;
              const bDistance = (b.flatIndex - memoryNextFitIndex + segmentCount) % segmentCount;
              return aDistance - bDistance;
            });
            candidate = ordered[0];
          }

          if (!candidate) {
            return {
              process: index + 1,
              size: processSize,
              success: false,
              message: fixedPartitions
                ? `P${index + 1} needs ${processSize} KB, but no free partition is large enough.`
                : `P${index + 1} needs ${processSize} KB, but no remaining hole is large enough.`
            };
          }

          const block = memoryModel[candidate.blockIndex];
          const freeSegment = block.segments[candidate.segmentIndex];
          const remainder = candidate.size - processSize;
          const replacement = [{
            type: 'process',
            size: fixedPartitions ? block.size : processSize,
            processSize,
            label: `P${index + 1}`
          }];
          if (!fixedPartitions && remainder > 0) replacement.push({ type: 'free', size: remainder });
          block.segments.splice(candidate.segmentIndex, 1, ...replacement);
          if (strategy === 'next') {
            const updatedSegmentCount = memoryModel.reduce((count, item) => count + item.segments.length, 0);
            memoryNextFitIndex = (candidate.flatIndex + 1) % updatedSegmentCount;
          }

          return {
            process: index + 1,
            size: processSize,
            success: true,
            block: candidate.blockIndex + 1,
            remainder,
            message: fixedPartitions
              ? `P${index + 1} (${processSize} KB) is assigned to Partition ${candidate.blockIndex + 1} (${block.size} KB) using ${strategy} fit${remainder ? `, leaving ${remainder} KB as internal fragmentation` : ''}.`
              : `P${index + 1} (${processSize} KB) is placed in Hole ${candidate.blockIndex + 1} using ${strategy} fit${remainder ? `, leaving ${remainder} KB free in that hole` : ''}.`
          };
        }

        function renderMemory() {
          const blocksHost = document.getElementById('memoryBlocks');
          const fixedPartitions = memoryConfig.partitionMode === 'fixed';
          blocksHost.innerHTML = memoryModel.map((block) => `
            <div class="memory-hole">
              <div class="memory-hole-label">${fixedPartitions ? 'PARTITION' : 'HOLE'} ${block.id} / ${block.size} KB</div>
              <div class="memory-segments">${block.segments.map((segment) => `
                <div class="memory-segment ${segment.type}">
                  <span>${segment.type === 'free' ? 'Free' : segment.label}</span>
                  <small>${fixedPartitions && segment.type === 'process'
                    ? `${segment.processSize} KB used · ${segment.size - segment.processSize} KB internal fragmentation`
                    : `${segment.size} KB`}</small>
                </div>
              `).join('')}</div>
            </div>
          `).join('');

          const freeSizes = memoryModel.flatMap((block) => block.segments.filter((segment) => segment.type === 'free').map((segment) => segment.size));
          const freeTotal = freeSizes.reduce((sum, size) => sum + size, 0);
          const internalWaste = fixedPartitions
            ? memoryModel.reduce((sum, block) => sum + block.segments.reduce((blockSum, segment) =>
              blockSum + (segment.type === 'process' ? segment.size - segment.processSize : 0), 0), 0)
            : 0;
          const latest = memoryHistory[memoryCursor - 1];
          document.getElementById('memoryProgress').textContent = `${memoryCursor} / ${memoryConfig.processes.length} processes processed`;
          document.getElementById('memoryFreeTotal').textContent = `Free: ${freeTotal} KB`;
          document.getElementById('memoryHoleCount').textContent = fixedPartitions
            ? `${freeSizes.length} available ${freeSizes.length === 1 ? 'partition' : 'partitions'}`
            : `${freeSizes.length} free ${freeSizes.length === 1 ? 'hole' : 'holes'}`;
          document.getElementById('memoryInternalWaste').textContent = `Internal fragmentation: ${internalWaste} KB`;
          document.getElementById('memoryStep').textContent = memoryCursor >= memoryConfig.processes.length
            ? 'All processes processed'
            : `Next: P${memoryCursor + 1} / ${memoryConfig.processes.length}`;
          document.getElementById('memoryNarration').textContent = latest
            ? latest.message
            : fixedPartitions
              ? 'Each fixed partition holds at most one process. Choose a free partition that fits; any unused capacity becomes internal fragmentation.'
              : 'Load the example, then allocate one process at a time. Variable-size partitions split the selected hole, leaving any remainder available.';
          document.getElementById('memoryNext').disabled = memoryCursor >= memoryConfig.processes.length;
        }

        function initializeMemoryLab() {
          const partitionMode = document.getElementById('memoryPartitionMode');
          const sizesLabel = document.getElementById('memorySizesLabel');
          const modeBadge = document.getElementById('memoryModeBadge');

          function updatePartitionModeLabel() {
            const fixedPartitions = partitionMode.value === 'fixed';
            sizesLabel.textContent = fixedPartitions ? 'Partition sizes (KB)' : 'Free holes (KB)';
            modeBadge.textContent = fixedPartitions ? 'Fixed partitions' : 'Variable partitions';
          }

          function readConfig() {
            const holes = parsePositiveList(document.getElementById('memoryHolesInput').value);
            const processes = parsePositiveList(document.getElementById('memoryProcessesInput').value);
            if (!holes || !processes) {
              memoryConfig = {
                holes: [],
                processes: [],
                strategy: document.getElementById('memoryFitSelect').value,
                partitionMode: partitionMode.value
              };
              resetMemoryModel();
              renderMemory();
              document.getElementById('memoryStep').textContent = 'Input error';
              document.getElementById('memoryNarration').textContent = 'Enter 1–12 positive whole-number sizes from 1 to 100,000 KB, separated by commas or spaces.';
              return false;
            }
            memoryConfig = {
              holes,
              processes,
              strategy: document.getElementById('memoryFitSelect').value,
              partitionMode: partitionMode.value
            };
            return true;
          }

          function loadConfig() {
            updatePartitionModeLabel();
            if (!readConfig()) return;
            resetMemoryModel();
            renderMemory();
          }

          document.getElementById('memoryLoad').addEventListener('click', loadConfig);
          document.getElementById('memoryReset').addEventListener('click', () => {
            if (!readConfig()) return;
            resetMemoryModel();
            renderMemory();
          });
          document.getElementById('memoryFitSelect').addEventListener('change', loadConfig);
          partitionMode.addEventListener('change', loadConfig);
          document.getElementById('memoryNext').addEventListener('click', () => {
            if (memoryCursor >= memoryConfig.processes.length) return;
            const result = allocateMemoryProcess(memoryCursor);
            memoryHistory.push(result);
            memoryCursor++;
            renderMemory();
          });
          loadConfig();
        }

        let addressMode = 'paging';
        const PAGE_TABLE = [5, 2, 8, 1, 6, 3, 9, 4];
        const SEGMENT_TABLE = [
          { base: 0, limit: 400 },
          { base: 1400, limit: 500 },
          { base: 630, limit: 600 },
          { base: 2000, limit: 300 }
        ];

        function setAddressMode(mode) {
          addressMode = mode;
          const paging = mode === 'paging';
          document.getElementById('pagingMode').classList.toggle('active', paging);
          document.getElementById('pagingMode').setAttribute('aria-selected', String(paging));
          document.getElementById('segmentMode').classList.toggle('active', !paging);
          document.getElementById('segmentMode').setAttribute('aria-selected', String(!paging));
          document.getElementById('pagingAddressForm').classList.toggle('hidden', !paging);
          document.getElementById('segmentAddressForm').classList.toggle('hidden', paging);
          document.getElementById('addressResult').innerHTML = '<span class="lab-step-count">Translation steps</span><p>Choose an address and translate it to see the translation checks.</p>';
        }

        function translateAddress() {
          const result = document.getElementById('addressResult');
          if (addressMode === 'paging') {
            const logicalValue = document.getElementById('logicalAddressInput').value.trim();
            const logical = Number(logicalValue);
            const pageSize = 1024;
            if (!logicalValue || !Number.isSafeInteger(logical) || logical < 0) {
              result.innerHTML = '<span class="lab-step-count">Invalid logical address</span><p>Enter a non-negative whole-number address.</p>';
              return;
            }
            const page = Math.floor(logical / pageSize);
            const offset = logical % pageSize;
            if (page >= PAGE_TABLE.length) {
              result.innerHTML = `<span class="lab-step-count">Page fault / unmapped page</span><p>Page ${page} is outside this example page table. No physical address can be produced.</p>`;
              return;
            }
            const frame = PAGE_TABLE[page];
            const physical = frame * pageSize + offset;
            result.innerHTML = `<span class="lab-step-count">Paging translation</span><div class="address-result-steps">
              <span>1. Page number = floor(${logical} / ${pageSize}) = <strong>${page}</strong></span>
              <span>2. Offset = ${logical} mod ${pageSize} = <strong>${offset}</strong></span>
              <span>3. Page table maps page ${page} → frame <strong>${frame}</strong></span>
              <span>4. Physical address = ${frame} × ${pageSize} + ${offset} = <strong>${physical}</strong></span>
            </div>`;
            return;
          }

          const segmentValue = document.getElementById('segmentNumberInput').value.trim();
          const offsetValue = document.getElementById('segmentOffsetInput').value.trim();
          const segment = Number(segmentValue);
          const offset = Number(offsetValue);
          if (!segmentValue || !offsetValue || !Number.isSafeInteger(segment) || segment < 0 || segment >= SEGMENT_TABLE.length ||
              !Number.isSafeInteger(offset) || offset < 0) {
            result.innerHTML = '<span class="lab-step-count">Invalid segment address</span><p>Enter a segment from 0 to 3 and a non-negative whole-number offset.</p>';
            return;
          }
          const entry = SEGMENT_TABLE[segment];
          if (offset >= entry.limit) {
            result.innerHTML = `<span class="lab-step-count">Bounds violation</span><div class="address-result-steps">
              <span>1. Segment ${segment} limit = ${entry.limit}</span>
              <span>2. Offset ${offset} is not less than the limit.</span>
              <strong>Trap: the logical address is invalid.</strong>
            </div>`;
            return;
          }
          const physical = entry.base + offset;
          result.innerHTML = `<span class="lab-step-count">Segmentation translation</span><div class="address-result-steps">
            <span>1. Segment ${segment}: base = ${entry.base}, limit = ${entry.limit}</span>
            <span>2. Bounds check: ${offset} &lt; ${entry.limit} ✓</span>
            <span>3. Physical address = ${entry.base} + ${offset} = <strong>${physical}</strong></span>
          </div>`;
        }

        function initializeAddressLab() {
          document.getElementById('pagingMode').addEventListener('click', () => setAddressMode('paging'));
          document.getElementById('segmentMode').addEventListener('click', () => setAddressMode('segment'));
          document.getElementById('translateAddress').addEventListener('click', translateAddress);
        }

        const DISK_LAST_CYLINDER = 199;
        let diskConfig = null;
        let diskPlan = [];
        let diskCursor = 0;

        function createDiskPlan(queue, start, algorithm, direction) {
          const pending = queue.map((cylinder, index) => ({ cylinder, index }));
          const actions = [];
          let current = start;

          function moveTo(target, kind, reason) {
            const served = kind === 'request'
              ? pending.filter((request) => request.cylinder === target)
              : [];
            if (served.length) {
              const servedSet = new Set(served.map((request) => request.index));
              for (let index = pending.length - 1; index >= 0; index--) {
                if (servedSet.has(pending[index].index)) pending.splice(index, 1);
              }
            }
            actions.push({
              from: current,
              to: target,
              distance: Math.abs(target - current),
              kind,
              served: served.map((request) => request.cylinder),
              reason
            });
            current = target;
          }

          function serviceAtHead() {
            if (pending.some((request) => request.cylinder === current)) {
              moveTo(current, 'request', 'Service request at the current head position.');
            }
          }

          function serviceTargets(targets, reason) {
            targets.forEach((target) => {
              if (pending.some((request) => request.cylinder === target)) {
                moveTo(target, 'request', reason);
              }
            });
          }

          function sortedSide(side, ascending) {
            return pending
              .filter((request) => side === 'right'
                ? request.cylinder > current
                : request.cylinder < current)
              .map((request) => request.cylinder)
              .filter((cylinder, index, list) => list.indexOf(cylinder) === index)
              .sort((a, b) => ascending ? a - b : b - a);
          }

          if (algorithm === 'FCFS') {
            queue.forEach((cylinder) => {
              if (pending.some((request) => request.cylinder === cylinder)) {
                moveTo(cylinder, 'request', 'FCFS services requests in arrival order.');
              }
            });
            return actions;
          }

          if (algorithm === 'SSTF') {
            while (pending.length) {
              const closest = pending.reduce((best, request) => {
                if (!best) return request;
                const distance = Math.abs(request.cylinder - current);
                const bestDistance = Math.abs(best.cylinder - current);
                return distance < bestDistance ? request : best;
              }, null);
              moveTo(closest.cylinder, 'request', 'SSTF selects the nearest pending request.');
            }
            return actions;
          }

          serviceAtHead();
          const initialSide = direction;
          const oppositeSide = direction === 'right' ? 'left' : 'right';
          const initialTargets = sortedSide(initialSide, direction === 'right');
          serviceTargets(initialTargets, `${algorithm} services requests in the initial direction.`);

          if (algorithm === 'LOOK' || algorithm === 'SCAN') {
            if (algorithm === 'SCAN' && pending.length) {
              const boundary = direction === 'right' ? DISK_LAST_CYLINDER : 0;
              if (current !== boundary) moveTo(boundary, 'boundary', `SCAN continues to cylinder ${boundary} before reversing.`);
            }
            const reverseTargets = sortedSide(oppositeSide, oppositeSide === 'right');
            serviceTargets(reverseTargets, `${algorithm} reverses direction to service remaining requests.`);
            return actions;
          }

          if (algorithm === 'CSCAN' || algorithm === 'CLOOK') {
            if (pending.length) {
              if (algorithm === 'CSCAN') {
                const boundary = direction === 'right' ? DISK_LAST_CYLINDER : 0;
                if (current !== boundary) moveTo(boundary, 'boundary', `C-SCAN continues to cylinder ${boundary} before wrapping.`);
                const wrapTarget = direction === 'right' ? 0 : DISK_LAST_CYLINDER;
                if (current !== wrapTarget) {
                  moveTo(wrapTarget, 'wrap', `C-SCAN wraps to cylinder ${wrapTarget}; this movement is included in total seek distance.`);
                  serviceAtHead();
                }
              } else {
                const otherTargets = sortedSide(oppositeSide, direction === 'right');
                if (otherTargets.length) {
                  const wrapTarget = otherTargets[0];
                  moveTo(wrapTarget, 'wrap', `C-LOOK jumps to the first pending request at cylinder ${wrapTarget}; this movement is included in total seek distance.`);
                  serviceAtHead();
                }
              }
              const wrappedTargets = sortedSide(initialSide, direction === 'right');
              serviceTargets(wrappedTargets, `${algorithm} continues in its initial direction after the wrap.`);
            }
          }

          return actions;
        }

        function renderDisk() {
          const completed = diskPlan.slice(0, diskCursor);
          const currentHead = completed.length
            ? completed[completed.length - 1].to
            : diskConfig.start;
          const totalMovement = completed.reduce((sum, action) => sum + action.distance, 0);
          const serviced = completed.reduce((sum, action) => sum + action.served.length, 0);
          const nextAction = diskPlan[diskCursor];
          const path = document.getElementById('diskPath');

          document.getElementById('diskCurrentHead').textContent = currentHead;
          document.getElementById('diskServed').textContent = `${serviced} / ${diskConfig.queue.length}`;
          document.getElementById('diskTotalSeek').textContent = `${totalMovement} cylinders`;
          document.getElementById('diskHeadMarker').style.left = `${(currentHead / DISK_LAST_CYLINDER) * 100}%`;
          document.getElementById('diskStep').textContent = diskCursor >= diskPlan.length
            ? `${diskConfig.algorithm} complete`
            : `Movement ${diskCursor} / ${diskPlan.length}`;
          document.getElementById('diskNarration').textContent = nextAction
            ? `${nextAction.reason} Move ${nextAction.from} → ${nextAction.to} (${nextAction.distance} cylinders).${nextAction.served.length ? ` Service request${nextAction.served.length > 1 ? 's' : ''} at ${nextAction.served.join(', ')}.` : ''}`
            : `All requests are handled. ${diskConfig.algorithm} moved the head ${totalMovement} cylinders${diskConfig.algorithm === 'SCAN' || diskConfig.algorithm === 'CSCAN' || diskConfig.algorithm === 'CLOOK' ? ', counting boundary and wrap movements' : ''}.`;
          document.getElementById('diskNext').disabled = diskCursor >= diskPlan.length;

          path.innerHTML = diskPlan.length
            ? diskPlan.map((action, index) => {
              const status = index < diskCursor ? 'done' : index === diskCursor ? 'active' : '';
              const kind = action.kind === 'wrap' ? 'wrap' : '';
              const label = action.kind === 'request'
                ? `${action.from} → ${action.to}`
                : `${action.kind === 'wrap' ? 'wrap' : 'edge'} ${action.from} → ${action.to}`;
              return `<span class="disk-path-chip ${status} ${kind}" title="${action.reason}">${label}</span>`;
            }).join('')
            : '<span class="disk-path-chip">No movements</span>';
        }

        function loadDiskPlan() {
          const queueParts = document.getElementById('diskQueueInput').value.split(/[\s,;|]+/).filter(Boolean);
          const queue = queueParts.map(Number);
          const startValue = document.getElementById('diskHeadInput').value.trim();
          const start = Number(startValue);
          const algorithm = document.getElementById('diskAlgorithm').value;
          const direction = document.getElementById('diskDirection').value;
          if (!queue.length || queue.length > 30 ||
              queue.some((cylinder) => !Number.isInteger(cylinder) || cylinder < 0 || cylinder > DISK_LAST_CYLINDER) ||
              !startValue || !Number.isInteger(start) || start < 0 || start > DISK_LAST_CYLINDER) {
            diskPlan = [];
            diskCursor = 0;
            document.getElementById('diskPath').innerHTML = '<span class="disk-path-chip">Fix the input to build a seek path.</span>';
            document.getElementById('diskTotalSeek').textContent = '—';
            document.getElementById('diskServed').textContent = `0 / ${queue.length}`;
            document.getElementById('diskNext').disabled = true;
            document.getElementById('diskStep').textContent = 'Input error';
            document.getElementById('diskNarration').textContent = 'Enter 1–30 cylinder requests and a starting head position, all whole numbers from 0 to 199.';
            return false;
          }

          diskConfig = { queue, start, algorithm, direction };
          diskPlan = createDiskPlan(queue, start, algorithm, direction);
          diskCursor = 0;
          renderDisk();
          return true;
        }

        function initializeDiskLab() {
          document.getElementById('diskLoad').addEventListener('click', loadDiskPlan);
          document.getElementById('diskReset').addEventListener('click', loadDiskPlan);
          document.getElementById('diskNext').addEventListener('click', () => {
            diskCursor = Math.min(diskPlan.length, diskCursor + 1);
            renderDisk();
          });
          document.getElementById('diskAlgorithm').addEventListener('change', loadDiskPlan);
          document.getElementById('diskDirection').addEventListener('change', loadDiskPlan);
          loadDiskPlan();
        }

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

      renderLectureLibrary();
      document.getElementById('lectureSearch').addEventListener('input', (event) => {
        renderLectureLibrary(event.target.value);
      });
      initializePetersonLab();
      initializeBankerLab();
      initializeMemoryLab();
      initializeAddressLab();
      initializeDiskLab();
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
          (e.target instanceof Element && e.target.closest('input, textarea, select, button, a, [contenteditable="true"]')) ||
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
  