import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./landing_page/navbar/navbar";
import Home from "./landing_page/Home";
import Footer from "./landing_page/footer/Footer";
import Dashboard from "./admin/Dashboard";

const App = () => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <div>
      {!isAdminRoute && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/admin"
          element={
            <div style={{ padingTop: -48,}}>
              <Dashboard />
            </div>
          }
        />
      </Routes>
      {!isAdminRoute && <Footer />}
    </div>
  );
};

export default App;
