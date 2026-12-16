import React from 'react'
import { ProductCard } from '../components/ProductCard';
import { useEffect } from 'react';
import { useState } from 'react';
import { getProductsRealtime } from '../api';
import { useParams } from 'react-router';
import { CategoriesFilter } from '../components/CategoriesFilter';
import { SearchBar } from '../components/SearchBar';

export const Products = () => {
  const {categoryId}=useParams()
  const [products, setProducts] = useState(null)
  const [selectedCateg, setSelectedCateg] = useState(categoryId || '')
  const [searchedTitle, setSearchedTitle] = useState('')
  const [searchFilter, setSearchFilter] = useState('');//nem akarjuk hogy minden billentyű lenyomásakor keresés induljon csak akkor ha a felhasználó a keresés gombra kattint

const handleSearch = () => {
  setSearchFilter(searchedTitle.trim());
};


  useEffect(() => {
    const filter = {
      categoryId: selectedCateg,
      searchedTitle: searchFilter
    };
    setProducts(null)
    const unsubscribe = getProductsRealtime(setProducts,filter);
    return () => unsubscribe();
  }, [selectedCateg,searchFilter]);

  const handleReset=()=>{
    setProducts(null)
    setSearchedTitle('')
    setSearchFilter('')
  }

  return (
    <div>
      <CategoriesFilter {...{selectedCateg,setSelectedCateg}} />
      <SearchBar {...{searchedTitle,setSearchedTitle,handleSearch,handleReset}}/>
      {products && products.length > 0 ? 
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map(obj =>  <ProductCard key={obj.id} {...obj} />)}
        </div>
      : 
      <div>
         <p className="text-center font-bold text-2xl w-full"> Nincs találat!</p>
        
      </div>
      
    }
    </div>
  )
}
