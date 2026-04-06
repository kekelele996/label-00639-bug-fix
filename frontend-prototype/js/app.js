/**
 * 心情觉察日记 - 主应用逻辑
 * 增强版：真实数据存储 + Web Speech API 语音识别
 */

// 应用状态
const AppState = {
  currentPage: "home",
  recordData: {
    mood: null,
    emotion: null,
    intensity: 5,
    events: [],
    note: "",
  },
  selectedPeriod: "week",
  speechRecognition: null,
  isRecording: false,
};

// 页面渲染映射
const PAGE_RENDERERS = {
  home: renderHomePage,
  record: renderRecordPage,
  trend: renderTrendPage,
  event: renderEventPage,
  profile: renderProfilePage,
};

// 切换页面
function switchPage(pageId) {
  if (AppState.currentPage === pageId) {
    showToast(`已在${getPageName(pageId)}页面`);
    return;
  }

  AppState.currentPage = pageId;

  // 更新导航
  document.querySelectorAll(".tab-item").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.tab === pageId);
  });

  // 渲染页面
  const pageEl = document.getElementById(`page-${pageId}`);
  if (pageEl && PAGE_RENDERERS[pageId]) {
    pageEl.innerHTML = PAGE_RENDERERS[pageId]();
  }

  // 切换显示
  document.querySelectorAll(".page").forEach((page) => {
    page.classList.toggle("active", page.id === `page-${pageId}`);
  });

  // 初始化页面特定事件
  initPageEvents(pageId);

  hapticFeedback("light");
}

// 获取页面名称
function getPageName(pageId) {
  const names = {
    home: "首页",
    record: "记录",
    trend: "趋势",
    event: "事件",
    profile: "我的",
  };
  return names[pageId] || pageId;
}

// 初始化页面特定事件
function initPageEvents(pageId) {
  setTimeout(() => {
    switch (pageId) {
      case "home":
        initHomePageEvents();
        break;
      case "record":
        initRecordPageEvents();
        break;
      case "trend":
        initTrendPageEvents();
        initCharts();
        break;
      case "event":
        initEventPageEvents();
        initCharts();
        break;
      case "profile":
        initProfilePageEvents();
        break;
    }
  }, 50);
}

// 初始化首页事件
function initHomePageEvents() {
  // 正念卡片点击
  const mindfulnessCard = document.querySelector(".mindfulness-card");
  if (mindfulnessCard) {
    mindfulnessCard.addEventListener("click", function () {
      showToast("🧘 深呼吸，感受当下");
      hapticFeedback("light");
    });
  }

  // 今日心情卡片点击
  const todayMoodCard = document.querySelector(".today-mood-card");
  if (todayMoodCard) {
    todayMoodCard.addEventListener("click", function () {
      switchPage("record");
    });
  }

  // 记录项点击
  document.querySelectorAll(".record-item").forEach((item) => {
    item.addEventListener("click", function () {
      const id = this.dataset.id;
      const records = DataManager.getRecords();
      const record = records.find((r) => r.id == id);
      if (record) {
        const moodInfo = getMoodInfo(record.mood);
        showToast(
          `${moodInfo.emoji} ${record.emotion} - ${record.note.substring(0, 20)}...`,
        );
      }
      hapticFeedback("light");
    });
  });

  // 查看全部点击
  const sectionMore = document.querySelector(".section-more");
  if (sectionMore) {
    sectionMore.addEventListener("click", function () {
      switchPage("trend");
    });
  }
}

// 初始化记录页事件
function initRecordPageEvents() {
  // 重置记录数据
  AppState.recordData = {
    mood: null,
    emotion: null,
    intensity: 5,
    events: [],
    note: "",
  };

  // 情绪选择
  document.querySelectorAll(".mood-item").forEach((item) => {
    item.addEventListener("click", function () {
      const moodId = this.dataset.mood;
      const moodInfo = getMoodInfo(moodId);

      // 更新选中状态
      document.querySelectorAll(".mood-item").forEach((m) => {
        m.classList.remove("selected");
        m.style.background = "";
      });
      this.classList.add("selected");
      this.style.background = moodInfo.color;

      // 更新状态
      AppState.recordData.mood = moodId;
      AppState.recordData.emotion = null;

      showToast(`已选择：${moodInfo.emoji} ${moodInfo.label}`);

      // 显示细分情绪
      const detailSection = document.getElementById("emotion-detail-section");
      const tagsContainer = document.getElementById("emotion-tags-container");
      tagsContainer.innerHTML = renderEmotionTags(moodId);
      detailSection.style.display = "block";

      // 绑定细分情绪事件
      bindEmotionTagEvents(tagsContainer);

      hapticFeedback("light");
    });
  });

  // 强度滑块
  initIntensitySlider();

  // 事件标签
  document.querySelectorAll(".event-tag").forEach((tag) => {
    tag.addEventListener("click", function () {
      this.classList.toggle("selected");
      const event = this.dataset.event;
      const events = AppState.recordData.events;
      const index = events.indexOf(event);

      if (index > -1) {
        events.splice(index, 1);
        showToast(`已取消：${event}`);
      } else {
        events.push(event);
        showToast(`已添加：${event}`);
      }
      hapticFeedback("light");
    });
  });

  // 语音输入 - 使用 Web Speech API
  initVoiceInput();

  // 保存记录 - 真实保存到 localStorage
  const saveBtn = document.getElementById("save-record-btn");
  if (saveBtn) {
    saveBtn.addEventListener("click", function () {
      if (!AppState.recordData.mood) {
        showToast("⚠️ 请选择情绪类别");
        hapticFeedback("medium");
        return;
      }
      if (!AppState.recordData.emotion) {
        showToast("⚠️ 请选择细分情绪");
        hapticFeedback("medium");
        return;
      }

      const noteField = document.getElementById("record-note");
      AppState.recordData.note = noteField ? noteField.value : "";

      // 真实保存到 localStorage
      const savedRecord = DataManager.addRecord({
        mood: AppState.recordData.mood,
        emotion: AppState.recordData.emotion,
        intensity: AppState.recordData.intensity,
        events: AppState.recordData.events,
        note: AppState.recordData.note,
      });

      console.log("记录已保存:", savedRecord);
      showToast("记录保存成功 ✓");
      hapticFeedback("medium");

      // 跳转回首页，首页会重新渲染显示新记录
      setTimeout(() => switchPage("home"), 800);
    });
  }

  // 取消按钮
  const cancelBtn = document.querySelector(".btn-secondary");
  if (cancelBtn) {
    cancelBtn.addEventListener("click", function () {
      showToast("已取消记录");
      hapticFeedback("light");
    });
  }
}

// 初始化语音输入 - Web Speech API
function initVoiceInput() {
  const voiceBtn = document.getElementById("voice-btn");
  if (!voiceBtn) return;

  // 检查浏览器是否支持 Web Speech API
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    // 浏览器不支持，显示提示
    voiceBtn.addEventListener("click", function () {
      showToast("⚠️ 当前浏览器不支持语音识别，请使用 Chrome 浏览器");
      hapticFeedback("medium");
    });
    return;
  }

  // 创建语音识别实例
  const recognition = new SpeechRecognition();
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.lang = "zh-CN";

  let finalTranscript = "";

  recognition.onstart = function () {
    AppState.isRecording = true;
    voiceBtn.classList.add("recording");
    voiceBtn.innerHTML = "<span>⏹️</span><span>点击停止</span>";
    showToast("🎙️ 正在录音，请说话...");
  };

  recognition.onresult = function (event) {
    let interimTranscript = "";
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const transcript = event.results[i][0].transcript;
      if (event.results[i].isFinal) {
        finalTranscript += transcript;
      } else {
        interimTranscript += transcript;
      }
    }

    const noteField = document.getElementById("record-note");
    if (noteField) {
      noteField.value = finalTranscript + interimTranscript;
    }
  };

  recognition.onerror = function (event) {
    console.error("语音识别错误:", event.error);
    let errorMsg = "语音识别出错";
    switch (event.error) {
      case "no-speech":
        errorMsg = "未检测到语音，请重试";
        break;
      case "audio-capture":
        errorMsg = "未找到麦克风，请检查设备";
        break;
      case "not-allowed":
        errorMsg = "麦克风权限被拒绝，请在浏览器设置中允许";
        break;
      case "network":
        errorMsg = "网络错误，请检查网络连接";
        break;
    }
    showToast(`⚠️ ${errorMsg}`);
    stopRecording();
  };

  recognition.onend = function () {
    if (AppState.isRecording) {
      // 如果还在录音状态但识别结束了，重新开始
      try {
        recognition.start();
      } catch (e) {
        stopRecording();
      }
    }
  };

  function stopRecording() {
    AppState.isRecording = false;
    voiceBtn.classList.remove("recording");
    voiceBtn.innerHTML = "<span>🎤</span><span>语音输入</span>";
    try {
      recognition.stop();
    } catch (e) {}
    if (finalTranscript) {
      showToast("语音识别完成 ✓");
    }
    finalTranscript = "";
  }

  AppState.speechRecognition = recognition;

  voiceBtn.addEventListener("click", function () {
    if (AppState.isRecording) {
      stopRecording();
    } else {
      finalTranscript = "";
      const noteField = document.getElementById("record-note");
      if (noteField && noteField.value) {
        finalTranscript = noteField.value;
      }
      try {
        recognition.start();
      } catch (e) {
        showToast("⚠️ 启动语音识别失败，请重试");
      }
    }
    hapticFeedback("medium");
  });
}

// 绑定细分情绪标签事件
function bindEmotionTagEvents(container) {
  container.querySelectorAll(".emotion-tag").forEach((tag) => {
    tag.addEventListener("click", function () {
      container
        .querySelectorAll(".emotion-tag")
        .forEach((t) => t.classList.remove("selected"));
      this.classList.add("selected");
      AppState.recordData.emotion = this.dataset.emotion;

      showToast(`已选择：${this.dataset.emotion}`);

      // 显示后续步骤
      document.getElementById("intensity-section").style.display = "block";
      document.getElementById("event-section").style.display = "block";
      document.getElementById("note-section").style.display = "block";

      hapticFeedback("light");
    });
  });
}

// 初始化强度滑块
function initIntensitySlider() {
  const container = document.getElementById("intensity-slider-container");
  if (!container) return;

  const track = container.querySelector(".slider-track");
  const fill = container.querySelector(".slider-fill");
  const thumb = container.querySelector(".slider-thumb");
  const valueDisplay = container.querySelector(".intensity-value");

  if (!track || !thumb) return;

  let isDragging = false;

  function updateSlider(clientX) {
    const rect = track.getBoundingClientRect();
    let percent = (clientX - rect.left) / rect.width;
    percent = Math.max(0, Math.min(1, percent));
    const value = Math.round(percent * 10);

    fill.style.width = `${percent * 100}%`;
    thumb.style.left = `${percent * 100}%`;
    valueDisplay.textContent = value;
    AppState.recordData.intensity = value;
  }

  thumb.addEventListener("mousedown", () => {
    isDragging = true;
  });
  thumb.addEventListener("touchstart", () => {
    isDragging = true;
  });

  document.addEventListener("mousemove", (e) => {
    if (isDragging) updateSlider(e.clientX);
  });

  document.addEventListener("touchmove", (e) => {
    if (isDragging) updateSlider(e.touches[0].clientX);
  });

  document.addEventListener("mouseup", () => {
    if (isDragging) {
      isDragging = false;
      showToast(`强度设为 ${AppState.recordData.intensity}`);
      hapticFeedback("light");
    }
  });

  document.addEventListener("touchend", () => {
    if (isDragging) {
      isDragging = false;
      showToast(`强度设为 ${AppState.recordData.intensity}`);
      hapticFeedback("light");
    }
  });

  track.addEventListener("click", (e) => {
    updateSlider(e.clientX);
    showToast(`强度设为 ${AppState.recordData.intensity}`);
    hapticFeedback("light");
  });
}

// 初始化趋势页事件
function initTrendPageEvents() {
  // 时间段选择器
  document.querySelectorAll(".period-item").forEach((item) => {
    item.addEventListener("click", function () {
      const period = this.dataset.period;
      document
        .querySelectorAll(".period-item")
        .forEach((p) => p.classList.remove("active"));
      this.classList.add("active");
      AppState.selectedPeriod = period;

      const periodNames = { week: "本周", month: "本月", year: "今年" };
      showToast(`已切换到${periodNames[period]}视图`);
      hapticFeedback("light");
    });
  });

  // 统计卡片点击
  document.querySelectorAll(".stat-card").forEach((card) => {
    card.addEventListener("click", function () {
      const label = this.querySelector(".stat-label")?.textContent;
      const value = this.querySelector(".stat-value")?.textContent;
      showToast(`${label}：${value}`);
      hapticFeedback("light");
    });
  });

  // 日历日期点击
  document.querySelectorAll(".calendar-day:not(.empty)").forEach((day) => {
    day.addEventListener("click", function () {
      const emoji = this.textContent.trim();
      if (emoji && emoji !== this.textContent.replace(/[^\d]/g, "")) {
        showToast(`这一天的心情：${emoji}`);
      } else {
        showToast("这一天还没有记录");
      }
      hapticFeedback("light");
    });
  });

  // 情绪分布项点击
  document.querySelectorAll(".distribution-item").forEach((item) => {
    item.addEventListener("click", function () {
      const emoji = this.querySelector(".distribution-emoji")?.textContent;
      const percent = this.querySelector(".distribution-percent")?.textContent;
      showToast(`${emoji} 占比 ${percent}`);
      hapticFeedback("light");
    });
  });

  // 洞察卡片点击
  document.querySelectorAll(".insight-card").forEach((card) => {
    card.addEventListener("click", function () {
      showToast("💡 查看详细洞察分析");
      hapticFeedback("light");
    });
  });

  // 卡片点击
  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("click", function (e) {
      if (e.target === this || e.target.classList.contains("card-title")) {
        const title = this.querySelector(".card-title")?.textContent;
        if (title) {
          showToast(`查看${title}详情`);
          hapticFeedback("light");
        }
      }
    });
  });
}

// 初始化事件页事件
function initEventPageEvents() {
  // 关联项点击
  document.querySelectorAll(".correlation-item").forEach((item) => {
    item.addEventListener("click", function () {
      const eventName = this.querySelector(".correlation-name")?.textContent;
      const count = this.querySelector(".correlation-count")?.textContent;
      showToast(`${eventName}：${count}`);
      hapticFeedback("light");
    });
  });

  // 洞察卡片点击
  document.querySelectorAll(".insight-card").forEach((card) => {
    card.addEventListener("click", function () {
      showToast("🔍 查看详细模式分析");
      hapticFeedback("light");
    });
  });

  // 卡片点击
  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("click", function (e) {
      if (e.target === this || e.target.classList.contains("card-title")) {
        const title = this.querySelector(".card-title")?.textContent;
        if (title) {
          showToast(`查看${title}详情`);
          hapticFeedback("light");
        }
      }
    });
  });
}

// 初始化个人中心页事件
function initProfilePageEvents() {
  // 用户卡片点击
  const userCard = document.querySelector(".user-card");
  if (userCard) {
    userCard.addEventListener("click", function () {
      showToast("👤 编辑个人资料");
      hapticFeedback("light");
    });
  }

  // 统计项点击
  document.querySelectorAll(".profile-stat").forEach((stat) => {
    stat.addEventListener("click", function () {
      const label = this.querySelector(".profile-stat-label")?.textContent;
      const value = this.querySelector(".profile-stat-value")?.textContent;
      showToast(`${label}：${value}`);
      hapticFeedback("light");
    });
  });

  // 夜间模式开关
  document
    .querySelectorAll('.switch[data-setting="dark-mode"]')
    .forEach((sw) => {
      sw.addEventListener("click", function () {
        const newTheme = ThemeManager.toggle();
        this.classList.toggle("active", newTheme === "dark");
        showToast(
          newTheme === "dark" ? "🌙 已切换到夜间模式" : "☀️ 已切换到日间模式",
        );
        hapticFeedback("medium");

        // 重新渲染图表以更新颜色
        if (
          AppState.currentPage === "trend" ||
          AppState.currentPage === "event"
        ) {
          setTimeout(initCharts, 100);
        }
      });
    });

  // 提醒开关
  document
    .querySelectorAll('.switch[data-setting="reminder"]')
    .forEach((sw) => {
      sw.addEventListener("click", function () {
        this.classList.toggle("active");
        const isActive = this.classList.contains("active");
        showToast(isActive ? "⏰ 已开启每日提醒" : "⏰ 已关闭每日提醒");
        hapticFeedback("light");
      });
    });

  // 提醒时间设置
  document
    .querySelectorAll('.settings-item[data-setting="reminder-time"]')
    .forEach((item) => {
      item.addEventListener("click", function () {
        showToast("🕐 设置提醒时间：21:00");
        hapticFeedback("light");
      });
    });

  // 设置项点击
  const settingActions = {
    export: {
      msg: "📤 导出数据功能开发中...",
      feedback: "light",
      action: null,
    },
    backup: {
      msg: "☁️ 云端备份功能开发中...",
      feedback: "light",
      action: null,
    },
    clear: {
      msg: "🗑️ 数据已清除",
      feedback: "medium",
      action: () => {
        DataManager.clearAll();
        showToast("🗑️ 所有数据已清除");
      },
    },
    help: { msg: "❓ 打开使用帮助...", feedback: "light", action: null },
    feedback: { msg: "💬 打开意见反馈...", feedback: "light", action: null },
    about: { msg: "ℹ️ 心情觉察日记 v1.0.0", feedback: "light", action: null },
    version: { msg: "📱 当前版本：v1.0.0", feedback: "light", action: null },
  };

  document.querySelectorAll(".settings-item[data-setting]").forEach((item) => {
    const setting = item.dataset.setting;
    if (settingActions[setting]) {
      item.addEventListener("click", function () {
        if (settingActions[setting].action) {
          settingActions[setting].action();
        } else {
          showToast(settingActions[setting].msg);
        }
        hapticFeedback(settingActions[setting].feedback);
      });
    }
  });
}

// 初始化应用
function initApp() {
  // 初始化主题
  ThemeManager.init();

  // 渲染底部导航
  document.querySelector(".tab-bar").innerHTML = renderTabBar();

  // 渲染首页
  document.getElementById("page-home").innerHTML = renderHomePage();

  // 绑定导航事件
  document.querySelectorAll(".tab-item").forEach((tab) => {
    tab.addEventListener("click", function () {
      switchPage(this.dataset.tab);
    });
  });

  // 初始化首页事件
  initHomePageEvents();

  // 全局点击反馈 - 为所有可点击元素添加视觉反馈
  document.addEventListener("click", function (e) {
    const target = e.target;

    // 为按钮添加点击动画
    if (
      target.classList.contains("btn") ||
      target.closest(".btn") ||
      target.classList.contains("tab-item") ||
      target.closest(".tab-item")
    ) {
      target.style.transform = "scale(0.95)";
      setTimeout(() => {
        target.style.transform = "";
      }, 150);
    }
  });

  console.log("心情觉察日记 UI 原型已启动 - 数据持久化 + 语音识别版");
  showToast("欢迎使用心情觉察日记 🌟");
}

// 启动应用
document.addEventListener("DOMContentLoaded", initApp);
