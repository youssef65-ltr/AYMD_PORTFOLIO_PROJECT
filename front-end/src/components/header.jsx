
import logo from "../assets/logoaymd.png" 
import {Link} from "react-router-dom"
import '../styles/header.css'

export default function Header() {
    return (
        <header id="header">
            <img src={logo} alt="AYMD_LOGO" id="logo-header"/>
            <div id="header-items">
                <Link to="/">QUI SOMMES-NOUS</Link>
                <Link to="/">NOS SOLUTIONS</Link>
                <Link to="/">CONTACT</Link>
                <Link to="/blog">BLOG</Link>
            </div>
        </header>
    )
}