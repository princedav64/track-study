/**
 * NEET Study & 1-4-7 Revision Tracker — Application Logic
 * Pure vanilla JS, zero external dependencies, localStorage persistence.
 */

(function () {
  "use strict";

  const STORAGE_KEY = "neet_147_tracker_v1";
  const THEME_KEY = "neet_147_theme";

  /* ------------------------------------------------------------------------
     Date Utilities (Strictly local timezone — safe for IST & all offsets)
     ------------------------------------------------------------------------ */
  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function formatDateStr(dateObj) {
    return (
      dateObj.getFullYear() +
      "-" +
      pad2(dateObj.getMonth() + 1) +
      "-" +
      pad2(dateObj.getDate())
    );
  }

  function getTodayStr() {
    return formatDateStr(new Date());
  }

  function parseDateStr(dateStr) {
    const [y, m, d] = dateStr.split("-").map(Number);
    return new Date(y, m - 1, d);
  }

  function addDays(dateStr, days) {
    const dt = parseDateStr(dateStr);
    dt.setDate(dt.getDate() + days);
    return formatDateStr(dt);
  }

  function diffDays(fromStr, toStr) {
    const a = parseDateStr(fromStr);
    const b = parseDateStr(toStr);
    const msPerDay = 24 * 60 * 60 * 1000;
    return Math.round((b - a) / msPerDay);
  }

  function formatReadableDate(dateStr, includeYear) {
    const dt = parseDateStr(dateStr);
    const opts = { weekday: "short", month: "short", day: "numeric" };
    if (includeYear) opts.year = "numeric";
    return dt.toLocaleDateString(undefined, opts);
  }

  /* ------------------------------------------------------------------------
     Syllabus Index & Helpers
     ------------------------------------------------------------------------ */
  const SYLLABUS = window.NEET_SYLLABUS || [];
  const CHAPTER_MAP = new Map();

  SYLLABUS.forEach((subject) => {
    subject.sections.forEach((section) => {
      section.chapters.forEach((ch) => {
        CHAPTER_MAP.set(ch.id, {
          ...ch,
          subjectId: subject.id,
          subjectName: subject.name,
          sectionId: section.id,
          sectionName: section.name
        });
      });
    });
  });

  /* ------------------------------------------------------------------------
     State Management (localStorage)
     Schema:
     {
       version: 1,
       studyHours: { "YYYY-MM-DD": number },
       chapters: {
         "chapter-id": {
           studiedDate: "YYYY-MM-DD",
           day4Due: "YYYY-MM-DD",
           day4Done: boolean,
           day4DoneDate: "YYYY-MM-DD" | null,
           day7Due: "YYYY-MM-DD",
           day7Done: boolean,
           day7DoneDate: "YYYY-MM-DD" | null
         }
       }
     }
     ------------------------------------------------------------------------ */
  function createEmptyState() {
    return {
      version: 1,
      studyHours: {},
      chapters: {}
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createEmptyState();
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return createEmptyState();
      return {
        version: 1,
        studyHours:
          parsed.studyHours && typeof parsed.studyHours === "object"
            ? parsed.studyHours
            : {},
        chapters:
          parsed.chapters && typeof parsed.chapters === "object"
            ? parsed.chapters
            : {}
      };
    } catch (err) {
      console.error("Failed to load state:", err);
      return createEmptyState();
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      showToast("Could not save to browser storage. Try exporting a backup.");
    }
  }

  /* ------------------------------------------------------------------------
     UI State
     ------------------------------------------------------------------------ */
  let currentView = "dashboard"; // "dashboard" | "calendar"
  let activeMobilePanel = "target"; // "target" | "revision"
  let activeFilter = "all";
  let searchQuery = "";

  // Track open accordion groups
  const openSubjects = new Set(["biology"]);
  const openSections = new Set(["botany"]);

  // Calendar view state
  const now = new Date();
  let calYear = now.getFullYear();
  let calMonth = now.getMonth();
  let selectedCalDate = getTodayStr();

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  const els = {
    todayDateLabel: document.getElementById("todayDateLabel"),
    viewButtons: document.querySelectorAll(".nav-pill"),
    dashboardView: document.getElementById("dashboardView"),
    calendarView: document.getElementById("calendarView"),
    mobilePanelTabs: document.getElementById("mobilePanelTabs"),
    mobileTabBtns: document.querySelectorAll(".mobile-tab"),
    mobileRevisionBadge: document.getElementById("mobileRevisionBadge"),
    panelTarget: document.getElementById("panelTarget"),
    panelRevision: document.getElementById("panelRevision"),

    exportBtn: document.getElementById("exportBtn"),
    importBtn: document.getElementById("importBtn"),
    importFileInput: document.getElementById("importFileInput"),
    themeToggleBtn: document.getElementById("themeToggleBtn"),
    themeIcon: document.getElementById("themeIcon"),

    overallProgressText: document.getElementById("overallProgressText"),
    overallProgressBar: document.getElementById("overallProgressBar"),
    bioProgressText: document.getElementById("bioProgressText"),
    bioProgressBar: document.getElementById("bioProgressBar"),
    chemProgressText: document.getElementById("chemProgressText"),
    chemProgressBar: document.getElementById("chemProgressBar"),
    phyProgressText: document.getElementById("phyProgressText"),
    phyProgressBar: document.getElementById("phyProgressBar"),

    streakCount: document.getElementById("streakCount"),
    todayHoursSummary: document.getElementById("todayHoursSummary"),
    goalBadge: document.getElementById("goalBadge"),
    hoursQuickGrid: document.getElementById("hoursQuickGrid"),
    customHoursInput: document.getElementById("customHoursInput"),
    saveCustomHoursBtn: document.getElementById("saveCustomHoursBtn"),
    clearHoursBtn: document.getElementById("clearHoursBtn"),

    studiedTodayCount: document.getElementById("studiedTodayCount"),
    syllabusSearchInput: document.getElementById("syllabusSearchInput"),
    syllabusFilterRow: document.getElementById("syllabusFilterRow"),
    syllabusAccordion: document.getElementById("syllabusAccordion"),

    todayRevSummary: document.getElementById("todayRevSummary"),
    overdueCard: document.getElementById("overdueCard"),
    overdueCount: document.getElementById("overdueCount"),
    overdueList: document.getElementById("overdueList"),
    dueTodayCount: document.getElementById("dueTodayCount"),
    completedTodayHint: document.getElementById("completedTodayHint"),
    dueTodayList: document.getElementById("dueTodayList"),
    dueTodayEmpty: document.getElementById("dueTodayEmpty"),
    day1Count: document.getElementById("day1Count"),
    day1List: document.getElementById("day1List"),
    day1Empty: document.getElementById("day1Empty"),

    prevMonthBtn: document.getElementById("prevMonthBtn"),
    nextMonthBtn: document.getElementById("nextMonthBtn"),
    calTodayBtn: document.getElementById("calTodayBtn"),
    calMonthLabel: document.getElementById("calMonthLabel"),
    calGrid: document.getElementById("calGrid"),
    selectedDayTitle: document.getElementById("selectedDayTitle"),
    selectedDayHours: document.getElementById("selectedDayHours"),
    selectedDayBody: document.getElementById("selectedDayBody"),
    historyDaysCount: document.getElementById("historyDaysCount"),
    historyList: document.getElementById("historyList"),

    toast: document.getElementById("toast")
  };

  /* ------------------------------------------------------------------------
     Toast Notification
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(message) {
    els.toast.textContent = message;
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.hidden = true;
    }, 2800);
  }

  /* ------------------------------------------------------------------------
     Theme Handling (Dark by Default)
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    const t = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", t);
    els.themeIcon.textContent = t === "dark" ? "☀" : "☾";
    localStorage.setItem(THEME_KEY, t);
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    applyTheme(saved || "dark");
  }

  /* ------------------------------------------------------------------------
     Core 1:4:7 Logic & Streak Computation
     ------------------------------------------------------------------------ */
  function markChapterStudied(chapterId, dateStr) {
    const studyDate = dateStr || getTodayStr();
    state.chapters[chapterId] = {
      studiedDate: studyDate,
      day4Due: addDays(studyDate, 3), // Day 1 + 3 days = 4th Day
      day4Done: false,
      day4DoneDate: null,
      day7Due: addDays(studyDate, 6), // Day 1 + 6 days = 7th Day
      day7Done: false,
      day7DoneDate: null
    };
    saveState();
  }

  function unmarkChapterStudied(chapterId) {
    delete state.chapters[chapterId];
    saveState();
  }

  function toggleRevisionDone(chapterId, stage) {
    const rec = state.chapters[chapterId];
    if (!rec) return;
    const today = getTodayStr();
    if (stage === 4) {
      rec.day4Done = !rec.day4Done;
      rec.day4DoneDate = rec.day4Done ? today : null;
    } else if (stage === 7) {
      rec.day7Done = !rec.day7Done;
      rec.day7DoneDate = rec.day7Done ? today : null;
    }
    saveState();
  }

  /**
   * Collects all revision items (Day 4 & Day 7) across studied chapters.
   */
  function getAllRevisionEntries() {
    const entries = [];
    Object.entries(state.chapters).forEach(([chapterId, rec]) => {
      const ch = CHAPTER_MAP.get(chapterId);
      if (!ch || !rec || !rec.studiedDate) return;

      entries.push({
        chapterId,
        chapter: ch,
        stage: 4,
        tag: "4th Day Revision",
        studiedDate: rec.studiedDate,
        dueDate: rec.day4Due || addDays(rec.studiedDate, 3),
        done: Boolean(rec.day4Done),
        doneDate: rec.day4DoneDate || null
      });

      entries.push({
        chapterId,
        chapter: ch,
        stage: 7,
        tag: "7th Day Revision",
        studiedDate: rec.studiedDate,
        dueDate: rec.day7Due || addDays(rec.studiedDate, 6),
        done: Boolean(rec.day7Done),
        doneDate: rec.day7DoneDate || null
      });
    });
    return entries;
  }

  /**
   * Daily streak: consecutive days with >= 9 hours logged.
   * If today isn't logged at 9h+ yet, checks starting from yesterday so
   * an active streak isn't zeroed out mid-day.
   */
  function calculateStreak() {
    const today = getTodayStr();
    const todayHrs = Number(state.studyHours[today] || 0);
    let cursor = todayHrs >= 9 ? today : addDays(today, -1);
    let streak = 0;

    while (Number(state.studyHours[cursor] || 0) >= 9) {
      streak += 1;
      cursor = addDays(cursor, -1);
    }
    return streak;
  }

  function getHoursTier(hours) {
    if (!hours || hours <= 0) return "none";
    if (hours >= 12) return "high";
    if (hours >= 9) return "mid";
    return "low";
  }

  /* ------------------------------------------------------------------------
     Render Functions
     ------------------------------------------------------------------------ */
  function renderHeaderDate() {
    const today = getTodayStr();
    els.todayDateLabel.textContent = formatReadableDate(today, true);
  }

  function renderProgressBars() {
    const counts = {
      biology: { total: 0, studied: 0 },
      chemistry: { total: 0, studied: 0 },
      physics: { total: 0, studied: 0 }
    };

    CHAPTER_MAP.forEach((ch, id) => {
      if (counts[ch.subjectId]) {
        counts[ch.subjectId].total += 1;
        if (state.chapters[id]) counts[ch.subjectId].studied += 1;
      }
    });

    const totalAll =
      counts.biology.total + counts.chemistry.total + counts.physics.total;
    const studiedAll =
      counts.biology.studied +
      counts.chemistry.studied +
      counts.physics.studied;

    const pct = (s, t) => (t > 0 ? Math.round((s / t) * 100) : 0);

    const overallPct = pct(studiedAll, totalAll);
    const bioPct = pct(counts.biology.studied, counts.biology.total);
    const chemPct = pct(counts.chemistry.studied, counts.chemistry.total);
    const phyPct = pct(counts.physics.studied, counts.physics.total);

    els.overallProgressText.textContent = `${studiedAll} / ${totalAll} (${overallPct}%)`;
    els.overallProgressBar.style.width = `${overallPct}%`;

    els.bioProgressText.textContent = `${counts.biology.studied}/${counts.biology.total} (${bioPct}%)`;
    els.bioProgressBar.style.width = `${bioPct}%`;

    els.chemProgressText.textContent = `${counts.chemistry.studied}/${counts.chemistry.total} (${chemPct}%)`;
    els.chemProgressBar.style.width = `${chemPct}%`;

    els.phyProgressText.textContent = `${counts.physics.studied}/${counts.physics.total} (${phyPct}%)`;
    els.phyProgressBar.style.width = `${phyPct}%`;
  }

  function renderStudyHours() {
    const today = getTodayStr();
    const hrs = Number(state.studyHours[today] || 0);
    const streak = calculateStreak();

    els.streakCount.textContent = String(streak);

    if (hrs > 0) {
      els.todayHoursSummary.textContent = `Logged today: ${hrs} ${hrs === 1 ? "hour" : "hours"}`;
      els.customHoursInput.value = String(hrs);
    } else {
      els.todayHoursSummary.textContent = "Not logged yet today · Target: 9+ hrs";
      els.customHoursInput.value = "";
    }

    // Highlight 9h+ goal badge
    if (hrs >= 12) {
      els.goalBadge.hidden = false;
      els.goalBadge.textContent = "★ 12h+ Peak Day";
      els.goalBadge.classList.add("peak");
    } else if (hrs >= 9) {
      els.goalBadge.hidden = false;
      els.goalBadge.textContent = "✓ 9h+ Goal Hit";
      els.goalBadge.classList.remove("peak");
    } else {
      els.goalBadge.hidden = true;
    }

    // Update quick-select chips
    const chips = els.hoursQuickGrid.querySelectorAll(".hour-chip");
    chips.forEach((chip) => {
      const val = Number(chip.dataset.hours);
      const isSelected =
        (val === 13 && hrs > 12) || (val !== 13 && hrs === val);
      chip.classList.toggle("selected", isSelected);
      chip.classList.toggle("high-tier", isSelected && hrs >= 12);
    });
  }

  function renderSyllabusAccordion() {
    const today = getTodayStr();
    const q = searchQuery.trim().toLowerCase();

    // Count chapters studied today
    let todayCount = 0;
    Object.values(state.chapters).forEach((rec) => {
      if (rec.studiedDate === today) todayCount += 1;
    });
    els.studiedTodayCount.textContent = `${todayCount} studied today`;

    const fragment = document.createDocumentFragment();
    let totalMatches = 0;

    SYLLABUS.forEach((subject) => {
      if (
        (activeFilter === "biology" ||
          activeFilter === "chemistry" ||
          activeFilter === "physics") &&
        subject.id !== activeFilter
      ) {
        return;
      }

      let subjectMatchedCount = 0;
      let subjectStudiedCount = 0;
      let subjectTotalCount = 0;

      const sectionEls = [];

      subject.sections.forEach((section) => {
        const filteredChapters = section.chapters.filter((ch) => {
          subjectTotalCount += 1;
          const rec = state.chapters[ch.id];
          if (rec) subjectStudiedCount += 1;

          if (activeFilter === "unstudied" && rec) return false;
          if (activeFilter === "today" && (!rec || rec.studiedDate !== today))
            return false;

          if (!q) return true;
          const hay = (
            ch.title +
            " " +
            ch.topics +
            " " +
            ch.unit +
            " class " +
            ch.classLevel +
            " " +
            section.name +
            " " +
            subject.name
          ).toLowerCase();
          return hay.includes(q);
        });

        if (filteredChapters.length === 0) return;
        subjectMatchedCount += filteredChapters.length;
        totalMatches += filteredChapters.length;

        const subGroup = document.createElement("div");
        const isSubOpen = Boolean(q) || activeFilter !== "all" || openSections.has(section.id);
        subGroup.className = "subsection-group" + (isSubOpen ? " open" : "");

        const subBtn = document.createElement("button");
        subBtn.type = "button";
        subBtn.className = "subsection-toggle";
        subBtn.innerHTML = `
          <span>${escapeHtml(section.name)} (${filteredChapters.length})</span>
          <span class="chevron" aria-hidden="true">›</span>
        `;
        subBtn.addEventListener("click", () => {
          if (openSections.has(section.id)) {
            openSections.delete(section.id);
          } else {
            openSections.add(section.id);
          }
          subGroup.classList.toggle("open");
        });

        const ul = document.createElement("ul");
        ul.className = "chapter-list";

        filteredChapters.forEach((ch) => {
          const rec = state.chapters[ch.id];
          const li = document.createElement("li");
          li.className = "chapter-item" + (rec ? " studied" : "");

          const checkbox = document.createElement("input");
          checkbox.type = "checkbox";
          checkbox.className = "chapter-check";
          checkbox.checked = Boolean(rec);
          checkbox.id = "chk-" + ch.id;
          checkbox.addEventListener("change", () => {
            if (checkbox.checked) {
              markChapterStudied(ch.id, today);
              showToast(`Logged "${ch.title}" for Day 1. Revisions set for +3d & +6d.`);
            } else {
              unmarkChapterStudied(ch.id);
              showToast(`Removed "${ch.title}" from studied list.`);
            }
            renderAll();
          });

          const main = document.createElement("div");
          main.className = "chapter-main";
          main.addEventListener("click", () => {
            checkbox.click();
          });

          let statusHtml = "";
          if (rec) {
            const studiedLabel =
              rec.studiedDate === today
                ? "Studied Today"
                : `Day 1: ${formatReadableDate(rec.studiedDate)}`;
            const d4Class = rec.day4Done ? "done" : "";
            const d7Class = rec.day7Done ? "done" : "";
            statusHtml = `
              <div class="chapter-status-row">
                <span class="mini-pill ${rec.studiedDate === today ? "today" : ""}">${studiedLabel}</span>
                <span class="mini-pill ${d4Class}">${rec.day4Done ? "✓ " : ""}4th: ${formatReadableDate(rec.day4Due)}</span>
                <span class="mini-pill ${d7Class}">${rec.day7Done ? "✓ " : ""}7th: ${formatReadableDate(rec.day7Due)}</span>
              </div>
            `;
          }

          main.innerHTML = `
            <div class="chapter-top-line">
              <span class="chapter-name">${escapeHtml(ch.title)}</span>
              <span class="class-tag">Class ${escapeHtml(ch.classLevel)}</span>
              <span class="class-tag">${escapeHtml(ch.unit)}</span>
            </div>
            <p class="chapter-topics">${escapeHtml(ch.topics)}</p>
            ${statusHtml}
          `;

          // Allow re-starting 1:4:7 cycle today if already studied on an earlier date
          if (rec && rec.studiedDate !== today) {
            const restudyBtn = document.createElement("button");
            restudyBtn.type = "button";
            restudyBtn.className = "restudy-btn";
            restudyBtn.textContent = "Re-log Today";
            restudyBtn.title = "Reset Day 1 to today and reschedule 4th & 7th day revisions";
            restudyBtn.addEventListener("click", (e) => {
              e.stopPropagation();
              markChapterStudied(ch.id, today);
              showToast(`Re-logged "${ch.title}" as Day 1 today.`);
              renderAll();
            });
            const statusRow = main.querySelector(".chapter-status-row");
            if (statusRow) statusRow.appendChild(restudyBtn);
          }

          li.appendChild(checkbox);
          li.appendChild(main);
          ul.appendChild(li);
        });

        subGroup.appendChild(subBtn);
        subGroup.appendChild(ul);
        sectionEls.push(subGroup);
      });

      if (subjectMatchedCount === 0) return;

      const subjGroup = document.createElement("div");
      const isSubjOpen = Boolean(q) || activeFilter !== "all" || openSubjects.has(subject.id);
      subjGroup.className = "subject-group" + (isSubjOpen ? " open" : "");

      const subjBtn = document.createElement("button");
      subjBtn.type = "button";
      subjBtn.className = "subject-toggle";
      subjBtn.innerHTML = `
        <span class="subject-toggle-left">
          <span class="dot dot-${subject.accent}"></span>
          <span>${escapeHtml(subject.name)}</span>
        </span>
        <span class="subject-meta">
          <span>${subjectStudiedCount}/${subjectTotalCount}</span>
          <span class="chevron" aria-hidden="true">›</span>
        </span>
      `;
      subjBtn.addEventListener("click", () => {
        if (openSubjects.has(subject.id)) {
          openSubjects.delete(subject.id);
        } else {
          openSubjects.add(subject.id);
        }
        subjGroup.classList.toggle("open");
      });

      const subjBody = document.createElement("div");
      subjBody.className = "subject-body";
      sectionEls.forEach((el) => subjBody.appendChild(el));

      subjGroup.appendChild(subjBtn);
      subjGroup.appendChild(subjBody);
      fragment.appendChild(subjGroup);
    });

    els.syllabusAccordion.innerHTML = "";
    if (totalMatches === 0) {
      els.syllabusAccordion.innerHTML = `
        <div class="empty-state compact">
          <p class="empty-title">No matching chapters found</p>
          <p class="empty-sub">Try clearing your search or switching the filter.</p>
        </div>
      `;
    } else {
      els.syllabusAccordion.appendChild(fragment);
    }
  }

  function createRevisionItemEl(entry, isOverdue) {
    const today = getTodayStr();
    const li = document.createElement("li");
    li.className = "revision-item" + (entry.done ? " completed" : "");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "rev-checkbox";
    checkbox.checked = entry.done;
    checkbox.setAttribute(
      "aria-label",
      `Mark ${entry.chapter.title} ${entry.tag} as completed`
    );
    checkbox.addEventListener("change", () => {
      toggleRevisionDone(entry.chapterId, entry.stage);
      showToast(
        checkbox.checked
          ? `Completed ${entry.tag}: ${entry.chapter.title}`
          : `Reopened ${entry.tag}: ${entry.chapter.title}`
      );
      renderAll();
    });

    const badgeClass = entry.stage === 4 ? "badge-day4" : "badge-day7";
    let overdueNote = "";
    if (isOverdue && !entry.done) {
      const daysLate = diffDays(entry.dueDate, today);
      overdueNote = `<span class="rev-overdue-note">${daysLate} ${daysLate === 1 ? "day" : "days"} overdue · Due ${formatReadableDate(entry.dueDate)}</span>`;
    }

    const content = document.createElement("div");
    content.className = "rev-content";
    content.innerHTML = `
      <div class="rev-top">
        <span class="status-badge ${badgeClass}">${escapeHtml(entry.tag)}</span>
        <span class="rev-title">${escapeHtml(entry.chapter.title)}</span>
      </div>
      <div class="rev-meta">
        <span>${escapeHtml(entry.chapter.subjectName)} · ${escapeHtml(entry.chapter.sectionName)}</span>
        <span>Day 1: ${formatReadableDate(entry.studiedDate)}</span>
        ${overdueNote}
      </div>
    `;

    li.appendChild(checkbox);
    li.appendChild(content);
    return li;
  }

  function renderRevisionsPanel() {
    const today = getTodayStr();
    const allEntries = getAllRevisionEntries();

    // Pending / Overdue: due before today AND not done
    const overdue = allEntries
      .filter((e) => e.dueDate < today && !e.done)
      .sort((a, b) => a.dueDate.localeCompare(b.dueDate));

    // Due today (includes those checked off today so user can see/undo them)
    const dueToday = allEntries
      .filter((e) => e.dueDate === today)
      .sort((a, b) => Number(a.done) - Number(b.done) || a.stage - b.stage);

    const remainingDueToday = dueToday.filter((e) => !e.done).length;
    const completedToday = dueToday.filter((e) => e.done).length;
    const totalPending = overdue.length + remainingDueToday;

    els.todayRevSummary.textContent =
      totalPending === 0 ? "All caught up ✓" : `${totalPending} pending`;
    els.mobileRevisionBadge.textContent = String(totalPending);

    // Overdue section
    els.overdueList.innerHTML = "";
    if (overdue.length > 0) {
      els.overdueCard.hidden = false;
      els.overdueCount.textContent = String(overdue.length);
      overdue.forEach((e) =>
        els.overdueList.appendChild(createRevisionItemEl(e, true))
      );
    } else {
      els.overdueCard.hidden = true;
    }

    // Due Today section
    els.dueTodayList.innerHTML = "";
    els.dueTodayCount.textContent = String(dueToday.length);
    els.completedTodayHint.textContent =
      dueToday.length > 0 ? `${completedToday}/${dueToday.length} done` : "";

    if (dueToday.length > 0) {
      els.dueTodayEmpty.hidden = true;
      dueToday.forEach((e) =>
        els.dueTodayList.appendChild(createRevisionItemEl(e, false))
      );
    } else {
      els.dueTodayEmpty.hidden = false;
    }

    // Studied Today (Day 1) section
    const day1Entries = Object.entries(state.chapters)
      .filter(([, rec]) => rec.studiedDate === today)
      .map(([id, rec]) => ({ ch: CHAPTER_MAP.get(id), rec }))
      .filter((item) => Boolean(item.ch));

    els.day1Count.textContent = String(day1Entries.length);
    els.day1List.innerHTML = "";

    if (day1Entries.length > 0) {
      els.day1Empty.hidden = true;
      day1Entries.forEach(({ ch, rec }) => {
        const li = document.createElement("li");
        li.className = "day1-item";
        li.innerHTML = `
          <div>
            <div class="day1-name">${escapeHtml(ch.title)}</div>
            <div class="day1-sub">${escapeHtml(ch.subjectName)} · ${escapeHtml(ch.sectionName)}</div>
          </div>
          <div class="day1-dates">
            4th: ${formatReadableDate(rec.day4Due)}<br />
            7th: ${formatReadableDate(rec.day7Due)}
          </div>
        `;
        els.day1List.appendChild(li);
      });
    } else {
      els.day1Empty.hidden = false;
    }
  }

  /* ------------------------------------------------------------------------
     Calendar & History Log Rendering
     ------------------------------------------------------------------------ */
  function renderCalendar() {
    const today = getTodayStr();
    const firstOfMonth = new Date(calYear, calMonth, 1);
    const startWeekday = firstOfMonth.getDay();
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();

    els.calMonthLabel.textContent = firstOfMonth.toLocaleDateString(undefined, {
      month: "long",
      year: "numeric"
    });

    // Map revisions by dueDate for fast lookup
    const revisionsByDate = new Map();
    getAllRevisionEntries().forEach((e) => {
      if (!revisionsByDate.has(e.dueDate)) revisionsByDate.set(e.dueDate, []);
      revisionsByDate.get(e.dueDate).push(e);
    });

    const frag = document.createDocumentFragment();

    // Leading empty cells
    for (let i = 0; i < startWeekday; i += 1) {
      const emptyCell = document.createElement("div");
      emptyCell.className = "cal-cell empty";
      frag.appendChild(emptyCell);
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
      const dateStr = `${calYear}-${pad2(calMonth + 1)}-${pad2(day)}`;
      const hrs = Number(state.studyHours[dateStr] || 0);
      const tier = getHoursTier(hrs);
      const revList = revisionsByDate.get(dateStr) || [];
      const pendingRevCount = revList.filter((r) => !r.done).length;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cal-cell";
      if (tier !== "none") btn.classList.add("tier-" + tier);
      if (dateStr === today) btn.classList.add("today");
      if (dateStr === selectedCalDate) btn.classList.add("selected");

      btn.innerHTML = `
        <span class="cal-day-num">${day}</span>
        <div class="cal-cell-bottom">
          <span class="cal-hrs-tag">${hrs > 0 ? hrs + "h" : ""}</span>
          ${revList.length > 0 ? `<span class="cal-rev-pip" title="${revList.length} revision(s) scheduled">${pendingRevCount > 0 ? pendingRevCount : "✓"}</span>` : ""}
        </div>
      `;

      btn.addEventListener("click", () => {
        selectedCalDate = dateStr;
        renderCalendar();
      });

      frag.appendChild(btn);
    }

    els.calGrid.innerHTML = "";
    els.calGrid.appendChild(frag);

    renderSelectedDayDetail(selectedCalDate, revisionsByDate);
    renderHistoryLog();
  }

  function renderSelectedDayDetail(dateStr, revisionsByDate) {
    const hrs = Number(state.studyHours[dateStr] || 0);
    els.selectedDayTitle.textContent = formatReadableDate(dateStr, true);
    els.selectedDayHours.textContent = hrs > 0 ? `${hrs} hrs` : "No hours";

    const studiedOnDate = Object.entries(state.chapters)
      .filter(([, rec]) => rec.studiedDate === dateStr)
      .map(([id]) => CHAPTER_MAP.get(id))
      .filter(Boolean);

    const scheduledRevs = revisionsByDate.get(dateStr) || [];

    let html = "";

    html += `<div><h4 class="detail-block-title">Scheduled Revisions (${scheduledRevs.length})</h4>`;
    if (scheduledRevs.length > 0) {
      html += `<ul class="detail-list">`;
      scheduledRevs.forEach((r) => {
        const badgeClass = r.stage === 4 ? "badge-day4" : "badge-day7";
        html += `
          <li>
            <span>${r.done ? "✓ " : ""}${escapeHtml(r.chapter.title)}</span>
            <span class="status-badge ${badgeClass}">${r.stage === 4 ? "4th Day" : "7th Day"}</span>
          </li>
        `;
      });
      html += `</ul>`;
    } else {
      html += `<p class="empty-sub">No revisions scheduled for this date.</p>`;
    }
    html += `</div>`;

    html += `<div><h4 class="detail-block-title">Chapters Studied — Day 1 (${studiedOnDate.length})</h4>`;
    if (studiedOnDate.length > 0) {
      html += `<ul class="detail-list">`;
      studiedOnDate.forEach((ch) => {
        html += `
          <li>
            <span>${escapeHtml(ch.title)}</span>
            <span class="class-tag">${escapeHtml(ch.subjectName)}</span>
          </li>
        `;
      });
      html += `</ul>`;
    } else {
      html += `<p class="empty-sub">No new chapters logged on this date.</p>`;
    }
    html += `</div>`;

    els.selectedDayBody.innerHTML = html;
  }

  function renderHistoryLog() {
    const entries = Object.entries(state.studyHours)
      .filter(([, hrs]) => Number(hrs) > 0)
      .sort((a, b) => b[0].localeCompare(a[0]))
      .slice(0, 14);

    els.historyDaysCount.textContent = `${Object.keys(state.studyHours).filter((k) => Number(state.studyHours[k]) > 0).length} days logged`;
    els.historyList.innerHTML = "";

    if (entries.length === 0) {
      els.historyList.innerHTML = `<li class="empty-sub">Log your daily study hours on the Dashboard to build your history.</li>`;
      return;
    }

    entries.forEach(([dateStr, hrs]) => {
      const tier = getHoursTier(Number(hrs));
      const li = document.createElement("li");
      li.className = "history-row";
      li.innerHTML = `
        <span>${formatReadableDate(dateStr, true)}</span>
        <span class="history-hrs tier-${tier}">${hrs} hrs</span>
      `;
      li.addEventListener("click", () => {
        const dt = parseDateStr(dateStr);
        calYear = dt.getFullYear();
        calMonth = dt.getMonth();
        selectedCalDate = dateStr;
        renderCalendar();
      });
      els.historyList.appendChild(li);
    });
  }

  /* ------------------------------------------------------------------------
     JSON Export & Import
     ------------------------------------------------------------------------ */
  function exportBackup() {
    const payload = {
      app: "NEET Study & 1-4-7 Revision Tracker",
      exportedAt: new Date().toISOString(),
      data: state
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json"
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `neet-147-backup-${getTodayStr()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Backup exported as JSON.");
  }

  function importBackup(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const incoming = parsed && parsed.data ? parsed.data : parsed;
        if (
          !incoming ||
          typeof incoming !== "object" ||
          typeof incoming.studyHours !== "object" ||
          typeof incoming.chapters !== "object"
        ) {
          throw new Error("Invalid backup structure");
        }
        state = {
          version: 1,
          studyHours: incoming.studyHours || {},
          chapters: incoming.chapters || {}
        };
        saveState();
        renderAll();
        showToast("Backup imported successfully!");
      } catch (err) {
        showToast("Invalid JSON backup file. No changes were made.");
      }
    };
    reader.readAsText(file);
  }

  /* ------------------------------------------------------------------------
     Utility
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderAll() {
    renderHeaderDate();
    renderProgressBars();
    renderStudyHours();
    renderSyllabusAccordion();
    renderRevisionsPanel();
    if (currentView === "calendar") {
      renderCalendar();
    }
  }

  /* ------------------------------------------------------------------------
     Event Wiring
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // View switcher (Dashboard vs Calendar)
    els.viewButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        currentView = btn.dataset.view;
        els.viewButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        const isDash = currentView === "dashboard";
        els.dashboardView.hidden = !isDash;
        els.calendarView.hidden = isDash;
        els.mobilePanelTabs.hidden = !isDash;
        if (!isDash) renderCalendar();
      });
    });

    // Mobile tabs (Target vs Revision)
    els.mobileTabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeMobilePanel = btn.dataset.panel;
        els.mobileTabBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", String(active));
        });
        els.panelTarget.classList.toggle("active-mobile", activeMobilePanel === "target");
        els.panelRevision.classList.toggle("active-mobile", activeMobilePanel === "revision");
      });
    });

    // Theme toggle
    els.themeToggleBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      applyTheme(current === "dark" ? "light" : "dark");
    });

    // Export / Import
    els.exportBtn.addEventListener("click", exportBackup);
    els.importBtn.addEventListener("click", () => els.importFileInput.click());
    els.importFileInput.addEventListener("change", (e) => {
      importBackup(e.target.files[0]);
      e.target.value = "";
    });

    // Quick study hours buttons
    els.hoursQuickGrid.addEventListener("click", (e) => {
      const btn = e.target.closest(".hour-chip");
      if (!btn) return;
      const hrs = Number(btn.dataset.hours);
      const today = getTodayStr();
      state.studyHours[today] = hrs;
      saveState();
      renderStudyHours();
      showToast(
        hrs >= 9
          ? `Logged ${hrs === 13 ? "12+" : hrs} hours today — Daily goal hit!`
          : `Logged ${hrs} hours today.`
      );
    });

    // Custom study hours save
    els.saveCustomHoursBtn.addEventListener("click", () => {
      const val = parseFloat(els.customHoursInput.value);
      if (Number.isNaN(val) || val < 0 || val > 24) {
        showToast("Enter a valid number of hours between 0 and 24.");
        return;
      }
      const today = getTodayStr();
      if (val === 0) {
        delete state.studyHours[today];
      } else {
        state.studyHours[today] = Math.round(val * 10) / 10;
      }
      saveState();
      renderStudyHours();
      showToast(val > 0 ? `Saved ${state.studyHours[today]} hours for today.` : "Cleared today's hours.");
    });

    els.customHoursInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") els.saveCustomHoursBtn.click();
    });

    els.clearHoursBtn.addEventListener("click", () => {
      delete state.studyHours[getTodayStr()];
      saveState();
      renderStudyHours();
      showToast("Reset today's study hours.");
    });

    // Syllabus search & filters
    els.syllabusSearchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderSyllabusAccordion();
    });

    els.syllabusFilterRow.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-pill");
      if (!btn) return;
      activeFilter = btn.dataset.filter;
      els.syllabusFilterRow
        .querySelectorAll(".filter-pill")
        .forEach((b) => b.classList.toggle("active", b === btn));
      renderSyllabusAccordion();
    });

    // Calendar navigation
    els.prevMonthBtn.addEventListener("click", () => {
      calMonth -= 1;
      if (calMonth < 0) {
        calMonth = 11;
        calYear -= 1;
      }
      renderCalendar();
    });

    els.nextMonthBtn.addEventListener("click", () => {
      calMonth += 1;
      if (calMonth > 11) {
        calMonth = 0;
        calYear += 1;
      }
      renderCalendar();
    });

    els.calTodayBtn.addEventListener("click", () => {
      const t = new Date();
      calYear = t.getFullYear();
      calMonth = t.getMonth();
      selectedCalDate = getTodayStr();
      renderCalendar();
    });
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */
  initTheme();
  bindEvents();
  renderAll();
})();
