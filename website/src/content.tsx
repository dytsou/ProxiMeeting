import type { ReactNode } from 'react'

export const REPO = 'https://github.com/dytsou/ProxiMeeting'
export const DOWNLOAD = `${REPO}/releases/latest/download/ProxiMeeting.zip`

export type Content = {
  path: string
  other: { path: string; lang: string; name: string }
  skip: string
  nav: { label: string; day: string; install: string }
  menuBar: { meeting: string; clock: string }
  panel: { src: string; alt: string }
  hero: { title: ReactNode; text: string; download: string; homebrew: string; requirements: string }
  day: { title: string; rows: { time: string; title: string; text: string }[] }
  links: { title: string; text: string }
  privacy: { title: string; text: string }
  install: {
    title: string
    homebrew: ReactNode
    copy: string
    copied: string
    copyFailed: string
    zip: ReactNode
    firstTitle: string
    steps: ReactNode[]
    google: string
  }
  footer: { license: string; releases: string; issues: string }
}

export const en: Content = {
  path: '/',
  other: { path: '/zh-hant/', lang: 'zh-Hant', name: '中文' },
  skip: 'Skip to content',
  nav: { label: 'Main', day: 'What it does', install: 'Install' },
  menuBar: { meeting: 'Weekly standup', clock: 'Fri 25 Dec 09:41' },
  panel: {
    src: '/panel-en.webp',
    alt: 'The ProxiMeeting panel: a strip of days, then three meetings for today, each with a button to join on Meet, Zoom or Teams.',
  },
  hero: {
    title: 'Your next meeting is in the menu bar.',
    text: 'ProxiMeeting reads the calendar already on your Mac and shows what’s next, with a button to join the call.',
    download: 'Download for Mac',
    homebrew: 'Install with Homebrew',
    requirements: 'Free and open source. Needs Apple silicon and macOS 13 or later.',
  },
  day: {
    title: 'A day with ProxiMeeting',
    rows: [
      { time: '08:55', title: 'See what’s next', text: 'The time and title of your next meeting sit near the clock. When a meeting ends, the following one takes its place.' },
      { time: '10:00', title: 'Join in one click', text: 'If the event has a video link in its URL, notes or location, you get a join button next to it.' },
      { time: '11:30', title: 'Check another day', text: 'Press the left and right arrow keys to change days, or pick a date. Dots under each day show how many meetings it has.' },
      { time: '14:00', title: 'Skip a meeting', text: 'Archive a meeting you won’t attend and the menu bar shows the next one instead.' },
      { time: '18:00', title: 'Finish for the day', text: 'You can have the menu bar item hide itself once today’s meetings are over. It comes back when there’s another one.' },
    ],
  },
  links: {
    title: 'Works with your video calls',
    text: 'You get join buttons for Zoom, Google Meet, Microsoft Teams, Webex and Whereby links.',
  },
  privacy: {
    title: 'Your calendar stays on your Mac',
    text: 'ProxiMeeting reads events from the macOS Calendar app, so you don’t need another account. It goes online only to check GitHub for updates and download them.',
  },
  install: {
    title: 'Install',
    homebrew: <>With <a href="https://brew.sh">Homebrew</a>:</>,
    copy: 'Copy',
    copied: 'Copied',
    copyFailed: 'Copy failed',
    zip: <>Or <a href={DOWNLOAD}>download the zip</a>, open it, and move ProxiMeeting to your Applications folder.</>,
    firstTitle: 'The first time you open it',
    steps: [
      <>macOS says it can’t verify the app, because Apple hasn’t notarized it. If you trust the <a href={REPO}>source</a>, go to <b>System Settings → Privacy &amp; Security</b> and choose <b>Open Anyway</b>.</>,
      <>Look for the calendar icon near the clock. ProxiMeeting doesn’t appear in the Dock.</>,
      <>Click the icon and choose <b>Grant Access</b> so it can read your calendar.</>,
    ],
    google: 'If you use Google Calendar, add your Google account to the Calendar app first. Its events will then show up in ProxiMeeting.',
  },
  footer: { license: 'MIT License', releases: 'Releases', issues: 'Report a problem' },
}

export const zhHant: Content = {
  path: '/zh-hant/',
  other: { path: '/', lang: 'en', name: 'English' },
  skip: '跳到主要內容',
  nav: { label: '主選單', day: '功能', install: '安裝' },
  menuBar: { meeting: '每週站立會議', clock: '12月25日 週五 09:41' },
  panel: {
    src: '/panel-zh.webp',
    alt: 'ProxiMeeting 面板：上方是日期列，下方是今天的三場會議，各有 Meet、Zoom 或 Teams 的加入按鈕。',
  },
  hero: {
    title: <>下一場會議，<wbr />就在選單列。</>,
    text: 'ProxiMeeting 會讀取 Mac 上現有的行事曆，顯示下一場會議，並附上加入按鈕。',
    download: '下載 Mac 版',
    homebrew: '用 Homebrew 安裝',
    requirements: '免費、開放原始碼。需要 Apple 晶片與 macOS 13 以上版本。',
  },
  day: {
    title: 'ProxiMeeting 的一天',
    rows: [
      { time: '08:55', title: '看下一場是什麼', text: '下一場會議的時間和名稱就在時鐘附近。會議結束後，會自動換成再下一場。' },
      { time: '10:00', title: '一鍵加入', text: '只要活動的網址、備註或地點裡有視訊連結，旁邊就會出現加入按鈕。' },
      { time: '11:30', title: '看其他日期', text: '按左右方向鍵換日期，也可以直接選某一天。日期下方的圓點代表當天有幾場會議。' },
      { time: '14:00', title: '跳過一場會議', text: '把不參加的會議封存，選單列就會改顯示下一場。' },
      { time: '18:00', title: '今天的會議結束了', text: '你可以設定在當天會議結束後隱藏選單列圖示，有下一場時會再出現。' },
    ],
  },
  links: {
    title: '支援常用的視訊會議',
    text: 'Zoom、Google Meet、Microsoft Teams、Webex 和 Whereby 的連結都會有加入按鈕。',
  },
  privacy: {
    title: '行事曆留在你的 Mac 上',
    text: 'ProxiMeeting 從 macOS 的「行事曆」App 讀取活動，所以不用另外註冊帳號。它只會為了檢查和下載更新而連線到 GitHub。',
  },
  install: {
    title: '安裝',
    homebrew: <>使用 <a href="https://brew.sh">Homebrew</a>：</>,
    copy: '複製',
    copied: '已複製',
    copyFailed: '複製失敗',
    zip: <>或<a href={DOWNLOAD}>下載 zip</a>，解壓縮後把 ProxiMeeting 移到「應用程式」檔案夾。</>,
    firstTitle: '第一次開啟時',
    steps: [
      <>macOS 會提示無法驗證這個 App，因為它沒有經過 Apple 公證。如果你信任<a href={REPO}>原始碼</a>，請到<b>系統設定 → 隱私權與安全性</b>，選擇<b>強制打開</b>。</>,
      <>在時鐘附近找行事曆圖示。ProxiMeeting 不會出現在 Dock。</>,
      <>按一下圖示，選擇<b>授權存取</b>，讓它讀取你的行事曆。</>,
    ],
    google: '如果你用 Google 日曆，請先在「行事曆」App 加入 Google 帳號，活動就會出現在 ProxiMeeting。',
  },
  footer: { license: 'MIT 授權', releases: '版本紀錄', issues: '回報問題' },
}
