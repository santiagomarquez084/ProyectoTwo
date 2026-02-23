const Encabezado = () => {
    return (
        <header className="bg-primary text-white py-4 shadow">
            <div className="container text-center">

                <h1 className="display-4 fw-bold">
                    Sistema de Gestión Web
                </h1>

                <p className="lead">
                    Plataforma desarrollada con React y Bootstrap
                </p>

                <hr className="bg-light w-50 mx-auto" />

                <div className="d-flex justify-content-center gap-3 mt-3">
                    <span className="badge bg-light text-dark fs-6">
                        React
                    </span>
                    <span className="badge bg-warning text-dark fs-6">
                        Bootstrap
                    </span>
                    <span className="badge bg-success fs-6">
                        Responsive
                    </span>
                </div>

            </div>
        </header>
    );
};

export default Encabezado;
