const stems = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"];
const branches = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];

const colorMap = {
  己: [
    { name: "白", value: "#ffffff" },
    { name: "棕", value: "#6d4228" },
    { name: "金", value: "#e0aa3a" }
  ],
  戊: [
    { name: "银", value: "#c2c7d0" },
    { name: "黄", value: "#fad13a" },
    { name: "金", value: "#e0aa3a" }
  ],
  丁: [
    { name: "黄", value: "#fad13a" },
    { name: "粉", value: "#ff8aa6" },
    { name: "棕", value: "#6d4228" }
  ],
  丙: [
    { name: "咖", value: "#51311f" },
    { name: "红", value: "#d11f2b" },
    { name: "棕", value: "#6d4228" }
  ],
  甲: [
    { name: "粉", value: "#ff8aa6" },
    { name: "绿", value: "#2e8c42" },
    { name: "紫", value: "#743dad" }
  ],
  乙: [
    { name: "红", value: "#d11f2b" },
    { name: "青", value: "#007a94" },
    { name: "紫", value: "#743dad" }
  ],
  癸: [
    { name: "绿", value: "#2e8c42" },
    { name: "灰", value: "#7b808a" },
    { name: "翠", value: "#009e73" }
  ],
  壬: [
    { name: "青", value: "#007a94" },
    { name: "黑", value: "#0d0f14" },
    { name: "翠", value: "#009e73" }
  ],
  辛: [
    { name: "黑", value: "#0d0f14" },
    { name: "银", value: "#c2c7d0" },
    { name: "蓝", value: "#2457bd" }
  ],
  庚: [
    { name: "灰", value: "#7b808a" },
    { name: "白", value: "#ffffff" },
    { name: "蓝", value: "#2457bd" }
  ]
};

const elements = {
  relativeLabel: document.querySelector("#relativeLabel"),
  dateLine: document.querySelector("#dateLine"),
  stemLabel: document.querySelector("#stemLabel"),
  ganzhiLabel: document.querySelector("#ganzhiLabel"),
  colorList: document.querySelector("#colorList"),
  calendarButton: document.querySelector("#calendarButton"),
  prevDay: document.querySelector("#prevDay"),
  todayButton: document.querySelector("#todayButton"),
  nextDay: document.querySelector("#nextDay"),
  swipeArea: document.querySelector("#swipeArea"),
  calendarOverlay: document.querySelector("#calendarOverlay"),
  calendarTitle: document.querySelector("#calendarTitle"),
  calendarGrid: document.querySelector("#calendarGrid"),
  prevMonth: document.querySelector("#prevMonth"),
  nextMonth: document.querySelector("#nextMonth"),
  calendarToday: document.querySelector("#calendarToday"),
  calendarClose: document.querySelector("#calendarClose")
};

let selectedDate = startOfLocalDay(new Date());
let visibleMonth = startOfLocalMonth(selectedDate);
let touchStartX = 0;
let touchStartY = 0;

function startOfLocalDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function startOfLocalMonth(date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function addDays(date, offset) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + offset);
}

function addMonths(date, offset) {
  return new Date(date.getFullYear(), date.getMonth() + offset, 1);
}

function daysBetween(start, end) {
  const utcStart = Date.UTC(start.getFullYear(), start.getMonth(), start.getDate());
  const utcEnd = Date.UTC(end.getFullYear(), end.getMonth(), end.getDate());
  return Math.round((utcEnd - utcStart) / 86400000);
}

function julianDayNumber(date) {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;
  return day + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
}

function positiveMod(value, modulus) {
  return ((value % modulus) + modulus) % modulus;
}

function readingFor(date) {
  const cycleIndex = positiveMod(julianDayNumber(date) + 49, 60);
  const stem = stems[cycleIndex % 10];
  const branch = branches[cycleIndex % 12];
  return {
    stem,
    branch,
    ganzhi: `${stem}${branch}`,
    colors: colorMap[stem]
  };
}

function formatDate(date) {
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long"
  }).format(date);
}

function relativeLabel(date) {
  const today = startOfLocalDay(new Date());
  const distance = daysBetween(today, date);
  if (distance === 0) return "今天";
  if (distance === -1) return "昨天";
  if (distance === 1) return "明天";
  return distance > 0 ? `${distance}天后` : `${Math.abs(distance)}天前`;
}

function dateInputValue(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function readableTextColor(colorName) {
  return ["白", "黄", "金", "银"].includes(colorName) ? "#201a15" : "#ffffff";
}

function render() {
  const reading = readingFor(selectedDate);
  elements.relativeLabel.textContent = relativeLabel(selectedDate);
  elements.dateLine.textContent = formatDate(selectedDate);
  elements.stemLabel.textContent = reading.stem;
  elements.ganzhiLabel.textContent = reading.ganzhi;

  elements.colorList.replaceChildren(
    ...reading.colors.map((color) => {
      const row = document.createElement("article");
      row.className = "color-row";
      row.innerHTML = `
        <span class="swatch" style="background:${color.value}" aria-hidden="true"></span>
        <strong class="color-name">${color.name}</strong>
        <span class="color-tip">适合穿搭</span>
      `;
      row.style.setProperty("--tag-ink", readableTextColor(color.name));
      return row;
    })
  );
}

function moveDay(offset) {
  selectedDate = addDays(selectedDate, offset);
  visibleMonth = startOfLocalMonth(selectedDate);
  render();
}

function isSameDay(firstDate, secondDate) {
  return dateInputValue(firstDate) === dateInputValue(secondDate);
}

function renderCalendar() {
  const title = new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "long"
  }).format(visibleMonth);
  const today = startOfLocalDay(new Date());
  const firstGridDate = addDays(visibleMonth, -visibleMonth.getDay());
  const days = Array.from({ length: 42 }, (_, index) => addDays(firstGridDate, index));

  elements.calendarTitle.textContent = title;
  elements.calendarGrid.replaceChildren(
    ...days.map((day) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "calendar-day";
      button.textContent = String(day.getDate());
      button.setAttribute("aria-label", formatDate(day));

      if (day.getMonth() !== visibleMonth.getMonth()) {
        button.classList.add("is-outside");
      }
      if (isSameDay(day, today)) {
        button.classList.add("is-today");
      }
      if (isSameDay(day, selectedDate)) {
        button.classList.add("is-selected");
        button.setAttribute("aria-current", "date");
      }

      button.addEventListener("click", () => {
        selectedDate = startOfLocalDay(day);
        visibleMonth = startOfLocalMonth(selectedDate);
        closeCalendar();
        render();
      });

      return button;
    })
  );
}

function openCalendar() {
  visibleMonth = startOfLocalMonth(selectedDate);
  renderCalendar();
  elements.calendarOverlay.hidden = false;
  document.body.classList.add("calendar-open");
}

function closeCalendar() {
  elements.calendarOverlay.hidden = true;
  document.body.classList.remove("calendar-open");
}

elements.prevDay.addEventListener("click", () => moveDay(-1));
elements.nextDay.addEventListener("click", () => moveDay(1));
elements.todayButton.addEventListener("click", () => {
  selectedDate = startOfLocalDay(new Date());
  visibleMonth = startOfLocalMonth(selectedDate);
  render();
});

elements.calendarButton.addEventListener("click", openCalendar);
elements.calendarClose.addEventListener("click", closeCalendar);
elements.calendarToday.addEventListener("click", () => {
  selectedDate = startOfLocalDay(new Date());
  visibleMonth = startOfLocalMonth(selectedDate);
  closeCalendar();
  render();
});
elements.prevMonth.addEventListener("click", () => {
  visibleMonth = addMonths(visibleMonth, -1);
  renderCalendar();
});
elements.nextMonth.addEventListener("click", () => {
  visibleMonth = addMonths(visibleMonth, 1);
  renderCalendar();
});
elements.calendarOverlay.addEventListener("click", (event) => {
  if (event.target === elements.calendarOverlay) {
    closeCalendar();
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !elements.calendarOverlay.hidden) {
    closeCalendar();
  }
});

elements.swipeArea.addEventListener("touchstart", (event) => {
  const touch = event.changedTouches[0];
  touchStartX = touch.clientX;
  touchStartY = touch.clientY;
}, { passive: true });

elements.swipeArea.addEventListener("touchend", (event) => {
  const touch = event.changedTouches[0];
  const deltaX = touch.clientX - touchStartX;
  const deltaY = touch.clientY - touchStartY;
  if (Math.abs(deltaX) > 44 && Math.abs(deltaX) > Math.abs(deltaY) * 1.4) {
    moveDay(deltaX < 0 ? 1 : -1);
  }
}, { passive: true });

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js?v=2");
  });
}

render();
