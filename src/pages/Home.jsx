import React from 'react'

import { CategoryCard } from '../components/CategoryCard'
import { useContext } from 'react';
import { CategContext } from '../context/CategContext';

export const Home = () => {
  const {categories}=useContext(CategContext)

  categories && console.log(categories);

  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 '>
     {categories && categories.map(obj=>
      <CategoryCard  key={obj.id} {...obj}/>
     )
      
      }
    </div>
  )
}

