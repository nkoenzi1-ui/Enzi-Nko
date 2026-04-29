import { motion } from 'motion/react';
import { Dumbbell, Users, Target, Shield, Zap, Apple } from 'lucide-react';
import { BENEFITS } from '../constants';

const icons = {
  Dumbbell,
  Users,
  Target,
  Shield,
  Zap,
  Apple
};

export default function About() {
  return (
    <section id="about" className="section-padding bg-dark-lighter relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -z-10" />
      
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="text-primary font-display font-medium tracking-[0.3em] uppercase mb-4">О нашем клубе</div>
            <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight">
              Ваш успех начинается <span className="text-primary italic">здесь.</span>
            </h2>
            <p className="text-white/80 text-lg leading-relaxed mb-6">
              DOSTUC — это не просто тренажерный зал, это сообщество людей, объединенных стремлением к совершенству. Мы создали идеальные условия для тех, кто не ищет оправданий, а ищет результат.
            </p>
            <p className="text-white/80 text-lg leading-relaxed">
              Наше пространство объединяет инновационные технологии тренировок, комфорт премиум-класса и профессионализм лучших наставников. Мы поможем вам преодолеть свои пределы и обрести форму вашей мечты.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >
            <div className="aspect-square rounded-3xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
               <img src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&q=80" alt="Gym detail" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="aspect-square rounded-3xl overflow-hidden mt-12 grayscale hover:grayscale-0 transition-all duration-500">
               <img src="https://images.unsplash.com/photo-1541534741688-6078c64b5ca5?auto=format&fit=crop&q=80" alt="Gym detail" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BENEFITS.map((benefit, i) => {
            const Icon = icons[benefit.icon as keyof typeof icons] || Dumbbell;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="glass-card"
              >
                <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6">
                  <Icon size={28} />
                </div>
                <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
                <p className="text-white/60 leading-relaxed text-sm">
                  {benefit.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
