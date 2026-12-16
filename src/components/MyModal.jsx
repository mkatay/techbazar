import React from 'react'
import { MdClose } from "react-icons/md";
import { ProductImages } from './ProductImages';
import { useContext } from 'react';
import { UserContext } from '../context/UserContext';
import { CiMail } from "react-icons/ci";
import { CiUser } from "react-icons/ci";

export const MyModal = ({isOpen,setIsOpen,id,title,images,category,condition,description,price,userId}) => {
    const {user,userData}=useContext(UserContext)
    
  return ( 
        <dialog  className={`modal ${isOpen ? 'modal-open' : ''}  ` }>
            <div className="modal-box flex flex-col items-center w-fit max-w-200 relative  pt-4 text-gray-800">
                <div className='p-4 flex flex-col items-center text-[12px] sm:text-[16px]'>
                   <ProductImages images={images}/>
                    <h3 className=' text-center font-bold'>{title}</h3>
                    <p className='font-thin' >Kategória: {category.name} &nbsp; Állapot:{condition.name}</p>
                    <p className='pt-2 indent-4 text-justify'>{description}</p>
                    <p>Ár: {price} Ft </p>
                </div>
               {userData?.email ? 
                    <div className='border border-dotted p-4'>Az eladó adatai:
                        <p className='flex font-bold gap-2 items-center'><CiMail/> {userData.email}</p>
                        <p className='flex font-bold gap-2 items-center'><CiUser/> {userData.name}</p>
                    </div>
                 : 
                    <p title="A kapcsolatfelvételhez be kell jelentkezni!">
                        <button className="btn btn-primary" disabled>
                            Kapcsolatfelvétel
                        </button>
                    </p>
                }
                <div className="modal-action absolute top-0 right-1">
                    <button className="btn p-2" onClick={()=>setIsOpen(false)}><MdClose/></button>
                </div>
            </div>
        </dialog>

  )
}

