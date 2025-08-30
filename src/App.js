import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { useState } from "react";
import LandingPage from "./pages/LandingPage";
import PlantDetails from "./pages/PlantDetails";
import LoginPage from "./pages/LoginPage";
import Navbar from "./components/Navbar";
import PlantDetailsScanner from "./pages/PlantDetailsScanner";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    localStorage.getItem("isAuthenticated") === "true"
  );

  return (
    <div className="bg-[#f4f4f4] min-h-screen flex flex-col">
      <Router>
        <Routes>
          {/* Public Route (No Navbar) */}
          <Route
            path="/login"
            element={<LoginPage setIsAuthenticated={setIsAuthenticated} />}
          />

          {/* Protected Routes (With Navbar) */}
          <Route
            path="/"
            element={
              isAuthenticated ? (
                <>
                  <Navbar />
                  <LandingPage />
                </>
              ) : (
                <Navigate to="/login" />
              )
            }
          />
          <Route
            path="/ProductDetails/:id"
            element={
              isAuthenticated ? (
                <>
                  <Navbar />
                  <PlantDetails />
                </>
              ) : (
                <Navigate to="/login" />
              )
            }
          />
         <Route path="/ProductDetailsScanner/:id" element={<PlantDetailsScanner/>} />

        </Routes>
      </Router>
    </div>
  );
}

export default App;
