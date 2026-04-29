import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Send, Instagram, MessageCircle } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

export default function Contact() {
  const { settings } = useAdmin();

  if (!settings) return null;

  return (
    <section id="contact" className="section-padding bg-dark-lighter relative overflow-hidden">
       <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] -z-10" />
       
       <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
             <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
             >
                <div className="text-secondary font-display font-bold tracking-[0.4em] uppercase text-xs mb-4">Связаться с нами</div>
                <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight uppercase tracking-tighter">
                   Готовы начать <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary italic">свою трансформацию?</span>
                </h2>
                
                <div className="space-y-8 mb-12">
                   <div className="flex items-start gap-6">
                      <div className="w-14 h-14 bg-white/5 text-primary rounded-2xl flex items-center justify-center shrink-0 border border-white/5">
                         <MapPin size={24} />
                      </div>
                      <div>
                         <div className="text-white/60 uppercase font-display text-[10px] tracking-widest mb-1 font-bold">Адрес</div>
                         <div className="text-xl font-bold text-white text-glow-purple">{settings.address}</div>
                      </div>
                   </div>
                   
                   <div className="flex items-start gap-6">
                      <div className="w-14 h-14 bg-white/5 text-primary rounded-2xl flex items-center justify-center shrink-0 border border-white/5">
                         <Phone size={24} />
                      </div>
                      <div>
                         <div className="text-white/60 uppercase font-display text-[10px] tracking-widest mb-1 font-bold">Телефон</div>
                         <div className="text-xl font-bold text-white text-glow-purple">{settings.phone}</div>
                      </div>
                   </div>
                   
                   <div className="flex items-start gap-6">
                      <div className="w-14 h-14 bg-white/5 text-primary rounded-2xl flex items-center justify-center shrink-0 border border-white/5">
                         <Mail size={24} />
                      </div>
                      <div>
                         <div className="text-white/60 uppercase font-display text-[10px] tracking-widest mb-1 font-bold">Email</div>
                         <div className="text-xl font-bold text-white text-glow-purple">{settings.email}</div>
                      </div>
                   </div>
                </div>

                <div className="flex gap-4">
                   {[
                     { icon: Instagram, link: settings.instagram },
                     { icon: MessageCircle, link: `https://wa.me/${settings.whatsapp.replace(/\D/g, '')}` },
                     { icon: Send, link: settings.telegram }
                   ].map((item, i) => (
                      <a 
                        key={i} 
                        href={item.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-white/60 hover:text-primary hover:border-primary transition-all"
                      >
                         <item.icon size={20} />
                      </a>
                   ))}
                </div>
             </motion.div>

             <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="glass p-10 rounded-[40px] border-white/5"
             >
                <form className="space-y-6">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                         <label className="text-xs uppercase tracking-widest text-white/60 ml-2 font-bold">Имя</label>
                         <input 
                            type="text" 
                            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-primary outline-none transition-colors text-white placeholder:text-white/20" 
                            placeholder="Кирилл"
                         />
                      </div>
                      <div className="space-y-2">
                         <label className="text-xs uppercase tracking-widest text-white/60 ml-2 font-bold">Телефон</label>
                         <input 
                            type="tel" 
                            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-primary outline-none transition-colors text-white placeholder:text-white/20" 
                            placeholder="+7 (___) ___ __ __"
                         />
                      </div>
                   </div>
                   
                   <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest text-white/60 ml-2 font-bold">Ваше сообщение</label>
                      <textarea 
                         rows={4}
                         className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-primary outline-none transition-colors resize-none text-white placeholder:text-white/20" 
                         placeholder="Как нам связаться и чем помочь?"
                      />
                   </div>

                   <button type="submit" className="btn-primary w-full group">
                      Отправить запрос <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                   </button>
                </form>
             </motion.div>
          </div>
       </div>
    </section>
  );
}
