import { Link } from "react-router-dom";

const Navbar = () => {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">
            <div className="container">

                {/* Logo / Marca */}
                <Link className="navbar-brand fw-bold" to="/">
                    MiProyecto
                </Link>

                {/* Botón responsive */}
                <button 
                    className="navbar-toggler" 
                    type="button" 
                    data-bs-toggle="collapse" 
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* Enlaces */}
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto">

                        <li className="nav-item">
                            <Link className="nav-link" to="/">
                                Inicio
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/caracteristicas">
                                Características
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/historia">
                                Historia
                            </Link>
                        </li>

                        
                        <li className="nav-item">
                            <Link className="nav-link" to="/santiago">
                                santiago
                            </Link>
                        </li>

                    </ul>
                </div>

            </div>
        </nav>
    );
};

export default Navbar;
