const MyNav = function (props) {
  return (
    <nav className="navbar navbar-expand-lg bg-dark mb-3 ">
      <div className="container-fluid">
        <ul className="navbar-nav">
          <li className="nav-item">
            <a className="nav-link active text-light" aria-current="page" href="#">
              {props.home}
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link text-white" href="#">
              {props.about}
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link text-light" href="#">
              {props.browse}
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};
export default MyNav;
