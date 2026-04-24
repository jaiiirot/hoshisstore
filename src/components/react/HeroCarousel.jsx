// src/components/react/HeroCarousel.jsx
import React, { useState, useEffect } from 'react';

const carouselImages = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=2000&auto=format&fit=crop', // Reemplaza con fotos apaisadas de tus bolsos
    title: 'Nueva Colección',
    subtitle: 'Elegancia en cada detalle'
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=2000&auto=format&fit=crop',
    title: 'Mini Bags',
    subtitle: 'El complemento perfecto para tu estilo'
  }
];

const HeroCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Autoplay del carrusel cada 5 segundos
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === carouselImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-[60vh] md:h-[80vh] overflow-hidden bg-pink-50">
      {carouselImages.map((image, index) => (
        <div
          key={image.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="absolute inset-0 bg-black/20 z-10"></div> {/* Overlay oscuro para que el texto se lea bien */}
          <img
            src={image.url}
            alt={image.title}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center text-white p-4">
            <h2 className="font-title text-5xl md:text-7xl font-bold tracking-wide drop-shadow-md mb-4">
              {image.title}
            </h2>
            <p className="font-body text-lg md:text-2xl tracking-widest uppercase font-light">
              {image.subtitle}
            </p>
          </div>
        </div>
      ))}
      
      {/* Controles manuales (puntitos) */}
      <div className="absolute bottom-8 left-0 right-0 z-30 flex justify-center gap-3">
        {carouselImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              index === currentIndex ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/80'
            }`}
            aria-label={`Ir a la imagen ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroCarousel;