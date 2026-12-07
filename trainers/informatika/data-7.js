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


/* ===== Расширение банка 7 класса до 12/12/6 ===== */
(function () {
  const C = (q, o, a, s) => ({ type: 'choice', question: q, options: o, answer: o[a], solution: s });
  const I = (q, a, s) => ({ type: 'input', question: q, answer: String(a), solution: s });
  const T = (q, a, s) => ({ type: 'truefalse', question: q, answer: !!a, solution: s });
  const O = (q, c, s) => ({ type: 'order', question: q, items: [...c], correct: c, solution: s });
  const M = (q, p, s) => ({ type: 'match', question: q, pairs: p.map(x => ({ left: x[0], right: x[1] })), solution: s });
  const K = (q, cats, items, s) => ({ type: 'categorize', question: q, categories: cats, items: items.map(x => ({ text: x[0], cat: cats[x[1]] })), solution: s });

  const X = {
    '7_1_1': { easy: [
      C('Какое свойство означает своевременность?', ['Полнота','Актуальность','Достоверность','Понятность'], 1, 'Актуальность — своевременность.'),
      T('Информация может быть неполной.', 1, 'Полнота — одно из свойств.'),
      I('Полезность информации для человека — её ...', 'ценность', 'Ценность субъективна.'),
      C('Прогноз погоды на вчера потерял:', ['Достоверность','Актуальность','Полноту','Понятность'], 1, 'Устарел — неактуален.'),
      T('Объективность не зависит от мнения человека.', 1, 'Объективная — независимая.'),
      I('Достаточная для решения задачи информация — ...', 'полная', 'Полнота.'),
      C('Что такое данные?', ['Сигнал','Зарегистрированная информация','Код','Знание'], 1, 'Данные — зафиксированная информация.'),
      T('Понятность зависит от языка получателя.', 1, 'Понятность относительна.') ],
      medium: [
      K('Оцените примеры:', ['Достоверная','Недостоверная'], [['Измерение термометром',0],['Слух из чата',1],['Данные прибора',0],['Выдуманный отзыв',1]], 'Приборы дают достоверные данные.'),
      M('Свойство и смысл:', [['Достоверность','Соответствие реальности'],['Полнота','Достаточность'],['Актуальность','Своевременность'],['Понятность','Ясность']], 'По определениям.'),
      C('Слух чаще всего нарушает свойство:', ['Достоверности','Актуальности','Понятности','Полноты'], 0, 'Слухи недостоверны.'),
      I('Информация на незнакомом языке теряет ...', 'понятность', 'Непонятна получателю.'),
      T('Реклама всегда объективна.', 0, 'Реклама субъективна.'),
      C('Какое свойство субъективно?', ['Достоверность','Полнота','Ценность','Объективность'], 2, 'Ценность зависит от потребителя.'),
      I('«Достаточно для решения задачи» — ...', 'полнота', 'Полнота.'),
      T('Достоверную информацию можно проверить.', 1, 'Проверка — критерий.') ],
      hard: [
      C('Почему ценность субъективна?', ['Она дорогая','Зависит от потребителя и цели','Она большая','Она новая'], 1, 'Разные люди — разная польза.'),
      I('Устаревание информации — потеря ...', 'актуальности', 'Актуальность теряется со временем.'),
      C('Полностью объективный набор свойств:', ['Ценность, понятность','Достоверность, полнота','Ценность, актуальность','Понятность, ценность'], 1, 'Достоверность и полнота объективны.'),
      T('Полная информация всегда достоверна.', 0, 'Можно полно изложить ложь.') ] },

    '7_1_2': { easy: [
      C('Запись в дневник — это ...', ['Сбор','Хранение','Передача','Обработка'], 1, 'Сохранение.'),
      T('Наследственность — процесс в природе.', 1, 'Передача генов.'),
      I('Обмен сообщениями — ... информации.', 'передача', 'Передача.'),
      C('Решение задачи — какой процесс?', ['Сбор','Хранение','Обработка','Передача'], 2, 'Обработка.'),
      T('Работа компьютера — информационный процесс.', 1, 'ПК обрабатывает данные.'),
      I('Изменение информации — ...', 'обработка', 'Обработка.'),
      C('Что НЕ информационный процесс?', ['Хранение','Горение','Обработка','Передача'], 1, 'Горение — химия.'),
      T('Все процессы связаны с информацией.', 1, 'Это их общее.') ],
      medium: [
      M('Процесс и пример:', [['Сбор','Опрос'],['Хранение','Архив'],['Обработка','Перевод'],['Передача','Телефон']], 'По примерам.'),
      C('Отправка СМС — это:', ['Сбор','Хранение','Обработка','Передача'], 3, 'Передача.'),
      I('Упорядочивание данных — вид ...', 'обработки', 'Обработка.'),
      T('Хранение возможно без носителя.', 0, 'Нужен носитель.'),
      K('Что меняется?', ['Форма','Содержание'], [['Перевод',0],['Решение задачи',1],['Шифрование',0],['Новое знание',1]], 'Форма vs содержание.'),
      C('Чтение книги — прежде всего:', ['Сбор','Хранение','Обработка','Передача'], 0, 'Получение.'),
      I('Сохранение во времени — ...', 'хранение', 'Хранение.'),
      T('Обработка меняет и форму, и содержание.', 1, 'Оба варианта.') ],
      hard: [
      C('Почему обучение — информационный процесс?', ['Дорого','Передача и обработка знаний','Быстро','Сложно'], 1, 'Знания передаются.'),
      I('Обработка по программе без человека — ...', 'автоматическая', 'Автоматическая.'),
      C('Что предшествует передаче?', ['Хранение или сбор','Удаление','Шифрование','Печать'], 0, 'Сначала получить.'),
      T('Один процесс может включать другие.', 1, 'Обработка включает поиск.') ] },

    '7_1_3': { easy: [
      C('Русский язык — это:', ['Формальный','Естественный','Машинный','Двоичный'], 1, 'Естественный.'),
      T('Формальные языки однозначны.', 1, 'Нет двусмысленности.'),
      I('Язык программирования — ...', 'формальный', 'Формальный.'),
      C('Сколько форм представления информации?', ['3','4','5','6'], 2, 'Текст, числа, графика, звук, видео.'),
      T('Один смысл можно выразить разными языками.', 1, 'Перевод возможен.'),
      I('Представление знаками — ...', 'кодирование', 'Кодирование.'),
      C('Что НЕ форма представления?', ['Текстовая','Числовая','Эмоциональная','Графическая'], 2, 'Эмоции — не форма.'),
      T('Звук — форма представления.', 1, 'Да.') ],
      medium: [
      M('Язык и тип:', [['Русский','Естественный'],['Химформулы','Формальный'],['Ноты','Формальный'],['Разговорный','Естественный']], 'По типу.'),
      C('Нотная грамота — это:', ['Естественный язык','Формальная система','Не язык','Двоичный код'], 1, 'Формальная.'),
      I('Наука о знаках — ...', 'семиотика', 'Семиотика.'),
      T('Естественный язык двусмыслен.', 1, 'Многозначность.'),
      K('Распределите:', ['Текстовая','Числовая','Графическая','Звуковая'], [['Рассказ',0],['Температура',1],['Карта',2],['Песня',3]], 'По форме.'),
      C('Почему математика — формальный язык?', ['Сложная','Строгие правила','Древняя','Красивая'], 1, 'Точность.'),
      I('Обратное кодированию — ...', 'декодирование', 'Декодирование.'),
      T('Жесты — знаковая система.', 1, 'Язык жестов.') ],
      hard: [
      C('Чем формальный язык лучше для науки?', ['Красивее','Однозначен','Проще','Древнее'], 1, 'Нет разночтений.'),
      I('Многозначность слова — ...', 'двусмысленность', 'Двусмысленность.'),
      C('Что общее у всех языков?', ['Слова','Знаки и правила','Звуки','Буквы'], 1, 'Знаковая система.'),
      T('Формальный язык создаётся специально.', 1, 'В отличие от естественного.') ] },

    '7_1_4': { easy: [
      C('Сколько значений у 1 бита?', ['1','2','8','10'], 1, '0 или 1.'),
      T('Двоичный алфавит — два знака.', 1, '0 и 1.'),
      I('Минимальная единица информации — ...', 'бит', 'Бит.'),
      C('Почему двоичный код?', ['Красиво','Два устойчивых состояния','Быстро','Мало места'], 1, 'Надёжность техники.'),
      T('Текст кодируется двоично.', 1, 'Да.'),
      I('Система с основанием 2 — ...', 'двоичная', 'Двоичная.'),
      C('Что такое бит?', ['Байт','Разряд 0/1','Символ','Буква'], 1, 'Binary digit.'),
      T('Звук хранится как числа.', 1, 'Оцифровка.') ],
      medium: [
      M('Сопоставьте:', [['1 бит','2 значения'],['2 бита','4 значения'],['3 бита','8 значений'],['8 бит','256 значений']], '2^n.'),
      C('Число 5 двоично:', ['100','101','110','111'], 1, '101₂ = 5.'),
      I('10₂ в десятичной — ...', '2', '10₂ = 2.'),
      T('Больше бит — больше значений.', 1, '2^n растёт.'),
      K('Чётность:', ['Чётное','Нечётное'], [['10₂',0],['11₂',1],['100₂',0],['101₂',1]], 'Последний бит.'),
      C('Бит для 8 значений:', ['2','3','4','8'], 1, '2³ = 8.'),
      I('Перевод звука в числа — ...', 'дискретизация', 'Оцифровка.'),
      T('Байт хранит букву ASCII.', 1, '1 байт.') ],
      hard: [
      C('Почему двоичный код удобен технике?', ['Короткий','Два устойчивых состояния','Древний','Красивый'], 1, 'Надёжность.'),
      I('Символов в 16 битах:', '65536', '2¹⁶.'),
      C('Минимум бит для 100 значений:', ['6','7','8','10'], 1, '2⁷ = 128.'),
      T('Двоичный код помехоустойчив.', 1, 'Два состояния различимы.') ] },

    '7_1_5': { easy: [
      C('Что больше?', ['1 КБ','1 МБ','1 ГБ','1 байт'], 2, 'ГБ > МБ > КБ.'),
      T('1 байт = 8 бит.', 1, 'Да.'),
      I('1024 КБ — 1 ...', 'МБ', '1 МБ = 1024 КБ.'),
      C('Минимальная единица:', ['Байт','Бит','КБ','МБ'], 1, 'Бит.'),
      T('Объём зависит от длины сообщения.', 1, 'I = K × i.'),
      I('Число символов обозначают ...', 'K', 'I = K × i.'),
      C('Байт в 1 КБ:', ['100','1000','1024','2048'], 2, '1024.'),
      T('1 ГБ больше 1 МБ.', 1, 'Да.') ],
      medium: [
      C('1 МБ или 1000 КБ?', ['1 МБ','1000 КБ','Равны','Нельзя сравнить'], 0, '1024 > 1000.'),
      T('Вес символа зависит от алфавита.', 1, 'N = 2^i.'),
      M('Сопоставьте:', [['1 КБ','1024 байт'],['1 МБ','1024 КБ'],['1 ГБ','1024 МБ'],['1 ТБ','1024 ГБ']], 'Соотношения.'),
      C('Алфавит 32. Вес символа:', ['3 бита','4 бита','5 бит','6 бит'], 2, '2⁵ = 32.'),
      I('I = K × ...', 'i', 'Вес символа.'),
      T('10 символов × 8 бит = 80 бит.', 1, 'Да.'),
      C('Символов в 1 КБ ASCII:', ['100','512','1024','2048'], 2, '1024.'),
      I('МБ в 2 ГБ:', '2048', '2 × 1024.') ],
      hard: [
      C('2000 символов Unicode (2 байта):', ['2000 байт','4000 байт','2 КБ','8 КБ'], 1, '4000 байт.'),
      I('Алфавит 64, 100 символов. Бит:', '600', '6 × 100.'),
      C('Во сколько раз ГБ больше МБ?', ['100','1000','1024','2048'], 2, '1024.'),
      T('Объём не зависит от смысла.', 1, 'Алфавитный подход.') ] },

    '7_2_1': { easy: [
      C('Где процессор?', ['В мониторе','В системном блоке','В клавиатуре','В мыши'], 1, 'Внутри блока.'),
      T('Клавиатура — ввод.', 1, 'Да.'),
      I('«Мозг» компьютера — ...', 'процессор', 'Процессор.'),
      C('Хранит постоянно:', ['ОЗУ','Жёсткий диск','Процессор','Монитор'], 1, 'Долговременная.'),
      T('Сканер — ввод.', 1, 'Да.'),
      I('Вывод на бумагу — ...', 'принтер', 'Принтер.'),
      C('Что быстрее?', ['HDD','SSD','ОЗУ','DVD'], 2, 'ОЗУ.'),
      T('Видеокарта — изображение.', 1, 'Да.') ],
      medium: [
      M('Устройство и функция:', [['Процессор','Обработка'],['ОЗУ','Временное хранение'],['HDD','Постоянное хранение'],['Монитор','Вывод']], 'По функциям.'),
      C('Функция процессора:', ['Хранение','Обработка','Ввод','Вывод'], 1, 'Обработка.'),
      I('Главная плата — ...', 'материнская', 'Материнская.'),
      T('Больше ОЗУ — больше программ.', 1, 'Да.'),
      K('Расположение:', ['Внутренние','Внешние'], [['Процессор',0],['Монитор',1],['ОЗУ',0],['Мышь',1]], 'Внутри/снаружи.'),
      C('Соединяет компоненты:', ['Процессор','Материнская плата','ОЗУ','HDD'], 1, 'Плата.'),
      I('Накопитель без механики — ...', 'SSD', 'SSD.'),
      T('Принтер — ввод.', 0, 'Вывод.') ],
      hard: [
      O('По скорости (быстрая → медленная):', ['Процессор','ОЗУ','SSD','HDD'], 'Процессор быстрее всех.'),
      C('Почему ОЗУ небольшая?', ['Не нужна','Дорогая быстрая память','Энергия','Красота'], 1, 'Скорость стоит дорого.'),
      I('Совокупность устройств — ... компьютера.', 'архитектура', 'Архитектура.'),
      C('Несохранённый документ при сбое питания:', ['Сохранится','Потеряется','Уйдёт на диск','Зашифруется'], 1, 'ОЗУ очищается.') ] },

    '7_2_2': { easy: [
      C('Что НЕ системное ПО?', ['Windows','Драйвер','Word','Linux'], 2, 'Word — прикладное.'),
      T('Без ОС компьютер не работает.', 1, 'ОС управляет.'),
      I('Главная программа — ...', 'ОС', 'ОС.'),
      C('Драйвер — это:', ['Игра','Программа устройства','Документ','Вирус'], 1, 'Управляет устройством.'),
      T('Компилятор — системы программирования.', 1, 'Да.'),
      I('Просмотр сайтов — ...', 'браузер', 'Браузер.'),
      C('Управляет компьютером:', ['Процессор','ОС','Монитор','Клавиатура'], 1, 'ОС.'),
      T('Прикладное поверх системного.', 1, 'Да.') ],
      medium: [
      M('Программа и тип:', [['Linux','Системное'],['Excel','Прикладное'],['Компилятор','Программирования'],['Драйвер','Системное']], 'По типам.'),
      C('Для запуска приложения нужно:', ['Электричество','ОС','Монитор','Ничего'], 1, 'ОС.'),
      I('Код → машинный — ...', 'компилятор', 'Компилятор.'),
      T('Одна ОС — много приложений.', 1, 'Да.'),
      K('Роль ПО:', ['Управляет техникой','Задачи пользователя'], [['ОС',0],['Браузер',1],['Драйвер',0],['Игра',1]], 'Системное/прикладное.'),
      C('Системы программирования для:', ['Игр','Создания программ','Печати','Сёрфинга'], 1, 'Разработка.'),
      I('Все программы — программное ...', 'обеспечение', 'Обеспечение.'),
      T('Драйвер нужен устройству.', 1, 'Для ОС.') ],
      hard: [
      C('Системное vs прикладное:', ['Ничем','Управляет ПК vs задачи пользователя','Больше','Быстрее'], 1, 'Разные роли.'),
      I('Обслуживающее ПО — ...', 'утилиты', 'Утилиты.'),
      C('Без драйвера:', ['Ничего','Устройство может не работать','Ускорится','Удалится'], 1, 'ОС не поймёт.'),
      T('Приложения меняются без смены ОС.', 1, 'Независимость.') ] },

    '7_2_3': { easy: [
      C('Расширение изображения:', ['.txt','.jpg','.mp3','.exe'], 1, '.jpg.'),
      T('Имена в папке уникальны.', 1, 'Да.'),
      I('Контейнер файлов — ...', 'папка', 'Папка.'),
      C('Путь к файлу — это:', ['Размер','Где находится','Тип','Автор'], 1, 'Адрес.'),
      T('.mp3 — звук.', 1, 'Да.'),
      I('Иерархия — «... папок».', 'дерево', 'Дерево.'),
      C('Полное имя файла:', ['Имя','Путь + имя','Расширение','Размер'], 1, 'Путь + имя.'),
      T('Папка имеет имя.', 1, 'Да.') ],
      medium: [
      M('Расширение и тип:', [['.txt','Текст'],['.png','Изображение'],['.wav','Звук'],['.mp4','Видео']], 'Форматы.'),
      C('Копирование vs перемещение:', ['Ничем','Оригинал остаётся','Скорость','Размер'], 1, 'Перемещение убирает.'),
      I('Папки и файлы — файловая ...', 'система', 'Система.'),
      T('Файл открывается только своей программой.', 0, 'Многие открывают.'),
      K('Объекты:', ['Файлы','Папки'], [['Отчёт.docx',0],['Рисунки',1],['Фото.png',0],['Музыка',1]], 'Расширения.'),
      C('При перемещении меняется:', ['Имя','Путь','Размер','Содержимое'], 1, 'Путь.'),
      I('Корневая папка — ...', 'корень', 'Корень.'),
      T('Расширение задаёт значок.', 1, 'Да.') ],
      hard: [
      C('.txt переименовали в .jpg:', ['Картинка','Текст, не та программа','Удалится','Увеличится'], 1, 'Содержимое то же.'),
      I('Путь от корня диска — ...', 'абсолютный', 'Абсолютный.'),
      T('Относительный путь — от текущей папки.', 1, 'Да.'),
      C('Зачем иерархия папок?', ['Красота','Порядок и поиск','Скорость','Экономия'], 1, 'Упорядочивание.') ] },

    '7_2_4': { easy: [
      C('GUI удобнее для:', ['Программистов','Новичков','Серверов','Роботов'], 1, 'Визуально понятен.'),
      T('Меню — список команд.', 1, 'Да.'),
      I('Удобство интерфейса — ...', 'юзабилити', 'Юзабилити.'),
      C('Что НЕ элемент GUI?', ['Окно','Значок','Процессор','Меню'], 2, 'Процессор — железо.'),
      T('Сенсорный экран — интерфейс.', 1, 'Да.'),
      I('Текстовый интерфейс — командная ...', 'строка', 'Строка.'),
      C('Окно можно:', ['Только смотреть','Свернуть, развернуть, закрыть','Только удалить','Ничего'], 1, 'Операции.'),
      T('Голосовой интерфейс существует.', 1, 'Да.') ],
      medium: [
      M('Понятие и смысл:', [['GUI','Графический'],['CLI','Текстовый'],['Окно','Элемент GUI'],['Юзабилити','Удобство']], 'По типам.'),
      C('Главное требование:', ['Красота','Удобство','Скорость','Размер'], 1, 'Юзабилити.'),
      I('Управление касаниями — ... интерфейс.', 'сенсорный', 'Сенсорный.'),
      T('CLI требует помнить команды.', 1, 'Да.'),
      K('Элементы:', ['GUI','Не GUI'], [['Окно',0],['Процессор',1],['Значок',0],['Память',1]], 'Визуальное.'),
      C('Что отличает GUI от CLI?', ['Ничем','Графичность','Размер','Цвет'], 1, 'GUI визуален.'),
      I('Наука об удобстве — ...', 'эргономика', 'Эргономика.'),
      T('Интерфейс бывает голосовым.', 1, 'Да.') ],
      hard: [
      C('Почему GUI удобнее CLI?', ['Быстрее','Наглядно, без запоминания команд','Дешевле','Старше'], 1, 'Наглядность.'),
      I('Хороший интерфейс не требует ...', 'обучения', 'Интуитивность.'),
      C('Самый интуитивный интерфейс:', ['CLI','GUI','Сенсорный','Бинарный'], 2, 'Прямое действие.'),
      T('Один ПК — разные интерфейсы.', 1, 'GUI + CLI.') ] },

    '7_2_5': { easy: [
      C('URL — это:', ['Программа','Адрес сайта','Файл','Папка'], 1, 'Адрес ресурса.'),
      T('Wi-Fi — беспроводная сеть.', 1, 'Да.'),
      I('Протокол веб-страниц — ...', 'HTTP', 'HTTP/HTTPS.'),
      C('Что ищет поисковая система?', ['Вирусы','Информацию по запросу','Файлы на диске','Программы'], 1, 'Информацию.'),
      T('Интернет и WWW — одно и то же.', 0, 'WWW — сервис.'),
      I('Всемирная паутина — ...', 'WWW', 'World Wide Web.'),
      C('Браузер:', ['Хранит файлы','Показывает страницы','Считает','Печатает'], 1, 'Просмотр.'),
      T('Один сайт — много страниц.', 1, 'Да.') ],
      medium: [
      M('Сопоставьте:', [['IP','Адрес компьютера'],['URL','Адрес сайта'],['HTTP','Протокол'],['Wi-Fi','Беспроводная сеть']], 'Понятия.'),
      C('IP-адрес — это:', ['Имя сайта','Числовой адрес ПК','Пароль','Файл'], 1, 'Числовой.'),
      I('Компьютер-поставщик услуг — ...', 'сервер', 'Сервер.'),
      T('HTTPS безопаснее HTTP.', 1, 'Шифрование.'),
      K('Адреса:', ['Компьютера','Сайта'], [['192.168.1.1',0],['https://school.ru',1],['10.0.0.5',0],['https://mail.ru',1]], 'IP vs URL.'),
      C('Точный запрос даёт:', ['Ничего','Лучшие результаты','Скорость','Цвет'], 1, 'Точность.'),
      I('Защищённый протокол — ...', 'HTTPS', 'HTTPS.'),
      T('Клиент запрашивает, сервер отвечает.', 1, 'Клиент-сервер.') ],
      hard: [
      C('Локальная vs глобальная сеть:', ['Ничем','Масштаб','Скорость','Цена'], 1, 'Масштаб.'),
      I('Модель «клиент-...»', 'сервер', 'Клиент-сервер.'),
      C('Корректный IP:', ['192.168.1','192.168.1.1','192.168','192'], 1, '4 числа.'),
      T('Поисковый запрос уточняет выдачу.', 1, 'Да.') ] },

    '7_2_6': { easy: [
      C('Что опасно в сети?', ['Поиск','Фишинговые ссылки','Чтение','Просмотр'], 1, 'Кража данных.'),
      T('Пароль нельзя сообщать.', 1, 'Секрет.'),
      I('Поддельное письмо для кражи пароля — ...', 'фишинг', 'Фишинг.'),
      C('Фишинг — это:', ['Игра','Выманивание данных','Поиск','Почта'], 1, 'Поддельные сайты.'),
      T('2FA повышает защиту.', 1, 'Да.'),
      I('Вредоносная программа — ...', 'вирус', 'Вирус.'),
      C('Спам — это:', ['Полезная почта','Нежелательная рассылка','Вирус','Поиск'], 1, 'Рассылка.'),
      T('Антивирус защищает.', 1, 'Да.') ],
      medium: [
      M('Угроза и защита:', [['Вирус','Антивирус'],['Фишинг','Проверка ссылок'],['Подбор пароля','Сложный пароль'],['Кража аккаунта','2FA']], 'По угрозам.'),
      C('Надёжный пароль:', ['123456','qwerty','K7#mP9$xL2','password'], 2, 'Сложный.'),
      I('Дополнительный код при входе — двухфакторная ...', 'аутентификация', 'Аутентификация.'),
      T('Один пароль везде — безопасно.', 0, 'Каскадная утечка.'),
      K('Действия:', ['Безопасно','Опасно'], [['Сложный пароль',0],['Пароль в письме',1],['Проверка отправителя',0],['Ссылка из спама',1]], 'Правила.'),
      C('Письмо незнакомца со ссылкой:', ['Открыть','Удалить','Переслать','Ответить'], 1, 'Фишинг.'),
      I('Проверка подлинности — ...', 'аутентификация', 'Аутентификация.'),
      T('Облако — удалённые серверы.', 1, 'Да.') ],
      hard: [
      C('Почему нельзя один пароль везде?', ['Долго','Утечка одного открывает все','Сложно помнить','Неудобно'], 1, 'Каскад.'),
      I('Резервные копии защищают от ... данных.', 'потери', 'Потери.'),
      C('Признак фишингового сайта:', ['Дизайн','Подозрительный адрес и запрос пароля','Скорость','Картинки'], 1, 'Адрес + запрос.'),
      T('Личные данные можно публиковать всем.', 0, 'Приватность.') ] },

    '7_3_1': { easy: [
      C('Что НЕ текстовый редактор?', ['Word','Paint','Блокнот','LibreOffice'], 1, 'Paint — графика.'),
      T('PDF — формат документа.', 1, 'Да.'),
      I('Простой редактор Windows — ...', 'блокнот', 'Блокнот.'),
      C('Расширение Word:', ['.txt','.docx','.jpg','.mp3'], 1, '.docx.'),
      T('Абзац — часть текста.', 1, 'Да.'),
      I('Совокупность слов — ...', 'текст', 'Текст.'),
      C('Универсальный формат печати:', ['.txt','.pdf','.doc','.rtf'], 1, 'PDF.'),
      T('Буква — символ.', 1, 'Да.') ],
      medium: [
      M('Редактор и характеристика:', [['Word','Мощный'],['Блокнот','Простой'],['LibreOffice','Бесплатный'],['PDF','Для печати']], 'Возможности.'),
      C('Преимущество электронных документов:', ['Красота','Лёгкость редактирования','Размер','Цвет'], 1, 'Можно менять.'),
      I('Символ → слово → строка → ...', 'абзац', 'Абзац.'),
      T('Блокнот создаёт форматированный текст.', 0, 'Только простой.'),
      K('Форматы:', ['Текстовые','Графические','Звуковые'], [['.txt',0],['.jpg',1],['.docx',0],['.mp3',2]], 'По типу.'),
      C('Что такое абзац?', ['Буква','Часть текста','Страница','Книга'], 1, 'Часть.'),
      I('Бесплатный аналог Word — ...', 'libreoffice', 'LibreOffice.'),
      T('Документ содержит картинки.', 1, 'Да.') ],
      hard: [
      C('Электронный документ лучше рукописного:', ['Красивее','Легко редактировать и копировать','Древнее','Дешевле'], 1, 'Редактирование.'),
      I('Язык разметки — ...', 'HTML', 'HTML.'),
      C('Что НЕ текстовый документ?', ['Книга','Письмо','Фотография','Статья'], 2, 'Фото — графика.'),
      T('PDF сохраняет оформление везде.', 1, 'Да.') ] },

    '7_3_2': { easy: [
      C('Ctrl+Z:', ['Копирует','Отменяет','Сохраняет','Закрывает'], 1, 'Отмена.'),
      T('Ctrl+X — вырезание.', 1, 'Да.'),
      I('Мигающий указатель — ...', 'курсор', 'Курсор.'),
      C('Редактирование — это:', ['Удаление','Исправление ошибок','Копирование','Печать'], 1, 'Исправление.'),
      T('Выделение нужно для операций.', 1, 'Да.'),
      I('Ctrl+A — выделить ...', 'всё', 'Всё.'),
      C('Ctrl+F:', ['Копирует','Ищет','Удаляет','Сохраняет'], 1, 'Поиск.'),
      T('Замена — редактирование.', 1, 'Да.') ],
      medium: [
      M('Команда и действие:', [['Ctrl+C','Копировать'],['Ctrl+X','Вырезать'],['Ctrl+V','Вставить'],['Ctrl+Z','Отменить']], 'Действия.'),
      C('Буфер обмена — это:', ['Папка','Временное хранилище','Программа','Файл'], 1, 'Временное.'),
      I('Поиск слова — Ctrl+...', 'F', 'Ctrl+F.'),
      T('Ctrl+Z можно несколько раз.', 1, 'Пошагово.'),
      K('Клавиши:', ['Удаление','Буфер'], [['Backspace',0],['Ctrl+C',1],['Delete',0],['Ctrl+V',1]], 'Назначение.'),
      C('Автозамена:', ['Удаляет','Заменяет слова','Копирует','Ищет'], 1, 'Замена.'),
      I('Замена — Ctrl+...', 'H', 'Ctrl+H.'),
      T('Вырезание удаляет оригинал.', 1, 'Да.') ],
      hard: [
      C('Ctrl+Z несколько раз:', ['Ничего','Отменит несколько действий','Удалит всё','Сохранит'], 1, 'Пошаговая отмена.'),
      I('Поиск и изменение — ...', 'замена', 'Замена.'),
      C('Что НЕ редактирование?', ['Вставка','Замена','Смена шрифта','Удаление'], 2, 'Форматирование.'),
      T('Копирование оставляет оригинал.', 1, 'Да.') ] },

    '7_3_3': { easy: [
      C('Видов выравнивания:', ['2','3','4','5'], 2, 'Лево, право, центр, ширина.'),
      T('Подчёркивание — начертание.', 1, 'Да.'),
      I('Семейство шрифта — ...', 'гарнитура', 'Гарнитура.'),
      C('Что НЕ параметр форматирования?', ['Шрифт','Цвет','Имя файла','Размер'], 2, 'Имя — не формат.'),
      T('Цвет шрифта меняется.', 1, 'Да.'),
      I('Расстояние между строками — ...', 'интервал', 'Интервал.'),
      C('Стандартный шрифт документов:', ['Comic Sans','Times New Roman','Papyrus','Wingdings'], 1, 'Times.'),
      T('Форматирование меняет вид.', 1, 'Да.') ],
      medium: [
      M('Начертание и название:', [['Жирный','Bold'],['Курсив','Italic'],['Подчёркнутый','Underline'],['Размер','Кегль']], 'Названия.'),
      C('Стиль — это:', ['Цвет','Набор параметров','Размер','Шрифт'], 1, 'Набор.'),
      I('Размер измеряется в ...', 'пунктах', 'Пункты.'),
      T('Стили ускоряют работу.', 1, 'Одним кликом.'),
      K('Параметры:', ['Шрифт','Размер','Выравнивание'], [['Times New Roman',0],['14 пт',1],['По центру',2],['Arial',0]], 'По типу.'),
      C('Стандартный размер:', ['8 пт','12 пт','18 пт','24 пт'], 1, '12.'),
      I('Отступ первой строки — ...', 'красная строка', 'Красная строка.'),
      T('Абзацный отступ — форматирование.', 1, 'Да.') ],
      hard: [
      C('Кернинг — это:', ['Размер','Расстояние между буквами','Цвет','Начертание'], 1, 'Межбуквенный.'),
      I('Искусство оформления — ...', 'типографика', 'Типографика.'),
      O('По размеру шрифта:', ['8 пт','12 пт','14 пт','24 пт'], 'Возрастание.'),
      T('Выравнивание по ширине растягивает строки.', 1, 'Да.') ] },

    '7_3_4': { easy: [
      C('Лучше для пошаговой инструкции:', ['Маркированный','Нумерованный','Таблица','Рисунок'], 1, 'Порядок важен.'),
      T('Таблицы вставляются в текст.', 1, 'Да.'),
      I('Список без номеров — ...', 'маркированный', 'Маркированный.'),
      C('Нагляднее для сравнения:', ['Абзац','Таблица','Список','Заголовок'], 1, 'Таблица.'),
      T('Схема — графический объект.', 1, 'Да.'),
      I('Организация текста — ...', 'структурирование', 'Структурирование.'),
      C('Преимущество списков:', ['Красота','Структурированность','Размер','Цвет'], 1, 'Порядок.'),
      T('Рисунок вставляется в документ.', 1, 'Да.') ],
      medium: [
      M('Объект и назначение:', [['Список','Перечисление'],['Таблица','Сравнение'],['Схема','Наглядность'],['Рисунок','Иллюстрация']], 'Назначение.'),
      C('Для рецепта лучше:', ['Маркированный','Нумерованный','Таблица','Абзац'], 1, 'Шаги.'),
      I('Пересечение строки и столбца — ...', 'ячейка', 'Ячейка.'),
      T('Списки улучшают восприятие.', 1, 'Да.'),
      K('Что выбрать?', ['Список','Таблица'], [['Перечень дел',0],['Сравнение цен',1],['Ингредиенты',0],['Расписание',1]], 'По задаче.'),
      C('Когда важен порядок?', ['Маркированный','Нумерованный','Любой','Никакой'], 1, 'Нумерованный.'),
      I('Представление связей — ...', 'схема', 'Схема.'),
      T('Заголовки структурируют текст.', 1, 'Да.') ],
      hard: [
      C('Нумерованный vs маркированный:', ['Ничем','Важен порядок','Цвет','Размер'], 1, 'Порядок.'),
      I('Многоуровневый список — ...', 'вложенный', 'Вложенный.'),
      C('Для расписания лучше:', ['Список','Таблица','Абзац','Рисунок'], 1, 'Таблица.'),
      T('Схема показывает связи.', 1, 'Да.') ] },

    '7_3_5': { easy: [
      C('Переводчик:', ['Пишет','Переводит','Рисует','Считает'], 1, 'Перевод.'),
      T('Голосовой ввод — на русском.', 1, 'Да.'),
      I('Проверка орфографии — ...', 'автопроверка', 'Проверка.'),
      C('OCR автоматизирует:', ['Печать','Ввод текста','Удаление','Хранение'], 1, 'Ввод.'),
      T('Словарь проверяет слово.', 1, 'Да.'),
      I('Распознавание с фото — ...', 'OCR', 'OCR.'),
      C('Преимущество OCR:', ['Скорость','Автоматизация ввода','Размер','Цена'], 1, 'Без набора.'),
      T('Переводчик ошибается.', 1, 'Машинный перевод.') ],
      medium: [
      M('Технология и функция:', [['OCR','Фото → текст'],['Голосовой ввод','Речь → текст'],['Переводчик','Язык → язык'],['Орфография','Проверка']], 'Функции.'),
      C('Для оцифровки книги:', ['Голосовой ввод','OCR','Переводчик','Словарь'], 1, 'OCR.'),
      I('Автоисправление слов — ...', 'автозамена', 'Автозамена.'),
      T('OCR ошибается на плохом фото.', 1, 'Да.'),
      K('Этап:', ['Ввод','Проверка'], [['Диктовка',0],['Подчёркивание ошибок',1],['Сканирование текста',0],['Синонимы',1]], 'По этапу.'),
      C('Проверка орфографии:', ['Удаляет','Находит ошибки','Копирует','Печатает'], 1, 'Поиск ошибок.'),
      I('Похожие по смыслу слова — ...', 'синонимы', 'Синонимы.'),
      T('Голосовому вводу нужен микрофон.', 1, 'Да.') ],
      hard: [
      C('Почему OCR не всегда точен?', ['Медленный','Зависит от качества фото','Дорогой','Старый'], 1, 'Качество.'),
      I('Речь в текст — распознавание ...', 'речи', 'Речи.'),
      C('Общее у OCR и голосового ввода:', ['Ничего','Автоввод текста','Удаление','Печать'], 1, 'Ввод.'),
      T('Машинный перевод требует проверки.', 1, 'Да.') ] },

    '7_3_6': { easy: [
      C('Что влияет на объём текста?', ['Шрифт','Символы и кодировка','Цвет','Выравнивание'], 1, 'K и i.'),
      T('ASCII поддерживает русский.', 0, 'Латиница.'),
      I('Вес символа ASCII — ... байт.', '1', '1 байт.'),
      C('Что такое кодировка?', ['Шрифт','Правило кодов символов','Размер','Цвет'], 1, 'Правило.'),
      T('Unicode — все языки.', 1, 'Универсальная.'),
      I('I = K × ...', 'i', 'Вес.'),
      C('Символов в 1 КБ ASCII:', ['100','512','1024','2048'], 2, '1024.'),
      T('Форматирование не меняет объём.', 1, 'Только символы.') ],
      medium: [
      M('Кодировка и размер:', [['ASCII','1 байт'],['Windows-1251','1 байт'],['UTF-8','1–4 байта'],['UTF-32','4 байта']], 'Размеры.'),
      C('1000 символов Unicode (2 байта):', ['1000 байт','2000 байт','1 КБ','2 КБ'], 1, '2000.'),
      I('Кириллица в Windows — ...', 'Windows-1251', 'CP1251.'),
      T('UTF-8 — переменная длина.', 1, '1–4 байта.'),
      K('Что увеличивает объём?', ['Увеличивает','Не влияет'], [['Больше символов',0],['Шрифт',1],['Unicode вместо ASCII',0],['Цвет',1]], 'K и i.'),
      C('500 символов ASCII:', ['250','500','1000','2000'], 1, '500 байт.'),
      I('Символов в 2 КБ ASCII:', '2048', '2048.'),
      T('Один текст в разных кодировках — разный объём.', 1, 'Да.') ],
      hard: [
      C('2000 символов UTF-32:', ['2000','4000','8000','16000'], 2, '×4.'),
      I('КБ на страницу 2000 символов ASCII:', '2', '≈2 КБ.'),
      C('Что НЕ влияет на объём?', ['Кодировка','Длина','Шрифт','Символы'], 2, 'Шрифт.'),
      T('Пробелы тоже занимают место.', 1, 'Символы.') ] },

    '7_4_1': { easy: [
      C('Что такое пиксель?', ['Линия','Точка изображения','Цвет','Формат'], 1, 'Picture element.'),
      T('RGB — красный, зелёный, синий.', 1, 'Да.'),
      I('Бит на пиксель — глубина ...', 'цвета', 'Цвета.'),
      C('RGB кодирует:', ['Один цвет','Три компонента','Яркость','Оттенок'], 1, 'R, G, B.'),
      T('Глубина влияет на оттенки.', 1, '2^n.'),
      I('Точка экрана — ...', 'пиксель', 'Пиксель.'),
      C('Выше качество:', ['320×240','640×480','1920×1080','100×100'], 2, 'Больше пикселей.'),
      T('Каждый пиксель имеет цвет.', 1, 'Да.') ],
      medium: [
      M('Сопоставьте:', [['Пиксель','Точка'],['Разрешение','Число пикселей'],['RGB','Модель цвета'],['Глубина','Бит на пиксель']], 'Понятия.'),
      C('Число цветов задаёт:', ['Разрешение','Глубина цвета','Размер экрана','Яркость'], 1, 'Глубина.'),
      I('Пикселей в 100×100:', '10000', '100².'),
      T('Больше глубина — больше оттенков.', 1, 'Да.'),
      K('Влияет на качество?', ['Да','Нет'], [['Разрешение',0],['Глубина',0],['Имя файла',1],['Формат',0]], 'Разрешение и глубина.'),
      C('Цветов при 8 битах:', ['8','16','256','65536'], 2, '2⁸.'),
      I('Модель для печати — ...', 'CMYK', 'CMYK.'),
      T('RGB — сложение света.', 1, 'Аддитивная.') ],
      hard: [
      C('Почему 4K лучше Full HD?', ['Дороже','Больше пикселей','Новее','Ярче'], 1, 'Разрешение.'),
      I('Бит для 65536 цветов:', '16', '2¹⁶.'),
      C('Смешение R+G+B даёт:', ['Чёрный','Белый','Серый','Красный'], 1, 'Белый.'),
      T('Больше разрешение — больше файл.', 1, 'Да.') ] },

    '7_4_2': { easy: [
      C('Теряет качество при увеличении:', ['Вектор','Растр','Оба','Ничто'], 1, 'Пиксели видны.'),
      T('Логотипы делают векторными.', 1, 'Масштаб.'),
      I('Графика из линий — ...', 'векторная', 'Векторная.'),
      C('Растровый формат:', ['.svg','.jpg','.ai','.cdr'], 1, '.jpg.'),
      T('Растр хранит цвет пикселей.', 1, 'Да.'),
      I('Вектор для веба — ...', 'SVG', 'SVG.'),
      C('Для фотографий лучше:', ['Вектор','Растр','Одинаково','Текст'], 1, 'Пиксели.'),
      T('Вектор — описание фигур.', 1, 'Математика.') ],
      medium: [
      M('Тип и применение:', [['Растр','Фотографии'],['Вектор','Логотипы'],['Растр','Ретушь'],['Вектор','Чертежи']], 'Применение.'),
      C('Для логотипа лучше:', ['Растр','Вектор','Текст','Звук'], 1, 'Масштаб.'),
      I('«Лесенка» при увеличении — ...', 'пикселизация', 'Пикселизация.'),
      T('Растр обычно больше вектора.', 1, 'Много пикселей.'),
      K('Что выбрать?', ['Растр','Вектор'], [['Фото пейзажа',0],['Схема метро',1],['Портрет',0],['Иконка',1]], 'По задаче.'),
      C('Векторный файл хранит:', ['Пиксели','Описание фигур','Звук','Текст'], 1, 'Примитивы.'),
      I('Кривая вектора — кривая ...', 'Безье', 'Безье.'),
      T('Вектор переводится в растр.', 1, 'Растеризация.') ],
      hard: [
      C('Почему вектор масштабируется?', ['Маленький','Пересчёт по формулам','Новый','Цветной'], 1, 'Математика.'),
      I('Вектор → растр — ...', 'растеризация', 'Растеризация.'),
      C('Прозрачность поддерживает:', ['.jpg','.png','.bmp','.txt'], 1, 'PNG.'),
      T('Растр и вектор комбинируются.', 1, 'Да.') ] },

    '7_4_3': { easy: [
      C('Что можно с фото?', ['Только смотреть','Обрезать, корректировать','Только печатать','Только удалять'], 1, 'Обработка.'),
      T('Слои меняются независимо.', 1, 'Да.'),
      I('Бесплатный векторный редактор — ...', 'Inkscape', 'Inkscape.'),
      C('Слой — это:', ['Цвет','Прозрачная часть изображения','Размер','Формат'], 1, 'Плёнка.'),
      T('Фильтры — эффекты.', 1, 'Да.'),
      I('Заполнение цветом — ...', 'заливка', 'Заливка.'),
      C('Что НЕ инструмент?', ['Кисть','Ластик','Принтер','Карандаш'], 2, 'Принтер — устройство.'),
      T('Обрезка убирает лишнее.', 1, 'Да.') ],
      medium: [
      M('Редактор и тип:', [['Photoshop','Растровый'],['CorelDRAW','Векторный'],['GIMP','Растровый'],['Inkscape','Векторный']], 'Типы.'),
      C('Маска слоя:', ['Цвет','Скрытие части слоя','Размер','Формат'], 1, 'Скрывает.'),
      I('Формат Photoshop — ...', 'PSD', 'PSD.'),
      T('Слои отключаются.', 1, 'Невидимость.'),
      K('Редакторы:', ['Простые','Профессиональные'], [['Paint',0],['Photoshop',1],['Paint 3D',0],['GIMP',1]], 'Возможности.'),
      C('Фильтр — это:', ['Цвет','Эффект обработки','Размер','Формат'], 1, 'Эффекты.'),
      I('Удаление дефектов кожи — ...', 'ретушь', 'Ретушь.'),
      T('Масштабирование есть в редакторе.', 1, 'Да.') ],
      hard: [
      C('Чем слои удобнее?', ['Быстрее','Независимое изменение частей','Меньше','Проще'], 1, 'Независимость.'),
      I('Плавная кривая — кривая ...', 'Безье', 'Безье.'),
      C('Что НЕ обработка фото?', ['Обрезка','Коррекция','Печать','Ретушь'], 2, 'Печать — вывод.'),
      T('Фильтр размывает изображение.', 1, 'Размытие.') ] },

    '7_5_1': { easy: [
      C('Что НЕ мультимедиа?', ['Текст','Звук','Запах','Видео'], 2, 'Запах не оцифрован.'),
      T('MP3 — звук.', 1, 'Да.'),
      I('Частота измерений звука — ...', 'дискретизация', 'Дискретизация.'),
      C('Формат видео:', ['.mp3','.wav','.mp4','.txt'], 2, '.mp4.'),
      T('Видео содержит звук.', 1, 'Обычно.'),
      I('Звук без сжатия — ...', 'WAV', 'WAV.'),
      C('Преимущество мультимедиа:', ['Размер','Наглядность и интерактивность','Скорость','Простота'], 1, 'Несколько чувств.'),
      T('Мультимедиа сочетает формы.', 1, 'Да.') ],
      medium: [
      M('Формат и тип:', [['MP3','Звук'],['WAV','Звук'],['MP4','Видео'],['AVI','Видео']], 'Типы.'),
      C('Качество звука задаёт:', ['Шрифт','Частота дискретизации','Цвет','Экран'], 1, 'Частота.'),
      I('Кадров в секунду — частота ...', 'кадров', 'FPS.'),
      T('MP3 сжимает с потерями.', 1, 'Да.'),
      K('Форматы:', ['Звук','Видео'], [['MP3',0],['MP4',1],['WAV',0],['AVI',1]], 'Типы.'),
      C('Почему видео большое?', ['Красивое','Кадры и звук','Длинное','Сложное'], 1, 'Кадры + звук.'),
      I('Единица частоты — ...', 'Гц', 'Герц.'),
      T('Выше частота — лучше звук.', 1, 'Да.') ],
      hard: [
      C('Почему мультимедиа эффективнее текста?', ['Дороже','Несколько каналов восприятия','Новее','Быстрее'], 1, 'Чувства.'),
      I('Сжатие с потерями — ...', 'lossy', 'Lossy.'),
      C('Качественнее звук:', ['MP3','WAV','Равны','TXT'], 1, 'WAV без сжатия.'),
      T('Больше FPS — плавнее видео.', 1, 'Да.') ] },

    '7_5_2': { easy: [
      C('Что анимируется?', ['Только текст','Любой объект','Только фото','Ничего'], 1, 'Все объекты.'),
      T('Показ на проекторе возможен.', 1, 'Да.'),
      I('Переход между слайдами — ...', 'смена', 'Смена.'),
      C('Что НЕ элемент слайда?', ['Текст','Диаграмма','Процессор','Видео'], 2, 'Процессор — железо.'),
      T('Шаблон задаёт оформление.', 1, 'Да.'),
      I('Аналог PowerPoint — ...', 'Impress', 'Impress.'),
      C('Переход vs анимация:', ['Ничем','Между слайдами vs внутри','Скорость','Цвет'], 1, 'Уровни.'),
      T('Презентация — мультимедиа.', 1, 'Да.') ],
      medium: [
      M('Инструмент и разработчик:', [['PowerPoint','Microsoft'],['Impress','LibreOffice'],['Google Slides','Google'],['Keynote','Apple']], 'Разработчики.'),
      C('Для данных на слайде лучше:', ['Абзац','Диаграмма','Список','Заголовок'], 1, 'Диаграмма.'),
      I('Эффект появления — ...', 'анимация', 'Анимация.'),
      T('Слайды переставляются.', 1, 'Да.'),
      K('Настройка:', ['Содержание','Оформление'], [['Текст',0],['Фон',1],['Диаграмма',0],['Шрифт',1]], 'Тип.'),
      C('Правило хорошей презентации:', ['Много текста','Краткость и наглядность','Много анимации','Много цветов'], 1, 'Краткость.'),
      I('Повтор показа — ... режим.', 'циклический', 'Циклический.'),
      T('Презентация сохраняется в PDF.', 1, 'Да.') ],
      hard: [
      C('Почему не перегружать слайд текстом?', ['Долго грузится','Трудно воспринимать','Дорого','Некрасиво'], 1, 'Восприятие.'),
      I('Ссылка на слайде ведёт к другому ...', 'слайду', 'Слайду/сайту.'),
      C('Что важнее в презентации?', ['Анимация','Содержание и ясность','Цвета','Звуки'], 1, 'Содержание.'),
      T('Единый стиль улучшает восприятие.', 1, 'Да.') ] }
  };

  // доливаем до 12/12/6
  APP_DATA[7].sections.forEach(sec => sec.topics.forEach(t => {
    const add = X[t.id]; if (!add) return;
    let ei = t.tasks.easy.length, mi = t.tasks.medium.length, hi = t.tasks.hard.length;
    (add.easy || []).forEach(x => t.tasks.easy.push({ id: 'e' + (++ei), level: 'easy', ...x }));
    (add.medium || []).forEach(x => t.tasks.medium.push({ id: 'm' + (++mi), level: 'medium', ...x }));
    (add.hard || []).forEach(x => t.tasks.hard.push({ id: 'h' + (++hi), level: 'hard', ...x }));
  }));
})();