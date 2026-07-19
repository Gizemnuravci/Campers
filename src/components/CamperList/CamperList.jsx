import CamperCard from "../../components/CamperCard/CamperCard";
import css from "./CamperList.module.css";

export const CamperList = ({ campers }) => {
  if (!campers || campers.length === 0) {
    return null;
  }

  return (
    <ul className={css.list}>
      {campers.map((camper) => (
        <li className={css.item} key={camper.id}>
          <CamperCard camper={camper} />
        </li>
      ))}
    </ul>
  );
};