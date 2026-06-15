import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const PrivateRoute = ({ children }) => {

  const { user } = useContext(AuthContext); /*user esta pidiendo el contexto que es traido desde AuthContext*/ 

  return user ? children : <Navigate to="/login" />; /*Con este codigo indicamos que si el contexto traido existe se retorne children que es </paguina>*/
}; /* Si en caso el contexto no existe (usuario no esta logueado) react redirijira a login */

export default PrivateRoute;