import { useDispatch, useSelector } from "react-redux";
import symbol from "../../assets/symbol.svg";
import {
  setLocationFilter,
  setFormFilter,
  setEngineFilter,
  setTransmissionFilter,
  clearFilters,
} from "../../redux/filters/filtersSlice";
import {
  selectLocationFilter,
  selectFormFilter,
  selectEngineFilter,
  selectTransmissionFilter,
} from "../../redux/filters/selectors";
import {
  selectFavoriteIds,
  selectCampers,
} from "../../redux/campers/campersSelectors";
import { toggleFavorite } from "../../redux/campers/campersSlice";
import css from "./Filters.module.css";

export default function Filters({ onFilterChange }) {
  const dispatch = useDispatch();
  const location = useSelector(selectLocationFilter);
  const form = useSelector(selectFormFilter);
  const engine = useSelector(selectEngineFilter);
  const transmission = useSelector(selectTransmissionFilter);
  const favoriteIds = useSelector(selectFavoriteIds);
  const campers = useSelector(selectCampers);

  const handleClear = () => {
    dispatch(clearFilters());
    onFilterChange?.();
  };

  const handleRemoveFavorite = (id) => {
    dispatch(toggleFavorite(id));
  };

  const handleFilterInput = (callback) => {
    callback();
    onFilterChange?.();
  };

  return (
    <div className={css.filterColumn}>
      <div className={css.locationGroup}>
        <label className={css.label} htmlFor="location">
          Location
        </label>
        <div className={css.inputWrapper}>
          <svg className={css.inputIcon} aria-hidden="true">
            <use xlinkHref={`${symbol}#icon-Vector-2`}></use>
          </svg>
          <input
            id="location"
            type="text"
            placeholder="Kyiv"
            className={css.locationInput}
            value={location}
            onChange={(e) =>
              handleFilterInput(() =>
                dispatch(setLocationFilter(e.target.value)),
              )
            }
          />
        </div>
      </div>

      <div className={css.filterSection}>
        <h3 className={css.sectionHeading}>Filters</h3>
      </div>

      <div className={css.filterSection}>
        <h4 className={css.filterTitle}>Camper form</h4>
        <hr className={css.divider} />
        <div className={css.optionsList}>
          {[
            { value: "alcove", label: "Alcove" },
            { value: "panelVan", label: "Panel Van" },
            { value: "integrated", label: "Integrated" },
            { value: "semiIntegrated", label: "Semi Integrated" },
          ].map(({ value, label }) => (
            <label key={value} className={css.filterLabel}>
              <input
                type="radio"
                name="form"
                value={value}
                checked={form === value}
                onChange={() => handleFilterInput(() => dispatch(setFormFilter(value)))}
              />
              {label}
            </label>
          ))}
        </div>
      </div>

      <div className={css.filterSection}>
        <h4 className={css.filterTitle}>Engine</h4>
        <hr className={css.divider} />
        <div className={css.optionsList}>
          {[
            { value: "diesel", label: "Diesel" },
            { value: "petrol", label: "Petrol" },
            { value: "hybrid", label: "Hybrid" },
            { value: "electric", label: "Electric" },
          ].map(({ value, label }) => (
            <label key={value} className={css.filterLabel}>
              <input
                type="radio"
                name="engine"
                value={value}
                checked={engine === value}
                onChange={() => handleFilterInput(() => dispatch(setEngineFilter(value)))}
              />
              {label}
            </label>
          ))}
        </div>
      </div>

      <div className={css.filterSection}>
        <h4 className={css.filterTitle}>Transmission</h4>
        <hr className={css.divider} />
        <div className={css.optionsList}>
          {[
            { value: "automatic", label: "Automatic" },
            { value: "manual", label: "Manual" },
          ].map(({ value, label }) => (
            <label key={value} className={css.filterLabel}>
              <input
                type="radio"
                name="transmission"
                value={value}
                checked={transmission === value}
                onChange={() =>
                  handleFilterInput(() => dispatch(setTransmissionFilter(value)))
                }
              />
              {label}
            </label>
          ))}
        </div>
      </div>

      <div className={css.btnGroup}>
        <button type="button" className={css.searchBtn}>
          Search
        </button>
        <button
          type="button"
          className={css.clearFiltersBtn}
          onClick={handleClear}
        >
          <svg className={css.clearIcon} aria-hidden="true">
            <use xlinkHref={`${symbol}#icon-Vector-5`}></use>
          </svg>
          Clear filters
        </button>
      </div>

      <section className={css.favoritesPanel}>
        <h3 className={css.favoritesTitle}>My favorites</h3>
        {favoriteIds.length === 0 ? (
          <p className={css.emptyFavorites}>
            Beğendikleriniz burada görünecek.
          </p>
        ) : (
          <ul className={css.favoriteList}>
            {favoriteIds.map((id) => {
              const camper = campers.find((item) => String(item.id) === String(id));
              return (
                <li key={id} className={css.favoriteItem}>
                  <span className={css.favoriteLabel}>
                    {camper ? camper.name : `Camper ${id}`}
                  </span>
                  <button
                    type="button"
                    className={css.removeFavoriteButton}
                    onClick={() => handleRemoveFavorite(id)}
                  >
                    Kaldır
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
