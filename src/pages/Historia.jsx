const Historia = () => {
    return (
        <div className="container mt-5">

            <div className="text-center mb-5">
                <h1 className="display-5 fw-bold text-primary">
                    Nuestra Historia
                </h1>
                <p className="lead">
                    Conoce cómo nació este proyecto y su evolución
                </p>
            </div>

            <div className="row align-items-center">

                {/* Columna de texto */}
                <div className="col-md-6 mb-4">
                    <h4 className="fw-bold">Inicio del Proyecto</h4>
                    <p>
                        Este proyecto fue desarrollado como una práctica académica
                        con el objetivo de aprender React, Vite y Bootstrap.
                        La meta principal fue comprender la estructura de una
                        aplicación moderna basada en componentes.
                    </p>

                    <h4 className="fw-bold mt-4">Evolución</h4>
                    <p>
                        A medida que avanzó el desarrollo, se implementó
                        navegación dinámica con React Router, diseño
                        responsive y organización modular del código.
                    </p>

                    <h4 className="fw-bold mt-4">Objetivo Actual</h4>
                    <p>
                        Crear aplicaciones escalables, modernas y bien
                        estructuradas siguiendo buenas prácticas
                        de desarrollo frontend.
                    </p>
                </div>

                {/* Columna visual */}
                <div className="col-md-6 mb-4 text-center">
                    <div className="card shadow p-4">
                        <h5 className="fw-bold text-secondary">
                            Tecnologías Utilizadas
                        </h5>
                        <ul className="list-group list-group-flush mt-3">
                            <li className="list-group-item">React</li>
                            <li className="list-group-item">Vite</li>
                            <li className="list-group-item">Bootstrap 5</li>
                            <li className="list-group-item">React Router</li>
                        </ul>
                    </div>
                </div>

            </div>

        </div>
    );
};

export default Historia;

