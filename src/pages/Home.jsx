import React from 'react'
import { getCategories } from '../api'
import { useState } from 'react'
import { useEffect } from 'react'
import { CategoryCard } from '../components/CategoryCard'

export const Home = () => {
  const [categories, setCategories] = useState(null)

  useEffect(() => {
    getCategories().then(setCategories)
    
  }, [])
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

