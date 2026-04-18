import { useEffect, useMemo, useState } from 'react'

const LOCAL_STORAGE_KEY = 'life-dashboard-v1'

const TABS = [
  { id: 'week', label: 'TYDZIEŃ' },
  { id: 'coach', label: '🧠 COACH' },
  { id: 'tracker', label: '📊 TRACKER' },
  { id: 'month', label: 'MIESIĄC' },
  { id: 'life', label: 'ŻYCIE' },
  { id: 'lists', label: 'LISTY' },
]

const WEEK_DAYS = [
  { key: 'poniedzialek', label: 'Poniedziałek' },
  { key: 'wtorek', label: 'Wtorek' },
  { key: 'sroda', label: 'Środa' },
  { key: 'czwartek', label: 'Czwartek' },
  { key: 'piatek', label: 'Piątek' },
  { key: 'sobota', label: 'Sobota' },
  { key: 'niedziela', label: 'Niedziela' },
]

const DAY_INDEX_TO_KEY = [
  'niedziela',
  'poniedzialek',
  'wtorek',
  'sroda',
  'czwartek',
  'piatek',
  'sobota',
]

const CATEGORY_CONFIG = {
  wellness: {
    label: '🧘 Wellness/Creative',
    textColor: '#7a9a6d',
    borderColor: '#7a9a6d',
  },
  tasks: {
    label: '✅ Zadania',
    textColor: '#b8956a',
    borderColor: '#b8956a',
  },
  business: {
    label: '💰 Biznes',
    textColor: '#6a8a9a',
    borderColor: '#6a8a9a',
  },
}

const TRAVEL_PLANS = [
  'Portugalia 01-07.06',
  'WAWA 08-21.06',
  'Portugalia — prawko 22.06-12.07',
  'WAWA 12-19.07',
  'Podkarpacie 18.07-09.08',
  'WAWA 10-16.08',
  'Portugalia — prawko 10-30.08',
  'WAWA 31.08-06.09',
  'Podkarpacie 06-27.09',
]

const QUICK_ACTIONS = [
  {
    icon: '📊',
    label: 'Wzorce',
    prompt: 'Przeanalizuj moje dane z trackera. Jakie wzorce widzisz?',
  },
  {
    icon: '🧠',
    label: 'Focus',
    prompt: 'Na czym teraz się skupić? 1 rzecz.',
  },
  {
    icon: '💪',
    label: 'Doceń',
    prompt: 'Doceń mój postęp.',
  },
  {
    icon: '🌑',
    label: 'Shadow',
    prompt: 'Sprawdź moje zachowania pod kątem shadow work.',
  },
  {
    icon: '🗓️',
    label: 'Jutro',
    prompt: 'Zaplanuj mi jutro — max 3 bloki.',
  },
]

const MONTH_SECTIONS = [
  {
    id: 'kwiecien-maj',
    title: 'Kwiecień/Maj',
    items: [
      'AI agents for social media',
      'Automatyzacja aktywności',
      'Weekend Anatomy Trains + praca z ciałem',
      'Medytacja weekend 8h',
      'Cut everything not necessary',
      'Ginekolog',
      'Bolerioza — badania',
      'Sen i dieta',
      'Akupunktura i masaże',
      'Zarobić na masażu i warsztatach',
      'Masaże Chełm i Warszawa',
    ],
  },
  {
    id: 'czerwiec',
    title: 'Czerwiec',
    items: [
      'Biznes plan',
      'Malowanie i rysowanie',
      'Social media — tydzień nagrywania',
      'Planowanie po AT',
    ],
  },
  {
    id: 'biznes',
    title: 'Biznes',
    items: [
      'Masaż — Portugalia/Warszawa/Rzeszów',
      'Organizuj wyjazdy do Portugalii na zimę (temat powięzi)',
      'AI biznes',
      'Social media — wartościowa oferta pracy z ciałem',
      'Wrócić do masażu i jogi',
      'Biznes plan na wakacje',
      'Live translation device',
    ],
  },
]

const LIFE_SECTIONS = [
  {
    id: 'wizja-zycia',
    title: '⭐ Wizja Życia',
    items: [
      'Zdrowie — samouzdrowienie dyscyplina',
      'Super sprawność — luz i zabawa',
      'Pełen potencjał — Bóg pokazuje mi drogę',
      'Niezależność finansowa — pół-pasywny dochód',
      'Dom na Podkarpaciu',
      'Zima — zaczynam pisać książkę',
    ],
  },
  {
    id: 'cele-2026',
    title: '🎯 Cele 2026',
    items: [
      'Zdrowie/ADHD/bruksizm',
      'Rodzina',
      'Ciało — kalistenika',
      'Rysowanie i malowanie',
      'Social media',
      'Niezależność finansowa',
    ],
  },
  {
    id: 'shadow-work',
    title: '🌑 Shadow Work',
    items: [
      'Schemat = przyjaciel nie wróg. Nie reaguj agresją.',
      'Wdech i wydech zamiast szybkiej reakcji. Może ma rację?',
      'Nie uciekaj — powiedz co Ci nie pasuje.',
    ],
  },
  {
    id: 'pomysly',
    title: '💡 Pomysły',
    items: [
      'Rolki: dopamina/nie-postanowienia/yoga=balance/90-day challenge',
      '"Life may be paradise if you let it be"',
      '"It is not sexy" — propriocepcja/symetria/taśmy',
      'Tablica z zadaniami na początku dnia',
      'Coach na cele życiowe',
      'Plan na 15 lat — idealne życie — scenariusz',
      'Książki: Wyzwolenie/Umysł ponad materią/Born to Walk/AT',
    ],
  },
]

const LIST_SECTIONS = [
  {
    id: 'zdrowie',
    title: '💚 Zdrowie',
    items: [
      'Badania bolerioza',
      'Badania ginekologiczne',
      'Osteopata (od Magdy?)',
      'Zioła',
      'Wywar z liścia laurowego',
      'Oczyszczanie wątroby',
      'Akupunktura',
      'Bio jedzenie',
      'Probiotyki',
      'Pijawki',
    ],
  },
  {
    id: 'administracja',
    title: '📋 Administracja',
    items: [
      'Umów się do Roksany na masaż',
      'Energetyka w domu — Podkarpacie',
      'Umorzenie — trener medyczny',
      'Laser — umów się',
      'Yoga II',
      'City Handlowy — zamknij konto',
      'Rower do przeglądu',
      '240 zł faktura dla Magdy z Coda',
    ],
  },
  {
    id: 'zakupy',
    title: '🛒 Zakupy',
    items: [
      'Majtki i skarpetki (~25zł) Temu',
      'Ręcznik na siłkę (~10zł)',
      'Kabel USB przejściówka',
      'Pokrowiec na laptopa',
      'Telefon: breloczek pokrowiec',
      'Szkicownik piórnik',
      'Statyw',
      'Farby akwarelowe',
      'Szczoteczka — końcówka',
      'Mata z kolcami',
      'Serum C',
    ],
  },
]

const SLEEP_QUALITY_OPTIONS = [
  '😴 Fatalny',
  '😪 Słaby',
  '😐 OK',
  '😌 Dobry',
  '🌟 Świetny',
]
const MOOD_OPTIONS = ['😞 Źle', '😕 Meh', '😐 OK', '🙂 Dobrze', '😊 Super']
const ENERGY_OPTIONS = [
  '🪫 Zero',
  '😮‍💨 Mało',
  '⚡ OK',
  '💪 Dużo',
  '🔥 Max',
]
const FOCUS_OPTIONS = [
  '🌀 Chaos',
  '😵‍💫 Rozpr.',
  '🎯 OK',
  '🧘 Dobry',
  '💎 Flow',
]
const STRESS_OPTIONS = [
  '😌 Spokój',
  '😐 Lekki',
  '😰 Średni',
  '😣 Duży',
  '🆘 Kryzys',
]
const MEAL_OPTIONS = ['Śniadanie', 'Obiad', 'Kolacja', 'Sok', 'Przekąska']
const EATING_TOGGLE_OPTIONS = ['Alkohol', 'Cukier', 'Post']
const ACTIVITY_OPTIONS = [
  'Joga',
  'Kalistenika',
  'Rolki',
  'Spacer',
  'Bieganie',
  'Rower',
  'Inne',
]

function createId(prefix = 'id') {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`
}

function createTask(text, done = false) {
  return {
    id: createId('task'),
    text,
    done,
  }
}

function createEmptyDayTasks() {
  return {
    wellness: [],
    tasks: [],
    business: [],
  }
}

function buildDefaultWeekTasks() {
  const base = WEEK_DAYS.reduce((acc, day) => {
    acc[day.key] = createEmptyDayTasks()
    return acc
  }, {})

  base.poniedzialek.wellness = [
    createTask('20 min medytacji'),
    createTask('15 min rysowania'),
  ]
  base.poniedzialek.tasks = [
    createTask('Domknąć plan tygodnia', true),
    createTask('2 najważniejsze telefony'),
  ]
  base.poniedzialek.business = [
    createTask('Oferta masażu: 1 post'),
    createTask('Sprawdzić leady z wiadomości'),
  ]
  base.wtorek.wellness = [createTask('Spacer 45 min')]
  base.wtorek.tasks = [createTask('Porządek w dokumentach')]
  base.wtorek.business = [createTask('Draft stories o pracy z ciałem')]
  base.sroda.wellness = [createTask('Joga 30 min')]
  base.sroda.tasks = [createTask('Uzupełnić tracker za ostatnie dni')]
  base.czwartek.business = [createTask('Konspekt mini-oferty AI biznes')]
  return base
}

function createEmptyTrackerEntry() {
  return {
    sleepHours: '',
    wakeUp: '',
    sleepQuality: '',
    mood: '',
    energy: '',
    focus: '',
    stress: '',
    meals: [],
    water: '',
    coffee: '',
    nutritionToggles: [],
    activity: [],
    meditation: false,
    meditationMinutes: '',
    period: false,
    bruxism: false,
    pain: '',
    wins: '',
    difficulties: '',
    gratitude: '',
    note: '',
  }
}

function toggleItem(list, item) {
  return list.includes(item) ? list.filter((entry) => entry !== item) : [...list, item]
}

function getTodayDateISO() {
  return new Date().toISOString().slice(0, 10)
}

function getTodayDayKey() {
  return DAY_INDEX_TO_KEY[new Date().getDay()]
}

function normalizeText(value) {
  return value
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

function countDayTasks(dayTasks) {
  return Object.values(dayTasks).reduce((count, categoryTasks) => count + categoryTasks.length, 0)
}

function getDayProgress(dayTasks) {
  const total = countDayTasks(dayTasks)
  const completed = Object.values(dayTasks).reduce(
    (count, categoryTasks) => count + categoryTasks.filter((task) => task.done).length,
    0,
  )
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100)
  return { total, completed, percentage }
}

function isTrackerEntryFilled(entry) {
  if (!entry) return false
  return Boolean(
    entry.sleepHours ||
      entry.wakeUp ||
      entry.sleepQuality ||
      entry.mood ||
      entry.energy ||
      entry.focus ||
      entry.stress ||
      entry.water ||
      entry.coffee ||
      entry.pain ||
      entry.wins?.trim() ||
      entry.difficulties?.trim() ||
      entry.gratitude?.trim() ||
      entry.note?.trim() ||
      (entry.meals?.length ?? 0) > 0 ||
      (entry.nutritionToggles?.length ?? 0) > 0 ||
      (entry.activity?.length ?? 0) > 0 ||
      entry.meditation ||
      entry.period ||
      entry.bruxism,
  )
}

function summarizeLongText(text, maxLength = 120) {
  if (!text) return '-'
  const normalized = text.replace(/\s+/g, ' ').trim()
  if (!normalized) return '-'
  return normalized.length <= maxLength
    ? normalized
    : `${normalized.slice(0, maxLength).trim()}...`
}

function formatDateLabel(dateString) {
  const date = new Date(`${dateString}T12:00:00`)
  if (Number.isNaN(date.getTime())) return dateString
  return date.toLocaleDateString('pl-PL', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
}

function mergeWeekTasks(defaultWeekTasks, savedWeekTasks) {
  const merged = {}
  for (const day of WEEK_DAYS) {
    const savedDay = savedWeekTasks?.[day.key] ?? {}
    merged[day.key] = {}
    for (const categoryKey of Object.keys(CATEGORY_CONFIG)) {
      const savedCategory = Array.isArray(savedDay[categoryKey]) ? savedDay[categoryKey] : []
      merged[day.key][categoryKey] = savedCategory
        .map((task, index) => ({
          id: task.id ?? `${day.key}-${categoryKey}-${index}`,
          text: String(task.text ?? '').trim(),
          done: Boolean(task.done),
        }))
        .filter((task) => task.text.length > 0)
    }
  }
  return merged
}

function getDefaultState() {
  return {
    activeTab: 'week',
    weekGoal: 'Spokojnie i konsekwentnie idę po swoje cele.',
    weekTasks: buildDefaultWeekTasks(),
    coachMessages: [
      {
        role: 'assistant',
        content:
          'Jestem Twoim coachem. Napisz, czego teraz potrzebujesz: planu, wsparcia, refleksji albo konkretnego działania.',
      },
    ],
    coachInput: '',
    trackerDate: getTodayDateISO(),
    trackerEntries: {},
    monthChecks: {},
    lifeChecks: {},
    listChecks: {},
  }
}

function createInitialState() {
  const defaults = getDefaultState()
  if (typeof window === 'undefined') return defaults
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY)
    if (!raw) return defaults
    const parsed = JSON.parse(raw)
    return {
      ...defaults,
      ...parsed,
      weekTasks: mergeWeekTasks(defaults.weekTasks, parsed.weekTasks),
      coachMessages:
        Array.isArray(parsed.coachMessages) && parsed.coachMessages.length > 0
          ? parsed.coachMessages
          : defaults.coachMessages,
      trackerEntries: parsed.trackerEntries ?? {},
      monthChecks: parsed.monthChecks ?? {},
      lifeChecks: parsed.lifeChecks ?? {},
      listChecks: parsed.listChecks ?? {},
      trackerDate: parsed.trackerDate || defaults.trackerDate,
    }
  } catch {
    return defaults
  }
}

function resolveTargetDay(value) {
  if (!value) return null
  const normalized = normalizeText(value)
  const byNumber = Number.parseInt(normalized, 10)
  if (!Number.isNaN(byNumber) && byNumber >= 1 && byNumber <= WEEK_DAYS.length) {
    return WEEK_DAYS[byNumber - 1].key
  }
  const byName = WEEK_DAYS.find((day) => normalizeText(day.label) === normalized)
  if (byName) return byName.key
  const byPrefix = WEEK_DAYS.find((day) => normalizeText(day.label).startsWith(normalized))
  return byPrefix?.key ?? null
}

function buildDynamicSystemPrompt(state) {
  const taskSummary = WEEK_DAYS.map((day) => {
    const dayTasks = state.weekTasks[day.key]
    const { total, completed } = getDayProgress(dayTasks)
    const categoryDetails = Object.entries(CATEGORY_CONFIG)
      .map(([categoryKey, category]) => {
        const totalCategory = dayTasks[categoryKey].length
        const doneCategory = dayTasks[categoryKey].filter((task) => task.done).length
        return `${category.label}: ${doneCategory}/${totalCategory}`
      })
      .join(' | ')
    return `- ${day.label}: ${completed}/${total} (${categoryDetails})`
  }).join('\n')

  const trackerDates = Object.keys(state.trackerEntries)
    .sort((a, b) => b.localeCompare(a))
    .filter((date) => isTrackerEntryFilled(state.trackerEntries[date]))
    .slice(0, 14)

  const trackerSummary =
    trackerDates.length === 0
      ? '- Brak wpisów'
      : trackerDates
          .map((date) => {
            const entry = state.trackerEntries[date]
            return `- ${date}: sen ${entry.sleepHours || '-'}h (${entry.sleepQuality || '-'}) | nastrój ${
              entry.mood || '-'
            } | energia ${entry.energy || '-'} | fokus ${entry.focus || '-'} | stres ${
              entry.stress || '-'
            } | aktywność ${
              entry.activity?.length ? entry.activity.join(', ') : '-'
            } | wygrane: ${summarizeLongText(entry.wins, 90)}`
          })
          .join('\n')

  const goals2026Section = LIFE_SECTIONS.find((section) => section.id === 'cele-2026')
  const goalsSummary =
    goals2026Section?.items
      .map((goal, index) => {
        const key = `${goals2026Section.id}-${index}`
        const done = state.lifeChecks[key] ? '✓' : ' '
        return `- [${done}] ${goal}`
      })
      .join('\n') ?? '- Brak celów'

  const journalEntries = trackerDates
    .flatMap((date) => {
      const entry = state.trackerEntries[date]
      const rows = []
      if (entry.wins?.trim()) rows.push(`${date} • Wygrane: ${summarizeLongText(entry.wins, 110)}`)
      if (entry.difficulties?.trim()) {
        rows.push(`${date} • Trudności: ${summarizeLongText(entry.difficulties, 110)}`)
      }
      if (entry.gratitude?.trim()) {
        rows.push(`${date} • Wdzięczność: ${summarizeLongText(entry.gratitude, 110)}`)
      }
      if (entry.note?.trim()) rows.push(`${date} • Notatka: ${summarizeLongText(entry.note, 110)}`)
      return rows
    })
    .slice(0, 12)

  const journalSummary = journalEntries.length ? journalEntries.join('\n') : '- Brak wpisów'

  return `Jesteś wspierającym i konkretnym coachem rozwoju osobistego. Odpowiadaj po polsku.
Ton: empatyczny, ale praktyczny i zorientowany na działanie.

PRIORYTETY:
- Pomóż wybrać jedną najważniejszą rzecz teraz.
- Dziel plan na małe kroki i max 3 bloki.
- Odnoś się do danych, nie zgaduj.
- W razie potrzeby dodawaj krótką refleksję shadow work.

AKTUALNY CEL TYGODNIA:
${state.weekGoal || '- brak ustawionego celu'}

STAN ZADAŃ (TYDZIEŃ):
${taskSummary}

OSTATNIE 14 DNI TRACKERA (SKONDENSOWANE):
${trackerSummary}

CELE 2026:
${goalsSummary}

WPISY Z DZIENNIKA:
${journalSummary}

Formatuj odpowiedzi klarownie: 1) obserwacja, 2) rekomendacja, 3) pierwszy krok.`
}

function SingleChoiceGroup({ options, value, onChange }) {
  return (
    <div className="mt-2 flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onChange(option)}
          className={`rounded-full border px-3 py-1 text-sm transition ${
            value === option
              ? 'border-[#6e8d62] bg-[#dfead8] text-[#304327]'
              : 'border-[#d8cdbd] bg-[#f8f1e8] text-[#5a4b3b]'
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  )
}

function MultiChoiceGroup({ options, values, onToggle }) {
  return (
    <div className="mt-2 flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onToggle(option)}
          className={`rounded-full border px-3 py-1 text-sm transition ${
            values.includes(option)
              ? 'border-[#6e8d62] bg-[#dfead8] text-[#304327]'
              : 'border-[#d8cdbd] bg-[#f8f1e8] text-[#5a4b3b]'
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  )
}

function ChecklistSections({ sections, checkedMap, onToggle }) {
  return (
    <div className="space-y-3">
      {sections.map((section) => (
        <details key={section.id} className="rounded-2xl border border-[#dccfbf] bg-[#fff8ef]/80 p-4">
          <summary className="cursor-pointer text-lg font-semibold text-[#4f3d2f]">{section.title}</summary>
          <ul className="mt-3 space-y-2">
            {section.items.map((item, index) => {
              const checkboxKey = `${section.id}-${index}`
              return (
                <li key={checkboxKey}>
                  <label className="flex cursor-pointer items-start gap-2 text-sm text-[#544233]">
                    <input
                      type="checkbox"
                      checked={Boolean(checkedMap[checkboxKey])}
                      onChange={() => onToggle(checkboxKey)}
                      className="mt-1 h-4 w-4 accent-[#7a9a6d]"
                    />
                    <span className={checkedMap[checkboxKey] ? 'line-through opacity-70' : ''}>{item}</span>
                  </label>
                </li>
              )
            })}
          </ul>
        </details>
      ))}
    </div>
  )
}

function App() {
  const [state, setState] = useState(createInitialState)
  const [saveStatus, setSaveStatus] = useState('idle')
  const [expandedDay, setExpandedDay] = useState(getTodayDayKey())
  const [newTaskInputs, setNewTaskInputs] = useState({})
  const [coachLoading, setCoachLoading] = useState(false)
  const [coachError, setCoachError] = useState('')

  const todayKey = getTodayDayKey()
  const todayDate = getTodayDateISO()

  const trackerEntry = useMemo(
    () => ({
      ...createEmptyTrackerEntry(),
      ...(state.trackerEntries[state.trackerDate] ?? {}),
    }),
    [state.trackerDate, state.trackerEntries],
  )

  const visibleDays = useMemo(
    () =>
      WEEK_DAYS.filter((day) => {
        const tasks = state.weekTasks[day.key]
        return countDayTasks(tasks) > 0
      }),
    [state.weekTasks],
  )

  const historyDates = useMemo(
    () =>
      Object.keys(state.trackerEntries)
        .filter((date) => date !== state.trackerDate && isTrackerEntryFilled(state.trackerEntries[date]))
        .sort((a, b) => b.localeCompare(a)),
    [state.trackerDate, state.trackerEntries],
  )

  const isTodayTrackerMissing = !isTrackerEntryFilled(state.trackerEntries[todayDate])

  const resolvedExpandedDay = useMemo(() => {
    if (visibleDays.find((day) => day.key === expandedDay)) return expandedDay
    return visibleDays[0]?.key ?? todayKey
  }, [expandedDay, todayKey, visibleDays])

  useEffect(() => {
    const savingTick = window.setTimeout(() => setSaveStatus('saving'), 0)
    const timeout = window.setTimeout(() => {
      window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state))
      setSaveStatus('saved')
    }, 500)
    return () => {
      window.clearTimeout(savingTick)
      window.clearTimeout(timeout)
    }
  }, [state])

  useEffect(() => {
    if (saveStatus !== 'saved') return undefined
    const timeout = window.setTimeout(() => setSaveStatus('idle'), 1200)
    return () => window.clearTimeout(timeout)
  }, [saveStatus])

  const updateTaskCategory = (dayKey, categoryKey, updater) => {
    setState((previous) => {
      const dayData = previous.weekTasks[dayKey]
      return {
        ...previous,
        weekTasks: {
          ...previous.weekTasks,
          [dayKey]: {
            ...dayData,
            [categoryKey]: updater(dayData[categoryKey]),
          },
        },
      }
    })
  }

  const addTask = (dayKey, categoryKey) => {
    const inputKey = `${dayKey}-${categoryKey}`
    const value = newTaskInputs[inputKey]?.trim()
    if (!value) return
    updateTaskCategory(dayKey, categoryKey, (tasks) => [...tasks, createTask(value)])
    setNewTaskInputs((previous) => ({ ...previous, [inputKey]: '' }))
    setExpandedDay(dayKey)
  }

  const removeTask = (dayKey, categoryKey, taskId) => {
    updateTaskCategory(dayKey, categoryKey, (tasks) => tasks.filter((task) => task.id !== taskId))
  }

  const toggleTaskDone = (dayKey, categoryKey, taskId) => {
    updateTaskCategory(dayKey, categoryKey, (tasks) =>
      tasks.map((task) => (task.id === taskId ? { ...task, done: !task.done } : task)),
    )
  }

  const moveTask = (fromDayKey, categoryKey, taskId) => {
    const selected = window.prompt(
      `Przenieś zadanie do dnia:\n${WEEK_DAYS.map((day, index) => `${index + 1}. ${day.label}`).join('\n')}`,
    )
    const targetDayKey = resolveTargetDay(selected)
    if (!targetDayKey || targetDayKey === fromDayKey) return

    setState((previous) => {
      const sourceTasks = previous.weekTasks[fromDayKey][categoryKey]
      const taskToMove = sourceTasks.find((task) => task.id === taskId)
      if (!taskToMove) return previous

      return {
        ...previous,
        weekTasks: {
          ...previous.weekTasks,
          [fromDayKey]: {
            ...previous.weekTasks[fromDayKey],
            [categoryKey]: sourceTasks.filter((task) => task.id !== taskId),
          },
          [targetDayKey]: {
            ...previous.weekTasks[targetDayKey],
            [categoryKey]: [...previous.weekTasks[targetDayKey][categoryKey], taskToMove],
          },
        },
      }
    })
    setExpandedDay(targetDayKey)
  }

  const updateTrackerEntry = (updater) => {
    setState((previous) => {
      const current = {
        ...createEmptyTrackerEntry(),
        ...(previous.trackerEntries[previous.trackerDate] ?? {}),
      }
      const nextValue = updater(current)
      return {
        ...previous,
        trackerEntries: {
          ...previous.trackerEntries,
          [previous.trackerDate]: nextValue,
        },
      }
    })
  }

  const toggleChecklist = (scope, key) => {
    const field = scope === 'month' ? 'monthChecks' : scope === 'life' ? 'lifeChecks' : 'listChecks'
    setState((previous) => ({
      ...previous,
      [field]: {
        ...previous[field],
        [key]: !previous[field][key],
      },
    }))
  }

  const sendMessageToCoach = async (rawMessage) => {
    const message = rawMessage.trim()
    if (!message || coachLoading) return

    const nextMessages = [...state.coachMessages, { role: 'user', content: message }]
    setState((previous) => ({
      ...previous,
      coachMessages: [...previous.coachMessages, { role: 'user', content: message }],
      coachInput: '',
    }))
    setCoachError('')

    const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY
    if (!apiKey) {
      setState((previous) => ({
        ...previous,
        coachMessages: [
          ...previous.coachMessages,
          {
            role: 'assistant',
            content:
              'Brak klucza API. Ustaw VITE_ANTHROPIC_API_KEY w pliku .env i zrestartuj aplikację.',
          },
        ],
      }))
      return
    }

    setCoachLoading(true)
    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1200,
          system: buildDynamicSystemPrompt({
            ...state,
            coachMessages: nextMessages,
          }),
          messages: nextMessages.map((chatMessage) => ({
            role: chatMessage.role === 'assistant' ? 'assistant' : 'user',
            content: [{ type: 'text', text: chatMessage.content }],
          })),
        }),
      })

      const result = await response.json()
      if (!response.ok) {
        throw new Error(result?.error?.message || 'Błąd połączenia z Claude API')
      }

      const coachReply = result?.content
        ?.filter((contentItem) => contentItem.type === 'text')
        ?.map((contentItem) => contentItem.text)
        ?.join('\n')
        ?.trim()

      setState((previous) => ({
        ...previous,
        coachMessages: [
          ...previous.coachMessages,
          {
            role: 'assistant',
            content: coachReply || 'Nie udało się wygenerować odpowiedzi. Spróbuj ponownie.',
          },
        ],
      }))
    } catch (error) {
      const fallback = error instanceof Error ? error.message : 'Nieznany błąd połączenia'
      setCoachError(fallback)
      setState((previous) => ({
        ...previous,
        coachMessages: [
          ...previous.coachMessages,
          {
            role: 'assistant',
            content: `Nie udało się odpowiedzieć (${fallback}). Spróbuj ponownie za chwilę.`,
          },
        ],
      }))
    } finally {
      setCoachLoading(false)
    }
  }

  return (
    <div className="min-h-screen px-3 py-4 text-[#47382a] sm:px-6 sm:py-6">
      <div className="mx-auto max-w-6xl rounded-3xl border border-[#e2d4c3] bg-[#fff9f0]/85 shadow-[0_20px_50px_rgba(86,62,36,0.12)] backdrop-blur">
        <header className="space-y-4 border-b border-[#e6d9c7] p-4 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl leading-tight text-[#4f3a2a] sm:text-4xl">Bóg chce, żebym była szczęśliwa</h1>
              <p className="mt-1 text-sm text-[#725b49]">
                Life Dashboard · mobile-first · ciepły rytm pracy i życia
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {isTodayTrackerMissing && (
                <button
                  type="button"
                  onClick={() => setState((previous) => ({ ...previous, activeTab: 'tracker', trackerDate: todayDate }))}
                  className="rounded-full border border-[#6f9567] bg-[#d9e9d4] px-3 py-1 text-xs font-medium text-[#38542f] transition hover:bg-[#cae0c2]"
                >
                  📊 Uzupełnij tracker
                </button>
              )}
              <div className="rounded-full border border-[#dbcdb9] bg-[#f4ebdf] px-3 py-1 text-xs text-[#6a5642]">
                {saveStatus === 'saving' ? 'Zapisywanie...' : saveStatus === 'saved' ? '✓' : 'Autozapis'}
              </div>
            </div>
          </div>

          <nav className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setState((previous) => ({ ...previous, activeTab: tab.id }))}
                className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm transition ${
                  state.activeTab === tab.id
                    ? 'border-[#6f9567] bg-[#dcead7] text-[#2f4929]'
                    : 'border-[#ddcebc] bg-[#f7efe4] text-[#5f4c3a] hover:bg-[#f2e7da]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </header>

        <main className="p-4 sm:p-6">
          {state.activeTab === 'week' && (
            <section className="space-y-4">
              <div className="rounded-2xl border border-[#e0d1bf] bg-[#fff7ed] p-4">
                <p className="text-xs uppercase tracking-wide text-[#7d6450]">Cel tygodnia</p>
                <textarea
                  value={state.weekGoal}
                  onChange={(event) =>
                    setState((previous) => ({
                      ...previous,
                      weekGoal: event.target.value,
                    }))
                  }
                  placeholder="Na czym najbardziej zależy Ci w tym tygodniu?"
                  className="mt-2 min-h-[90px] w-full rounded-xl border border-[#d9cab8] bg-white/90 px-3 py-2 text-sm text-[#4c3a2b] outline-none focus:border-[#7a9a6d] focus:ring-2 focus:ring-[#7a9a6d]/20"
                />
              </div>

              {visibleDays.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[#d8c8b4] bg-[#fff7ed]/80 p-4 text-sm text-[#6f5c49]">
                  Brak aktywnych zadań w tym tygodniu. Dodaj zadanie i zacznij od małego kroku.
                </div>
              ) : (
                visibleDays.map((day) => {
                  const dayTasks = state.weekTasks[day.key]
                  const { total, completed, percentage } = getDayProgress(dayTasks)
                  const isExpanded = resolvedExpandedDay === day.key
                  return (
                    <article key={day.key} className="overflow-hidden rounded-2xl border border-[#dfd1bf] bg-[#fffaf3]">
                      <button
                        type="button"
                        onClick={() => setExpandedDay((previous) => (previous === day.key ? '' : day.key))}
                        className="flex w-full items-center justify-between px-4 py-3 text-left"
                      >
                        <div>
                          <h2 className="text-xl text-[#4d3b2c]">{day.label}</h2>
                          <p className="text-xs text-[#816c59]">
                            {completed}/{total} ukończone
                          </p>
                        </div>
                        <span className="text-sm text-[#7a6654]">{isExpanded ? 'Ukryj' : 'Rozwiń'}</span>
                      </button>
                      <div className="px-4 pb-3">
                        <div className="h-2 w-full overflow-hidden rounded-full bg-[#ecdfcf]">
                          <div
                            className="h-full rounded-full bg-[#7a9a6d] transition-all"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>

                      {isExpanded && (
                        <div className="space-y-3 border-t border-[#eadccb] p-4">
                          {Object.entries(CATEGORY_CONFIG).map(([categoryKey, category]) => {
                            const tasks = dayTasks[categoryKey]
                            const inputKey = `${day.key}-${categoryKey}`
                            return (
                              <div
                                key={categoryKey}
                                className="rounded-xl border bg-[#fffdf8] p-3"
                                style={{ borderLeft: `5px solid ${category.borderColor}` }}
                              >
                                <h3 className="text-sm font-semibold" style={{ color: category.textColor }}>
                                  {category.label}
                                </h3>
                                <div className="mt-2 space-y-2">
                                  {tasks.map((task) => (
                                    <div
                                      key={task.id}
                                      className="flex items-center justify-between gap-2 rounded-lg border border-[#eadfce] bg-[#fffaf3] px-2 py-2"
                                    >
                                      <label className="flex flex-1 cursor-pointer items-center gap-2">
                                        <input
                                          type="checkbox"
                                          checked={task.done}
                                          onChange={() => toggleTaskDone(day.key, categoryKey, task.id)}
                                          className="h-4 w-4 accent-[#7a9a6d]"
                                        />
                                        <span
                                          className={`text-sm ${
                                            task.done ? 'text-[#8a7763] line-through' : 'text-[#4f3f30]'
                                          }`}
                                        >
                                          {task.text}
                                        </span>
                                      </label>
                                      <div className="flex items-center gap-1">
                                        <button
                                          type="button"
                                          onClick={() => moveTask(day.key, categoryKey, task.id)}
                                          className="rounded border border-[#c8d8c1] bg-[#ecf4e7] px-2 py-1 text-xs text-[#42633a] hover:bg-[#dfebd8]"
                                          aria-label="Przenieś zadanie"
                                        >
                                          ↔
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => removeTask(day.key, categoryKey, task.id)}
                                          className="rounded border border-[#e0c4bb] bg-[#f9e7e2] px-2 py-1 text-xs text-[#8a4f3f] hover:bg-[#f4dad1]"
                                          aria-label="Usuń zadanie"
                                        >
                                          ×
                                        </button>
                                      </div>
                                    </div>
                                  ))}
                                  <div className="flex items-center gap-2">
                                    <input
                                      value={newTaskInputs[inputKey] ?? ''}
                                      onChange={(event) =>
                                        setNewTaskInputs((previous) => ({
                                          ...previous,
                                          [inputKey]: event.target.value,
                                        }))
                                      }
                                      onKeyDown={(event) => {
                                        if (event.key === 'Enter') {
                                          event.preventDefault()
                                          addTask(day.key, categoryKey)
                                        }
                                      }}
                                      placeholder="Dodaj nowe zadanie"
                                      className="w-full rounded-lg border border-[#dacbb9] bg-white px-3 py-2 text-sm outline-none focus:border-[#7a9a6d] focus:ring-2 focus:ring-[#7a9a6d]/20"
                                    />
                                    <button
                                      type="button"
                                      onClick={() => addTask(day.key, categoryKey)}
                                      className="rounded-lg border border-[#cedec7] bg-[#e6f0df] px-3 py-2 text-sm font-semibold text-[#36532f] hover:bg-[#d5e6cb]"
                                    >
                                      +
                                    </button>
                                  </div>
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      )}
                    </article>
                  )
                })
              )}

              <details className="rounded-2xl border border-[#ddd0be] bg-[#fff8ee]/85 p-4" open>
                <summary className="cursor-pointer text-lg font-semibold text-[#514131]">Podróże lato</summary>
                <ul className="mt-3 space-y-2 text-sm text-[#5d4a38]">
                  {TRAVEL_PLANS.map((plan) => (
                    <li key={plan} className="rounded-lg bg-[#f7eee2] px-3 py-2">
                      {plan}
                    </li>
                  ))}
                </ul>
              </details>
            </section>
          )}

          {state.activeTab === 'coach' && (
            <section className="space-y-4">
              <div className="rounded-2xl border border-[#ddcebb] bg-[#fff8ee] p-4">
                <p className="text-sm text-[#6e5744]">
                  Model: <strong>claude-sonnet-4-20250514</strong> · klucz z env:{' '}
                  <code>VITE_ANTHROPIC_API_KEY</code>
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
                  {QUICK_ACTIONS.map((action) => (
                    <button
                      key={action.label}
                      type="button"
                      onClick={() => sendMessageToCoach(action.prompt)}
                      className="rounded-xl border border-[#d9cab7] bg-[#f7efe3] px-2 py-2 text-xs text-[#5a4736] hover:bg-[#efe2d1]"
                    >
                      {action.icon} {action.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[#dfd1bf] bg-[#fffaf4] p-3 sm:p-4">
                <div className="max-h-[50vh] space-y-3 overflow-y-auto pr-1">
                  {state.coachMessages.map((message, index) => (
                    <div
                      key={`${message.role}-${index}`}
                      className={`max-w-[88%] rounded-2xl px-3 py-2 text-sm leading-relaxed shadow-sm ${
                        message.role === 'user'
                          ? 'ml-auto bg-[#7a9a6d] text-white'
                          : 'mr-auto bg-[#f3e9db] text-[#4a392b]'
                      }`}
                    >
                      {message.content}
                    </div>
                  ))}
                  {coachLoading && (
                    <div className="mr-auto inline-flex rounded-2xl bg-[#efe3d1] px-3 py-2 text-sm text-[#5d4a38] animate-pulse">
                      Myślę...
                    </div>
                  )}
                </div>
                {coachError && <p className="mt-3 text-xs text-[#914f40]">Błąd: {coachError}</p>}
                <form
                  className="mt-3 flex items-end gap-2"
                  onSubmit={(event) => {
                    event.preventDefault()
                    sendMessageToCoach(state.coachInput)
                  }}
                >
                  <textarea
                    value={state.coachInput}
                    onChange={(event) =>
                      setState((previous) => ({
                        ...previous,
                        coachInput: event.target.value,
                      }))
                    }
                    rows={3}
                    placeholder="Napisz do coacha..."
                    className="min-h-[88px] w-full rounded-xl border border-[#d8cab7] bg-white px-3 py-2 text-sm text-[#4b392b] outline-none focus:border-[#7a9a6d] focus:ring-2 focus:ring-[#7a9a6d]/20"
                  />
                  <button
                    type="submit"
                    disabled={coachLoading}
                    className="rounded-xl border border-[#6f9467] bg-[#dce9d7] px-4 py-2 text-sm font-semibold text-[#2f4b29] hover:bg-[#cfdfc8] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    Wyślij
                  </button>
                </form>
              </div>
            </section>
          )}

          {state.activeTab === 'tracker' && (
            <section className="space-y-4">
              <div className="rounded-2xl border border-[#ddcfbd] bg-[#fff8ef] p-4">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="text-2xl text-[#4f3c2d]">{formatDateLabel(state.trackerDate)}</h2>
                    <p className="text-xs text-[#7c6653]">Zapis dzienny: {state.trackerDate}</p>
                  </div>
                  <input
                    type="date"
                    value={state.trackerDate}
                    onChange={(event) =>
                      setState((previous) => ({
                        ...previous,
                        trackerDate: event.target.value,
                      }))
                    }
                    className="rounded-lg border border-[#d8c9b7] bg-white px-3 py-2 text-sm outline-none focus:border-[#7a9a6d] focus:ring-2 focus:ring-[#7a9a6d]/20"
                  />
                </div>
              </div>

              <article className="space-y-4 rounded-2xl border border-[#decebc] bg-[#fffaf3] p-4">
                <section className="rounded-xl border border-[#e5d6c4] bg-[#fffdf9] p-3">
                  <h3 className="text-lg text-[#503e2e]">🌙 Sen</h3>
                  <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <label className="text-sm text-[#614d3b]">
                      Godziny
                      <input
                        type="number"
                        step="0.5"
                        value={trackerEntry.sleepHours}
                        onChange={(event) =>
                          updateTrackerEntry((current) => ({ ...current, sleepHours: event.target.value }))
                        }
                        className="mt-1 w-full rounded-lg border border-[#d8cab8] px-3 py-2 outline-none focus:border-[#7a9a6d] focus:ring-2 focus:ring-[#7a9a6d]/20"
                      />
                    </label>
                    <label className="text-sm text-[#614d3b]">
                      Wstałam o
                      <input
                        type="time"
                        value={trackerEntry.wakeUp}
                        onChange={(event) =>
                          updateTrackerEntry((current) => ({ ...current, wakeUp: event.target.value }))
                        }
                        className="mt-1 w-full rounded-lg border border-[#d8cab8] px-3 py-2 outline-none focus:border-[#7a9a6d] focus:ring-2 focus:ring-[#7a9a6d]/20"
                      />
                    </label>
                  </div>
                  <SingleChoiceGroup
                    options={SLEEP_QUALITY_OPTIONS}
                    value={trackerEntry.sleepQuality}
                    onChange={(option) => updateTrackerEntry((current) => ({ ...current, sleepQuality: option }))}
                  />
                </section>

                <section className="rounded-xl border border-[#e5d6c4] bg-[#fffdf9] p-3">
                  <h3 className="text-lg text-[#503e2e]">🧠 Samopoczucie</h3>
                  <div className="mt-2 space-y-3">
                    <div>
                      <p className="text-sm text-[#614d3b]">Nastrój</p>
                      <SingleChoiceGroup
                        options={MOOD_OPTIONS}
                        value={trackerEntry.mood}
                        onChange={(option) => updateTrackerEntry((current) => ({ ...current, mood: option }))}
                      />
                    </div>
                    <div>
                      <p className="text-sm text-[#614d3b]">Energia</p>
                      <SingleChoiceGroup
                        options={ENERGY_OPTIONS}
                        value={trackerEntry.energy}
                        onChange={(option) => updateTrackerEntry((current) => ({ ...current, energy: option }))}
                      />
                    </div>
                    <div>
                      <p className="text-sm text-[#614d3b]">Fokus ADHD</p>
                      <SingleChoiceGroup
                        options={FOCUS_OPTIONS}
                        value={trackerEntry.focus}
                        onChange={(option) => updateTrackerEntry((current) => ({ ...current, focus: option }))}
                      />
                    </div>
                    <div>
                      <p className="text-sm text-[#614d3b]">Stres</p>
                      <SingleChoiceGroup
                        options={STRESS_OPTIONS}
                        value={trackerEntry.stress}
                        onChange={(option) => updateTrackerEntry((current) => ({ ...current, stress: option }))}
                      />
                    </div>
                  </div>
                </section>

                <section className="rounded-xl border border-[#e5d6c4] bg-[#fffdf9] p-3">
                  <h3 className="text-lg text-[#503e2e]">🍽️ Jedzenie</h3>
                  <p className="mt-2 text-sm text-[#614d3b]">Posiłki</p>
                  <MultiChoiceGroup
                    options={MEAL_OPTIONS}
                    values={trackerEntry.meals}
                    onToggle={(option) =>
                      updateTrackerEntry((current) => ({
                        ...current,
                        meals: toggleItem(current.meals, option),
                      }))
                    }
                  />
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <label className="text-sm text-[#614d3b]">
                      Woda (szklanki)
                      <input
                        type="number"
                        min="0"
                        value={trackerEntry.water}
                        onChange={(event) =>
                          updateTrackerEntry((current) => ({ ...current, water: event.target.value }))
                        }
                        className="mt-1 w-full rounded-lg border border-[#d8cab8] px-3 py-2 outline-none focus:border-[#7a9a6d] focus:ring-2 focus:ring-[#7a9a6d]/20"
                      />
                    </label>
                    <label className="text-sm text-[#614d3b]">
                      Kawa (filiżanki)
                      <input
                        type="number"
                        min="0"
                        value={trackerEntry.coffee}
                        onChange={(event) =>
                          updateTrackerEntry((current) => ({ ...current, coffee: event.target.value }))
                        }
                        className="mt-1 w-full rounded-lg border border-[#d8cab8] px-3 py-2 outline-none focus:border-[#7a9a6d] focus:ring-2 focus:ring-[#7a9a6d]/20"
                      />
                    </label>
                  </div>
                  <p className="mt-3 text-sm text-[#614d3b]">Dodatkowe toggle</p>
                  <MultiChoiceGroup
                    options={EATING_TOGGLE_OPTIONS}
                    values={trackerEntry.nutritionToggles}
                    onToggle={(option) =>
                      updateTrackerEntry((current) => ({
                        ...current,
                        nutritionToggles: toggleItem(current.nutritionToggles, option),
                      }))
                    }
                  />
                </section>

                <section className="rounded-xl border border-[#e5d6c4] bg-[#fffdf9] p-3">
                  <h3 className="text-lg text-[#503e2e]">🏃‍♀️ Ciało</h3>
                  <p className="mt-2 text-sm text-[#614d3b]">Aktywność</p>
                  <MultiChoiceGroup
                    options={ACTIVITY_OPTIONS}
                    values={trackerEntry.activity}
                    onToggle={(option) =>
                      updateTrackerEntry((current) => ({
                        ...current,
                        activity: toggleItem(current.activity, option),
                      }))
                    }
                  />
                  <div className="mt-3 space-y-3">
                    <label className="flex items-center gap-2 text-sm text-[#614d3b]">
                      <input
                        type="checkbox"
                        checked={trackerEntry.meditation}
                        onChange={(event) =>
                          updateTrackerEntry((current) => ({ ...current, meditation: event.target.checked }))
                        }
                        className="h-4 w-4 accent-[#7a9a6d]"
                      />
                      Medytacja
                    </label>
                    {trackerEntry.meditation && (
                      <label className="text-sm text-[#614d3b]">
                        Minuty medytacji
                        <input
                          type="number"
                          min="0"
                          value={trackerEntry.meditationMinutes}
                          onChange={(event) =>
                            updateTrackerEntry((current) => ({
                              ...current,
                              meditationMinutes: event.target.value,
                            }))
                          }
                          className="mt-1 w-full rounded-lg border border-[#d8cab8] px-3 py-2 outline-none focus:border-[#7a9a6d] focus:ring-2 focus:ring-[#7a9a6d]/20"
                        />
                      </label>
                    )}
                    <label className="flex items-center gap-2 text-sm text-[#614d3b]">
                      <input
                        type="checkbox"
                        checked={trackerEntry.period}
                        onChange={(event) =>
                          updateTrackerEntry((current) => ({ ...current, period: event.target.checked }))
                        }
                        className="h-4 w-4 accent-[#7a9a6d]"
                      />
                      Okres
                    </label>
                    <label className="flex items-center gap-2 text-sm text-[#614d3b]">
                      <input
                        type="checkbox"
                        checked={trackerEntry.bruxism}
                        onChange={(event) =>
                          updateTrackerEntry((current) => ({ ...current, bruxism: event.target.checked }))
                        }
                        className="h-4 w-4 accent-[#7a9a6d]"
                      />
                      Bruksizm
                    </label>
                    <label className="text-sm text-[#614d3b]">
                      Ból
                      <input
                        type="text"
                        value={trackerEntry.pain}
                        onChange={(event) =>
                          updateTrackerEntry((current) => ({ ...current, pain: event.target.value }))
                        }
                        className="mt-1 w-full rounded-lg border border-[#d8cab8] px-3 py-2 outline-none focus:border-[#7a9a6d] focus:ring-2 focus:ring-[#7a9a6d]/20"
                      />
                    </label>
                  </div>
                </section>

                <section className="rounded-xl border border-[#e5d6c4] bg-[#fffdf9] p-3">
                  <h3 className="text-lg text-[#503e2e]">✍️ Refleksja</h3>
                  <div className="mt-2 space-y-3">
                    <label className="text-sm text-[#614d3b]">
                      Wygrane
                      <textarea
                        value={trackerEntry.wins}
                        onChange={(event) =>
                          updateTrackerEntry((current) => ({ ...current, wins: event.target.value }))
                        }
                        rows={3}
                        className="mt-1 w-full rounded-lg border border-[#d8cab8] px-3 py-2 outline-none focus:border-[#7a9a6d] focus:ring-2 focus:ring-[#7a9a6d]/20"
                      />
                    </label>
                    <label className="text-sm text-[#614d3b]">
                      Trudności
                      <textarea
                        value={trackerEntry.difficulties}
                        onChange={(event) =>
                          updateTrackerEntry((current) => ({ ...current, difficulties: event.target.value }))
                        }
                        rows={3}
                        className="mt-1 w-full rounded-lg border border-[#d8cab8] px-3 py-2 outline-none focus:border-[#7a9a6d] focus:ring-2 focus:ring-[#7a9a6d]/20"
                      />
                    </label>
                    <label className="text-sm text-[#614d3b]">
                      Wdzięczność
                      <textarea
                        value={trackerEntry.gratitude}
                        onChange={(event) =>
                          updateTrackerEntry((current) => ({ ...current, gratitude: event.target.value }))
                        }
                        rows={3}
                        className="mt-1 w-full rounded-lg border border-[#d8cab8] px-3 py-2 outline-none focus:border-[#7a9a6d] focus:ring-2 focus:ring-[#7a9a6d]/20"
                      />
                    </label>
                    <label className="text-sm text-[#614d3b]">
                      Notatka
                      <textarea
                        value={trackerEntry.note}
                        onChange={(event) =>
                          updateTrackerEntry((current) => ({ ...current, note: event.target.value }))
                        }
                        rows={3}
                        className="mt-1 w-full rounded-lg border border-[#d8cab8] px-3 py-2 outline-none focus:border-[#7a9a6d] focus:ring-2 focus:ring-[#7a9a6d]/20"
                      />
                    </label>
                  </div>
                </section>
              </article>

              <details className="rounded-2xl border border-[#decebb] bg-[#fff8ef] p-4">
                <summary className="cursor-pointer text-lg font-semibold text-[#4f3d2e]">
                  Historia poprzednich dni ({historyDates.length})
                </summary>
                <div className="mt-3 space-y-2">
                  {historyDates.length === 0 ? (
                    <p className="text-sm text-[#6e5947]">Brak wcześniejszych wpisów.</p>
                  ) : (
                    historyDates.map((date) => {
                      const entry = {
                        ...createEmptyTrackerEntry(),
                        ...state.trackerEntries[date],
                      }
                      return (
                        <details key={date} className="rounded-xl border border-[#e4d6c5] bg-[#fffdf9] p-3">
                          <summary className="cursor-pointer text-sm font-semibold text-[#584635]">
                            {formatDateLabel(date)} · {entry.mood || '-'} · {entry.energy || '-'}
                          </summary>
                          <div className="mt-2 space-y-1 text-sm text-[#5d4a38]">
                            <p>Sen: {entry.sleepHours || '-'}h · {entry.sleepQuality || '-'}</p>
                            <p>Fokus: {entry.focus || '-'} · Stres: {entry.stress || '-'}</p>
                            <p>Aktywność: {entry.activity.length ? entry.activity.join(', ') : '-'}</p>
                            <p>Wygrane: {summarizeLongText(entry.wins, 140)}</p>
                            <p>Trudności: {summarizeLongText(entry.difficulties, 140)}</p>
                            <p>Wdzięczność: {summarizeLongText(entry.gratitude, 140)}</p>
                            <p>Notatka: {summarizeLongText(entry.note, 140)}</p>
                          </div>
                        </details>
                      )
                    })
                  )}
                </div>
              </details>
            </section>
          )}

          {state.activeTab === 'month' && (
            <section>
              <ChecklistSections
                sections={MONTH_SECTIONS}
                checkedMap={state.monthChecks}
                onToggle={(key) => toggleChecklist('month', key)}
              />
            </section>
          )}

          {state.activeTab === 'life' && (
            <section>
              <ChecklistSections
                sections={LIFE_SECTIONS}
                checkedMap={state.lifeChecks}
                onToggle={(key) => toggleChecklist('life', key)}
              />
            </section>
          )}

          {state.activeTab === 'lists' && (
            <section>
              <ChecklistSections
                sections={LIST_SECTIONS}
                checkedMap={state.listChecks}
                onToggle={(key) => toggleChecklist('lists', key)}
              />
            </section>
          )}
        </main>

        <footer className="border-t border-[#e5d8c6] px-4 py-4 text-center text-sm text-[#7a6654] sm:px-6">
          mało pracuję · z pasją · dużo zarabiam
        </footer>
      </div>
    </div>
  )
}

export default App
