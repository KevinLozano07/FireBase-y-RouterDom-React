import '../layout.css'

const Header = ({ children }) => {

    return (
        <header className='site-header'>
            <div className='header-inner'>

                <div className='header-brand'>
                    <span className='brand-ball'>⚽</span>

                    <div>
                        <h1 className='brand-title'>
                            Polla Mundialista
                        </h1>

                        <p className='brand-sub'>
                            FIFA World Cup 2026 — USA · México · Canadá
                        </p>
                    </div>
                </div>

                <div className='header-legend'>
                    <span className='legend-dot legend-winner'></span>
                    <span>Ganador</span>

                    <span className='legend-dot legend-loser'></span>
                    <span>Eliminado</span>

                    <span className='legend-dot legend-pending'></span>
                    <span>Pendiente</span>
                </div>

                {children} {/*Aqui se esta indicando que si en algon momento donde se llamo a header hay un componente hijo lo cloque en este lugar (esto sucede en login y paguina)*/}

            </div>
        </header>
    )
}

export default Header