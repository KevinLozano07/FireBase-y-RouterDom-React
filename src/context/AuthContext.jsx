import { createContext, useEffect, useState } from "react";
import { auth } from "../firebase";
import { onAuthStateChanged } from "firebase/auth";

export const AuthContext = createContext(); /*Se crea un contexto vacio que se guardara en AuthContext*/

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); /*Inciamos dandole a user y setUser un estado nulo*/
  const [loading, setLoading] = useState(true); /*Usando loading y setLoading le damos un true de modo que siga verificando la sesion del usuario*/

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => { /*Usamos el onAuthStateChange para que firebase empieze a escuchar los cambios que se realizan*/ 
      setUser(currentUser); /*Si hay datos currentUser los contendra (en este caso nos referimos a la sesion del usuario)*/
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  return (
    <AuthContext.Provider value={{ user }}> {/*Con ayuda del Provider pedimos que nos entre el user que recide en AuthContext*/}
      {!loading && children} {/*Si login es falso pedimos que se muestre children*/}
    </AuthContext.Provider>
  );
}