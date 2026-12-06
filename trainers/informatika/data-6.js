// 6 класс - расширенный банк заданий


APP_DATA[6] = {
sections: [
{

//блок 1
title: '§ 1. Объекты окружающего мира',
topics: [
{
id: '6_1_1',
title: 'Объекты и множества',
theory: 'Объект — это то, на что направлено наше внимание. Каждый объект обладает свойствами (признаками): цветом, формой, размером, материалом. Множество — это группа объектов, обладающих общим признаком. Элемент множества — отдельный объект, входящий в него.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Что из перечисленного является объектом?', options: ['Стол', 'Бег', 'Красивый', 'Быстро'], answer: 'Стол', solution: 'Стол — предмет, на который можно направить внимание.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'Множество — это группа объектов с общими свойствами.', answer: true, solution: 'Да, это определение множества.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'То, на что направлено наше внимание, называется ...', answer: 'объект', solution: 'Объект — предмет внимания.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Яблоко, груша, апельсин — множество фруктов.', answer: true, solution: 'Общее свойство — фрукты.' },
{ id: 'e5', level: 'easy', type: 'choice', question: 'Что является свойством объекта?', options: ['Стол', 'Красный', 'Бег', 'Быстро'], answer: 'Красный', solution: 'Красный — свойство (цвет).' },
{ id: 'e6', level: 'easy', type: 'truefalse', question: 'Кошка — это объект.', answer: true, solution: 'Да, кошка — объект.' },
{ id: 'e7', level: 'easy', type: 'input', question: 'Отдельный объект в множестве — это ...', answer: 'элемент', solution: 'Элемент множества.' },
{ id: 'e8', level: 'easy', type: 'choice', question: 'Что НЕ является объектом?', options: ['Дом', 'Дерево', 'Красота', 'Машина'], answer: 'Красота', solution: 'Красота — свойство, не объект.' },
{ id: 'e9', level: 'easy', type: 'truefalse', question: 'Книга — это объект.', answer: true, solution: 'Да, книга — объект.' },
{ id: 'e10', level: 'easy', type: 'input', question: 'Признак объекта — это его ...', answer: 'свойство', solution: 'Свойство — признак.' },
{ id: 'e11', level: 'easy', type: 'choice', question: 'Сколько свойств может иметь объект?', options: ['Только одно', 'Два', 'Много', 'Ни одного'], answer: 'Много', solution: 'Объект имеет много свойств.' },
{ id: 'e12', level: 'easy', type: 'truefalse', question: 'Множество может быть пустым.', answer: true, solution: 'Да, пустое множество.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите объекты:', categories: ['Живая природа', 'Неживая природа'], items: [{text:'Кошка',cat:'Живая природа'},{text:'Камень',cat:'Неживая природа'},{text:'Дерево',cat:'Живая природа'},{text:'Река',cat:'Неживая природа'}], solution: 'Живые: кошка, дерево. Неживые: камень, река.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Признак, по которому объекты объединяют в множество, — это ...', answer: 'свойство', solution: 'Общее свойство объединяет объекты.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Что общее для множества «школьные принадлежности»?', options: ['Ручка', 'Тетрадь', 'Использование в школе', 'Линейка'], answer: 'Использование в школе', solution: 'Общее свойство — использование в школе.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Свойства объекта зависят от точки зрения.', answer: true, solution: 'Мяч может быть «красным» и «резиновым».' },
{ id: 'm5', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Объекты', 'Свойства'], items: [{text:'Яблоко',cat:'Объекты'},{text:'Красный',cat:'Свойства'},{text:'Книга',cat:'Объекты'},{text:'Тяжёлый',cat:'Свойства'}], solution: 'Объекты — предметы, свойства — признаки.' },
{ id: 'm6', level: 'medium', type: 'input', question: 'Группа объектов с общим признаком — это ...', answer: 'множество', solution: 'Множество.' },
{ id: 'm7', level: 'medium', type: 'choice', question: 'Что является элементом множества «числа»?', options: ['Буква', 'Число 5', 'Слово', 'Предложение'], answer: 'Число 5', solution: 'Число 5 — элемент.' },
{ id: 'm8', level: 'medium', type: 'truefalse', question: 'Один объект может входить в разные множества.', answer: true, solution: 'Да, зависит от признака.' },
{ id: 'm9', level: 'medium', type: 'input', question: 'Множество всех учеников класса — это ...', answer: 'класс', solution: 'Класс — множество учеников.' },
{ id: 'm10', level: 'medium', type: 'choice', question: 'Что НЕ является множеством?', options: ['Фрукты', 'Один苹果', 'Животные', 'Числа'], answer: 'Один苹果', solution: 'Один объект — не множество.' },
{ id: 'm11', level: 'medium', type: 'truefalse', question: 'Множество может содержать бесконечно много элементов.', answer: true, solution: 'Да, например, множество чисел.' },
{ id: 'm12', level: 'medium', type: 'match', question: 'Сопоставьте:', pairs: [{left:'Объект',right:'Предмет'},{left:'Свойство',right:'Признак'},{left:'Множество',right:'Группа'},{left:'Элемент',right:'Часть множества'}], solution: 'По определениям.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Какое свойство описывает размер объекта?', options: ['Красный', 'Большой', 'Круглый', 'Деревянный'], answer: 'Большой', solution: 'Большой — характеристика размера.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте этапы изучения объекта:', items: ['Выделить объект', 'Определить свойства', 'Найти общие свойства', 'Объединить в множество'], correct: ['Выделить объект', 'Определить свойства', 'Найти общие свойства', 'Объединить в множество'], solution: 'Выделяем → изучаем → ищем общее → объединяем.' },
{ id: 'h3', level: 'hard', type: 'choice', question: 'Что отличает объект от свойства?', options: ['Ничем', 'Объект — предмет, свойство — признак', 'Объект больше', 'Свойство важнее'], answer: 'Объект — предмет, свойство — признак', solution: 'Объект — это то, свойство — это какое.' },
{ id: 'h4', level: 'hard', type: 'order', question: 'Расставьте по сложности:', items: ['Один объект', 'Два объекта', 'Множество объектов', 'Система объектов'], correct: ['Один объект', 'Два объекта', 'Множество объектов', 'Система объектов'], solution: 'От простого к сложному.' },
{ id: 'h5', level: 'hard', type: 'choice', question: 'Главное в определении множества:', options: ['Размер', 'Общий признак', 'Количество', 'Цвет'], answer: 'Общий признак', solution: 'Общий признак объединяет.' },
{ id: 'h6', level: 'hard', type: 'input', question: 'Наука о множествах — ...', answer: 'теория множеств', solution: 'Теория множеств.' }
]
}
},
{
id: '6_1_2',
title: 'Объекты изучения в информатике',
theory: 'Информатика изучает информацию и информационные процессы. Объекты изучения: информация, компьютер, алгоритмы, программы, модели. Информатика рассматривает объекты с точки зрения хранения, передачи и обработки информации.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Что изучает информатика?', options: ['Природу', 'Информацию', 'Животных', 'Растения'], answer: 'Информацию', solution: 'Информатика — наука об информации.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'Алгоритм — объект изучения информатики.', answer: true, solution: 'Да, алгоритмы изучает информатика.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Наука об информации — это ...', answer: 'информатика', solution: 'Информатика — наука об информации.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Компьютер — объект изучения информатики.', answer: true, solution: 'Да, компьютер — главный инструмент информатики.' },
{ id: 'e5', level: 'easy', type: 'choice', question: 'Что НЕ изучает информатика?', options: ['Программы', 'Модели', 'Растения', 'Алгоритмы'], answer: 'Растения', solution: 'Растения изучает биология.' },
{ id: 'e6', level: 'easy', type: 'truefalse', question: 'Программа — объект изучения информатики.', answer: true, solution: 'Да, программы создаются в информатике.' },
{ id: 'e7', level: 'easy', type: 'input', question: 'Точный план действий — это ...', answer: 'алгоритм', solution: 'Алгоритм — последовательность действий.' },
{ id: 'e8', level: 'easy', type: 'choice', question: 'Что является объектом информатики?', options: ['Химия', 'Физика', 'Информация', 'Биология'], answer: 'Информация', solution: 'Информация — главный объект.' },
{ id: 'e9', level: 'easy', type: 'truefalse', question: 'Модель — объект изучения информатики.', answer: true, solution: 'Да, модели изучаются.' },
{ id: 'e10', level: 'easy', type: 'input', question: 'Упрощённое подобие объекта — это ...', answer: 'модель', solution: 'Модель.' },
{ id: 'e11', level: 'easy', type: 'choice', question: 'Главный инструмент информатики:', options: ['Калькулятор', 'Компьютер', 'Линейка', 'Весы'], answer: 'Компьютер', solution: 'Компьютер — главный инструмент.' },
{ id: 'e12', level: 'easy', type: 'truefalse', question: 'Информатика изучает только компьютеры.', answer: false, solution: 'Информатика изучает информацию и процессы.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Что изучает информатика?', categories: ['Изучает', 'Не изучает'], items: [{text:'Информация',cat:'Изучает'},{text:'Химические реакции',cat:'Не изучает'},{text:'Алгоритмы',cat:'Изучает'},{text:'Законы физики',cat:'Не изучает'}], solution: 'Информатика изучает информацию и алгоритмы.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Точный план действий — это ...', answer: 'алгоритм', solution: 'Алгоритм — последовательность действий.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Что НЕ изучает информатика?', options: ['Программы', 'Модели', 'Растения', 'Алгоритмы'], answer: 'Растения', solution: 'Растения изучает биология.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Программа — объект изучения информатики.', answer: true, solution: 'Да, программы создаются в информатике.' },
{ id: 'm5', level: 'medium', type: 'categorize', question: 'Распределите объекты:', categories: ['Изучает информатика', 'Не изучает'], items: [{text:'Компьютер',cat:'Изучает информатика'},{text:'Атомы',cat:'Не изучает'},{text:'Программы',cat:'Изучает информатика'},{text:'Молекулы',cat:'Не изучает'}], solution: 'Информатика — информация и компьютеры.' },
{ id: 'm6', level: 'medium', type: 'input', question: 'Упрощённое подобие объекта — это ...', answer: 'модель', solution: 'Модель.' },
{ id: 'm7', level: 'medium', type: 'choice', question: 'Что является объектом информатики?', options: ['Химия', 'Физика', 'Информация', 'Биология'], answer: 'Информация', solution: 'Информация — главный объект.' },
{ id: 'm8', level: 'medium', type: 'truefalse', question: 'Модель — объект изучения информатики.', answer: true, solution: 'Да, модели изучаются.' },
{ id: 'm9', level: 'medium', type: 'input', question: 'Наука об информации — ...', answer: 'информатика', solution: 'Информатика.' },
{ id: 'm10', level: 'medium', type: 'choice', question: 'Главный инструмент информатики:', options: ['Калькулятор', 'Компьютер', 'Линейка', 'Весы'], answer: 'Компьютер', solution: 'Компьютер — главный инструмент.' },
{ id: 'm11', level: 'medium', type: 'truefalse', question: 'Информатика изучает только компьютеры.', answer: false, solution: 'Информатика изучает информацию и процессы.' },
{ id: 'm12', level: 'medium', type: 'match', question: 'Сопоставьте:', pairs: [{left:'Информатика',right:'Наука об информации'},{left:'Алгоритм',right:'План действий'},{left:'Модель',right:'Упрощённое подобие'},{left:'Программа',right:'Набор команд'}], solution: 'По определениям.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Главный объект изучения информатики:', options: ['Компьютер', 'Информация', 'Программы', 'Интернет'], answer: 'Информация', solution: 'Информация — основа информатики.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте объекты по значению:', items: ['Информация', 'Алгоритм', 'Программа', 'Компьютер'], correct: ['Информация', 'Алгоритм', 'Программа', 'Компьютер'], solution: 'Информация → алгоритм → программа → компьютер.' },
{ id: 'h3', level: 'hard', type: 'choice', question: 'Что отличает информатику от других наук?', options: ['Изучает природу', 'Изучает информацию', 'Изучает общество', 'Изучает человека'], answer: 'Изучает информацию', solution: 'Информатика — наука об информации.' },
{ id: 'h4', level: 'hard', type: 'order', question: 'Расставьте по сложности:', items: ['Данные', 'Информация', 'Знание', 'Мудрость'], correct: ['Данные', 'Информация', 'Знание', 'Мудрость'], solution: 'От простого к сложному.' },
{ id: 'h5', level: 'hard', type: 'choice', question: 'Что является основой информатики?', options: ['Компьютер', 'Информация', 'Программы', 'Интернет'], answer: 'Информация', solution: 'Информация — основа.' },
{ id: 'h6', level: 'hard', type: 'input', question: 'Наука об обработке информации — ...', answer: 'информатика', solution: 'Информатика.' }
]
}
},
{
id: '6_1_3',
title: 'Признаки объектов',
theory: 'Признаки объекта — это его свойства, характеристики. Бывают существенные (определяющие объект) и несущественные. Имя объекта — как его называют. Действия, которые может выполнять объект, — его поведение.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Что такое признак объекта?', options: ['Его имя', 'Его свойство', 'Его действие', 'Его размер'], answer: 'Его свойство', solution: 'Признак — это свойство.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'Имя — признак объекта.', answer: true, solution: 'Имя — один из признаков.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'То, что может делать объект, — это его ...', answer: 'поведение', solution: 'Поведение — действия объекта.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Цвет — признак объекта.', answer: true, solution: 'Цвет — свойство объекта.' },
{ id: 'e5', level: 'easy', type: 'choice', question: 'Что является признаком книги?', options: ['Стол', 'Наличие текста', 'Дерево', 'Камень'], answer: 'Наличие текста', solution: 'Текст — существенный признак книги.' },
{ id: 'e6', level: 'easy', type: 'truefalse', question: 'Размер — признак объекта.', answer: true, solution: 'Да, размер — признак.' },
{ id: 'e7', level: 'easy', type: 'input', question: 'Признак, без которого объект не может существовать, — ...', answer: 'существенный', solution: 'Существенный признак.' },
{ id: 'e8', level: 'easy', type: 'choice', question: 'Что НЕ является признаком?', options: ['Цвет', 'Размер', 'Стол', 'Форма'], answer: 'Стол', solution: 'Стол — объект, не признак.' },
{ id: 'e9', level: 'easy', type: 'truefalse', question: 'Форма — признак объекта.', answer: true, solution: 'Да, форма — признак.' },
{ id: 'e10', level: 'easy', type: 'input', question: 'Как называют объект — это его ...', answer: 'имя', solution: 'Имя объекта.' },
{ id: 'e11', level: 'easy', type: 'choice', question: 'Сколько признаков может иметь объект?', options: ['Только один', 'Два', 'Много', 'Ни одного'], answer: 'Много', solution: 'Объект имеет много признаков.' },
{ id: 'e12', level: 'easy', type: 'truefalse', question: 'Материал — признак объекта.', answer: true, solution: 'Да, материал — признак.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите признаки:', categories: ['Существенные', 'Несущественные'], items: [{text:'Для книги: наличие текста',cat:'Существенные'},{text:'Для книги: цвет обложки',cat:'Несущественные'},{text:'Для стула: наличие сиденья',cat:'Существенные'},{text:'Для стула: материал',cat:'Несущественные'}], solution: 'Существенные определяют объект, несущественные — детали.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Признак, без которого объект не может существовать, — ...', answer: 'существенный', solution: 'Существенный признак — обязательный.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Что является поведением объекта «ученик»?', options: ['Рост', 'Чтение книги', 'Цвет волос', 'Имя'], answer: 'Чтение книги', solution: 'Чтение — действие, поведение.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Один объект может иметь много признаков.', answer: true, solution: 'Объект обладает множеством признаков.' },
{ id: 'm5', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Существенные', 'Несущественные'], items: [{text:'Для треугольника: три угла',cat:'Существенные'},{text:'Для треугольника: красный цвет',cat:'Несущественные'},{text:'Для книги: страницы',cat:'Существенные'},{text:'Для книги: цена',cat:'Несущественные'}], solution: 'По существенности.' },
{ id: 'm6', level: 'medium', type: 'input', question: 'Признак, не определяющий объект, — ...', answer: 'несущественный', solution: 'Несущественный признак.' },
{ id: 'm7', level: 'medium', type: 'choice', question: 'Что является существенным признаком кошки?', options: ['Чёрный цвет', 'Наличие четырёх лап', 'Большой размер', 'Длинный хвост'], answer: 'Наличие четырёх лап', solution: 'Четыре лапы — существенный признак.' },
{ id: 'm8', level: 'medium', type: 'truefalse', question: 'Имя объекта может меняться.', answer: true, solution: 'Да, имя можно изменить.' },
{ id: 'm9', level: 'medium', type: 'input', question: 'Действия объекта — это его ...', answer: 'поведение', solution: 'Поведение.' },
{ id: 'm10', level: 'medium', type: 'choice', question: 'Что НЕ является признаком?', options: ['Цвет', 'Размер', 'Стол', 'Форма'], answer: 'Стол', solution: 'Стол — объект, не признак.' },
{ id: 'm11', level: 'medium', type: 'truefalse', question: 'Существенные признаки определяют объект.', answer: true, solution: 'Да, без них объект не существует.' },
{ id: 'm12', level: 'medium', type: 'match', question: 'Сопоставьте:', pairs: [{left:'Существенный',right:'Обязательный'},{left:'Несущественный',right:'Дополнительный'},{left:'Имя',right:'Название'},{left:'Поведение',right:'Действия'}], solution: 'По смыслу.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Какой признак для треугольника существенный?', options: ['Красный цвет', 'Наличие трёх углов', 'Большой размер', 'Бумажный'], answer: 'Наличие трёх углов', solution: 'Три угла — существенный признак треугольника.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте этапы описания объекта:', items: ['Дать имя', 'Определить признаки', 'Описать поведение', 'Сравнить с другими'], correct: ['Дать имя', 'Определить признаки', 'Описать поведение', 'Сравнить с другими'], solution: 'Имя → признаки → поведение → сравнение.' },
{ id: 'h3', level: 'hard', type: 'choice', question: 'Что отличает существенный признак от несущественного?', options: ['Ничем', 'Существенный определяет объект', 'Несущественный важнее', 'Существенный длиннее'], answer: 'Существенный определяет объект', solution: 'Без существенного объект не существует.' },
{ id: 'h4', level: 'hard', type: 'order', question: 'Расставьте по важности:', items: ['Несущественный признак', 'Существенный признак', 'Имя', 'Поведение'], correct: ['Существенный признак', 'Поведение', 'Имя', 'Несущественный признак'], solution: 'От важного к менее важному.' },
{ id: 'h5', level: 'hard', type: 'choice', question: 'Главное в признаках объекта:', options: ['Количество', 'Существенность', 'Длина', 'Цвет'], answer: 'Существенность', solution: 'Существенные признаки определяют объект.' },
{ id: 'h6', level: 'hard', type: 'input', question: 'Признак, определяющий объект, — ...', answer: 'существенный', solution: 'Существенный признак.' }
]
}
}
]
},

{
title: '§ 2. Компьютерные объекты',
topics: [
{
id: '6_2_1',
title: 'Файлы и папки',
theory: 'Файл — именованная информация на диске. Имеет имя и расширение (.txt, .jpg). Папка (каталог) — контейнер для файлов и других папок. Дерево папок — иерархия. Путь к файлу — последовательность папок от корня.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Что такое файл?', options: ['Папка', 'Именованная информация', 'Программа', 'Диск'], answer: 'Именованная информация', solution: 'Файл — информация с именем.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'Папка может содержать другие папки.', answer: true, solution: 'Папки вкладываются друг в друга.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Контейнер для файлов — это ...', answer: 'папка', solution: 'Папка хранит файлы.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Имя файла состоит только из названия.', answer: false, solution: 'Имя = название + расширение.' },
{ id: 'e5', level: 'easy', type: 'choice', question: 'Что такое расширение файла?', options: ['Название', 'Часть после точки', 'Размер', 'Путь'], answer: 'Часть после точки', solution: 'Расширение указывает тип.' },
{ id: 'e6', level: 'easy', type: 'truefalse', question: 'Два файла могут иметь одинаковое имя в одной папке.', answer: false, solution: 'Имена уникальны.' },
{ id: 'e7', level: 'easy', type: 'input', question: 'Последовательность папок к файлу — ...', answer: 'путь', solution: 'Путь к файлу.' },
{ id: 'e8', level: 'easy', type: 'choice', question: 'Какой файл текстовый?', options: ['.jpg', '.txt', '.mp3', '.exe'], answer: '.txt', solution: '.txt — текстовый.' },
{ id: 'e9', level: 'easy', type: 'truefalse', question: 'Папка — это файл.', answer: false, solution: 'Папка — контейнер для файлов.' },
{ id: 'e10', level: 'easy', type: 'input', question: 'Иерархия папок — это ...', answer: 'дерево', solution: 'Дерево папок.' },
{ id: 'e11', level: 'easy', type: 'choice', question: 'Что можно хранить в папке?', options: ['Только файлы', 'Только папки', 'Файлы и папки', 'Ничего'], answer: 'Файлы и папки', solution: 'Папка хранит и файлы, и папки.' },
{ id: 'e12', level: 'easy', type: 'truefalse', question: 'Расширение .jpg — графический файл.', answer: true, solution: '.jpg — изображение.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'input', question: 'Часть имени файла после точки — ...', answer: 'расширение', solution: 'Расширение указывает тип файла.' },
{ id: 'm2', level: 'medium', type: 'choice', question: 'Расширение текстового файла:', options: ['.exe', '.txt', '.mp3', '.jpg'], answer: '.txt', solution: '.txt — текстовый файл.' },
{ id: 'm3', level: 'medium', type: 'truefalse', question: '.jpg — графический файл.', answer: true, solution: '.jpg — изображение.' },
{ id: 'm4', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Файлы', 'Папки'], items: [{text:'Документ.txt',cat:'Файлы'},{text:'Мои рисунки',cat:'Папки'},{text:'Фото.jpg',cat:'Файлы'},{text:'Музыка',cat:'Папки'}], solution: 'С расширением — файлы, без — папки.' },
{ id: 'm5', level: 'medium', type: 'categorize', question: 'Распределите по типу:', categories: ['Текстовые', 'Графические', 'Звуковые'], items: [{text:'.txt',cat:'Текстовые'},{text:'.jpg',cat:'Графические'},{text:'.mp3',cat:'Звуковые'},{text:'.docx',cat:'Текстовые'}], solution: 'По расширению.' },
{ id: 'm6', level: 'medium', type: 'input', question: 'Полное имя файла = путь + ...', answer: 'имя', solution: 'Полное имя = путь + имя.' },
{ id: 'm7', level: 'medium', type: 'choice', question: 'Что означает полное имя файла?', options: ['Только имя', 'Путь + имя', 'Только расширение', 'Размер'], answer: 'Путь + имя', solution: 'Полное = путь + имя.' },
{ id: 'm8', level: 'medium', type: 'truefalse', question: 'Два файла с одинаковым именем в одной папке невозможны.', answer: true, solution: 'Имена уникальны.' },
{ id: 'm9', level: 'medium', type: 'input', question: 'Корневая папка диска — это ...', answer: 'корень', solution: 'Корень диска.' },
{ id: 'm10', level: 'medium', type: 'choice', question: 'Какой путь абсолютный?', options: ['Документы\\text.txt', 'C:\\Документы\\text.txt', 'text.txt', '..\\text.txt'], answer: 'C:\\Документы\\text.txt', solution: 'Абсолютный начинается с диска.' },
{ id: 'm11', level: 'medium', type: 'truefalse', question: 'Папку можно переименовать.', answer: true, solution: 'Да, можно.' },
{ id: 'm12', level: 'medium', type: 'match', question: 'Сопоставьте:', pairs: [{left:'Файл',right:'Информация с именем'},{left:'Папка',right:'Контейнер'},{left:'Расширение',right:'Тип файла'},{left:'Путь',right:'Адрес файла'}], solution: 'По определениям.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Какой путь абсолютный?', options: ['Документы\\text.txt', 'C:\\Документы\\text.txt', 'text.txt', '..\\text.txt'], answer: 'C:\\Документы\\text.txt', solution: 'Абсолютный путь начинается с диска.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте уровни иерархии:', items: ['Диск C:', 'Папка Документы', 'Папка Работа', 'Файл text.txt'], correct: ['Диск C:', 'Папка Документы', 'Папка Работа', 'Файл text.txt'], solution: 'Диск → папка → подпапка → файл.' },
{ id: 'h3', level: 'hard', type: 'choice', question: 'Что произойдёт при переименовании файла?', options: ['Содержимое изменится', 'Изменится только имя', 'Файл удалится', 'Ничего'], answer: 'Изменится только имя', solution: 'Содержимое не меняется.' },
{ id: 'h4', level: 'hard', type: 'order', question: 'Расставьте этапы создания файла:', items: ['Создать файл', 'Ввести имя', 'Выбрать папку', 'Сохранить'], correct: ['Создать файл', 'Ввести имя', 'Выбрать папку', 'Сохранить'], solution: 'Создаём → имя → папка → сохранение.' },
{ id: 'h5', level: 'hard', type: 'choice', question: 'Главное преимущество иерархии папок:', options: ['Красота', 'Упорядоченность', 'Размер', 'Цвет'], answer: 'Упорядоченность', solution: 'Иерархия упорядочивает файлы.' },
{ id: 'h6', level: 'hard', type: 'input', question: 'Совокупность папок и файлов — файловая ...', answer: 'система', solution: 'Файловая система.' }
]
}
},
{
id: '6_2_2',
title: 'Размер файла',
theory: 'Размер файла — количество информации в нём. Измеряется в байтах, КБ, МБ, ГБ, ТБ. 1 КБ = 1024 байт, 1 МБ = 1024 КБ. Размер зависит от содержания: текст меньше картинки, картинка меньше видео.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'В чём измеряется размер файла?', options: ['В метрах', 'В байтах', 'В секундах', 'В градусах'], answer: 'В байтах', solution: 'Размер — в байтах.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: '1 КБ = 1024 байт.', answer: true, solution: 'Да, 1 КБ = 1024 байт.' },
{ id: 'e3', level: 'easy', type: 'input', question: '1024 КБ — это 1 ...', answer: 'МБ', solution: '1 МБ = 1024 КБ.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Видеофайл больше текстового.', answer: true, solution: 'Видео содержит больше информации.' },
{ id: 'e5', level: 'easy', type: 'choice', question: 'Что больше?', options: ['1 байт', '1 КБ', '1 МБ', '1 ГБ'], answer: '1 ГБ', solution: 'ГБ > МБ > КБ > байт.' },
{ id: 'e6', level: 'easy', type: 'truefalse', question: '1 ТБ = 1024 ГБ.', answer: true, solution: 'Да, 1 ТБ = 1024 ГБ.' },
{ id: 'e7', level: 'easy', type: 'input', question: '1024 МБ — это 1 ...', answer: 'ГБ', solution: '1 ГБ = 1024 МБ.' },
{ id: 'e8', level: 'easy', type: 'choice', question: 'Сколько байт в 1 КБ?', options: ['100', '1000', '1024', '2048'], answer: '1024', solution: '1 КБ = 1024 байт.' },
{ id: 'e9', level: 'easy', type: 'truefalse', question: 'Текстовый файл меньше графического.', answer: true, solution: 'Текст занимает меньше места.' },
{ id: 'e10', level: 'easy', type: 'input', question: 'Минимальная единица измерения — ...', answer: 'байт', solution: 'Байт.' },
{ id: 'e11', level: 'easy', type: 'choice', question: 'Что измеряет размер файла?', options: ['Длину', 'Количество информации', 'Время', 'Скорость'], answer: 'Количество информации', solution: 'Размер — количество информации.' },
{ id: 'e12', level: 'easy', type: 'truefalse', question: '1 байт = 8 бит.', answer: true, solution: 'Да, 1 байт = 8 бит.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'input', question: '1024 МБ — это 1 ...', answer: 'ГБ', solution: '1 ГБ = 1024 МБ.' },
{ id: 'm2', level: 'medium', type: 'choice', question: 'Что больше?', options: ['1 КБ', '1 МБ', '1 ГБ', '1 байт'], answer: '1 ГБ', solution: 'ГБ > МБ > КБ > байт.' },
{ id: 'm3', level: 'medium', type: 'truefalse', question: '1 ТБ = 1024 ГБ.', answer: true, solution: 'Да, 1 ТБ = 1024 ГБ.' },
{ id: 'm4', level: 'medium', type: 'categorize', question: 'Расположите по возрастанию:', categories: ['Меньше', 'Больше'], items: [{text:'1 байт',cat:'Меньше'},{text:'1 КБ',cat:'Меньше'},{text:'1 МБ',cat:'Больше'},{text:'1 ГБ',cat:'Больше'}], solution: 'байт < КБ < МБ < ГБ.' },
{ id: 'm5', level: 'medium', type: 'categorize', question: 'Распределите по размеру:', categories: ['Маленькие', 'Большие'], items: [{text:'Текстовый файл',cat:'Маленькие'},{text:'Видеофайл',cat:'Большие'},{text:'Документ',cat:'Маленькие'},{text:'Фильм',cat:'Большие'}], solution: 'По объёму.' },
{ id: 'm6', level: 'medium', type: 'input', question: 'Сколько байт в 2 КБ?', answer: '2048', solution: '2 × 1024 = 2048.' },
{ id: 'm7', level: 'medium', type: 'choice', question: 'Сколько КБ в 1 МБ?', options: ['100', '1000', '1024', '2048'], answer: '1024', solution: '1 МБ = 1024 КБ.' },
{ id: 'm8', level: 'medium', type: 'truefalse', question: 'Размер файла зависит от содержания.', answer: true, solution: 'Да, от содержания.' },
{ id: 'm9', level: 'medium', type: 'input', question: 'Сколько МБ в 1 ГБ?', answer: '1024', solution: '1 ГБ = 1024 МБ.' },
{ id: 'm10', level: 'medium', type: 'choice', question: 'Что НЕ единица измерения?', options: ['Байт', 'КБ', 'МБ', 'Метр'], answer: 'Метр', solution: 'Метр — длина, не информация.' },
{ id: 'm11', level: 'medium', type: 'truefalse', question: '1 ГБ больше 1 МБ.', answer: true, solution: 'Да, ГБ > МБ.' },
{ id: 'm12', level: 'medium', type: 'match', question: 'Сопоставьте:', pairs: [{left:'1 КБ',right:'1024 байт'},{left:'1 МБ',right:'1024 КБ'},{left:'1 ГБ',right:'1024 МБ'},{left:'1 ТБ',right:'1024 ГБ'}], solution: 'По соотношениям.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Сколько байт в 2 КБ?', options: ['1024', '2048', '512', '4096'], answer: '2048', solution: '2 × 1024 = 2048 байт.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте по возрастанию:', items: ['1 байт', '1 КБ', '1 МБ', '1 ГБ'], correct: ['1 байт', '1 КБ', '1 МБ', '1 ГБ'], solution: 'Байт < КБ < МБ < ГБ.' },
{ id: 'h3', level: 'hard', type: 'choice', question: 'Сколько бит в 1 МБ?', options: ['1024', '8192', '8388608', '1048576'], answer: '8388608', solution: '1 МБ = 1024×1024 байт × 8 = 8388608 бит.' },
{ id: 'h4', level: 'hard', type: 'order', question: 'Расставьте по размеру файлов:', items: ['Текст', 'Фото', 'Музыка', 'Видео'], correct: ['Текст', 'Фото', 'Музыка', 'Видео'], solution: 'От маленького к большому.' },
{ id: 'h5', level: 'hard', type: 'choice', question: 'Почему видео занимает больше места, чем текст?', options: ['Красивее', 'Содержит кадры и звук', 'Длиннее', 'Сложнее'], answer: 'Содержит кадры и звук', solution: 'Видео = кадры + звук.' },
{ id: 'h6', level: 'hard', type: 'input', question: 'Сколько ГБ в 1 ТБ?', answer: '1024', solution: '1 ТБ = 1024 ГБ.' }
]
}
},
{
id: '6_2_3',
title: 'Объекты операционной системы',
theory: 'Операционная система (ОС) управляет компьютером. Объекты ОС: окна, значки, меню, панели задач, файлы, папки. Рабочий стол — главный экран. Окно — область программы. Значок — изображение объекта.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Что управляет компьютером?', options: ['Процессор', 'ОС', 'Монитор', 'Клавиатура'], answer: 'ОС', solution: 'ОС — главная программа.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'Рабочий стол — объект ОС.', answer: true, solution: 'Рабочий стол — главный экран.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Маленькое изображение объекта — ...', answer: 'значок', solution: 'Значок (иконка) — изображение.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Окно — объект ОС.', answer: true, solution: 'Окно — область программы.' },
{ id: 'e5', level: 'easy', type: 'choice', question: 'Что НЕ является объектом ОС?', options: ['Окно', 'Процессор', 'Значок', 'Меню'], answer: 'Процессор', solution: 'Процессор — аппаратное устройство.' },
{ id: 'e6', level: 'easy', type: 'truefalse', question: 'Панель задач — объект ОС.', answer: true, solution: 'Панель задач — элемент интерфейса.' },
{ id: 'e7', level: 'easy', type: 'input', question: 'Главный экран ОС — ...', answer: 'рабочий стол', solution: 'Рабочий стол.' },
{ id: 'e8', level: 'easy', type: 'choice', question: 'Что такое меню?', options: ['Файл', 'Список команд', 'Папка', 'Программа'], answer: 'Список команд', solution: 'Меню — список команд.' },
{ id: 'e9', level: 'easy', type: 'truefalse', question: 'Файл — объект ОС.', answer: true, solution: 'Да, файл — объект.' },
{ id: 'e10', level: 'easy', type: 'input', question: 'Список команд — это ...', answer: 'меню', solution: 'Меню.' },
{ id: 'e11', level: 'easy', type: 'choice', question: 'Что находится на рабочем столе?', options: ['Процессор', 'Значки', 'Память', 'Провода'], answer: 'Значки', solution: 'Значки программ и файлов.' },
{ id: 'e12', level: 'easy', type: 'truefalse', question: 'ОС — это программа.', answer: true, solution: 'Да, ОС — главная программа.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите объекты ОС:', categories: ['Элементы интерфейса', 'Хранилища'], items: [{text:'Окно',cat:'Элементы интерфейса'},{text:'Файл',cat:'Хранилища'},{text:'Меню',cat:'Элементы интерфейса'},{text:'Папка',cat:'Хранилища'}], solution: 'Окно и меню — интерфейс, файл и папка — хранилища.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Главный экран ОС — ...', answer: 'рабочий стол', solution: 'Рабочий стол — основной экран.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Что НЕ является объектом ОС?', options: ['Окно', 'Процессор', 'Значок', 'Меню'], answer: 'Процессор', solution: 'Процессор — аппаратное устройство.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Панель задач — объект ОС.', answer: true, solution: 'Панель задач — элемент интерфейса.' },
{ id: 'm5', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Интерфейс', 'Данные'], items: [{text:'Окно',cat:'Интерфейс'},{text:'Файл',cat:'Данные'},{text:'Меню',cat:'Интерфейс'},{text:'Документ',cat:'Данные'}], solution: 'Окно и меню — интерфейс, файл и документ — данные.' },
{ id: 'm6', level: 'medium', type: 'input', question: 'Маленькое изображение — ...', answer: 'значок', solution: 'Значок (иконка).' },
{ id: 'm7', level: 'medium', type: 'choice', question: 'Что находится на панели задач?', options: ['Процессор', 'Часы', 'Память', 'Провода'], answer: 'Часы', solution: 'Часы — на панели задач.' },
{ id: 'm8', level: 'medium', type: 'truefalse', question: 'Окно можно свернуть.', answer: true, solution: 'Да, свернуть, развернуть, закрыть.' },
{ id: 'm9', level: 'medium', type: 'input', question: 'Список команд — ...', answer: 'меню', solution: 'Меню.' },
{ id: 'm10', level: 'medium', type: 'choice', question: 'Что можно делать с окном?', options: ['Только смотреть', 'Свернуть, развернуть, закрыть', 'Только удалить', 'Ничего'], answer: 'Свернуть, развернуть, закрыть', solution: 'Основные операции с окном.' },
{ id: 'm11', level: 'medium', type: 'truefalse', question: 'Значок можно перемещать.', answer: true, solution: 'Да, перетаскиванием.' },
{ id: 'm12', level: 'medium', type: 'match', question: 'Сопоставьте:', pairs: [{left:'Окно',right:'Область программы'},{left:'Значок',right:'Изображение'},{left:'Меню',right:'Список команд'},{left:'Панель задач',right:'Внизу экрана'}], solution: 'По определениям.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Главная функция ОС:', options: ['Рисовать', 'Управлять компьютером', 'Считать', 'Печатать'], answer: 'Управлять компьютером', solution: 'ОС управляет всеми процессами.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте объекты ОС по уровню:', items: ['ОС', 'Рабочий стол', 'Окно программы', 'Файл'], correct: ['ОС', 'Рабочий стол', 'Окно программы', 'Файл'], solution: 'ОС → рабочий стол → окно → файл.' },
{ id: 'h3', level: 'hard', type: 'choice', question: 'Что отличает ОС от прикладной программы?', options: ['Ничем', 'ОС управляет компьютером', 'ОС больше', 'ОС быстрее'], answer: 'ОС управляет компьютером', solution: 'ОС — системная программа.' },
{ id: 'h4', level: 'hard', type: 'order', question: 'Расставьте по важности:', items: ['Файл', 'Окно', 'Рабочий стол', 'ОС'], correct: ['ОС', 'Рабочий стол', 'Окно', 'Файл'], solution: 'От главного к второстепенному.' },
{ id: 'h5', level: 'hard', type: 'choice', question: 'Без чего компьютер не работает?', options: ['Монитора', 'ОС', 'Мыши', 'Клавиатуры'], answer: 'ОС', solution: 'Без ОС компьютер не работает.' },
{ id: 'h6', level: 'hard', type: 'input', question: 'Операционная система — ...', answer: 'ОС', solution: 'ОС — операционная система.' }
]
}
}
]
},

//блок 2

 {
title: '§ 3. Отношения объектов и их множеств',
topics: [
{
id: '6_3_1',
title: 'Разнообразие отношений',
theory: 'Отношение — связь между объектами. Бывают: «равно», «больше», «меньше», «является разновидностью», «входит в состав», «причина-следствие». Отношения могут быть симметричными (А=В → В=А) и несимметричными.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Что такое отношение?', options: ['Действие', 'Связь между объектами', 'Свойство', 'Имя'], answer: 'Связь между объектами', solution: 'Отношение — связь.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: '«Равно» — это отношение.', answer: true, solution: 'Да, отношение равенства.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Отношение «больше» записывается знаком ...', answer: '>', solution: 'Знак > означает «больше».' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: '«Является разновидностью» — отношение.', answer: true, solution: 'Да, это отношение.' },
{ id: 'e5', level: 'easy', type: 'choice', question: 'Какое отношение симметричное?', options: ['Больше', 'Меньше', 'Равно', 'Является отцом'], answer: 'Равно', solution: 'Равенство симметрично.' },
{ id: 'e6', level: 'easy', type: 'truefalse', question: '«Больше» — симметричное отношение.', answer: false, solution: 'Если А > В, то В < А.' },
{ id: 'e7', level: 'easy', type: 'input', question: 'Отношение «меньше» записывается знаком ...', answer: '<', solution: 'Знак < означает «меньше».' },
{ id: 'e8', level: 'easy', type: 'choice', question: 'Что НЕ является отношением?', options: ['Равно', 'Больше', 'Стол', 'Меньше'], answer: 'Стол', solution: 'Стол — объект, не отношение.' },
{ id: 'e9', level: 'easy', type: 'truefalse', question: '«Дружит с» — симметричное отношение.', answer: true, solution: 'Если А дружит с В, то В дружит с А.' },
{ id: 'e10', level: 'easy', type: 'input', question: 'Если А равно В, то В ... А.', answer: 'равно', solution: 'Равенство симметрично.' },
{ id: 'e11', level: 'easy', type: 'choice', question: 'Сколько типов отношений существует?', options: ['1', '2', 'Много', '0'], answer: 'Много', solution: 'Много типов отношений.' },
{ id: 'e12', level: 'easy', type: 'truefalse', question: '«Является причиной» — отношение.', answer: true, solution: 'Да, причинно-следственное.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите отношения:', categories: ['Симметричные', 'Несимметричные'], items: [{text:'Равно',cat:'Симметричные'},{text:'Больше',cat:'Несимметричные'},{text:'Является родителем',cat:'Несимметричные'},{text:'Дружит с',cat:'Симметричные'}], solution: 'Равно и дружит — симметричные, больше и родитель — нет.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Если А равно В, то В ... А.', answer: 'равно', solution: 'Равенство симметрично.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Какое отношение симметричное?', options: ['Больше', 'Меньше', 'Равно', 'Является отцом'], answer: 'Равно', solution: 'Равенство симметрично.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: '«Больше» — симметричное отношение.', answer: false, solution: 'Если А > В, то В < А.' },
{ id: 'm5', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Симметричные', 'Несимметричные'], items: [{text:'Равен',cat:'Симметричные'},{text:'Старше',cat:'Несимметричные'},{text:'Рядом с',cat:'Симметричные'},{text:'Причина',cat:'Несимметричные'}], solution: 'По симметрии.' },
{ id: 'm6', level: 'medium', type: 'input', question: 'Если А больше В, то В ... А.', answer: 'меньше', solution: 'Обратное отношение.' },
{ id: 'm7', level: 'medium', type: 'choice', question: 'Какое отношение несимметричное?', options: ['Равно', 'Дружит с', 'Является причиной', 'Находится рядом'], answer: 'Является причиной', solution: 'Причина ≠ следствие.' },
{ id: 'm8', level: 'medium', type: 'truefalse', question: '«Находится рядом» — симметричное.', answer: true, solution: 'Если А рядом с В, то В рядом с А.' },
{ id: 'm9', level: 'medium', type: 'input', question: 'Связь между объектами — это ...', answer: 'отношение', solution: 'Отношение.' },
{ id: 'm10', level: 'medium', type: 'choice', question: 'Что НЕ является отношением?', options: ['Равно', 'Больше', 'Стол', 'Меньше'], answer: 'Стол', solution: 'Стол — объект.' },
{ id: 'm11', level: 'medium', type: 'truefalse', question: 'Отношения могут быть симметричными и несимметричными.', answer: true, solution: 'Да, два типа.' },
{ id: 'm12', level: 'medium', type: 'match', question: 'Сопоставьте:', pairs: [{left:'Равно',right:'Симметричное'},{left:'Больше',right:'Несимметричное'},{left:'Дружит с',right:'Симметричное'},{left:'Причина',right:'Несимметричное'}], solution: 'По симметрии.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Какое отношение несимметричное?', options: ['Равно', 'Дружит с', 'Является причиной', 'Находится рядом'], answer: 'Является причиной', solution: 'Причина ≠ следствие.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте по силе:', items: ['Равенство', 'Подобие', 'Различие', 'Противоположность'], correct: ['Равенство', 'Подобие', 'Различие', 'Противоположность'], solution: 'От полного совпадения к полной противоположности.' },
{ id: 'h3', level: 'hard', type: 'choice', question: 'Что отличает симметричное отношение от несимметричного?', options: ['Ничем', 'Направлением', 'Длиной', 'Цветом'], answer: 'Направлением', solution: 'Симметричное не зависит от направления.' },
{ id: 'h4', level: 'hard', type: 'order', question: 'Расставьте отношения:', items: ['Равенство', 'Подобие', 'Причинность', 'Противоположность'], correct: ['Равенство', 'Подобие', 'Причинность', 'Противоположность'], solution: 'По типу.' },
{ id: 'h5', level: 'hard', type: 'choice', question: 'Главное в отношении:', options: ['Длина', 'Связь', 'Цвет', 'Размер'], answer: 'Связь', solution: 'Отношение — это связь.' },
{ id: 'h6', level: 'hard', type: 'input', question: 'Наука об отношениях — ...', answer: 'теория отношений', solution: 'Теория отношений.' }
]
}
},
{
id: '6_3_2',
title: 'Отношения между множествами',
theory: 'Множества могут совпадать, пересекаться, одно может входить в другое. Пересечение — общие элементы. Объединение — все элементы вместе. Разность — элементы одного без другого.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Общие элементы множеств — это ...', options: ['Объединение', 'Пересечение', 'Разность', 'Дополнение'], answer: 'Пересечение', solution: 'Пересечение — общие элементы.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'Объединение включает все элементы.', answer: true, solution: 'Объединение = всё вместе.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Все элементы вместе — это ...', answer: 'объединение', solution: 'Объединение множеств.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Два множества могут не пересекаться.', answer: true, solution: 'Да, непересекающиеся множества.' },
{ id: 'e5', level: 'easy', type: 'choice', question: 'Что такое разность?', options: ['Все элементы', 'Общие элементы', 'Элементы одного без другого', 'Пустое множество'], answer: 'Элементы одного без другого', solution: 'Разность А и В — элементы А без В.' },
{ id: 'e6', level: 'easy', type: 'truefalse', question: 'Пересечение может быть пустым.', answer: true, solution: 'Если нет общих элементов.' },
{ id: 'e7', level: 'easy', type: 'input', question: 'Общие элементы — это ...', answer: 'пересечение', solution: 'Пересечение.' },
{ id: 'e8', level: 'easy', type: 'choice', question: 'Сколько операций над множествами?', options: ['1', '2', '3', 'Много'], answer: 'Много', solution: 'Пересечение, объединение, разность и др.' },
{ id: 'e9', level: 'easy', type: 'truefalse', question: 'Объединение — это все элементы.', answer: true, solution: 'Да, все вместе.' },
{ id: 'e10', level: 'easy', type: 'input', question: 'Элементы А без элементов В — это ...', answer: 'разность', solution: 'Разность А и В.' },
{ id: 'e11', level: 'easy', type: 'choice', question: 'Что НЕ операция над множествами?', options: ['Пересечение', 'Объединение', 'Сложение', 'Разность'], answer: 'Сложение', solution: 'Сложение — не операция над множествами.' },
{ id: 'e12', level: 'easy', type: 'truefalse', question: 'Множества могут совпадать.', answer: true, solution: 'Да, равные множества.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Пересечение', 'Объединение', 'Разность'], items: [{text:'Общие элементы',cat:'Пересечение'},{text:'Все элементы',cat:'Объединение'},{text:'Элементы А без В',cat:'Разность'},{text:'Элементы В без А',cat:'Разность'}], solution: 'Общие — пересечение, все — объединение, без другого — разность.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Элементы А без элементов В — это ...', answer: 'разность', solution: 'Разность А и В.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Если А ⊂ В, то:', options: ['А = В', 'А входит в В', 'А не связано с В', 'А больше В'], answer: 'А входит в В', solution: '⊂ — знак вхождения.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Пересечение может быть пустым.', answer: true, solution: 'Если нет общих элементов.' },
{ id: 'm5', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Операции', 'Не операции'], items: [{text:'Пересечение',cat:'Операции'},{text:'Сложение',cat:'Не операции'},{text:'Объединение',cat:'Операции'},{text:'Умножение',cat:'Не операции'}], solution: 'Пересечение и объединение — операции.' },
{ id: 'm6', level: 'medium', type: 'input', question: 'Все элементы множеств — это ...', answer: 'объединение', solution: 'Объединение.' },
{ id: 'm7', level: 'medium', type: 'choice', question: 'Что такое пересечение?', options: ['Все элементы', 'Общие элементы', 'Разность', 'Пустое'], answer: 'Общие элементы', solution: 'Пересечение — общие.' },
{ id: 'm8', level: 'medium', type: 'truefalse', question: 'Объединение всегда больше пересечения.', answer: true, solution: 'Объединение включает все.' },
{ id: 'm9', level: 'medium', type: 'input', question: 'Знак вхождения множества — ...', answer: '⊂', solution: 'Знак ⊂.' },
{ id: 'm10', level: 'medium', type: 'choice', question: 'Что НЕ операция?', options: ['Пересечение', 'Объединение', 'Разность', 'Сложение'], answer: 'Сложение', solution: 'Сложение — не операция.' },
{ id: 'm11', level: 'medium', type: 'truefalse', question: 'Разность А и В ≠ разности В и А.', answer: true, solution: 'Разность несимметрична.' },
{ id: 'm12', level: 'medium', type: 'match', question: 'Сопоставьте:', pairs: [{left:'Пересечение',right:'Общие'},{left:'Объединение',right:'Все'},{left:'Разность',right:'Без другого'},{left:'⊂',right:'Входит'}], solution: 'По определениям.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Множество чётных чисел и множество чисел, делящихся на 3. Их пересечение:', options: ['Пустое', 'Числа, делящиеся на 6', 'Все числа', 'Нечётные'], answer: 'Числа, делящиеся на 6', solution: 'Пересечение — числа, делящиеся и на 2, и на 3.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте операции:', items: ['Даны множества А и В', 'Найти пересечение', 'Найти объединение', 'Найти разность'], correct: ['Даны множества А и В', 'Найти пересечение', 'Найти объединение', 'Найти разность'], solution: 'Сначала данные, потом операции.' },
{ id: 'h3', level: 'hard', type: 'choice', question: 'Что такое дополнение множества?', options: ['Все элементы', 'Элементы вне множества', 'Общие', 'Пустое'], answer: 'Элементы вне множества', solution: 'Дополнение — вне множества.' },
{ id: 'h4', level: 'hard', type: 'order', question: 'Расставьте по размеру результата:', items: ['Пересечение', 'Объединение', 'Разность'], correct: ['Пересечение', 'Разность', 'Объединение'], solution: 'Пересечение ≤ разность ≤ объединение.' },
{ id: 'h5', level: 'hard', type: 'choice', question: 'Главное в операциях над множествами:', options: ['Скорость', 'Правила', 'Цвет', 'Размер'], answer: 'Правила', solution: 'Правила операций.' },
{ id: 'h6', level: 'hard', type: 'input', question: 'Раздел математики о множествах — ...', answer: 'теория множеств', solution: 'Теория множеств.' }
]
}
},
{
id: '6_3_3',
title: 'Отношение «входит в состав»',
theory: 'Отношение «входит в состав» означает, что один объект является частью другого. Пример: колесо входит в состав автомобиля, страница — в состав книги. Система — целое, её части — подсистемы.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Что входит в состав компьютера?', options: ['Стол', 'Процессор', 'Дерево', 'Книга'], answer: 'Процессор', solution: 'Процессор — часть компьютера.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'Страница входит в состав книги.', answer: true, solution: 'Да, страница — часть книги.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Целое, состоящее из частей, — это ...', answer: 'система', solution: 'Система — целое из частей.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Дверь входит в состав дома.', answer: true, solution: 'Дверь — часть дома.' },
{ id: 'e5', level: 'easy', type: 'choice', question: 'Что НЕ входит в состав ПК?', options: ['Монитор', 'Солнце', 'Клавиатура', 'Мышь'], answer: 'Солнце', solution: 'Солнце — не часть ПК.' },
{ id: 'e6', level: 'easy', type: 'truefalse', question: 'Колесо — часть автомобиля.', answer: true, solution: 'Да, часть.' },
{ id: 'e7', level: 'easy', type: 'input', question: 'Часть системы — это ...', answer: 'подсистема', solution: 'Подсистема.' },
{ id: 'e8', level: 'easy', type: 'choice', question: 'Что является частью книги?', options: ['Стол', 'Страница', 'Дерево', 'Камень'], answer: 'Страница', solution: 'Страница — часть книги.' },
{ id: 'e9', level: 'easy', type: 'truefalse', question: 'Система может состоять из подсистем.', answer: true, solution: 'Да, система = подсистемы.' },
{ id: 'e10', level: 'easy', type: 'input', question: 'Отношение «часть — целое» — это ...', answer: 'входит в состав', solution: 'Входит в состав.' },
{ id: 'e11', level: 'easy', type: 'choice', question: 'Что является частью дома?', options: ['Автомобиль', 'Окно', 'Книга', 'Стол'], answer: 'Окно', solution: 'Окно — часть дома.' },
{ id: 'e12', level: 'easy', type: 'truefalse', question: 'Отношение «входит в состав» несимметрично.', answer: true, solution: 'Часть ≠ целое.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Части', 'Целое'], items: [{text:'Колесо',cat:'Части'},{text:'Автомобиль',cat:'Целое'},{text:'Страница',cat:'Части'},{text:'Книга',cat:'Целое'}], solution: 'Колесо и страница — части, автомобиль и книга — целое.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Часть системы — это ...', answer: 'подсистема', solution: 'Подсистема — часть системы.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Что НЕ входит в состав ПК?', options: ['Монитор', 'Солнце', 'Клавиатура', 'Мышь'], answer: 'Солнце', solution: 'Солнце — не часть ПК.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Система может состоять из подсистем.', answer: true, solution: 'Система = совокупность подсистем.' },
{ id: 'm5', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Части', 'Целое'], items: [{text:'Дверь',cat:'Части'},{text:'Дом',cat:'Целое'},{text:'Окно',cat:'Части'},{text:'Здание',cat:'Целое'}], solution: 'По уровню.' },
{ id: 'm6', level: 'medium', type: 'input', question: 'Целое из частей — это ...', answer: 'система', solution: 'Система.' },
{ id: 'm7', level: 'medium', type: 'choice', question: 'Что является подсистемой?', options: ['Автомобиль', 'Колесо', 'Дом', 'Книга'], answer: 'Колесо', solution: 'Колесо — подсистема автомобиля.' },
{ id: 'm8', level: 'medium', type: 'truefalse', question: 'Подсистема — часть системы.', answer: true, solution: 'Да, часть.' },
{ id: 'm9', level: 'medium', type: 'input', question: 'Отношение «часть — целое» — ...', answer: 'входит в состав', solution: 'Входит в состав.' },
{ id: 'm10', level: 'medium', type: 'choice', question: 'Что НЕ часть системы?', options: ['Подсистема', 'Элемент', 'Соседняя система', 'Компонент'], answer: 'Соседняя система', solution: 'Соседняя — не часть.' },
{ id: 'm11', level: 'medium', type: 'truefalse', question: 'Система больше суммы частей.', answer: true, solution: 'Система обладает новыми свойствами.' },
{ id: 'm12', level: 'medium', type: 'match', question: 'Сопоставьте:', pairs: [{left:'Колесо',right:'Часть'},{left:'Автомобиль',right:'Целое'},{left:'Страница',right:'Часть'},{left:'Книга',right:'Целое'}], solution: 'По уровню.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Отношение «входит в состав» является:', options: ['Симметричным', 'Несимметричным', 'Равенством', 'Подобием'], answer: 'Несимметричным', solution: 'Часть ≠ целое.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте уровни:', items: ['Атом', 'Молекула', 'Клетка', 'Организм'], correct: ['Атом', 'Молекула', 'Клетка', 'Организм'], solution: 'От меньшего к большему.' },
{ id: 'h3', level: 'hard', type: 'choice', question: 'Что отличает систему от простой группы?', options: ['Размер', 'Наличие связей', 'Цвет', 'Имя'], answer: 'Наличие связей', solution: 'Связи — основа системы.' },
{ id: 'h4', level: 'hard', type: 'order', question: 'Расставьте:', items: ['Элемент', 'Подсистема', 'Система', 'Надсистема'], correct: ['Элемент', 'Подсистема', 'Система', 'Надсистема'], solution: 'От малого к большому.' },
{ id: 'h5', level: 'hard', type: 'choice', question: 'Главное в системе:', options: ['Размер', 'Связи между частями', 'Цвет', 'Имя'], answer: 'Связи между частями', solution: 'Связи — основа.' },
{ id: 'h6', level: 'hard', type: 'input', question: 'Наука о системах — ...', answer: 'системотехника', solution: 'Системотехника.' }
]
}
}
]
},
{
title: '§ 4. Разновидности объектов и их классификация',
topics: [
{
id: '6_4_1',
title: 'Отношение «является разновидностью»',
theory: '«Является разновидностью» — отношение, когда один объект — частный случай другого. Пример: роза — разновидность цветка, собака — разновидность животного. Это отношение несимметрично и транзитивно.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Роза — разновидность ...', options: ['Дерева', 'Цветка', 'Куста', 'Травы'], answer: 'Цветка', solution: 'Роза — цветок.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'Собака — разновидность животного.', answer: true, solution: 'Да, собака — животное.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Частный случай общего — это ...', answer: 'разновидность', solution: 'Разновидность — частный случай.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Отношение «является разновидностью» симметрично.', answer: false, solution: 'Если А — разновидность В, то В не разновидность А.' },
{ id: 'e5', level: 'easy', type: 'choice', question: 'Что является разновидностью транспорта?', options: ['Дорога', 'Автомобиль', 'Город', 'Дом'], answer: 'Автомобиль', solution: 'Автомобиль — транспорт.' },
{ id: 'e6', level: 'easy', type: 'truefalse', question: 'Кошка — разновидность животного.', answer: true, solution: 'Да, кошка — животное.' },
{ id: 'e7', level: 'easy', type: 'input', question: 'Яблоко — разновидность ...', answer: 'фрукта', solution: 'Яблоко — фрукт.' },
{ id: 'e8', level: 'easy', type: 'choice', question: 'Что НЕ является разновидностью?', options: ['Роза', 'Цветок', 'Собака', 'Животное'], answer: 'Цветок', solution: 'Цветок — общее, не разновидность.' },
{ id: 'e9', level: 'easy', type: 'truefalse', question: 'Отношение транзитивно.', answer: true, solution: 'Если А — В, а В — С, то А — С.' },
{ id: 'e10', level: 'easy', type: 'input', question: 'Частный случай — это ...', answer: 'разновидность', solution: 'Разновидность.' },
{ id: 'e11', level: 'easy', type: 'choice', question: 'Что является разновидностью мебели?', options: ['Дом', 'Стул', 'Город', 'Дорога'], answer: 'Стул', solution: 'Стул — мебель.' },
{ id: 'e12', level: 'easy', type: 'truefalse', question: 'Отношение несимметрично.', answer: true, solution: 'Да, несимметрично.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Общее', 'Разновидность'], items: [{text:'Цветок',cat:'Общее'},{text:'Роза',cat:'Разновидность'},{text:'Животное',cat:'Общее'},{text:'Собака',cat:'Разновидность'}], solution: 'Цветок и животное — общие, роза и собака — разновидности.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Отношение «является разновидностью» — ...', answer: 'несимметричное', solution: 'Оно несимметрично.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Что является разновидностью транспорта?', options: ['Дорога', 'Автомобиль', 'Город', 'Дом'], answer: 'Автомобиль', solution: 'Автомобиль — транспорт.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Отношение транзитивно: если А — разновидность В, а В — С, то А — С.', answer: true, solution: 'Да, транзитивность.' },
{ id: 'm5', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Общее', 'Частное'], items: [{text:'Фрукт',cat:'Общее'},{text:'Яблоко',cat:'Частное'},{text:'Животное',cat:'Общее'},{text:'Кошка',cat:'Частное'}], solution: 'По уровню.' },
{ id: 'm6', level: 'medium', type: 'input', question: 'Частный случай общего — ...', answer: 'разновидность', solution: 'Разновидность.' },
{ id: 'm7', level: 'medium', type: 'choice', question: 'Что является разновидностью посуды?', options: ['Стол', 'Тарелка', 'Дом', 'Дорога'], answer: 'Тарелка', solution: 'Тарелка — посуда.' },
{ id: 'm8', level: 'medium', type: 'truefalse', question: 'Отношение «является разновидностью» транзитивно.', answer: true, solution: 'Да, транзитивно.' },
{ id: 'm9', level: 'medium', type: 'input', question: 'Роза — разновидность ...', answer: 'цветка', solution: 'Роза — цветок.' },
{ id: 'm10', level: 'medium', type: 'choice', question: 'Что НЕ разновидность?', options: ['Роза', 'Цветок', 'Собака', 'Яблоко'], answer: 'Цветок', solution: 'Цветок — общее.' },
{ id: 'm11', level: 'medium', type: 'truefalse', question: 'Один объект может быть разновидностью нескольких.', answer: true, solution: 'Зависит от основания.' },
{ id: 'm12', level: 'medium', type: 'match', question: 'Сопоставьте:', pairs: [{left:'Роза',right:'Цветок'},{left:'Собака',right:'Животное'},{left:'Яблоко',right:'Фрукт'},{left:'Стул',right:'Мебель'}], solution: 'По разновидностям.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Какая цепочка правильная?', options: ['Роза → Цветок → Растение', 'Растение → Цветок → Роза', 'Цветок → Роза → Растение', 'Роза → Растение → Цветок'], answer: 'Роза → Цветок → Растение', solution: 'От частного к общему.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте от общего к частному:', items: ['Животное', 'Млекопитающее', 'Кошка', 'Персидская кошка'], correct: ['Животное', 'Млекопитающее', 'Кошка', 'Персидская кошка'], solution: 'От общего к частному.' },
{ id: 'h3', level: 'hard', type: 'choice', question: 'Что отличает разновидность от общего?', options: ['Ничем', 'Частность', 'Размер', 'Цвет'], answer: 'Частность', solution: 'Разновидность — частный случай.' },
{ id: 'h4', level: 'hard', type: 'order', question: 'Расставьте по уровню:', items: ['Общее', 'Род', 'Вид', 'Разновидность'], correct: ['Общее', 'Род', 'Вид', 'Разновидность'], solution: 'От общего к частному.' },
{ id: 'h5', level: 'hard', type: 'choice', question: 'Главное в отношении «является разновидностью»:', options: ['Длина', 'Частность', 'Цвет', 'Размер'], answer: 'Частность', solution: 'Частный случай.' },
{ id: 'h6', level: 'hard', type: 'input', question: 'Частный случай общего — ...', answer: 'разновидность', solution: 'Разновидность.' }
]
}
},
{
id: '6_4_2',
title: 'Классификация объектов',
theory: 'Классификация — распределение объектов по классам (группам) по определённому признаку. Основание классификации — признак, по которому группируют. Пример: книги по жанрам, животные по классам.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Что такое классификация?', options: ['Случайный выбор', 'Распределение по группам', 'Удаление', 'Копирование'], answer: 'Распределение по группам', solution: 'Классификация — группировка.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'Классификация проводится по признаку.', answer: true, solution: 'Признак — основание.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Признак, по которому группируют, — ...', answer: 'основание', solution: 'Основание классификации.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Книги можно классифицировать по жанрам.', answer: true, solution: 'Жанр — основание.' },
{ id: 'e5', level: 'easy', type: 'choice', question: 'Что НЕ является основанием классификации?', options: ['Цвет', 'Размер', 'Имя', 'Форма'], answer: 'Имя', solution: 'Имя — индивидуальный признак.' },
{ id: 'e6', level: 'easy', type: 'truefalse', question: 'Животных классифицируют по классам.', answer: true, solution: 'Да, по классам.' },
{ id: 'e7', level: 'easy', type: 'input', question: 'Распределение по группам — ...', answer: 'классификация', solution: 'Классификация.' },
{ id: 'e8', level: 'easy', type: 'choice', question: 'Что является классом?', options: ['Один объект', 'Группа объектов', 'Признак', 'Имя'], answer: 'Группа объектов', solution: 'Класс — группа.' },
{ id: 'e9', level: 'easy', type: 'truefalse', question: 'Один объект может входить в разные классы.', answer: true, solution: 'Зависит от основания.' },
{ id: 'e10', level: 'easy', type: 'input', question: 'Группа объектов с общим признаком — ...', answer: 'класс', solution: 'Класс.' },
{ id: 'e11', level: 'easy', type: 'choice', question: 'Что является основанием классификации чисел?', options: ['Цвет', 'Чётность', 'Имя', 'Размер шрифта'], answer: 'Чётность', solution: 'Чётные и нечётные.' },
{ id: 'e12', level: 'easy', type: 'truefalse', question: 'Классификация упорядочивает объекты.', answer: true, solution: 'Да, упорядочивает.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Классифицируйте книги:', categories: ['Фантастика', 'Детектив', 'Сказка'], items: [{text:'Гарри Поттер',cat:'Фантастика'},{text:'Шерлок Холмс',cat:'Детектив'},{text:'Колобок',cat:'Сказка'},{text:'Звёздные войны',cat:'Фантастика'}], solution: 'По жанрам.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Распределение по классам — это ...', answer: 'классификация', solution: 'Классификация — группировка.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Что НЕ является основанием классификации?', options: ['Цвет', 'Размер', 'Имя', 'Форма'], answer: 'Имя', solution: 'Имя — индивидуальный признак.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Один объект может входить в разные классы.', answer: true, solution: 'Зависит от основания.' },
{ id: 'm5', level: 'medium', type: 'categorize', question: 'Классифицируйте животных:', categories: ['Млекопитающие', 'Птицы', 'Рыбы'], items: [{text:'Кошка',cat:'Млекопитающие'},{text:'Воробей',cat:'Птицы'},{text:'Карась',cat:'Рыбы'},{text:'Собака',cat:'Млекопитающие'}], solution: 'По классам.' },
{ id: 'm6', level: 'medium', type: 'input', question: 'Признак группировки — ...', answer: 'основание', solution: 'Основание классификации.' },
{ id: 'm7', level: 'medium', type: 'choice', question: 'Какое основание классификации чисел?', options: ['Цвет', 'Чётность', 'Имя', 'Размер шрифта'], answer: 'Чётность', solution: 'Чётные и нечётные.' },
{ id: 'm8', level: 'medium', type: 'truefalse', question: 'Классификация может быть многоуровневой.', answer: true, solution: 'Да, иерархическая.' },
{ id: 'm9', level: 'medium', type: 'input', question: 'Группа объектов — это ...', answer: 'класс', solution: 'Класс.' },
{ id: 'm10', level: 'medium', type: 'choice', question: 'Что НЕ классификация?', options: ['Распределение', 'Группировка', 'Случайный выбор', 'Сортировка'], answer: 'Случайный выбор', solution: 'Случайность — не классификация.' },
{ id: 'm11', level: 'medium', type: 'truefalse', question: 'Классификация помогает в поиске.', answer: true, solution: 'Да, упорядочивает.' },
{ id: 'm12', level: 'medium', type: 'match', question: 'Сопоставьте:', pairs: [{left:'Классификация',right:'Распределение'},{left:'Основание',right:'Признак'},{left:'Класс',right:'Группа'},{left:'Объект',right:'Элемент'}], solution: 'По определениям.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Какое основание классификации чисел?', options: ['Цвет', 'Чётность', 'Имя', 'Размер шрифта'], answer: 'Чётность', solution: 'Чётные и нечётные.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте этапы классификации:', items: ['Выбрать объекты', 'Определить основание', 'Создать классы', 'Распределить объекты'], correct: ['Выбрать объекты', 'Определить основание', 'Создать классы', 'Распределить объекты'], solution: 'Объекты → основание → классы → распределение.' },
{ id: 'h3', level: 'hard', type: 'choice', question: 'Что отличает классификацию от простой группировки?', options: ['Ничем', 'Наличие основания', 'Размером', 'Цветом'], answer: 'Наличие основания', solution: 'Основание — главное.' },
{ id: 'h4', level: 'hard', type: 'order', question: 'Расставьте по сложности:', items: ['Простая группировка', 'Классификация', 'Иерархическая классификация', 'Многомерная'], correct: ['Простая группировка', 'Классификация', 'Иерархическая классификация', 'Многомерная'], solution: 'От простого к сложному.' },
{ id: 'h5', level: 'hard', type: 'choice', question: 'Главное в классификации:', options: ['Красота', 'Основание', 'Размер', 'Цвет'], answer: 'Основание', solution: 'Основание — главное.' },
{ id: 'h6', level: 'hard', type: 'input', question: 'Наука о классификации — ...', answer: 'таксономия', solution: 'Таксономия.' }
]
}
},
{
id: '6_4_3',
title: 'Классификация компьютерных объектов',
theory: 'Компьютерные объекты классифицируют по типу (файлы, папки), по расширению (текстовые, графические, звуковые), по расположению (на диске, в сети), по правам доступа. Это помогает организовать работу.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'По чему классифицируют файлы?', options: ['По цвету', 'По расширению', 'По размеру экрана', 'По звуку'], answer: 'По расширению', solution: 'Расширение указывает тип.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'Файлы делят на текстовые и графические.', answer: true, solution: 'По типу содержания.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Файл .mp3 — это ...', answer: 'звуковой', solution: '.mp3 — звук.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Папки можно классифицировать по содержимому.', answer: true, solution: 'По типу файлов внутри.' },
{ id: 'e5', level: 'easy', type: 'choice', question: 'Какое расширение у текстового файла?', options: ['.exe', '.txt', '.mp3', '.jpg'], answer: '.txt', solution: '.txt — текстовый.' },
{ id: 'e6', level: 'easy', type: 'truefalse', question: '.jpg — графический файл.', answer: true, solution: '.jpg — изображение.' },
{ id: 'e7', level: 'easy', type: 'input', question: 'Файл .docx — ...', answer: 'текстовый', solution: '.docx — документ Word.' },
{ id: 'e8', level: 'easy', type: 'choice', question: 'Что НЕ является типом файла?', options: ['Текстовый', 'Графический', 'Звуковой', 'Деревянный'], answer: 'Деревянный', solution: 'Деревянных файлов нет.' },
{ id: 'e9', level: 'easy', type: 'truefalse', question: 'Файлы можно классифицировать по размеру.', answer: true, solution: 'Маленькие, средние, большие.' },
{ id: 'e10', level: 'easy', type: 'input', question: 'Файл .exe — это ...', answer: 'исполняемый', solution: '.exe — программа.' },
{ id: 'e11', level: 'easy', type: 'choice', question: 'Какое основание классификации файлов?', options: ['Цвет', 'Расширение', 'Имя создателя', 'Дата создания'], answer: 'Расширение', solution: 'Расширение — главный признак.' },
{ id: 'e12', level: 'easy', type: 'truefalse', question: 'Расширение — признак файла.', answer: true, solution: 'Да, признак.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Классифицируйте файлы:', categories: ['Текстовые', 'Графические', 'Звуковые', 'Видео'], items: [{text:'.txt',cat:'Текстовые'},{text:'.jpg',cat:'Графические'},{text:'.mp3',cat:'Звуковые'},{text:'.mp4',cat:'Видео'}], solution: 'По расширениям.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Файл .docx — ...', answer: 'текстовый', solution: '.docx — документ Word.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Какое основание классификации файлов?', options: ['Цвет', 'Расширение', 'Имя создателя', 'Дата создания'], answer: 'Расширение', solution: 'Расширение — главный признак.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Файлы можно классифицировать по размеру.', answer: true, solution: 'Маленькие, средние, большие.' },
{ id: 'm5', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Текстовые', 'Графические'], items: [{text:'.txt',cat:'Текстовые'},{text:'.png',cat:'Графические'},{text:'.doc',cat:'Текстовые'},{text:'.gif',cat:'Графические'}], solution: 'По типу.' },
{ id: 'm6', level: 'medium', type: 'input', question: 'Файл .mp4 — ...', answer: 'видео', solution: '.mp4 — видео.' },
{ id: 'm7', level: 'medium', type: 'choice', question: 'Что НЕ тип файла?', options: ['Текстовый', 'Графический', 'Звуковой', 'Деревянный'], answer: 'Деревянный', solution: 'Нет таких.' },
{ id: 'm8', level: 'medium', type: 'truefalse', question: 'Расширение определяет тип файла.', answer: true, solution: 'Да, определяет.' },
{ id: 'm9', level: 'medium', type: 'input', question: 'Файл .pdf — ...', answer: 'документ', solution: '.pdf — документ.' },
{ id: 'm10', level: 'medium', type: 'choice', question: 'Как классифицировать папки?', options: ['По цвету', 'По содержимому', 'По размеру', 'По имени'], answer: 'По содержимому', solution: 'По типу файлов внутри.' },
{ id: 'm11', level: 'medium', type: 'truefalse', question: 'Файлы можно классифицировать по дате.', answer: true, solution: 'Да, по дате создания.' },
{ id: 'm12', level: 'medium', type: 'match', question: 'Сопоставьте:', pairs: [{left:'.txt',right:'Текст'},{left:'.jpg',right:'Изображение'},{left:'.mp3',right:'Звук'},{left:'.mp4',right:'Видео'}], solution: 'По типам.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Как классифицировать объекты ОС?', options: ['По цвету', 'По функциям', 'По размеру', 'По имени'], answer: 'По функциям', solution: 'Функции — главное основание.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте этапы:', items: ['Определить объекты', 'Выбрать основание', 'Создать классы', 'Распределить'], correct: ['Определить объекты', 'Выбрать основание', 'Создать классы', 'Распределить'], solution: 'Объекты → основание → классы → распределение.' },
{ id: 'h3', level: 'hard', type: 'choice', question: 'Что отличает классификацию файлов от папок?', options: ['Ничем', 'Наличием расширения', 'Размером', 'Цветом'], answer: 'Наличием расширения', solution: 'Файлы имеют расширения.' },
{ id: 'h4', level: 'hard', type: 'order', question: 'Расставьте по сложности:', items: ['По типу', 'По расширению', 'По содержимому', 'Многомерная'], correct: ['По типу', 'По расширению', 'По содержимому', 'Многомерная'], solution: 'От простого к сложному.' },
{ id: 'h5', level: 'hard', type: 'choice', question: 'Главное в классификации компьютерных объектов:', options: ['Красота', 'Удобство поиска', 'Размер', 'Цвет'], answer: 'Удобство поиска', solution: 'Удобство — главное.' },
{ id: 'h6', level: 'hard', type: 'input', question: 'Файловая ... организует файлы.', answer: 'система', solution: 'Файловая система.' }
]
}
}
]
},

//блок 3

{
title: '§ 5. Системы объектов',
topics: [
{
id: '6_5_1',
title: 'Разнообразие систем. Состав и структура',
theory: 'Система — совокупность связанных объектов, образующих целое. Состав — из чего состоит. Структура — как связаны части. Примеры: солнечная система, организм, школа, компьютер.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Что такое система?', options: ['Один объект', 'Совокупность связанных объектов', 'Случайная группа', 'Один признак'], answer: 'Совокупность связанных объектов', solution: 'Система — связанное целое.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'Организм — система.', answer: true, solution: 'Организм состоит из органов.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Из чего состоит система — это её ...', answer: 'состав', solution: 'Состав — элементы системы.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Школа — система.', answer: true, solution: 'Школа — совокупность людей и процессов.' },
{ id: 'e5', level: 'easy', type: 'choice', question: 'Что является системой?', options: ['Камень', 'Лес', 'Песок', 'Вода'], answer: 'Лес', solution: 'Лес — совокупность связанных объектов.' },
{ id: 'e6', level: 'easy', type: 'truefalse', question: 'Автомобиль — система.', answer: true, solution: 'Да, состоит из частей.' },
{ id: 'e7', level: 'easy', type: 'input', question: 'Как связаны части системы — это её ...', answer: 'структура', solution: 'Структура — связи.' },
{ id: 'e8', level: 'easy', type: 'choice', question: 'Что НЕ является системой?', options: ['Часы', 'Куча песка', 'Компьютер', 'Организм'], answer: 'Куча песка', solution: 'Куча песка — не система, нет связей.' },
{ id: 'e9', level: 'easy', type: 'truefalse', question: 'Часы — система.', answer: true, solution: 'Да, состоит из механизмов.' },
{ id: 'e10', level: 'easy', type: 'input', question: 'Элемент системы — это ...', answer: 'часть', solution: 'Часть системы.' },
{ id: 'e11', level: 'easy', type: 'choice', question: 'Сколько элементов может быть в системе?', options: ['Только один', 'Два', 'Много', 'Ни одного'], answer: 'Много', solution: 'Система состоит из многих элементов.' },
{ id: 'e12', level: 'easy', type: 'truefalse', question: 'Солнечная система — это система.', answer: true, solution: 'Да, планет и звёзд.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Системы', 'Не системы'], items: [{text:'Автомобиль',cat:'Системы'},{text:'Куча песка',cat:'Не системы'},{text:'Часы',cat:'Системы'},{text:'Набор букв',cat:'Не системы'}], solution: 'Автомобиль и часы — системы, куча и набор — нет.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Как связаны части системы — это её ...', answer: 'структура', solution: 'Структура — связи между частями.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Что является системой?', options: ['Камень', 'Лес', 'Песок', 'Вода'], answer: 'Лес', solution: 'Лес — совокупность связанных объектов.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Система обладает свойствами, которых нет у её частей.', answer: true, solution: 'Целое больше суммы частей.' },
{ id: 'm5', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Состав', 'Структура'], items: [{text:'Колёса',cat:'Состав'},{text:'Связь колёс с двигателем',cat:'Структура'},{text:'Двигатель',cat:'Состав'},{text:'Порядок работы',cat:'Структура'}], solution: 'Элементы — состав, связи — структура.' },
{ id: 'm6', level: 'medium', type: 'input', question: 'Совокупность связанных объектов — ...', answer: 'система', solution: 'Система.' },
{ id: 'm7', level: 'medium', type: 'choice', question: 'Что НЕ элемент системы?', options: ['Колесо', 'Двигатель', 'Соседний автомобиль', 'Руль'], answer: 'Соседний автомобиль', solution: 'Соседний — не часть.' },
{ id: 'm8', level: 'medium', type: 'truefalse', question: 'Структура определяет поведение системы.', answer: true, solution: 'Да, связи определяют работу.' },
{ id: 'm9', level: 'medium', type: 'input', question: 'Часть системы — это ...', answer: 'элемент', solution: 'Элемент.' },
{ id: 'm10', level: 'medium', type: 'choice', question: 'Что отличает систему от группы?', options: ['Размер', 'Наличие связей', 'Цвет', 'Имя'], answer: 'Наличие связей', solution: 'Связи — основа системы.' },
{ id: 'm11', level: 'medium', type: 'truefalse', question: 'Система может включать подсистемы.', answer: true, solution: 'Да, иерархия.' },
{ id: 'm12', level: 'medium', type: 'match', question: 'Сопоставьте:', pairs: [{left:'Состав',right:'Элементы'},{left:'Структура',right:'Связи'},{left:'Система',right:'Целое'},{left:'Элемент',right:'Часть'}], solution: 'По определениям.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Главное отличие системы от простой группы:', options: ['Размер', 'Наличие связей', 'Цвет', 'Имя'], answer: 'Наличие связей', solution: 'Связи — основа системы.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте уровни:', items: ['Элемент', 'Подсистема', 'Система', 'Надсистема'], correct: ['Элемент', 'Подсистема', 'Система', 'Надсистема'], solution: 'От малого к большому.' },
{ id: 'h3', level: 'hard', type: 'choice', question: 'Что такое эмерджентность?', options: ['Размер', 'Свойства целого, которых нет у частей', 'Цвет', 'Имя'], answer: 'Свойства целого, которых нет у частей', solution: 'Эмерджентность — новое свойство.' },
{ id: 'h4', level: 'hard', type: 'order', question: 'Расставьте по сложности:', items: ['Один объект', 'Группа', 'Система', 'Сложная система'], correct: ['Один объект', 'Группа', 'Система', 'Сложная система'], solution: 'От простого к сложному.' },
{ id: 'h5', level: 'hard', type: 'choice', question: 'Главное в системе:', options: ['Размер', 'Связи', 'Цвет', 'Имя'], answer: 'Связи', solution: 'Связи — основа.' },
{ id: 'h6', level: 'hard', type: 'input', question: 'Наука о системах — ...', answer: 'системология', solution: 'Системология.' }
]
}
},
{
id: '6_5_2',
title: 'Система и окружающая среда',
theory: 'Окружающая среда системы — всё, что вне её, но влияет на неё. Граница системы — условная линия, отделяющая её от среды. Входы — что поступает из среды, выходы — что отдаётся.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Что такое окружающая среда?', options: ['Часть системы', 'Всё вне системы', 'Внутри системы', 'Имя системы'], answer: 'Всё вне системы', solution: 'Среда — вне системы.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'Граница системы условна.', answer: true, solution: 'Границу определяют исследователи.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Что поступает из среды в систему — ...', answer: 'входы', solution: 'Входы — из среды.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Система может отдавать что-то в среду.', answer: true, solution: 'Это выходы.' },
{ id: 'e5', level: 'easy', type: 'choice', question: 'Что такое вход системы?', options: ['Выход', 'То, что поступает из среды', 'Часть', 'Имя'], answer: 'То, что поступает из среды', solution: 'Вход — из среды.' },
{ id: 'e6', level: 'easy', type: 'truefalse', question: 'Выход — то, что система отдаёт.', answer: true, solution: 'Да, в среду.' },
{ id: 'e7', level: 'easy', type: 'input', question: 'Что система отдаёт среде — ...', answer: 'выходы', solution: 'Выходы.' },
{ id: 'e8', level: 'easy', type: 'choice', question: 'Что НЕ является входом?', options: ['Электричество', 'Данные', 'Тепло от работы', 'Сигнал'], answer: 'Тепло от работы', solution: 'Тепло — выход.' },
{ id: 'e9', level: 'easy', type: 'truefalse', question: 'Граница системы всегда чёткая.', answer: false, solution: 'Граница часто условна.' },
{ id: 'e10', level: 'easy', type: 'input', question: 'Линия, отделяющая систему от среды — ...', answer: 'граница', solution: 'Граница.' },
{ id: 'e11', level: 'easy', type: 'choice', question: 'Для ученика школа — это:', options: ['Система', 'Среда', 'И то и другое', 'Ничего'], answer: 'И то и другое', solution: 'Школа — система, но и среда для ученика.' },
{ id: 'e12', level: 'easy', type: 'truefalse', question: 'Система взаимодействует со средой.', answer: true, solution: 'Да, через входы и выходы.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Входы', 'Выходы', 'Граница'], items: [{text:'Электричество для ПК',cat:'Входы'},{text:'Тепло от ПК',cat:'Выходы'},{text:'Корпус ПК',cat:'Граница'},{text:'Сигнал с клавиатуры',cat:'Входы'}], solution: 'Электричество и сигнал — входы, тепло — выход, корпус — граница.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Что система отдаёт среде — ...', answer: 'выходы', solution: 'Выходы — в среду.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Для ученика школа — это:', options: ['Система', 'Среда', 'И то и другое', 'Ничего'], answer: 'И то и другое', solution: 'Школа — система, но и среда для ученика.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Граница системы всегда чёткая.', answer: false, solution: 'Граница часто условна.' },
{ id: 'm5', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Входы', 'Выходы'], items: [{text:'Данные',cat:'Входы'},{text:'Результат',cat:'Выходы'},{text:'Электричество',cat:'Входы'},{text:'Тепло',cat:'Выходы'}], solution: 'По направлению.' },
{ id: 'm6', level: 'medium', type: 'input', question: 'Всё вне системы — это ...', answer: 'среда', solution: 'Окружающая среда.' },
{ id: 'm7', level: 'medium', type: 'choice', question: 'Что такое открытая система?', options: ['Без границ', 'Обменивается со средой', 'Без входов', 'Без выходов'], answer: 'Обменивается со средой', solution: 'Открытая — обмен со средой.' },
{ id: 'm8', level: 'medium', type: 'truefalse', question: 'Закрытая система не обменивается со средой.', answer: true, solution: 'Да, закрытая.' },
{ id: 'm9', level: 'medium', type: 'input', question: 'Условная линия — это ...', answer: 'граница', solution: 'Граница.' },
{ id: 'm10', level: 'medium', type: 'choice', question: 'Что НЕ элемент взаимодействия со средой?', options: ['Вход', 'Выход', 'Часть', 'Граница'], answer: 'Часть', solution: 'Часть — внутри системы.' },
{ id: 'm11', level: 'medium', type: 'truefalse', question: 'Система может быть открытой и закрытой.', answer: true, solution: 'Зависит от обмена.' },
{ id: 'm12', level: 'medium', type: 'match', question: 'Сопоставьте:', pairs: [{left:'Вход',right:'Из среды'},{left:'Выход',right:'В среду'},{left:'Граница',right:'Разделитель'},{left:'Среда',right:'Вне системы'}], solution: 'По определениям.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Что такое открытая система?', options: ['Без границ', 'Обменивается со средой', 'Без входов', 'Без выходов'], answer: 'Обменивается со средой', solution: 'Открытая — обмен со средой.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте:', items: ['Среда', 'Граница', 'Входы', 'Система', 'Выходы'], correct: ['Среда', 'Граница', 'Входы', 'Система', 'Выходы'], solution: 'Среда → граница → входы → система → выходы.' },
{ id: 'h3', level: 'hard', type: 'choice', question: 'Что отличает открытую систему от закрытой?', options: ['Размер', 'Обмен со средой', 'Цвет', 'Имя'], answer: 'Обмен со средой', solution: 'Обмен — главное.' },
{ id: 'h4', level: 'hard', type: 'order', question: 'Расставьте по открытости:', items: ['Закрытая', 'Почти закрытая', 'Полуоткрытая', 'Открытая'], correct: ['Закрытая', 'Почти закрытая', 'Полуоткрытая', 'Открытая'], solution: 'По степени обмена.' },
{ id: 'h5', level: 'hard', type: 'choice', question: 'Главное в системе:', options: ['Размер', 'Взаимодействие со средой', 'Цвет', 'Имя'], answer: 'Взаимодействие со средой', solution: 'Взаимодействие — главное.' },
{ id: 'h6', level: 'hard', type: 'input', question: 'Наука о системах и среде — ...', answer: 'системология', solution: 'Системология.' }
]
}
},
{
id: '6_5_3',
title: 'Система как «чёрный ящик»',
theory: '«Чёрный ящик» — модель системы, когда известно, что входит и выходит, но не известно, что внутри. Используется, когда внутреннее устройство неизвестно или не важно. Пример: телевизор — знаем входы (сигнал) и выходы (изображение).',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Что такое «чёрный ящик»?', options: ['Реальный ящик', 'Модель системы', 'Программа', 'Файл'], answer: 'Модель системы', solution: 'Модель без знания внутренностей.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'В «чёрном ящике» известны входы и выходы.', answer: true, solution: 'Видно, что входит и выходит.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Модель, скрывающая внутреннее устройство, — «... ...»', answer: 'чёрный ящик', solution: 'Чёрный ящик.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Телевизор можно представить как «чёрный ящик».', answer: true, solution: 'Видим вход (сигнал) и выход (изображение).' },
{ id: 'e5', level: 'easy', type: 'choice', question: 'Что НЕ видно в «чёрном ящике»?', options: ['Входы', 'Выходы', 'Внутреннее устройство', 'Границы'], answer: 'Внутреннее устройство', solution: 'Скрыто внутри.' },
{ id: 'e6', level: 'easy', type: 'truefalse', question: '«Чёрный ящик» упрощает изучение.', answer: true, solution: 'Не нужно знать всё.' },
{ id: 'e7', level: 'easy', type: 'input', question: 'Что видно в «чёрном ящике»?', answer: 'входы и выходы', solution: 'Входы и выходы.' },
{ id: 'e8', level: 'easy', type: 'choice', question: 'Когда используют модель «чёрный ящик»?', options: ['Когда важны внутренности', 'Когда важны только входы и выходы', 'Всегда', 'Никогда'], answer: 'Когда важны только входы и выходы', solution: 'Когда внутренности не важны.' },
{ id: 'e9', level: 'easy', type: 'truefalse', question: 'Компьютер можно представить как «чёрный ящик».', answer: true, solution: 'Видим входы и выходы.' },
{ id: 'e10', level: 'easy', type: 'input', question: 'Модель системы без знания внутренностей — ...', answer: 'чёрный ящик', solution: 'Чёрный ящик.' },
{ id: 'e11', level: 'easy', type: 'choice', question: 'Что известно в «чёрном ящике»?', options: ['Только входы', 'Только выходы', 'Входы и выходы', 'Всё'], answer: 'Входы и выходы', solution: 'Входы и выходы.' },
{ id: 'e12', level: 'easy', type: 'truefalse', question: '«Чёрный ящик» — упрощённая модель.', answer: true, solution: 'Да, упрощённая.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Известно', 'Неизвестно'], items: [{text:'Входы',cat:'Известно'},{text:'Выходы',cat:'Известно'},{text:'Внутреннее устройство',cat:'Неизвестно'},{text:'Принцип работы',cat:'Неизвестно'}], solution: 'Входы и выходы видим, внутренности — нет.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Когда используют модель «чёрный ящик»?', answer: 'когда внутренности неизвестны', solution: 'Когда не знаем или не важно, что внутри.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Что НЕ видно в «чёрном ящике»?', options: ['Входы', 'Выходы', 'Внутреннее устройство', 'Границы'], answer: 'Внутреннее устройство', solution: 'Скрыто внутри.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Модель «чёрный ящик» упрощает изучение.', answer: true, solution: 'Не нужно знать всё.' },
{ id: 'm5', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Применимо', 'Неприменимо'], items: [{text:'Изучение телевизора',cat:'Применимо'},{text:'Ремонт телевизора',cat:'Неприменимо'},{text:'Изучение компьютера',cat:'Применимо'},{text:'Сборка компьютера',cat:'Неприменимо'}], solution: 'Когда не нужно знать внутренности — применимо.' },
{ id: 'm6', level: 'medium', type: 'input', question: 'Что скрыто в «чёрном ящике»?', answer: 'внутреннее устройство', solution: 'Внутреннее устройство.' },
{ id: 'm7', level: 'medium', type: 'choice', question: 'Когда «чёрный ящик» неприменим?', options: ['Когда важны входы', 'Когда важны внутренности', 'Когда важны выходы', 'Когда важна граница'], answer: 'Когда важны внутренности', solution: 'Если нужно знать, как работает.' },
{ id: 'm8', level: 'medium', type: 'truefalse', question: '«Чёрный ящик» — это модель.', answer: true, solution: 'Да, модель.' },
{ id: 'm9', level: 'medium', type: 'input', question: 'Что видно в модели?', answer: 'входы и выходы', solution: 'Входы и выходы.' },
{ id: 'm10', level: 'medium', type: 'choice', question: 'Что НЕ элемент «чёрного ящика»?', options: ['Вход', 'Выход', 'Внутренности', 'Граница'], answer: 'Внутренности', solution: 'Внутренности скрыты.' },
{ id: 'm11', level: 'medium', type: 'truefalse', question: '«Чёрный ящик» используется в науке.', answer: true, solution: 'Да, широко.' },
{ id: 'm12', level: 'medium', type: 'match', question: 'Сопоставьте:', pairs: [{left:'Входы',right:'Известны'},{left:'Выходы',right:'Известны'},{left:'Внутренности',right:'Неизвестны'},{left:'Модель',right:'Упрощение'}], solution: 'По модели.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Когда «чёрный ящик» неприменим?', options: ['Когда важны входы', 'Когда важны внутренности', 'Когда важны выходы', 'Когда важна граница'], answer: 'Когда важны внутренности', solution: 'Если нужно знать, как работает.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте этапы:', items: ['Определить входы', 'Определить выходы', 'Построить модель', 'Использовать модель'], correct: ['Определить входы', 'Определить выходы', 'Построить модель', 'Использовать модель'], solution: 'Входы → выходы → модель → использование.' },
{ id: 'h3', level: 'hard', type: 'choice', question: 'Что отличает «чёрный ящик» от белой модели?', options: ['Размер', 'Знание внутренностей', 'Цвет', 'Имя'], answer: 'Знание внутренностей', solution: 'В белой модели всё известно.' },
{ id: 'h4', level: 'hard', type: 'order', question: 'Расставьте по открытости:', items: ['Чёрный ящик', 'Серый ящик', 'Белый ящик'], correct: ['Чёрный ящик', 'Серый ящик', 'Белый ящик'], solution: 'От неизвестного к известному.' },
{ id: 'h5', level: 'hard', type: 'choice', question: 'Главное в модели «чёрный ящик»:', options: ['Красота', 'Упрощение', 'Размер', 'Цвет'], answer: 'Упрощение', solution: 'Упрощение — главное.' },
{ id: 'h6', level: 'hard', type: 'input', question: 'Модель с неизвестными внутренностями — ...', answer: 'чёрный ящик', solution: 'Чёрный ящик.' }
]
}
}
]
},
{
title: '§ 6. Персональный компьютер как система',
topics: [
{
id: '6_6_1',
title: 'Компьютер как подсистема и надсистема',
theory: 'Компьютер — система, состоящая из подсистем (процессор, память, устройства ввода-вывода). Одновременно он — подсистема более крупной системы (рабочее место, сеть, дом). Каждая подсистема выполняет свою функцию.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Компьютер состоит из ...', options: ['Одной детали', 'Подсистем', 'Одного провода', 'Одного файла'], answer: 'Подсистем', solution: 'Компьютер — система подсистем.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'Процессор — подсистема компьютера.', answer: true, solution: 'Да, важная часть.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Компьютер — подсистема ...', answer: 'рабочего места', solution: 'Или сети, дома.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Монитор — подсистема компьютера.', answer: true, solution: 'Устройство вывода.' },
{ id: 'e5', level: 'easy', type: 'choice', question: 'Что НЕ является подсистемой ПК?', options: ['Процессор', 'Интернет', 'Память', 'Монитор'], answer: 'Интернет', solution: 'Интернет — надсистема.' },
{ id: 'e6', level: 'easy', type: 'truefalse', question: 'Клавиатура — подсистема компьютера.', answer: true, solution: 'Устройство ввода.' },
{ id: 'e7', level: 'easy', type: 'input', question: 'Функция процессора — ...', answer: 'обработка информации', solution: 'Процессор обрабатывает данные.' },
{ id: 'e8', level: 'easy', type: 'choice', question: 'Что является надсистемой для ПК?', options: ['Процессор', 'Локальная сеть', 'Память', 'Монитор'], answer: 'Локальная сеть', solution: 'Сеть — надсистема.' },
{ id: 'e9', level: 'easy', type: 'truefalse', question: 'Компьютер может быть и подсистемой, и системой.', answer: true, solution: 'Зависит от точки зрения.' },
{ id: 'e10', level: 'easy', type: 'input', question: 'Совокупность подсистем — это ...', answer: 'система', solution: 'Система.' },
{ id: 'e11', level: 'easy', type: 'choice', question: 'Главная функция ПК как системы:', options: ['Хранение', 'Обработка информации', 'Печать', 'Скан'], answer: 'Обработка информации', solution: 'Главное — обработка.' },
{ id: 'e12', level: 'easy', type: 'truefalse', question: 'Память — подсистема компьютера.', answer: true, solution: 'Да, подсистема.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Подсистемы ПК', 'Надсистемы'], items: [{text:'Процессор',cat:'Подсистемы ПК'},{text:'Локальная сеть',cat:'Надсистемы'},{text:'Память',cat:'Подсистемы ПК'},{text:'Рабочее место',cat:'Надсистемы'}], solution: 'Процессор и память — внутри, сеть и место — снаружи.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Функция процессора — ...', answer: 'обработка информации', solution: 'Процессор обрабатывает данные.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Что НЕ является подсистемой ПК?', options: ['Процессор', 'Интернет', 'Память', 'Монитор'], answer: 'Интернет', solution: 'Интернет — надсистема.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Компьютер может быть и подсистемой, и системой.', answer: true, solution: 'Зависит от точки зрения.' },
{ id: 'm5', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Внутренние', 'Внешние'], items: [{text:'Процессор',cat:'Внутренние'},{text:'Интернет',cat:'Внешние'},{text:'Память',cat:'Внутренние'},{text:'Локальная сеть',cat:'Внешние'}], solution: 'По расположению.' },
{ id: 'm6', level: 'medium', type: 'input', question: 'Система, в которую входит ПК — ...', answer: 'надсистема', solution: 'Надсистема.' },
{ id: 'm7', level: 'medium', type: 'choice', question: 'Что является функцией ПК?', options: ['Хранение', 'Обработка', 'Ввод', 'Вывод'], answer: 'Обработка', solution: 'Главная функция — обработка.' },
{ id: 'm8', level: 'medium', type: 'truefalse', question: 'Функции подсистем определяют функцию системы.', answer: true, solution: 'Да, определяют.' },
{ id: 'm9', level: 'medium', type: 'input', question: 'Часть системы — это ...', answer: 'подсистема', solution: 'Подсистема.' },
{ id: 'm10', level: 'medium', type: 'choice', question: 'Что НЕ функция ПК?', options: ['Обработка', 'Хранение', 'Фотосинтез', 'Вывод'], answer: 'Фотосинтез', solution: 'Фотосинтез — не функция ПК.' },
{ id: 'm11', level: 'medium', type: 'truefalse', question: 'ПК — сложная система.', answer: true, solution: 'Да, сложная.' },
{ id: 'm12', level: 'medium', type: 'match', question: 'Сопоставьте:', pairs: [{left:'Процессор',right:'Обработка'},{left:'Память',right:'Хранение'},{left:'Монитор',right:'Вывод'},{left:'Клавиатура',right:'Ввод'}], solution: 'По функциям.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Главная функция ПК как системы:', options: ['Хранение', 'Обработка информации', 'Печать', 'Скан'], answer: 'Обработка информации', solution: 'Главное — обработка.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте уровни:', items: ['Процессор', 'Системный блок', 'Компьютер', 'Рабочее место'], correct: ['Процессор', 'Системный блок', 'Компьютер', 'Рабочее место'], solution: 'От малого к большому.' },
{ id: 'h3', level: 'hard', type: 'choice', question: 'Что отличает подсистему от надсистемы?', options: ['Размер', 'Уровень вложенности', 'Цвет', 'Имя'], answer: 'Уровень вложенности', solution: 'Уровень в иерархии.' },
{ id: 'h4', level: 'hard', type: 'order', question: 'Расставьте по уровню:', items: ['Элемент', 'Подсистема', 'Система', 'Надсистема'], correct: ['Элемент', 'Подсистема', 'Система', 'Надсистема'], solution: 'По иерархии.' },
{ id: 'h5', level: 'hard', type: 'choice', question: 'Главное в системе ПК:', options: ['Размер', 'Взаимодействие подсистем', 'Цвет', 'Имя'], answer: 'Взаимодействие подсистем', solution: 'Взаимодействие — главное.' },
{ id: 'h6', level: 'hard', type: 'input', question: 'Наука о системах — ...', answer: 'системология', solution: 'Системология.' }
]
}
},
{
id: '6_6_2',
title: 'Пользовательский интерфейс',
theory: 'Интерфейс — способ взаимодействия пользователя с компьютером. Графический интерфейс (GUI) — окна, значки, меню, указатель. Командная строка — текстовый ввод команд. Интерфейс должен быть понятным и удобным.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Что такое интерфейс?', options: ['Программа', 'Способ взаимодействия', 'Файл', 'Папка'], answer: 'Способ взаимодействия', solution: 'Интерфейс — взаимодействие.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'GUI — графический интерфейс.', answer: true, solution: 'Графический пользовательский интерфейс.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Окна, значки, меню, указатель — это ...', answer: 'GUI', solution: 'Элементы GUI.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Командная строка — интерфейс.', answer: true, solution: 'Текстовый интерфейс.' },
{ id: 'e5', level: 'easy', type: 'choice', question: 'Какой интерфейс удобнее для новичка?', options: ['Текстовый', 'Графический', 'Командный', 'Бинарный'], answer: 'Графический', solution: 'Визуально понятен.' },
{ id: 'e6', level: 'easy', type: 'truefalse', question: 'Интерфейс должен быть удобным.', answer: true, solution: 'Юзабилити — главное.' },
{ id: 'e7', level: 'easy', type: 'input', question: 'Графический пользовательский интерфейс — ...', answer: 'GUI', solution: 'GUI.' },
{ id: 'e8', level: 'easy', type: 'choice', question: 'Что НЕ элемент GUI?', options: ['Окно', 'Значок', 'Процессор', 'Меню'], answer: 'Процессор', solution: 'Процессор — аппаратное.' },
{ id: 'e9', level: 'easy', type: 'truefalse', question: 'Меню — элемент интерфейса.', answer: true, solution: 'Да, элемент.' },
{ id: 'e10', level: 'easy', type: 'input', question: 'Текстовый интерфейс — ...', answer: 'командная строка', solution: 'Командная строка.' },
{ id: 'e11', level: 'easy', type: 'choice', question: 'Что такое юзабилити?', options: ['Красота', 'Удобство использования', 'Размер', 'Цвет'], answer: 'Удобство использования', solution: 'Юзабилити — удобство.' },
{ id: 'e12', level: 'easy', type: 'truefalse', question: 'Сенсорный экран — интерфейс.', answer: true, solution: 'Да, сенсорный интерфейс.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Графический', 'Текстовый'], items: [{text:'Окна',cat:'Графический'},{text:'Командная строка',cat:'Текстовый'},{text:'Значки',cat:'Графический'},{text:'Команды DOS',cat:'Текстовый'}], solution: 'GUI vs текст.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'GUI расшифровывается как ...', answer: 'графический пользовательский интерфейс', solution: 'Graphical User Interface.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Какой интерфейс удобнее?', options: ['Текстовый', 'Графический', 'Командный', 'Бинарный'], answer: 'Графический', solution: 'Визуально понятен.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Интерфейс должен быть удобным.', answer: true, solution: 'Юзабилити.' },
{ id: 'm5', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Элементы GUI', 'Не элементы'], items: [{text:'Окно',cat:'Элементы GUI'},{text:'Процессор',cat:'Не элементы'},{text:'Значок',cat:'Элементы GUI'},{text:'Память',cat:'Не элементы'}], solution: 'GUI — визуальные элементы.' },
{ id: 'm6', level: 'medium', type: 'input', question: 'Удобство использования — ...', answer: 'юзабилити', solution: 'Юзабилити.' },
{ id: 'm7', level: 'medium', type: 'choice', question: 'Что НЕ элемент интерфейса?', options: ['Окно', 'Процессор', 'Меню', 'Значок'], answer: 'Процессор', solution: 'Процессор — аппаратное.' },
{ id: 'm8', level: 'medium', type: 'truefalse', question: 'Сенсорный интерфейс — графический.', answer: true, solution: 'Да, графический.' },
{ id: 'm9', level: 'medium', type: 'input', question: 'Способ взаимодействия — это ...', answer: 'интерфейс', solution: 'Интерфейс.' },
{ id: 'm10', level: 'medium', type: 'choice', question: 'Что главное в интерфейсе?', options: ['Красота', 'Удобство', 'Размер', 'Цвет'], answer: 'Удобство', solution: 'Удобство — главное.' },
{ id: 'm11', level: 'medium', type: 'truefalse', question: 'Интерфейс может быть голосовым.', answer: true, solution: 'Да, голосовой.' },
{ id: 'm12', level: 'medium', type: 'match', question: 'Сопоставьте:', pairs: [{left:'GUI',right:'Графический'},{left:'CLI',right:'Текстовый'},{left:'Окно',right:'Элемент GUI'},{left:'Юзабилити',right:'Удобство'}], solution: 'По типам.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Главное требование к интерфейсу:', options: ['Красота', 'Удобство', 'Скорость', 'Размер'], answer: 'Удобство', solution: 'Юзабилити.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте этапы:', items: ['Ввод команды', 'Обработка', 'Вывод результата', 'Ожидание следующей команды'], correct: ['Ввод команды', 'Обработка', 'Вывод результата', 'Ожидание следующей команды'], solution: 'Ввод → обработка → вывод → ожидание.' },
{ id: 'h3', level: 'hard', type: 'choice', question: 'Что отличает GUI от CLI?', options: ['Ничем', 'Графичностью', 'Размером', 'Цветом'], answer: 'Графичностью', solution: 'GUI — графический.' },
{ id: 'h4', level: 'hard', type: 'order', question: 'Расставьте по удобству:', items: ['Командная строка', 'Меню', 'Графический интерфейс', 'Сенсорный'], correct: ['Командная строка', 'Меню', 'Графический интерфейс', 'Сенсорный'], solution: 'От менее удобного к более.' },
{ id: 'h5', level: 'hard', type: 'choice', question: 'Главное в интерфейсе:', options: ['Красота', 'Взаимодействие', 'Размер', 'Цвет'], answer: 'Взаимодействие', solution: 'Взаимодействие — главное.' },
{ id: 'h6', level: 'hard', type: 'input', question: 'Наука об удобстве — ...', answer: 'эргономика', solution: 'Эргономика.' }
]
}
}
]
},
{
title: '§ 7. Как мы познаём окружающий мир',
topics: [
{
id: '6_7_1',
title: 'Информация и знания',
theory: 'Знание — проверенная информация, которую человек понимает и может применить. Бывают знания-умения (как делать) и знания-факты (что есть). Информация становится знанием, когда осмыслена.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Что такое знание?', options: ['Любая информация', 'Проверенная информация', 'Случайные данные', 'Шум'], answer: 'Проверенная информация', solution: 'Знание — осмысленная информация.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'Знание можно применить.', answer: true, solution: 'Знание — для применения.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Проверенная осмысленная информация — это ...', answer: 'знание', solution: 'Знание.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Информация всегда является знанием.', answer: false, solution: 'Только осмысленная.' },
{ id: 'e5', level: 'easy', type: 'choice', question: 'Что превращает информацию в знание?', options: ['Размер', 'Осмысление', 'Цвет', 'Форма'], answer: 'Осмысление', solution: 'Нужно понять.' },
{ id: 'e6', level: 'easy', type: 'truefalse', question: 'Знания передаются через обучение.', answer: true, solution: 'Обучение — путь к знаниям.' },
{ id: 'e7', level: 'easy', type: 'input', question: 'Знание, как что-то делать, — это ...', answer: 'умение', solution: 'Знание-умение.' },
{ id: 'e8', level: 'easy', type: 'choice', question: 'Что НЕ является знанием?', options: ['Факт', 'Умение', 'Мнение', 'Навык'], answer: 'Мнение', solution: 'Мнение — не проверено.' },
{ id: 'e9', level: 'easy', type: 'truefalse', question: 'Знание-факт — это «что есть».', answer: true, solution: 'Да, факт.' },
{ id: 'e10', level: 'easy', type: 'input', question: 'Знание, что есть, — это ...', answer: 'факт', solution: 'Знание-факт.' },
{ id: 'e11', level: 'easy', type: 'choice', question: 'Сколько видов знаний?', options: ['1', '2', '3', 'Много'], answer: '2', solution: 'Умения и факты.' },
{ id: 'e12', level: 'easy', type: 'truefalse', question: 'Знание-умение — это «как делать».', answer: true, solution: 'Да, навык.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Знания-умения', 'Знания-факты'], items: [{text:'Умение плавать',cat:'Знания-умения'},{text:'2+2=4',cat:'Знания-факты'},{text:'Умение читать',cat:'Знания-умения'},{text:'Столица России — Москва',cat:'Знания-факты'}], solution: 'Умения — навыки, факты — сведения.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Знание, как что-то делать, — это ...', answer: 'умение', solution: 'Знание-умение.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Что превращает информацию в знание?', options: ['Размер', 'Осмысление', 'Цвет', 'Форма'], answer: 'Осмысление', solution: 'Нужно понять.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Знания передаются через обучение.', answer: true, solution: 'Обучение — путь к знаниям.' },
{ id: 'm5', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Информация', 'Знание'], items: [{text:'Случайные данные',cat:'Информация'},{text:'Проверенный факт',cat:'Знание'},{text:'Шум',cat:'Информация'},{text:'Навык',cat:'Знание'}], solution: 'По осмысленности.' },
{ id: 'm6', level: 'medium', type: 'input', question: 'Осмысленная информация — ...', answer: 'знание', solution: 'Знание.' },
{ id: 'm7', level: 'medium', type: 'choice', question: 'Что НЕ является знанием?', options: ['Факт', 'Умение', 'Мнение', 'Навык'], answer: 'Мнение', solution: 'Мнение — не проверено.' },
{ id: 'm8', level: 'medium', type: 'truefalse', question: 'Знание-факт — это «что есть».', answer: true, solution: 'Да, факт.' },
{ id: 'm9', level: 'medium', type: 'input', question: 'Знание, что есть, — это ...', answer: 'факт', solution: 'Знание-факт.' },
{ id: 'm10', level: 'medium', type: 'choice', question: 'Сколько видов знаний?', options: ['1', '2', '3', 'Много'], answer: '2', solution: 'Умения и факты.' },
{ id: 'm11', level: 'medium', type: 'truefalse', question: 'Знание-умение — это «как делать».', answer: true, solution: 'Да, навык.' },
{ id: 'm12', level: 'medium', type: 'match', question: 'Сопоставьте:', pairs: [{left:'Умение',right:'Как делать'},{left:'Факт',right:'Что есть'},{left:'Информация',right:'Данные'},{left:'Знание',right:'Осмысленное'}], solution: 'По определениям.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Чем знание отличается от информации?', options: ['Ничем', 'Осмысленностью', 'Размером', 'Формой'], answer: 'Осмысленностью', solution: 'Знание — осмысленная информация.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте этапы:', items: ['Получение информации', 'Осмысление', 'Проверка', 'Становится знанием'], correct: ['Получение информации', 'Осмысление', 'Проверка', 'Становится знанием'], solution: 'Получаем → осмысливаем → проверяем → знаем.' },
{ id: 'h3', level: 'hard', type: 'choice', question: 'Что отличает знание-умение от знания-факта?', options: ['Ничем', 'Практичностью', 'Размером', 'Цветом'], answer: 'Практичностью', solution: 'Умение — для действия.' },
{ id: 'h4', level: 'hard', type: 'order', question: 'Расставьте по уровню:', items: ['Данные', 'Информация', 'Знание', 'Мудрость'], correct: ['Данные', 'Информация', 'Знание', 'Мудрость'], solution: 'От простого к сложному.' },
{ id: 'h5', level: 'hard', type: 'choice', question: 'Главное в знании:', options: ['Размер', 'Осмысленность', 'Цвет', 'Форма'], answer: 'Осмысленность', solution: 'Осмысленность — главное.' },
{ id: 'h6', level: 'hard', type: 'input', question: 'Наука о знании — ...', answer: 'эпистемология', solution: 'Эпистемология.' }
]
}
},
{
id: '6_7_2',
title: 'Чувственное познание',
theory: 'Чувственное познание — через органы чувств: ощущение (отдельные свойства), восприятие (целостный образ), представление (образ в памяти). Даёт конкретные, но поверхностные знания.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Познание через органы чувств — ...', options: ['Абстрактное', 'Чувственное', 'Логическое', 'Математическое'], answer: 'Чувственное', solution: 'Через чувства.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'Ощущение — форма чувственного познания.', answer: true, solution: 'Да, отдельное свойство.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Целостный образ предмета — это ...', answer: 'восприятие', solution: 'Восприятие — целостный образ.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Представление — образ в памяти.', answer: true, solution: 'Да, воспроизведение.' },
{ id: 'e5', level: 'easy', type: 'choice', question: 'Что даёт чувственное познание?', options: ['Глубокие знания', 'Поверхностные знания', 'Логические выводы', 'Формулы'], answer: 'Поверхностные знания', solution: 'Только внешнее.' },
{ id: 'e6', level: 'easy', type: 'truefalse', question: 'Чувственное познание даёт конкретные образы.', answer: true, solution: 'Конкретные, но не общие.' },
{ id: 'e7', level: 'easy', type: 'input', question: 'Отдельное свойство предмета — это ...', answer: 'ощущение', solution: 'Ощущение.' },
{ id: 'e8', level: 'easy', type: 'choice', question: 'Сколько форм чувственного познания?', options: ['1', '2', '3', '4'], answer: '3', solution: 'Ощущение, восприятие, представление.' },
{ id: 'e9', level: 'easy', type: 'truefalse', question: 'Ощущение — простейшая форма.', answer: true, solution: 'Да, простейшая.' },
{ id: 'e10', level: 'easy', type: 'input', question: 'Воспроизведение образа — ...', answer: 'представление', solution: 'Представление.' },
{ id: 'e11', level: 'easy', type: 'choice', question: 'Что НЕ форма чувственного познания?', options: ['Ощущение', 'Восприятие', 'Понятие', 'Представление'], answer: 'Понятие', solution: 'Понятие — абстрактное.' },
{ id: 'e12', level: 'easy', type: 'truefalse', question: 'Чувственное познание конкретно.', answer: true, solution: 'Да, конкретно.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите формы:', categories: ['Ощущение', 'Восприятие', 'Представление'], items: [{text:'Красный цвет',cat:'Ощущение'},{text:'Образ яблока',cat:'Восприятие'},{text:'Воспоминание о яблоке',cat:'Представление'},{text:'Горький вкус',cat:'Ощущение'}], solution: 'Отдельные свойства — ощущение, целое — восприятие, в памяти — представление.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Отдельное свойство предмета — это ...', answer: 'ощущение', solution: 'Ощущение — отдельное свойство.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Что даёт чувственное познание?', options: ['Глубокие знания', 'Поверхностные знания', 'Логические выводы', 'Формулы'], answer: 'Поверхностные знания', solution: 'Только внешнее.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Чувственное познание даёт конкретные образы.', answer: true, solution: 'Конкретные, но не общие.' },
{ id: 'm5', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Чувственное', 'Абстрактное'], items: [{text:'Видеть яблоко',cat:'Чувственное'},{text:'Понятие «яблоко»',cat:'Абстрактное'},{text:'Слышать музыку',cat:'Чувственное'},{text:'Доказательство',cat:'Абстрактное'}], solution: 'По типу познания.' },
{ id: 'm6', level: 'medium', type: 'input', question: 'Целостный образ — это ...', answer: 'восприятие', solution: 'Восприятие.' },
{ id: 'm7', level: 'medium', type: 'choice', question: 'Что НЕ форма чувственного?', options: ['Ощущение', 'Восприятие', 'Понятие', 'Представление'], answer: 'Понятие', solution: 'Понятие — абстрактное.' },
{ id: 'm8', level: 'medium', type: 'truefalse', question: 'Представление — воспроизведение.', answer: true, solution: 'Да, воспроизведение.' },
{ id: 'm9', level: 'medium', type: 'input', question: 'Простейшая форма — ...', answer: 'ощущение', solution: 'Ощущение.' },
{ id: 'm10', level: 'medium', type: 'choice', question: 'Сколько форм чувственного познания?', options: ['1', '2', '3', '4'], answer: '3', solution: 'Три формы.' },
{ id: 'm11', level: 'medium', type: 'truefalse', question: 'Чувственное познание конкретно.', answer: true, solution: 'Да, конкретно.' },
{ id: 'm12', level: 'medium', type: 'match', question: 'Сопоставьте:', pairs: [{left:'Ощущение',right:'Свойство'},{left:'Восприятие',right:'Целостный образ'},{left:'Представление',right:'В памяти'},{left:'Чувственное',right:'Через органы чувств'}], solution: 'По формам.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Главный недостаток чувственного познания:', options: ['Скорость', 'Поверхностность', 'Сложность', 'Размер'], answer: 'Поверхностность', solution: 'Не проникает в суть.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте формы:', items: ['Ощущение', 'Восприятие', 'Представление'], correct: ['Ощущение', 'Восприятие', 'Представление'], solution: 'От простого к сложному.' },
{ id: 'h3', level: 'hard', type: 'choice', question: 'Что отличает чувственное от абстрактного?', options: ['Ничем', 'Конкретностью', 'Размером', 'Цветом'], answer: 'Конкретностью', solution: 'Чувственное — конкретно.' },
{ id: 'h4', level: 'hard', type: 'order', question: 'Расставьте по глубине:', items: ['Ощущение', 'Восприятие', 'Представление', 'Понятие'], correct: ['Ощущение', 'Восприятие', 'Представление', 'Понятие'], solution: 'От поверхностного к глубокому.' },
{ id: 'h5', level: 'hard', type: 'choice', question: 'Главное в чувственном познании:', options: ['Глубина', 'Конкретность', 'Размер', 'Цвет'], answer: 'Конкретность', solution: 'Конкретность — главное.' },
{ id: 'h6', level: 'hard', type: 'input', question: 'Наука о познании — ...', answer: 'гносеология', solution: 'Гносеология.' }
]
}
},
{
id: '6_7_3',
title: 'Абстрактное мышление',
theory: 'Абстрактное мышление — способность отвлечаться от несущественного и выделять главное. Формы: понятие (мысль об объекте), суждение (связь понятий), умозаключение (вывод из суждений). Даёт глубокие знания.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Мысль об объекте — это ...', options: ['Ощущение', 'Понятие', 'Восприятие', 'Представление'], answer: 'Понятие', solution: 'Понятие — форма мышления.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'Суждение связывает понятия.', answer: true, solution: 'Суждение — связь понятий.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Вывод из суждений — это ...', answer: 'умозаключение', solution: 'Умозаключение — вывод.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Абстрактное мышление даёт глубокие знания.', answer: true, solution: 'Проникает в суть.' },
{ id: 'e5', level: 'easy', type: 'choice', question: 'Что такое абстрагирование?', options: ['Упрощение', 'Выделение главного', 'Усложнение', 'Копирование'], answer: 'Выделение главного', solution: 'Отвлечение от несущественного.' },
{ id: 'e6', level: 'easy', type: 'truefalse', question: 'Понятие — форма абстрактного мышления.', answer: true, solution: 'Да, основная.' },
{ id: 'e7', level: 'easy', type: 'input', question: 'Связь понятий — это ...', answer: 'суждение', solution: 'Суждение.' },
{ id: 'e8', level: 'easy', type: 'choice', question: 'Сколько форм абстрактного мышления?', options: ['1', '2', '3', '4'], answer: '3', solution: 'Понятие, суждение, умозаключение.' },
{ id: 'e9', level: 'easy', type: 'truefalse', question: 'Умозаключение — вывод.', answer: true, solution: 'Да, вывод.' },
{ id: 'e10', level: 'easy', type: 'input', question: 'Мысль об объекте — ...', answer: 'понятие', solution: 'Понятие.' },
{ id: 'e11', level: 'easy', type: 'choice', question: 'Что НЕ форма абстрактного мышления?', options: ['Понятие', 'Суждение', 'Ощущение', 'Умозаключение'], answer: 'Ощущение', solution: 'Ощущение — чувственное.' },
{ id: 'e12', level: 'easy', type: 'truefalse', question: 'Абстрактное мышление — отвлечение.', answer: true, solution: 'Да, отвлечение.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите формы:', categories: ['Понятие', 'Суждение', 'Умозаключение'], items: [{text:'«Кошка — животное»',cat:'Суждение'},{text:'«Кошка»',cat:'Понятие'},{text:'«Все кошки — животные, Мурка — кошка, значит, Мурка — животное»',cat:'Умозаключение'},{text:'«Собака»',cat:'Понятие'}], solution: 'Отдельные мысли — понятия, связи — суждения, выводы — умозаключения.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Связь двух понятий — это ...', answer: 'суждение', solution: 'Суждение — связь.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Что такое абстрагирование?', options: ['Упрощение', 'Выделение главного', 'Усложнение', 'Копирование'], answer: 'Выделение главного', solution: 'Отвлечение от несущественного.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Понятие — форма абстрактного мышления.', answer: true, solution: 'Да, основная.' },
{ id: 'm5', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Чувственное', 'Абстрактное'], items: [{text:'Видеть яблоко',cat:'Чувственное'},{text:'Понятие «яблоко»',cat:'Абстрактное'},{text:'Слышать музыку',cat:'Чувственное'},{text:'Доказательство',cat:'Абстрактное'}], solution: 'По типу.' },
{ id: 'm6', level: 'medium', type: 'input', question: 'Вывод из суждений — ...', answer: 'умозаключение', solution: 'Умозаключение.' },
{ id: 'm7', level: 'medium', type: 'choice', question: 'Что НЕ форма абстрактного?', options: ['Понятие', 'Суждение', 'Ощущение', 'Умозаключение'], answer: 'Ощущение', solution: 'Ощущение — чувственное.' },
{ id: 'm8', level: 'medium', type: 'truefalse', question: 'Умозаключение — вывод.', answer: true, solution: 'Да, вывод.' },
{ id: 'm9', level: 'medium', type: 'input', question: 'Мысль об объекте — ...', answer: 'понятие', solution: 'Понятие.' },
{ id: 'm10', level: 'medium', type: 'choice', question: 'Сколько форм абстрактного мышления?', options: ['1', '2', '3', '4'], answer: '3', solution: 'Три формы.' },
{ id: 'm11', level: 'medium', type: 'truefalse', question: 'Абстрактное мышление — отвлечение.', answer: true, solution: 'Да, отвлечение.' },
{ id: 'm12', level: 'medium', type: 'match', question: 'Сопоставьте:', pairs: [{left:'Понятие',right:'Мысль об объекте'},{left:'Суждение',right:'Связь понятий'},{left:'Умозаключение',right:'Вывод'},{left:'Абстрагирование',right:'Выделение главного'}], solution: 'По формам.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Какая форма мышления самая сложная?', options: ['Понятие', 'Суждение', 'Умозаключение', 'Ощущение'], answer: 'Умозаключение', solution: 'Требует вывода.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте:', items: ['Понятие', 'Суждение', 'Умозаключение'], correct: ['Понятие', 'Суждение', 'Умозаключение'], solution: 'От простого к сложному.' },
{ id: 'h3', level: 'hard', type: 'choice', question: 'Что отличает абстрактное от чувственного?', options: ['Ничем', 'Глубиной', 'Размером', 'Цветом'], answer: 'Глубиной', solution: 'Абстрактное — глубже.' },
{ id: 'h4', level: 'hard', type: 'order', question: 'Расставьте по сложности:', items: ['Ощущение', 'Понятие', 'Суждение', 'Умозаключение'], correct: ['Ощущение', 'Понятие', 'Суждение', 'Умозаключение'], solution: 'От простого к сложному.' },
{ id: 'h5', level: 'hard', type: 'choice', question: 'Главное в абстрактном мышлении:', options: ['Конкретность', 'Глубина', 'Размер', 'Цвет'], answer: 'Глубина', solution: 'Глубина — главное.' },
{ id: 'h6', level: 'hard', type: 'input', question: 'Наука о мышлении — ...', answer: 'логика', solution: 'Логика.' }
]
}
}
]
},

//блок 3

{
title: '§ 8. Понятие как форма мышления',
topics: [
{
id: '6_8_1',
title: 'Понятие. Как образуются понятия',
theory: 'Понятие — мысль, отражающая объекты через их существенные признаки. Объём понятия — какие объекты в него входят. Содержание — какие признаки. Понятия образуются через сравнение, анализ, синтез, обобщение.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Понятие отражает объекты через ...', options: ['Имена', 'Существенные признаки', 'Цвет', 'Размер'], answer: 'Существенные признаки', solution: 'Через главное.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'Объём понятия — какие объекты в него входят.', answer: true, solution: 'Объём — множество объектов.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Признаки, входящие в понятие, — это его ...', answer: 'содержание', solution: 'Содержание — признаки.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Понятие — форма мышления.', answer: true, solution: 'Да, абстрактного.' },
{ id: 'e5', level: 'easy', type: 'choice', question: 'Что такое объём понятия?', options: ['Признаки', 'Объекты', 'Слово', 'Форма'], answer: 'Объекты', solution: 'Объём — какие объекты.' },
{ id: 'e6', level: 'easy', type: 'truefalse', question: 'Содержание — это признаки.', answer: true, solution: 'Да, признаки.' },
{ id: 'e7', level: 'easy', type: 'input', question: 'Мысль об объекте — это ...', answer: 'понятие', solution: 'Понятие.' },
{ id: 'e8', level: 'easy', type: 'choice', question: 'Как образуются понятия?', options: ['Случайно', 'Через анализ и синтез', 'По цвету', 'По размеру'], answer: 'Через анализ и синтез', solution: 'Мыслительные операции.' },
{ id: 'e9', level: 'easy', type: 'truefalse', question: 'Понятие — абстрактная форма.', answer: true, solution: 'Да, абстрактная.' },
{ id: 'e10', level: 'easy', type: 'input', question: 'Совокупность объектов — это ...', answer: 'объём', solution: 'Объём понятия.' },
{ id: 'e11', level: 'easy', type: 'choice', question: 'Что НЕ является понятием?', options: ['Кошка', 'Собака', 'Красный', 'Дом'], answer: 'Красный', solution: 'Красный — свойство, не понятие.' },
{ id: 'e12', level: 'easy', type: 'truefalse', question: 'Понятия можно сравнивать.', answer: true, solution: 'Да, по объёму и содержанию.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите операции:', categories: ['Анализ', 'Синтез', 'Сравнение', 'Обобщение'], items: [{text:'Разделение на части',cat:'Анализ'},{text:'Соединение в целое',cat:'Синтез'},{text:'Нахождение сходств',cat:'Сравнение'},{text:'Выделение общего',cat:'Обобщение'}], solution: 'Анализ — деление, синтез — соединение, сравнение — сходства, обобщение — общее.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Разделение на части — это ...', answer: 'анализ', solution: 'Анализ — разложение.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Что больше: объём «животное» или «кошка»?', options: ['Животное', 'Кошка', 'Одинаковы', 'Нельзя сравнить'], answer: 'Животное', solution: 'Больше объём — меньше содержание.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Чем больше объём, тем меньше содержание.', answer: true, solution: 'Обратная зависимость.' },
{ id: 'm5', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Объём', 'Содержание'], items: [{text:'Все кошки',cat:'Объём'},{text:'Четыре лапы',cat:'Содержание'},{text:'Все животные',cat:'Объём'},{text:'Мурлыканье',cat:'Содержание'}], solution: 'Объекты — объём, признаки — содержание.' },
{ id: 'm6', level: 'medium', type: 'input', question: 'Соединение в целое — это ...', answer: 'синтез', solution: 'Синтез.' },
{ id: 'm7', level: 'medium', type: 'choice', question: 'Что такое обобщение?', options: ['Разделение', 'Выделение общего', 'Соединение', 'Сравнение'], answer: 'Выделение общего', solution: 'Обобщение — общее.' },
{ id: 'm8', level: 'medium', type: 'truefalse', question: 'Понятия образуются через мыслительные операции.', answer: true, solution: 'Да, через анализ, синтез и др.' },
{ id: 'm9', level: 'medium', type: 'input', question: 'Нахождение сходств — это ...', answer: 'сравнение', solution: 'Сравнение.' },
{ id: 'm10', level: 'medium', type: 'choice', question: 'Что НЕ мыслительная операция?', options: ['Анализ', 'Синтез', 'Бег', 'Обобщение'], answer: 'Бег', solution: 'Бег — не операция.' },
{ id: 'm11', level: 'medium', type: 'truefalse', question: 'Объём и содержание связаны.', answer: true, solution: 'Да, обратно пропорциональны.' },
{ id: 'm12', level: 'medium', type: 'match', question: 'Сопоставьте:', pairs: [{left:'Объём',right:'Объекты'},{left:'Содержание',right:'Признаки'},{left:'Анализ',right:'Разделение'},{left:'Синтез',right:'Соединение'}], solution: 'По определениям.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Как образуются понятия?', options: ['Случайно', 'Через анализ и синтез', 'По цвету', 'По размеру'], answer: 'Через анализ и синтез', solution: 'Мыслительные операции.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте:', items: ['Сравнение', 'Анализ', 'Синтез', 'Обобщение'], correct: ['Сравнение', 'Анализ', 'Синтез', 'Обобщение'], solution: 'От сравнения к обобщению.' },
{ id: 'h3', level: 'hard', type: 'choice', question: 'Что отличает объём от содержания?', options: ['Ничем', 'Объекты vs признаки', 'Размером', 'Цветом'], answer: 'Объекты vs признаки', solution: 'Объём — объекты, содержание — признаки.' },
{ id: 'h4', level: 'hard', type: 'order', question: 'Расставьте по объёму:', items: ['Кошка', 'Животное', 'Персидская кошка', 'Существо'], correct: ['Персидская кошка', 'Кошка', 'Животное', 'Существо'], solution: 'От меньшего к большему.' },
{ id: 'h5', level: 'hard', type: 'choice', question: 'Главное в понятии:', options: ['Длина', 'Существенные признаки', 'Цвет', 'Размер'], answer: 'Существенные признаки', solution: 'Существенные признаки.' },
{ id: 'h6', level: 'hard', type: 'input', question: 'Наука о понятиях — ...', answer: 'логика', solution: 'Логика.' }
]
}
},
{
id: '6_8_2',
title: 'Определение понятия',
theory: 'Определение — раскрытие содержания понятия через другие понятия. Структура: определяемое = родовое понятие + видовое отличие. Пример: «Треугольник — геометрическая фигура (род) с тремя сторонами (отличие)».',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Определение раскрывает ...', options: ['Объём', 'Содержание', 'Имя', 'Форму'], answer: 'Содержание', solution: 'Содержание понятия.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'Определение = род + отличие.', answer: true, solution: 'Структура определения.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Ближайший род для «кошка» — ...', answer: 'животное', solution: 'Кошка — животное.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Определение должно быть точным.', answer: true, solution: 'Иначе ошибка.' },
{ id: 'e5', level: 'easy', type: 'choice', question: 'Что такое родовое понятие?', options: ['Вид', 'Общее', 'Частное', 'Имя'], answer: 'Общее', solution: 'Род — общее.' },
{ id: 'e6', level: 'easy', type: 'truefalse', question: 'Видовое отличие — это признак.', answer: true, solution: 'Да, признак.' },
{ id: 'e7', level: 'easy', type: 'input', question: 'Раскрытие содержания — это ...', answer: 'определение', solution: 'Определение.' },
{ id: 'e8', level: 'easy', type: 'choice', question: 'Что НЕ часть определения?', options: ['Род', 'Отличие', 'Цвет', 'Определяемое'], answer: 'Цвет', solution: 'Цвет — не часть.' },
{ id: 'e9', level: 'easy', type: 'truefalse', question: 'Определение должно быть кратким.', answer: true, solution: 'Да, кратким и точным.' },
{ id: 'e10', level: 'easy', type: 'input', question: 'Структура определения: определяемое = ... + отличие.', answer: 'род', solution: 'Род.' },
{ id: 'e11', level: 'easy', type: 'choice', question: 'Что такое видовое отличие?', options: ['Род', 'Признак', 'Имя', 'Форма'], answer: 'Признак', solution: 'Признак, отличающий вид.' },
{ id: 'e12', level: 'easy', type: 'truefalse', question: 'Определение раскрывает смысл.', answer: true, solution: 'Да, смысл.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите части определения:', categories: ['Определяемое', 'Род', 'Видовое отличие'], items: [{text:'Треугольник',cat:'Определяемое'},{text:'Геометрическая фигура',cat:'Род'},{text:'Имеющая три стороны',cat:'Видовое отличие'},{text:'Квадрат',cat:'Определяемое'}], solution: 'Что определяем → род → отличие.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Род для «ученик» — ...', answer: 'человек', solution: 'Ученик — человек.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Какое определение правильное?', options: ['Кошка — это животное, которое мяукает', 'Кошка — это то, что мяукает', 'Кошка — это пушистое', 'Кошка — это маленькое'], answer: 'Кошка — это животное, которое мяукает', solution: 'Род + отличие.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Определение не должно содержать круг.', answer: true, solution: 'Нельзя определять через себя.' },
{ id: 'm5', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Правильные', 'Неправильные'], items: [{text:'Кошка — животное',cat:'Правильные'},{text:'Кошка — это кошка',cat:'Неправильные'},{text:'Собака — животное',cat:'Правильные'},{text:'Собака — это то, что лает',cat:'Неправильные'}], solution: 'По структуре.' },
{ id: 'm6', level: 'medium', type: 'input', question: 'Род для «треугольник» — ...', answer: 'фигура', solution: 'Геометрическая фигура.' },
{ id: 'm7', level: 'medium', type: 'choice', question: 'Что НЕ ошибка в определении?', options: ['Круг', 'Широкое', 'Узкое', 'Точное'], answer: 'Точное', solution: 'Точное — правильное.' },
{ id: 'm8', level: 'medium', type: 'truefalse', question: 'Определение должно быть соразмерным.', answer: true, solution: 'Да, род и вид соразмерны.' },
{ id: 'm9', level: 'medium', type: 'input', question: 'Видовое отличие — это ...', answer: 'признак', solution: 'Признак.' },
{ id: 'm10', level: 'medium', type: 'choice', question: 'Что НЕ часть определения?', options: ['Род', 'Отличие', 'Цвет', 'Определяемое'], answer: 'Цвет', solution: 'Цвет — не часть.' },
{ id: 'm11', level: 'medium', type: 'truefalse', question: 'Определение раскрывает содержание.', answer: true, solution: 'Да, содержание.' },
{ id: 'm12', level: 'medium', type: 'match', question: 'Сопоставьте:', pairs: [{left:'Определяемое',right:'Что определяем'},{left:'Род',right:'Общее'},{left:'Отличие',right:'Признак'},{left:'Определение',right:'Раскрытие'}], solution: 'По частям.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Ошибка «круг в определении»:', options: ['Длинное определение', 'Определяемое через себя', 'Нет рода', 'Нет отличия'], answer: 'Определяемое через себя', solution: 'Например: «Жизнь — это жизненный процесс».' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте:', items: ['Найти род', 'Найти отличие', 'Составить определение', 'Проверить'], correct: ['Найти род', 'Найти отличие', 'Составить определение', 'Проверить'], solution: 'Род → отличие → определение → проверка.' },
{ id: 'h3', level: 'hard', type: 'choice', question: 'Что отличает правильное определение от неправильного?', options: ['Ничем', 'Структурой', 'Длиной', 'Цветом'], answer: 'Структурой', solution: 'Структура — главное.' },
{ id: 'h4', level: 'hard', type: 'order', question: 'Расставьте по сложности:', items: ['Простое определение', 'Сложное', 'Многоуровневое', 'Научное'], correct: ['Простое определение', 'Сложное', 'Многоуровневое', 'Научное'], solution: 'От простого к сложному.' },
{ id: 'h5', level: 'hard', type: 'choice', question: 'Главное в определении:', options: ['Длина', 'Точность', 'Цвет', 'Размер'], answer: 'Точность', solution: 'Точность — главное.' },
{ id: 'h6', level: 'hard', type: 'input', question: 'Наука об определениях — ...', answer: 'логика', solution: 'Логика.' }
]
}
}
]
},
{
title: '§ 9. Информационное моделирование',
topics: [
{
id: '6_9_1',
title: 'Модели объектов и их назначение',
theory: 'Модель — упрощённое подобие объекта, заменяющее его в определённых ситуациях. Назначение: изучение, предсказание, обучение. Примеры: глобус — модель Земли, игрушечная машина — модель автомобиля.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Что такое модель?', options: ['Точная копия', 'Упрощённое подобие', 'Оригинал', 'Чертёж'], answer: 'Упрощённое подобие', solution: 'Модель — упрощение.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'Глобус — модель Земли.', answer: true, solution: 'Да, упрощённая.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Упрощённое подобие объекта — это ...', answer: 'модель', solution: 'Модель.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Модель используется для изучения.', answer: true, solution: 'Да, чтобы понять объект.' },
{ id: 'e5', level: 'easy', type: 'choice', question: 'Что НЕ является моделью?', options: ['Карта', 'Глобус', 'Настоящий дом', 'Чертёж'], answer: 'Настоящий дом', solution: 'Это оригинал.' },
{ id: 'e6', level: 'easy', type: 'truefalse', question: 'Игрушечная машина — модель.', answer: true, solution: 'Да, модель автомобиля.' },
{ id: 'e7', level: 'easy', type: 'input', question: 'Назначение модели — ...', answer: 'изучение', solution: 'Или предсказание, обучение.' },
{ id: 'e8', level: 'easy', type: 'choice', question: 'Что является моделью?', options: ['Настоящий дом', 'Макет дома', 'Дерево', 'Камень'], answer: 'Макет дома', solution: 'Макет — модель.' },
{ id: 'e9', level: 'easy', type: 'truefalse', question: 'Модель проще оригинала.', answer: true, solution: 'Упрощение — суть модели.' },
{ id: 'e10', level: 'easy', type: 'input', question: 'Оригинал модели — это ...', answer: 'объект', solution: 'Объект, который моделируют.' },
{ id: 'e11', level: 'easy', type: 'choice', question: 'Зачем нужны модели?', options: ['Для красоты', 'Для изучения и предсказания', 'Для игры', 'Для украшения'], answer: 'Для изучения и предсказания', solution: 'Изучение и предсказание.' },
{ id: 'e12', level: 'easy', type: 'truefalse', question: 'Модель подобна оригиналу.', answer: true, solution: 'Да, подобна.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Модели', 'Оригиналы'], items: [{text:'Глобус',cat:'Модели'},{text:'Земля',cat:'Оригиналы'},{text:'Игрушечная машина',cat:'Модели'},{text:'Настоящая машина',cat:'Оригиналы'}], solution: 'Глобус и игрушка — модели, Земля и машина — оригиналы.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Назначение модели — ...', answer: 'изучение', solution: 'Или предсказание, обучение.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Что НЕ является моделью?', options: ['Карта', 'Глобус', 'Настоящий дом', 'Чертёж'], answer: 'Настоящий дом', solution: 'Это оригинал.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Модель проще оригинала.', answer: true, solution: 'Упрощение — суть модели.' },
{ id: 'm5', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Материальные', 'Информационные'], items: [{text:'Глобус',cat:'Материальные'},{text:'Формула',cat:'Информационные'},{text:'Макет',cat:'Материальные'},{text:'Схема',cat:'Информационные'}], solution: 'По типу.' },
{ id: 'm6', level: 'medium', type: 'input', question: 'Упрощённое подобие — это ...', answer: 'модель', solution: 'Модель.' },
{ id: 'm7', level: 'medium', type: 'choice', question: 'Какая модель лучше для прогноза погоды?', options: ['Словесная', 'Математическая', 'Графическая', 'Табличная'], answer: 'Математическая', solution: 'Точные расчёты.' },
{ id: 'm8', level: 'medium', type: 'truefalse', question: 'Выбор модели зависит от цели.', answer: true, solution: 'Для каждой цели своя.' },
{ id: 'm9', level: 'medium', type: 'input', question: 'Оригинал модели — ...', answer: 'объект', solution: 'Объект.' },
{ id: 'm10', level: 'medium', type: 'choice', question: 'Что НЕ назначение модели?', options: ['Изучение', 'Предсказание', 'Обучение', 'Украшение'], answer: 'Украшение', solution: 'Украшение — не назначение.' },
{ id: 'm11', level: 'medium', type: 'truefalse', question: 'Модель может быть материальной и информационной.', answer: true, solution: 'Да, два типа.' },
{ id: 'm12', level: 'medium', type: 'match', question: 'Сопоставьте:', pairs: [{left:'Глобус',right:'Модель Земли'},{left:'Формула',right:'Математическая модель'},{left:'Схема',right:'Графическая модель'},{left:'Макет',right:'Материальная модель'}], solution: 'По типам.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Главное свойство модели:', options: ['Точность', 'Подобие при упрощении', 'Красота', 'Размер'], answer: 'Подобие при упрощении', solution: 'Подобие + упрощение.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте:', items: ['Определить цель', 'Выбрать объект', 'Создать модель', 'Использовать'], correct: ['Определить цель', 'Выбрать объект', 'Создать модель', 'Использовать'], solution: 'Цель → объект → модель → использование.' },
{ id: 'h3', level: 'hard', type: 'choice', question: 'Что отличает модель от оригинала?', options: ['Ничем', 'Упрощением', 'Размером', 'Цветом'], answer: 'Упрощением', solution: 'Упрощение — главное.' },
{ id: 'h4', level: 'hard', type: 'order', question: 'Расставьте по точности:', items: ['Словесная', 'Графическая', 'Математическая', 'Компьютерная'], correct: ['Словесная', 'Графическая', 'Математическая', 'Компьютерная'], solution: 'От менее точной к более.' },
{ id: 'h5', level: 'hard', type: 'choice', question: 'Главное в модели:', options: ['Красота', 'Подобие', 'Размер', 'Цвет'], answer: 'Подобие', solution: 'Подобие — главное.' },
{ id: 'h6', level: 'hard', type: 'input', question: 'Наука о моделях — ...', answer: 'моделирование', solution: 'Моделирование.' }
]
}
},
{
id: '6_9_2',
title: 'Разнообразие информационных моделей',
theory: 'Информационные модели описывают объекты знаками (слова, числа, схемы). Виды: словесные (описания), математические (формулы), табличные, графические (рисунки, схемы). Выбор зависит от цели.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Модель в виде описания — ...', options: ['Математическая', 'Словесная', 'Табличная', 'Графическая'], answer: 'Словесная', solution: 'Словесное описание.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'Формула — математическая модель.', answer: true, solution: 'Да, в виде формулы.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Модель в виде таблицы — ...', answer: 'табличная', solution: 'Табличная модель.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Схема — графическая модель.', answer: true, solution: 'Графическое представление.' },
{ id: 'e5', level: 'easy', type: 'choice', question: 'Какая модель самая точная?', options: ['Словесная', 'Математическая', 'Графическая', 'Табличная'], answer: 'Математическая', solution: 'Формулы точны.' },
{ id: 'e6', level: 'easy', type: 'truefalse', question: 'Рисунок — графическая модель.', answer: true, solution: 'Да, графическая.' },
{ id: 'e7', level: 'easy', type: 'input', question: 'Модель на языке математики — ...', answer: 'математическая', solution: 'Математическая.' },
{ id: 'e8', level: 'easy', type: 'choice', question: 'Что НЕ вид информационной модели?', options: ['Словесная', 'Математическая', 'Деревянная', 'Графическая'], answer: 'Деревянная', solution: 'Деревянная — материальная.' },
{ id: 'e9', level: 'easy', type: 'truefalse', question: 'Таблица — информационная модель.', answer: true, solution: 'Да, табличная.' },
{ id: 'e10', level: 'easy', type: 'input', question: 'Модель в виде описания — ...', answer: 'словесная', solution: 'Словесная.' },
{ id: 'e11', level: 'easy', type: 'choice', question: 'Сколько видов информационных моделей?', options: ['2', '3', '4', 'Много'], answer: '4', solution: 'Словесная, математическая, табличная, графическая.' },
{ id: 'e12', level: 'easy', type: 'truefalse', question: 'Выбор модели зависит от цели.', answer: true, solution: 'Да, от цели.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите модели:', categories: ['Словесные', 'Математические', 'Табличные', 'Графические'], items: [{text:'Описание',cat:'Словесные'},{text:'Формула',cat:'Математические'},{text:'Расписание',cat:'Табличные'},{text:'Чертёж',cat:'Графические'}], solution: 'По форме представления.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Модель в виде формулы — ...', answer: 'математическая', solution: 'Математическая модель.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Какая модель лучше для прогноза погоды?', options: ['Словесная', 'Математическая', 'Графическая', 'Табличная'], answer: 'Математическая', solution: 'Точные расчёты.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Выбор модели зависит от цели.', answer: true, solution: 'Для каждой цели своя.' },
{ id: 'm5', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Точные', 'Приблизительные'], items: [{text:'Формула',cat:'Точные'},{text:'Описание',cat:'Приблизительные'},{text:'Уравнение',cat:'Точные'},{text:'Рассказ',cat:'Приблизительные'}], solution: 'По точности.' },
{ id: 'm6', level: 'medium', type: 'input', question: 'Модель в виде схемы — ...', answer: 'графическая', solution: 'Графическая.' },
{ id: 'm7', level: 'medium', type: 'choice', question: 'Что НЕ вид информационной модели?', options: ['Словесная', 'Математическая', 'Деревянная', 'Графическая'], answer: 'Деревянная', solution: 'Деревянная — материальная.' },
{ id: 'm8', level: 'medium', type: 'truefalse', question: 'Математическая модель точна.', answer: true, solution: 'Да, точна.' },
{ id: 'm9', level: 'medium', type: 'input', question: 'Модель в виде таблицы — ...', answer: 'табличная', solution: 'Табличная.' },
{ id: 'm10', level: 'medium', type: 'choice', question: 'Какая модель самая наглядная?', options: ['Словесная', 'Математическая', 'Графическая', 'Табличная'], answer: 'Графическая', solution: 'Графическая — наглядная.' },
{ id: 'm11', level: 'medium', type: 'truefalse', question: 'Словесная модель может быть неточной.', answer: true, solution: 'Да, зависит от описания.' },
{ id: 'm12', level: 'medium', type: 'match', question: 'Сопоставьте:', pairs: [{left:'Словесная',right:'Описание'},{left:'Математическая',right:'Формула'},{left:'Табличная',right:'Таблица'},{left:'Графическая',right:'Схема'}], solution: 'По формам.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Какая модель самая точная?', options: ['Словесная', 'Математическая', 'Графическая', 'Табличная'], answer: 'Математическая', solution: 'Формулы точны.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте по сложности:', items: ['Словесная', 'Графическая', 'Табличная', 'Математическая'], correct: ['Словесная', 'Графическая', 'Табличная', 'Математическая'], solution: 'От простой к сложной.' },
{ id: 'h3', level: 'hard', type: 'choice', question: 'Что отличает информационную модель от материальной?', options: ['Ничем', 'Знаковой формой', 'Размером', 'Цветом'], answer: 'Знаковой формой', solution: 'Информационная — знаковая.' },
{ id: 'h4', level: 'hard', type: 'order', question: 'Расставьте по точности:', items: ['Словесная', 'Графическая', 'Табличная', 'Математическая'], correct: ['Словесная', 'Графическая', 'Табличная', 'Математическая'], solution: 'От менее точной к более.' },
{ id: 'h5', level: 'hard', type: 'choice', question: 'Главное в информационной модели:', options: ['Красота', 'Знаковость', 'Размер', 'Цвет'], answer: 'Знаковость', solution: 'Знаковость — главное.' },
{ id: 'h6', level: 'hard', type: 'input', question: 'Наука о моделях — ...', answer: 'моделирование', solution: 'Моделирование.' }
]
}
}
]
},
{
title: '§ 10. Знаковые информационные модели',
topics: [
{
id: '6_10_1',
title: 'Словесные описания',
theory: 'Словесные модели — описания на естественном языке. Виды: художественные (литература), научные (статьи), деловые (документы). Точность зависит от языка. Научные требуют точных терминов.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Модель на естественном языке — ...', options: ['Математическая', 'Словесная', 'Графическая', 'Табличная'], answer: 'Словесная', solution: 'Словесная.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'Сказка — словесная модель.', answer: true, solution: 'Художественное описание.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Описание в статье — ... модель.', answer: 'научная', solution: 'Научное описание.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Художественные описания образны.', answer: true, solution: 'Используют метафоры.' },
{ id: 'e5', level: 'easy', type: 'choice', question: 'Какое описание самое точное?', options: ['Художественное', 'Научное', 'Разговорное', 'Поэтическое'], answer: 'Научное', solution: 'Термины и факты.' },
{ id: 'e6', level: 'easy', type: 'truefalse', question: 'Деловые описания формальны.', answer: true, solution: 'Строгий стиль.' },
{ id: 'e7', level: 'easy', type: 'input', question: 'Описание в рассказе — ... модель.', answer: 'художественная', solution: 'Художественная.' },
{ id: 'e8', level: 'easy', type: 'choice', question: 'Что НЕ вид словесной модели?', options: ['Художественная', 'Научная', 'Математическая', 'Деловая'], answer: 'Математическая', solution: 'Математическая — не словесная.' },
{ id: 'e9', level: 'easy', type: 'truefalse', question: 'Научные описания требуют терминов.', answer: true, solution: 'Да, точных терминов.' },
{ id: 'e10', level: 'easy', type: 'input', question: 'Описание в заявлении — ... модель.', answer: 'деловая', solution: 'Деловая.' },
{ id: 'e11', level: 'easy', type: 'choice', question: 'Сколько видов словесных моделей?', options: ['2', '3', '4', 'Много'], answer: '3', solution: 'Художественная, научная, деловая.' },
{ id: 'e12', level: 'easy', type: 'truefalse', question: 'Словесная модель — на языке.', answer: true, solution: 'Да, на естественном языке.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Художественные', 'Научные', 'Деловые'], items: [{text:'Сказка',cat:'Художественные'},{text:'Учебник',cat:'Научные'},{text:'Заявление',cat:'Деловые'},{text:'Рассказ',cat:'Художественные'}], solution: 'По стилю.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Точные термины нужны в ... описаниях.', answer: 'научных', solution: 'Научный стиль.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Какое описание самое точное?', options: ['Художественное', 'Научное', 'Разговорное', 'Поэтическое'], answer: 'Научное', solution: 'Термины и факты.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Деловые описания формальны.', answer: true, solution: 'Строгий стиль.' },
{ id: 'm5', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Точные', 'Образные'], items: [{text:'Научная статья',cat:'Точные'},{text:'Стихотворение',cat:'Образные'},{text:'Инструкция',cat:'Точные'},{text:'Рассказ',cat:'Образные'}], solution: 'По точности.' },
{ id: 'm6', level: 'medium', type: 'input', question: 'Модель на естественном языке — ...', answer: 'словесная', solution: 'Словесная.' },
{ id: 'm7', level: 'medium', type: 'choice', question: 'Что НЕ вид словесной модели?', options: ['Художественная', 'Научная', 'Математическая', 'Деловая'], answer: 'Математическая', solution: 'Математическая — не словесная.' },
{ id: 'm8', level: 'medium', type: 'truefalse', question: 'Научные описания требуют терминов.', answer: true, solution: 'Да, точных терминов.' },
{ id: 'm9', level: 'medium', type: 'input', question: 'Описание в заявлении — ... модель.', answer: 'деловая', solution: 'Деловая.' },
{ id: 'm10', level: 'medium', type: 'choice', question: 'Сколько видов словесных моделей?', options: ['2', '3', '4', 'Много'], answer: '3', solution: 'Художественная, научная, деловая.' },
{ id: 'm11', level: 'medium', type: 'truefalse', question: 'Словесная модель — на языке.', answer: true, solution: 'Да, на естественном языке.' },
{ id: 'm12', level: 'medium', type: 'match', question: 'Сопоставьте:', pairs: [{left:'Художественная',right:'Образная'},{left:'Научная',right:'Точная'},{left:'Деловая',right:'Формальная'},{left:'Словесная',right:'На языке'}], solution: 'По стилям.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Главное требование к научному описанию:', options: ['Красота', 'Точность', 'Длина', 'Образность'], answer: 'Точность', solution: 'Научная точность.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте по точности:', items: ['Разговорное', 'Художественное', 'Деловое', 'Научное'], correct: ['Разговорное', 'Художественное', 'Деловое', 'Научное'], solution: 'От неточного к точному.' },
{ id: 'h3', level: 'hard', type: 'choice', question: 'Что отличает научное описание от художественного?', options: ['Ничем', 'Точностью', 'Длиной', 'Цветом'], answer: 'Точностью', solution: 'Научное — точное.' },
{ id: 'h4', level: 'hard', type: 'order', question: 'Расставьте по образности:', items: ['Научное', 'Деловое', 'Художественное', 'Поэтическое'], correct: ['Научное', 'Деловое', 'Художественное', 'Поэтическое'], solution: 'От менее образного к более.' },
{ id: 'h5', level: 'hard', type: 'choice', question: 'Главное в словесной модели:', options: ['Длина', 'Язык', 'Цвет', 'Размер'], answer: 'Язык', solution: 'Язык — главное.' },
{ id: 'h6', level: 'hard', type: 'input', question: 'Модель на естественном языке — ...', answer: 'словесная', solution: 'Словесная.' }
]
}
},
{
id: '6_10_2',
title: 'Математические модели',
theory: 'Математические модели — описание на языке математики (формулы, уравнения, неравенства). Точны, позволяют делать расчёты и прогнозы. Пример: F = ma — модель движения.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Формула — это ... модель.', options: ['Словесная', 'Математическая', 'Графическая', 'Табличная'], answer: 'Математическая', solution: 'Математическая.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'F = ma — математическая модель.', answer: true, solution: 'Да, формула.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Модель на языке математики — ...', answer: 'математическая', solution: 'Математическая.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Математические модели точны.', answer: true, solution: 'Точные расчёты.' },
{ id: 'e5', level: 'easy', type: 'choice', question: 'Что можно делать с математической моделью?', options: ['Только читать', 'Делать расчёты', 'Только рисовать', 'Только описывать'], answer: 'Делать расчёты', solution: 'Главное преимущество.' },
{ id: 'e6', level: 'easy', type: 'truefalse', question: 'Уравнение — математическая модель.', answer: true, solution: 'Да, модель.' },
{ id: 'e7', level: 'easy', type: 'input', question: 'F = ma — это ...', answer: 'формула', solution: 'Формула.' },
{ id: 'e8', level: 'easy', type: 'choice', question: 'Что НЕ математическая модель?', options: ['Формула', 'Уравнение', 'Рассказ', 'Неравенство'], answer: 'Рассказ', solution: 'Рассказ — словесная.' },
{ id: 'e9', level: 'easy', type: 'truefalse', question: 'Математическая модель позволяет прогнозировать.', answer: true, solution: 'Да, через расчёты.' },
{ id: 'e10', level: 'easy', type: 'input', question: 'Модель в виде формулы — ...', answer: 'математическая', solution: 'Математическая.' },
{ id: 'e11', level: 'easy', type: 'choice', question: 'Главное преимущество математической модели:', options: ['Красота', 'Точность и расчёты', 'Простота', 'Длина'], answer: 'Точность и расчёты', solution: 'Математика точна.' },
{ id: 'e12', level: 'easy', type: 'truefalse', question: 'Неравенство — математическая модель.', answer: true, solution: 'Да, модель.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Формулы', 'Уравнения', 'Неравенства'], items: [{text:'S = vt',cat:'Формулы'},{text:'x + 2 = 5',cat:'Уравнения'},{text:'x > 3',cat:'Неравенства'},{text:'A = πr²',cat:'Формулы'}], solution: 'По виду записи.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Модель, позволяющая делать расчёты, — ...', answer: 'математическая', solution: 'Математическая.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Что можно делать с математической моделью?', options: ['Только читать', 'Делать расчёты', 'Только рисовать', 'Только описывать'], answer: 'Делать расчёты', solution: 'Главное преимущество.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Математическая модель позволяет прогнозировать.', answer: true, solution: 'Да, через расчёты.' },
{ id: 'm5', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Линейные', 'Нелинейные'], items: [{text:'y = 2x',cat:'Линейные'},{text:'y = x²',cat:'Нелинейные'},{text:'y = 3x + 1',cat:'Линейные'},{text:'y = sin(x)',cat:'Нелинейные'}], solution: 'По типу.' },
{ id: 'm6', level: 'medium', type: 'input', question: 'Формула — это ...', answer: 'правило', solution: 'Формула — правило вычисления.' },
{ id: 'm7', level: 'medium', type: 'choice', question: 'Что НЕ математическая модель?', options: ['Формула', 'Уравнение', 'Рассказ', 'Неравенство'], answer: 'Рассказ', solution: 'Рассказ — словесная.' },
{ id: 'm8', level: 'medium', type: 'truefalse', question: 'Уравнение — математическая модель.', answer: true, solution: 'Да, модель.' },
{ id: 'm9', level: 'medium', type: 'input', question: 'F = ma — это ...', answer: 'формула', solution: 'Формула.' },
{ id: 'm10', level: 'medium', type: 'choice', question: 'Главное преимущество математической модели:', options: ['Красота', 'Точность и расчёты', 'Простота', 'Длина'], answer: 'Точность и расчёты', solution: 'Математика точна.' },
{ id: 'm11', level: 'medium', type: 'truefalse', question: 'Неравенство — математическая модель.', answer: true, solution: 'Да, модель.' },
{ id: 'm12', level: 'medium', type: 'match', question: 'Сопоставьте:', pairs: [{left:'Формула',right:'Правило'},{left:'Уравнение',right:'Равенство'},{left:'Неравенство',right:'Сравнение'},{left:'Математическая',right:'Точная'}], solution: 'По видам.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Главное преимущество математической модели:', options: ['Красота', 'Точность и расчёты', 'Простота', 'Длина'], answer: 'Точность и расчёты', solution: 'Математика точна.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте:', items: ['Определить переменные', 'Составить формулу', 'Проверить', 'Применить'], correct: ['Определить переменные', 'Составить формулу', 'Проверить', 'Применить'], solution: 'Переменные → формула → проверка → применение.' },
{ id: 'h3', level: 'hard', type: 'choice', question: 'Что отличает математическую модель от словесной?', options: ['Ничем', 'Точностью', 'Длиной', 'Цветом'], answer: 'Точностью', solution: 'Математическая — точная.' },
{ id: 'h4', level: 'hard', type: 'order', question: 'Расставьте по сложности:', items: ['Простая формула', 'Уравнение', 'Система уравнений', 'Дифференциальное'], correct: ['Простая формула', 'Уравнение', 'Система уравнений', 'Дифференциальное'], solution: 'От простого к сложному.' },
{ id: 'h5', level: 'hard', type: 'choice', question: 'Главное в математической модели:', options: ['Красота', 'Точность', 'Длина', 'Цвет'], answer: 'Точность', solution: 'Точность — главное.' },
{ id: 'h6', level: 'hard', type: 'input', question: 'Модель на языке математики — ...', answer: 'математическая', solution: 'Математическая.' }
]
}
}
]
},

//блок 4

{
title: '§ 11. Табличные информационные модели',
topics: [
{
id: '6_11_1',
title: 'Правила оформления таблиц',
theory: 'Таблица — модель в виде строк и столбцов. Элементы: заголовок, строки, столбцы, ячейки. Правила: чёткий заголовок, подписи строк и столбцов, единицы измерения, аккуратное заполнение.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Пересечение строки и столбца — ...', options: ['Заголовок', 'Ячейка', 'Строка', 'Столбец'], answer: 'Ячейка', solution: 'Ячейка.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'Таблица имеет заголовок.', answer: true, solution: 'Обязательный элемент.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Горизонтальная часть таблицы — ...', answer: 'строка', solution: 'Строка.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Вертикальная часть — столбец.', answer: true, solution: 'Столбец.' },
{ id: 'e5', level: 'easy', type: 'choice', question: 'Что обязательно в таблице?', options: ['Цвет', 'Заголовок', 'Рамка', 'Шрифт'], answer: 'Заголовок', solution: 'Без заголовка — не таблица.' },
{ id: 'e6', level: 'easy', type: 'truefalse', question: 'Таблицу нужно аккуратно оформлять.', answer: true, solution: 'Для удобства.' },
{ id: 'e7', level: 'easy', type: 'input', question: 'Верхняя часть таблицы с названиями — ...', answer: 'шапка', solution: 'Шапка таблицы.' },
{ id: 'e8', level: 'easy', type: 'choice', question: 'Что НЕ элемент таблицы?', options: ['Ячейка', 'Строка', 'Абзац', 'Столбец'], answer: 'Абзац', solution: 'Абзац — элемент текста.' },
{ id: 'e9', level: 'easy', type: 'truefalse', question: 'В ячейке могут быть числа.', answer: true, solution: 'Да, любые данные.' },
{ id: 'e10', level: 'easy', type: 'input', question: 'Единицы измерения указывают в ...', answer: 'заголовке', solution: 'В заголовке столбца или строки.' },
{ id: 'e11', level: 'easy', type: 'choice', question: 'Главное правило таблицы:', options: ['Красота', 'Читаемость', 'Размер', 'Цвет'], answer: 'Читаемость', solution: 'Должна быть понятна.' },
{ id: 'e12', level: 'easy', type: 'truefalse', question: 'Пустая ячейка допустима.', answer: true, solution: 'Да, если данных нет.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите элементы:', categories: ['Обязательные', 'Желательные'], items: [{text:'Заголовок',cat:'Обязательные'},{text:'Подписи строк',cat:'Обязательные'},{text:'Цвет фона',cat:'Желательные'},{text:'Единицы измерения',cat:'Желательные'}], solution: 'Без обязательных — не таблица.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Верхняя часть таблицы — ...', answer: 'заголовок', solution: 'Заголовок таблицы.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Что обязательно в таблице?', options: ['Цвет', 'Заголовок', 'Рамка', 'Шрифт'], answer: 'Заголовок', solution: 'Без заголовка — не таблица.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Таблицу нужно аккуратно оформлять.', answer: true, solution: 'Для удобства.' },
{ id: 'm5', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Структура', 'Оформление'], items: [{text:'Количество строк',cat:'Структура'},{text:'Цвет ячеек',cat:'Оформление'},{text:'Названия столбцов',cat:'Структура'},{text:'Шрифт',cat:'Оформление'}], solution: 'По типу.' },
{ id: 'm6', level: 'medium', type: 'input', question: 'Минимальная часть таблицы — ...', answer: 'ячейка', solution: 'Ячейка.' },
{ id: 'm7', level: 'medium', type: 'choice', question: 'Что НЕ элемент таблицы?', options: ['Ячейка', 'Строка', 'Абзац', 'Столбец'], answer: 'Абзац', solution: 'Абзац — элемент текста.' },
{ id: 'm8', level: 'medium', type: 'truefalse', question: 'Пустая ячейка допустима.', answer: true, solution: 'Да, если данных нет.' },
{ id: 'm9', level: 'medium', type: 'input', question: 'Единицы измерения указывают в ...', answer: 'заголовке', solution: 'В заголовке.' },
{ id: 'm10', level: 'medium', type: 'choice', question: 'Главное правило таблицы:', options: ['Красота', 'Читаемость', 'Размер', 'Цвет'], answer: 'Читаемость', solution: 'Должна быть понятна.' },
{ id: 'm11', level: 'medium', type: 'truefalse', question: 'Таблица может быть без рамок.', answer: true, solution: 'Да, но с разделителями.' },
{ id: 'm12', level: 'medium', type: 'match', question: 'Сопоставьте:', pairs: [{left:'Строка',right:'Горизонталь'},{left:'Столбец',right:'Вертикаль'},{left:'Ячейка',right:'Пересечение'},{left:'Заголовок',right:'Название'}], solution: 'По элементам.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Главное правило таблицы:', options: ['Красота', 'Читаемость', 'Размер', 'Цвет'], answer: 'Читаемость', solution: 'Должна быть понятна.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте:', items: ['Определить структуру', 'Создать заголовок', 'Заполнить ячейки', 'Проверить'], correct: ['Определить структуру', 'Создать заголовок', 'Заполнить ячейки', 'Проверить'], solution: 'Структура → заголовок → данные → проверка.' },
{ id: 'h3', level: 'hard', type: 'choice', question: 'Что ухудшает читаемость таблицы?', options: ['Чёткие границы', 'Пестрый фон', 'Выравнивание', 'Заголовки'], answer: 'Пестрый фон', solution: 'Пестрый фон мешает.' },
{ id: 'h4', level: 'hard', type: 'order', question: 'Расставьте по важности:', items: ['Данные', 'Заголовок', 'Цвет', 'Шрифт'], correct: ['Данные', 'Заголовок', 'Шрифт', 'Цвет'], solution: 'От главного к второстепенному.' },
{ id: 'h5', level: 'hard', type: 'choice', question: 'Зачем нужны единицы измерения?', options: ['Для красоты', 'Для понимания данных', 'Для цвета', 'Для размера'], answer: 'Для понимания данных', solution: 'Чтобы знать, что означают числа.' },
{ id: 'h6', level: 'hard', type: 'input', question: 'Наука о таблицах — ...', answer: 'табулирование', solution: 'Табулирование.' }
]
}
},
{
id: '6_11_2',
title: 'Таблицы «объекты-свойства» и «объекты-объекты»',
theory: 'Таблица «объекты-свойства» (ОС): в строках — объекты, в столбцах — их свойства. Таблица «объекты-объекты» (ООО): показывает связи между объектами. Вычислительные таблицы содержат формулы.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Таблица, где строки — объекты, столбцы — свойства, — это ...', options: ['ООО', 'ОС', 'Вычислительная', 'Простая'], answer: 'ОС', solution: 'Объекты-свойства.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'Таблица связей — ООО.', answer: true, solution: 'Объекты-объекты.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Таблица с формулами — ...', answer: 'вычислительная', solution: 'Вычислительная.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'В таблице ОС в ячейках — значения свойств.', answer: true, solution: 'Свойства объектов.' },
{ id: 'e5', level: 'easy', type: 'choice', question: 'Таблица расстояний между городами — это ...', options: ['ОС', 'ООО', 'Вычислительная', 'Простая'], answer: 'ООО', solution: 'Связи между объектами.' },
{ id: 'e6', level: 'easy', type: 'truefalse', question: 'Таблица успеваемости — это ОС.', answer: true, solution: 'Ученики — объекты, предметы — свойства.' },
{ id: 'e7', level: 'easy', type: 'input', question: 'Таблица, где и строки, и столбцы — объекты, — ...', answer: 'ООО', solution: 'Объекты-объекты.' },
{ id: 'e8', level: 'easy', type: 'choice', question: 'Что НЕ тип таблицы?', options: ['ОС', 'ООО', 'Вычислительная', 'Круговая'], answer: 'Круговая', solution: 'Круговая — диаграмма.' },
{ id: 'e9', level: 'easy', type: 'truefalse', question: 'Таблица умножения — вычислительная.', answer: true, solution: 'Содержит результаты вычислений.' },
{ id: 'e10', level: 'easy', type: 'input', question: 'Свойства объектов в таблице — это ...', answer: 'ОС', solution: 'Объекты-свойства.' },
{ id: 'e11', level: 'easy', type: 'choice', question: 'Какая таблица для сравнения свойств?', options: ['ООО', 'ОС', 'Вычислительная', 'Простая'], answer: 'ОС', solution: 'ОС — для свойств.' },
{ id: 'e12', level: 'easy', type: 'truefalse', question: 'В таблице ООО диагональ часто заполнена прочерками.', answer: true, solution: 'Объект не связан сам с собой.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите таблицы:', categories: ['ОС', 'ООО', 'Вычислительные'], items: [{text:'Ученик — рост — вес',cat:'ОС'},{text:'Города — расстояния',cat:'ООО'},{text:'Таблица умножения',cat:'Вычислительные'},{text:'Товар — цена',cat:'ОС'}], solution: 'По структуре.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Таблица связей между объектами — ...', answer: 'ООО', solution: 'Объекты-объекты.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Какая таблица для сравнения свойств?', options: ['ООО', 'ОС', 'Вычислительная', 'Простая'], answer: 'ОС', solution: 'ОС — для свойств.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Таблица умножения — вычислительная.', answer: true, solution: 'Содержит результаты вычислений.' },
{ id: 'm5', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['ОС', 'ООО'], items: [{text:'Расписание уроков',cat:'ОС'},{text:'Схема дорог',cat:'ООО'},{text:'Характеристики телефонов',cat:'ОС'},{text:'Матрица смежности',cat:'ООО'}], solution: 'По типу связей.' },
{ id: 'm6', level: 'medium', type: 'input', question: 'Таблица, содержащая формулы, — ...', answer: 'вычислительная', solution: 'Вычислительная.' },
{ id: 'm7', level: 'medium', type: 'choice', question: 'Что НЕ тип таблицы?', options: ['ОС', 'ООО', 'Вычислительная', 'Круговая'], answer: 'Круговая', solution: 'Круговая — диаграмма.' },
{ id: 'm8', level: 'medium', type: 'truefalse', question: 'В таблице ООО диагональ часто заполнена прочерками.', answer: true, solution: 'Объект не связан сам с собой.' },
{ id: 'm9', level: 'medium', type: 'input', question: 'Свойства объектов в таблице — это ...', answer: 'ОС', solution: 'Объекты-свойства.' },
{ id: 'm10', level: 'medium', type: 'choice', question: 'Таблица расстояний между городами — это ...', options: ['ОС', 'ООО', 'Вычислительная', 'Простая'], answer: 'ООО', solution: 'Связи между объектами.' },
{ id: 'm11', level: 'medium', type: 'truefalse', question: 'Таблица успеваемости — это ОС.', answer: true, solution: 'Ученики — объекты, предметы — свойства.' },
{ id: 'm12', level: 'medium', type: 'match', question: 'Сопоставьте:', pairs: [{left:'ОС',right:'Объекты и свойства'},{left:'ООО',right:'Связи объектов'},{left:'Вычислительная',right:'Формулы'},{left:'Ячейка',right:'Пересечение'}], solution: 'По типам.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Какая таблица для задачи о расстояниях?', options: ['ОС', 'ООО', 'Вычислительная', 'Простая'], answer: 'ООО', solution: 'Связи между объектами.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте:', items: ['Определить объекты', 'Выбрать тип таблицы', 'Создать структуру', 'Заполнить'], correct: ['Определить объекты', 'Выбрать тип таблицы', 'Создать структуру', 'Заполнить'], solution: 'Объекты → тип → структура → данные.' },
{ id: 'h3', level: 'hard', type: 'choice', question: 'Что отличает ОС от ООО?', options: ['Ничем', 'Структурой строк и столбцов', 'Размером', 'Цветом'], answer: 'Структурой строк и столбцов', solution: 'В ОС столбцы — свойства, в ООО — объекты.' },
{ id: 'h4', level: 'hard', type: 'order', question: 'Расставьте по сложности:', items: ['Простая таблица', 'ОС', 'ООО', 'Вычислительная'], correct: ['Простая таблица', 'ОС', 'ООО', 'Вычислительная'], solution: 'От простой к сложной.' },
{ id: 'h5', level: 'hard', type: 'choice', question: 'Главное в таблице ОС:', options: ['Красота', 'Описание свойств', 'Размер', 'Цвет'], answer: 'Описание свойств', solution: 'Свойства объектов.' },
{ id: 'h6', level: 'hard', type: 'input', question: 'Таблица, где строки и столбцы — одни и те же объекты, — ...', answer: 'ООО', solution: 'Объекты-объекты.' }
]
}
},
{
id: '6_11_3',
title: 'Решение логических задач с помощью таблиц',
theory: 'Таблицы помогают решать логические задачи. Метод: ставим «+» или «-» в ячейках, исключаем невозможное. Если в строке есть «+», в остальных «-». Аналогично для столбцов.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Что ставят в ячейках?', options: ['Только числа', 'Плюсы и минусы', 'Буквы', 'Ничего'], answer: 'Плюсы и минусы', solution: '«+» и «-».' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'Если в строке «+», в остальных «-».', answer: true, solution: 'Одно соответствие.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Метод решения — ...', answer: 'исключение', solution: 'Исключаем невозможное.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Таблицы помогают решать логические задачи.', answer: true, solution: 'Удобный метод.' },
{ id: 'e5', level: 'easy', type: 'choice', question: 'Сколько плюсов может быть в строке?', options: ['0', '1', '2', 'Сколько угодно'], answer: '1', solution: 'Одно соответствие.' },
{ id: 'e6', level: 'easy', type: 'truefalse', question: 'Минус означает невозможность.', answer: true, solution: 'Да, исключение.' },
{ id: 'e7', level: 'easy', type: 'input', question: 'Если в строке уже «+», остальные — ...', answer: '-', solution: 'Минусы.' },
{ id: 'e8', level: 'easy', type: 'choice', question: 'Что такое логическая задача?', options: ['Математическая', 'Требующая рассуждений', 'Графическая', 'Звуковая'], answer: 'Требующая рассуждений', solution: 'Логика — рассуждения.' },
{ id: 'e9', level: 'easy', type: 'truefalse', question: 'Табличный метод — метод исключения.', answer: true, solution: 'Да, исключаем.' },
{ id: 'e10', level: 'easy', type: 'input', question: 'В логических задачах ставят «+» или ...', answer: 'минус', solution: 'Плюс или минус.' },
{ id: 'e11', level: 'easy', type: 'choice', question: 'Что помогает в решении?', options: ['Красота', 'Таблица', 'Размер', 'Цвет'], answer: 'Таблица', solution: 'Таблица наглядно.' },
{ id: 'e12', level: 'easy', type: 'truefalse', question: 'В столбце тоже один плюс.', answer: true, solution: 'Да, одно соответствие.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'choice', question: 'Какой метод используют в табличных задачах?', options: ['Угадывание', 'Исключение', 'Подсчёт', 'Измерение'], answer: 'Исключение', solution: 'Исключаем невозможное.' },
{ id: 'm2', level: 'medium', type: 'truefalse', question: 'Если в строке уже есть «+», в других ячейках будет «-».', answer: true, solution: 'Одно соответствие — один плюс.' },
{ id: 'm3', level: 'medium', type: 'input', question: 'Табличный метод решения задач основан на ...', answer: 'исключении', solution: 'Исключаем неверные варианты.' },
{ id: 'm4', level: 'medium', type: 'choice', question: 'Что такое логическая задача?', options: ['Математическая', 'Требующая рассуждений', 'Графическая', 'Звуковая'], answer: 'Требующая рассуждений', solution: 'Логика — рассуждения.' },
{ id: 'm5', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Возможно', 'Исключено'], items: [{text:'Плюс',cat:'Возможно'},{text:'Минус',cat:'Исключено'},{text:'Один плюс в строке',cat:'Возможно'},{text:'Два плюса в строке',cat:'Исключено'}], solution: 'Плюс — да, минус — нет.' },
{ id: 'm6', level: 'medium', type: 'input', question: 'Если в строке уже «+», остальные — ...', answer: '-', solution: 'Минусы.' },
{ id: 'm7', level: 'medium', type: 'choice', question: 'Сколько плюсов в строке?', options: ['0', '1', '2', 'Сколько угодно'], answer: '1', solution: 'Одно соответствие.' },
{ id: 'm8', level: 'medium', type: 'truefalse', question: 'Табличный метод — метод исключения.', answer: true, solution: 'Да, исключаем.' },
{ id: 'm9', level: 'medium', type: 'input', question: 'Логическая задача требует ...', answer: 'рассуждений', solution: 'Рассуждений.' },
{ id: 'm10', level: 'medium', type: 'choice', question: 'Что помогает в решении?', options: ['Красота', 'Таблица', 'Размер', 'Цвет'], answer: 'Таблица', solution: 'Таблица наглядно.' },
{ id: 'm11', level: 'medium', type: 'truefalse', question: 'В столбце тоже один плюс.', answer: true, solution: 'Да, одно соответствие.' },
{ id: 'm12', level: 'medium', type: 'match', question: 'Сопоставьте:', pairs: [{left:'Плюс',right:'Да'},{left:'Минус',right:'Нет'},{left:'Строка',right:'Объект'},{left:'Столбец',right:'Свойство'}], solution: 'По смыслу.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Если в столбце уже есть «+», что ставить в остальные?', options: ['Плюсы', 'Минусы', 'Ничего', 'Нули'], answer: 'Минусы', solution: 'Исключаем остальные варианты.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте этапы решения:', items: ['Составить таблицу', 'Внести известные данные', 'Исключить невозможное', 'Получить ответ'], correct: ['Составить таблицу', 'Внести известные данные', 'Исключить невозможное', 'Получить ответ'], solution: 'Таблица → данные → исключение → ответ.' },
{ id: 'h3', level: 'hard', type: 'choice', question: 'Что делать, если не хватает данных?', options: ['Сдаться', 'Искать дополнительные', 'Угадать', 'Удалить'], answer: 'Искать дополнительные', solution: 'Нужны все данные.' },
{ id: 'h4', level: 'hard', type: 'order', question: 'Расставьте по сложности:', items: ['Простая задача', 'С таблицей', 'С несколькими условиями', 'С противоречиями'], correct: ['Простая задача', 'С таблицей', 'С несколькими условиями', 'С противоречиями'], solution: 'От простого к сложному.' },
{ id: 'h5', level: 'hard', type: 'choice', question: 'Главное в табличном методе:', options: ['Красота', 'Систематичность', 'Размер', 'Цвет'], answer: 'Систематичность', solution: 'Систематическое исключение.' },
{ id: 'h6', level: 'hard', type: 'input', question: 'Раздел математики о логике — ...', answer: 'логика', solution: 'Математическая логика.' }
]
}
}
]
},
{
title: '§ 12. Графики и диаграммы',
topics: [
{
id: '6_12_1',
title: 'Когда нужны графики и диаграммы',
theory: 'Графики и диаграммы — наглядное представление данных. Графики — для процессов изменения, диаграммы — для сравнения и долей. Помогают видеть тенденции, сравнивать величины.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Для процессов изменения используют ...', options: ['Таблицу', 'График', 'Список', 'Текст'], answer: 'График', solution: 'График показывает изменение.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'Диаграмма — для сравнения.', answer: true, solution: 'Да, наглядно.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Наглядное представление данных — ...', answer: 'диаграмма', solution: 'Или график.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'График показывает тенденции.', answer: true, solution: 'Да, изменение.' },
{ id: 'e5', level: 'easy', type: 'choice', question: 'Сколько основных видов диаграмм?', options: ['2', '3', '4', '5'], answer: '3', solution: 'Столбчатая, круговая, линейная.' },
{ id: 'e6', level: 'easy', type: 'truefalse', question: 'Диаграмма нагляднее таблицы.', answer: true, solution: 'Визуально понятнее.' },
{ id: 'e7', level: 'easy', type: 'input', question: 'Диаграмма в виде круга — ...', answer: 'круговая', solution: 'Круговая диаграмма.' },
{ id: 'e8', level: 'easy', type: 'choice', question: 'Что показывает линейная диаграмма?', options: ['Доли', 'Изменения', 'Сравнение', 'Ничего'], answer: 'Изменения', solution: 'Линия — изменения.' },
{ id: 'e9', level: 'easy', type: 'truefalse', question: 'Столбцы в диаграмме — величины.', answer: true, solution: 'Высота столбца — величина.' },
{ id: 'e10', level: 'easy', type: 'input', question: 'Диаграмму строят по данным ...', answer: 'таблицы', solution: 'Таблицы.' },
{ id: 'e11', level: 'easy', type: 'choice', question: 'Что лучше для сравнения?', options: ['Текст', 'Столбчатая диаграмма', 'Звук', 'Видео'], answer: 'Столбчатая диаграмма', solution: 'Столбцы наглядно.' },
{ id: 'e12', level: 'easy', type: 'truefalse', question: 'Диаграмму можно построить в Excel.', answer: true, solution: 'Да, в Excel.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите диаграммы:', categories: ['Для сравнения', 'Для долей', 'Для изменений'], items: [{text:'Столбчатая',cat:'Для сравнения'},{text:'Круговая',cat:'Для долей'},{text:'Линейная',cat:'Для изменений'},{text:'Гистограмма',cat:'Для сравнения'}], solution: 'Столбцы и гистограмма — сравнение, круг — доли, линия — изменения.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Диаграмма в виде круга — ...', answer: 'круговая', solution: 'Круговая диаграмма.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Что лучше показывает рост температуры?', options: ['Круговая', 'Линейная', 'Столбчатая', 'Текст'], answer: 'Линейная', solution: 'Линия показывает динамику.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Диаграммы строят по данным таблицы.', answer: true, solution: 'Данные берут из таблиц.' },
{ id: 'm5', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Статичные', 'Динамичные'], items: [{text:'Круговая',cat:'Статичные'},{text:'Линейная',cat:'Динамичные'},{text:'Столбчатая',cat:'Статичные'},{text:'График',cat:'Динамичные'}], solution: 'По характеру данных.' },
{ id: 'm6', level: 'medium', type: 'input', question: 'Диаграмма с прямоугольниками — ...', answer: 'столбчатая', solution: 'Столбчатая.' },
{ id: 'm7', level: 'medium', type: 'choice', question: 'Что лучше для долей бюджета?', options: ['Линейная', 'Круговая', 'Столбчатая', 'Текст'], answer: 'Круговая', solution: 'Круг — целое, сектора — доли.' },
{ id: 'm8', level: 'medium', type: 'truefalse', question: 'Гистограмма — вид столбчатой диаграммы.', answer: true, solution: 'Да, гистограмма.' },
{ id: 'm9', level: 'medium', type: 'input', question: 'Часть круга в круговой диаграмме — ...', answer: 'сектор', solution: 'Сектор.' },
{ id: 'm10', level: 'medium', type: 'choice', question: 'Что НЕ вид диаграммы?', options: ['Круговая', 'Линейная', 'Столбчатая', 'Звуковая'], answer: 'Звуковая', solution: 'Звуковой диаграммы нет.' },
{ id: 'm11', level: 'medium', type: 'truefalse', question: 'Диаграмму можно распечатать.', answer: true, solution: 'Да, на принтере.' },
{ id: 'm12', level: 'medium', type: 'match', question: 'Сопоставьте:', pairs: [{left:'Круговая',right:'Доли'},{left:'Линейная',right:'Изменения'},{left:'Столбчатая',right:'Сравнение'},{left:'Гистограмма',right:'Распределение'}], solution: 'По назначению.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Какая диаграмма лучше для долей бюджета?', options: ['Линейная', 'Круговая', 'Столбчатая', 'Точечная'], answer: 'Круговая', solution: 'Круг — целое, сектора — доли.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте этапы построения диаграммы:', items: ['Собрать данные', 'Построить таблицу', 'Выбрать тип диаграммы', 'Построить диаграмму'], correct: ['Собрать данные', 'Построить таблицу', 'Выбрать тип диаграммы', 'Построить диаграмму'], solution: 'Данные → таблица → выбор → построение.' },
{ id: 'h3', level: 'hard', type: 'choice', question: 'Что такое гистограмма?', options: ['Круговая', 'Столбчатая с частотами', 'Линейная', 'Точечная'], answer: 'Столбчатая с частотами', solution: 'Гистограмма — частоты.' },
{ id: 'h4', level: 'hard', type: 'order', question: 'Расставьте по наглядности:', items: ['Таблица', 'Столбчатая', 'Круговая', 'Линейная'], correct: ['Таблица', 'Столбчатая', 'Круговая', 'Линейная'], solution: 'От менее наглядной к более.' },
{ id: 'h5', level: 'hard', type: 'choice', question: 'Главное преимущество диаграмм:', options: ['Размер', 'Наглядность', 'Цвет', 'Звук'], answer: 'Наглядность', solution: 'Наглядность — главное.' },
{ id: 'h6', level: 'hard', type: 'input', question: 'Программа для построения диаграмм — ...', answer: 'Excel', solution: 'Microsoft Excel.' }
]
}
},
{
id: '6_12_2',
title: 'Наглядное представление процессов и соотношений',
theory: 'Графики показывают процессы (изменение во времени). Диаграммы — соотношения величин (сравнение, доли). Выбор зависит от цели: динамика — график, сравнение — столбцы, доли — круг.',
tasks: {
easy: [
{ id: 'e1', level: 'easy', type: 'choice', question: 'Для соотношения величин — ...', options: ['Текст', 'Диаграмма', 'Список', 'Формула'], answer: 'Диаграмма', solution: 'Диаграмма — соотношения.' },
{ id: 'e2', level: 'easy', type: 'truefalse', question: 'График — для процессов.', answer: true, solution: 'Процессы изменения.' },
{ id: 'e3', level: 'easy', type: 'input', question: 'Представление соотношений — ...', answer: 'диаграмма', solution: 'Диаграмма.' },
{ id: 'e4', level: 'easy', type: 'truefalse', question: 'Столбчатая диаграмма — для сравнения.', answer: true, solution: 'Столбцы — величины.' },
{ id: 'e5', level: 'easy', type: 'choice', question: 'Что лучше для динамики?', options: ['Круговая', 'Линейная', 'Столбчатая', 'Текст'], answer: 'Линейная', solution: 'Линия показывает динамику.' },
{ id: 'e6', level: 'easy', type: 'truefalse', question: 'Диаграммы строят по данным таблицы.', answer: true, solution: 'Данные берут из таблиц.' },
{ id: 'e7', level: 'easy', type: 'input', question: 'График показывает ... во времени.', answer: 'изменение', solution: 'Изменение.' },
{ id: 'e8', level: 'easy', type: 'choice', question: 'Что НЕ вид диаграммы?', options: ['Круговая', 'Линейная', 'Столбчатая', 'Звуковая'], answer: 'Звуковая', solution: 'Звуковой диаграммы нет.' },
{ id: 'e9', level: 'easy', type: 'truefalse', question: 'Диаграмму можно распечатать.', answer: true, solution: 'Да, на принтере.' },
{ id: 'e10', level: 'easy', type: 'input', question: 'Часть круга в круговой диаграмме — ...', answer: 'сектор', solution: 'Сектор.' },
{ id: 'e11', level: 'easy', type: 'choice', question: 'Сколько основных видов диаграмм?', options: ['2', '3', '4', '5'], answer: '3', solution: 'Столбчатая, круговая, линейная.' },
{ id: 'e12', level: 'easy', type: 'truefalse', question: 'Диаграмма нагляднее таблицы.', answer: true, solution: 'Визуально понятнее.' }
],
medium: [
{ id: 'm1', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Процессы', 'Соотношения'], items: [{text:'Изменение температуры',cat:'Процессы'},{text:'Сравнение урожаев',cat:'Соотношения'},{text:'Рост населения',cat:'Процессы'},{text:'Доли бюджета',cat:'Соотношения'}], solution: 'Изменение — процессы, сравнение — соотношения.' },
{ id: 'm2', level: 'medium', type: 'input', question: 'Для динамики — ...', answer: 'график', solution: 'График показывает изменение.' },
{ id: 'm3', level: 'medium', type: 'choice', question: 'Что лучше для сравнения?', options: ['Линейный график', 'Столбчатая диаграмма', 'Круговая', 'Текст'], answer: 'Столбчатая диаграмма', solution: 'Столбцы наглядны.' },
{ id: 'm4', level: 'medium', type: 'truefalse', question: 'Выбор зависит от цели.', answer: true, solution: 'Для каждой цели свой тип.' },
{ id: 'm5', level: 'medium', type: 'categorize', question: 'Распределите:', categories: ['Статичные', 'Динамичные'], items: [{text:'Круговая',cat:'Статичные'},{text:'Линейная',cat:'Динамичные'},{text:'Столбчатая',cat:'Статичные'},{text:'График',cat:'Динамичные'}], solution: 'По характеру данных.' },
{ id: 'm6', level: 'medium', type: 'input', question: 'Диаграмма с прямоугольниками — ...', answer: 'столбчатая', solution: 'Столбчатая.' },
{ id: 'm7', level: 'medium', type: 'choice', question: 'Что лучше для долей бюджета?', options: ['Линейная', 'Круговая', 'Столбчатая', 'Текст'], answer: 'Круговая', solution: 'Круг — целое, сектора — доли.' },
{ id: 'm8', level: 'medium', type: 'truefalse', question: 'Гистограмма — вид столбчатой диаграммы.', answer: true, solution: 'Да, гистограмма.' },
{ id: 'm9', level: 'medium', type: 'input', question: 'Часть круга в круговой диаграмме — ...', answer: 'сектор', solution: 'Сектор.' },
{ id: 'm10', level: 'medium', type: 'choice', question: 'Что НЕ вид диаграммы?', options: ['Круговая', 'Линейная', 'Столбчатая', 'Звуковая'], answer: 'Звуковая', solution: 'Звуковой диаграммы нет.' },
{ id: 'm11', level: 'medium', type: 'truefalse', question: 'Диаграмму можно распечатать.', answer: true, solution: 'Да, на принтере.' },
{ id: 'm12', level: 'medium', type: 'match', question: 'Сопоставьте:', pairs: [{left:'Круговая',right:'Доли'},{left:'Линейная',right:'Изменения'},{left:'Столбчатая',right:'Сравнение'},{left:'Гистограмма',right:'Распределение'}], solution: 'По назначению.' }
],
hard: [
{ id: 'h1', level: 'hard', type: 'choice', question: 'Что лучше для долей?', options: ['Линейный', 'Круговой', 'Столбчатый', 'Точечный'], answer: 'Круговой', solution: 'Круг — целое.' },
{ id: 'h2', level: 'hard', type: 'order', question: 'Расставьте:', items: ['Определить цель', 'Собрать данные', 'Выбрать тип', 'Построить'], correct: ['Определить цель', 'Собрать данные', 'Выбрать тип', 'Построить'], solution: 'Цель → данные → тип → построение.' },
{ id: 'h3', level: 'hard', type: 'choice', question: 'Что такое гистограмма?', options: ['Круговая', 'Столбчатая с частотами', 'Линейная', 'Точечная'], answer: 'Столбчатая с частотами', solution: 'Гистограмма — частоты.' },
{ id: 'h4', level: 'hard', type: 'order', question: 'Расставьте по наглядности:', items: ['Таблица', 'Столбчатая', 'Круговая', 'Линейная'], correct: ['Таблица', 'Столбчатая', 'Круговая', 'Линейная'], solution: 'От менее наглядной к более.' },
{ id: 'h5', level: 'hard', type: 'choice', question: 'Главное преимущество диаграмм:', options: ['Размер', 'Наглядность', 'Цвет', 'Звук'], answer: 'Наглядность', solution: 'Наглядность — главное.' },
{ id: 'h6', level: 'hard', type: 'input', question: 'Программа для построения диаграмм — ...', answer: 'Excel', solution: 'Microsoft Excel.' }
]
}
}
]
}


//конец
]
};
