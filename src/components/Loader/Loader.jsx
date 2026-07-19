import css from "./Loader.module.css";

export default function Loader() {
  return (
    <div className={css.loaderOverlay}>
      <div className={css.loaderModal}>
        <div className={css.spinner}></div>
        <h2 className={css.loaderTitle}>Loading trucks...</h2>
        <p className={css.loaderText}>
          Please wait while we fetch the best <br />
          travel trucks for you
        </p>
      </div>
    </div>
  );
}
