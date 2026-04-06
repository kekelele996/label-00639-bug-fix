/**
 * 心情觉察日记 - 页面渲染
 */

// 存储图表实例
let chartInstances = {};

// 渲染首页
function renderHomePage() {
  const todayRecord = MOCK_RECORDS.find((r) => isToday(r.date));
  const recentRecords = MOCK_RECORDS.slice(0, 3);

  return `
        <div class="page-header">
            <div>
                <div class="greeting">你好，<span class="greeting-name">小明</span></div>
                <div class="page-subtitle">今天感觉怎么样？</div>
            </div>
        </div>
        <div class="page-content">
            ${renderMindfulnessCard()}
            ${renderTodayMoodCard(todayRecord)}
            <button class="quick-record-btn" onclick="switchPage('record')">
                <span>✏️</span>
                <span>记录此刻心情</span>
            </button>
            <div class="recent-records">
                <div class="section-header">
                    <span class="section-title">最近记录</span>
                    <span class="section-more" onclick="switchPage('trend')">查看全部</span>
                </div>
                ${recentRecords.map((r) => renderRecordItem(r)).join("")}
            </div>
        </div>
    `;
}

// 渲染记录页 - 所有内容都在page-content内，按钮在最底部
function renderRecordPage() {
  return `
        <div class="page-header">
            <div class="page-title">记录心情</div>
            <div class="page-subtitle">觉察此刻的情绪状态</div>
        </div>
        <div class="page-content">
            <div class="record-step">
                <div class="step-title">1. 选择主要情绪</div>
                <div class="step-desc">根据情绪命名效应，精确识别情绪有助于降低其强度。请选择最能代表你此刻感受的情绪类别。</div>
                ${renderMoodSelector()}
            </div>
            
            <div class="record-step" id="emotion-detail-section">
                <div class="step-title">2. 细分情绪</div>
                <div class="step-desc">更精确地描述你的感受，这有助于更好地理解自己。</div>
                <div id="emotion-tags-container">
                    <div class="emotion-tags"><span class="emotion-tag" style="opacity:0.5">请先选择主要情绪</span></div>
                </div>
            </div>
            
            <div class="record-step" id="intensity-section">
                <div class="step-title">3. 情绪强度</div>
                <div class="step-desc">评估这种情绪的强烈程度（1-10）。</div>
                <div id="intensity-slider-container">${renderIntensitySlider(5)}</div>
            </div>
            
            <div class="record-step" id="event-section">
                <div class="step-title">4. 关联事件（可选）</div>
                <div class="step-desc">认知行为疗法认为，识别情绪触发因素有助于建立健康的认知模式。</div>
                ${renderEventTags()}
            </div>
            
            <div class="record-step" id="note-section">
                <div class="step-title">5. 记录想法</div>
                <div class="step-desc">写下此刻的想法，不需要评判，只是觉察和记录。</div>
                <div class="input-group">
                    <textarea class="input-field" id="record-note" placeholder="此刻你在想什么？发生了什么？你有什么感受？"></textarea>
                </div>
                <button class="voice-input-btn" id="voice-btn">
                    <span>🎤</span>
                    <span>语音输入</span>
                </button>
            </div>
            
            <div class="record-actions">
                <button class="btn btn-secondary" onclick="switchPage('home')">取消</button>
                <button class="btn btn-primary" id="save-record-btn">保存记录</button>
            </div>
        </div>
    `;
}

// 渲染趋势页
function renderTrendPage() {
  const statsData = DataManager.getStats();
  const stats = [
    { value: String(statsData.thisMonth), label: "本月记录" },
    { value: String(statsData.streak), label: "连续天数" },
    { value: statsData.avgMood, label: "平均心情" },
  ];

  return `
        <div class="page-header">
            <div class="page-title">情绪趋势</div>
            <div class="page-subtitle">了解你的情绪模式</div>
        </div>
        <div class="page-content">
            ${renderPeriodSelector("week")}
            ${renderStatGrid(stats)}
            
            <div class="card">
                <div class="card-header">
                    <span class="card-title">心情日历</span>
                </div>
                ${renderMoodCalendar()}
            </div>
            
            <div class="card">
                <div class="card-header">
                    <span class="card-title">情绪趋势</span>
                </div>
                <div class="chart-container">
                    <canvas id="trend-chart"></canvas>
                </div>
            </div>
            
            <div class="card">
                <div class="card-header">
                    <span class="card-title">情绪分布</span>
                </div>
                ${renderMoodDistribution()}
            </div>
            
            ${renderInsightCard({
              icon: "💡",
              title: "本周洞察",
              text: "你在运动后通常会感到更快乐。本周有3天因为工作压力感到焦虑，建议适当安排休息时间。",
            })}
        </div>
    `;
}

// 渲染事件页
function renderEventPage() {
  return `
        <div class="page-header">
            <div class="page-title">事件关联</div>
            <div class="page-subtitle">发现情绪与生活的联系</div>
        </div>
        <div class="page-content">
            <div class="card">
                <div class="card-header">
                    <span class="card-title">情绪触发因素</span>
                    <span class="card-subtitle">基于你的记录分析</span>
                </div>
                ${renderEventCorrelations()}
            </div>
            
            <div class="card">
                <div class="card-header">
                    <span class="card-title">事件-情绪关联图</span>
                </div>
                <div class="chart-container">
                    <canvas id="correlation-chart"></canvas>
                </div>
            </div>
            
            ${renderInsightCard({
              icon: "🔍",
              title: "模式发现",
              text: "数据显示，与朋友相处时你最容易感到快乐，而加班往往会带来焦虑情绪。建议保持社交活动，合理安排工作时间。",
            })}
        </div>
    `;
}

// 渲染个人中心页
function renderProfilePage() {
  const statsData = DataManager.getStats();
  const user = { avatar: "😊", name: "小明", days: statsData.streak };
  const stats = [
    { value: String(statsData.total), label: "总记录" },
    { value: String(statsData.streak), label: "坚持天数" },
    { value: String(statsData.thisMonth), label: "本月记录" },
  ];

  const settingsGroups = [
    {
      title: "显示设置",
      items: [
        {
          id: "dark-mode",
          icon: "🌙",
          label: "夜间模式",
          type: "switch",
          value: ThemeManager.isDark(),
        },
        {
          id: "reminder",
          icon: "⏰",
          label: "每日提醒",
          type: "switch",
          value: true,
        },
        {
          id: "reminder-time",
          icon: "🕐",
          label: "提醒时间",
          type: "value",
          value: "21:00",
        },
      ],
    },
    {
      title: "数据管理",
      items: [
        { id: "export", icon: "📤", label: "导出数据", type: "link" },
        { id: "backup", icon: "☁️", label: "云端备份", type: "link" },
        { id: "clear", icon: "🗑️", label: "清除数据", type: "link" },
      ],
    },
    {
      title: "关于",
      items: [
        { id: "help", icon: "❓", label: "使用帮助", type: "link" },
        { id: "feedback", icon: "💬", label: "意见反馈", type: "link" },
        { id: "about", icon: "ℹ️", label: "关于我们", type: "link" },
        {
          id: "version",
          icon: "📱",
          label: "版本",
          type: "value",
          value: "v1.0.0",
        },
      ],
    },
  ];

  return `
        <div class="page-header">
            <div class="page-title">我的</div>
        </div>
        <div class="page-content">
            ${renderUserCard(user)}
            <div class="profile-stats">
                ${stats
                  .map(
                    (stat) => `
                    <div class="profile-stat">
                        <div class="profile-stat-value">${stat.value}</div>
                        <div class="profile-stat-label">${stat.label}</div>
                    </div>
                `,
                  )
                  .join("")}
            </div>
            ${settingsGroups
              .map(
                (group) => `
                <div class="settings-group">
                    <div class="settings-title">${group.title}</div>
                    ${group.items.map((item) => renderSettingsItem(item)).join("")}
                </div>
            `,
              )
              .join("")}
        </div>
    `;
}

// 初始化图表
function initCharts() {
  // 销毁已有图表实例
  if (chartInstances.trend) {
    chartInstances.trend.destroy();
    chartInstances.trend = null;
  }
  if (chartInstances.correlation) {
    chartInstances.correlation.destroy();
    chartInstances.correlation = null;
  }

  const isDark = ThemeManager.isDark();
  const textColor = isDark ? "#9CA3AF" : "#636E72";
  const gridColor = isDark ? "#2F353D" : "#F0EDE8";

  // 趋势图
  const trendCanvas = document.getElementById("trend-chart");
  if (trendCanvas) {
    chartInstances.trend = new Chart(trendCanvas.getContext("2d"), {
      type: "line",
      data: {
        labels: WEEK_TREND_DATA.labels,
        datasets: [
          {
            label: "心情指数",
            data: WEEK_TREND_DATA.data,
            borderColor: "#6B8E7B",
            backgroundColor: "rgba(107, 142, 123, 0.1)",
            fill: true,
            tension: 0.4,
            pointBackgroundColor: "#6B8E7B",
            pointBorderColor: "#fff",
            pointBorderWidth: 2,
            pointRadius: 5,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: {
            min: 0,
            max: 10,
            ticks: { color: textColor },
            grid: { color: gridColor },
          },
          x: { ticks: { color: textColor }, grid: { display: false } },
        },
      },
    });
  }

  // 关联图
  const correlationCanvas = document.getElementById("correlation-chart");
  if (correlationCanvas) {
    chartInstances.correlation = new Chart(correlationCanvas.getContext("2d"), {
      type: "doughnut",
      data: {
        labels: EVENT_CORRELATIONS.map((e) => e.event),
        datasets: [
          {
            data: EVENT_CORRELATIONS.map((e) => e.count),
            backgroundColor: [
              "#FFD93D",
              "#FF8C42",
              "#6BCB77",
              "#4D96FF",
              "#9B59B6",
            ],
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: "bottom",
            labels: { color: textColor, padding: 15 },
          },
        },
      },
    });
  }
}
