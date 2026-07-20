import { Link } from "react-router-dom";
import symbol from "../../assets/symbol.svg";
import css from "./CamperCard.module.css";

export default function CamperCard({ camper }) {
  if (!camper) return null;

  const badgeConfigs = [
    ...(camper.engine
      ? [
          {
            key: "engine",
            value: camper.engine,
            label: camper.engine,
            iconName: "icon-Icons",
          },
        ]
      : []),
    ...(camper.transmission
      ? [
          {
            key: "transmission",
            value: camper.transmission,
            label: camper.transmission,
            iconName: "icon-Vector-4",
          },
        ]
      : []),
    ...(camper.form
      ? [
          {
            key: "form",
            value: camper.form,
            label: camper.form === "alcove" ? "Alcove" : camper.form,
            iconName: "icon-Vector-3",
          },
        ]
      : []),
  ];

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
          {badgeConfigs.map((badge) => (
            <span key={`${badge.key}-${badge.value}`} className={css.badge}>
              <svg className={css.badgeIcon} aria-hidden="true">
                <use xlinkHref={`${symbol}#${badge.iconName}`}></use>
              </svg>
              {badge.label}
            </span>
          ))}
        </div>

        <Link to={`/catalog/${camper.id}`} className={css.showMoreBtn}>
          Show more
        </Link>
      </div>
    </article>
  );
}
