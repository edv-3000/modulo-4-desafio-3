const Navbar = ({ cambiarVista }) => {
    const total = 25000;
    const token = false;
    let profile = ""
    let estado = ""

    if(token === false){
       profile = "login";
       estado = "register"
    } else{
       profile = "profile";
       estado = "logout"
    }

    return(
         <nav className="navbar navbar-expand-lg bg-secondary">
  <div className="container-fluid">
    <a className="navbar-brand text-light" href="#">PIZZERIA MAMMA MIA!</a>

    <div className="collapse navbar-collapse">
      <ul className="navbar-nav w-100 gap-3">

        <li className="nav-item">
          <a href="#" onClick={() => cambiarVista("Home")} className="btn btn-light bg-secondary text-light">Home</a>
        </li>

        <li className="nav-item">
          <a href="#" onClick={() => cambiarVista("Loginpage")} className="btn btn-light bg-secondary text-light">login</a>
        </li>

        <li className="nav-item">
          <a  href="#" onClick={() => cambiarVista("Registrerpage")}  className="btn btn-light bg-secondary text-light">registrer</a>
        </li>

        <li className="nav-item ms-auto">
          <a href="#" className="btn btn-info bg-secondary text-info">Total: ${total}</a>
        </li>

      </ul>
    </div>
  </div>
</nav>
    )
}

export default Navbar