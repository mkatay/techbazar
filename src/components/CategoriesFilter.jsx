import React from 'react'
import { useContext } from 'react'
import { CategContext } from '../context/CategContext'
import { log } from 'firebase/crashlytics'
import { useNavigate } from 'react-router'

export const CategoriesFilter = ({selectedCateg,setSelectedCateg}) => {
    const {categories}=useContext(CategContext)
    const navigate=useNavigate()

    const handleChange=()=>{
         setSelectedCateg("")
         navigate('/products')
    }

   console.log(selectedCateg,categories);
   
  return (
    <div className='flex flex-wrap gap-4 justify-center p-4'>
        <div>
            <input type="radio" name="categ" className="radio" 
                checked={selectedCateg==""}
                onChange={handleChange}/>
             Összes kategória
        </div>
        {categories && categories.map(obj=>
            <div key={obj.id}>
                <input type="radio" name="categ" className="radio" 
                    checked={selectedCateg.trim()===obj.id.trim()}
                    onChange={() => setSelectedCateg(obj.id)}/>
                {obj.name}
            </div>
        )}
    </div>
  )
}

