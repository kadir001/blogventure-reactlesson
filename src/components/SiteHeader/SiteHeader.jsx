import { NavLink } from 'react-router-dom'
import logo from '../../assets/logo-medium.png'
import './SiteHeader.css'

function SiteHeader() {
    return (
        <header className="site-header">
            <img className="site-logo" src={logo} alt="Logo" />

            <nav className="site-nav" aria-label="Hoofdnavigatie">
                <NavLink to="/" end>Home</NavLink>
                <NavLink to="/posts" end>Alle posts</NavLink>
                <NavLink to="/posts/nieuw" end>Nieuwe post</NavLink>
            </nav>
        </header>
    )
}

export default SiteHeader