import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import symbol from "../../assets/symbol.svg";
import { toggleFavorite } from "../../redux/campers/campersSlice";
import { selectIsFavorite } from "../../redux/campers/campersSelectors";
import css from "./CamperCard.module.css";

export default function CamperCard({ camper }) {
  const dispatch = useDispatch();
  const isFavorite = useSelector(selectIsFavorite(camper?.id));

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

  const handleFavoriteClick = (event) => {
    event.preventDefault();
    event.stopPropagation();
    dispatch(toggleFavorite(camper.id));
  };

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
          <div className={css.headerActions}>
            <button
              type="button"
              aria-label={
                isFavorite ? "Remove from favorites" : "Add to favorites"
              }
              className={
                isFavorite
                  ? `${css.favoriteButton} ${css.favoriteButtonActive}`
                  : css.favoriteButton
              }
              onClick={handleFavoriteClick}
            >
              <svg
                className={css.favoriteIcon}
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                {isFavorite ? (
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                ) : (
                  <path d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55l-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5 18.5 5 20 6.5 20 8.5c0 2.89-3.14 5.74-7.9 10.05z" />
                )}
              </svg>
            </button>
            <p className={css.camperPrice}>€{camper.price}</p>
          </div>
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
