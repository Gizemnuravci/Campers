import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import AppRouter from "./router/AppRouter.jsx";
import { Toaster } from "react-hot-toast";
import Layout from "./components/Layout/Layout";
import { initializeFavorites } from "./redux/campers/campersSlice";
import { selectFavoriteIds } from "./redux/campers/campersSelectors";

function App() {
  const dispatch = useDispatch();
  const favoriteIds = useSelector(selectFavoriteIds);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const savedFavorites = window.localStorage.getItem("favoriteCampers");

    if (savedFavorites) {
      try {
        const parsedFavorites = JSON.parse(savedFavorites);
        if (Array.isArray(parsedFavorites)) {
          dispatch(initializeFavorites(parsedFavorites));
        }
      } catch {
        window.localStorage.removeItem("favoriteCampers");
      }
    }
  }, [dispatch]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem("favoriteCampers", JSON.stringify(favoriteIds));
    }
  }, [favoriteIds]);

  return (
    <>
      <Layout>
        <AppRouter />
      </Layout>
      <Toaster position="top-right" />
    </>
  );
}

export default App;
