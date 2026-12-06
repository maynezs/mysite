// 7 класс
APP_DATA[7] = {
  sections: [
{

title: 'Глава 1. Информация и информационные процессы',
topics: [
{
id: '7_1_1',
title: '§ 1.1. Информация и её свойства',
theory: 'Информация — сведения об окружающем мире и процессах в нём. Данные — зарегистрированная информация. Свойства: достоверность (соответствие реальности), полнота, ценность (субъективна), актуальность (своевременность), понятность. Информация передаётся через сигналы.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Что такое информация?', options: ['Данные', 'Сведения об окружающем мире', 'Сигнал', 'Код'], answer: 'Сведения об окружающем мире', solution: 'Информация — сведения о мире.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'Данные — это зарегистрированная информация.', answer: true, solution: 'Данные — форма хранения.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Соответствие информации реальности — это ...', answer: 'достоверность', solution: 'Достоверность — соответствие реальности.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Ценность информации одинакова для всех.', answer: false, solution: 'Ценность субъективна.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите свойства:', categories: ['Объективные', 'Субъективные'], items: [{text:'Достоверность',cat:'Объективные'},{text:'Ценность',cat:'Субъективные'},{text:'Полнота',cat:'Объективные'},{text:'Актуальность',cat:'Субъективные'}], solution: 'Объективные не зависят от потребителя.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Своевременная информация — это ... информация.', answer: 'актуальная', solution: 'Актуальность = своевременность.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Какое свойство субъективно?', options: ['Достоверность', 'Полнота', 'Ценность', 'Объективность'], answer: 'Ценность', solution: 'Ценность зависит от потребителя.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Информация может быть неполной.', answer: true, solution: 'Полнота — свойство.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Чем информация отличается от данных?', options: ['Ничем', 'Данные — зарегистрированная информация', 'Информация больше', 'Данные точнее'], answer: 'Данные — зарегистрированная информация', solution: 'Данные — форма хранения.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте этапы работы:', items: ['Получение', 'Передача', 'Хранение', 'Обработка'], correct: ['Получение', 'Передача', 'Хранение', 'Обработка'], solution: 'Получаем → передаём → храним → обрабатываем.' }
]
}
},
{
id: '7_1_2',
title: '§ 1.2. Информационные процессы',
theory: 'Информационные процессы — сбор, хранение, обработка, передача. Происходят в природе (фотосинтез), обществе (обучение), технике (работа ПК). Обработка — изменение формы или содержания.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Что такое информационные процессы?', options: ['Только хранение', 'Сбор, хранение, обработка, передача', 'Только передача', 'Только обработка'], answer: 'Сбор, хранение, обработка, передача', solution: 'Четыре процесса.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'Фотосинтез — информационный процесс в природе.', answer: true, solution: 'Да, в природе.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Процесс получения информации — ...', answer: 'сбор', solution: 'Сбор.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Обучение — информационный процесс.', answer: true, solution: 'Да, в обществе.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите процессы:', categories: ['В природе', 'В обществе', 'В технике'], items: [{text:'Фотосинтез',cat:'В природе'},{text:'Обучение',cat:'В обществе'},{text:'Работа ПК',cat:'В технике'},{text:'Наследственность',cat:'В природе'}], solution: 'По среде.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Изменение информации — это ...', answer: 'обработка', solution: 'Обработка.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Что НЕ информационный процесс?', options: ['Хранение', 'Горение', 'Обработка', 'Передача'], answer: 'Горение', solution: 'Горение — химия.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Информационные процессы в технике.', answer: true, solution: 'Да, работа ПК.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Главное отличие информационных процессов:', options: ['Скорость', 'Работа с информацией', 'Размер', 'Сложность'], answer: 'Работа с информацией', solution: 'Связаны с информацией.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте:', items: ['Сбор', 'Обработка', 'Хранение', 'Передача'], correct: ['Сбор', 'Обработка', 'Хранение', 'Передача'], solution: 'Собираем → обрабатываем → храним → передаём.' }
]
}
},
{
id: '7_1_3',
title: '§ 1.3. Представление информации. Языки',
theory: 'Информация представляется знаками и знаковыми системами. Язык — знаковая система. Естественные (русский) — для общения. Формальные (математика) — точные. Формы: текстовая, числовая, графическая, звуковая, видео.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Что такое знаковая система?', options: ['Набор чисел', 'Совокупность знаков', 'Только текст', 'Только цифры'], answer: 'Совокупность знаков', solution: 'Знаки и правила.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'Язык — знаковая система.', answer: true, solution: 'Да.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Язык общения людей — ...', answer: 'естественный', solution: 'Естественный.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Математика — формальный язык.', answer: true, solution: 'Точный.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите языки:', categories: ['Естественные', 'Формальные'], items: [{text:'Русский',cat:'Естественные'},{text:'Математика',cat:'Формальные'},{text:'Английский',cat:'Естественные'},{text:'Программирование',cat:'Формальные'}], solution: 'Естественные — общение, формальные — точные.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Язык с точными правилами — ...', answer: 'формальный', solution: 'Формальный.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Что НЕ форма представления?', options: ['Текстовая', 'Числовая', 'Эмоциональная', 'Графическая'], answer: 'Эмоциональная', solution: 'Эмоции — не форма.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Звук — форма представления.', answer: true, solution: 'Да.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Отличие формального языка:', options: ['Скорость', 'Точность', 'Размер', 'Сложность'], answer: 'Точность', solution: 'Формальные точны.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте по сложности:', items: ['Числовая', 'Текстовая', 'Графическая', 'Видео'], correct: ['Числовая', 'Текстовая', 'Графическая', 'Видео'], solution: 'От простой к сложной.' }
]
}
},
{
id: '7_1_4',
title: '§ 1.4. Двоичное представление данных',
theory: 'Компьютер использует двоичный алфавит (0 и 1). Двоичное кодирование — представление любой информации нулями и единицами. Универсальность: текст, числа, изображения, звук — всё кодируется двоично. 1 бит — минимальная единица.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Какие цифры использует компьютер?', options: ['0-9', '0 и 1', '1-10', 'A-F'], answer: '0 и 1', solution: 'Двоичный алфавит.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: '1 бит — минимальная единица информации.', answer: true, solution: 'Да, 1 бит = 0 или 1.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Кодирование нулями и единицами — ...', answer: 'двоичное', solution: 'Двоичное кодирование.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Всё в компьютере — двоичный код.', answer: true, solution: 'Да, универсально.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Что можно закодировать двоично?', categories: ['Можно', 'Нельзя'], items: [{text:'Текст',cat:'Можно'},{text:'Запах',cat:'Нельзя'},{text:'Изображение',cat:'Можно'},{text:'Вкус',cat:'Нельзя'}], solution: 'Цифровое — можно, аналоговое — нельзя напрямую.' },
{ id: 'm2', level: 'medium', type: 'input', question: '8 бит — это 1 ...', answer: 'байт', solution: '1 байт = 8 бит.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Сколько значений в 1 бите?', options: ['1', '2', '8', '10'], answer: '2', solution: '0 или 1.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Двоичное кодирование универсально.', answer: true, solution: 'Да, для любой информации.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Сколько значений можно закодировать 8 битами?', options: ['8', '16', '256', '1024'], answer: '256', solution: '2^8 = 256.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте по возрастанию:', items: ['1 бит', '1 байт', '1 КБ', '1 МБ'], correct: ['1 бит', '1 байт', '1 КБ', '1 МБ'], solution: 'Бит < байт < КБ < МБ.' }
]
}
},
{
id: '7_1_5',
title: '§ 1.5. Измерение информации',
theory: 'Единицы измерения: бит, байт (8 бит), КБ (1024 байт), МБ (1024 КБ), ГБ (1024 МБ), ТБ (1024 ГБ). Информационный объём сообщения зависит от алфавита и длины. Формула: I = K × i, где K — количество символов, i — вес символа.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Сколько бит в байте?', options: ['2', '4', '8', '16'], answer: '8', solution: '1 байт = 8 бит.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: '1 КБ = 1024 байт.', answer: true, solution: 'Да.' },
{ id: 'e3', level: 'easy', type: 'input', question: '1024 МБ — это 1 ...', answer: 'ГБ', solution: '1 ГБ = 1024 МБ.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: '1 ТБ = 1024 ГБ.', answer: true, solution: 'Да.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'input', question: 'Сколько байт в 2 КБ?', answer: '2048', solution: '2 × 1024 = 2048.' },
{ id: 'm2', level: 'medium', type: 'choice', question: 'Что больше?', options: ['1 КБ', '1 МБ', '1 ГБ', '1 байт'], answer: '1 ГБ', solution: 'ГБ > МБ > КБ > байт.' },
{ id: 'm3', level: 'medium', type: 'truefalse', question: 'Информационный объём зависит от длины сообщения.', answer: true, solution: 'Да, I = K × i.' },
{ id: 'm4', level: 'medium', type: 'categorize', question: 'Расположите по возрастанию:', categories: ['Меньше', 'Больше'], items: [{text:'1 байт',cat:'Меньше'},{text:'1 КБ',cat:'Меньше'},{text:'1 МБ',cat:'Больше'},{text:'1 ГБ',cat:'Больше'}], solution: 'байт < КБ < МБ < ГБ.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Сколько бит в 1 МБ?', options: ['1024', '8192', '8388608', '1048576'], answer: '8388608', solution: '1 МБ = 1024×1024 байт = 1048576 байт × 8 = 8388608 бит.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте по возрастанию:', items: ['1 бит', '1 байт', '1 КБ', '1 МБ', '1 ГБ'], correct: ['1 бит', '1 байт', '1 КБ', '1 МБ', '1 ГБ'], solution: 'По возрастанию.' }
]
}
}
]
},
{
title: 'Глава 2. Компьютер — универсальное устройство',
topics: [
{
id: '7_2_1',
title: '§ 2.1. Основные компоненты компьютера',
theory: 'Компьютер состоит из процессора (обрабатывает), памяти (ОЗУ — быстрая временная, HDD/SSD — долговременная), устройств ввода (клавиатура, мышь, сканер) и вывода (монитор, принтер). Процессор — «мозг» компьютера.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Что обрабатывает данные?', options: ['Память', 'Процессор', 'Монитор', 'Клавиатура'], answer: 'Процессор', solution: 'Процессор — мозг.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'ОЗУ — быстрая временная память.', answer: true, solution: 'Да, энергозависима.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Долговременная память — ...', answer: 'жёсткий диск', solution: 'HDD/SSD.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Монитор — устройство вывода.', answer: true, solution: 'Да.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите устройства:', categories: ['Ввода', 'Вывода'], items: [{text:'Клавиатура',cat:'Ввода'},{text:'Монитор',cat:'Вывода'},{text:'Сканер',cat:'Ввода'},{text:'Принтер',cat:'Вывода'}], solution: 'Клавиатура и сканер — ввод.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Быстрая временная память — ...', answer: 'ОЗУ', solution: 'Оперативная.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Что с данными в ОЗУ при выключении?', options: ['Сохраняются', 'Удаляются', 'Шифруются', 'Сжимаются'], answer: 'Удаляются', solution: 'Энергозависима.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'SSD быстрее HDD.', answer: true, solution: 'Твердотельный.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Главная функция процессора:', options: ['Хранение', 'Обработка данных', 'Ввод', 'Вывод'], answer: 'Обработка данных', solution: 'Обработка.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте компоненты:', items: ['Процессор', 'Память', 'Устройства ввода', 'Устройства вывода'], correct: ['Процессор', 'Память', 'Устройства ввода', 'Устройства вывода'], solution: 'Процессор — главный.' }
]
}
},
{
id: '7_2_2',
title: '§ 2.2. Программное обеспечение компьютера',
theory: 'ПО — совокупность программ. Виды: системное (ОС, драйверы), прикладное (Word, браузер), программирования (IDE, компиляторы). Системное ПО управляет компьютером, прикладное — решает задачи пользователя.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Что такое ПО?', options: ['Устройство', 'Совокупность программ', 'Файл', 'Папка'], answer: 'Совокупность программ', solution: 'Программы.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'Windows — системное ПО.', answer: true, solution: 'Это ОС.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'ПО для решения задач пользователя — ...', answer: 'прикладное', solution: 'Прикладное.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Word — прикладное ПО.', answer: true, solution: 'Да, текстовый редактор.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите ПО:', categories: ['Системное', 'Прикладное', 'Программирования'], items: [{text:'Windows',cat:'Системное'},{text:'Word',cat:'Прикладное'},{text:'Python',cat:'Программирования'},{text:'Драйвер',cat:'Системное'}], solution: 'По назначению.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'ОС — это ... ПО.', answer: 'системное', solution: 'Системное.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Что НЕ системное ПО?', options: ['Windows', 'Драйвер', 'Word', 'Linux'], answer: 'Word', solution: 'Word — прикладное.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Без ОС компьютер не работает.', answer: true, solution: 'ОС управляет всем.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Главная функция системного ПО:', options: ['Рисовать', 'Управлять компьютером', 'Считать', 'Печатать'], answer: 'Управлять компьютером', solution: 'Управление.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте по уровню:', items: ['ОС', 'Драйверы', 'Прикладные программы', 'Пользовательские данные'], correct: ['ОС', 'Драйверы', 'Прикладные программы', 'Пользовательские данные'], solution: 'От базового к пользовательскому.' }
]
}
},
{
id: '7_2_3',
title: '§ 2.3. Файлы и каталоги',
theory: 'Файл — именованная совокупность данных. Имеет имя и расширение (.txt, .jpg). Каталог (папка) — контейнер для файлов. Файловая система — иерархия папок. Полное имя файла = путь + имя.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Что такое файл?', options: ['Папка', 'Именованная совокупность данных', 'Программа', 'Диск'], answer: 'Именованная совокупность данных', solution: 'Данные с именем.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'Папка может содержать другие папки.', answer: true, solution: 'Иерархия.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Часть имени после точки — ...', answer: 'расширение', solution: 'Расширение.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: '.txt — текстовый файл.', answer: true, solution: 'Да.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Текстовые', 'Графические', 'Звуковые'], items: [{text:'.txt',cat:'Текстовые'},{text:'.jpg',cat:'Графические'},{text:'.mp3',cat:'Звуковые'},{text:'.docx',cat:'Текстовые'}], solution: 'По расширению.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Путь к файлу — это ...', answer: 'адрес', solution: 'Адрес в файловой системе.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Что означает полное имя?', options: ['Только имя', 'Путь + имя', 'Только расширение', 'Размер'], answer: 'Путь + имя', solution: 'Полное = путь + имя.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Два файла с одинаковым именем в одной папке невозможны.', answer: true, solution: 'Имена уникальны.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Какой путь абсолютный?', options: ['Документы\\text.txt', 'C:\\Документы\\text.txt', 'text.txt', '..\\text.txt'], answer: 'C:\\Документы\\text.txt', solution: 'Начинается с диска.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте иерархию:', items: ['Диск C:', 'Папка Документы', 'Папка Работа', 'Файл text.txt'], correct: ['Диск C:', 'Папка Документы', 'Папка Работа', 'Файл text.txt'], solution: 'Диск → папка → подпапка → файл.' }
]
}
},
{
id: '7_2_4',
title: '§ 2.4. Пользовательский интерфейс',
theory: 'Интерфейс — способ взаимодействия пользователя с компьютером. GUI (графический) — окна, значки, меню, указатель. Командная строка — текстовый. Интерфейс должен быть удобным (юзабилити).',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Что такое интерфейс?', options: ['Программа', 'Способ взаимодействия', 'Файл', 'Папка'], answer: 'Способ взаимодействия', solution: 'Взаимодействие.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'GUI — графический интерфейс.', answer: true, solution: 'Graphical User Interface.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Окна, значки, меню — элементы ...', answer: 'GUI', solution: 'GUI.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Командная строка — интерфейс.', answer: true, solution: 'Текстовый.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Графический', 'Текстовый'], items: [{text:'Окна',cat:'Графический'},{text:'Командная строка',cat:'Текстовый'},{text:'Значки',cat:'Графический'},{text:'Команды DOS',cat:'Текстовый'}], solution: 'GUI vs текст.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'GUI расшифровывается как ...', answer: 'графический пользовательский интерфейс', solution: 'Graphical User Interface.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Какой интерфейс удобнее?', options: ['Текстовый', 'Графический', 'Командный', 'Бинарный'], answer: 'Графический', solution: 'Визуально понятен.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Интерфейс должен быть удобным.', answer: true, solution: 'Юзабилити.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Главное требование к интерфейсу:', options: ['Красота', 'Удобство', 'Скорость', 'Размер'], answer: 'Удобство', solution: 'Юзабилити.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте этапы:', items: ['Ввод команды', 'Обработка', 'Вывод результата', 'Ожидание'], correct: ['Ввод команды', 'Обработка', 'Вывод результата', 'Ожидание'], solution: 'Ввод → обработка → вывод → ожидание.' }
]
}
},
{
id: '7_2_5',
title: '§ 2.5. Компьютерные сети и Интернет',
theory: 'Локальная сеть — компьютеры в пределах здания. Глобальная (Интернет) — всемирная. Адрес в сети — IP (например, 192.168.1.1). Адрес сайта — URL (https://example.com). Поиск — через поисковые системы (Google, Яндекс).',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Что такое Интернет?', options: ['Программа', 'Глобальная сеть', 'Файл', 'Папка'], answer: 'Глобальная сеть', solution: 'Всемирная сеть.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'Локальная сеть — компьютеры в здании.', answer: true, solution: 'Да, локально.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Адрес компьютера в сети — ...', answer: 'IP', solution: 'IP-адрес.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'URL — адрес сайта.', answer: true, solution: 'Да.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Локальные', 'Глобальные'], items: [{text:'Школьная сеть',cat:'Локальные'},{text:'Интернет',cat:'Глобальные'},{text:'Домашняя Wi-Fi',cat:'Локальные'},{text:'Всемирная паутина',cat:'Глобальные'}], solution: 'По масштабу.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Поисковая система — это ...', answer: 'сервис', solution: 'Сервис поиска.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Что такое URL?', options: ['Программа', 'Адрес сайта', 'Файл', 'Папка'], answer: 'Адрес сайта', solution: 'Uniform Resource Locator.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'IP-адрес уникален в сети.', answer: true, solution: 'Да, уникален.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Главное преимущество Интернета:', options: ['Скорость', 'Доступ к информации', 'Размер', 'Цена'], answer: 'Доступ к информации', solution: 'Информация со всего мира.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте этапы поиска:', items: ['Ввести запрос', 'Получить результаты', 'Выбрать сайт', 'Получить информацию'], correct: ['Ввести запрос', 'Получить результаты', 'Выбрать сайт', 'Получить информацию'], solution: 'Запрос → результаты → выбор → информация.' }
]
}
},
{
id: '7_2_6',
title: '§ 2.6. Современные сервисы и безопасность',
theory: 'Сервисы Интернета: электронная почта, мессенджеры, социальные сети, облачные хранилища, видеосервисы. Учётная запись — логин + пароль. Безопасность: сложные пароли, антивирусы, осторожность с ссылками, защита личных данных.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Что такое учётная запись?', options: ['Программа', 'Логин + пароль', 'Файл', 'Папка'], answer: 'Логин + пароль', solution: 'Данные для входа.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'Облако — онлайн-хранилище.', answer: true, solution: 'Да, облачное.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Программа для защиты от вирусов — ...', answer: 'антивирус', solution: 'Антивирус.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Пароль должен быть сложным.', answer: true, solution: 'Для безопасности.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите сервисы:', categories: ['Почта', 'Соцсети', 'Облако'], items: [{text:'Gmail',cat:'Почта'},{text:'VK',cat:'Соцсети'},{text:'Google Drive',cat:'Облако'},{text:'Telegram',cat:'Почта'}], solution: 'По назначению.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Онлайн-хранилище — это ...', answer: 'облако', solution: 'Облачное хранилище.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Что опасно в Интернете?', options: ['Поиск', 'Фишинговые ссылки', 'Чтение', 'Просмотр'], answer: 'Фишинговые ссылки', solution: 'Могут украсть данные.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Нельзя сообщать пароль другим.', answer: true, solution: 'Пароль — секрет.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Главное правило безопасности:', options: ['Скорость', 'Не сообщать личные данные', 'Размер', 'Цена'], answer: 'Не сообщать личные данные', solution: 'Защита данных.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте правила:', items: ['Создать сложный пароль', 'Не сообщать его', 'Включить двухфакторную аутентификацию', 'Проверять ссылки'], correct: ['Создать сложный пароль', 'Не сообщать его', 'Включить двухфакторную аутентификацию', 'Проверять ссылки'], solution: 'Пароль → секрет → защита → осторожность.' }
]
}
}
]
},
{
title: 'Глава 3. Обработка текстовой информации',
topics: [
{
id: '7_3_1',
title: '§ 3.1. Текстовые документы и технологии',
theory: 'Текстовый документ — информация в текстовой форме. Технологии: рукописные, печатные, электронные. Инструменты: Word, Блокнот, LibreOffice. Структура: символ → слово → строка → абзац → страница → документ.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Что такое текстовый документ?', options: ['Рисунок', 'Информация в текстовой форме', 'Звук', 'Видео'], answer: 'Информация в текстовой форме', solution: 'Текст.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'Word — текстовый редактор.', answer: true, solution: 'Да.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Минимальная единица текста — ...', answer: 'символ', solution: 'Символ.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Электронные документы на компьютере.', answer: true, solution: 'Да.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите технологии:', categories: ['Рукописные', 'Печатные', 'Электронные'], items: [{text:'Письмо от руки',cat:'Рукописные'},{text:'Книга',cat:'Печатные'},{text:'PDF',cat:'Электронные'},{text:'Доклад',cat:'Рукописные'}], solution: 'По способу.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Совокупность символов — ...', answer: 'слово', solution: 'Слово.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Что НЕ текстовый редактор?', options: ['Word', 'Paint', 'Блокнот', 'LibreOffice'], answer: 'Paint', solution: 'Paint — графический.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Абзац — часть текста.', answer: true, solution: 'Да.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Главное преимущество электронных документов:', options: ['Красота', 'Легкость редактирования', 'Размер', 'Цвет'], answer: 'Легкость редактирования', solution: 'Можно менять.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте единицы:', items: ['Символ', 'Слово', 'Строка', 'Абзац', 'Страница'], correct: ['Символ', 'Слово', 'Строка', 'Абзац', 'Страница'], solution: 'От малого к большому.' }
]
}
},
{
id: '7_3_2',
title: '§ 3.2. Создание и редактирование текста',
theory: 'Ввод текста — набор на клавиатуре. Редактирование — исправление ошибок: удаление (Backspace, Delete), вставка, замена, копирование (Ctrl+C), вырезание (Ctrl+X), вставка (Ctrl+V), отмена (Ctrl+Z). Курсор — место ввода.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Клавиша удаления слева:', options: ['Delete', 'Backspace', 'Enter', 'Esc'], answer: 'Backspace', solution: 'Backspace.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'Ctrl+C — копирование.', answer: true, solution: 'Да.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Ctrl+V — ...', answer: 'вставка', solution: 'Вставка.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Delete удаляет справа.', answer: true, solution: 'Да.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите действия:', categories: ['Копирование', 'Вырезание', 'Отмена'], items: [{text:'Ctrl+C',cat:'Копирование'},{text:'Ctrl+X',cat:'Вырезание'},{text:'Ctrl+Z',cat:'Отмена'},{text:'Ctrl+V',cat:'Копирование'}], solution: 'По горячим клавишам.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Мигающий указатель — ...', answer: 'курсор', solution: 'Курсор.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Что делает Ctrl+Z?', options: ['Копирует', 'Отменяет', 'Сохраняет', 'Закрывает'], answer: 'Отменяет', solution: 'Отмена.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Вырезание удаляет оригинал.', answer: true, solution: 'Да.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Отличие копирования от вырезания:', options: ['Ничем', 'Вырезание удаляет оригинал', 'Скоростью', 'Размером'], answer: 'Вырезание удаляет оригинал', solution: 'Вырезание = копирование + удаление.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте этапы замены:', items: ['Выделить', 'Ctrl+X', 'Ввести новое', 'Ctrl+V'], correct: ['Выделить', 'Ctrl+X', 'Ввести новое', 'Ctrl+V'], solution: 'Выделяем → вырезаем → пишем → вставляем.' }
]
}
},
{
id: '7_3_3',
title: '§ 3.3. Форматирование текста',
theory: 'Форматирование — изменение внешнего вида. Параметры: шрифт (семейство), размер (кегль), начертание (жирный, курсив, подчёркнутый), цвет, выравнивание (по левому, правому, центру, ширине). Абзацный отступ, междустрочный интервал.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Жирный — это ...', options: ['Размер', 'Начертание', 'Цвет', 'Выравнивание'], answer: 'Начертание', solution: 'Начертание.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'Курсив — наклонный.', answer: true, solution: 'Да.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Размер шрифта — ...', answer: 'кегль', solution: 'Кегль.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Выравнивание по центру — форматирование.', answer: true, solution: 'Да.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите параметры:', categories: ['Шрифт', 'Размер', 'Выравнивание'], items: [{text:'Times New Roman',cat:'Шрифт'},{text:'14 пт',cat:'Размер'},{text:'По центру',cat:'Выравнивание'},{text:'Arial',cat:'Шрифт'}], solution: 'По типу.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Расстояние между строками — ...', answer: 'интервал', solution: 'Интервал.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Сколько видов выравнивания?', options: ['2', '3', '4', '5'], answer: '4', solution: 'Лево, право, центр, ширина.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Подчёркивание — начертание.', answer: true, solution: 'Да.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Что такое шрифт?', options: ['Размер', 'Набор символов одного стиля', 'Цвет', 'Выравнивание'], answer: 'Набор символов одного стиля', solution: 'Гарнитура.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте этапы:', items: ['Выделить', 'Открыть меню', 'Выбрать параметры', 'Применить'], correct: ['Выделить', 'Открыть меню', 'Выбрать параметры', 'Применить'], solution: 'Выделяем → открываем → выбираем → применяем.' }
]
}
},
{
id: '7_3_4',
title: '§ 3.4. Структурирование и визуализация',
theory: 'Структурирование — организация текста: списки (маркированные, нумерованные), таблицы, графические объекты (рисунки, схемы). Списки упрощают восприятие. Таблицы — для сравнения. Графика — для наглядности.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Что такое список?', options: ['Рисунок', 'Упорядоченный набор', 'Таблица', 'Схема'], answer: 'Упорядоченный набор', solution: 'Список.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'Таблица — для сравнения.', answer: true, solution: 'Да.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Список с номерами — ...', answer: 'нумерованный', solution: 'Нумерованный.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Маркированный список — с точками.', answer: true, solution: 'Да.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Маркированные', 'Нумерованные'], items: [{text:'Список покупок',cat:'Маркированные'},{text:'Инструкция',cat:'Нумерованные'},{text:'Перечень товаров',cat:'Маркированные'},{text:'План действий',cat:'Нумерованные'}], solution: 'По порядку.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Список без номеров — ...', answer: 'маркированный', solution: 'Маркированный.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Что лучше для пошаговой инструкции?', options: ['Маркированный', 'Нумерованный', 'Таблица', 'Рисунок'], answer: 'Нумерованный', solution: 'Порядок важен.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Таблицы можно вставлять в текст.', answer: true, solution: 'Да.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Главное преимущество списков:', options: ['Красота', 'Структурированность', 'Размер', 'Цвет'], answer: 'Структурированность', solution: 'Упорядочивание.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте:', items: ['Определить структуру', 'Выбрать тип списка', 'Создать', 'Заполнить'], correct: ['Определить структуру', 'Выбрать тип списка', 'Создать', 'Заполнить'], solution: 'Структура → тип → создание → заполнение.' }
]
}
},
{
id: '7_3_5',
title: '§ 3.5. Интеллектуальные возможности',
theory: 'Современные редакторы имеют: голосовой ввод (диктовка), оптическое распознавание (OCR — перевод изображения в текст), словари и переводчики. Эти технологии упрощают работу с текстом.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Что такое OCR?', options: ['Программа', 'Распознавание текста', 'Файл', 'Папка'], answer: 'Распознавание текста', solution: 'Optical Character Recognition.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'Голосовой ввод — диктовка.', answer: true, solution: 'Да.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Переводчик — это ...', answer: 'сервис', solution: 'Сервис перевода.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'OCR переводит изображение в текст.', answer: true, solution: 'Да.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите технологии:', categories: ['Ввод', 'Обработка', 'Перевод'], items: [{text:'Голосовой ввод',cat:'Ввод'},{text:'Проверка орфографии',cat:'Обработка'},{text:'Google Translate',cat:'Перевод'},{text:'OCR',cat:'Ввод'}], solution: 'По назначению.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Распознавание текста с фото — ...', answer: 'OCR', solution: 'OCR.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Что делает переводчик?', options: ['Пишет', 'Переводит', 'Рисует', 'Считает'], answer: 'Переводит', solution: 'Перевод.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Голосовой ввод работает на русском.', answer: true, solution: 'Да.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Главное преимущество OCR:', options: ['Скорость', 'Автоматизация ввода', 'Размер', 'Цена'], answer: 'Автоматизация ввода', solution: 'Не нужно печатать.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте:', items: ['Сфотографировать текст', 'Загрузить в OCR', 'Распознать', 'Отредактировать'], correct: ['Сфотографировать текст', 'Загрузить в OCR', 'Распознать', 'Отредактировать'], solution: 'Фото → загрузка → распознавание → редактирование.' }
]
}
},
{
id: '7_3_6',
title: '§ 3.6. Оценка количественных параметров',
theory: 'Текст в памяти компьютера — последовательность кодов символов. Кодировки: ASCII (1 байт на символ), Unicode (2-4 байта). Информационный объём текста = количество символов × вес символа. Пример: 1 страница ≈ 2 КБ.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Сколько байт в ASCII на символ?', options: ['1', '2', '4', '8'], answer: '1', solution: '1 байт.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'Unicode — 2-4 байта на символ.', answer: true, solution: 'Да.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Кодировка для русского текста — ...', answer: 'Unicode', solution: 'Unicode.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: '1 страница ≈ 2 КБ.', answer: true, solution: 'Примерно.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите кодировки:', categories: ['1 байт', '2-4 байта'], items: [{text:'ASCII',cat:'1 байт'},{text:'Unicode',cat:'2-4 байта'},{text:'Windows-1251',cat:'1 байт'},{text:'UTF-8',cat:'2-4 байта'}], solution: 'По размеру.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Формула объёма текста: I = K × ...', answer: 'i', solution: 'K — символы, i — вес.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Сколько символов в 1 КБ (ASCII)?', options: ['100', '512', '1024', '2048'], answer: '1024', solution: '1024 байт / 1 байт = 1024.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Unicode поддерживает все языки.', answer: true, solution: 'Да, универсальная.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Объём текста 1000 символов (Unicode, 2 байта):', options: ['1000 байт', '2000 байт', '1 КБ', '2 КБ'], answer: '2000 байт', solution: '1000 × 2 = 2000.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте кодировки по размеру:', items: ['ASCII', 'Windows-1251', 'UTF-8', 'UTF-32'], correct: ['ASCII', 'Windows-1251', 'UTF-8', 'UTF-32'], solution: 'По возрастанию.' }
]
}
}
]
},
{
title: 'Глава 4. Обработка графической информации',
topics: [
{
id: '7_4_1',
title: '§ 4.1. Формирование изображения на экране монитора',
theory: 'Изображение на экране формируется из пикселей — мельчайших точек. Разрешение монитора — количество пикселей по горизонтали и вертикали (например, 1920×1080). Цвет кодируется моделью RGB (красный, зелёный, синий). Глубина цвета — количество бит на пиксель. Качество зависит от разрешения и глубины цвета.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Из чего состоит изображение на экране?', options: ['Линий', 'Пикселей', 'Букв', 'Цифр'], answer: 'Пикселей', solution: 'Пиксель — мельчайшая точка экрана.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'Разрешение 1920×1080 — это количество пикселей.', answer: true, solution: 'Да, по ширине и высоте.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Модель цвета из трёх компонентов — ...', answer: 'RGB', solution: 'RGB — красный, зелёный, синий.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Качество изображения зависит от разрешения.', answer: true, solution: 'Больше пикселей — лучше качество.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите разрешения:', categories: ['Высокое', 'Низкое'], items: [{text:'4K (3840×2160)',cat:'Высокое'},{text:'640×480',cat:'Низкое'},{text:'1920×1080',cat:'Высокое'},{text:'320×240',cat:'Низкое'}], solution: 'По количеству пикселей.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Мельчайшая точка на экране — ...', answer: 'пиксель', solution: 'Пиксель (picture element).' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Что кодирует цвет в RGB?', options: ['Только красный', 'Три компонента', 'Только синий', 'Только зелёный'], answer: 'Три компонента', solution: 'R, G, B — три канала.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Глубина цвета влияет на качество.', answer: true, solution: 'Больше бит — больше оттенков.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Сколько цветов при глубине 24 бита?', options: ['256', '65536', '16 млн', '2'], answer: '16 млн', solution: '2^24 ≈ 16 777 216 цветов.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте по качеству:', items: ['320×240', '640×480', '1920×1080', '4K'], correct: ['320×240', '640×480', '1920×1080', '4K'], solution: 'От низкого к высокому.' }
]
}
},
{
id: '7_4_2',
title: '§ 4.2. Компьютерная графика: растровая и векторная',
theory: 'Компьютерная графика — область информатики, занимающаяся созданием и обработкой изображений. Виды: растровая (из пикселей, например, фото) и векторная (из геометрических примитивов — линий, кривых). Растр теряет качество при увеличении, вектор — сохраняет. Области применения: дизайн, игры, инженерия, мультимедиа.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Из чего состоит растровое изображение?', options: ['Линий', 'Пикселей', 'Кривых', 'Формул'], answer: 'Пикселей', solution: 'Растр — сетка пикселей.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'Векторная графика состоит из примитивов.', answer: true, solution: 'Линии, кривые, фигуры.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Фотография — это ... графика.', answer: 'растровая', solution: 'Фото — растр.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Векторное изображение можно увеличивать без потери качества.', answer: true, solution: 'Да, оно пересчитывается.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите форматы:', categories: ['Растровые', 'Векторные'], items: [{text:'.jpg',cat:'Растровые'},{text:'.svg',cat:'Векторные'},{text:'.png',cat:'Растровые'},{text:'.ai',cat:'Векторные'}], solution: 'JPG/PNG — растр, SVG/AI — вектор.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Графика из линий и кривых — ...', answer: 'векторная', solution: 'Векторная графика.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Что теряет качество при увеличении?', options: ['Вектор', 'Растр', 'Оба', 'Ничто'], answer: 'Растр', solution: 'Пиксели становятся видны.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Логотипы часто делают векторными.', answer: true, solution: 'Чтобы масштабировать без потерь.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Что лучше для фотографий?', options: ['Вектор', 'Растр', 'Одинаково', 'Текст'], answer: 'Растр', solution: 'Фото — это набор пикселей.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте этапы создания векторного рисунка:', items: ['Выбрать инструмент', 'Нарисовать примитив', 'Задать свойства', 'Сохранить'], correct: ['Выбрать инструмент', 'Нарисовать примитив', 'Задать свойства', 'Сохранить'], solution: 'Инструмент → примитив → свойства → сохранение.' }
]
}
},
{
id: '7_4_3',
title: '§ 4.3. Создание и обработка графических изображений',
theory: 'Растровые редакторы (Paint, Photoshop, GIMP) работают с пикселями: рисование, ретушь, фильтры, обработка фото. Векторные редакторы (CorelDRAW, Inkscape, Illustrator) работают с примитивами: создание фигур, кривых Безье, композиций. Обработка фото: обрезка, коррекция цвета, удаление дефектов.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Photoshop — это ...', options: ['Векторный редактор', 'Растровый редактор', 'Текстовый редактор', 'Табличный процессор'], answer: 'Растровый редактор', solution: 'Photoshop — растровый.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'В Paint можно рисовать кистью.', answer: true, solution: 'Да, есть инструмент кисть.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Бесплатный растровый редактор — ...', answer: 'GIMP', solution: 'GIMP — бесплатный аналог Photoshop.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Векторный редактор создаёт фигуры.', answer: true, solution: 'Да, примитивы и кривые.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите операции:', categories: ['Растровые', 'Векторные'], items: [{text:'Ретушь фото',cat:'Растровые'},{text:'Создание логотипа',cat:'Векторные'},{text:'Фильтры',cat:'Растровые'},{text:'Кривые Безье',cat:'Векторные'}], solution: 'Фото/фильтры — растр, логотипы/кривые — вектор.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Инструмент для удаления части изображения — ...', answer: 'ластик', solution: 'Ластик стирает пиксели.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Что можно делать с фото?', options: ['Только смотреть', 'Обрезать, корректировать', 'Только печатать', 'Только удалять'], answer: 'Обрезать, корректировать', solution: 'Много операций обработки.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Коррекция цвета — обработка фото.', answer: true, solution: 'Да, изменение яркости, контраста.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Что лучше для создания логотипа?', options: ['Paint', 'Photoshop', 'CorelDRAW', 'Блокнот'], answer: 'CorelDRAW', solution: 'Векторный редактор.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте этапы обработки фото:', items: ['Открыть файл', 'Обрезать лишнее', 'Скорректировать цвет', 'Сохранить'], correct: ['Открыть файл', 'Обрезать лишнее', 'Скорректировать цвет', 'Сохранить'], solution: 'Открытие → обрезка → коррекция → сохранение.' }
]
}
}
]
},
{
title: 'Глава 5. Мультимедиа',
topics: [
{
id: '7_5_1',
title: '§ 5.1. Технологии мультимедиа',
theory: 'Мультимедиа — сочетание текста, звука, графики, видео в одном продукте. Области: образование (электронные учебники), развлечения (игры), реклама, искусство. Звук кодируется дискретно (частота дискретизации, глубина кодирования). Видео — последовательность кадров со звуком. Форматы: MP3, WAV (звук); MP4, AVI (видео).',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Что такое мультимедиа?', options: ['Только звук', 'Сочетание текста, звука, графики, видео', 'Только видео', 'Только текст'], answer: 'Сочетание текста, звука, графики, видео', solution: 'Всё вместе.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'Мультимедиа используется в образовании.', answer: true, solution: 'Электронные учебники, презентации.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Последовательность кадров — это ...', answer: 'видео', solution: 'Видео — последовательность кадров.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Звук кодируется дискретно.', answer: true, solution: 'Дискретизация звука.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите области:', categories: ['Образование', 'Развлечения', 'Реклама'], items: [{text:'Электронный учебник',cat:'Образование'},{text:'Компьютерная игра',cat:'Развлечения'},{text:'Рекламный ролик',cat:'Реклама'},{text:'Презентация урока',cat:'Образование'}], solution: 'По применению.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Частота измерения звукового сигнала — ...', answer: 'дискретизация', solution: 'Дискретизация звука.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Что НЕ относится к мультимедиа?', options: ['Текст', 'Звук', 'Запах', 'Видео'], answer: 'Запах', solution: 'Запах не оцифровывается.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'MP3 — формат звука.', answer: true, solution: 'Да, аудио-формат.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Главное преимущество мультимедиа:', options: ['Маленький размер', 'Наглядность и интерактивность', 'Скорость', 'Простота'], answer: 'Наглядность и интерактивность', solution: 'Вовлечение нескольких чувств.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте компоненты по сложности:', items: ['Текст', 'Звук', 'Графика', 'Видео'], correct: ['Текст', 'Звук', 'Графика', 'Видео'], solution: 'От простого к сложному.' }
]
}
},
{
id: '7_5_2',
title: '§ 5.2. Компьютерные презентации',
theory: 'Презентация — мультимедийный продукт для публичного выступления. Состоит из слайдов. Слайд содержит: текст, изображения, диаграммы, видео, звук, анимацию. Инструменты: PowerPoint, LibreOffice Impress, Google Slides. Виды переходов: между слайдами и внутри (анимация объектов). Режимы показа: с слайдера, с компьютера, циклический.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Из чего состоит презентация?', options: ['Из абзацев', 'Из слайдов', 'Из страниц', 'Из кадров'], answer: 'Из слайдов', solution: 'Слайд — основной элемент.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'В слайд можно вставить видео.', answer: true, solution: 'Да, это мультимедиа.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Программа для презентаций от Microsoft — ...', answer: 'PowerPoint', solution: 'Microsoft PowerPoint.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Анимация применяется к объектам слайда.', answer: true, solution: 'Да, анимация объектов.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите элементы:', categories: ['Содержимое слайда', 'Оформление'], items: [{text:'Текст',cat:'Содержимое слайда'},{text:'Шаблон',cat:'Оформление'},{text:'Диаграмма',cat:'Содержимое слайда'},{text:'Тема',cat:'Оформление'}], solution: 'Текст/диаграмма — содержание, шаблон/тема — оформление.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Переход между слайдами — это ...', answer: 'смена', solution: 'Эффект смены слайдов.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Что можно анимировать?', options: ['Только текст', 'Любой объект', 'Только фото', 'Ничего'], answer: 'Любой объект', solution: 'Текст, фигуры, изображения.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Презентацию можно показать на проекторе.', answer: true, solution: 'Да, через проектор.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Чем переход между слайдами отличается от анимации?', options: ['Ничем', 'Переход — между слайдами, анимация — внутри', 'Скоростью', 'Цветом'], answer: 'Переход — между слайдами, анимация — внутри', solution: 'Разные уровни.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте этапы создания презентации:', items: ['Выбрать тему', 'Создать слайды', 'Добавить содержимое', 'Настроить анимацию', 'Показать'], correct: ['Выбрать тему', 'Создать слайды', 'Добавить содержимое', 'Настроить анимацию', 'Показать'], solution: 'Тема → слайды → содержание → анимация → показ.' }
]
}
}
]
}
]
};