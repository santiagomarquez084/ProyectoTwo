const Caracteristicas = () => {
    return (
        <div className="container mt-5">

            <div className="text-center mb-5">
                <h1 className="display-5 fw-bold text-primary">
                    Características del Proyecto
                </h1>
                <p className="lead">
                    Funcionalidades principales desarrolladas con React + Vite + Bootstrap
                </p>
            </div>

            <div className="row">

                {/* Tarjeta 1 */}
                <div className="col-md-4 mb-4">
                    <div className="card shadow h-100">
                        <div className="card-body text-center">
                            <h5 className="card-title fw-bold">
                                ⚡ Alto Rendimiento
                            </h5>
                            <p className="card-text">
                                Gracias a Vite, la aplicación carga rápidamente
                                y ofrece una experiencia fluida al usuario.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Tarjeta 2 */}
                <div className="col-md-4 mb-4">
                    <div className="card shadow h-100">
                        <div className="card-body text-center">
                            <h5 className="card-title fw-bold">
                                📱 Diseño Responsive
                            </h5>
                            <p className="card-text">
                                Adaptable a dispositivos móviles, tablets
                                y computadoras usando Bootstrap 5.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Tarjeta 3 */}
                <div className="col-md-4 mb-4">
                    <div className="card shadow h-100">
                        <div className="card-body text-center">
                            <h5 className="card-title fw-bold">
                                🔄 Navegación Dinámica
                            </h5>
                            <p className="card-text">
                                Implementación de React Router para navegación
                                sin recarga de página.
                            </p>
                        </div>
                    </div>
                </div>

            </div>

        </div>
    );
};

export default Caracteristicas;
