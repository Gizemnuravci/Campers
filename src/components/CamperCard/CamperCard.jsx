import { Link } from "react-router-dom";
import symbol from "../../assets/symbol.svg";
import css from "./CamperCard.module.css";

const badgeIconMap = {
  engine: {
    diesel: "icon-Icons",
    petrol: "icon-Vector-1",
    hybrid: "icon-Vector-2",
    electric: "icon-Vector-4",
  },
  transmission: {
    automatic: "icon-Vector-4",
    manual: "icon-Vector-3",
  },
  form: {
    alcove: "icon-Vector-3",
    panelVan: "icon-Vector-4",
    integrated: "icon-Vector-1",
    semiIntegrated: "icon-Vector-2",
  },
};

const getBadgeIcon = (group, value) => badgeIconMap[group]?.[value] || "icon-Vector-4";

export default function CamperCard({ camper }) {
  if (!camper) return null;

  return (
    <article className={css.camperCard}>
      <img
        src={camper.gallery?.[0]?.original || camper.gallery?.[0]?.thumb}
        alt={camper.name}
        className={css.camperImage}
      />

      <div className={css.camperDetails}>
        <div className={css.cardHeader}>
          <h2 className={css.camperName}>{camper.name}</h2>
          <p className={css.camperPrice}>€{camper.price}</p>
        </div>

        <div className={css.metaRow}>
          <span className={css.rating}>
            <svg className={css.starIcon} aria-hidden="true">
              <use xlinkHref={`${symbol}#icon-Rating`}></use>
            </svg>
            {camper.rating} ({camper.reviews?.length || 0} Reviews)
          </span>
          <span className={css.location}>
            <svg className={css.locationIcon} aria-hidden="true">
              <use xlinkHref={`${symbol}#icon-Vector-2`}></use>
            </svg>
            {camper.location}
          </span>
        </div>

        <p className={css.description}>{camper.description}</p>

        <div className={css.badgeGroup}>
          {camper.engine && (
            <span className={css.badge}>
              <svg className={css.badgeIcon} aria-hidden="true">
                <use
                  xlinkHref={`${symbol}#${getBadgeIcon("engine", camper.engine)}`}
                ></use>
              </svg>
              {camper.engine}
            </span>
          )}
          {camper.transmission && (
            <span className={css.badge}>
              <svg className={css.badgeIcon} aria-hidden="true">
                <use
                  xlinkHref={`${symbol}#${getBadgeIcon(
                    "transmission",
                    camper.transmission,
                  )}`}
                ></use>
              </svg>
              {camper.transmission}
            </span>
          )}
          {camper.form && (
            <span className={css.badge}>
              <svg className={css.badgeIcon} aria-hidden="true">
                <use
                  xlinkHref={`${symbol}#${getBadgeIcon("form", camper.form)}`}
                ></use>
              </svg>
              {camper.form === "alcove" ? "Alcove" : camper.form}
            </span>
          )}
        </div>

        <Link to={`/catalog/${camper.id}`} className={css.showMoreBtn}>
          Show more
        </Link>
      </div>
    </article>
  );
}
