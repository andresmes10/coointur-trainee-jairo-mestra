function DetalleConductor({ conductor, volver }) {
  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Detalle del Conductor</h2>

      <p><strong>Nombre:</strong> {conductor.nombre}</p>
      <p><strong>Cédula:</strong> {conductor.cedula}</p>
      <p><strong>Placa:</strong> {conductor.placa}</p>
      <p><strong>Tipo:</strong> {conductor.tipo}</p>
      <p>
        <strong>Estado:</strong>{" "}
        <span style={{
          color: conductor.estado === "Activo" ? "green" : "red",
          fontWeight: "bold"
        }}>
          {conductor.estado}
        </span>
      </p>

      <button onClick={volver} style={{ marginTop: "10px", padding: "8px" }}>
        Volver
      </button>
    </div>
  );
}

export default DetalleConductor;