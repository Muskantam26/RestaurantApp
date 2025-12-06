import { Link } from "react-router-dom";
import '../CSS/Navbar.css'

function Navbar(){
    return(
        <>
        <nav>
            <div>
                <Link className="logo" to="/">ICH</Link>
            </div>
           
             <div className="nav-links">
           <Link className="Nav-link" to="/register">Register</Link>
        <Link className="Nav-link" to="/login">Login</Link>
        <Link className="Nav-link" to="/home">Home</Link>
        <Link className="Nav-link" to="/about">About</Link> 
        <Link className="Nav-link" to="menu">Menu</Link> 
          </div>
        </nav>
        </>
    )
}
export default Navbar;