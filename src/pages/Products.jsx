import React from 'react'
import { ProductCard } from '../components/ProductCard';
import { useEffect } from 'react';
import { useState } from 'react';
import { getProductsRealtime } from '../api';

export const Products = () => {
  const [products, setProducts] = useState(null)
  useEffect(() => {
    const unsubscribe = getProductsRealtime(setProducts);
    return () => unsubscribe();
  }, []);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products && products.map(obj=><ProductCard key={obj.id} {...obj}/>)}
    </div>
  )
}
