
import { Link } from "react-router-dom";
import campersImg from "../../assets/campers.png";
import css from "./Hero.module.css";

export const Hero = () => {
  return (
    <section className={css.hero}>
      <img src={campersImg} alt="Camper van at sunset" className={css.heroCs} />
      <div className={css.overlay} />
      
      <div className={css.container}>
        <div className={css.travels}>
          <h1 className={css.title}>Campers of your dreams</h1>
          <p className={css.text}>You can find everything you want in our catalog</p>
          <Link to="/catalog" className={css.button}>
          
            View Now
          </Link>
        </div>
      </div>

    </section>
  );
};