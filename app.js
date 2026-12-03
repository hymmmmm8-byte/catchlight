const appShell = document.querySelector("#appShell");
const phoneViewport = document.querySelector("#phoneViewport");
const albumButton = document.querySelector("#albumButton");
const albumStage = document.querySelector("#albumStage");
const coverImage = document.querySelector("#coverImage");
const coverCaption = document.querySelector("#coverCaption");
const coverIndex = document.querySelector("#coverIndex");
const photoCount = document.querySelector("#photoCount");
const albumSubtitle = document.querySelector("#albumSubtitle");

const librarySheet = document.querySelector("#librarySheet");
const settingsSheet = document.querySelector("#settingsSheet");
const categorySheet = document.querySelector("#categorySheet");
const libraryButton = document.querySelector("#libraryButton");
const settingsButton = document.querySelector("#settingsButton");
const addPhotosButton = document.querySelector("#addPhotosButton");
const photoInput = document.querySelector("#photoInput");
const resetPhotosButton = document.querySelector("#resetPhotosButton");
const libraryCount = document.querySelector("#libraryCount");
const libraryGrid = document.querySelector("#libraryGrid");
const categoryForm = document.querySelector("#categoryForm");
const categoryNameInput = document.querySelector("#categoryNameInput");
const categorySheetTitle = document.querySelector("#categorySheetTitle");
const categorySheetDescription = document.querySelector("#categorySheetDescription");
const timelineEntrySheet = document.querySelector("#timelineEntrySheet");
const timelineEntryForm = document.querySelector("#timelineEntryForm");
const timelineEntryDate = document.querySelector("#timelineEntryDate");
const timelineMoodPicker = document.querySelector("#timelineMoodPicker");
const timelineEntryText = document.querySelector("#timelineEntryText");
const timelineEntryCount = document.querySelector("#timelineEntryCount");
const deleteTimelineEntryButton = document.querySelector(
  "#deleteTimelineEntryButton",
);

const viewer = document.querySelector("#viewer");
const closeViewerButton = document.querySelector("#closeViewerButton");
const viewerShuffleButton = document.querySelector("#viewerShuffleButton");
const viewerAllButton = document.querySelector("#viewerAllButton");
const viewerTitle = document.querySelector("#viewerTitle");
const viewerMeta = document.querySelector("#viewerMeta");
const photoStack = document.querySelector("#photoStack");
const stackEmpty = document.querySelector("#stackEmpty");
const stackEmptyTitle = document.querySelector("#stackEmptyTitle");
const stackEmptyText = document.querySelector("#stackEmptyText");
const viewerCategoryStrip = document.querySelector("#viewerCategoryStrip");
const viewerSubcategoryBar = document.querySelector("#viewerSubcategoryBar");
const addCategoryButton = document.querySelector("#addCategoryButton");
const categoryContextMenu = document.querySelector("#categoryContextMenu");
const addSubcategoryButton = document.querySelector("#addSubcategoryButton");
const burstLayer = document.querySelector("#burstLayer");
const albumOpening = document.querySelector("#albumOpening");
const openingCoverImage = document.querySelector("#openingCoverImage");
const openingPageGrid = document.querySelector("#openingPageGrid");
const photoLightbox = document.querySelector("#photoLightbox");
const closeLightboxButton = document.querySelector("#closeLightboxButton");
const previousPhotoButton = document.querySelector("#previousPhotoButton");
const nextPhotoButton = document.querySelector("#nextPhotoButton");
const photoLightboxTitle = document.querySelector("#photoLightboxTitle");
const lightboxImage = document.querySelector("#lightboxImage");
const lightboxMeta = document.querySelector("#lightboxMeta");
const lightboxCounter = document.querySelector("#lightboxCounter");

const compositionContent = document.querySelector("#compositionContent");
const reportContent = document.querySelector("#reportContent");
const timelineContent = document.querySelector("#timelineContent");
const navItems = [...document.querySelectorAll(".nav-item")];
const navWater = document.querySelector("#navWater");
const navGlass = document.querySelector("#navGlass");
const toast = document.querySelector("#toast");
const toastMessage = document.querySelector("#toastMessage");
const toastAction = document.querySelector("#toastAction");
const speedControl = document.querySelector("#speedControl");
const fontSizeControl = document.querySelector("#fontSizeControl");
const autoShuffleInput = document.querySelector("#autoShuffleInput");
const reducedMotionInput = document.querySelector("#reducedMotionInput");

const APP_UMBRELLA = "CatchLight";
const DEFAULT_COVER_PHOTO_ID = "library-tiankong-0107";
const ANNUAL_COVER_PHOTO_IDS = [
  "library-tiankong-0107",
  "library-zhuzhu-0027",
  "library-meishi-0252",
  "library-jingbao-0183",
];
const MONTH_FORMATTER = new Intl.DateTimeFormat("zh-CN", {
  year: "numeric",
  month: "long",
});
const DAY_FORMATTER = new Intl.DateTimeFormat("zh-CN", {
  month: "numeric",
  day: "numeric",
});

let activePage = "album";
let coverPhotoIndex = 0;
let autoShuffleTimer = null;
let toastTimer = null;
let uploadSequence = 0;
let isViewerOpen = false;
let viewerTitleLabel = "今天的回忆";
let viewerMetaLabel = "";
let viewerTrigger = null;
let lightboxPhotos = [];
let lightboxIndex = 0;
let lightboxTrigger = null;
let viewerOpenTimer = null;
let openingFadeTimer = null;
let colorChartMode = "bars";
let categoryChartMode = "bars";
let viewerCategoryId = null;
let viewerSubcategoryId = null;
let viewerMode = "classify";
let activeTagParentId = null;
let stackPhotos = [];
let swipeDrag = null;
let suppressCardClick = false;
let lastDeletedPhoto = null;
let lastPhotoClassification = null;
let lastCategoryAddition = null;
let contextCategoryId = null;
let reportPeriod = "year";
let reportStep = 0;
let reportSwipeDrag = null;
let suppressReportClick = false;
let timelineScale = "month";
let timelineCategoryId = "animals";
let timelineSubcategoryId = null;
let timelineGroups = [];
const timelinePhotoIndices = new Map();
let timelineSwipeDrag = null;
let suppressTimelineClick = false;
let usageByDay = {};
let usageSessionStartedAt = null;
let timelineEntries = {};
let timelineEntryContext = null;
let selectedTimelineMood = null;

const FAVORITES_STORAGE_KEY = "catchlight-favorite-photos-v1";
const USAGE_STORAGE_KEY = "catchlight-usage-by-day-v1";
const TIMELINE_ENTRIES_STORAGE_KEY = "catchlight-timeline-entries-v1";

const palettes = [
  { sky: "#b9cfda", horizon: "#e7c8b8", ground: "#6f7b75", accent: "#d59d8b" },
  { sky: "#acbbc9", horizon: "#e1d9c8", ground: "#576d62", accent: "#c7a272" },
  { sky: "#d8c5ce", horizon: "#f0d6b9", ground: "#7a6878", accent: "#e8b59b" },
  { sky: "#98b3c9", horizon: "#e7d8c5", ground: "#31556c", accent: "#e4b388" },
  { sky: "#c6c6b6", horizon: "#ece2c6", ground: "#6d755d", accent: "#b8c18e" },
  { sky: "#cab8c6", horizon: "#e8c9c0", ground: "#746174", accent: "#b997b1" },
  { sky: "#a8c6c9", horizon: "#e9ddc7", ground: "#5c7771", accent: "#c9d6c6" },
  { sky: "#c0b5d2", horizon: "#e7c5c3", ground: "#606886", accent: "#c9a6b7" },
  { sky: "#d5c8b6", horizon: "#e6d7b9", ground: "#7e7562", accent: "#c5ad81" },
  { sky: "#a6b6c2", horizon: "#d8bfb7", ground: "#4b5864", accent: "#bf9e8d" },
];

const sceneNames = [
  "海风与傍晚",
  "草地的光",
  "蓝调时刻",
  "沿着海岸",
  "留白的下午",
  "玫瑰色空气",
  "山谷回声",
  "晚霞练习",
  "旧金色",
  "天色将晚",
];

const colorFamilies = [
  { key: "warm", name: "暖沙", color: "#c7ac84" },
  { key: "green", name: "苔绿", color: "#87947c" },
  { key: "blue", name: "雾蓝", color: "#849aaa" },
  { key: "purple", name: "暮紫", color: "#92839d" },
  { key: "pink", name: "藕粉", color: "#c5a0aa" },
  { key: "gray", name: "烟灰", color: "#8b8e91" },
];

const categoryColors = [
  "#a8927f",
  "#c69da4",
  "#c2aa80",
  "#8ea6b4",
  "#978aa3",
  "#c3a78f",
  "#8d9c89",
  "#a9a0bc",
];
let categories = [
  { id: "animals", name: "动物", color: "#829480", parentId: null, isDefault: true },
  { id: "category-0", name: "进宝", color: categoryColors[0], parentId: "animals", isDefault: true },
  { id: "category-1", name: "猪猪", color: categoryColors[1], parentId: "animals", isDefault: true },
  { id: "category-2", name: "美食", color: categoryColors[2], parentId: null, isDefault: true },
  { id: "category-3", name: "天空", color: categoryColors[3], parentId: null, isDefault: true },
  { id: "category-5", name: "暖暖", color: categoryColors[5], parentId: null, isDefault: true },
];
let customCategorySequence = 0;
let categoryParentId = null;
const favoritePhotoIds = new Set();

function loadFavoritePhotoIds() {
  try {
    const saved = JSON.parse(
      window.localStorage.getItem(FAVORITES_STORAGE_KEY) || "[]",
    );
    favoritePhotoIds.clear();
    if (Array.isArray(saved)) {
      saved.forEach((photoId) => {
        if (typeof photoId === "string") favoritePhotoIds.add(photoId);
      });
    }
  } catch {
    favoritePhotoIds.clear();
  }
}

function saveFavoritePhotoIds() {
  try {
    window.localStorage.setItem(
      FAVORITES_STORAGE_KEY,
      JSON.stringify([...favoritePhotoIds]),
    );
  } catch {
    // Favorites still work for the current session when storage is unavailable.
  }
}

function getLocalDayKey(timestamp = Date.now()) {
  const date = new Date(timestamp);
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

function loadUsageByDay() {
  try {
    const saved = JSON.parse(
      window.localStorage.getItem(USAGE_STORAGE_KEY) || "{}",
    );
    usageByDay =
      saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
  } catch {
    usageByDay = {};
  }
}

function addUsageDuration(target, startTimestamp, endTimestamp) {
  let cursor = startTimestamp;
  while (cursor < endTimestamp) {
    const day = new Date(cursor);
    const nextDay = new Date(
      day.getFullYear(),
      day.getMonth(),
      day.getDate() + 1,
    ).getTime();
    const segmentEnd = Math.min(endTimestamp, nextDay);
    const key = getLocalDayKey(cursor);
    target[key] = (Number(target[key]) || 0) + segmentEnd - cursor;
    cursor = segmentEnd;
  }
}

function startUsageSession() {
  if (usageSessionStartedAt !== null || document.visibilityState === "hidden") {
    return;
  }
  usageSessionStartedAt = Date.now();
}

function flushUsageSession() {
  if (usageSessionStartedAt === null) return;
  const endedAt = Date.now();
  addUsageDuration(usageByDay, usageSessionStartedAt, endedAt);
  usageByDay = Object.fromEntries(
    Object.entries(usageByDay).map(([key, value]) => [
      key,
      Math.round(Number(value) || 0),
    ]),
  );
  usageSessionStartedAt = null;
  try {
    window.localStorage.setItem(USAGE_STORAGE_KEY, JSON.stringify(usageByDay));
  } catch {
    // Usage can continue to be counted for the current session.
  }
}

function getUsageSnapshot() {
  const snapshot = { ...usageByDay };
  if (usageSessionStartedAt !== null) {
    addUsageDuration(snapshot, usageSessionStartedAt, Date.now());
  }
  return snapshot;
}

function getUsageDuration(start, end) {
  return Object.entries(getUsageSnapshot()).reduce((total, [key, duration]) => {
    const [year, month, day] = key.split("-").map(Number);
    const date = new Date(year, month - 1, day);
    return date >= start && date < end ? total + (Number(duration) || 0) : total;
  }, 0);
}

function formatUsageDuration(duration) {
  const minutes = Math.floor(duration / 60000);
  if (minutes < 1) return "不到 1 分钟";
  if (minutes < 60) return `${minutes} 分钟`;
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  if (hours < 24) {
    return remainingMinutes
      ? `${hours} 小时 ${remainingMinutes} 分钟`
      : `${hours} 小时`;
  }
  const days = Math.floor(hours / 24);
  const remainingHours = hours % 24;
  return remainingHours ? `${days} 天 ${remainingHours} 小时` : `${days} 天`;
}

function setupUsageTracking() {
  loadUsageByDay();
  startUsageSession();
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      flushUsageSession();
    } else {
      startUsageSession();
    }
  });
  window.addEventListener("pagehide", flushUsageSession);
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) startUsageSession();
  });
}

function getCategoryById(id) {
  return categories.find((category) => category.id === id);
}

function getRootCategories() {
  return categories.filter((category) => !category.parentId);
}

function getChildCategories(parentId) {
  return categories.filter((category) => category.parentId === parentId);
}

function getCategoryPhotoIds(categoryId) {
  const childIds = getChildCategories(categoryId).map((category) => category.id);
  const ids = new Set([categoryId, ...childIds]);
  return ids;
}

function getPhotosForCategory(categoryId) {
  if (!categoryId) return [...photos];
  if (categoryId === "unclassified") {
    return photos.filter((photo) => !photo.categoryId);
  }
  const ids = getCategoryPhotoIds(categoryId);
  return photos.filter((photo) => ids.has(photo.categoryId));
}

function hexToRgb(hex) {
  const normalized = hex.replace("#", "");
  return [
    parseInt(normalized.slice(0, 2), 16),
    parseInt(normalized.slice(2, 4), 16),
    parseInt(normalized.slice(4, 6), 16),
  ];
}

function classifyColor(red, green, blue) {
  const r = red / 255;
  const g = green / 255;
  const b = blue / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  const lightness = (max + min) / 2;
  const saturation =
    delta === 0 ? 0 : delta / Math.max(0.0001, 1 - Math.abs(2 * lightness - 1));

  if (saturation < 0.07 || delta < 0.045) return "gray";

  let hue;
  if (max === r) hue = 60 * (((g - b) / delta) % 6);
  else if (max === g) hue = 60 * ((b - r) / delta + 2);
  else hue = 60 * ((r - g) / delta + 4);
  if (hue < 0) hue += 360;

  if (hue < 43 || hue >= 326) return "warm";
  if (hue < 168) return "green";
  if (hue < 231) return "blue";
  if (hue < 292) return "purple";
  return "pink";
}

function escapeSvgText(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function makeSamplePhoto(index, palette) {
  const variant = index % 5;
  const sunX = 30 + ((index * 17) % 48);
  const sunY = 18 + ((index * 11) % 22);
  const ridgeOne = 57 + (index % 4) * 4;
  const ridgeTwo = 67 + (index % 3) * 5;
  const tilt = -7 + (index % 6) * 2.4;
  const sceneLabel = escapeSvgText(sceneNames[index]);

  let foreground = "";
  if (variant === 0 || variant === 4) {
    foreground = `
      <path d="M0 ${ridgeOne} C50 48, 96 62, 140 55 S235 43, 300 ${ridgeOne} V210 H0Z" fill="${palette.ground}" opacity=".83"/>
      <path d="M0 ${ridgeTwo} C72 60, 120 77, 175 68 S255 58, 300 ${ridgeTwo} V210 H0Z" fill="${palette.ground}" opacity=".9"/>
      <g stroke="rgba(255,255,255,.22)" stroke-width="1.5">
        <path d="M178 70 Q187 57 196 70 T214 70 T232 70"/>
        <path d="M27 76 Q35 64 43 76 T59 76 T75 76"/>
      </g>`;
  } else if (variant === 1) {
    foreground = `
      <path d="M0 64 C50 60, 86 68, 125 60 S220 53, 300 71 V210 H0Z" fill="${palette.ground}" opacity=".8"/>
      <g stroke="${palette.accent}" stroke-width="2" opacity=".62">
        <path d="M38 124 Q37 96 46 73 M68 130 Q65 101 79 79 M96 125 Q99 96 111 82 M201 130 Q199 98 215 78 M238 132 Q234 96 249 85"/>
      </g>
      <g fill="rgba(255,245,222,.75)">
        <circle cx="45" cy="74" r="4"/><circle cx="79" cy="80" r="3"/><circle cx="111" cy="83" r="4"/>
        <circle cx="215" cy="79" r="3"/><circle cx="249" cy="86" r="4"/>
      </g>`;
  } else if (variant === 2) {
    foreground = `
      <g fill="none" stroke="rgba(255,255,255,.56)" stroke-width="4">
        <path d="M75 210 V101 Q75 62 112 62 Q150 62 150 102 V210"/>
        <path d="M150 210 V109 Q150 74 184 74 Q218 74 218 111 V210"/>
      </g>
      <path d="M0 162 H300 V210 H0Z" fill="${palette.ground}" opacity=".76"/>
      <path d="M0 166 C50 155 80 172 130 163 S230 151 300 170" fill="none" stroke="rgba(255,255,255,.32)" stroke-width="2"/>`;
  } else {
    foreground = `
      <path d="M0 153 C64 133 103 151 152 143 S244 124 300 149 V210 H0Z" fill="${palette.ground}" opacity=".78"/>
      <g fill="none" stroke="rgba(255,255,255,.38)" stroke-width="2">
        <path d="M-10 84 C52 64 80 109 138 90 S236 65 310 87"/>
        <path d="M-10 103 C55 87 106 119 165 100 S242 86 310 101"/>
      </g>`;
  }

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="760" viewBox="0 0 300 380">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0" stop-color="${palette.sky}"/>
          <stop offset=".62" stop-color="${palette.horizon}"/>
          <stop offset="1" stop-color="${palette.ground}"/>
        </linearGradient>
        <radialGradient id="glow">
          <stop offset="0" stop-color="rgba(255,247,223,.96)"/>
          <stop offset=".2" stop-color="rgba(255,234,199,.68)"/>
          <stop offset="1" stop-color="rgba(255,214,188,0)"/>
        </radialGradient>
        <filter id="blur"><feGaussianBlur stdDeviation="8"/></filter>
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency=".78" numOctaves="3" seed="${index + 1}" stitchTiles="stitch"/>
          <feColorMatrix type="saturate" values="0"/>
          <feComponentTransfer><feFuncA type="linear" slope=".13"/></feComponentTransfer>
        </filter>
      </defs>
      <rect width="300" height="380" fill="url(#sky)"/>
      <ellipse cx="${sunX * 3}" cy="${sunY * 3.6}" rx="92" ry="80" fill="url(#glow)"/>
      <circle cx="${sunX * 3}" cy="${sunY * 3.6}" r="${11 + (index % 3) * 4}" fill="rgba(255,240,216,.72)" filter="url(#blur)"/>
      <path d="M0 ${ridgeOne + 10} C46 ${ridgeOne - 4}, 76 ${ridgeOne + 12}, 116 ${ridgeOne + 2} S215 ${ridgeOne - 2}, 300 ${ridgeOne + 14} V380 H0Z" fill="${palette.sky}" opacity=".28"/>
      <g transform="rotate(${tilt} 150 190)">${foreground}</g>
      <rect width="300" height="380" filter="url(#grain)" opacity=".66"/>
      <rect width="300" height="380" fill="rgba(255,250,240,.035)"/>
      <text x="18" y="358" fill="rgba(255,255,255,.48)" font-family="Arial,sans-serif" font-size="7" letter-spacing="2">${sceneLabel}</text>
    </svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const sampleDate = new Date();
function createSamplePhoto(index) {
  const date = new Date(sampleDate);
  date.setDate(sampleDate.getDate() - index * 3);
  return {
    id: `sample-${index}`,
    src: makeSamplePhoto(index, palettes[index]),
    name: sceneNames[index],
    date,
    categoryId: null,
    colorFamily: classifyColor(...hexToRgb(palettes[index].sky)),
    isSample: true,
  };
}

const generatedSamplePhotos = palettes.map((_, index) => createSamplePhoto(index));
const bundledPhotoCounts = {};
const bundledSamplePhotos = Array.isArray(window.CATCHLIGHT_PHOTOS)
  ? window.CATCHLIGHT_PHOTOS.map((photo) => {
      const source = photo.sourceCategory || "回忆";
      bundledPhotoCounts[source] = (bundledPhotoCounts[source] || 0) + 1;
      return {
        ...photo,
        name: `${source} · ${String(bundledPhotoCounts[source]).padStart(3, "0")}`,
        date: new Date(photo.date),
        categoryId: getCategoryById(photo.categoryId)
          ? photo.categoryId
          : null,
        isSample: true,
      };
    })
  : [];
const samplePhotos = bundledSamplePhotos.length
  ? bundledSamplePhotos
  : generatedSamplePhotos;
let photos = [...samplePhotos];
let sessionPhotos = [];
let viewerBasePhotos = photos;
let viewerPhotos = photos;

function getAccessibleName(photo) {
  return photo.isSample ? `示例照片 · ${photo.name}` : photo.name || "用户照片";
}

function photoCaption(photo) {
  return photo.isSample ? photo.name : "YOUR MOMENT";
}

function formatDate(date) {
  return DAY_FORMATTER.format(date).replace("/", ".");
}

function updateCover(nextIndex = null, animate = true) {
  if (!photos.length) return;

  const next =
    nextIndex === null
      ? Math.floor(Math.random() * photos.length)
      : (nextIndex + photos.length) % photos.length;

  if (next === coverPhotoIndex && photos.length > 1) {
    return updateCover((next + 1) % photos.length, animate);
  }

  coverPhotoIndex = next;

  const applyPhoto = (photo = photos[coverPhotoIndex]) => {
    if (!photo) return;
    coverImage.src = photo.src;
    coverImage.alt = getAccessibleName(photo);
    coverCaption.textContent = photoCaption(photo).toUpperCase();
    const numberedName = photo.name.match(/(\d+)\s*$/);
    coverIndex.textContent = `NO. ${numberedName?.[1] || String(coverPhotoIndex + 1).padStart(3, "0")}`;
    coverImage.classList.remove("is-changing");
  };

  if (animate) {
    coverImage.classList.add("is-changing");
    window.setTimeout(applyPhoto, 150);
  } else {
    applyPhoto();
  }
}

function showDefaultCover(animate = false) {
  const fixedPhoto = bundledSamplePhotos.find(
    (photo) => photo.id === DEFAULT_COVER_PHOTO_ID,
  );
  if (!fixedPhoto) {
    updateCover(0, animate);
    return;
  }

  coverPhotoIndex = photos.findIndex((photo) => photo.id === fixedPhoto.id);
  const applyPhoto = () => {
    coverImage.src = fixedPhoto.src;
    coverImage.alt = getAccessibleName(fixedPhoto);
    coverCaption.textContent = photoCaption(fixedPhoto).toUpperCase();
    coverIndex.textContent = "NO. 048";
    coverImage.classList.remove("is-changing");
  };

  if (animate) {
    coverImage.classList.add("is-changing");
    window.setTimeout(applyPhoto, 150);
  } else {
    applyPhoto();
  }
}

function updateAppSummary() {
  const items = photos.length;
  const unclassified = photos.filter((photo) => !photo.categoryId).length;
  photoCount.textContent = `${unclassified} 张待整理 · 共 ${items} 张`;
  albumSubtitle.textContent =
    items > 6
      ? "每一张，都值得被重新遇见"
      : "轻触相册，随机遇见一段回忆";
  libraryCount.textContent = `${photos.length} 张照片`;
  libraryGrid.innerHTML = photos
    .map(
      (photo) => `
        <button
          class="library-thumb"
          type="button"
          data-photo-id="${photo.id}"
          aria-label="打开${getAccessibleName(photo)}"
        >
          <img src="${photo.src}" alt="${getAccessibleName(photo)}" loading="lazy" decoding="async" />
          ${photo.isSample ? "<span>示例</span>" : ""}
        </button>
      `,
    )
    .join("");
}

function showToast(message, action = null) {
  window.clearTimeout(toastTimer);
  toastMessage.textContent = message;
  toastAction.hidden = !action;
  toastAction.textContent = action?.label || "撤销";
  toastAction.onclick = action
    ? () => {
        toast.classList.remove("is-visible");
        toast.clearTimeout?.(toastTimer);
        action.onClick?.();
      }
    : null;
  toast.classList.add("is-visible");
  toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
    action?.onExpire?.();
  }, action?.duration || 2200);
}

function openSheet(sheet) {
  sheet.hidden = false;
  const focusTarget = sheet.querySelector("button:not(.sheet-backdrop)");
  window.setTimeout(() => focusTarget?.focus({ preventScroll: true }), 20);
}

function closeSheet(sheet) {
  sheet.hidden = true;
}

function setupSheets() {
  libraryButton.addEventListener("click", () => openSheet(librarySheet));
  settingsButton.addEventListener("click", () => openSheet(settingsSheet));

  document.querySelectorAll("[data-close-sheet]").forEach((button) => {
    button.addEventListener("click", () => {
      const sheet = button.closest(".sheet-layer");
      if (sheet === timelineEntrySheet) {
        closeTimelineEntryEditor();
      } else {
        closeSheet(sheet);
      }
    });
  });
}

function loadTimelineEntries() {
  try {
    const saved = JSON.parse(
      window.localStorage.getItem(TIMELINE_ENTRIES_STORAGE_KEY) || "{}",
    );
    timelineEntries =
      saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
  } catch {
    timelineEntries = {};
  }
}

function saveTimelineEntries() {
  try {
    window.localStorage.setItem(
      TIMELINE_ENTRIES_STORAGE_KEY,
      JSON.stringify(timelineEntries),
    );
  } catch {
    // Notes remain available for the current session when storage is disabled.
  }
}

function getTimelineEntryKey(scale, groupKey) {
  return `${scale}:${groupKey}`;
}

function getTimelineEntry(scale, groupKey) {
  const entry = timelineEntries[getTimelineEntryKey(scale, groupKey)];
  return entry && (entry.mood || entry.text) ? entry : null;
}

function setSelectedTimelineMood(mood) {
  selectedTimelineMood = mood || null;
  timelineMoodPicker.querySelectorAll("[data-mood]").forEach((button) => {
    const isSelected = button.dataset.mood === selectedTimelineMood;
    button.classList.toggle("is-selected", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });
}

function updateTimelineEntryCount() {
  timelineEntryCount.textContent = String(timelineEntryText.value.length);
}

function openTimelineEntryEditor(groupIndex, trigger = null) {
  const group = timelineGroups[Number(groupIndex)];
  if (!group) return;
  const key = getTimelineEntryKey(timelineScale, group.key);
  const entry = timelineEntries[key];

  timelineEntryContext = { key, group, trigger };
  timelineEntryDate.textContent = `${group.label} · ${group.photos.length} 张照片。给这一天留下心情或事件。`;
  timelineEntryText.value = entry?.text || "";
  deleteTimelineEntryButton.hidden = !entry;
  setSelectedTimelineMood(entry?.mood || null);
  updateTimelineEntryCount();
  openSheet(timelineEntrySheet);
  window.setTimeout(
    () => timelineEntryText.focus({ preventScroll: true }),
    120,
  );
}

function closeTimelineEntryEditor() {
  closeSheet(timelineEntrySheet);
  timelineEntryContext = null;
  selectedTimelineMood = null;
}

function setupTimelineEntryEditor() {
  loadTimelineEntries();
  timelineMoodPicker.addEventListener("click", (event) => {
    const moodButton = event.target.closest("[data-mood]");
    if (!moodButton) return;
    setSelectedTimelineMood(
      selectedTimelineMood === moodButton.dataset.mood
        ? null
        : moodButton.dataset.mood,
    );
  });
  timelineEntryText.addEventListener("input", updateTimelineEntryCount);
  timelineEntryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!timelineEntryContext) return;
    const text = timelineEntryText.value.trim();
    if (!selectedTimelineMood && !text) {
      showToast("选择一个心情，或写下发生了什么");
      return;
    }
    timelineEntries[timelineEntryContext.key] = {
      mood: selectedTimelineMood,
      text,
      updatedAt: Date.now(),
    };
    saveTimelineEntries();
    const groupLabel = timelineEntryContext.group.label;
    closeTimelineEntryEditor();
    renderTimeline();
    showToast(`已记录 ${groupLabel} 的那一刻`);
  });
  deleteTimelineEntryButton.addEventListener("click", () => {
    if (!timelineEntryContext) return;
    delete timelineEntries[timelineEntryContext.key];
    saveTimelineEntries();
    const groupLabel = timelineEntryContext.group.label;
    closeTimelineEntryEditor();
    renderTimeline();
    showToast(`已删除 ${groupLabel} 的记录`);
  });
}

function analyzeImage(dataUrl) {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => {
      const orientation =
        image.naturalWidth > image.naturalHeight
          ? "landscape"
          : image.naturalWidth < image.naturalHeight
            ? "portrait"
            : "square";

      try {
        const canvas = document.createElement("canvas");
        const size = 44;
        canvas.width = size;
        canvas.height = size;
        const context = canvas.getContext("2d", { willReadFrequently: true });
        context.drawImage(image, 0, 0, size, size);
        const pixels = context.getImageData(0, 0, size, size).data;
        const buckets = Object.fromEntries(
          colorFamilies.map((family) => [family.key, 0]),
        );

        for (let i = 0; i < pixels.length; i += 4) {
          const red = pixels[i];
          const green = pixels[i + 1];
          const blue = pixels[i + 2];
          const alpha = pixels[i + 3];
          const brightness = Math.max(red, green, blue);
          if (alpha < 72 || brightness < 20 || brightness > 248) continue;

          const key = classifyColor(red, green, blue);
          const colorSpread = Math.max(red, green, blue) - Math.min(red, green, blue);
          buckets[key] += 1 + colorSpread / 180;
        }

        const colorFamily = Object.entries(buckets).sort((a, b) => b[1] - a[1])[0]?.[0] || "gray";
        resolve({ orientation, colorFamily });
      } catch {
        resolve({ orientation, colorFamily: "gray" });
      }
    };
    image.onerror = () => resolve({ orientation: "portrait", colorFamily: "gray" });
    image.src = dataUrl;
  });
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function importFiles(fileList) {
  const files = [...fileList].filter((file) => file.type.startsWith("image/"));
  if (!files.length) {
    showToast("没有找到可以导入的图片");
    return;
  }

  showToast(`正在整理 ${files.length} 张照片…`);

  const imported = [];
  for (const file of files) {
    try {
      const src = await fileToDataUrl(file);
      const analysis = await analyzeImage(src);
      const baseName = file.name.replace(/\.[^.]+$/, "") || "未命名照片";
      imported.push({
        id: `upload-${Date.now()}-${uploadSequence++}`,
        src,
        name: baseName,
        date: new Date(file.lastModified || Date.now()),
        orientation: analysis.orientation,
        colorFamily: analysis.colorFamily,
        categoryId: null,
        isSample: false,
      });
    } catch {
      // Skip unreadable files and continue importing the rest.
    }
  }

  if (!imported.length) {
    showToast("照片读取失败，请再试一次");
    return;
  }

  sessionPhotos = imported;
  photos = [...imported];
  updateAppSummary();
  showDefaultCover(true);
  renderInsights();
  closeSheet(librarySheet);
  showToast(`已加入 ${imported.length} 张照片`);
  restartAutoShuffle();
}

function resetPhotos() {
  photos = [...samplePhotos];
  sessionPhotos = [];
  updateAppSummary();
  showDefaultCover(false);
  renderInsights();
  closeSheet(librarySheet);
  showToast("已恢复示例相册");
  restartAutoShuffle();
}

function renderViewerCategories() {
  const activeRootId =
    viewerMode === "classify" ? activeTagParentId : viewerCategoryId;
  viewerCategoryStrip.innerHTML = getRootCategories()
    .map(
      (category) => `
        <button
          class="viewer-category-chip ${activeRootId === category.id ? "is-active" : ""}"
          type="button"
          data-viewer-category="${category.id}"
          aria-pressed="${activeRootId === category.id}"
          style="--accent-color:${category.color}"
        >
          <i aria-hidden="true"></i>
          <span>${category.name}</span>
        </button>
      `,
    )
    .join("");

  const childrenRootId =
    viewerMode === "classify" ? activeTagParentId : viewerCategoryId;
  const children = childrenRootId
    ? getChildCategories(childrenRootId)
    : [];
  viewerSubcategoryBar.hidden = children.length === 0;
  viewerSubcategoryBar.innerHTML = children.length
    ? `
      ${children
        .map(
          (child) => `
            <button
              class="viewer-subcategory-chip ${viewerSubcategoryId === child.id ? "is-active" : ""}"
              type="button"
              data-viewer-subcategory="${child.id}"
              aria-pressed="${viewerSubcategoryId === child.id}"
            >${child.name}</button>
          `,
        )
        .join("")}
    `
    : "";
}

function renderStack() {
  const visibleCards = stackPhotos.slice(0, 3);
  viewer.classList.toggle("is-browse-mode", viewerMode === "browse");
  photoStack.innerHTML = visibleCards
    .map(
      (photo, index) => `
        <button
          class="swipe-card ${index === 0 ? "is-top" : ""}"
          type="button"
          data-photo-id="${photo.id}"
          data-depth="${index}"
          ${index === 0 ? "" : "disabled"}
          aria-label="${index === 0 ? `打开${getAccessibleName(photo)}` : ""}"
          style="--depth:${index};z-index:${20 - index}"
        >
          <img src="${photo.src}" alt="${getAccessibleName(photo)}" draggable="false" decoding="async" />
          <span class="swipe-card-copy">
            <strong>${escapeHtml(photoCaption(photo))}</strong>
            <small>${formatDate(photo.date)} · ${getCategoryById(photo.categoryId)?.name || "未分类"}</small>
          </span>
          <span class="swipe-stamp swipe-stamp--delete" aria-hidden="true">删除</span>
          <span class="swipe-stamp swipe-stamp--favorite" aria-hidden="true">收藏</span>
        </button>
      `,
    )
    .join("");

  stackEmpty.hidden = stackPhotos.length > 0;
  photoStack.hidden = stackPhotos.length === 0;
  stackEmptyTitle.textContent =
    viewerMode === "classify" ? "全部整理完啦" : "这一组看完啦";
  stackEmptyText.textContent =
    viewerMode === "classify"
      ? "所有待整理照片都已经分类。"
      : "换一组照片，继续随机遇见。";
  const context =
    viewerMode === "classify"
      ? "待分类"
      : viewerMetaLabel ||
        (viewerCategoryId
          ? viewerSubcategoryId
            ? `${getCategoryById(viewerCategoryId)?.name || "当前"}·${getCategoryById(viewerSubcategoryId)?.name || "子分类"}`
            : `${getCategoryById(viewerCategoryId)?.name || "当前"}分类`
          : "随机浏览");
  viewerTitle.textContent = viewerTitleLabel;
  viewerMeta.textContent =
    viewerMode === "browse"
      ? stackPhotos.length
        ? `${viewerBasePhotos.length - stackPhotos.length + 1} / ${viewerBasePhotos.length} 张`
        : `已看完 · ${viewerBasePhotos.length} 张`
      : viewerMode === "classify"
      ? `${stackPhotos.length} 张待整理 · 收藏 ${favoritePhotoIds.size}`
      : `${stackPhotos.length} 张待看 · ${context} · 收藏 ${favoritePhotoIds.size}`;
  viewerAllButton.classList.toggle("is-active", viewerMode === "classify");
  renderViewerCategories();
}

function setViewerDeck(
  sourcePhotos,
  title,
  meta,
  categoryId = null,
  subcategoryId = null,
) {
  viewerCategoryId = categoryId;
  viewerSubcategoryId = subcategoryId;
  viewerBasePhotos = [...sourcePhotos];
  viewerPhotos = [...sourcePhotos];
  stackPhotos = shuffledCopy(sourcePhotos);
  viewerTitleLabel = title;
  viewerMetaLabel = meta;
  renderStack();
}

function selectViewerCategory(categoryId) {
  if (!categoryId) {
    showUnclassifiedDeck();
    return;
  }
  const category = getCategoryById(categoryId);
  const children = getChildCategories(categoryId);
  if (children.length) {
    viewerMode = "classify";
    activeTagParentId = categoryId;
    viewerSubcategoryId = null;
    renderViewerCategories();
    return;
  }
  classifyCurrentPhoto(category);
}

function selectViewerSubcategory(subcategoryId) {
  if (!subcategoryId) return;
  const child = getCategoryById(subcategoryId);
  if (child) classifyCurrentPhoto(child);
}

function showUnclassifiedDeck() {
  const unclassified = photos.filter((photo) => !photo.categoryId);
  viewerMode = "classify";
  activeTagParentId = null;
  viewerCategoryId = null;
  viewerSubcategoryId = null;
  viewerBasePhotos = unclassified;
  viewerPhotos = [...unclassified];
  stackPhotos = shuffledCopy(unclassified);
  viewerTitleLabel = "待整理的回忆";
  viewerMetaLabel = "";
  renderStack();
}

function classifyCurrentPhoto(category) {
  const photo = stackPhotos[0];
  if (!photo) {
    showToast("没有待整理的照片了");
    return;
  }

  const previousCategoryId = photo.categoryId;
  photo.categoryId = category.id;
  lastPhotoClassification = {
    photo,
    previousCategoryId,
    categoryId: category.id,
  };
  activeTagParentId = category.parentId || category.id;
  viewerSubcategoryId = category.parentId ? category.id : null;
  viewerMode = "classify";

  photos = photos.map((item) => (item.id === photo.id ? photo : item));
  stackPhotos = stackPhotos.filter((item) => item.id !== photo.id);
  viewerBasePhotos = viewerBasePhotos.filter((item) => item.id !== photo.id);
  viewerPhotos = viewerPhotos.filter((item) => item.id !== photo.id);
  updateAppSummary();
  renderInsights();
  renderStack();
  showToast(`这张照片已归入「${category.name}」`, {
    label: "撤销",
    duration: 12000,
    onClick: undoPhotoClassification,
    onExpire: () => {
      lastPhotoClassification = null;
    },
  });
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function shuffledCopy(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function spawnPhotoBurst() {
  if (appShell.classList.contains("is-reduced-motion")) return;

  const appRect = appShell.getBoundingClientRect();
  const albumRect = albumButton.getBoundingClientRect();
  const layoutScale = appRect.width / 390;
  const startX =
    (albumRect.left - appRect.left + albumRect.width / 2) / layoutScale;
  const startY =
    (albumRect.top - appRect.top + albumRect.height / 2) / layoutScale;
  const count = Math.min(22, Math.max(10, viewerPhotos.length * 2));
  const burstPhotos = shuffledCopy(viewerPhotos).slice(0, count);

  burstLayer.replaceChildren();

  burstPhotos.forEach((photo, index) => {
    const angle = (Math.PI * 2 * index) / burstPhotos.length + (Math.random() - 0.5) * 0.45;
    const radius =
      110 +
      Math.random() * Math.min(255, (appRect.width / layoutScale) * 0.64);
    const item = document.createElement("div");
    item.className = "flying-photo";
    item.style.setProperty("--start-x", `${startX}px`);
    item.style.setProperty("--start-y", `${startY}px`);
    item.style.setProperty("--dx", `${Math.cos(angle) * radius}px`);
    item.style.setProperty("--dy", `${Math.sin(angle) * radius * 1.2}px`);
    item.style.setProperty("--tilt", `${-22 + Math.random() * 44}deg`);
    item.style.setProperty("--scale", `${0.54 + Math.random() * 0.56}`);
    item.style.setProperty("--size", `${48 + Math.round(Math.random() * 35)}px`);
    item.style.setProperty("--duration", `${760 + Math.random() * 400}ms`);
    item.style.setProperty("--delay", `${Math.random() * 180}ms`);
    item.innerHTML = `<img src="${photo.src}" alt="" decoding="async" />`;
    burstLayer.append(item);
  });

  window.setTimeout(() => burstLayer.replaceChildren(), 1550);
}

function openUnclassifiedAlbum(trigger = null) {
  const unclassified = photos.filter((photo) => !photo.categoryId);
  if (!unclassified.length) {
    showToast("所有照片都整理好了，可以去“构成”查看分类");
    return;
  }
  openViewer(
    unclassified,
    "待整理的回忆",
    "",
    trigger,
    { mode: "classify" },
  );
}

function openViewer(
  nextPhotos = photos,
  title = "今天的回忆",
  meta = "",
  trigger = null,
  options = {},
) {
  if (!nextPhotos.length || isViewerOpen) return;
  const animateOpening = options.skipOpening !== true;
  viewerMode = options.mode || "browse";
  viewerCategoryId = options.categoryId || null;
  viewerSubcategoryId = options.subcategoryId || null;
  activeTagParentId =
    viewerMode === "classify" ? null : options.categoryId || null;
  viewerBasePhotos = [...nextPhotos];
  viewerPhotos = [...nextPhotos];
  stackPhotos =
    options.preserveOrder || options.skipOpening
      ? [...nextPhotos]
      : shuffledCopy(nextPhotos);
  viewerTitleLabel = title;
  viewerMetaLabel = meta;
  viewerTrigger = trigger;
  isViewerOpen = true;
  renderStack();
  window.clearTimeout(openingFadeTimer);
  openingFadeTimer = null;
  window.clearTimeout(viewerOpenTimer);
  viewerOpenTimer = null;

  if (!animateOpening) {
    albumStage.classList.remove("is-opening");
    albumOpening.classList.remove("is-opening", "is-finishing");
    albumOpening.hidden = true;
    viewer.hidden = false;
    viewer.setAttribute("aria-hidden", "false");
    void viewer.offsetWidth;
    window.requestAnimationFrame(() => viewer.classList.add("is-open"));
    window.setTimeout(() => closeViewerButton.focus({ preventScroll: true }), 90);
    return;
  }

  albumStage.classList.add("is-opening");
  openingCoverImage.src = viewerPhotos[0].src;
  openingCoverImage.alt = "";
  openingPageGrid.innerHTML = shuffledCopy(viewerPhotos)
    .slice(0, 4)
    .map((photo, index) => `<img src="${photo.src}" alt="" decoding="async" style="--index:${index}" />`)
    .join("");
  albumOpening.classList.remove("is-finishing");
  albumOpening.hidden = false;
  albumOpening.setAttribute("aria-hidden", "true");
  void albumOpening.offsetWidth;
  window.requestAnimationFrame(() => albumOpening.classList.add("is-opening"));

  const revealDelay = appShell.classList.contains("is-reduced-motion") ? 90 : 840;
  viewerOpenTimer = window.setTimeout(() => {
    viewerOpenTimer = null;
    albumOpening.classList.add("is-finishing");
    openingFadeTimer = window.setTimeout(() => {
      if (isViewerOpen) albumOpening.hidden = true;
      albumOpening.classList.remove("is-opening", "is-finishing");
      openingFadeTimer = null;
    }, appShell.classList.contains("is-reduced-motion") ? 120 : 460);
    viewer.hidden = false;
    viewer.setAttribute("aria-hidden", "false");
    void viewer.offsetWidth;
    window.requestAnimationFrame(() => {
      viewer.classList.add("is-open");
      spawnPhotoBurst();
    });
    window.setTimeout(() => closeViewerButton.focus({ preventScroll: true }), 480);
  }, revealDelay);
}

function closeViewer() {
  if (!isViewerOpen) return;
  isViewerOpen = false;
  window.clearTimeout(viewerOpenTimer);
  viewerOpenTimer = null;
  window.clearTimeout(openingFadeTimer);
  openingFadeTimer = null;
  viewer.classList.remove("is-open");
  viewer.setAttribute("aria-hidden", "true");
  albumStage.classList.remove("is-opening");
  albumOpening.classList.remove("is-opening");
  albumOpening.classList.remove("is-finishing");
  albumOpening.hidden = true;
  window.setTimeout(() => {
    if (!isViewerOpen) {
      viewer.hidden = true;
    }
  }, 420);
  if (viewerTrigger?.isConnected && viewerTrigger.offsetParent !== null) {
    viewerTrigger.focus({ preventScroll: true });
  }
}

function getPhotoColorName(photo) {
  return (
    colorFamilies.find((family) => family.key === photo.colorFamily)?.name ||
    "柔和色"
  );
}

function renderPhotoLightbox() {
  const photo = lightboxPhotos[lightboxIndex];
  if (!photo) return;

  photoLightboxTitle.textContent = getAccessibleName(photo).replace("示例照片 · ", "");
  lightboxImage.src = photo.src;
  lightboxImage.alt = getAccessibleName(photo);
  lightboxMeta.textContent = `${formatDate(photo.date)} · ${getPhotoColorName(photo)}`;
  lightboxCounter.textContent = `${lightboxIndex + 1} / ${lightboxPhotos.length}`;
  previousPhotoButton.disabled = lightboxPhotos.length < 2;
  nextPhotoButton.disabled = lightboxPhotos.length < 2;

  if (!appShell.classList.contains("is-reduced-motion")) {
    lightboxImage.animate(
      [
        { opacity: 0.35, transform: "scale(0.985)" },
        { opacity: 1, transform: "scale(1)" },
      ],
      { duration: 260, easing: "cubic-bezier(.2,.8,.2,1)" },
    );
  }
}

function openPhotoLightbox(photoId, sourcePhotos = photos, trigger = null) {
  const availablePhotos = sourcePhotos.length ? sourcePhotos : photos;
  const index = availablePhotos.findIndex((photo) => photo.id === photoId);
  if (index < 0) return;

  lightboxPhotos = [...availablePhotos];
  lightboxIndex = index;
  lightboxTrigger = trigger;
  renderPhotoLightbox();
  photoLightbox.hidden = false;
  photoLightbox.setAttribute("aria-hidden", "false");
  void photoLightbox.offsetWidth;
  window.requestAnimationFrame(() => photoLightbox.classList.add("is-open"));
  window.setTimeout(() => closeLightboxButton.focus({ preventScroll: true }), 180);
}

function closePhotoLightbox() {
  if (photoLightbox.hidden) return;
  photoLightbox.classList.remove("is-open");
  photoLightbox.setAttribute("aria-hidden", "true");
  window.setTimeout(() => {
    if (!photoLightbox.classList.contains("is-open")) photoLightbox.hidden = true;
  }, 280);
  if (lightboxTrigger?.isConnected && lightboxTrigger.offsetParent !== null) {
    lightboxTrigger.focus({ preventScroll: true });
  }
}

function stepPhotoLightbox(direction) {
  if (lightboxPhotos.length < 2) return;
  lightboxIndex =
    (lightboxIndex + direction + lightboxPhotos.length) % lightboxPhotos.length;
  renderPhotoLightbox();
}

function undoPhotoClassification() {
  const pending = lastPhotoClassification;
  if (!pending) return;
  lastPhotoClassification = null;
  pending.photo.categoryId = pending.previousCategoryId;

  if (isViewerOpen) {
    if (!stackPhotos.some((photo) => photo.id === pending.photo.id)) {
      stackPhotos.unshift(pending.photo);
    }
    if (!viewerBasePhotos.some((photo) => photo.id === pending.photo.id)) {
      viewerBasePhotos.unshift(pending.photo);
    }
    if (!viewerPhotos.some((photo) => photo.id === pending.photo.id)) {
      viewerPhotos.unshift(pending.photo);
    }
    viewerMode = "classify";
    const previousCategory = pending.previousCategoryId
      ? getCategoryById(pending.previousCategoryId)
      : null;
    activeTagParentId = previousCategory
      ? previousCategory.parentId || previousCategory.id
      : null;
    viewerSubcategoryId =
      previousCategory?.parentId ? previousCategory.id : null;
    renderStack();
  }

  updateAppSummary();
  renderInsights();
  showToast("已撤销分类");
}

function undoLastPhotoDeletion() {
  const pending = lastDeletedPhoto;
  if (!pending) return;
  lastDeletedPhoto = null;

  if (!photos.some((photo) => photo.id === pending.photo.id)) {
    photos.splice(Math.min(pending.index, photos.length), 0, pending.photo);
  }
  if (
    !pending.photo.isSample &&
    !sessionPhotos.some((photo) => photo.id === pending.photo.id)
  ) {
    sessionPhotos.push(pending.photo);
  }
  if (pending.wasFavorite) {
    favoritePhotoIds.add(pending.photo.id);
    saveFavoritePhotoIds();
  }

  if (isViewerOpen) {
    if (!viewerBasePhotos.some((photo) => photo.id === pending.photo.id)) {
      viewerBasePhotos.unshift(pending.photo);
    }
    if (!viewerPhotos.some((photo) => photo.id === pending.photo.id)) {
      viewerPhotos.unshift(pending.photo);
    }
    stackPhotos = [...viewerBasePhotos];
    renderStack();
  }

  updateAppSummary();
  renderInsights();
  showToast(`已恢复「${photoCaption(pending.photo)}」`);
}

function finishStackSwipe(photoId, direction) {
  const photo = photos.find((item) => item.id === photoId);
  if (!photo) return;

  if (direction === "right") {
    favoritePhotoIds.add(photoId);
    saveFavoritePhotoIds();
    showToast(`已收藏「${photoCaption(photo)}」`);
  } else {
    const deletedIndex = photos.findIndex((item) => item.id === photoId);
    lastDeletedPhoto = {
      photo,
      index: deletedIndex,
      wasFavorite: favoritePhotoIds.has(photoId),
    };
    photos = photos.filter((item) => item.id !== photoId);
    sessionPhotos = sessionPhotos.filter((item) => item.id !== photoId);
    viewerBasePhotos = viewerBasePhotos.filter((item) => item.id !== photoId);
    viewerPhotos = viewerPhotos.filter((item) => item.id !== photoId);
    favoritePhotoIds.delete(photoId);
    saveFavoritePhotoIds();
    updateAppSummary();
    renderInsights();
    showToast(`已删除「${photoCaption(photo)}」`, {
      label: "撤销",
      duration: 12000,
      onClick: undoLastPhotoDeletion,
      onExpire: () => {
        lastDeletedPhoto = null;
      },
    });
  }

  stackPhotos = stackPhotos.filter((item) => item.id !== photoId);
  renderStack();
}

function shuffleViewer() {
  stackPhotos = shuffledCopy(viewerBasePhotos);
  renderStack();
  spawnPhotoBurst();
  showToast("回忆已重新洗牌");
}

function getColorBreakdown() {
  const classifiedPhotos = photos.filter((photo) => photo.categoryId);
  const total = Math.max(1, classifiedPhotos.length);
  const counts = Object.fromEntries(colorFamilies.map((family) => [family.key, 0]));
  classifiedPhotos.forEach((photo) => {
    const key = colorFamilies.some((family) => family.key === photo.colorFamily)
      ? photo.colorFamily
      : "gray";
    counts[key] += 1;
  });

  const breakdown = colorFamilies
    .map((family) => {
      const items = classifiedPhotos.filter((photo) => {
        const key = colorFamilies.some((option) => option.key === photo.colorFamily)
          ? photo.colorFamily
          : "gray";
        return key === family.key;
      });
      return {
        ...family,
        items,
        count: counts[family.key],
        percent: Math.round((counts[family.key] / total) * 100),
      };
    })
    .filter((family) => family.count > 0)
    .sort((a, b) => b.count - a.count);

  if (breakdown.length) {
    const allocated = breakdown.reduce((sum, family) => sum + family.percent, 0);
    breakdown[0].percent += 100 - allocated;
  }

  return breakdown;
}

function getCategoryBreakdown() {
  const classifiedPhotos = photos.filter((photo) => photo.categoryId);
  const total = Math.max(1, classifiedPhotos.length);
  const breakdown = getRootCategories()
    .map((category) => {
      const items = getPhotosForCategory(category.id).filter(
        (photo) => photo.categoryId,
      );
      const children = getChildCategories(category.id)
        .map((child) => {
          const childItems = classifiedPhotos.filter(
            (photo) => photo.categoryId === child.id,
          );
          return {
            ...child,
            items: childItems,
            count: childItems.length,
            percent: Math.round((childItems.length / total) * 100),
          };
        })
        .filter((child) => child.count > 0);
      return {
        ...category,
        items,
        children,
        count: items.length,
        percent: Math.round((items.length / total) * 100),
      };
    })
    .filter((category) => category.count > 0)
    .sort((a, b) => b.count - a.count);

  const allocated = breakdown.reduce((sum, category) => sum + category.percent, 0);
  if (breakdown.length) breakdown[0].percent += 100 - allocated;
  return breakdown;
}

function getCategoryChartData() {
  return getCategoryBreakdown()
    .map((category) => ({
      key: category.id,
      name: category.name,
      color: category.color,
      count: category.count,
      percent: category.percent,
    }));
}

function getOrientationCounts() {
  const counts = { portrait: 0, landscape: 0, square: 0 };
  photos.forEach((photo, index) => {
    if (photo.orientation) {
      counts[photo.orientation] += 1;
      return;
    }
    counts[index % 5 === 0 ? "landscape" : index % 7 === 0 ? "square" : "portrait"] += 1;
  });
  return counts;
}

function getFanWedgeClip(startPercent, endPercent) {
  const outerPoints = [];
  const innerPoints = [];
  const steps = Math.max(4, Math.ceil((endPercent - startPercent) * 0.36));
  for (let step = 0; step <= steps; step += 1) {
    const percent =
      startPercent + ((endPercent - startPercent) * step) / steps;
    const angle = (percent / 100) * Math.PI * 2 - Math.PI / 2;
    outerPoints.push(
      `${(50 + Math.cos(angle) * 50).toFixed(2)}% ${(50 + Math.sin(angle) * 50).toFixed(2)}%`,
    );
    innerPoints.push(
      `${(50 + Math.cos(angle) * 31).toFixed(2)}% ${(50 + Math.sin(angle) * 31).toFixed(2)}%`,
    );
  }
  return `polygon(${[...outerPoints, ...innerPoints.reverse()].join(", ")})`;
}

function getColorChartMarkup(breakdown, mode) {
  if (!breakdown.length) {
    return '<div class="chart-empty-state">还没有已分类照片</div>';
  }
  const leadingColor = breakdown[0];
  const legend = `
    <div class="color-chart-legend">
      ${breakdown
        .map(
          (family) => `
            <span class="color-legend-item">
              <i style="--accent-color:${family.color}" aria-hidden="true"></i>
              <span>${family.name}</span>
              <strong>${family.percent}%</strong>
            </span>
          `,
        )
        .join("")}
    </div>
  `;

  if (mode === "fan") {
    let cursor = 0;
    const stops = breakdown.map((family) => {
      const start = cursor;
      cursor += family.percent;
      return `${family.color} ${start}% ${cursor}%`;
    });
    cursor = 0;
    const fanSegments = breakdown
      .map((family, index) => {
        const start = cursor;
        cursor += family.percent;
        return `
          <button
            class="color-chart-part color-fan-segment"
            type="button"
            data-chart-part="${family.key}"
            data-color-name="${family.name}"
            data-color="${family.color}"
            data-photo-count="${family.count}"
            aria-label="${family.name}，${family.percent}%，${family.count} 张照片"
            style="--fan-index:${index};clip-path:${getFanWedgeClip(start, cursor)}"
          ></button>
        `;
      })
      .join("");
    return `
      <div class="color-fan-layout">
        <div
          class="color-fan-chart"
          style="background:conic-gradient(${stops.join(",")})"
          role="group"
          aria-label="${breakdown
            .map((family) => `${family.name}占${family.percent}%`)
            .join("，")}"
        >
          ${fanSegments}
          <span class="color-fan-center">
            <strong>${leadingColor.percent}%</strong>
            <small>${leadingColor.name}</small>
          </span>
        </div>
        ${legend}
        <span class="chart-hover-tip" aria-live="polite"></span>
      </div>
    `;
  }

  return `
    <div class="color-bar-layout">
      <div class="color-stacked-bar" role="group" aria-label="色彩占比条形图">
        ${breakdown
          .map(
            (family) => `
              <button
                class="color-chart-part color-stacked-segment"
                type="button"
                data-chart-part="${family.key}"
                data-color-name="${family.name}"
                data-color="${family.color}"
                data-photo-count="${family.count}"
                aria-label="${family.name}，${family.percent}%，${family.count} 张照片"
                style="--segment-width:${family.percent}%;--accent-color:${family.color}"
              ></button>
            `,
          )
          .join("")}
      </div>
      ${legend}
      <span class="chart-hover-tip" aria-live="polite"></span>
    </div>
  `;
}

function renderComposition() {
  const classifiedPhotos = photos.filter((photo) => photo.categoryId);
  const categoryBreakdown = getCategoryBreakdown();
  const leadingCategory = categoryBreakdown[0] || null;
  const categoryChartData = getCategoryChartData();
  const colorBreakdown = getColorBreakdown();
  const leadingColor = colorBreakdown[0] || { name: "暂无", percent: 0 };
  const collage = classifiedPhotos.slice(0, 3);

  compositionContent.innerHTML = `
    <article class="content-card content-card--hero">
      <p class="card-label">A HANDFUL OF LIGHT</p>
      <div class="composition-collage" data-label="${classifiedPhotos.length} FRAME(S)">
        ${collage
          .map(
            (photo) => `
              <button
                class="collage-photo"
                type="button"
                data-photo-id="${photo.id}"
                aria-label="打开${getAccessibleName(photo)}"
              >
                <img src="${photo.src}" alt="拼贴照片" decoding="async" />
              </button>
            `,
          )
          .join("")}
      </div>
    </article>
    <div class="stats-grid">
      <article class="content-card stat-card">
        <p class="card-label">MOMENTS</p>
        <strong class="stat-number">${classifiedPhotos.length}</strong>
        <p class="stat-caption">张已分类照片</p>
      </article>
      <article class="content-card stat-card">
        <p class="card-label">MOST LOVED</p>
        <strong class="stat-number">${leadingCategory ? leadingCategory.percent : 0}${leadingCategory ? '<span style="font-size:15px;letter-spacing:0">%</span>' : ""}</strong>
        <p class="stat-caption">${leadingCategory ? `${leadingCategory.name}最常出现` : "还没有已分类照片"}</p>
      </article>
    </div>
    <details class="content-card ratio-card color-details category-details">
      <summary class="color-details-summary">
        <span class="color-details-title">
          <span class="ratio-heading">
            <span>
              <span class="card-label">COLLECTION STORY</span>
              <span class="color-details-heading">分类构成</span>
            </span>
            <span class="details-cue">
              <span class="details-cue-label">展开详情</span>
              <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-chevron"></use></svg>
            </span>
          </span>
          <span class="color-summary">
            ${
              leadingCategory
                ? `${leadingCategory.name}最多，占 ${leadingCategory.percent}%`
                : "还没有已分类照片"
            }
          </span>
        </span>
        <span class="collapsed-color-row" aria-hidden="true">
          ${categoryBreakdown
            .map(
              (category) =>
                `<span class="collapsed-color-dot" style="--accent-color:${category.color}"></span>`,
            )
            .join("")}
        </span>
      </summary>
      <div class="color-details-content">
        <div class="color-chart-toolbar">
          <span class="card-label">CATEGORY MAP</span>
          <div class="color-view-switch" role="group" aria-label="切换分类图表">
            <button
              type="button"
              data-category-chart="bars"
              class="${categoryChartMode === "bars" ? "is-active" : ""}"
              aria-pressed="${categoryChartMode === "bars"}"
            >条形图</button>
            <button
              type="button"
              data-category-chart="fan"
              class="${categoryChartMode === "fan" ? "is-active" : ""}"
              aria-pressed="${categoryChartMode === "fan"}"
            >扇形图</button>
          </div>
        </div>
        <div class="color-chart-view" id="categoryChartView">
          ${getColorChartMarkup(categoryChartData, categoryChartMode)}
        </div>
        <div class="color-report category-report">
          ${categoryBreakdown
            .map(
              (category) => `
                <article
                  class="color-family category-family"
                  style="--accent-color:${category.color}"
                  data-category-id="${category.id}"
                >
                  <button
                    class="color-family-open"
                    type="button"
                    data-category-open="${category.id}"
                    aria-label="查看${category.name}分类的全部${category.count}张照片"
                  >
                    <span class="color-family-head">
                      <span class="color-dot" aria-hidden="true"></span>
                      <span class="color-name">${category.name}</span>
                      <span class="color-open-label">${category.count} 张</span>
                      <span class="color-percent">${category.percent}%</span>
                    </span>
                    <span class="color-track" aria-hidden="true">
                      <span class="color-bar" style="--ratio:${category.percent}%"></span>
                    </span>
                  </button>
                  <span class="color-previews">
                    ${category.items
                      .slice(0, 4)
                      .map(
                        (photo) => `
                          <button
                            class="color-preview-button"
                            type="button"
                            data-photo-id="${photo.id}"
                            aria-label="打开${getAccessibleName(photo)}"
                          >
                            <img
                              class="color-preview-thumb"
                              src="${photo.src}"
                              alt=""
                              loading="lazy"
                            />
                          </button>
                        `,
                      )
                      .join("")}
                    ${
                      category.count > 4
                        ? `<button
                            class="color-preview-more"
                            type="button"
                            data-category-open="${category.id}"
                            aria-label="查看剩余${category.count - 4}张${category.name}照片"
                          >+${category.count - 4}</button>`
                        : ""
                    }
                    ${
                      category.count === 0
                        ? '<span class="category-empty">暂无照片</span>'
                        : ""
                    }
                  </span>
                  ${
                    category.children.length
                      ? `<span class="category-subcategories">
                          ${category.children
                            .map(
                              (child) => `
                                <button
                                  class="category-subcategory"
                                  type="button"
                                  data-category-open="${child.id}"
                                  style="--accent-color:${child.color}"
                                >
                                  <i aria-hidden="true"></i>
                                  <span>${child.name}</span>
                                  <small>${child.count}</small>
                                </button>
                              `,
                            )
                            .join("")}
                        </span>`
                      : ""
                  }
                </article>
              `,
            )
            .join("")}
        </div>
        <p class="color-note">点分类标题查看全部照片，点缩略图直接打开单张照片。</p>
      </div>
    </details>
    <details class="content-card ratio-card color-details">
      <summary class="color-details-summary">
        <span class="color-details-title">
          <span class="ratio-heading">
            <span>
              <span class="card-label">COLOR STORY</span>
              <span class="color-details-heading">色彩构成</span>
            </span>
            <span class="details-cue">
              <span class="details-cue-label">展开详情</span>
              <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-chevron"></use></svg>
            </span>
          </span>
          <span class="color-summary">
            ${leadingColor.name}出现最多，占 ${leadingColor.percent}%
          </span>
        </span>
        <span class="collapsed-color-row" aria-hidden="true">
          ${colorBreakdown
            .slice(0, 5)
            .map(
              (family) =>
                `<span class="collapsed-color-dot" style="--accent-color:${family.color}"></span>`,
            )
            .join("")}
        </span>
      </summary>
      <div class="color-details-content">
        <div class="color-chart-toolbar">
          <span class="card-label">COLOR MAP</span>
          <div class="color-view-switch" role="group" aria-label="切换色彩图表">
            <button
              type="button"
              data-color-chart="bars"
              class="${colorChartMode === "bars" ? "is-active" : ""}"
              aria-pressed="${colorChartMode === "bars"}"
            >条形图</button>
            <button
              type="button"
              data-color-chart="fan"
              class="${colorChartMode === "fan" ? "is-active" : ""}"
              aria-pressed="${colorChartMode === "fan"}"
            >扇形图</button>
          </div>
        </div>
        <div class="color-chart-view" id="colorChartView">
          ${getColorChartMarkup(colorBreakdown, colorChartMode)}
        </div>
        <div class="color-report">
          ${colorBreakdown
            .map(
              (family) => `
                <article
                  class="color-family"
                  style="--accent-color:${family.color}"
                  data-color-key="${family.key}"
                >
                  <span class="color-tooltip" aria-hidden="true">${family.count} 张照片</span>
                  <button
                    class="color-family-open"
                    type="button"
                    data-color-open="${family.key}"
                    aria-label="查看全部 ${family.count} 张${family.name}照片"
                  >
                    <span class="color-family-head">
                      <span class="color-dot" aria-hidden="true"></span>
                      <span class="color-name">${family.name}</span>
                      <span class="color-open-label">查看全部</span>
                      <span class="color-percent">${family.percent}%</span>
                    </span>
                    <span class="color-track" aria-hidden="true">
                      <span class="color-bar" style="--ratio:${family.percent}%"></span>
                    </span>
                  </button>
                  <span class="color-previews">
                    ${family.items
                      .slice(0, 4)
                      .map(
                        (photo) => `
                          <button
                            class="color-preview-button"
                            type="button"
                            data-photo-id="${photo.id}"
                            aria-label="打开${getAccessibleName(photo)}"
                          >
                            <img
                              class="color-preview-thumb"
                              src="${photo.src}"
                              alt=""
                              loading="lazy"
                            />
                          </button>
                        `,
                      )
                      .join("")}
                    ${
                      family.count > 4
                        ? `<button
                            class="color-preview-more"
                            type="button"
                            data-color-open="${family.key}"
                            aria-label="查看剩余 ${family.count - 4} 张${family.name}照片"
                          >+${family.count - 4}</button>`
                        : ""
                    }
                  </span>
                </article>
              `,
            )
            .join("")}
        </div>
        <p class="color-note">点颜色标题查看该颜色的全部照片，点缩略图直接打开单张照片。</p>
      </div>
    </details>
  `;
}

function getReportAnchor() {
  if (!photos.length) return new Date();
  return [...photos]
    .map((photo) => photo.date)
    .sort((a, b) => b.getTime() - a.getTime())[0];
}

function getPeriodRange(type, anchor) {
  const year = anchor.getFullYear();
  const month = anchor.getMonth();
  const day = anchor.getDate();
  if (type === "month") {
    return {
      start: new Date(year, month, 1),
      end: new Date(year, month + 1, 1),
      previousStart: new Date(year, month - 1, 1),
      previousEnd: new Date(year, month, 1),
      label: `${year}年${month + 1}月`,
      previousLabel: "上月",
      storyLabel: "MONTHLY STORY",
    };
  }
  if (type === "day") {
    return {
      start: new Date(year, month, day),
      end: new Date(year, month, day + 1),
      previousStart: new Date(year, month, day - 1),
      previousEnd: new Date(year, month, day),
      label: `${year}年${month + 1}月${day}日`,
      previousLabel: "前一天",
      storyLabel: "DAILY STORY",
    };
  }
  return {
    start: new Date(year, 0, 1),
    end: new Date(year + 1, 0, 1),
    previousStart: new Date(year - 1, 0, 1),
    previousEnd: new Date(year, 0, 1),
    label: `${year}年`,
    previousLabel: "去年",
    storyLabel: "ANNUAL STORY",
  };
}

function photosInRange(start, end) {
  return photos.filter((photo) => photo.date >= start && photo.date < end);
}

function getRootCategoryForPhoto(photo) {
  let category = getCategoryById(photo.categoryId);
  while (category?.parentId) category = getCategoryById(category.parentId);
  return category || null;
}

function getReportCategoryIcon(category) {
  const root = category?.parentId
    ? getCategoryById(category.parentId)
    : category;
  if (root?.id === "animals") return "icon-paw";
  if (root?.id === "category-2") return "icon-bowl";
  if (root?.id === "category-3") return "icon-sky";
  if (root?.id === "category-5") return "icon-heart";
  return "icon-sparkle";
}

function summarizeTopCategory(items) {
  const groups = getRootCategories()
    .map((category) => ({
      category,
      photos: items.filter(
        (photo) => getRootCategoryForPhoto(photo)?.id === category.id,
      ),
    }))
    .sort((a, b) => b.photos.length - a.photos.length);
  const top = groups[0];
  if (top?.photos.length) {
    return {
      ...top,
      name: top.category.name,
      color: top.category.color,
      count: top.photos.length,
      share: items.length
        ? Math.round((top.photos.length / items.length) * 100)
        : 0,
    };
  }

  const unclassified = items.filter((photo) => !getRootCategoryForPhoto(photo));
  if (!unclassified.length) return null;
  return {
    category: null,
    photos: unclassified,
    name: "尚未分类",
    color: "#99949d",
    count: unclassified.length,
    share: 100,
  };
}

function findPeakGroup(items, granularity) {
  const groups = new Map();
  items.forEach((photo) => {
    const key =
      granularity === "month"
        ? `${photo.date.getFullYear()}-${photo.date.getMonth()}`
        : `${photo.date.getFullYear()}-${photo.date.getMonth()}-${photo.date.getDate()}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(photo);
  });

  const entries = [...groups.values()]
    .map((groupPhotos) => ({
      photos: groupPhotos,
      count: groupPhotos.length,
      date: groupPhotos[0].date,
      topCategory: summarizeTopCategory(groupPhotos),
    }))
    .sort((a, b) => b.count - a.count || b.date.getTime() - a.date.getTime());
  const peak = entries[0];
  if (!peak) return null;
  return {
    ...peak,
    label:
      granularity === "month"
        ? `${peak.date.getMonth() + 1}月`
        : `${peak.date.getMonth() + 1}月${peak.date.getDate()}日`,
    shortLabel:
      granularity === "month"
        ? String(peak.date.getMonth() + 1).padStart(2, "0")
        : String(peak.date.getDate()).padStart(2, "0"),
  };
}

function findFavoriteTime(items) {
  const buckets = Array.from({ length: 12 }, (_, index) => ({
    startHour: index * 2,
    photos: [],
  }));
  items.forEach((photo) => {
    buckets[Math.floor(photo.date.getHours() / 2)].photos.push(photo);
  });
  const peak = [...buckets].sort(
    (a, b) =>
      b.photos.length - a.photos.length ||
      a.startHour - b.startHour,
  )[0];
  if (!peak?.photos.length) return null;

  const periodNames = {
    0: "深夜",
    2: "凌晨",
    4: "清晨",
    6: "早晨",
    8: "上午",
    10: "上午",
    12: "午间",
    14: "下午",
    16: "下午",
    18: "傍晚",
    20: "夜晚",
    22: "深夜",
  };
  const start = String(peak.startHour).padStart(2, "0");
  const end = String(peak.startHour + 2).padStart(2, "0");
  return {
    ...peak,
    name: periodNames[peak.startHour],
    rangeLabel: `${start}:00–${end}:00`,
    count: peak.photos.length,
    share: Math.round((peak.photos.length / Math.max(1, items.length)) * 100),
    topCategory: summarizeTopCategory(peak.photos),
  };
}

function getReportViewModel(type) {
  const anchor = getReportAnchor();
  const range = getPeriodRange(type, anchor);
  const currentPhotos = photosInRange(range.start, range.end);
  const previousPhotos = photosInRange(range.previousStart, range.previousEnd);
  const total = Math.max(1, photos.length);
  const categoryCounts = getRootCategories()
    .map((category) => ({
      category,
      photos: currentPhotos.filter(
        (photo) => getRootCategoryForPhoto(photo)?.id === category.id,
      ),
    }))
    .sort((a, b) => b.photos.length - a.photos.length);
  const topCategory = summarizeTopCategory(currentPhotos);
  const subcategoryCounts = categories
    .filter((category) => category.parentId)
    .map((category) => ({
      category,
      photos: currentPhotos.filter((photo) => photo.categoryId === category.id),
    }))
    .sort((a, b) => b.photos.length - a.photos.length);
  const topSubcategory = subcategoryCounts[0]?.photos.length
    ? subcategoryCounts[0]
    : null;
  const difference = currentPhotos.length - previousPhotos.length;
  const share = Math.round((currentPhotos.length / total) * 100);
  const favoritePhotos = currentPhotos.filter((photo) =>
    favoritePhotoIds.has(photo.id),
  );
  const cityCounts = Object.entries(
    currentPhotos.reduce((counts, photo) => {
      if (!photo.city) return counts;
      counts[photo.city] = (counts[photo.city] || 0) + 1;
      return counts;
    }, {}),
  )
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "zh-CN"));
  const latestPhoto = [...currentPhotos].sort(
    (a, b) => b.date.getTime() - a.date.getTime(),
  )[0] || null;

  return {
    ...range,
    anchor,
    currentPhotos,
    previousPhotos,
    topCategory,
    topSubcategory,
    categoryCounts,
    subcategoryCounts,
    peakMonth: findPeakGroup(currentPhotos, "month"),
    peakDay: findPeakGroup(currentPhotos, "day"),
    favoriteTime: findFavoriteTime(currentPhotos),
    difference,
    share,
    favoritePhotos,
    favoriteCount: favoritePhotos.length,
    usageDuration: getUsageDuration(range.start, range.end),
    cityCounts,
    cityCount: cityCounts.length,
    locatedPhotos: currentPhotos.filter((photo) => photo.city).length,
    latestPhoto,
  };
}

function reportPeriodSwitchMarkup() {
  return `
    <div class="report-period-switch" role="group" aria-label="报告周期">
      <button type="button" data-report-period="year" class="${reportPeriod === "year" ? "is-active" : ""}">年度</button>
      <button type="button" data-report-period="month" class="${reportPeriod === "month" ? "is-active" : ""}">月度</button>
      <button type="button" data-report-period="day" class="${reportPeriod === "day" ? "is-active" : ""}">日度</button>
    </div>
  `;
}

function comparisonText(difference, previousLabel) {
  if (difference > 0) return `比${previousLabel}多拍了 ${difference} 张照片`;
  if (difference < 0) return `比${previousLabel}少拍了 ${Math.abs(difference)} 张照片`;
  return `和${previousLabel}拍的一样多`;
}

function reportPhotosMarkup(items, fallbackPhotos = []) {
  const source = items.length ? items : fallbackPhotos;
  if (!source.length) return `<span class="report-empty-art" aria-hidden="true">✦</span>`;
  return source
    .slice(0, 3)
    .map(
      (photo, index) => `
        <button
          class="report-photo"
          type="button"
          data-report-photo="${photo.id}"
          style="--photo-index:${index}"
          aria-label="打开${getAccessibleName(photo)}"
        >
          <img src="${photo.src}" alt="" decoding="async" />
        </button>
      `,
    )
    .join("");
}

function getReportStepCount() {
  if (reportPeriod === "year") return 7;
  if (reportPeriod === "month") return 4;
  return 3;
}

function reportActionsMarkup() {
  return "";
}

function formatPhotoMoment(date) {
  return `${date.getMonth() + 1}月${date.getDate()}日 · ${String(
    date.getHours(),
  ).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
}

function reportFavoriteTimeMarkup(data, stepCount) {
  const slot = data.favoriteTime;
  const top = slot?.topCategory;
  const startDegrees = slot ? (slot.startHour / 24) * 360 : 0;
  const endDegrees = slot ? ((slot.startHour + 2) / 24) * 360 : 0;
  return `
    <div class="report-stage">
      <div class="report-topline">
        ${reportPeriodSwitchMarkup()}
        <div class="report-progress" aria-label="报告进度">
          ${Array.from({ length: stepCount }, (_, index) =>
            `<span class="${index === reportStep ? "is-active" : ""}"></span>`,
          ).join("")}
        </div>
      </div>
      <article class="report-chapter report-favorite-time" style="--report-accent:${top?.color || "#a5a1a8"};--time-start:${startDegrees}deg;--time-end:${endDegrees}deg">
        <p class="card-label">CHAPTER 04 · YOUR FAVORITE HOUR</p>
        <div class="report-clock" aria-hidden="true">
          <span>${slot?.name || "暂无"}</span>
          <strong>${slot?.rangeLabel || "--:--"}</strong>
          <small>${slot?.count || 0} FRAMES</small>
        </div>
        <h3>一天里，你最喜欢在<br><strong>${slot?.name || "某个时刻"}</strong>拍照</h3>
        <p class="report-chapter-copy">
          ${
            slot
              ? `最常按下快门的时间段是 <strong>${slot.rangeLabel}</strong>，共 <strong>${slot.count}</strong> 张，占 ${data.label}照片的 <strong>${slot.share}%</strong>。`
              : "这个时间范围里还没有带时间的照片。"
          }
        </p>
        <div class="report-time-photos">
          ${reportPhotosMarkup(slot?.photos || [], data.currentPhotos)}
        </div>
        ${
          top
            ? `<div class="report-category-highlight">
                <span class="report-category-highlight-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#${getReportCategoryIcon(top.category)}"></use></svg>
                </span>
                <span>
                  <small>这个时段拍得最多</small>
                  <strong>${top.name}</strong>
                  <em>${top.count} 张 · ${top.share}%</em>
                </span>
              </div>`
            : ""
        }
        ${reportActionsMarkup(
          reportStep === stepCount - 1,
          "继续看这一年的数字",
        )}
      </article>
    </div>
  `;
}

function reportInsightsMarkup(data, stepCount) {
  const latest = data.latestPhoto;
  const latestCategory = getRootCategoryForPhoto(latest)?.name || "尚未分类";
  const latestCity = latest?.city || "未记录城市";
  const cityPills = data.cityCounts.length
    ? data.cityCounts
        .map(
          (city) =>
            `<span><strong>${city.name}</strong><small>${city.count} 张</small></span>`,
        )
        .join("")
    : `<span class="is-empty">这些照片暂时没有位置信息</span>`;

  return `
    <div class="report-stage">
      <div class="report-topline">
        ${reportPeriodSwitchMarkup()}
        <div class="report-progress" aria-label="报告进度">
          ${Array.from({ length: stepCount }, (_, index) =>
            `<span class="${index === reportStep ? "is-active" : ""}"></span>`,
          ).join("")}
        </div>
      </div>
      <article class="report-chapter report-insights" style="--report-accent:${latest ? getRootCategoryForPhoto(latest)?.color || "#a5a1a8" : "#a5a1a8"}">
        <p class="card-label">CHAPTER 05 · YOUR YEAR IN NUMBERS</p>
        <h3>这一年的拾光，<br>还藏在 <strong>这些小事</strong> 里</h3>
        <div class="report-insight-grid">
          <article>
            <span class="report-insight-icon">
              <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-heart"></use></svg>
            </span>
            <strong>${data.favoriteCount}</strong>
            <small>张照片被收藏</small>
          </article>
          <article>
            <span class="report-insight-icon report-insight-icon--clock" aria-hidden="true">
              <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"></circle><path d="M12 7.5V12l3 2"></path></svg>
            </span>
            <strong>${formatUsageDuration(data.usageDuration)}</strong>
            <small>使用拾光的时间</small>
          </article>
          <article>
            <span class="report-insight-icon report-insight-icon--pin" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M12 21s6-5.1 6-11a6 6 0 1 0-12 0c0 5.9 6 11 6 11Z"></path><circle cx="12" cy="10" r="2.2"></circle></svg>
            </span>
            <strong>${data.cityCount}</strong>
            <small>座城市留下足迹</small>
          </article>
        </div>
        <div class="report-city-strip" aria-label="照片所在城市">
          ${cityPills}
        </div>
        <p class="report-chapter-copy report-location-copy">
          ${data.locatedPhotos
            ? `其中 <strong>${data.locatedPhotos}</strong> 张照片带着位置信息，替你记住了走过的路。`
            : "照片位置会随着拍摄信息一起，慢慢拼成你的地图。"}
        </p>
        ${
          latest
            ? `
              <button class="report-latest" type="button" data-report-photo="${latest.id}" aria-label="打开本报告最后一次拍摄的照片">
                <img src="${latest.src}" alt="" decoding="async" />
                <span>
                  <small>LAST FRAME · ${formatPhotoMoment(latest.date)}</small>
                  <strong>最后一刻，你拍下了「${latestCategory}」</strong>
                  <em>${latestCity}</em>
                </span>
                <i aria-hidden="true">↗</i>
              </button>
            `
            : `<div class="report-latest is-empty">这个时间范围里还没有照片。</div>`
        }
        ${reportActionsMarkup(
          reportStep === stepCount - 1,
          "继续看最热闹的月份",
        )}
      </article>
    </div>
  `;
}

function reportPeakMarkup(peak, unitName, stepCount, nextLabel = "继续看") {
  const top = peak?.topCategory;
  const chapterNumber = String(reportStep + 1).padStart(2, "0");
  const categoryName = top?.name || "尚未分类";
  const categoryCount = top?.count || 0;
  const categoryShare = top?.share || 0;
  const scope =
    reportPeriod === "year"
      ? "今年"
      : reportPeriod === "month"
        ? "这个月"
        : "这一天";
  return `
    <div class="report-stage">
      <div class="report-topline">
        ${reportPeriodSwitchMarkup()}
        <div class="report-progress" aria-label="报告进度">
          ${Array.from({ length: stepCount }, (_, index) =>
            `<span class="${index === reportStep ? "is-active" : ""}"></span>`,
          ).join("")}
        </div>
      </div>
      <article class="report-chapter report-peak" style="--report-accent:${top?.color || "#9b969d"}">
        <p class="card-label">CHAPTER ${chapterNumber} · MOST PHOTOGRAPHED ${unitName === "月" ? "MONTH" : "DAY"}</p>
        <div class="report-time-art" aria-hidden="true">
          <span>${unitName}</span>
          <strong>${peak?.shortLabel || "--"}</strong>
          <small>${peak?.count || 0} FRAMES</small>
        </div>
        <h3>${peak ? peak.label : "暂无"}，
          <br>是你${scope}记录最多的${unitName}</h3>
        <p class="report-chapter-copy">
          足足拍了 <strong>${peak?.count || 0}</strong> 张照片。
        </p>
        <div class="report-category-highlight">
          <span class="report-category-highlight-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#${getReportCategoryIcon(top?.category)}"></use></svg>
          </span>
          <span>
            <small>其中占比最多</small>
            <strong>${categoryName}</strong>
            <em>${categoryCount} 张 · ${categoryShare}%</em>
          </span>
        </div>
        ${reportActionsMarkup(reportStep === stepCount - 1, nextLabel)}
      </article>
    </div>
  `;
}

function reportAnnualCoverMarkup(data, stepCount) {
  const coverPhotos = ANNUAL_COVER_PHOTO_IDS.map((photoId) =>
    bundledSamplePhotos.find((photo) => photo.id === photoId),
  ).filter(Boolean);
  return `
    <div class="report-stage">
      <div class="report-topline">
        ${reportPeriodSwitchMarkup()}
        <div class="report-progress" aria-label="报告进度">
          ${Array.from({ length: stepCount }, (_, index) =>
            `<span class="${index === reportStep ? "is-active" : ""}"></span>`,
          ).join("")}
        </div>
      </div>
      <article class="report-chapter report-annual-cover">
        <button class="annual-cover-open" type="button" data-report-open-cover aria-label="点击查看你的 2026 年度报告">
          <span class="annual-cover-collage" aria-hidden="true">
            ${coverPhotos
              .map(
                (photo, index) => `
                  <span class="annual-cover-photo" style="--cover-photo-index:${index}">
                    <img src="${photo.src}" alt="" decoding="async" />
                    <small>${photo.sourceCategory}</small>
                  </span>
                `,
              )
              .join("")}
          </span>
          <span class="annual-cover-copy">
            <small>MY PRIVATE YEARBOOK · ${data.label}</small>
            <strong>2026</strong>
            <span>点击查看你的 2026 <i aria-hidden="true">↗</i></span>
            <em>${data.currentPhotos.length} 张照片 · ${data.cityCount} 座城市</em>
          </span>
        </button>
      </article>
    </div>
  `;
}

function renderReportStep(data) {
  const periodName = { year: "年度", month: "月度", day: "日度" }[reportPeriod];
  const comparison = comparisonText(data.difference, data.previousLabel);
  const top = data.topCategory;
  const topSub = data.topSubcategory;
  const topCategoryName = top?.name || "尚未分类";
  const topCategoryCount = top?.count || 0;
  const topCategoryShare = top?.share || 0;
  const topSubName = topSub?.category?.name || "还没有子分类";
  const topSubCount = topSub?.photos.length || 0;
  const topSubShare = data.currentPhotos.length
    ? Math.round((topSubCount / data.currentPhotos.length) * 100)
    : 0;
  const accent = top?.color || top?.category?.color || "#a5a1a8";
  const subAccent = topSub?.category.color || accent;
  const stepCount = getReportStepCount();

  const progress = `
    <div class="report-progress" aria-label="报告进度">
      ${Array.from({ length: stepCount }, (_, index) => index)
        .map(
          (index) =>
            `<span class="${index === reportStep ? "is-active" : ""}"></span>`,
        )
        .join("")}
    </div>
  `;

  if (reportStep === 0) {
    if (reportPeriod === "year") {
      return reportAnnualCoverMarkup(data, stepCount);
    }
    return `
      <div class="report-stage">
        <div class="report-topline">
          ${reportPeriodSwitchMarkup()}
          ${progress}
        </div>
        <article class="report-chapter report-cover" style="--report-accent:${accent}">
          <div class="report-cover-art">
            ${reportPhotosMarkup(data.currentPhotos)}
          </div>
          <p class="card-label">${data.storyLabel} · ${data.label}</p>
          <h3>${periodName}报告，<br>你拍下了 <strong>${data.currentPhotos.length}</strong> 张照片</h3>
          <p class="report-comparison">${comparison}</p>
          <div class="report-summary-row">
            <span><strong>${Math.abs(data.difference)}</strong><small>${data.difference >= 0 ? "同比增加" : "同比减少"}</small></span>
            <span><strong>${data.share}%</strong><small>占全部照片</small></span>
          </div>
        </article>
      </div>
    `;
  }

  if (reportStep === 1) {
    return `
      <div class="report-stage">
        <div class="report-topline">
          ${reportPeriodSwitchMarkup()}
          ${progress}
        </div>
        <article class="report-chapter" style="--report-accent:${accent}">
          <p class="card-label">CHAPTER 02 · FAVORITE CATEGORY</p>
          <div class="report-category-art">
            <span class="report-category-icon">
              <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#${getReportCategoryIcon(top?.category)}"></use></svg>
            </span>
            <div class="report-category-photos">
              ${reportPhotosMarkup(top?.photos || [], data.currentPhotos)}
            </div>
          </div>
          <h3>你拍得最多的是<br><strong>${topCategoryName}</strong></h3>
          <p class="report-chapter-copy">
            共 <strong>${topCategoryCount}</strong> 张，占 ${data.label}照片的
            <strong>${topCategoryShare}%</strong>。
          </p>
          ${
            data.currentPhotos.length - topCategoryCount > 0
              ? `<p class="report-side-note">还有 ${data.currentPhotos.length - topCategoryCount} 张照片尚未分类。</p>`
              : ""
          }
        </article>
      </div>
    `;
  }

  if (reportStep === 2) {
    return `
      <div class="report-stage">
      <div class="report-topline">
        ${reportPeriodSwitchMarkup()}
        ${progress}
      </div>
      <article class="report-chapter" style="--report-accent:${subAccent}">
        <p class="card-label">CHAPTER 03 · FAVORITE MOMENT</p>
        <div class="report-category-art">
          <span class="report-category-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#${getReportCategoryIcon(topSub?.category || top?.category)}"></use></svg>
          </span>
          <div class="report-category-photos">
            ${reportPhotosMarkup(topSub?.photos || [], data.currentPhotos)}
          </div>
        </div>
        <h3>其中最多的子分类是<br><strong>${topSubName}</strong></h3>
        <p class="report-chapter-copy">
          共 <strong>${topSubCount}</strong> 张，占 ${data.label}照片的
          <strong>${topSubShare}%</strong>。
        </p>
        ${reportActionsMarkup(
          reportStep === stepCount - 1,
          reportPeriod === "year"
            ? "继续看你偏爱的时刻"
            : "继续看照片最多的一天",
        )}
      </article>
      </div>
    `;
  }

  if (reportStep === 3) {
    if (reportPeriod === "year") {
      return reportFavoriteTimeMarkup(data, stepCount);
    }
    return reportPeakMarkup(data.peakDay, "日", stepCount);
  }

  if (reportStep === 4) {
    if (reportPeriod === "year") {
      return reportInsightsMarkup(data, stepCount);
    }
  }

  if (reportStep === 5) {
    return reportPeakMarkup(
      data.peakMonth,
      "月",
      stepCount,
      "继续看照片最多的一天",
    );
  }

  return reportPeakMarkup(data.peakDay, "日", stepCount);
}

function decorateReportMarkup(markup) {
  const openTagMatch = markup.match(/<article class="report-chapter[^"]*"[^>]*>/);
  if (!openTagMatch) return markup;
  const openIndex = openTagMatch.index + openTagMatch[0].length;
  const closeIndex = markup.lastIndexOf("</article>");
  if (closeIndex < openIndex) return markup;

  const decorations = `
    <span class="report-rings" aria-hidden="true">
      ${Array.from({ length: 5 }, () => "<i></i>").join("")}
    </span>
    <span class="report-sticker report-sticker--star-one" aria-hidden="true">✦</span>
    <span class="report-sticker report-sticker--star-two" aria-hidden="true">✧</span>
    <span class="report-flip-shadow" aria-hidden="true"></span>
    <span class="report-flip-sheen" aria-hidden="true"></span>
    <span class="report-page-hint" aria-hidden="true">FLIP <b>↗</b></span>
  `;

  return `${markup.slice(0, openIndex)}${decorations}${markup.slice(
    openIndex,
    closeIndex,
  )}${markup.slice(closeIndex)}`;
}

function renderReportPageAtStep(data, step) {
  const currentStep = reportStep;
  reportStep = step;
  const markup = decorateReportMarkup(renderReportStep(data));
  reportStep = currentStep;
  return markup;
}

function getReportChapterMarkup(markup) {
  const start = markup.search(/<article class="report-chapter[^"]*"[^>]*>/);
  const end = markup.lastIndexOf("</article>");
  return start >= 0 && end >= start ? markup.slice(start, end + 10) : "";
}

function renderReport() {
  const data = getReportViewModel(reportPeriod);
  const stepCount = getReportStepCount();
  const pages = Array.from({ length: stepCount }, (_, step) =>
    renderReportPageAtStep(data, step),
  );
  const activePage = pages[reportStep];
  const chapterStart = activePage.search(
    /<article class="report-chapter[^"]*"[^>]*>/,
  );
  const chapterEnd = activePage.lastIndexOf("</article>") + 10;
  if (chapterStart < 0) {
    reportContent.innerHTML = activePage;
    return;
  }

  const sheets = pages
    .map((page, index) => {
      const chapter = getReportChapterMarkup(page);
      const depth = (index - reportStep + stepCount) % stepCount;
      return `
        <div
          class="report-sheet ${depth === 0 ? "is-current" : ""}"
          data-report-sheet="${index}"
          style="--sheet-depth:${depth};z-index:${20 - depth}"
          aria-hidden="${depth === 0 ? "false" : "true"}"
        >
          ${chapter}
        </div>
      `;
    })
    .join("");

  reportContent.innerHTML = `${activePage.slice(0, chapterStart)}
    <div class="report-paper-stack">
      ${sheets}
    </div>
    ${activePage.slice(chapterEnd)}`;
  syncReportSheetState();
  window.requestAnimationFrame(() => {
    const stack = reportContent.querySelector(".report-paper-stack");
    if (!stack) return;
    const pageHeights = [...stack.querySelectorAll(".report-sheet")].map(
      (sheet) => sheet.getBoundingClientRect().height,
    );
    stack.style.minHeight = `${Math.max(475, ...pageHeights) + 16}px`;
  });
}

function syncReportSheetState() {
  const sheets = [...reportContent.querySelectorAll("[data-report-sheet]")];
  const count = sheets.length;
  reportContent
    .querySelector(".report-paper-stack")
    ?.classList.remove("is-turning");
  sheets.forEach((sheet, index) => {
    const depth = (index - reportStep + count) % count;
    sheet.style.setProperty("--sheet-depth", depth);
    sheet.style.zIndex = String(20 - depth);
    sheet.classList.toggle("is-current", depth === 0);
    sheet.classList.remove("is-revealed");
    sheet.setAttribute("aria-hidden", depth === 0 ? "false" : "true");
  });
  reportContent
    .querySelectorAll(".report-progress span")
    .forEach((marker, index) => {
      marker.classList.toggle("is-active", index === reportStep);
    });
}

function turnReportPage(chapter, alreadyDragged = false) {
  if (!chapter) return;
  suppressReportClick = true;
  const hasNextStep = reportStep < getReportStepCount() - 1;
  const nextStep = hasNextStep ? reportStep + 1 : 0;
  const page = reportContent.closest(".page");
  const scrollTop = page?.scrollTop || 0;
  const nextSheet = reportContent.querySelector(
    `[data-report-sheet="${nextStep}"]`,
  );
  chapter.closest(".report-paper-stack")?.classList.add("is-turning");
  nextSheet?.classList.add("is-revealed");
  chapter.style.transformOrigin = "left center";
  chapter.style.willChange = "transform, opacity";
  chapter.style.setProperty("--flip-shade", "0.82");
  if (!alreadyDragged) void chapter.offsetWidth;
  chapter.style.transition =
    "transform 620ms cubic-bezier(.25,.46,.45,.94), opacity 420ms ease";
  chapter.style.transform = "rotateY(-82deg)";
  chapter.style.opacity = "0.18";

  window.setTimeout(() => {
    chapter.style.transition = "";
    chapter.style.transform = "";
    chapter.style.opacity = "";
    chapter.style.filter = "";
    chapter.style.willChange = "";
    chapter.style.setProperty("--flip-shade", "0");
    reportStep = nextStep;
    syncReportSheetState();
    if (page) {
      page.scrollTop = scrollTop;
      window.requestAnimationFrame(() => {
        if (activePage === "report") page.scrollTop = scrollTop;
      });
    }
    window.setTimeout(() => {
      suppressReportClick = false;
    }, 120);
  }, 620);
}

function getTimelineGroups(items) {
  const groups = new Map();
  items.forEach((photo) => {
    const year = photo.date.getFullYear();
    const month = photo.date.getMonth();
    const day = photo.date.getDate();
    const key =
      timelineScale === "year"
        ? `${year}`
        : timelineScale === "month"
          ? `${year}-${month}`
          : `${year}-${month}-${day}`;
    if (!groups.has(key)) {
      groups.set(key, {
        key,
        date: photo.date,
        photos: [],
      });
    }
    groups.get(key).photos.push(photo);
  });

  return [...groups.values()]
    .sort((a, b) => b.date.getTime() - a.date.getTime())
    .map((group) => {
      const year = group.date.getFullYear();
      const month = group.date.getMonth() + 1;
      const day = group.date.getDate();
      return {
        ...group,
        photos: group.photos.sort((a, b) => b.date.getTime() - a.date.getTime()),
        label:
          timelineScale === "year"
            ? `${year}年`
            : timelineScale === "month"
              ? `${year}年${month}月`
              : `${year}年${month}月${day}日`,
        major:
          timelineScale === "year"
            ? String(year)
            : timelineScale === "month"
              ? String(month).padStart(2, "0")
              : String(day).padStart(2, "0"),
        minor:
          timelineScale === "year"
            ? "YEAR"
            : timelineScale === "month"
              ? `${year} · MONTH`
              : `${year}.${String(month).padStart(2, "0")}`,
      };
    });
}

function getTimelineCategoryPhotos() {
  if (timelineSubcategoryId) {
    return photos.filter((photo) => photo.categoryId === timelineSubcategoryId);
  }
  return timelineCategoryId ? getPhotosForCategory(timelineCategoryId) : photos;
}

function getTimelinePhotoStackKey(group) {
  return [
    timelineCategoryId || "all",
    timelineSubcategoryId || "all",
    timelineScale,
    group.key,
  ].join("|");
}

function getTimelinePhotoIndex(group) {
  const key = getTimelinePhotoStackKey(group);
  const savedIndex = timelinePhotoIndices.get(key) || 0;
  return Math.min(Math.max(0, savedIndex), Math.max(0, group.photos.length - 1));
}

function getTimelinePhotoStackMarkup(group, index, side) {
  const currentIndex = getTimelinePhotoIndex(group);
  const currentPhoto = group.photos[currentIndex];
  const layerCount = Math.min(3, group.photos.length);
  const layers = Array.from({ length: layerCount }, (_, depth) => {
    const photo = group.photos[(currentIndex + depth) % group.photos.length];
    return `
      <span class="timeline-photo-layer ${depth === 0 ? "is-top" : ""}" style="--layer:${depth}" aria-hidden="${depth ? "true" : "false"}">
        <img src="${photo.src}" alt="${depth ? "" : getAccessibleName(currentPhoto)}" ${depth ? 'loading="lazy"' : ""} decoding="async" />
      </span>
    `;
  }).reverse().join("");

  return `
    <button
      class="timeline-sample timeline-photo-stack timeline-sample--${side}"
      type="button"
      data-timeline-node="${index}"
      data-timeline-stack="${index}"
      aria-label="查看${group.label}的全部${group.photos.length}张照片；当前第${currentIndex + 1}张，左滑查看下一张，右滑查看上一张"
    >
      ${layers}
      <span class="timeline-stack-count">${currentIndex + 1} / ${group.photos.length}</span>
    </button>
  `;
}

function stepTimelinePhotoStack(groupIndex, direction) {
  const group = timelineGroups[groupIndex];
  if (!group || group.photos.length < 2) return false;
  const key = getTimelinePhotoStackKey(group);
  const currentIndex = getTimelinePhotoIndex(group);
  const nextIndex =
    (currentIndex + direction + group.photos.length) % group.photos.length;
  timelinePhotoIndices.set(key, nextIndex);
  const stack = timelineContent.querySelector(
    `[data-timeline-stack="${groupIndex}"]`,
  );
  if (stack) {
    stack.outerHTML = getTimelinePhotoStackMarkup(
      group,
      groupIndex,
      groupIndex % 2 === 0 ? "left" : "right",
    );
  }
  return true;
}

function renderTimeline() {
  const categoryPhotos = getTimelineCategoryPhotos();
  const groups = getTimelineGroups(categoryPhotos);
  const selectedCategory = getCategoryById(timelineCategoryId);
  const childCategories = timelineCategoryId
    ? getChildCategories(timelineCategoryId)
    : [];
  timelineGroups = groups;

  timelineContent.innerHTML = `
    <div class="timeline-workspace">
      <div class="timeline-controls">
        <div class="timeline-scale" role="group" aria-label="时间线刻度">
          <button type="button" data-timeline-scale="year" class="${timelineScale === "year" ? "is-active" : ""}">年</button>
          <button type="button" data-timeline-scale="month" class="${timelineScale === "month" ? "is-active" : ""}">月</button>
          <button type="button" data-timeline-scale="day" class="${timelineScale === "day" ? "is-active" : ""}">日</button>
        </div>
        <span class="timeline-total">${categoryPhotos.length} 张</span>
      </div>

      <div class="timeline-category-list" role="group" aria-label="时间线分类">
        ${getRootCategories()
          .map((category) => {
            const items = getPhotosForCategory(category.id);
            const cover = items[0];
            return `
              <button
                type="button"
                class="timeline-category ${timelineCategoryId === category.id ? "is-active" : ""}"
                data-timeline-category="${category.id}"
                aria-pressed="${timelineCategoryId === category.id}"
                style="--accent-color:${category.color}"
              >
                <span class="timeline-category-image">
                  ${
                    cover
                      ? `<img src="${cover.src}" alt="" loading="lazy" decoding="async" />`
                      : `<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#${getReportCategoryIcon(category)}"></use></svg>`
                  }
                </span>
                <span>${category.name}</span>
                <small>${items.length}</small>
              </button>
            `;
          })
          .join("")}
      </div>

      ${
        childCategories.length
          ? `<div class="timeline-subcategory-list" role="group" aria-label="子分类">
              <button
                class="${!timelineSubcategoryId ? "is-active" : ""}"
                type="button"
                data-timeline-subcategory=""
              >全部</button>
              ${childCategories
                .map(
                  (child) => `
                    <button
                      class="${timelineSubcategoryId === child.id ? "is-active" : ""}"
                      type="button"
                      data-timeline-subcategory="${child.id}"
                    >${child.name}</button>
                  `,
                )
                .join("")}
            </div>`
          : ""
      }

      <div class="timeline-axis" aria-label="${selectedCategory?.name || "分类"}时间线">
        ${groups.length
          ? groups
              .map((group, index) => {
                const isLeft = index % 2 === 0;
                const entry = getTimelineEntry(timelineScale, group.key);
                const photoMarkup = getTimelinePhotoStackMarkup(
                  group,
                  index,
                  isLeft ? "left" : "right",
                );
                const dateMarkup = `
                  <div class="timeline-date-cell timeline-date-cell--${isLeft ? "right" : "left"}">
                    <button
                      class="timeline-date"
                      type="button"
                      data-timeline-node="${index}"
                      aria-label="查看${group.label}的全部${group.photos.length}张照片"
                    >
                      <strong>${group.major}</strong>
                      <small>${group.minor}</small>
                    </button>
                    ${
                      entry
                        ? `<button
                            class="timeline-memory"
                            type="button"
                            data-timeline-edit="${index}"
                            aria-label="编辑${group.label}的心情或事件"
                          >
                            <span>${escapeHtml(entry.mood || "记录")}</span>
                            <p>${escapeHtml(entry.text || "这一刻，被轻轻记下。")}</p>
                          </button>`
                        : ""
                    }
                  </div>
                `;
                return `
                  <article class="timeline-row ${isLeft ? "timeline-row--left" : "timeline-row--right"}">
                    ${isLeft ? photoMarkup : dateMarkup}
                    <button
                      class="timeline-add ${entry ? "has-entry" : ""}"
                      type="button"
                      data-timeline-add="${index}"
                      aria-label="记录${group.label}的心情或事件"
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-plus"></use></svg>
                      <small>${entry ? "已记录" : "记录"}</small>
                    </button>
                    ${isLeft ? dateMarkup : photoMarkup}
                  </article>
                `;
              })
              .join("")
          : `<div class="timeline-empty">
              <strong>这个分类还没有照片</strong>
              <p>去相册把照片归入这个分类后，时间线会自动出现。</p>
            </div>`}
      </div>
    </div>
  `;
}

function renderInsights() {
  renderComposition();
  renderReport();
  renderTimeline();
}

function updateNavWater(targetButton) {
  const navRect = navGlass.getBoundingClientRect();
  const buttonRect = targetButton.getBoundingClientRect();
  const layoutScale = appShell.getBoundingClientRect().width / 390;
  navWater.style.left = `${(buttonRect.left - navRect.left) / layoutScale}px`;
  navWater.style.width = `${buttonRect.width / layoutScale}px`;
}

function createNavRipple(button, event) {
  const rect = button.getBoundingClientRect();
  const ripple = document.createElement("span");
  ripple.className = "nav-ripple";
  ripple.style.setProperty(
    "--ripple-x",
    `${(event?.clientX ?? rect.left + rect.width / 2) - rect.left}px`,
  );
  ripple.style.setProperty(
    "--ripple-y",
    `${(event?.clientY ?? rect.top + rect.height / 2) - rect.top}px`,
  );
  button.append(ripple);
  window.setTimeout(() => ripple.remove(), 650);
}

function setActivePage(target) {
  activePage = target;
  document.querySelectorAll(".page").forEach((page) => {
    const isActive = page.dataset.page === target;
    page.classList.toggle("is-active", isActive);
    page.hidden = !isActive;
    if (isActive && page.dataset.page !== "album") page.scrollTop = 0;
  });
  navItems.forEach((item) => {
    const isActive = item.dataset.target === target;
    item.classList.toggle("is-active", isActive);
    if (isActive) {
      item.setAttribute("aria-current", "page");
    } else {
      item.removeAttribute("aria-current");
    }
  });

  const activeButton = navItems.find((item) => item.dataset.target === target);
  updateNavWater(activeButton);
  if (target === "composition") renderComposition();
  if (target === "report") {
    reportStep = 0;
    renderReport();
  }
  if (target === "timeline") renderTimeline();
}

function restartAutoShuffle() {
  window.clearInterval(autoShuffleTimer);
  autoShuffleTimer = null;
  if (autoShuffleInput.checked && photos.length > 1) {
    autoShuffleTimer = window.setInterval(() => {
      if (activePage === "album" && !isViewerOpen) updateCover(null, true);
    }, 7000);
  }
}

function setFloatSpeed(speed) {
  const durations = { slow: "6.4s", medium: "4.2s", fast: "2.7s" };
  appShell.style.setProperty("--float-duration", durations[speed] || durations.medium);
  speedControl.querySelectorAll("button").forEach((button) => {
    button.classList.toggle("is-selected", button.dataset.speed === speed);
  });
}

function getSavedFontSize() {
  try {
    const saved = window.localStorage.getItem("catchlight-font-size-v2");
    return ["small", "medium", "large"].includes(saved) ? saved : "large";
  } catch {
    return "large";
  }
}

function setFontSize(size, announce = false) {
  const nextSize = ["small", "medium", "large"].includes(size) ? size : "large";
  phoneViewport.classList.remove(
    "is-font-small",
    "is-font-medium",
    "is-font-large",
  );
  phoneViewport.classList.add(`is-font-${nextSize}`);
  fontSizeControl.querySelectorAll("button").forEach((button) => {
    button.classList.toggle("is-selected", button.dataset.fontSize === nextSize);
  });
  try {
    window.localStorage.setItem("catchlight-font-size-v2", nextSize);
  } catch {
    // Browsers can disable storage in private modes.
  }
  if (announce) {
    const labels = { small: "小", medium: "中", large: "大" };
    showToast(`字体大小：${labels[nextSize]}`);
  }
}

function updatePhoneScale() {
  phoneViewport.classList.add("is-phone-fill");
  phoneViewport.classList.remove("is-compact-preview");
  phoneViewport.classList.remove("is-scrollable-preview");
  const isMobilePortrait =
    phoneViewport.clientWidth <= 600 &&
    phoneViewport.clientHeight >= phoneViewport.clientWidth * 1.1;
  phoneViewport.classList.toggle("is-mobile-fullscreen", isMobilePortrait);

  const scale = isMobilePortrait
    ? 1
    : Math.min(
        phoneViewport.clientWidth / 390,
        phoneViewport.clientHeight / 844,
        1,
      );
  appShell.style.setProperty("--phone-scale", scale.toFixed(4));
}

function showChartHoverTip(target, event = null) {
  const chartView = target.closest(".color-chart-view");
  const tip = chartView?.querySelector(".chart-hover-tip");
  if (!tip) return;

  const layoutScale = appShell.getBoundingClientRect().width / 390;
  const viewRect = chartView.getBoundingClientRect();
  const targetRect = target.getBoundingClientRect();
  const clientX = event?.clientX ?? targetRect.left + targetRect.width / 2;
  const clientY = event?.clientY ?? targetRect.top + targetRect.height / 2;
  const x = (clientX - viewRect.left) / layoutScale;
  const y = (clientY - viewRect.top) / layoutScale;
  const width = viewRect.width / layoutScale;

  tip.innerHTML = `
    <i style="background:${target.dataset.color}"></i>
    <span>${target.dataset.colorName}</span>
    <strong>${target.dataset.photoCount} 张照片</strong>
  `;
  tip.style.left = `${Math.min(Math.max(x, 51), Math.max(51, width - 51))}px`;
  tip.style.top = `${Math.max(7, y - 33)}px`;
  tip.classList.add("is-visible");
}

function hideChartHoverTip(target) {
  target
    .closest(".color-chart-view")
    ?.querySelector(".chart-hover-tip")
    ?.classList.remove("is-visible");
}

function openCategoryCreator(parentId = null) {
  categoryParentId = parentId || null;
  categoryNameInput.value = "";
  const parent = categoryParentId ? getCategoryById(categoryParentId) : null;
  categorySheetTitle.textContent = parent ? "增加子分类" : "增加分类";
  categorySheetDescription.textContent = parent
    ? `新子分类会归入「${parent.name}」，之后点击它即可把当前照片归入该子分类。`
    : "新分类会出现在相册底栏和“构成”页，之后点击它即可把当前照片归入该分类。";
  openSheet(categorySheet);
  window.setTimeout(() => categoryNameInput.focus({ preventScroll: true }), 60);
}

function createCategory(name) {
  const trimmedName = name.trim();
  if (!trimmedName) {
    showToast("先给新分类起一个名字");
    return;
  }
  if (categories.some((category) => category.name === trimmedName)) {
    showToast("这个分类已经存在");
    return;
  }

  const category = {
    id: `custom-category-${Date.now()}-${customCategorySequence++}`,
    name: trimmedName.slice(0, 6),
    color: categoryColors[categories.length % categoryColors.length],
    parentId: categoryParentId,
    isDefault: false,
  };
  categories.push(category);
  lastCategoryAddition = category;
  viewerMode = "classify";
  activeTagParentId = category.parentId || category.id;
  viewerSubcategoryId = category.parentId ? category.id : null;
  renderInsights();
  renderStack();
  closeSheet(categorySheet);
  showToast(`已新增「${category.name}」`, {
    label: "撤销",
    duration: 12000,
    onClick: undoCategoryAddition,
    onExpire: () => {
      lastCategoryAddition = null;
    },
  });
}

function undoCategoryAddition() {
  const pending = lastCategoryAddition;
  if (!pending) return;
  lastCategoryAddition = null;
  const removedIds = new Set([pending.id]);
  categories
    .filter((category) => category.parentId === pending.id)
    .forEach((category) => removedIds.add(category.id));
  categories = categories.filter((category) => !removedIds.has(category.id));

  photos.forEach((photo) => {
    if (removedIds.has(photo.categoryId)) photo.categoryId = null;
  });
  if (removedIds.has(viewerCategoryId)) {
    viewerCategoryId = null;
    viewerSubcategoryId = null;
  }
  if (removedIds.has(activeTagParentId)) activeTagParentId = null;

  if (isViewerOpen) {
    const pendingPhotos = photos.filter((photo) => !photo.categoryId);
    if (viewerMode === "classify") {
      const missingPhotos = pendingPhotos.filter(
        (photo) => !stackPhotos.some((item) => item.id === photo.id),
      );
      stackPhotos = [...missingPhotos, ...stackPhotos];
      viewerBasePhotos = [...stackPhotos];
      viewerPhotos = [...stackPhotos];
    }
    renderStack();
  }
  updateAppSummary();
  renderInsights();
  showToast(`已撤销新增「${pending.name}」`);
}

function openCategoryContextMenu(categoryId, clientX, clientY) {
  const category = getCategoryById(categoryId);
  if (!category) return;
  contextCategoryId = category.parentId || category.id;
  const appRect = appShell.getBoundingClientRect();
  const layoutScale = appRect.width / 390;
  const x = (clientX - appRect.left) / layoutScale;
  const y = (clientY - appRect.top) / layoutScale;
  categoryContextMenu.hidden = false;
  categoryContextMenu.style.left = `${Math.max(9, Math.min(x, 245))}px`;
  categoryContextMenu.style.top = `${Math.max(9, Math.min(y, 790))}px`;
}

function closeCategoryContextMenu() {
  categoryContextMenu.hidden = true;
  contextCategoryId = null;
}

function bindEvents() {
  albumButton.addEventListener("click", () => openUnclassifiedAlbum(albumButton));
  closeViewerButton.addEventListener("click", closeViewer);
  viewerShuffleButton.addEventListener("click", shuffleViewer);
  viewerAllButton.addEventListener("click", showUnclassifiedDeck);
  addCategoryButton.addEventListener("click", () => openCategoryCreator(null));
  viewerCategoryStrip.addEventListener("click", (event) => {
    const categoryButton = event.target.closest("[data-viewer-category]");
    if (categoryButton) selectViewerCategory(categoryButton.dataset.viewerCategory);
  });
  viewerSubcategoryBar.addEventListener("click", (event) => {
    const subcategoryButton = event.target.closest("[data-viewer-subcategory]");
    if (subcategoryButton) {
      selectViewerSubcategory(
        subcategoryButton.dataset.viewerSubcategory || null,
      );
    }
  });
  viewerCategoryStrip.addEventListener("contextmenu", (event) => {
    const categoryButton = event.target.closest("[data-viewer-category]");
    if (!categoryButton) return;
    event.preventDefault();
    openCategoryContextMenu(
      categoryButton.dataset.viewerCategory,
      event.clientX,
      event.clientY,
    );
  });
  addSubcategoryButton.addEventListener("click", () => {
    const parentId = contextCategoryId;
    closeCategoryContextMenu();
    openCategoryCreator(parentId);
  });
  categoryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    createCategory(categoryNameInput.value);
  });
  closeLightboxButton.addEventListener("click", closePhotoLightbox);
  previousPhotoButton.addEventListener("click", () => stepPhotoLightbox(-1));
  nextPhotoButton.addEventListener("click", () => stepPhotoLightbox(1));
  photoLightbox
    .querySelector("[data-close-lightbox]")
    .addEventListener("click", closePhotoLightbox);
  addPhotosButton.addEventListener("click", () => photoInput.click());
  resetPhotosButton.addEventListener("click", resetPhotos);
  photoInput.addEventListener("change", (event) => {
    importFiles(event.target.files);
    event.target.value = "";
  });

  navItems.forEach((item) => {
    item.addEventListener("click", (event) => {
      if (isViewerOpen) closeViewer();
      createNavRipple(item, event);
      setActivePage(item.dataset.target);
    });
  });

  speedControl.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-speed]");
    if (!button) return;
    setFloatSpeed(button.dataset.speed);
    showToast(`浮动速度：${button.textContent}`);
  });

  fontSizeControl.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-font-size]");
    if (!button) return;
    setFontSize(button.dataset.fontSize, true);
  });

  reportContent.addEventListener("click", (event) => {
    if (suppressReportClick) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    const periodButton = event.target.closest("[data-report-period]");
    if (periodButton) {
      reportPeriod = periodButton.dataset.reportPeriod;
      reportStep = 0;
      renderReport();
      const page = reportContent.closest(".page");
      if (page) page.scrollTop = 0;
      return;
    }

    const nextButton = event.target.closest("[data-report-next]");
    if (nextButton) {
      reportStep = Math.min(getReportStepCount() - 1, reportStep + 1);
      renderReport();
      const page = reportContent.closest(".page");
      if (page) page.scrollTop = 0;
      return;
    }

    const restartButton = event.target.closest("[data-report-restart]");
    if (restartButton) {
      reportStep = 0;
      renderReport();
      const page = reportContent.closest(".page");
      if (page) page.scrollTop = 0;
      return;
    }

    const coverOpenButton = event.target.closest("[data-report-open-cover]");
    if (coverOpenButton) {
      turnReportPage(coverOpenButton.closest(".report-chapter"));
      return;
    }

    const reportPhoto = event.target.closest("[data-report-photo]");
    if (reportPhoto) {
      openPhotoLightbox(reportPhoto.dataset.reportPhoto, photos, reportPhoto);
      return;
    }

    const chapter = event.target.closest(".report-chapter");
    const interactive = event.target.closest(
      "button, a, input, textarea, select, summary, label",
    );
    if (chapter && !interactive) {
      const bounds = chapter.getBoundingClientRect();
      if (event.clientX >= bounds.left + bounds.width * 0.68) {
        turnReportPage(chapter);
        return;
      }
    }

    const reportCategory = event.target.closest("[data-report-category]");
    if (!reportCategory) return;
    const category = getCategoryById(reportCategory.dataset.reportCategory);
    if (!category) return;
    const categoryPhotos = getPhotosForCategory(category.id);
    if (!categoryPhotos.length) {
      showToast(`${category.name}分类还没有照片`);
      return;
    }
    openViewer(
      categoryPhotos,
      `${category.name}的回忆`,
      `${category.name}分类`,
      reportCategory,
      { categoryId: category.id, skipOpening: true },
    );
  });

  reportContent.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const chapter = event.target.closest(".report-chapter");
    if (!chapter) return;
    reportSwipeDrag = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      deltaX: 0,
      deltaY: 0,
      chapter,
      horizontal: false,
    };
  });

  reportContent.addEventListener("pointermove", (event) => {
    const drag = reportSwipeDrag;
    if (!drag || drag.pointerId !== event.pointerId) return;
    drag.deltaX = event.clientX - drag.startX;
    drag.deltaY = event.clientY - drag.startY;
    if (
      !drag.horizontal &&
      Math.abs(drag.deltaX) > 9 &&
      Math.abs(drag.deltaX) > Math.abs(drag.deltaY) * 1.15
    ) {
      drag.horizontal = true;
      drag.chapter.classList.add("is-page-dragging");
      drag.chapter
        .closest(".report-paper-stack")
        ?.classList.add("is-turning");
      const nextStep =
        reportStep < getReportStepCount() - 1 ? reportStep + 1 : 0;
      reportContent
        .querySelector(`[data-report-sheet="${nextStep}"]`)
        ?.classList.add("is-revealed");
      drag.chapter.style.transformOrigin = "left center";
      drag.chapter.style.willChange = "transform, opacity";
      reportContent.setPointerCapture?.(event.pointerId);
    }
    if (!drag.horizontal) return;
    event.preventDefault();
    const offset = Math.min(0, drag.deltaX);
    const angle = Math.max(-62, offset / 4.2);
    const progress = Math.abs(angle) / 82;
    drag.chapter.style.transform = `rotateY(${angle.toFixed(2)}deg)`;
    drag.chapter.style.setProperty(
      "--flip-shade",
      Math.min(0.82, progress * 1.15).toFixed(3),
    );
    drag.chapter.style.opacity = String(
      Math.max(0.58, 1 - progress * 0.62),
    );
  });

  const finishReportSwipe = (event, cancelled = false) => {
    const drag = reportSwipeDrag;
    if (!drag || drag.pointerId !== event.pointerId) return;
    reportSwipeDrag = null;
    if (!drag.horizontal) return;
    drag.chapter.classList.remove("is-page-dragging");
    const shouldTurn =
      !cancelled &&
      drag.deltaX < -54 &&
      Math.abs(drag.deltaX) > Math.abs(drag.deltaY);
    if (shouldTurn) {
      turnReportPage(drag.chapter, true);
      return;
    }

    suppressReportClick = true;
    drag.chapter.style.transition =
      "transform 320ms cubic-bezier(.55,.055,.675,.19), opacity 240ms ease";
    drag.chapter.style.transform = "";
    drag.chapter.style.opacity = "";
    drag.chapter.style.setProperty("--flip-shade", "0");
    drag.chapter
      .closest(".report-paper-stack")
      ?.classList.remove("is-turning");
    reportContent
      .querySelectorAll(".report-sheet.is-revealed")
      .forEach((sheet) => sheet.classList.remove("is-revealed"));
    window.setTimeout(() => {
      suppressReportClick = false;
      drag.chapter.style.transition = "";
      drag.chapter.style.willChange = "";
    }, 340);
  };

  reportContent.addEventListener("pointerup", (event) => {
    finishReportSwipe(event);
  });

  reportContent.addEventListener("pointercancel", (event) => {
    finishReportSwipe(event, true);
  });

  autoShuffleInput.addEventListener("change", () => {
    restartAutoShuffle();
    showToast(autoShuffleInput.checked ? "已开启随机轮播" : "已暂停随机轮播");
  });

  reducedMotionInput.addEventListener("change", () => {
    appShell.classList.toggle("is-reduced-motion", reducedMotionInput.checked);
    showToast(reducedMotionInput.checked ? "已减弱动态效果" : "已恢复完整动态");
  });

  photoStack.addEventListener("pointerdown", (event) => {
    const card = event.target.closest(".swipe-card.is-top");
    if (!card || event.button !== 0) return;
    swipeDrag = {
      card,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      dx: 0,
      dy: 0,
    };
    card.classList.add("is-dragging");
    card.setPointerCapture?.(event.pointerId);
  });

  photoStack.addEventListener(
    "pointermove",
    (event) => {
      if (!swipeDrag || event.pointerId !== swipeDrag.pointerId) return;
      swipeDrag.dx = event.clientX - swipeDrag.startX;
      swipeDrag.dy = event.clientY - swipeDrag.startY;
      if (Math.abs(swipeDrag.dx) > 4) event.preventDefault();

      const rotation = swipeDrag.dx * 0.045;
      swipeDrag.card.style.transition = "none";
      swipeDrag.card.style.transform = `translate3d(${swipeDrag.dx}px, ${swipeDrag.dy * 0.12}px, 0) rotate(${rotation}deg)`;
      swipeDrag.card.style.opacity = `${Math.max(0.68, 1 - Math.abs(swipeDrag.dx) / 520)}`;
      swipeDrag.card.style.setProperty(
        "--delete-opacity",
        String(Math.min(1, Math.max(0, -swipeDrag.dx / 90))),
      );
      swipeDrag.card.style.setProperty(
        "--favorite-opacity",
        String(Math.min(1, Math.max(0, swipeDrag.dx / 90))),
      );
    },
    { passive: false },
  );

  const finishPointerSwipe = () => {
    if (!swipeDrag) return;
    const { card, dx, pointerId } = swipeDrag;
    const photoId = card.dataset.photoId;
    swipeDrag = null;
    if (card.hasPointerCapture?.(pointerId)) {
      card.releasePointerCapture(pointerId);
    }

    if (Math.abs(dx) >= 70 && !(viewerMode === "browse" && dx > 0)) {
      const direction = dx > 0 ? "right" : "left";
      suppressCardClick = true;
      window.setTimeout(() => {
        suppressCardClick = false;
      }, 500);
      card.style.transition =
        "transform 340ms cubic-bezier(.18,.72,.2,1), opacity 260ms ease";
      card.style.transform = `translate3d(${direction === "right" ? 560 : -560}px, 26px, 0) rotate(${direction === "right" ? 22 : -22}deg)`;
      card.style.opacity = "0";
      window.setTimeout(() => {
        if (viewerMode === "browse") {
          stackPhotos = stackPhotos.filter((photo) => photo.id !== photoId);
          renderStack();
        } else {
          finishStackSwipe(photoId, direction);
        }
      }, 320);
    } else {
      card.style.transition =
        "transform 260ms cubic-bezier(.2,.9,.2,1), opacity 220ms ease";
      card.style.transform = "";
      card.style.opacity = "";
      window.setTimeout(() => {
        card.classList.remove("is-dragging");
        card.style.removeProperty("--delete-opacity");
        card.style.removeProperty("--favorite-opacity");
      }, 250);
    }
  };

  photoStack.addEventListener("pointerup", finishPointerSwipe);
  photoStack.addEventListener("pointercancel", finishPointerSwipe);
  photoStack.addEventListener("click", (event) => {
    if (suppressCardClick) {
      suppressCardClick = false;
      return;
    }
    const card = event.target.closest(".swipe-card.is-top");
    if (!card) return;
    openPhotoLightbox(card.dataset.photoId, stackPhotos, card);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (!categoryContextMenu.hidden) closeCategoryContextMenu();
      else if (!photoLightbox.hidden) closePhotoLightbox();
      else if (!librarySheet.hidden) closeSheet(librarySheet);
      else if (!categorySheet.hidden) closeSheet(categorySheet);
      else if (!settingsSheet.hidden) closeSheet(settingsSheet);
      else if (isViewerOpen) closeViewer();
    }
    if (!photoLightbox.hidden && event.key === "ArrowLeft") {
      event.preventDefault();
      stepPhotoLightbox(-1);
    }
    if (!photoLightbox.hidden && event.key === "ArrowRight") {
      event.preventDefault();
      stepPhotoLightbox(1);
    }
    if (
      activePage === "report" &&
      photoLightbox.hidden &&
      !isViewerOpen &&
      event.key === "ArrowRight"
    ) {
      const chapter = reportContent.querySelector(
        ".report-sheet.is-current > .report-chapter",
      );
      if (chapter) {
        event.preventDefault();
        turnReportPage(chapter);
      }
    }
    if ((event.key === " " || event.key === "Enter") && document.activeElement === albumButton) {
      event.preventDefault();
      openUnclassifiedAlbum(albumButton);
    }
  });

  document.addEventListener("pointerdown", (event) => {
    if (
      !categoryContextMenu.hidden &&
      !event.target.closest("#categoryContextMenu") &&
      !event.target.closest("[data-viewer-category]") &&
      !event.target.closest("[data-category-id]")
    ) {
      closeCategoryContextMenu();
    }
  });

  window.addEventListener("resize", () => {
    updatePhoneScale();
    const button = navItems.find((item) => item.dataset.target === activePage);
    if (button) updateNavWater(button);
  });

  window.visualViewport?.addEventListener("resize", updatePhoneScale);

  timelineContent.addEventListener("click", (event) => {
    if (suppressTimelineClick) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    const scaleButton = event.target.closest("[data-timeline-scale]");
    if (scaleButton) {
      timelineScale = scaleButton.dataset.timelineScale;
      renderTimeline();
      const page = timelineContent.closest(".page");
      if (page) page.scrollTop = 0;
      return;
    }

    const categoryButton = event.target.closest("[data-timeline-category]");
    if (categoryButton) {
      timelineCategoryId = categoryButton.dataset.timelineCategory;
      timelineSubcategoryId = null;
      renderTimeline();
      const page = timelineContent.closest(".page");
      if (page) page.scrollTop = 0;
      return;
    }

    const subcategoryButton = event.target.closest("[data-timeline-subcategory]");
    if (subcategoryButton) {
      timelineSubcategoryId = subcategoryButton.dataset.timelineSubcategory || null;
      renderTimeline();
      const page = timelineContent.closest(".page");
      if (page) page.scrollTop = 0;
      return;
    }

    const addButton = event.target.closest("[data-timeline-add]");
    if (addButton) {
      openTimelineEntryEditor(addButton.dataset.timelineAdd, addButton);
      return;
    }

    const editButton = event.target.closest("[data-timeline-edit]");
    if (editButton) {
      openTimelineEntryEditor(editButton.dataset.timelineEdit, editButton);
      return;
    }

    const nodeButton = event.target.closest("[data-timeline-node]");
    if (!nodeButton) return;
    const group = timelineGroups[Number(nodeButton.dataset.timelineNode)];
    if (!group) return;
    const category =
      getCategoryById(timelineSubcategoryId) ||
      getCategoryById(timelineCategoryId);
    openViewer(
      group.photos,
      `${group.label} · ${category?.name || "回忆"}`,
      `${category?.name || "回忆"} · ${{ year: "年度", month: "月度", day: "日度" }[timelineScale]}刻度`,
      nodeButton,
      {
        categoryId: category?.parentId
          ? category.parentId
          : category?.id || null,
        subcategoryId: category?.parentId ? category.id : null,
        skipOpening: true,
      },
    );
  });

  timelineContent.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const stack = event.target.closest("[data-timeline-stack]");
    if (!stack) return;
    const topLayer = stack.querySelector(".timeline-photo-layer.is-top");
    if (!topLayer) return;
    timelineSwipeDrag = {
      pointerId: event.pointerId,
      stack,
      topLayer,
      groupIndex: Number(stack.dataset.timelineStack),
      startX: event.clientX,
      startY: event.clientY,
      deltaX: 0,
      deltaY: 0,
      horizontal: false,
      frameId: null,
    };
  });

  timelineContent.addEventListener("pointermove", (event) => {
    const drag = timelineSwipeDrag;
    if (!drag || drag.pointerId !== event.pointerId) return;
    drag.deltaX = event.clientX - drag.startX;
    drag.deltaY = event.clientY - drag.startY;
    if (
      !drag.horizontal &&
      Math.abs(drag.deltaX) > 8 &&
      Math.abs(drag.deltaX) > Math.abs(drag.deltaY) * 1.2
    ) {
      drag.horizontal = true;
      drag.stack.classList.add("is-swiping");
      timelineContent.setPointerCapture?.(event.pointerId);
    }
    if (!drag.horizontal) return;
    event.preventDefault();
    if (drag.frameId !== null) return;
    drag.frameId = window.requestAnimationFrame(() => {
      drag.frameId = null;
      if (timelineSwipeDrag !== drag) return;
      const direction = drag.deltaX < 0 ? -1 : 1;
      const flipAmount = Math.min(58, Math.abs(drag.deltaX) * 0.42);
      drag.topLayer.style.setProperty(
        "--stack-drag-x",
        `${Math.max(-42, Math.min(42, drag.deltaX * 0.24)).toFixed(1)}px`,
      );
      drag.topLayer.style.setProperty(
        "--stack-flip-y",
        `${(direction * flipAmount).toFixed(1)}deg`,
      );
      drag.topLayer.style.setProperty(
        "--stack-shade",
        Math.min(0.42, flipAmount / 130).toFixed(3),
      );
      drag.topLayer.style.setProperty(
        "--stack-origin-x",
        direction < 0 ? "0%" : "100%",
      );
    });
  });

  const finishTimelinePhotoSwipe = (event, cancelled = false) => {
    const drag = timelineSwipeDrag;
    if (!drag || drag.pointerId !== event.pointerId) return;
    timelineSwipeDrag = null;
    if (!drag.horizontal) return;
    if (drag.frameId !== null) window.cancelAnimationFrame(drag.frameId);
    suppressTimelineClick = true;
    drag.stack.classList.remove("is-swiping");
    const shouldAdvance =
      !cancelled &&
      Math.abs(drag.deltaX) > 34 &&
      Math.abs(drag.deltaX) > Math.abs(drag.deltaY);
    const group = timelineGroups[drag.groupIndex];
    if (shouldAdvance && group?.photos.length > 1) {
      const direction = drag.deltaX < 0 ? -1 : 1;
      drag.topLayer.style.setProperty(
        "--stack-flip-y",
        `${direction * 88}deg`,
      );
      drag.topLayer.style.setProperty("--stack-shade", "0.46");
      window.setTimeout(() => {
        stepTimelinePhotoStack(drag.groupIndex, direction);
      }, 220);
    } else {
      drag.topLayer.style.setProperty("--stack-drag-x", "0px");
      drag.topLayer.style.setProperty("--stack-flip-y", "0deg");
      drag.topLayer.style.setProperty("--stack-shade", "0");
    }
    window.setTimeout(() => {
      suppressTimelineClick = false;
    }, shouldAdvance ? 320 : 180);
  };

  timelineContent.addEventListener("pointerup", (event) => {
    finishTimelinePhotoSwipe(event);
  });

  timelineContent.addEventListener("pointercancel", (event) => {
    finishTimelinePhotoSwipe(event, true);
  });

  compositionContent.addEventListener("pointerover", (event) => {
    const chartPart = event.target.closest("[data-chart-part]");
    if (chartPart) showChartHoverTip(chartPart, event);
  });

  compositionContent.addEventListener("pointerout", (event) => {
    const chartPart = event.target.closest("[data-chart-part]");
    if (!chartPart) return;
    if (event.relatedTarget?.closest?.("[data-chart-part]")) return;
    hideChartHoverTip(chartPart);
  });

  compositionContent.addEventListener("focusin", (event) => {
    const chartPart = event.target.closest("[data-chart-part]");
    if (chartPart) showChartHoverTip(chartPart);
  });

  compositionContent.addEventListener("focusout", (event) => {
    const chartPart = event.target.closest("[data-chart-part]");
    if (chartPart) hideChartHoverTip(chartPart);
  });

  compositionContent.addEventListener("click", (event) => {
    const categoryChartButton = event.target.closest("[data-category-chart]");
    if (categoryChartButton) {
      categoryChartMode =
        categoryChartButton.dataset.categoryChart === "fan" ? "fan" : "bars";
      const chartView = compositionContent.querySelector("#categoryChartView");
      chartView.innerHTML = getColorChartMarkup(
        getCategoryChartData(),
        categoryChartMode,
      );
      compositionContent
        .querySelectorAll("[data-category-chart]")
        .forEach((button) => {
          const isActive =
            button.dataset.categoryChart === categoryChartMode;
          button.classList.toggle("is-active", isActive);
          button.setAttribute("aria-pressed", String(isActive));
        });
      if (
        categoryChartMode !== "fan" &&
        !appShell.classList.contains("is-reduced-motion")
      ) {
        chartView.animate(
          [
            { opacity: 0.2, transform: "translateY(4px) scale(0.985)" },
            { opacity: 1, transform: "translateY(0) scale(1)" },
          ],
          { duration: 300, easing: "cubic-bezier(.2,.8,.2,1)" },
        );
      }
      return;
    }

    const chartButton = event.target.closest("[data-color-chart]");
    if (chartButton) {
      colorChartMode = chartButton.dataset.colorChart === "fan" ? "fan" : "bars";
      const chartView = compositionContent.querySelector("#colorChartView");
      chartView.innerHTML = getColorChartMarkup(
        getColorBreakdown(),
        colorChartMode,
      );
      compositionContent.querySelectorAll("[data-color-chart]").forEach((button) => {
        const isActive = button.dataset.colorChart === colorChartMode;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
      });
      if (
        colorChartMode !== "fan" &&
        !appShell.classList.contains("is-reduced-motion")
      ) {
        chartView.animate(
          [
            { opacity: 0.2, transform: "translateY(4px) scale(0.985)" },
            { opacity: 1, transform: "translateY(0) scale(1)" },
          ],
          { duration: 300, easing: "cubic-bezier(.2,.8,.2,1)" },
        );
      }
      return;
    }

    const photoButton = event.target.closest("[data-photo-id]");
    if (photoButton) {
      const categoryId = photoButton.closest(".category-family")?.dataset.categoryId;
      const category = categoryId
        ? getCategoryBreakdown().find((item) => item.id === categoryId) ||
          getCategoryById(categoryId)
        : null;
      const familyKey = photoButton.closest(".color-family")?.dataset.colorKey;
      const family = familyKey
        ? getColorBreakdown().find((item) => item.key === familyKey)
        : null;
      const sourcePhotos =
        (category
          ? category.parentId
            ? photos.filter((photo) => photo.categoryId === category.id)
            : getPhotosForCategory(category.id)
          : null) ||
        family?.items ||
        photos;
      openPhotoLightbox(photoButton.dataset.photoId, sourcePhotos, photoButton);
      return;
    }

    const categoryButton = event.target.closest("[data-category-open]");
    if (categoryButton) {
      const category =
        getCategoryBreakdown().find(
          (item) => item.id === categoryButton.dataset.categoryOpen,
        ) || getCategoryById(categoryButton.dataset.categoryOpen);
      const parent = category?.parentId ? getCategoryById(category.parentId) : null;
      const categoryPhotos =
        category?.id === "unclassified"
          ? category.items
          : category?.parentId
            ? photos.filter((photo) => photo.categoryId === category.id)
            : getPhotosForCategory(category?.id);
      if (!category || !categoryPhotos.length) {
        showToast(`${category?.name || "这个分类"}还没有照片`);
        return;
      }
      openViewer(
        categoryPhotos,
        parent ? `${parent.name} · ${category.name}` : `${category.name}的回忆`,
        parent ? `${parent.name}·${category.name}` : `${category.name}分类`,
        categoryButton,
        {
          categoryId:
            category.id === "unclassified" ? null : parent?.id || category.id,
          subcategoryId: parent ? category.id : null,
          skipOpening: true,
        },
      );
      return;
    }

    const colorButton = event.target.closest("[data-color-open]");
    if (!colorButton) return;
    const colorKey = colorButton.dataset.colorOpen;
    const family = getColorBreakdown().find(
      (item) => item.key === colorKey,
    );
    if (!family?.items.length) return;
    openViewer(
      family.items,
      `${family.name}色的回忆`,
      `${family.name}主色`,
      colorButton,
      { skipOpening: true },
    );
  });

  compositionContent.addEventListener("contextmenu", (event) => {
    const categoryNode = event.target.closest("[data-category-id]");
    if (!categoryNode) return;
    event.preventDefault();
    const category = getCategoryById(categoryNode.dataset.categoryId);
    if (!category) return;
    openCategoryContextMenu(
      category.parentId || category.id,
      event.clientX,
      event.clientY,
    );
  });

  libraryGrid.addEventListener("click", (event) => {
    const photoButton = event.target.closest("[data-photo-id]");
    if (!photoButton) return;
    openPhotoLightbox(photoButton.dataset.photoId, photos, photoButton);
  });
}

function initialize() {
  setFontSize(getSavedFontSize());
  updatePhoneScale();
  setupSheets();
  setupTimelineEntryEditor();
  bindEvents();
  loadFavoritePhotoIds();
  setupUsageTracking();
  photos.forEach((photo) => {
    if (photo.categoryId && !getCategoryById(photo.categoryId)) {
      photo.categoryId = null;
    }
  });
  updateAppSummary();
  showDefaultCover(false);
  renderInsights();
  restartAutoShuffle();
  setFloatSpeed("medium");
  window.requestAnimationFrame(() => {
    const activeButton = navItems.find((item) => item.dataset.target === "album");
    updateNavWater(activeButton);
  });
}

initialize();
