import { useNavigate } from "react-router-dom";
import css from "./HomePage.module.css";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className={css.heroWrapper}>
      <div className={css.heroContent}>
        <h1 className={css.heroTitle}>Campers of your dreams</h1>
        <p className={css.heroSubtitle}>
          You can find everything you want in our catalog
        </p>
        <button className={css.heroBtn} onClick={() => navigate("/catalog")}>
          View Now
        </button>
      </div>
    </div>
  );
}
