import { Link } from "react-router-dom";
import { Navigation } from "../Navigation/Navigation";
import logoIcon from "../../assets/logo.svg";
import css from "./Header.module.css";

export const Header = () => {
  return (
    <header className={css.header}>
      <div className={css.container}>
        <Link className={css.logoLink} to="/" aria-label="TravelTrucks home page">
          <img src={logoIcon} alt="Travel Trucks Logo" />
        </Link>
        
        <Navigation />
        <div className={css.spacer} aria-hidden="true" />
      </div>
    </header>
  );
};