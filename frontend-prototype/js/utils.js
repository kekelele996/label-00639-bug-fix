/**
 * 心情觉察日记 - 工具函数
 */

// 获取情绪信息
function getMoodInfo(moodId) {
  return MOOD_CATEGORIES.find((m) => m.id === moodId) || MOOD_CATEGORIES[0];
}

// 格式化日期
function formatDate(date, format = "full") {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = d.getMonth() + 1;
  const day = d.getDate();
  const weekdays = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
  const weekday = weekdays[d.getDay()];

  switch (format) {
    case "full":
      return `${year}年${month}月${day}日 ${weekday}`;
    case "short":
      return `${month}月${day}日`;
    case "time":
      return `${d.getHours().toString().padStart(2, "0")}:${d.getMinutes().toString().padStart(2, "0")}`;
    case "weekday":
      return weekday;
    default:
      return `${year}-${month.toString().padStart(2, "0")}-${day.toString().padStart(2, "0")}`;
  }
}

// 判断是否是今天
function isToday(date) {
  const today = new Date();
  const d = new Date(date);
  return today.toDateString() === d.toDateString();
}

// 获取随机正念提示
function getRandomQuote() {
  return MINDFULNESS_QUOTES[
    Math.floor(Math.random() * MINDFULNESS_QUOTES.length)
  ];
}

// 显示 Toast 提示
function showToast(message, duration = 2000) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, duration);
}

// 防抖函数
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// 节流函数
function throttle(func, limit) {
  let inThrottle;
  return function (...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

// 本地存储操作
const Storage = {
  get(key) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (e) {
      console.error("Storage get error:", e);
      return null;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.error("Storage set error:", e);
      return false;
    }
  },

  remove(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (e) {
      console.error("Storage remove error:", e);
      return false;
    }
  },
};

// 主题管理
const ThemeManager = {
  init() {
    const savedTheme = Storage.get("theme") || "light";
    this.setTheme(savedTheme);
  },

  setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    Storage.set("theme", theme);
  },

  toggle() {
    const current = document.documentElement.getAttribute("data-theme");
    const newTheme = current === "dark" ? "light" : "dark";
    this.setTheme(newTheme);
    return newTheme;
  },

  isDark() {
    return document.documentElement.getAttribute("data-theme") === "dark";
  },
};

// 触觉反馈（如果支持）
function hapticFeedback(type = "light") {
  if ("vibrate" in navigator) {
    switch (type) {
      case "light":
        navigator.vibrate(10);
        break;
      case "medium":
        navigator.vibrate(20);
        break;
      case "heavy":
        navigator.vibrate(30);
        break;
    }
  }
}

// 生成唯一ID
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// 计算连续记录天数
function calculateStreak(records) {
  if (!records || records.length === 0) return 0;

  const sortedRecords = [...records].sort(
    (a, b) => new Date(b.date) - new Date(a.date),
  );
  let streak = 0;
  let currentDate = new Date();
  currentDate.setHours(0, 0, 0, 0);

  for (const record of sortedRecords) {
    const recordDate = new Date(record.date);
    recordDate.setHours(0, 0, 0, 0);

    const diffDays = Math.floor(
      (currentDate - recordDate) / (1000 * 60 * 60 * 24),
    );

    if (diffDays === streak) {
      streak++;
    } else if (diffDays > streak) {
      break;
    }
  }

  return streak;
}

// 获取本周日期范围
function getWeekRange() {
  const now = new Date();
  const dayOfWeek = now.getDay();
  const start = new Date(now);
  start.setDate(now.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1));
  start.setHours(0, 0, 0, 0);

  const end = new Date(start);
  end.setDate(start.getDate() + 6);
  end.setHours(23, 59, 59, 999);

  return { start, end };
}
