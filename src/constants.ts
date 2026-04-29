import { NavItem, Stat, Benefit, Program, Trainer, PricingPlan, Testimonial, WeeklySchedule } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Главная', href: '#' },
  { label: 'О нас', href: '#about' },
  { label: 'Программы', href: '#programs' },
  { label: 'Питание', href: '#nutrition' },
  { label: 'Тренировки', href: '#workouts' },
  { label: 'Тренеры', href: '#trainers' },
  { label: 'Абонементы', href: '#membership' },
  { label: 'Галерея', href: '#gallery' },
  { label: 'Расписание', href: '#schedule' },
  { label: 'Контакты', href: '#contact' },
];

export const HERO_CONTENT = {
  title: 'Преобрази своё тело',
  subtitle: 'Раскрой свою истинную силу',
  description: 'DOSTUC — это больше, чем просто зал. Это территория твоих побед, оснащенная лучшим оборудованием и поддержкой мирового уровня.',
  ctaPrimary: 'Записаться',
  ctaSecondary: 'Абонементы',
};

export const STATS: Stat[] = [
  { value: '500+', label: 'Членов клуба' },
  { value: '20+', label: 'Тренеров' },
  { value: '5+', label: 'Лет опыта' },
  { value: '1000+', label: 'Успехов' },
];

export const BENEFITS: Benefit[] = [
  {
    title: 'Современное оборудование',
    description: 'Тренажеры последнего поколения от ведущих мировых брендов.',
    icon: 'Dumbbell',
  },
  {
    title: 'Профи-тренеры',
    description: 'Мастера спорта и сертифицированные специалисты с многолетним стажем.',
    icon: 'Users',
  },
  {
    title: 'Индивидуальный подход',
    description: 'Программы, адаптированные под ваши цели и состояние здоровья.',
    icon: 'Target',
  },
  {
    title: 'Комфортная среда',
    description: 'Просторные залы, чистые раздевалки и премиальный сервис.',
    icon: 'Shield',
  },
  {
    title: 'Групповые занятия',
    description: 'От йоги до кроссфита — занятия для любого уровня подготовки.',
    icon: 'Zap',
  },
  {
    title: 'Питание',
    description: 'Консультации по диете и разработка плана питания.',
    icon: 'Apple',
  },
];

export const PROGRAMS: Program[] = [
  {
    title: 'Бодибилдинг',
    description: 'Набор мышечной массы и формирование идеального рельефа.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80',
  },
  {
    title: 'Похудение',
    description: 'Эффективные жиросжигающие тренировки и контроль веса.',
    image: 'https://images.unsplash.com/photo-1518611012118-29a8d63a4018?auto=format&fit=crop&q=80',
  },
  {
    title: 'Кроссфит',
    description: 'Развитие силы, выносливости и функциональных возможностей.',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80',
  },
  {
    title: 'Кардио',
    description: 'Укрепление сердечно-сосудистой системы и выносливости.',
    image: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&q=80',
  },
];

export const TRAINERS: Trainer[] = [
  {
    name: 'Артём Волков',
    role: 'Старший тренер',
    specialty: 'Бодибилдинг, Пауэрлифтинг',
    experience: '10 лет',
    image: '/gym_trainer_bodybuilding.png',
  },
  {
    name: 'Елена Соколова',
    role: 'Фитнес-эксперт',
    specialty: 'Нутрициология, HIIT',
    experience: '7 лет',
    image: '/gym_trainer_fitness.png',
  },
  {
    name: 'Иван Петров',
    role: 'Тренер по Кроссфиту',
    specialty: 'Функциональный тренинг',
    experience: '5 лет',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fe?auto=format&fit=crop&q=80',
  },
];

export const PRICING: PricingPlan[] = [
  {
    name: 'Базовый',
    price: '3 500',
    period: 'мес',
    features: ['Доступ в тренажерный зал', 'Групповые занятия', 'Раздевалки и душ'],
  },
  {
    name: 'Стандарт',
    price: '6 000',
    period: 'мес',
    isPopular: true,
    features: ['Всё из Базового', 'Персональная тренировка', 'Доступ в бассейн', 'План питания'],
  },
  {
    name: 'Премиум',
    price: '15 000',
    period: 'мес',
    features: ['Всё из Стандарта', 'Безлимитный тренер', 'Массаж и СПА', 'VIP-раздевалка'],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Дмитрий Н.',
    role: 'IT-предприниматель',
    text: 'За полгода тренировок с персональным тренером сбросил 15 кг и чувствую себя на 10 лет моложе.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80',
  },
  {
    name: 'Мария К.',
    role: 'Маркетолог',
    text: 'Лучший сервис в городе. Оборудование всегда исправно, в залах чисто и приятная атмосфера.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80',
  },
];

export const SCHEDULE: WeeklySchedule[] = [
  {
    day: 'Понедельник',
    items: [
      { time: '08:00', activity: 'Кроссфит', trainer: 'Иван Петров' },
      { time: '10:00', activity: 'Йога', trainer: 'Елена Соколова' },
      { time: '18:00', activity: 'Силовой тренинг', trainer: 'Артём Волков' },
    ],
  },
  {
    day: 'Среда',
    items: [
      { time: '09:00', activity: 'Кардио', trainer: 'Елена Соколова' },
      { time: '11:00', activity: 'Бокс', trainer: 'Иван Петров' },
      { time: '19:00', activity: 'Full Body', trainer: 'Артём Волков' },
    ],
  },
  {
    day: 'Пятница',
    items: [
      { time: '08:00', activity: 'Кроссфит', trainer: 'Иван Петров' },
      { time: '17:00', activity: 'Стретчинг', trainer: 'Елена Соколова' },
    ],
  },
];
