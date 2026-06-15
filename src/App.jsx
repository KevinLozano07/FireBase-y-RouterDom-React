import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Paguina from "./pages/Paguina";
import PrivateRoute from "./routes/PrivateRoute";

function App() {
  return (
    <BrowserRouter>  {/* Usameo sen BrowserRouter para que react pueda manejar las rutas */}
      <Routes> {/* Routers es el contenedor de las rutas */}

        <Route
          path="/login"
          element={<Login />}
        /> {/* El route usara el path para comocarle a la ruta le "/login" al final y renderizar Login.jsx */}

        <Route
          path="/"
          element={
            <PrivateRoute>
              <Paguina />
            </PrivateRoute>
          }
        /> {/* En este codigo antes de renderizar Paguina se indica que primero pase por PrivateRoute */}

      </Routes>
    </BrowserRouter>
  );
}

export default App;