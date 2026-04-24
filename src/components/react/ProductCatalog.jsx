// src/components/react/ProductCatalog.jsx
import React, { useState } from 'react';
import ProductCard from './ProductCard';
import rawProducts from '../../data/products.json'; 

const ProductCatalog = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('Todos'); // Nuevo estado para filtros

  const categories = ['Todos', 'Mini Bags', 'Bags', 'Tote Bags', 'Accesorios'];

  // Filtrado combinado: Categoría + Búsqueda
  const filteredProducts = rawProducts.filter((product) => {
    const matchCategory = activeCategory === 'Todos' || product.category === activeCategory;
    const matchSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div id="catalog" className="space-y-8 mt-16">
      {/* Caja Superior: Buscador y Título */}
      <div className="glass-panel rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="relative z-10 text-center md:text-left">
            <h2 className="font-serif italic text-4xl font-black text-black tracking-tighter">Nuestra Colección</h2>
        </div>
        
        <div className="w-full md:w-96 relative z-10">
          <input
            type="search"
            placeholder="Ej: 'Lisa' o 'Bagby'..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full font-sans font-bold bg-white border-2 border-black text-black px-6 py-4 rounded-xl shadow-[4px_4px_0px_0px_#111] focus:outline-none focus:translate-x-[2px] focus:translate-y-[2px] focus:shadow-[2px_2px_0px_0px_#111] transition-all placeholder:text-gray-400"
          />
        </div>
      </div>

      {/* NUEVO: Botones de Filtro de Categorías */}
      <div className="flex flex-wrap gap-3 justify-center md:justify-start">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 font-bold uppercase tracking-widest text-sm border-2 border-black shadow-[3px_3px_0_0_#111] transition-all hover:-translate-y-1 hover:shadow-[5px_5px_0_0_#111] ${
              activeCategory === cat ? 'bg-black text-[#FDCCE0]' : 'bg-white text-black hover:bg-gray-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid de Productos */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 pt-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="glass-panel rounded-2xl text-center py-20 border-2 border-black border-dashed">
          <p className="font-serif italic text-2xl text-black">No hay stock para esta búsqueda.</p>
          <button 
            onClick={() => {setSearchTerm(''); setActiveCategory('Todos')}} 
            className="mt-6 bg-black text-homer-pink px-6 py-2 font-bold uppercase tracking-widest border-2 border-black rounded-lg hover:bg-transparent hover:text-black transition-colors"
          >
            Ver todo
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductCatalog;