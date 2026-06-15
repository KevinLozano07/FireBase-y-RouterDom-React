import '../modal.css'

const Modal = () => {
    return (
        <div className="modal-backdrop">
            <div className='modal-card' role='dialog' aria-modal="true" aria-labelledby='modal-title'>
                <button className='modal-close' aria-label="Cerrar">✕</button>
                <p className='modal-match-label'></p>
                <h3 className='modal-title'>Resultado del partido</h3>

                <div className='modal-score-row'>
                    <span className='modal-team'>—</span>
                    <input className='modal-score-input' type='number' min={0} max={30} defaultValue={0} />
                </div>
                <div className='"modal-vs'>vs</div>
                <div className='modal-score-row'>
                    <span className='modal-team'>—</span>
                    <input className='modal-score-input' type='number' min={0} max={30} defaultValue={0} />
                </div>

                <div className='modal-penalty' style={{ display: 'none' }}>
                    <p className='modal-penalty-label'>Empate — ¿quién gana por penales?</p>
                    <div className='modal-penalty-btns'>
                        <button className='btn-penalty'></button>
                        <button className='btn-penalty'></button>
                    </div>
                </div>

                <div className='modal-actions'>
                    <button className='btn-cancel'>Cancelar</button>
                    <button className='btn-confirm'>Confirmar resultado</button>
                </div>
            </div>
        </div>
    )
}

export default Modal