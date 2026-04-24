// src/components/react/CheckoutWidget.jsx
import React, { useState } from 'react';

const formatPrice = (price) => {
  return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', minimumFractionDigits: 0 }).format(price);
};

// Códigos secretos válidos
const VALID_CODES = {
  'HOSHI10': 0.10, // 10% de descuento
  'BEE10': 0.10,   
  'UTN15': 0.15    // 15% de descuento
};

const CheckoutWidget = ({ product }) => {
  const [discountCode, setDiscountCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [message, setMessage] = useState({ text: '', type: '' });

  const finalPrice = product.price * (1 - appliedDiscount);

  const handleApplyDiscount = (e) => {
    e.preventDefault();
    const code = discountCode.trim().toUpperCase();
    
    if (VALID_CODES[code]) {
      setAppliedDiscount(VALID_CODES[code]);
      setMessage({ text: `¡Código aplicado! ${(VALID_CODES[code] * 100)}% OFF`, type: 'success' });
    } else if (code === '') {
      setMessage({ text: '', type: '' });
    } else {
      setAppliedDiscount(0);
      setMessage({ text: 'Código no válido', type: 'error' });
    }
  };

  // Enlaces dinámicos
  const textMessage = `¡Hola! Vengo de la web. Quiero reservar el modelo '${product.name}' (SKU: ${product.sku}). El precio con descuento me queda en ${formatPrice(finalPrice)}. ¿Tienen stock?`;
  const waLink = `https://wa.me/5491122334455?text=${encodeURIComponent(textMessage)}`;
  const igLink = `https://ig.me/m/hoshi_.sstore`;

  return (
    <div className="space-y-6">
      
      {/* Caja de Precio Brutalista */}
      <div className="inline-block bg-[#FFF06C] border-4 border-black p-4 -rotate-1 shadow-[6px_6px_0_0_#111] w-full max-w-sm transition-all duration-300">
        <span className="block font-sans font-bold text-sm uppercase tracking-widest text-black/60 mb-1">Precio Final</span>
        
        {appliedDiscount > 0 && (
          <span className="block font-sans text-xl font-bold text-gray-500 line-through decoration-rose-500 decoration-4">
            {formatPrice(product.price)}
          </span>
        )}
        
        <span className="font-sans text-5xl md:text-6xl font-black text-black tracking-tighter">
          {formatPrice(finalPrice)}
        </span>
      </div>

      {/* Aplicador de Descuento Declarativo */}
      <form onSubmit={handleApplyDiscount} className="bg-white border-4 border-black p-4 shadow-[4px_4px_0_0_#111]">
        <label className="block font-bold uppercase tracking-widest text-xs mb-2">¿Tenés un código?</label>
        <div className="flex gap-2">
          <input 
            type="text" 
            value={discountCode}
            onChange={(e) => setDiscountCode(e.target.value)}
            placeholder="EJ: HOSHI10"
            className="w-full font-sans font-bold uppercase bg-gray-50 border-2 border-black px-4 py-2 focus:outline-none focus:bg-[#C4F1F9] transition-colors placeholder:text-gray-400"
          />
          <button 
            type="submit"
            className="bg-black text-[#FDCCE0] border-2 border-black font-black uppercase px-4 py-2 hover:bg-white hover:text-black transition-colors cursor-pointer"
          >
            Aplicar
          </button>
        </div>
        
        {/* Feedback del código */}
        {message.text && (
          <p className={`font-bold text-xs uppercase tracking-widest mt-3 ${message.type === 'success' ? 'text-green-600' : 'text-rose-600'}`}>
            {message.type === 'success' ? '✨ ' : '❌ '} {message.text}
          </p>
        )}
      </form>

      {/* Botones de Acción */}
      <div className="pt-4 space-y-4">
        <a href={waLink} target="_blank" rel="noopener noreferrer" className="group block w-full text-center bg-[#25D366] border-4 border-black py-4 px-6 font-black uppercase tracking-widest text-xl text-black hover:-translate-y-1 hover:shadow-[8px_8px_0_0_#111] transition-all duration-200">
           Pedir por WhatsApp
        </a>
        
        <a href={igLink} target="_blank" rel="noopener noreferrer" className="group block w-full text-center bg-white border-4 border-black py-4 px-6 font-black uppercase tracking-widest text-xl text-black hover:-translate-y-1 hover:shadow-[8px_8px_0_0_#111] transition-all duration-200">
           Escribir al Instagram
        </a>
      </div>

    </div>
  );
};

export default CheckoutWidget;