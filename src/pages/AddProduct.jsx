
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { addProduct, getCategories } from "../api";
import { useContext } from "react";
import { CategContext } from "../context/CategContext";
import { UserContext } from "../context/UserContext";
import Swal from "sweetalert2";
import { MdDeleteForever } from "react-icons/md";
import { ImageUpload } from "../components/ImageUpload";
import { uploadImage } from "../cloudinaryAPI";



export const AddProduct = () => {
    const {categories,conditions}=useContext(CategContext)
    const {user}=useContext(UserContext)
    const [images, setImages] = useState([])

    const emptyProduct= {title: "",description: "",price: "",categoryId: "",condition: "",userId:user.uid,images:[]}

    const {register,handleSubmit,reset,formState: { errors }} = useForm({defaultValues:emptyProduct});

    /*const myHandleSubmit =async (data) => {
        console.log(data);
        try {
             await addProduct(data)
            Swal.fire("Sikeres hirdetés feladás!");         
        } catch (error) {
            console.log(error);
            Swal.fire({
                icon: "error",   
                title: "Oops...",
                text: "Nem sikerült a hirdetés feladása!",
            });           
        }
      
    };*/
    const myHandleSubmit = async (data) => {
    try {
        data={...data,title_tolowercase:data.title.toLowerCase()}
        // Képek feltöltése Cloudinaryra
        const uploadedImages = await Promise.all(images.map(file => uploadImage(file)));
        data.images = uploadedImages; // Képek URL-jeinek hozzáadása az adatokhoz
        await addProduct(data);        // Termék mentése Firestore-ba
        await Swal.fire({
            icon: "success",
            title: "Sikeres hirdetésfeladás!",
            confirmButtonText: "Rendben"
        });

        reset();
        setImages([]);

    } catch (error) {
        console.error(error);

        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Nem sikerült a hirdetés feladása!"
        });
    }
};

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Hirdetés feladása</h1>

      <p className="text-gray-500 mb-8">Add meg a termék adatait!</p>

      <form onSubmit={handleSubmit(myHandleSubmit)} className="card bg-base-100 shadow-xl">
        <div className="card-body gap-5">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <fieldset className="fieldset">
                <label className="label" >Termék neve *</label>
                <input type="text"  {...register("title", {required: "A termék neve kötelező!"})} className="input"  />
                {errors.title && (<p className="text-error text-sm mt-1">{errors.title.message}</p>)}
            </fieldset>

            <fieldset className="fieldset">
                <label className="label" >Kategória *</label>
                <select  {...register("categoryId", {required: "Válassz kategóriát!" })}  className="select"  >
                    <option value="">Válassz kategóriát!</option>
                    {categories.map(obj=> <option key={obj.id} value={obj.id}>{obj.name}</option>)}
                </select>
                 {errors.categoryId && (<p className="text-error text-sm mt-1">{errors.categoryId.message}</p>)}
            </fieldset>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <fieldset className="fieldset">
                <label className="label">Ár (Ft) *</label>
                <input   type="number"  className="input w-full"  
                        {...register("price", { required: "Az ár megadása kötelező!", min: {value: 1, message: "Az ár legalább 1 Ft legyen!" },valueAsNumber: true})}/>
                {errors.price && (<p className="text-error text-sm mt-1">{errors.price.message}</p>)}
            </fieldset>

            <fieldset className="fieldset">
                <label className="label">Állapot</label>
                <select {...register("condition")} className="select w-full">
                    <option value="Új">Új</option>
                    {conditions.map(obj => <option key={obj.id} value={obj.id}>{obj.name}</option>)}
                </select>
            </fieldset>
        </div>

        <fieldset className="fieldset">
            <label className="label">Termék leírása *</label>
            <textarea placeholder="Írd le a termék legfontosabb tulajdonságait..." className="textarea h-32 w-full"
                {...register("description", {required: "A termék leírása kötelező!", minLength: {value: 10, message: "Legalább 10 karaktert írj!"}})}/>
            {errors.description && (<p className="text-error text-sm mt-1">{errors.description.message}</p>)}
        </fieldset>

        <fieldset className="fieldset">
            <label className="label">Termékképek</label>
              <ImageUpload  images={images}  setImages={setImages} />
        </fieldset>

        <div className="card-actions justify-end mt-4">
            <button  type="button"  onClick={() => reset()} className="btn btn-soft btn-error" > Űrlap törlése</button>
            <button type="submit" className="btn btn-primary px-8"> Hirdetés közzététele </button>
        </div>

        </div>
      </form>
    </div>
  );
};
