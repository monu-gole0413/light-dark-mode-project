// bg-body-tertiary

function Nav(props){
    return(<>
    <nav className={`navbar navbar-expand-lg bg-${props.mode}`} style={{color:props.mode==='white'?'black':'white'}}>
  <div className="container-fluid" style={{ color: "inherit" }}>
    <a className="navbar-brand" href="#" style={{ color: "inherit" }}>Navbar</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent" style={{ color: "inherit" }}>
      <>
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="#" style={{ color: "inherit" }}>Home</a>
        </li>
        <li className="nav-item">
          <a className="nav-link" ria-current="page" href="#" style={{ color: "inherit" }}>About</a>
        </li>
      </ul>
      </>
      {/* <form className="d-flex" role="search">
        <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
        <button className="btn btn-outline-success" type="submit">Search</button>
      </form> */}
      <div className={`form-check form-switch`}>
  <input className="form-check-input" type="checkbox" role="switch" id="switchCheckDefault" onClick={props.toggleStyle}/>
  <label className="form-check-label" htmlfor="switchCheckDefault">Enable Dark Mode</label>
</div>
    </div>
  </div>
</nav>
    </>)
}

export default Nav