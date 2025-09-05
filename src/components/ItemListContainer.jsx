function ItemListContainer({ greeting }) {
  return (
    <>
    {/* Container */}
        <section style={styles.container}>
            <h2 style={styles.title}>{greeting}</h2>
    {/* Mensaje */}
            <p style={styles.text}>
                Explora nuestra selección de notebooks de última generación, ideales para trabajo, estudio y gaming. 🚀
            </p>
        </section>
    </>
  )
}

export default ItemListContainer

const styles = {
  container: {
    minHeight: "70vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    padding: "3rem",
    backgroundColor: "#b3690a",
    textAlign: "center"
  },
  title: {
    color: "#fff2db",
    fontSize: "2.5rem",
    margin: 0,
  },
  text: {
    marginTop: "1rem",
    fontSize: "1.2rem",
    color: "#fff2db",
    maxWidth: "600px",
  }
}

