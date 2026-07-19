import { Routes, Route, Navigate } from "react-router-dom";
import HomePage from "../pages/HomePage/HomePage";
import CatalogPage from "../pages/CatalogPage/CatalogPage";
import DetailsPage from "../pages/DetailsPage/DetailsPage";

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />}></Route>
      <Route path="/catalog" element={<CatalogPage/>} ></Route>
      <Route path="/catalog/:id" element={<DetailsPage/>}></Route>
      <Route path="*" element={<Navigate to="/" replace />}></Route>
    </Routes>
  )
}