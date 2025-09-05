import cartIcon from "../assets/carrito-de-compras.png"

function CartWidget() {
  return (
    <div style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: "0.5rem" }}>
      <img src={cartIcon} alt="Carrito" style={{ width: "40px", height: "40px" }} />
      <span style={{ fontWeight: "bold" }}>0</span>
    </div>
  )
}

export default CartWidget

