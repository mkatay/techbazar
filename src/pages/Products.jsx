import React from 'react'
import { ProductCard } from '../components/ProductCard';
import { useEffect } from 'react';
import { useState } from 'react';
import { getProductsRealtime } from '../api';
import { useParams } from 'react-router';
import { CategoriesFilter } from '../components/CategoriesFilter';

export const Products = () => {
  const {categoryId}=useParams()
  const [products, setProducts] = useState(null)
  const [selectedCateg, setSelectedCateg] = useState(categoryId || '')

  const filter = {categoryId: selectedCateg };
  useEffect(() => {
    const unsubscribe = getProductsRealtime(setProducts,filter);
    return () => unsubscribe();
  }, [selectedCateg]);

  

  return (
    <div>
      <CategoriesFilter {...{selectedCateg,setSelectedCateg}} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products && products.length> 0 ?
          products.map(obj=><ProductCard key={obj.id} {...obj}/>)
          :
          <p>Nincs találat!</p>
        }
      </div>
    </div>
  )
}
