/**
 * 心情觉察日记 - UI 组件
 */

// 底部导航组件
function renderTabBar() {
  const tabs = [
    { id: "home", icon: "🏠", label: "首页" },
    { id: "trend", icon: "📊", label: "趋势" },
    { id: "record", icon: "✏️", label: "记录", isCenter: true },
    { id: "event", icon: "🔗", label: "事件" },
    { id: "profile", icon: "👤", label: "我的" },
  ];

  return tabs
    .map((tab) => {
      if (tab.isCenter) {
        return `
                <div class="tab-item record-btn" data-tab="${tab.id}">
                    <div class="tab-icon-wrapper">
                        <span class="tab-icon">${tab.icon}</span>
                    </div>
                </div>
            `;
      }
      return `
            <div class="tab-item${tab.id === "home" ? " active" : ""}" data-tab="${tab.id}">
                <span class="tab-icon">${tab.icon}</span>
                <span class="tab-label">${tab.label}</span>
            </div>
        `;
    })
    .join("");
}

// 情绪选择器组件
function renderMoodSelector(selectedMood = null) {
  return `
        <div class="mood-selector">
            ${MOOD_CATEGORIES.map(
              (mood) => `
                <div class="mood-item${selectedMood === mood.id ? " selected" : ""}" 
                     data-mood="${mood.id}" 
                     style="${selectedMood === mood.id ? `background: ${mood.color}` : ""}">
                    <span class="mood-emoji">${mood.emoji}</span>
                    <span class="mood-label">${mood.label}</span>
                </div>
            `,
            ).join("")}
        </div>
    `;
}

// 细分情绪标签组件
function renderEmotionTags(moodId, selectedEmotion = null) {
  const emotions = EMOTION_DETAILS[moodId] || [];
  if (emotions.length === 0) return "";

  return `
        <div class="emotion-tags">
            ${emotions
              .map(
                (emotion) => `
                <span class="emotion-tag${selectedEmotion === emotion ? " selected" : ""}" 
                      data-emotion="${emotion}">${emotion}</span>
            `,
              )
              .join("")}
        </div>
    `;
}

// 强度滑块组件
function renderIntensitySlider(value = 5) {
  const percent = (value / 10) * 100;
  return `
        <div class="intensity-slider">
            <div class="intensity-value">${value}</div>
            <div class="slider-track">
                <div class="slider-fill" style="width: ${percent}%"></div>
                <div class="slider-thumb" style="left: ${percent}%"></div>
            </div>
            <div class="slider-labels">
                <span>轻微</span>
                <span>强烈</span>
            </div>
        </div>
    `;
}

// 事件标签组件
function renderEventTags(selectedEvents = []) {
  return EVENT_CATEGORIES.map(
    (category) => `
        <div class="event-category">
            <div class="category-title">
                <span class="category-icon">${category.icon}</span>
                ${category.label}
            </div>
            <div class="event-tags">
                ${category.events
                  .map(
                    (event) => `
                    <button class="event-tag${selectedEvents.includes(event) ? " selected" : ""}" 
                            data-event="${event}">
                        ${event}
                    </button>
                `,
                  )
                  .join("")}
            </div>
        </div>
    `,
  ).join("");
}

// 记录列表项组件
function renderRecordItem(record) {
  const moodInfo = getMoodInfo(record.mood);
  return `
        <div class="record-item" data-id="${record.id}">
            <span class="record-mood-icon">${moodInfo.emoji}</span>
            <div class="record-content">
                <div class="record-emotion">${record.emotion}</div>
                <div class="record-text">${record.note || "暂无描述"}</div>
                <div class="record-meta">
                    <span class="record-time">${formatDate(record.date, "short")} ${record.time}</span>
                    <span class="record-intensity" style="background: ${moodInfo.color}20; color: ${moodInfo.color}">
                        强度 ${record.intensity}
                    </span>
                </div>
            </div>
        </div>
    `;
}

// 正念提示卡片组件
function renderMindfulnessCard() {
  const quote = getRandomQuote();
  return `
        <div class="mindfulness-card animate-breathe">
            <div class="mindfulness-icon">🧘</div>
            <div class="mindfulness-text">${quote.text}</div>
            <div class="mindfulness-author">— ${quote.author}</div>
        </div>
    `;
}

// 今日心情卡片组件
function renderTodayMoodCard(todayRecord) {
  const today = formatDate(new Date(), "full");

  if (!todayRecord) {
    return `
            <div class="today-mood-card">
                <div class="today-date">${today}</div>
                <div class="today-mood-emoji">🌤️</div>
                <div class="no-record-hint">今天还没有记录心情</div>
            </div>
        `;
  }

  const moodInfo = getMoodInfo(todayRecord.mood);
  return `
        <div class="today-mood-card">
            <div class="today-date">${today}</div>
            <div class="today-mood-emoji">${moodInfo.emoji}</div>
            <div class="today-mood-label">${todayRecord.emotion}</div>
            <div class="today-mood-desc">强度 ${todayRecord.intensity}/10</div>
        </div>
    `;
}

// 统计卡片组件
function renderStatGrid(stats) {
  return `
        <div class="stat-grid">
            ${stats
              .map(
                (stat) => `
                <div class="stat-card">
                    <div class="stat-value">${stat.value}</div>
                    <div class="stat-label">${stat.label}</div>
                </div>
            `,
              )
              .join("")}
        </div>
    `;
}

// 情绪分布组件
function renderMoodDistribution() {
  return `
        <div class="mood-distribution">
            ${MOOD_DISTRIBUTION.map((item) => {
              const moodInfo = getMoodInfo(item.mood);
              return `
                    <div class="distribution-item">
                        <span class="distribution-emoji">${moodInfo.emoji}</span>
                        <div class="distribution-bar-wrapper">
                            <div class="distribution-bar" 
                                 style="width: ${item.percent}%; background: ${moodInfo.color}"></div>
                        </div>
                        <span class="distribution-percent">${item.percent}%</span>
                    </div>
                `;
            }).join("")}
        </div>
    `;
}

// 事件关联组件
function renderEventCorrelations() {
  return `
        <div class="event-correlation">
            ${EVENT_CORRELATIONS.map((item) => {
              const moodInfo = getMoodInfo(item.mood);
              return `
                    <div class="correlation-item">
                        <div class="correlation-event">
                            <span class="correlation-icon">${item.icon}</span>
                            <span class="correlation-name">${item.event}</span>
                        </div>
                        <div class="correlation-mood">
                            <span class="correlation-emoji">${moodInfo.emoji}</span>
                            <span class="correlation-count">${item.count}次</span>
                        </div>
                    </div>
                `;
            }).join("")}
        </div>
    `;
}

// 时间段选择器组件
function renderPeriodSelector(activePeriod = "week") {
  const periods = [
    { id: "week", label: "本周" },
    { id: "month", label: "本月" },
    { id: "year", label: "今年" },
  ];

  return `
        <div class="period-selector">
            ${periods
              .map(
                (period) => `
                <div class="period-item${period.id === activePeriod ? " active" : ""}" 
                     data-period="${period.id}">${period.label}</div>
            `,
              )
              .join("")}
        </div>
    `;
}

// 洞察卡片组件
function renderInsightCard(insight) {
  return `
        <div class="insight-card">
            <div class="insight-icon">${insight.icon}</div>
            <div class="insight-title">${insight.title}</div>
            <div class="insight-text">${insight.text}</div>
        </div>
    `;
}

// 用户信息卡片组件
function renderUserCard(user) {
  return `
        <div class="user-card">
            <div class="avatar">${user.avatar}</div>
            <div class="user-info">
                <div class="user-name">${user.name}</div>
                <div class="user-days">已坚持记录 ${user.days} 天</div>
            </div>
        </div>
    `;
}

// 设置项组件
function renderSettingsItem(item) {
  let rightContent = "";

  if (item.type === "switch") {
    rightContent = `
            <div class="switch${item.value ? " active" : ""}" data-setting="${item.id}">
                <div class="switch-thumb"></div>
            </div>
        `;
  } else if (item.type === "value") {
    rightContent = `<span class="settings-value">${item.value}</span>`;
  } else {
    rightContent = `<span class="settings-value">›</span>`;
  }

  return `
        <div class="settings-item" data-setting="${item.id}">
            <div class="settings-item-left">
                <span class="settings-icon">${item.icon}</span>
                <span class="settings-label">${item.label}</span>
            </div>
            ${rightContent}
        </div>
    `;
}

// 心情日历组件
function renderMoodCalendar() {
  const weekdays = ["一", "二", "三", "四", "五", "六", "日"];
  const today = new Date();
  const currentDay = today.getDate();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();

  // 生成本月日历数据
  const firstDay = new Date(currentYear, currentMonth, 1);
  const lastDay = new Date(currentYear, currentMonth + 1, 0);
  const startOffset = (firstDay.getDay() || 7) - 1;

  let days = [];
  // 填充空白
  for (let i = 0; i < startOffset; i++) {
    days.push({ day: "", mood: null, isEmpty: true });
  }
  // 填充日期
  for (let i = 1; i <= lastDay.getDate(); i++) {
    const record = MOCK_RECORDS.find((r) => {
      const recordDate = new Date(r.date);
      return (
        recordDate.getDate() === i &&
        recordDate.getMonth() === currentMonth &&
        recordDate.getFullYear() === currentYear
      );
    });
    days.push({
      day: i,
      mood: record ? getMoodInfo(record.mood) : null,
      isToday: i === currentDay,
    });
  }

  return `
        <div class="calendar-weekdays">
            ${weekdays.map((d) => `<span class="weekday">${d}</span>`).join("")}
        </div>
        <div class="mood-calendar">
            ${days
              .map(
                (d) => `
                <div class="calendar-day${d.isToday ? " today" : ""}${d.isEmpty ? " empty" : ""}">
                    ${d.mood ? d.mood.emoji : d.day || ""}
                </div>
            `,
              )
              .join("")}
        </div>
    `;
}
