import { NavLink, useLocation } from "react-router-dom";
import css from "./Navigation.module.css";

const getNavLinkClass = ({ isActive }) =>
  isActive ? `${css.link} ${css.active}` : css.link;

export const Navigation = () => {
  const { pathname } = useLocation();
  const isDetailsPage = pathname.startsWith("/catalog/");

  const navClasses = isDetailsPage
    ? `${css.list} ${css.detailsList}`
    : css.list;

  return (
    <nav aria-label="Primary navigation">
      <ul className={navClasses}>
        <li>
          <NavLink className={getNavLinkClass} to="/" end>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink className={getNavLinkClass} to="/catalog">
            Catalog
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};
