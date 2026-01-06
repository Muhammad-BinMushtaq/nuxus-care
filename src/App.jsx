import { BrowserRouter, Routes, Route } from "react-router-dom";

import ProtectedRoute from "./components/ProtectedRoute";
import AuthPages from "./pages/AuthPages";
import ResidentDashboard from "./pages/ResidentDashbord";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/" element={<AuthPages />} />

      {/* Protected */}
        <Route
          path="AdminDashboard"
          element={
           
              <AdminDashboard />
          
          
          }
        />  <Route
          path="ResidentDashbord"
          element={
           
              <ResidentDashboard />
          
          
          }
        /> 


       

      </Routes>
    </BrowserRouter>
  );
}

export default App;
