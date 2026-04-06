/**
 * 心情觉察日记 - 数据定义
 * 基于情绪命名效应和色彩心理学设计
 */

// 主情绪类别（基于基础情绪理论）
const MOOD_CATEGORIES = [
  { id: "happy", emoji: "😊", label: "快乐", color: "#FFD93D" },
  { id: "calm", emoji: "😌", label: "平静", color: "#6BCB77" },
  { id: "sad", emoji: "😢", label: "悲伤", color: "#4D96FF" },
  { id: "anxious", emoji: "😰", label: "焦虑", color: "#FF8C42" },
  { id: "angry", emoji: "😤", label: "愤怒", color: "#FF6B6B" },
  { id: "fear", emoji: "😨", label: "恐惧", color: "#9B59B6" },
];

// 细分情绪（情绪命名效应 - 精确命名有助于情绪调节）
const EMOTION_DETAILS = {
  happy: ["开心", "兴奋", "满足", "感恩", "自豪", "希望", "爱", "幸福"],
  calm: ["放松", "平和", "安心", "舒适", "宁静", "自在", "淡然", "惬意"],
  sad: ["难过", "失落", "孤独", "沮丧", "无助", "思念", "遗憾", "心痛"],
  anxious: ["紧张", "担忧", "不安", "焦躁", "压力", "忐忑", "烦躁", "急躁"],
  angry: ["生气", "愤怒", "恼火", "不满", "委屈", "嫉妒", "厌恶", "憎恨"],
  fear: ["害怕", "恐惧", "担心", "不安", "惊慌", "畏惧", "忧虑", "惶恐"],
};

// 生活事件标签（认知行为疗法 - 识别触发因素）
const EVENT_CATEGORIES = [
  {
    id: "work",
    icon: "💼",
    label: "工作",
    events: ["会议", "项目", "加班", "同事", "领导", "晋升", "压力", "成就"],
  },
  {
    id: "relationship",
    icon: "❤️",
    label: "关系",
    events: ["家人", "朋友", "伴侣", "社交", "争吵", "和解", "陪伴", "独处"],
  },
  {
    id: "health",
    icon: "🏃",
    label: "健康",
    events: ["运动", "睡眠", "饮食", "疲劳", "生病", "康复", "体检", "休息"],
  },
  {
    id: "life",
    icon: "🏠",
    label: "生活",
    events: ["购物", "家务", "出行", "娱乐", "学习", "阅读", "音乐", "电影"],
  },
  {
    id: "finance",
    icon: "💰",
    label: "财务",
    events: ["收入", "支出", "储蓄", "投资", "账单", "购物", "理财", "借贷"],
  },
  {
    id: "growth",
    icon: "🌱",
    label: "成长",
    events: ["学习", "反思", "突破", "挑战", "目标", "计划", "习惯", "改变"],
  },
];

// 正念提示语（正念觉察原理）
const MINDFULNESS_QUOTES = [
  {
    text: "此刻的感受，只是暂时的访客。观察它，接纳它，让它自然流过。",
    author: "正念觉察",
  },
  {
    text: "情绪没有好坏之分，它们都是内心的信使，告诉我们内在的需求。",
    author: "情绪智慧",
  },
  {
    text: "深呼吸，感受此刻。你不需要改变任何事，只需要觉察。",
    author: "当下力量",
  },
  {
    text: "每一种情绪都值得被看见，每一个自己都值得被温柔对待。",
    author: "自我关怀",
  },
  { text: "不评判，不逃避，只是静静地与情绪同在。", author: "正念练习" },
  {
    text: "情绪是身体的语言，倾听它，理解它，与它和平共处。",
    author: "身心连接",
  },
  {
    text: "记录情绪，是与自己对话的开始，也是自我成长的起点。",
    author: "情绪日记",
  },
  {
    text: "当你能够命名情绪时，你就已经开始掌控它了。",
    author: "情绪命名效应",
  },
];

// 默认模拟记录数据
const DEFAULT_RECORDS = [
  {
    id: 1,
    date: new Date().toISOString(),
    mood: "happy",
    emotion: "满足",
    intensity: 7,
    events: ["项目", "成就"],
    note: "今天完成了一个重要的项目，感觉很有成就感。团队的配合也很默契。",
    time: "14:30",
  },
  {
    id: 2,
    date: new Date(Date.now() - 86400000).toISOString(),
    mood: "calm",
    emotion: "放松",
    intensity: 6,
    events: ["阅读", "休息"],
    note: "周末在家看了一本好书，泡了杯茶，很惬意的一天。",
    time: "20:15",
  },
  {
    id: 3,
    date: new Date(Date.now() - 86400000 * 2).toISOString(),
    mood: "anxious",
    emotion: "压力",
    intensity: 8,
    events: ["会议", "项目"],
    note: "明天有重要的汇报，准备了很久但还是有些紧张。",
    time: "22:00",
  },
  {
    id: 4,
    date: new Date(Date.now() - 86400000 * 3).toISOString(),
    mood: "sad",
    emotion: "思念",
    intensity: 5,
    events: ["家人", "独处"],
    note: "想起了远方的家人，有点想家了。",
    time: "21:30",
  },
  {
    id: 5,
    date: new Date(Date.now() - 86400000 * 4).toISOString(),
    mood: "happy",
    emotion: "开心",
    intensity: 9,
    events: ["朋友", "娱乐"],
    note: "和老朋友聚会，聊了很多，笑得很开心！",
    time: "19:00",
  },
];

// 数据存储管理器
const DataManager = {
  STORAGE_KEY: "mood_diary_records",

  // 初始化数据
  init() {
    if (!localStorage.getItem(this.STORAGE_KEY)) {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(DEFAULT_RECORDS));
    }
  },

  // 获取所有记录
  getRecords() {
    this.init();
    const data = localStorage.getItem(this.STORAGE_KEY);
    const records = JSON.parse(data);
    // 转换日期字符串为Date对象
    return records.map((r) => ({
      ...r,
      date: new Date(r.date),
    }));
  },

  // 添加新记录
  addRecord(record) {
    const records = this.getRecords();
    const newRecord = {
      ...record,
      id: Date.now(),
      date: new Date().toISOString(),
      time: new Date().toLocaleTimeString("zh-CN", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    records.unshift(newRecord);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(records));
    return newRecord;
  },

  // 删除记录
  deleteRecord(id) {
    const records = this.getRecords();
    const filtered = records.filter((r) => r.id !== id);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(filtered));
  },

  // 清除所有数据
  clearAll() {
    localStorage.removeItem(this.STORAGE_KEY);
    this.init();
  },

  // 获取统计数据
  getStats() {
    const records = this.getRecords();
    const now = new Date();
    const thisMonth = records.filter((r) => {
      const d = new Date(r.date);
      return (
        d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
      );
    });

    // 计算连续天数
    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    for (let i = 0; i < 365; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(checkDate.getDate() - i);
      const hasRecord = records.some((r) => {
        const rd = new Date(r.date);
        rd.setHours(0, 0, 0, 0);
        return rd.getTime() === checkDate.getTime();
      });
      if (hasRecord) {
        streak++;
      } else if (i > 0) {
        break;
      }
    }

    // 计算平均心情
    const avgMood =
      thisMonth.length > 0
        ? (
            thisMonth.reduce((sum, r) => sum + r.intensity, 0) /
            thisMonth.length
          ).toFixed(1)
        : "0";

    return {
      total: records.length,
      thisMonth: thisMonth.length,
      streak: streak,
      avgMood: avgMood,
    };
  },

  // 获取情绪分布
  getMoodDistribution() {
    const records = this.getRecords();
    const total = records.length;
    if (total === 0) return MOOD_DISTRIBUTION;

    const counts = {};
    records.forEach((r) => {
      counts[r.mood] = (counts[r.mood] || 0) + 1;
    });

    return MOOD_CATEGORIES.map((m) => ({
      mood: m.id,
      percent: Math.round(((counts[m.id] || 0) / total) * 100),
    })).sort((a, b) => b.percent - a.percent);
  },

  // 获取周趋势数据
  getWeekTrend() {
    const records = this.getRecords();
    const labels = ["周一", "周二", "周三", "周四", "周五", "周六", "周日"];
    const data = [0, 0, 0, 0, 0, 0, 0];
    const counts = [0, 0, 0, 0, 0, 0, 0];

    const now = new Date();
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - now.getDay() + 1);
    weekStart.setHours(0, 0, 0, 0);

    records.forEach((r) => {
      const rd = new Date(r.date);
      if (rd >= weekStart) {
        const dayIndex = (rd.getDay() + 6) % 7;
        data[dayIndex] += r.intensity;
        counts[dayIndex]++;
      }
    });

    return {
      labels,
      data: data.map((d, i) => (counts[i] > 0 ? Math.round(d / counts[i]) : 5)),
    };
  },
};

// 兼容旧代码的 MOCK_RECORDS（动态获取）
Object.defineProperty(window, "MOCK_RECORDS", {
  get: function () {
    return DataManager.getRecords();
  },
});

// 周趋势数据（动态）
Object.defineProperty(window, "WEEK_TREND_DATA", {
  get: function () {
    return DataManager.getWeekTrend();
  },
});

// 情绪分布数据（静态默认值，用于初始显示）
const MOOD_DISTRIBUTION = [
  { mood: "happy", percent: 35 },
  { mood: "calm", percent: 25 },
  { mood: "anxious", percent: 20 },
  { mood: "sad", percent: 12 },
  { mood: "angry", percent: 5 },
  { mood: "fear", percent: 3 },
];

// 事件关联数据
const EVENT_CORRELATIONS = [
  { event: "运动", icon: "🏃", mood: "happy", count: 12 },
  { event: "加班", icon: "💼", mood: "anxious", count: 8 },
  { event: "朋友", icon: "❤️", mood: "happy", count: 15 },
  { event: "睡眠不足", icon: "😴", mood: "sad", count: 6 },
  { event: "阅读", icon: "📚", mood: "calm", count: 10 },
];
