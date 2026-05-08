
import { Link } from "react-router-dom";


const style = {
    backgroundColor : "black" ,
    display : "flex" ,
    justifyContent : "center" ,
    alignItems : "center",
    minHeight : "100vh"
}

const styleLink = {
    backgroundColor : "white" ,
    textDecoration : "none" ,
    padding : "10px",
    borderRadius : "8px",
    color : "black",
}

export default function AdminPage() {
    return (
        <section id="admin-access-pages" style={style}>
            <Link to="/clientsControle" style={styleLink}>clients</Link>
        </section>
    )
}