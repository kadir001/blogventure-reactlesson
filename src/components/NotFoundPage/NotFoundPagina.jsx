import { Link } from 'react-router-dom'
import './NotFoundPagina.css'

function NotFoundPagina() {
    return (
        <section className="not-found-page">
            <p className="not-found-code">404</p>
            <h1>Pagina niet gevonden</h1>
            <p>Deze pagina bestaat niet (meer). Kies een pagina via het menu.</p>
            <Link className="not-found-link" to="/">Terug naar Home</Link>
        </section>
    )
}

export default NotFoundPagina
