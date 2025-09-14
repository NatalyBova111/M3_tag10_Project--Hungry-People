import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Home from "./pages/home/Home";
import Team from "./pages/team/Team";
import Menu from "./pages/menu/Menu";
import Booking from "./pages/booking/Booking";

export default function App() {
  return (
    <Routes>
      {/* Общий каркас */}
      <Route element={<Layout />}>
        {/* index = "/" */}
        <Route index element={<Home />} />

        {/* Остальные маршруты */}
        <Route path="team" element={<Team />} />
        <Route path="menu" element={<Menu />} />
        <Route path="booking" element={<Booking />} />

        {/* 404 (необязательно) */}
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  );
}

