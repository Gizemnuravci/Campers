import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import image from "../../assets/image.jpg";
import symbol from "../../assets/symbol.svg";
import { fetchCampers } from "../../redux/campers/campersOperations";
import {
  selectFilteredCampers,
  selectIsLoading,
  selectError,
} from "../../redux/campers/campersSelectors";
import { clearFilters } from "../../redux/filters/filtersSlice";
import { CamperList } from "../../components/CamperList/CamperList";
import Filters from "../../components/Filters/Filters";
import Loader from "../../components/Loader/Loader";
import css from "./CatalogPage.module.css";

const ITEMS_PER_PAGE = 3;

export default function CatalogPage() {
  const dispatch = useDispatch();
  const filteredCampers = useSelector(selectFilteredCampers);
  const isLoading = useSelector(selectIsLoading);
  const error = useSelector(selectError);
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const safeFilteredCampers = Array.isArray(filteredCampers)
    ? filteredCampers
    : [];

  useEffect(() => {
    dispatch(fetchCampers());
  }, [dispatch]);

  const handleFiltersChange = () => {
    setVisibleCount(ITEMS_PER_PAGE);
  };

  const handleClearFilters = () => {
    dispatch(clearFilters());
    handleFiltersChange();
  };

  const handleLoadMore = () => {
    setVisibleCount((prevCount) => prevCount + ITEMS_PER_PAGE);
  };

  const hasCampers = safeFilteredCampers.length > 0;
  const visibleCampers = safeFilteredCampers.slice(0, visibleCount);
  const hasMoreCampers = visibleCount < safeFilteredCampers.length;

  return (
    <div className={css.catalogWrapper}>
      <aside className={css.sidebar}>
        <Filters onFilterChange={handleFiltersChange} />
      </aside>

      <main className={css.contentArea}>
        {isLoading && <Loader />}
        {error && <p className={css.errorText}>Error: {error}</p>}

        {hasCampers ? (
          <>
            <CamperList campers={visibleCampers} />
            {hasMoreCampers && (
              <button
                type="button"
                className={css.loadMoreBtn}
                onClick={handleLoadMore}
              >
                Load more
              </button>
            )}
          </>
        ) : (
          !isLoading && (
            <div className={css.emptyState}>
              <img
                src={image}
                alt="No campers found illustration"
                className={css.emptyImage}
              />
              <h2 className={css.emptyTitle}>No campers found</h2>
              <p className={css.emptyDescription}>
                We couldn&apos;t find any campers that match your filters.
                <br />
                Try adjusting your search or clearing some filters.
              </p>
              <div className={css.emptyBtnGroup}>
                <button
                  type="button"
                  className={css.clearBtn}
                  onClick={handleClearFilters}
                >
                  <svg className={css.btnIcon} aria-hidden="true">
                    <use xlinkHref={`${symbol}#icon-Vector-5`}></use>
                  </svg>
                  Clear filters
                </button>
                <button
                  type="button"
                  className={css.viewAllBtn}
                  onClick={() => dispatch(fetchCampers())}
                >
                  View all campers
                </button>
              </div>
            </div>
          )
        )}
      </main>
    </div>
  );
}
