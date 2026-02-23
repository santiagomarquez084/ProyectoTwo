const Pie = () => {
    return (
        <footer className="bg-dark text-light pt-4 mt-5 border-top">
            <div className="container">

                <div className="row text-center text-md-start">

                    {/* Información del proyecto */}
                    <div className="col-md-4 mb-3">
                        <h5 className="fw-bold">Proyecto React + Vite</h5>
                        <p className="small">
                            Aplicación web desarrollada utilizando React,
                            Vite y Bootstrap para una experiencia moderna
                            y responsive.
                        </p>
                    </div>

                    {/* Enlaces rápidos */}
                    <div className="col-md-4 mb-3">
                        <h5 className="fw-bold">Enlaces</h5>
                        <ul className="list-unstyled">
                            <li>Inicio</li>
                            <li>Características</li>
                            <li>Historia</li>
                        </ul>
                    </div>

                    {/* Información del autor */}
                    <div className="col-md-4 mb-3">
                        <h5 className="fw-bold">Desarrollador</h5>
                        <p className="small mb-1">
                            Santiago Márquez
                        </p>
                        <p className="small">
                            © 2026 Todos los derechos reservados
                        </p>
                    </div>

                </div>

                <hr className="border-secondary" />

                <div className="text-center pb-3 small">
                    Hecho con ❤️ usando React y Bootstrap
                </div>

            </div>
        </footer>
    );
};

export default Pie;
