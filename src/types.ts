export interface SectionProps {
  id?: string;
  className?: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Benefit {
  title: string;
  description: string;
  icon: string;
}

export interface Program {
  title: string;
  description: string;
  image: string;
}

export interface Trainer {
  name: string;
  role: string;
  specialty: string;
  experience: string;
  image: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  period: string;
  features: string[];
  isPopular?: boolean;
}

export interface Testimonial {
  name: string;
  text: string;
  role: string;
  image: string;
}

export interface ScheduleItem {
  time: string;
  activity: string;
  trainer: string;
}

export interface WeeklySchedule {
  day: string;
  items: ScheduleItem[];
}
