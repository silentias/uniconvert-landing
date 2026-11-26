import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'
import { version } from '../package.json'
import { downloads } from './releases'

const repository = 'https://github.com/silentias/uniconvert'
const releases = `${repository}/releases/latest`


function App() {
  return <>
    <a className="skip-link" href="#main">Перейти к содержимому</a>
    <header className="page-width flex items-center justify-between py-6">
      <a href="#" className="flex items-center gap-3 text-xl sm:text-2xl font-semibold tracking-tight" aria-label="UniConvert — главная"><img src="/icon.png" width="48" height="48" className="size-10 sm:size-12" alt="" />UniConvert</a>
      <nav className="flex items-center gap-4 sm:gap-6 text-sm" aria-label="Навигация"><a className="nav-source text-slate-400 hover:text-white" href={repository}>Исходный код</a><a className="small-button" href="#download">Скачать</a></nav>
    </header>

    <main id="main">
      <section className="page-width hero-grid grid items-center gap-14 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <p className="mb-6 flex items-center gap-2 text-xs font-medium uppercase tracking-[.16em] text-slate-400">Локальный конвертер файлов</p>
          <h1 className="text-[clamp(2.8rem,5.6vw,4.6rem)] font-semibold leading-[1.07] tracking-[-.055em]">Ваши файлы.<br />В нужном <span className="text-blue-400">формате.</span></h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-slate-400">Изображения, аудио и видео — в одном простом приложении. Без загрузки файлов на сервер.</p>
          <div className="mt-8 flex flex-wrap items-center gap-4"><a className="primary-button" href="#download">Скачать UniConvert</a><a className="text-sm text-slate-400 underline-offset-4 hover:underline" href="#features">Что умеет приложение</a></div>
          <p className="mt-4 text-xs text-slate-500">Версия {version} · Windows, macOS и Linux · Бесплатно для личного использования и работы</p>
        </div>

        <figure className="demo-shell" aria-label="Интерфейс UniConvert: обработка аудио">
          <img src="/interface-audio.png" width="655" height="798" className="block h-auto w-full" alt="Тёмный интерфейс UniConvert: звуковая волна, выбор фрагмента аудио и настройки конвертации в WAV" fetchPriority="high" />
        </figure>
      </section>

      <section id="features" className="page-width scroll-mt-8 border-t border-white/10 py-14">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-3"><h2 className="text-2xl font-semibold tracking-tight">Всё необходимое. Без лишнего.</h2></div>
        <div className="mb-10 rounded-xl border border-white/10 bg-[#15171c] p-6">
          <p className="mb-3 text-xs font-medium uppercase tracking-widest text-blue-400">UniConvert {version}</p>
          <h3 className="text-xl font-semibold tracking-tight">Ваш конвертер. Теперь на трёх платформах.</h3>
          <p className="mt-3 max-w-2xl text-base leading-7 text-slate-300">Готовые сборки для Windows, macOS с Apple Silicon и Intel, а также Linux x64 уже доступны.</p>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">Загрузите видео и выберите «Аудио», чтобы сохранить его первую звуковую дорожку в MP3, WAV, FLAC или другом аудиоформате. С настройками звука, прогрессом, отменой и записью в историю.</p>
          <p className="mt-2 text-xs leading-5 text-slate-500">Предпросмотр и обрезка при извлечении из видео пока недоступны. Текущая версия приложения теперь отображается в настройках.</p>
        </div>
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-4">{[
          ['01', 'Конвертация', 'Основные форматы изображений, аудио и видео. Качество и параметры — под вашу задачу.'],
          ['02', 'Работа со звуком', 'Извлекайте аудио из видео. Для аудиозаписей доступны прослушивание и обрезка; для конвертации — громкость, темп и нормализация.'],
          ['03', 'Метаданные', 'Свойства медиа, EXIF изображений и отдельный анализ Gerber-файлов.'],
          ['04', 'История и настройки', 'Последние конвертации всегда под рукой. Выбранные параметры сохраняются.'],
        ].map(([number, title, description]) => <article key={number}><span className="text-xs font-medium text-blue-400">{number}</span><h3 className="mt-3 font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-400">{description}</p></article>)}</div>
      </section>

      <section id="download" className="page-width scroll-mt-8 py-8 pb-16">
        <div className="download-panel flex flex-col gap-8 rounded-2xl border border-white/10 bg-[#15171c] px-6 py-10 sm:p-12">
          <div className="flex flex-col items-center gap-4 text-center">
            <img src="/icon.png" width="56" height="56" alt="" />
            <p className="text-sm font-medium text-blue-400">UniConvert {version}</p>
            <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">Выберите свою систему.</h2>
            <p className="text-base text-slate-400">Один конвертер для Windows, macOS и Linux.</p>
          </div>
          <div className="flex flex-col divide-y divide-white/10 border-y border-white/10">
            {downloads.map(({ platform, description, files, instructions }) => (
              <article key={platform} className="flex min-w-0 flex-col gap-5 py-7">
                <div>
                  <h3 className="text-xl font-semibold">{platform}</h3>
                  <p className="mt-1 text-sm text-slate-400">{description}</p>
                </div>
                <div className="flex flex-wrap gap-4">
                  {files.map(({ label, detail, url }) => (
                    <div key={url} className="flex w-full flex-col gap-2 sm:w-auto">
                      <a className="primary-button" href={url}>{label}</a>
                      <p className="text-center text-xs text-slate-400">{detail}</p>
                    </div>
                  ))}
                </div>
                <details className="text-sm text-slate-400">
                  <summary className="w-fit cursor-pointer rounded-sm py-1 text-slate-300 hover:text-white">Установка и требования</summary>
                  <p className="mt-3 max-w-2xl text-base leading-7">{instructions}</p>
                </details>
              </article>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-slate-400">
            <a className="hover:text-white" href={releases}>Все файлы и описание релиза</a>
            <a className="hover:text-white" href={`${repository}/blob/HEAD/docs/UNIX-README.txt`}>Инструкция для macOS и Linux</a>
          </div>
        </div>
      </section>
    </main>
    <footer className="page-width flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-7 text-xs text-slate-400"><span>© {new Date().getFullYear()} UniConvert</span><div className="flex gap-5"><a href={repository} className="hover:text-white">GitHub</a><a href={`${repository}/blob/HEAD/LICENSE`} className="hover:text-white">Лицензия</a></div><span>Бесплатное использование. Перепродажа запрещена.</span></footer>
  </>
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)