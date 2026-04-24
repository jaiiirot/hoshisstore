// src/components/react/ProductCard.jsx
import React, { useState } from 'react';

const CONTACT_CONFIG = {
  instagram: "@hoshi_.sstore",
  whatsappNumber: "5491122334455", // Cambia esto por tu número
  useWhatsApp: true
};

const formatPrice = (price) => {
  return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', minimumFractionDigits: 0 }).format(price);
};

const ProductCard = ({ product }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Manejo de imágenes (usa la primera o un placeholder si no hay)
  const images = product.images && product.images.length > 0 
    ? product.images 
    : ['https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500&auto=format&fit=crop&q=60'];

  const hasMultipleImages = images.length > 1;

  // Controles del carrusel con stopPropagation para que no te lleve a la otra página al hacer clic en las flechas
  const nextImage = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevImage = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const contactLink = CONTACT_CONFIG.useWhatsApp
    ? `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=Hola,%20quiero%20el%20modelo%20${product.name}`
    : `https://ig.me/m/${CONTACT_CONFIG.instagram.replace('@', '')}`;

  return (
    <div className="glass-panel rounded-2xl overflow-hidden flex flex-col transition-all duration-300">
      
      {/* CARRUSEL (Envuelto en un enlace para ir al detalle) */}
      <a href={`/product/${product.id}`} className="relative aspect-square border-b-2 border-black overflow-hidden bg-black group block cursor-pointer">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={product.name}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
              index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
            } grayscale-[20%] group-hover:grayscale-0 transition-all duration-500`}
            loading="lazy"
          />
        ))}

        {/* Flechas del carrusel */}
        {hasMultipleImages && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 z-20 bg-homer-pink border-2 border-black text-black w-10 h-10 flex items-center justify-center rounded-full opacity-0 group-hover:opacity-100 transition-all hover:bg-white hover:scale-110 shadow-[2px_2px_0px_0px_#000]"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 z-20 bg-homer-pink border-2 border-black text-black w-10 h-10 flex items-center justify-center rounded-full opacity-0 group-hover:opacity-100 transition-all hover:bg-white hover:scale-110 shadow-[2px_2px_0px_0px_#000]"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
            </button>
          </>
        )}

        {/* Etiquetas flotantes */}
        {product.isFeatured && (
          <div className="absolute top-3 right-3 z-20 bg-[#C4F1F9] border-2 border-black px-3 py-1 text-xs font-bold uppercase tracking-widest text-black rotate-3 shadow-[2px_2px_0px_0px_#000]">
            * Top *
          </div>
        )}
      </a>

      {/* INFORMACIÓN DEL PRODUCTO */}
      <div className="p-5 flex flex-col flex-grow">
        
        {/* Título clickeable */}
        <a href={`/product/${product.id}`} className="font-serif italic text-2xl text-black font-bold hover:underline decoration-4 underline-offset-4 decoration-homer-pink cursor-pointer">
          {product.name}
        </a>
        
        {/* Renderizado de los colores en círculos (Nueva estructura JSON) */}
        {product.colors && product.colors.length > 0 && (
          <div className="flex gap-2 mt-3 mb-4">
            {product.colors.map((color, index) => (
              <div 
                key={index} 
                className="w-5 h-5 rounded-full border-2 border-black shadow-[2px_2px_0_0_#111] hover:scale-110 transition-transform"
                style={{ backgroundColor: color.hex }}
                title={color.name}
              />
            ))}
          </div>
        )}

        {/* Precio y botón de compra rápido */}
        <div className="mt-auto flex items-end justify-between gap-4">
          <span className="font-bold text-3xl tracking-tighter text-black">
            {formatPrice(product.price)}
          </span>
          
          <a
            href={contactLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-black text-homer-pink px-5 py-3 font-bold uppercase text-sm tracking-wider border-2 border-transparent hover:border-black hover:bg-white hover:text-black transition-colors rounded-xl flex-shrink-0"
          >
            Comprar
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;