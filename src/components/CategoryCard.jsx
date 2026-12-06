import { FaQuestion } from "react-icons/fa6";
import { icons } from "../util";


export const CategoryCard = ({ category }) => {
  const Icon = icons[category.icon]|| FaQuestion;

  return (
    <div>
      {Icon && <Icon size={35} />}
      <h3>{category.name}</h3>
    </div>
  );
};