import '../layout.css'

import { useContext } from "react";
import { useNavigate } from "react-router-dom";

import { AuthContext } from "../context/AuthContext";

import { auth } from "../firebase";

import {
    GoogleAuthProvider,
    signInWithPopup,
    signOut
} from "firebase/auth";

const provider = new GoogleAuthProvider(); /*Creamos el provedor de autentificacion de Google que firebase usara para mostrar la ventana de google*/

const AuthButton = () => {

    const { user } = useContext(AuthContext);  /*Pedimos que se nos traiga el usuario que viene desde AuthContext*/
    const navigate = useNavigate(); /*Usamos el useNavigate para cambiar de rutas mediante el codigo*/

    const handleAuth = async () => { {/*Funcion asincronica para evitar que todo se congele mietras se inicia sesion*/}
        try {
            if (user) {
                await signOut(auth); {/*En esta funcion indicamos que si el usuario cierra su sesion react lo envie a login y colocamos un await para evitar que esto suceda sin esperar la respuesta de firebase*/}
                navigate("/login");
            } else {
                await signInWithPopup(auth, provider); {/*Si el ususario accede con exito se guarda esa inforacion y se lo envia a la paguina principal*/}
                navigate("/");
            }
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="auth-section">

            {user && ( /*Simple estitica donde se indica que si el user existe traiga su avatar y su nombre para mostrarlo*/
                <>
                    <img
                        src={user.photoURL}
                        alt={user.displayName}
                        className="user-avatar"
                    />

                    <span className="user-name">
                        {user.displayName}
                    </span>
                </>
            )}

            <button onClick={handleAuth}> {/*ALgo parecido a lo anterior solo que cuando el usuario exista el boton pase a ser "cerrar sesion" caso contrario pase a ser "Iniciar sesion"*/}
                {user ? "Cerrar sesión" : "Iniciar sesión"}
            </button>

        </div>
    );
};

export default AuthButton;