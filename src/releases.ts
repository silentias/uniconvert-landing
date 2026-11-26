// Published assets verified against GitHub Releases, tag v1.1.0.
const base = 'https://github.com/silentias/uniconvert/releases/download/v1.1.0'

export const downloads = [
  {
    platform: 'Windows',
    description: 'Windows x64 · установка в Program Files',
    files: [{ label: 'Скачать Setup.exe', detail: 'x64 · 39,8 МБ', url: `${base}/UniConvert-1.1.0-Windows-x64-Setup.exe` }],
    instructions: 'Запустите установщик. Нужны права администратора. FFmpeg и FFprobe включены; при необходимости установщик загрузит WebView2. Windows может показать предупреждение о неизвестном издателе.',
  },
  {
    platform: 'macOS',
    description: 'Отдельные сборки для Apple Silicon и Intel',
    files: [
      { label: 'Скачать для Apple Silicon', detail: 'M1 и новее · DMG · 6,1 МБ', url: `${base}/uniconvert_1.1.0_aarch64.dmg` },
      { label: 'Скачать для Intel', detail: 'x64 · DMG · 6,4 МБ', url: `${base}/uniconvert_1.1.0_x64.dmg` },
    ],
    instructions: 'Откройте DMG и перенесите UniConvert в Applications. Сборка не нотарифицирована Apple: при первом запуске может потребоваться разрешение в настройках безопасности macOS. Для аудио и видео установите FFmpeg/FFprobe отдельно и настройте доступ к ним по инструкции проекта.',
  },
  {
    platform: 'Linux',
    description: 'x64 · архив с приложением и CLI',
    files: [{ label: 'Скачать архив для Linux', detail: 'x64 · tar.gz · 8,4 МБ', url: `${base}/linux-x64.tar.gz` }],
    instructions: 'Распакуйте архив и запустите uniconvert из терминала. Требуются совместимые библиотеки WebKitGTK 4.1. Для аудио и видео установите FFmpeg/FFprobe отдельно. Это архив, а не DEB-пакет или AppImage.',
  },
]