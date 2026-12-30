import type { AssistantMode } from '../types/chat';

export type CodeCategory = 'all' | 'games' | 'apps' | 'wifi' | 'network' | 'connect' | 'scripts';

export interface CodeSnippetItem {
  id: string;
  category: Exclude<CodeCategory, 'all'>;
  platform: string;
  language: string;
  fileExt: string;
  mode?: AssistantMode;
  title: { ru: string; kk: string; en: string };
  description: { ru: string; kk: string; en: string };
  code: string;
  askPrompt: { ru: string; kk: string; en: string };
}

export interface CodeQuickIdea {
  id: string;
  target: 'auto' | 'games' | 'html' | 'wifi';
  label: { ru: string; kk: string; en: string };
  prompt: { ru: string; kk: string; en: string };
}

export const CODE_QUICK_IDEAS: CodeQuickIdea[] = [
  {
    id: 'idea-snake',
    target: 'games',
    label: {
      ru: 'Создать игру «Змейка»',
      kk: '«Жылан» ойынын жасау',
      en: 'Create Snake game',
    },
    prompt: {
      ru: 'Создай красивую игру «Змейка» с очками, рекордом, управлением с клавиатуры и кнопками для телефона',
      kk: 'Ұпай, рекорд және телефон батырмалары бар әдемі «Жылан» ойынын жасап бер',
      en: 'Create a polished Snake game with score, high score, keyboard and mobile touch controls',
    },
  },
  {
    id: 'idea-wifi-boost',
    target: 'wifi',
    label: {
      ru: 'Улучшить Wi-Fi и каналы',
      kk: 'Wi-Fi мен арналарды жақсарту',
      en: 'Boost Wi-Fi & channels',
    },
    prompt: {
      ru: 'Подключи к проверке каналов Wi-Fi, покажи самый свободный канал и дай код, чтобы ускорить интернет на Windows и телефоне',
      kk: 'Wi-Fi арналарын тексеріп, ең бос арнаны табатын және интернетті жылдамдататын код бер',
      en: 'Scan nearby Wi-Fi channels to pick the cleanest one and give me code to boost internet speed',
    },
  },
  {
    id: 'idea-wifi-connect',
    target: 'wifi',
    label: {
      ru: 'Подключиться к Wi-Fi',
      kk: 'Wi-Fi-ға қосылу',
      en: 'Connect to Wi-Fi',
    },
    prompt: {
      ru: 'Дай код и простую инструкцию словами, как подключиться к Wi-Fi через терминал, QR-код или узнать сохранённый пароль',
      kk: 'Терминал, QR-код арқылы Wi-Fi-ға қосылу және сақталған құпия сөзді көру кодын бер',
      en: 'Give me code and simple steps to connect to Wi-Fi via terminal, QR code, or view saved password',
    },
  },
  {
    id: 'idea-calculator',
    target: 'html',
    label: {
      ru: 'Создать умный калькулятор',
      kk: 'Ақылды калькулятор жасау',
      en: 'Build a calculator app',
    },
    prompt: {
      ru: 'Создай удобный современный калькулятор с историей вычислений, процентами и тёмной темой',
      kk: 'Есептеу тарихы, пайыздар және қараңғы тақырыбы бар ыңғайлы калькулятор жаса',
      en: 'Build a sleek calculator app with calculation history, percentages, and dark mode',
    },
  },
  {
    id: 'idea-clicker',
    target: 'games',
    label: {
      ru: 'Игра «Кликер / Реакция»',
      kk: '«Кликер / Реакция» ойыны',
      en: 'Clicker / Reaction game',
    },
    prompt: {
      ru: 'Сделай увлекательную мини-игру кликер с уровнями, улучшениями, эффектами и сохранением рекорда',
      kk: 'Деңгейлері, жақсартулары және рекорды бар қызықты кликер ойынын жасап бер',
      en: 'Build a fun clicker game with upgrades, levels, visual effects, and saved high score',
    },
  },
  {
    id: 'idea-tg-bot',
    target: 'auto',
    label: {
      ru: 'Telegram-бот на Python',
      kk: 'Python Telegram-бот',
      en: 'Python Telegram bot',
    },
    prompt: {
      ru: 'Напиши готового Telegram-бота на Python с командами /start, /help и кнопками, с понятными комментариями на русском',
      kk: '/start, /help командалары мен батырмалары бар Python Telegram-ботын түсінікті пікірлермен жаз',
      en: 'Write a ready-to-run Python Telegram bot with /start, /help, buttons, and clear comments',
    },
  },
];

export const CODES_LIBRARY: CodeSnippetItem[] = [
  {
    id: 'game-tictactoe-html',
    category: 'games',
    platform: 'HTML5 Game',
    language: 'html',
    fileExt: 'html',
    mode: 'games',
    title: {
      ru: 'Игра «Крестики-нолики» (можно сразу запустить)',
      kk: '«Крестик-нөл» ойыны (бірден ойнауға болады)',
      en: 'Tic-Tac-Toe game (ready to play)',
    },
    description: {
      ru: 'Готовая браузерная мини-игра на 2 игроков в одном файле. Нажмите «Создать в чате», чтобы улучшить графику или добавить игру против ИИ.',
      kk: 'Бір файлдағы екі ойыншыға арналған дайын шағын ойын. ИИ-ға қарсы режим қосу үшін «Чатта ашу» батырмасын басыңыз.',
      en: 'Playable two-player browser mini-game in one file. Open in chat to add AI opponent or custom visuals.',
    },
    code: `<!DOCTYPE html>
<html lang="ru"><head><meta charset="UTF-8"><title>Крестики-нолики</title>
<style>body{margin:0;height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#0f172a;color:#fff;font-family:sans-serif}
.g{display:grid;grid-template-columns:repeat(3,90px);gap:8px;margin:16px}
button.c{height:90px;font-size:40px;font-weight:700;border:0;border-radius:14px;background:#1e293b;color:#38bdf8;cursor:pointer}
button.r{padding:10px 20px;border:0;border-radius:10px;background:#6366f1;color:#fff;cursor:pointer}</style></head>
<body><h2 id="s">Ход: X</h2><div class="g" id="b"></div><button class="r" onclick="init()">Заново</button>
<script>let t='X',a=[],w=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function init(){t='X';a=Array(9).fill('');s.textContent='Ход: X';b.innerHTML='';
a.forEach((_,i)=>{const e=document.createElement('button');e.className='c';e.onclick=()=>{
if(a[i]||win())return;a[i]=t;e.textContent=t;const r=win();
s.textContent=r?'Победил: '+r:a.every(Boolean)?'Ничья!':'Ход: '+(t=t==='X'?'O':'X')};b.appendChild(e)})}
function win(){for(const[x,y,z]of w)if(a[x]&&a[x]===a[y]&&a[x]===a[z])return a[x];return ''}init()</script></body></html>`,
    askPrompt: {
      ru: 'Сделай красивую игру «Крестики-нолики» в одном файле ```html: добавь выбор игры против умного ИИ, счёт побед, подсветку выигрышной линии и плавные анимации.',
      kk: 'Бір ```html файлда әдемі «Крестик-нөл» ойынын жаса: ИИ-ға қарсы ойнау, жеңіс есебі және анимация қос.',
      en: 'Upgrade this Tic-Tac-Toe game into a polished single-file ```html app with an AI opponent, score tracker, winning highlight, and animations.',
    },
  },
  {
    id: 'game-snake-prompt',
    category: 'games',
    platform: 'HTML5 Canvas',
    language: 'html',
    fileExt: 'html',
    mode: 'games',
    title: {
      ru: 'Аркадная игра «Змейка» (генерация в 1 клик)',
      kk: '«Жылан» аркада ойыны',
      en: 'Arcade Snake game (1-click build)',
    },
    description: {
      ru: 'Опишите словами правила или нажмите «Создать в чате» — SAKO AI соберёт полную рабочую игру с запуском прямо внутри чата.',
      kk: '«Чатта жасау» батырмасын бассаңыз, SAKO AI тікелей ойнауға болатын толық ойын жасап береді.',
      en: 'Launch in chat to have SAKO AI build a complete playable Snake game right in the live preview.',
    },
    code: `// Скажи словами что добавить:
// - Скорость змейки и уровни
// - Стены или проход сквозь края
// - Бонусы, звуки и кнопки для телефона
// Нажми «Создать / Подстроить в чате» ниже!`,
    askPrompt: {
      ru: 'Создай полноценную современную игру «Змейка» на HTML5 Canvas в одном ```html файле: тёмный неоновый стиль, счёт, рекорд в localStorage, пауза, ускорение и удобные сенсорные кнопки для телефона.',
      kk: 'Бір ```html файлда HTML5 Canvas «Жылан» ойынын жаса: ұпай, рекорд, кідірту және телефонға арналған басқару батырмалары болсын.',
      en: 'Build a complete modern HTML5 Canvas Snake game in a single ```html file with score, localStorage high score, pause, and mobile touch controls.',
    },
  },
  {
    id: 'app-password-gen-html',
    category: 'apps',
    platform: 'HTML + JS App',
    language: 'html',
    fileExt: 'html',
    mode: 'html',
    title: {
      ru: 'Генератор надёжных паролей',
      kk: 'Күшті құпия сөз генераторы',
      en: 'Strong password generator app',
    },
    description: {
      ru: 'Готовое мини-приложение для создания паролей для Wi-Fi и аккаунтов с кнопкой копирования.',
      kk: 'Wi-Fi және аккаунттарға арналған қауіпсіз құпия сөз жасайтын шағын қолданба.',
      en: 'Ready-to-run mini web app that generates secure passwords for Wi-Fi and accounts.',
    },
    code: `<!DOCTYPE html>
<html lang="ru"><head><meta charset="UTF-8"><title>Генератор паролей</title>
<style>body{font-family:sans-serif;background:#0f172a;color:#fff;display:flex;justify-content:center;align-items:center;height:100vh;margin:0}
.box{background:#1e293b;padding:24px;border-radius:16px;width:320px;text-align:center}
input{width:100%;padding:12px;border-radius:10px;border:0;font-size:16px;margin:12px 0;text-align:center;box-sizing:border-box}
button{padding:10px 18px;border:0;border-radius:10px;background:#6366f1;color:#fff;font-weight:600;cursor:pointer;margin:4px}</style></head>
<body><div class="box"><h3>Генератор паролей</h3><input id="p" readonly>
<div><button onclick="gen()">Создать</button><button onclick="navigator.clipboard.writeText(p.value)">Копировать</button></div></div>
<script>function gen(){const c='abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789!@#$%';
let s='';for(let i=0;i<16;i++)s+=c[Math.floor(Math.random()*c.length)];p.value=s}gen()</script></body></html>`,
    askPrompt: {
      ru: 'Создай красивый расширенный генератор паролей в одном файле ```html: длина от 6 до 32, галочки (цифры, символы, заглавные), оценка надёжности и быстрое копирование.',
      kk: 'Бір ```html файлда ұзындығын таңдайтын, беріктігін көрсететін әдемі құпия сөз генераторын жасап бер.',
      en: 'Build a polished password generator in a single ```html file with length slider, character toggles, strength meter, and copy button.',
    },
  },
  {
    id: 'app-timer-pomodoro',
    category: 'apps',
    platform: 'HTML + JS App',
    language: 'html',
    fileExt: 'html',
    mode: 'html',
    title: {
      ru: 'Таймер и секундомер в одном файле',
      kk: 'Таймер және секундомер',
      en: 'Timer & stopwatch mini-app',
    },
    description: {
      ru: 'Удобная веб-вещь для учёбы, игр и тренировок. Можно открыть прямо в предпросмотре.',
      kk: 'Оқу, ойын және жаттығуға арналған ыңғайлы таймер мен секундомер.',
      en: 'Handy web app for studying, gaming, and workouts. Runs straight in live preview.',
    },
    code: `// Хочешь свою вещь? Напиши словами в поле выше:
// «Создай таймер Помодоро с музыкой и списком задач»
// «Создай трекер привычек с сохранением»
// «Создай конвертер валют и температур»`,
    askPrompt: {
      ru: 'Создай стильное приложение «Таймер и Секундомер» в одном файле ```html: переключение режимов (таймер / секундомер / Помодоро 25 мин), круги, звук окончания и адаптация под телефон.',
      kk: 'Бір ```html файлда таймер, секундомер және Помодоро режимдері бар әдемі қолданба жасап бер.',
      en: 'Build a stylish Timer & Stopwatch web app in a single ```html file with Pomodoro mode, laps, alert sound, and mobile layout.',
    },
  },
  {
    id: 'wifi-scan-channels-win',
    category: 'wifi',
    platform: 'Windows CMD',
    language: 'cmd',
    fileExt: 'bat',
    title: {
      ru: 'Анализ каналов Wi-Fi рядом',
      kk: 'Жақын маңдағы Wi-Fi арналарын көру',
      en: 'Scan nearby Wi-Fi channels',
    },
    description: {
      ru: 'Показывает каналы, частоту и силу сигнала всех соседних роутеров, чтобы выбрать самый свободный канал (1, 6 или 11 для 2.4 ГГц; 36–48 для 5 ГГц).',
      kk: 'Ең бос арнаны таңдау үшін барлық көрші роутерлердің арналарын, жиілігін және сигнал күшін көрсетеді.',
      en: 'Shows channel, band, and signal strength of nearby routers so you can pick the least crowded channel.',
    },
    code: `:: Что делает: показывает все соседние Wi-Fi сети, их каналы и силу сигнала
netsh wlan show networks mode=bssid`,
    askPrompt: {
      ru: 'Объясни простыми словами, как по результату команды netsh wlan show networks mode=bssid выбрать лучший свободный канал Wi-Fi и поменять его в роутере.',
      kk: 'netsh wlan show networks mode=bssid командасының нәтижесі арқылы ең жақсы бос Wi-Fi арнасын қалай таңдап, роутерде ауыстыруға болатынын түсіндір.',
      en: 'Explain in plain words how to read netsh wlan show networks mode=bssid output to pick the best free Wi-Fi channel and set it on my router.',
    },
  },
  {
    id: 'wifi-current-status-win',
    category: 'wifi',
    platform: 'Windows CMD',
    language: 'cmd',
    fileExt: 'txt',
    title: {
      ru: 'Канал, скорость и сигнал текущего Wi-Fi',
      kk: 'Қазіргі Wi-Fi арнасы, жылдамдығы және сигналы',
      en: 'Current Wi-Fi channel, speed & signal',
    },
    description: {
      ru: 'Выводит точный канал, скорость соединения (Мбит/с), диапазон (2.4/5 ГГц) и процент качества сигнала.',
      kk: 'Қазіргі арнаны, қосылу жылдамдығын (Мбит/с), диапазонды және сигнал сапасын (%) көрсетеді.',
      en: 'Displays your active Wi-Fi channel, link rate (Mbps), band (2.4/5 GHz), and signal percentage.',
    },
    code: `:: Что делает: показывает твой текущий Wi-Fi, скорость, канал и сигнал
netsh wlan show interfaces`,
    askPrompt: {
      ru: 'Помоги расшифровать вывод команды netsh wlan show interfaces и подскажи, как улучшить скорость и сигнал моего Wi-Fi.',
      kk: 'netsh wlan show interfaces нәтижесін талдап, Wi-Fi жылдамдығы мен сигналын қалай жақсартуға болатынын айт.',
      en: 'Help me read netsh wlan show interfaces output and suggest how to improve my Wi-Fi speed and signal.',
    },
  },
  {
    id: 'wifi-scan-linux',
    category: 'wifi',
    platform: 'Linux / Termux',
    language: 'bash',
    fileExt: 'sh',
    title: {
      ru: 'Список Wi-Fi каналов (Linux / Android)',
      kk: 'Wi-Fi арналарының тізімі (Linux)',
      en: 'List Wi-Fi channels (Linux)',
    },
    description: {
      ru: 'Удобная таблица всех сетей с номером канала, уровнем сигнала и диапазоном.',
      kk: 'Барлық желілердің арнасы, сигнал деңгейі және диапазоны бар кестені шығарады.',
      en: 'Shows a clean table of nearby Wi-Fi networks with channel, signal strength, and band.',
    },
    code: `# Показывает таблицу всех Wi-Fi сетей рядом: канал, сигнал, частота
nmcli -f IN-USE,SSID,BSSID,CHAN,SIGNAL,BAND dev wifi list`,
    askPrompt: {
      ru: 'Напиши команду и совет для Linux/Android, чтобы определить самый свободный канал Wi-Fi и улучшить связь.',
      kk: 'Linux/Android-та ең бос Wi-Fi арнасын анықтап, байланысты жақсартуға арналған команда мен кеңес бер.',
      en: 'Give me Linux/Android tips using nmcli to find the least congested Wi-Fi channel and improve signal quality.',
    },
  },
  {
    id: 'net-router-ip',
    category: 'network',
    platform: 'Windows CMD',
    language: 'cmd',
    fileExt: 'txt',
    title: {
      ru: 'Узнать IP роутера для смены канала',
      kk: 'Арнаны ауыстыру үшін роутер IP мекенжайын табу',
      en: 'Find router IP to change Wi-Fi channel',
    },
    description: {
      ru: 'Находит адрес панели управления роутером (обычно 192.168.1.1 или 192.168.0.1), где меняется канал и ширина Wi-Fi.',
      kk: 'Роутер баптауларының мекенжайын (әдетте 192.168.1.1 немесе 192.168.0.1) табады.',
      en: 'Finds your router admin gateway address (usually 192.168.1.1 or 192.168.0.1) where you switch Wi-Fi channels.',
    },
    code: `:: Находит IP адрес роутера (открой его в браузере, чтобы сменить канал)
ipconfig | findstr /i "Gateway Шлюз"`,
    askPrompt: {
      ru: 'Я узнал IP роутера (например 192.168.1.1). Напиши пошаговую инструкцию, как зайти в настройки и переключить канал Wi-Fi для максимальной скорости.',
      kk: 'Мен роутердің IP мекенжайын таптым. Жылдамдықты арттыру үшін баптауларға кіріп, Wi-Fi арнасын ауыстырудың қадамдық нұсқаулығын жаз.',
      en: 'I found my router IP. Write a clear step-by-step guide on logging into the router panel and switching the Wi-Fi channel for better speed.',
    },
  },
  {
    id: 'net-flush-dns-win',
    category: 'network',
    platform: 'Windows CMD',
    language: 'cmd',
    fileExt: 'bat',
    title: {
      ru: 'Очистка DNS и обновление IP (ускорить сеть)',
      kk: 'DNS тазалау және IP жаңарту',
      en: 'Flush DNS & renew IP address',
    },
    description: {
      ru: 'Сбрасывает старый кэш DNS и обновляет подключение — часто чинит тормозящий интернет и сайты.',
      kk: 'Ескі DNS кэшін тазалап, IP мекенжайды жаңартады — баяу интернетті жөндеуге көмектеседі.',
      en: 'Clears stale DNS cache and renews your local IP lease to fix slow browsing and drops.',
    },
    code: `:: Очищает кэш DNS и заново подключается к сети
ipconfig /flushdns
ipconfig /release
ipconfig /renew`,
    askPrompt: {
      ru: 'Создай подробный безопасный скрипт для Windows, который очистит DNS, обновит сеть и проверит пинг до 8.8.8.8.',
      kk: 'DNS тазалап, желіні жаңартып, 8.8.8.8 пингін тексеретін қауіпсіз Windows скриптін жасап бер.',
      en: 'Create a safe Windows script that flushes DNS, renews network settings, and checks ping to 8.8.8.8.',
    },
  },
  {
    id: 'net-fast-dns-ps',
    category: 'network',
    platform: 'PowerShell (Admin)',
    language: 'powershell',
    fileExt: 'ps1',
    title: {
      ru: 'Быстрый DNS Cloudflare + Google (1.1.1.1 / 8.8.8.8)',
      kk: 'Жылдам DNS орнату (1.1.1.1 / 8.8.8.8)',
      en: 'Set fast Cloudflare + Google DNS',
    },
    description: {
      ru: 'Ускоряет открытие сайтов и снижает задержку в играх на активном сетевом адаптере Windows.',
      kk: 'Windows желі адаптерінде сайттардың ашылуын жылдамдатып, пингті азайтады.',
      en: 'Configures Cloudflare (1.1.1.1) and Google (8.8.8.8) DNS on your active Windows network adapter.',
    },
    code: `# Включает быстрые DNS серверы 1.1.1.1 и 8.8.8.8
Get-NetAdapter | Where-Object {$_.Status -eq "Up"} | Set-DnsClientServerAddress -ServerAddresses ("1.1.1.1","8.8.8.8")`,
    askPrompt: {
      ru: 'Объясни, как запустить эту PowerShell команду для быстрых DNS 1.1.1.1 и 8.8.8.8, и дай команду, чтобы вернуть всё обратно на автомат.',
      kk: 'Осы PowerShell командасын қалай іске қосу керектігін түсіндіріп, DNS-ті автоматты түрде қайтару командасын да бер.',
      en: 'Explain how to run this PowerShell DNS command safely and include the command to revert back to automatic DNS.',
    },
  },
  {
    id: 'connect-wifi-password',
    category: 'connect',
    platform: 'Windows CMD',
    language: 'cmd',
    fileExt: 'txt',
    title: {
      ru: 'Узнать пароль сохранённого Wi-Fi',
      kk: 'Сақталған Wi-Fi құпия сөзін көру',
      en: 'View saved Wi-Fi password',
    },
    description: {
      ru: 'Замените ИМЯ_СЕТИ на название вашей сети — команда покажет сохранённый пароль в строке «Содержимое ключа».',
      kk: 'ЖЕЛІ_АТАУЫ орнына өз желіңіздің атын жазыңыз — сақталған құпия сөзді көрсетеді.',
      en: 'Replace NETWORK_NAME with your saved Wi-Fi name to reveal its password under Key Content.',
    },
    code: `:: 1. Показывает все сохранённые сети Wi-Fi
netsh wlan show profiles
:: 2. Показывает пароль выбранной сети (впиши её имя вместо ИМЯ_СЕТИ)
netsh wlan show profile name="ИМЯ_СЕТИ" key=clear`,
    askPrompt: {
      ru: 'Помоги пошагово посмотреть пароль от моего сохранённого Wi-Fi на Windows, Android и iPhone.',
      kk: 'Windows, Android және iPhone құрылғыларында сақталған Wi-Fi құпия сөзін қалай көруге болатынын айт.',
      en: 'Show me step by step how to find a saved Wi-Fi password on Windows, Android, and iPhone.',
    },
  },
  {
    id: 'connect-wifi-qr',
    category: 'connect',
    platform: 'QR Wi-Fi',
    language: 'text',
    fileExt: 'txt',
    mode: 'html',
    title: {
      ru: 'Код быстрого подключения к Wi-Fi (QR-формат)',
      kk: 'Wi-Fi-ға жылдам қосылу коды (QR формат)',
      en: 'Quick Wi-Fi connect string (QR format)',
    },
    description: {
      ru: 'Стандартная строка для генерации QR-кода подключения к Wi-Fi без ввода пароля вручную.',
      kk: 'Құпия сөзді қолмен термей-ақ Wi-Fi-ға қосылатын QR-код жасауға арналған стандартты жол.',
      en: 'Standard payload format used by Android and iOS cameras to join a Wi-Fi network by scanning a QR code.',
    },
    code: 'WIFI:T:WPA;S:ИМЯ_СЕТИ;P:ПАРОЛЬ;;',
    askPrompt: {
      ru: 'Сделай для меня готовый красивый HTML-генератор QR-кода для подключения к моему Wi-Fi (ввод имени сети и пароля), чтобы открыть в предпросмотре.',
      kk: 'Алдын ала қарауда ашуға болатын Wi-Fi QR-код генераторын HTML тілінде жасап бер.',
      en: 'Create a clean single-file HTML Wi-Fi QR code generator I can open in live preview.',
    },
  },
  {
    id: 'connect-linux-wifi',
    category: 'connect',
    platform: 'Linux (nmcli)',
    language: 'bash',
    fileExt: 'sh',
    title: {
      ru: 'Подключение к Wi-Fi через терминал',
      kk: 'Терминал арқылы Wi-Fi-ға қосылу',
      en: 'Connect to Wi-Fi via terminal',
    },
    description: {
      ru: 'Подключается к выбранной сети Wi-Fi из командной строки Linux.',
      kk: 'Linux терминалынан таңдалған Wi-Fi желісіне қосылады.',
      en: 'Connects directly to a Wi-Fi network from the Linux command line.',
    },
    code: `# Подключение к Wi-Fi: замени ИМЯ_СЕТИ и ПАРОЛЬ на свои
nmcli device wifi connect "ИМЯ_СЕТИ" password "ПАРОЛЬ"`,
    askPrompt: {
      ru: 'Покажи полезные команды nmcli для управления Wi-Fi и переподключения при обрыве связи.',
      kk: 'Wi-Fi желісін басқаруға және үзілгенде қайта қосуға арналған пайдалы nmcli командаларын көрсет.',
      en: 'Show useful nmcli commands for managing Wi-Fi and auto-reconnecting on disconnects.',
    },
  },
  {
    id: 'script-wifi-boost-bat',
    category: 'scripts',
    platform: 'Windows BAT',
    language: 'bat',
    fileExt: 'bat',
    title: {
      ru: 'Готовый .bat скрипт оптимизации Wi-Fi',
      kk: 'Wi-Fi оңтайландыруға арналған дайын .bat скрипт',
      en: 'Ready-to-run Windows Wi-Fi boost .bat script',
    },
    description: {
      ru: 'Очищает DNS, проверяет автонастройку TCP, показывает параметры Wi-Fi и замеряет пинг.',
      kk: 'DNS тазалайды, TCP баптауын тексереді, Wi-Fi күйі мен пингті көрсетеді.',
      en: 'Flushes DNS, ensures TCP auto-tuning is enabled, shows Wi-Fi stats, and runs a quick ping check.',
    },
    code: `@echo off
chcp 65001 >nul
echo === SAKO AI: Оптимизация сети и Wi-Fi ===
ipconfig /flushdns
netsh int tcp set global autotuninglevel=normal
echo.
echo --- Текущее подключение Wi-Fi ---
netsh wlan show interfaces
echo.
echo --- Проверка пинга (8.8.8.8) ---
ping -n 6 8.8.8.8
pause`,
    askPrompt: {
      ru: 'Улучши этот .bat скрипт оптимизации Wi-Fi и добавь в него меню с выбором: сброс DNS, анализ каналов Wi-Fi и проверка пинга.',
      kk: 'Осы Wi-Fi оңтайландыру .bat скриптін жақсартып, DNS тазалау, арналарды талдау және пинг тексеру мәзірін қос.',
      en: 'Upgrade this Wi-Fi optimization .bat script with an interactive menu for DNS flush, channel scan, and ping check.',
    },
  },
  {
    id: 'script-python-ping',
    category: 'scripts',
    platform: 'Python',
    language: 'python',
    fileExt: 'py',
    title: {
      ru: 'Проверка скорости отклика сети (Python)',
      kk: 'Желі жауап жылдамдығын тексеру (Python)',
      en: 'Network latency checker (Python)',
    },
    description: {
      ru: 'Простой скрипт без лишних библиотек — замеряет отклик до Cloudflare (1.1.1.1) и Google (8.8.8.8).',
      kk: 'Қосымша кітапханасыз 1.1.1.1 және 8.8.8.8 серверлеріне дейінгі кідірісті өлшейді.',
      en: 'Zero-dependency Python script measuring TCP response latency to 1.1.1.1 and 8.8.8.8.',
    },
    code: `# Проверяет какой DNS быстрее: Cloudflare (1.1.1.1) или Google (8.8.8.8)
import socket, time

targets = [("Cloudflare DNS", "1.1.1.1", 53), ("Google DNS", "8.8.8.8", 53)]
for name, host, port in targets:
    t0 = time.perf_counter()
    try:
        with socket.create_connection((host, port), timeout=3):
            ms = (time.perf_counter() - t0) * 1000
            print(f"{name} ({host}): {ms:.1f} ms")
    except OSError as e:
        print(f"{name} ({host}): error - {e}")`,
    askPrompt: {
      ru: 'Доработай этот Python скрипт, чтобы он проверял задержку каждые 5 секунд и показывал лучший DNS-сервер.',
      kk: 'Осы Python скриптін 5 секунд сайын тексеріп, ең жылдам DNS серверін көрсететіндей етіп жақсарт.',
      en: 'Extend this Python script to test latency every 5 seconds and recommend the fastest DNS server.',
    },
  },
];
