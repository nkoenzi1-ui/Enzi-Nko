import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { collection, onSnapshot, query, limit } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';

interface GalleryImage {
  id: string;
  url: string;
  title: string;
}

export default function Gallery() {
  const [images, setImages] = useState<GalleryImage[]>([]);

  useEffect(() => {
    const q = query(collection(db, 'gallery'), limit(6));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as GalleryImage));
      setImages(docs);
    }, (error) => handleFirestoreError(error, OperationType.LIST, 'gallery'));
    return unsubscribe;
  }, []);

  return (
    <section id="gallery" className="section-padding bg-dark-lighter">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
           <div className="text-secondary font-display font-bold tracking-[0.4em] uppercase text-xs mb-4">Наше пространство</div>
           <h2 className="text-4xl md:text-5xl font-black mb-8 uppercase tracking-tighter">АТМОСФЕРА <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary italic">TITANIUM</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img, i) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className={`relative overflow-hidden rounded-[32px] group border border-white/5 ${i === 1 ? 'md:row-span-2 md:h-full h-[300px]' : 'h-[300px]'}`}
            >
               <img 
                 src={img.url} 
                 alt={img.title || `Gallery ${i}`} 
                 className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                 referrerPolicy="no-referrer"
               />
               <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20">
                     <span className="text-white text-2xl font-black">+</span>
                  </div>
               </div>
            </motion.div>
          ))}
          {images.length === 0 && Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-[300px] bg-white/5 rounded-[32px] animate-pulse" />
          ))}
        </div>
      </div>
    </section>
  );
}
