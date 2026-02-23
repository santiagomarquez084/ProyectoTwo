import { Link } from "react-router-dom";

const Inicio = () => {
    return (
        <div>

            {/* Hero Section */}
            <section className="bg-primary text-white text-center py-5">
                <div className="container">
                    <h1 className="display-4 fw-bold">
                        Bienvenido a Mi Proyecto Web
                    </h1>
                    <p className="lead mt-3">
                        Aplicación desarrollada con React, Vite y Bootstrap
                        enfocada en diseño moderno y rendimiento.
                    </p>

                    <div className="mt-4">
                        <Link to="/caracteristicas" className="btn btn-light btn-lg me-3">
                            Ver Características
                        </Link>
                        <Link to="/historia" className="btn btn-outline-light btn-lg">
                            Nuestra Historia
                        </Link>
                    </div>
                </div>
            </section>

            {/* Sección Informativa */}
            <section className="py-5">
                <div className="container">
                    <div className="row text-center">

                        <div className="col-md-4 mb-4">
                            <h4 className="fw-bold text-primary">🚀 Rápido</h4>
                            <p>
                                Carga optimizada gracias a Vite
                                para una experiencia fluida.
                            </p>
                        </div>

                        <div className="col-md-4 mb-4">
                            <h4 className="fw-bold text-primary">📱 Adaptable</h4>
                            <p>
                                Diseño completamente responsive
                                para cualquier dispositivo.
                            </p>
                        </div>

                        <div className="col-md-4 mb-4">
                            <h4 className="fw-bold text-primary">🧩 Modular</h4>
                            <p>
                                Arquitectura basada en componentes
                                reutilizables de React.
                            </p>
                        </div>

                    </div>
                </div>
            </section>

        </div>
    );
};

export default Inicio;
