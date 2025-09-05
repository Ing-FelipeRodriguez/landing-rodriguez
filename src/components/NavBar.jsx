import CartWidget from "./CartWidget"
import logo from "../assets/softech-perfil.webp"

function NavBar() {
  return (
    <>
      <nav style={styles.nav}>
        {/* Logo */}
        <img src={logo} alt="Softech" style={styles.logo} />

        {/* Links */}
        <ul style={styles.links}>
          <li><a href="#" style={styles.linkItem}>Inicio</a></li>
          <li><a href="#" style={styles.linkItem}>Notebooks oficina</a></li>
          <li><a href="#" style={styles.linkItem}>Notebooks gaming</a></li>
          <li><a href="#" style={styles.linkItem}>Notebooks diseño</a></li>
        </ul>

        {/* Carrito */}
        <CartWidget />
      </nav>
    </>
  )
}

export default NavBar

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem 2rem",
    backgroundColor: "#934713", 
    color: "#fff",
  },
  logo: {
    margin: 0,
    height: "100px",
    borderRadius: "50%",
  },
  links: {
    listStyle: "none",
    display: "flex",
    gap: "1.5rem",
  },
  linkItem: {
    color: "#fff2db",
    textDecoration: "none",
  }
}

