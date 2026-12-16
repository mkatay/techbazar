import React from "react";
import { useContext } from "react";
import { CategContext } from "../context/CategContext";
import { ProductImages } from "./ProductImages";
import { MyModal } from "./MyModal";
import { useState } from "react";

export const ProductCard = ({id,title,images,categoryId,condition:conditionId,description,price,userId}) => {
    const { categories, conditions } = useContext(CategContext);
    const [isOpen, setIsOpen] = useState(false)

   

    const category = categories.find(item => item.id === categoryId);
    const condition = conditions.find(item => item.id === conditionId);

  return (
    <>
     <div className="card bg-base-100 shadow-sm h-full">
      <figure className="h-52 bg-white">
        <ProductImages images={images} />
      </figure>

      <div className="card-body flex flex-col">
        <h2 className="card-title">{title}</h2>

        <p className="text-sm text-gray-500">
          {category?.name} | {condition?.name}
        </p>

        <p className="line-clamp-3">{description}</p>

        <div className="card-actions justify-end mt-auto">
          <button onClick={() =>  setIsOpen(true)} className="btn btn-primary">Érdekel</button>
        </div>
      </div>
    </div>
     {isOpen && <MyModal {...{isOpen,setIsOpen,id,title,images,category,condition,description,price,userId}}/>}
    </>
  );
};
