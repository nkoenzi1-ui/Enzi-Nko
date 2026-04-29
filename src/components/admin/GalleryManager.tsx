import React, { useState, useEffect } from 'react';
import { db, handleFirestoreError, OperationType } from '../../lib/firebase';
import { collection, onSnapshot, addDoc, deleteDoc, doc, query, limit } from 'firebase/firestore';
import { Trash2, Plus, Upload, ImageIcon } from 'lucide-react';

interface GalleryImage {
  id: string;
  url: string;
  title: string;
}

export default function GalleryManager() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    const q = query(collection(db, 'gallery'), limit(20));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as GalleryImage));
      setImages(docs);
    }, (error) => handleFirestoreError(error, OperationType.LIST, 'gallery'));
    return unsubscribe;
  }, []);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsUploading(true);
      const reader = new FileReader();
      reader.onloadend = async () => {
        try {
          await addDoc(collection(db, 'gallery'), { 
            url: reader.result as string, 
            title: file.name,
            createdAt: new Date().toISOString()
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, 'gallery');
        } finally {
          setIsUploading(false);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Удалить изображение из галереи?')) return;
    try {
      await deleteDoc(doc(db, 'gallery', id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `gallery/${id}`);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black uppercase tracking-tighter">Галерея</h2>
          <p className="text-gray-500 text-sm">Визуальная атмосфера клуба</p>
        </div>
        <div className="relative">
          <input 
            type="file" 
            accept="image/*" 
            onChange={handleUpload}
            className="absolute inset-0 opacity-0 cursor-pointer"
            disabled={isUploading}
          />
          <button className={`btn-primary py-3 !rounded-xl ${isUploading ? 'opacity-50' : ''}`}>
            <Plus size={20} /> {isUploading ? 'Загрузка...' : 'Загрузить фото'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {images.map((img) => (
          <div key={img.id} className="relative aspect-square group rounded-[24px] overflow-hidden bg-white/5 border border-white/10">
            <img src={img.url} className="w-full h-full object-cover" alt={img.title} />
            <div className="absolute inset-0 bg-dark/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <button 
                onClick={() => handleDelete(img.id)}
                className="p-3 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors"
              >
                <Trash2 size={24} />
              </button>
            </div>
          </div>
        ))}

        {images.length === 0 && !isUploading && (
          <div className="col-span-full border-2 border-dashed border-white/5 rounded-[32px] h-64 flex flex-col items-center justify-center text-gray-500">
             <ImageIcon size={48} className="mb-4 opacity-20" />
             <span className="text-xs font-bold uppercase tracking-widest">Галерея пуста</span>
          </div>
        )}
      </div>
    </div>
  );
}
