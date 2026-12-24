export const REPO = 'https://github.com/dytsou/ProxiMeeting'
export const DOWNLOAD = `${REPO}/releases/latest/download/ProxiMeeting.zip`

export type Content = Readonly<ReturnType<typeof getContent>>

/** All page copy, with both languages side by side so a change to one is hard to miss in the other. */
export function getContent(lang: string) {
  const isChinese = lang === 'zh-Hant'
  const t = <T,>(en: T, zh: T) => (isChinese ? zh : en)

  return {
    path: t('/', '/zh-hant/'),
    other: { path: t('/zh-hant/', '/'), lang: t('zh-Hant', 'en'), name: t('中文', 'English') },
    skip: t('Skip to content', '跳到主要內容'),
    nav: { label: t('Main', '主選單'), day: t('What it does', '功能'), install: t('Install', '安裝') },
    menuBar: { meeting: t('Weekly standup', '每週站立會議'), clock: t('Fri 25 Dec 09:41', '12月25日 週五 09:41') },
    panel: {
      src: t('/panel-en.webp', '/panel-zh.webp'),
      alt: t(
        'The ProxiMeeting panel: a strip of days, then three meetings for today, each with a button to join on Meet, Zoom or Teams.',
        'ProxiMeeting 面板：上方是日期列，下方是今天的三場會議，各有 Meet、Zoom 或 Teams 的加入按鈕。',
      ),
    },
    hero: {
      title: t(<>Your next meeting is in the menu bar.</>, <>下一場會議，<wbr />就在選單列。</>),
      text: t(
        'ProxiMeeting reads the calendar already on your Mac and shows what’s next, with a button to join the call.',
        'ProxiMeeting 會讀取 Mac 上現有的行事曆，顯示下一場會議，並附上加入按鈕。',
      ),
      download: t('Download for Mac', '下載 Mac 版'),
      homebrew: t('Install with Homebrew', '用 Homebrew 安裝'),
      requirements: t(
        'Free and open source. Needs Apple silicon and macOS 13 or later.',
        '免費、開放原始碼。需要 Apple 晶片與 macOS 13 以上版本。',
      ),
    },
    day: {
      title: t('A day with ProxiMeeting', 'ProxiMeeting 的一天'),
      rows: [
        {
          time: '08:55',
          title: t('See what’s next', '看下一場是什麼'),
          text: t(
            'The time and title of your next meeting sit near the clock. When a meeting ends, the following one takes its place.',
            '下一場會議的時間和名稱就在時鐘附近。會議結束後，會自動換成再下一場。',
          ),
        },
        {
          time: '10:00',
          title: t('Join in one click', '一鍵加入'),
          text: t(
            'If the event has a video link in its URL, notes or location, you get a join button next to it.',
            '只要活動的網址、備註或地點裡有視訊連結，旁邊就會出現加入按鈕。',
          ),
        },
        {
          time: '11:30',
          title: t('Check another day', '看其他日期'),
          text: t(
            'Press the left and right arrow keys to change days, or pick a date. Dots under each day show how many meetings it has.',
            '按左右方向鍵換日期，也可以直接選某一天。日期下方的圓點代表當天有幾場會議。',
          ),
        },
        {
          time: '14:00',
          title: t('Skip a meeting', '跳過一場會議'),
          text: t(
            'Archive a meeting you won’t attend and the menu bar shows the next one instead.',
            '把不參加的會議封存，選單列就會改顯示下一場。',
          ),
        },
        {
          time: '18:00',
          title: t('Finish for the day', '今天的會議結束了'),
          text: t(
            'You can have the menu bar item hide itself once today’s meetings are over. It comes back when there’s another one.',
            '你可以設定在當天會議結束後隱藏選單列圖示，有下一場時會再出現。',
          ),
        },
      ],
    },
    links: {
      title: t('Works with your video calls', '支援常用的視訊會議'),
      text: t(
        'You get join buttons for Zoom, Google Meet, Microsoft Teams, Webex and Whereby links.',
        'Zoom、Google Meet、Microsoft Teams、Webex 和 Whereby 的連結都會有加入按鈕。',
      ),
    },
    privacy: {
      title: t('Your calendar stays on your Mac', '行事曆留在你的 Mac 上'),
      text: t(
        'ProxiMeeting reads events from the macOS Calendar app, so you don’t need another account. It goes online only to check GitHub for updates and download them.',
        'ProxiMeeting 從 macOS 的「行事曆」App 讀取活動，所以不用另外註冊帳號。它只會為了檢查和下載更新而連線到 GitHub。',
      ),
    },
    install: {
      title: t('Install', '安裝'),
      homebrew: t(
        <>With <a href="https://brew.sh">Homebrew</a>:</>,
        <>使用 <a href="https://brew.sh">Homebrew</a>：</>,
      ),
      copy: t('Copy', '複製'),
      copied: t('Copied', '已複製'),
      copyFailed: t('Copy failed', '複製失敗'),
      zip: t(
        <>Or <a href={DOWNLOAD}>download the zip</a>, open it, and move ProxiMeeting to your Applications folder.</>,
        <>或<a href={DOWNLOAD}>下載 zip</a>，解壓縮後把 ProxiMeeting 移到「應用程式」檔案夾。</>,
      ),
      firstTitle: t('The first time you open it', '第一次開啟時'),
      verify: t(
        <>macOS says it can’t verify the app, because Apple hasn’t notarized it. If you trust the <a href={REPO}>source</a>, go to <b>System Settings → Privacy &amp; Security</b> and choose <b>Open Anyway</b>.</>,
        <>macOS 會提示無法驗證這個 App，因為它沒有經過 Apple 公證。如果你信任<a href={REPO}>原始碼</a>，請到<b>系統設定 → 隱私權與安全性</b>，選擇<b>強制打開</b>。</>,
      ),
      find: t(
        'Look for the calendar icon near the clock. ProxiMeeting doesn’t appear in the Dock.',
        '在時鐘附近找行事曆圖示。ProxiMeeting 不會出現在 Dock。',
      ),
      grant: t(
        <>Click the icon and choose <b>Grant Access</b> so it can read your calendar.</>,
        <>按一下圖示，選擇<b>授權存取</b>，讓它讀取你的行事曆。</>,
      ),
      google: t(
        'If you use Google Calendar, add your Google account to the Calendar app first. Its events will then show up in ProxiMeeting.',
        '如果你用 Google 日曆，請先在「行事曆」App 加入 Google 帳號，活動就會出現在 ProxiMeeting。',
      ),
    },
    footer: {
      license: t('MIT License', 'MIT 授權'),
      releases: t('Releases', '版本紀錄'),
      issues: t('Report a problem', '回報問題'),
    },
  }
}
