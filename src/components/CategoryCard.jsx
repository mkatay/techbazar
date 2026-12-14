import { FaQuestion } from "react-icons/fa6";
import * as FaIcons from "react-icons/fa6";
import { useNavigate } from "react-router";

export const CategoryCard = ({ icon, id, name, description }) => {
  const ReactIcon = FaIcons[icon] || FaQuestion;
  const navigate=useNavigate()

  const handleClick=()=>{
    navigate('/products/'+id)
  }

  return (
    <div onClick={handleClick}>
      {
        <label className="card bg-slate-600 text-indigo-50 h-full">
          <input type="checkbox" name="card-urgent-1" />
          <div className="card-body">
            <ReactIcon size={35} />
            <h2 className="card-title text-amber-200">{name}</h2>
            <p>{description}</p>
          </div>
        </label>
      }
    </div>
  );
};
