import { Link, useLocation } from "react-router-dom";
import User from "../../assets/images/user.png"
import LogOut from "../../assets/images/log-out.png"
import "./Sidebar.css"

export default function Sidebar() {
  const location = useLocation();

  const menuItems = [
    { to: "/lojista/registrar", label: "Registrar vendas" },
    { to: "/lojista/dashboard", label: "Dashboard" },
    { to: "/lojista/conta", label: "Conta" },
  ];

  return (
    <aside className="sidebar">
      <div className="profile">
        <div className="avatar"><img src={User} /></div>
        <span className="username">Usuário</span>
      </div>

      <nav className="menu">
        {menuItems.map(item => (
          <Link
            key={item.to}
            to={item.to}
            className={`menu-item ${location.pathname === item.to ? "active" : ""}`}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <Link to="/" className="logout-btn">
        <span>Sair</span>
        <img src={LogOut} />
      </Link>
    </aside>
  );
}
