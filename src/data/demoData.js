const item = (name, portion, kcal, protein, fat, carbs) => ({ name, portion, kcal, protein, fat, carbs });

export const weekMenu = [
  {
    id: 'mon',
    short: 'Пн',
    label: 'Понедельник',
    accusative: 'понедельник',
    meals: [
      {
        type: 'Завтрак',
        dish: 'Овсянка с яблоком и корицей',
        items: [item('Овсянка на молоке', '250 г', 270, 10, 7, 42), item('Яблоко', '150 г', 65, 1, 0, 15)],
      },
      {
        type: 'Обед',
        dish: 'Чечевичный суп, цельнозерновой хлеб',
        items: [item('Чечевичный суп', '300 г', 215, 13, 5, 30), item('Цельнозерновой хлеб', '40 г', 95, 3, 1, 19)],
      },
      {
        type: 'Ужин',
        dish: 'Запечённая курица с овощами',
        items: [item('Запечённая курица', '150 г', 225, 36, 9, 0), item('Овощи на пару', '200 г', 120, 3, 6, 14)],
      },
    ],
  },
  {
    id: 'tue',
    short: 'Вт',
    label: 'Вторник',
    accusative: 'вторник',
    meals: [
      {
        type: 'Завтрак',
        dish: 'Сырники со сметаной',
        items: [item('Сырники', '200 г', 360, 26, 14, 32), item('Сметана 15%', '30 г', 50, 1, 5, 1)],
      },
      {
        type: 'Обед',
        dish: 'Гречка с грибами и салат',
        items: [item('Гречка с грибами', '250 г', 250, 9, 6, 40), item('Овощной салат', '150 г', 60, 1, 4, 5)],
      },
      {
        type: 'Ужин',
        dish: 'Треска с картофелем',
        items: [item('Запечённая треска', '180 г', 145, 32, 2, 0), item('Отварной картофель', '200 г', 160, 4, 0, 36)],
      },
    ],
  },
  {
    id: 'wed',
    short: 'Ср',
    label: 'Среда',
    accusative: 'среду',
    meals: [
      {
        type: 'Завтрак',
        dish: 'Омлет с помидорами',
        items: [item('Омлет с помидорами', '220 г', 280, 18, 21, 5)],
      },
      {
        type: 'Обед',
        dish: 'Борщ и ржаной хлеб',
        items: [item('Борщ', '350 г', 175, 6, 7, 22), item('Ржаной хлеб', '50 г', 105, 3, 1, 21)],
      },
      {
        type: 'Ужин',
        dish: 'Паста с овощами',
        items: [item('Паста с овощами', '320 г', 420, 14, 10, 68)],
      },
    ],
  },
  {
    id: 'thu',
    short: 'Чт',
    label: 'Четверг',
    accusative: 'четверг',
    meals: [
      {
        type: 'Завтрак',
        dish: 'Йогурт с ягодами и гранолой',
        items: [
          item('Йогурт натуральный', '200 г', 120, 10, 6, 7),
          item('Ягоды', '100 г', 45, 1, 0, 10),
          item('Гранола', '30 г', 135, 3, 6, 18),
        ],
      },
      {
        type: 'Обед',
        dish: 'Плов с курицей',
        items: [item('Плов с курицей', '300 г', 450, 24, 14, 57)],
      },
      {
        type: 'Ужин',
        dish: 'Овощное рагу с фасолью',
        items: [item('Овощное рагу с фасолью', '300 г', 240, 11, 7, 33)],
      },
    ],
  },
  {
    id: 'fri',
    short: 'Пт',
    label: 'Пятница',
    accusative: 'пятницу',
    meals: [
      {
        type: 'Завтрак',
        dish: 'Пшённая каша с тыквой',
        items: [item('Пшённая каша с тыквой', '250 г', 230, 7, 5, 39)],
      },
      {
        type: 'Обед',
        dish: 'Куриный суп с лапшой',
        items: [item('Куриный суп с лапшой', '350 г', 210, 14, 6, 25)],
      },
      {
        type: 'Ужин',
        dish: 'Домашняя пицца',
        items: [item('Домашняя пицца', '250 г', 555, 24, 20, 70)],
      },
    ],
  },
  {
    id: 'sat',
    short: 'Сб',
    label: 'Суббота',
    accusative: 'субботу',
    meals: [
      {
        type: 'Завтрак',
        dish: 'Блины с творогом',
        items: [item('Блины с творогом', '200 г', 400, 22, 14, 46)],
      },
      {
        type: 'Обед',
        dish: 'Тефтели с булгуром',
        items: [item('Тефтели', '180 г', 325, 20, 22, 12), item('Булгур', '150 г', 125, 4, 1, 25)],
      },
      {
        type: 'Ужин',
        dish: 'Салат с тунцом и яйцом',
        items: [item('Салат с тунцом и яйцом', '250 г', 260, 24, 15, 7)],
      },
    ],
  },
  {
    id: 'sun',
    short: 'Вс',
    label: 'Воскресенье',
    accusative: 'воскресенье',
    meals: [
      {
        type: 'Завтрак',
        dish: 'Тосты с авокадо и яйцом',
        items: [item('Тосты с авокадо и яйцом', '220 г', 380, 15, 22, 30)],
      },
      {
        type: 'Обед',
        dish: 'Запечённая индейка с рисом',
        items: [item('Запечённая индейка', '150 г', 210, 36, 7, 0), item('Рис отварной', '150 г', 175, 4, 0, 39)],
      },
      {
        type: 'Ужин',
        dish: 'Тыквенный крем-суп',
        items: [item('Тыквенный крем-суп', '300 г', 180, 4, 9, 21)],
      },
    ],
  },
];

export const shoppingList = [
  {
    id: 'produce',
    name: 'Овощи и фрукты',
    items: [
      { id: 'apples', name: 'Яблоки', qty: '1 кг' },
      { id: 'potatoes', name: 'Картофель', qty: '1 кг' },
      { id: 'broccoli', name: 'Брокколи', qty: '400 г' },
      { id: 'tomatoes', name: 'Помидоры', qty: '600 г' },
      { id: 'pumpkin', name: 'Тыква', qty: '800 г' },
    ],
  },
  {
    id: 'grains',
    name: 'Крупы и хлеб',
    items: [
      { id: 'oats', name: 'Овсяные хлопья', qty: '500 г' },
      { id: 'lentils', name: 'Красная чечевица', qty: '400 г' },
      { id: 'buckwheat', name: 'Гречка', qty: '400 г' },
      { id: 'bread', name: 'Цельнозерновой хлеб', qty: '1 буханка' },
    ],
  },
  {
    id: 'protein',
    name: 'Мясо и рыба',
    items: [
      { id: 'chicken', name: 'Куриное филе', qty: '900 г' },
      { id: 'cod', name: 'Треска', qty: '400 г' },
      { id: 'turkey', name: 'Филе индейки', qty: '500 г' },
    ],
  },
  {
    id: 'dairy',
    name: 'Молочные продукты и яйца',
    items: [
      { id: 'milk', name: 'Молоко', qty: '1 л' },
      { id: 'cottage', name: 'Творог', qty: '800 г' },
      { id: 'yogurt', name: 'Йогурт натуральный', qty: '2 шт.' },
      { id: 'eggs', name: 'Яйца', qty: '10 шт.' },
    ],
  },
];

export const macroLabels = [
  { key: 'protein', label: 'Белки', short: 'Б' },
  { key: 'fat', label: 'Жиры', short: 'Ж' },
  { key: 'carbs', label: 'Углеводы', short: 'У' },
];

export const sumMacros = (items) =>
  items.reduce(
    (acc, entry) => ({
      kcal: acc.kcal + entry.kcal,
      protein: acc.protein + entry.protein,
      fat: acc.fat + entry.fat,
      carbs: acc.carbs + entry.carbs,
    }),
    { kcal: 0, protein: 0, fat: 0, carbs: 0 },
  );

export const getDayTotals = (day) => sumMacros(day.meals.flatMap((meal) => meal.items));
