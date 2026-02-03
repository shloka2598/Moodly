import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Elder from "./pages/Elder";
import Caregiver from "./pages/Caregiver";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />

        <Route
          path="/register"
          element={
            <PublicRoute>
              <Register />
            </PublicRoute>
          }
        />

        <Route
          path="/elder"
          element={
            <ProtectedRoute role="elder" allowedRole={"elder"}>
              <Elder />
            </ProtectedRoute>
          }
        />

        <Route
          path="/caregiver"
          element={
            <ProtectedRoute role="caregiver" allowedRole={"caregiver"}>
              <Caregiver />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
