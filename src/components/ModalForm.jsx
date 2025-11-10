// src/components/ModalForm.jsx
export default function ModalForm({ id, title, onSubmit, children }) {
    return (
        <div className="modal fade" id={id} tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow-lg rounded-4">
            <div className="modal-header bg-success text-white">
                <h5 className="modal-title">{title}</h5>
                <button
                type="button"
                className="btn-close btn-close-white"
                data-bs-dismiss="modal"
                ></button>
            </div>
            <form onSubmit={onSubmit}>
                <div className="modal-body">{children}</div>
                <div className="modal-footer">
                <button
                    type="button"
                    className="btn btn-outline-secondary"
                    data-bs-dismiss="modal"
                >
                    Cancelar
                </button>
                <button type="submit" className="btn btn-success">
                    Guardar
                </button>
                </div>
            </form>
            </div>
        </div>
        </div>
    );
}
