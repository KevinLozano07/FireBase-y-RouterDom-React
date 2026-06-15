import Header from "../components/Header";
import AuthButton from "../components/AuthButton";

import Bracket from "../components/Bracket";
import Modal from "../components/Modal";

const Paguina = () => {

    return (
        <>
            <Header>
                <AuthButton />
            </Header>

            <Bracket />
            <Modal />
        </>
    );
};

export default Paguina;