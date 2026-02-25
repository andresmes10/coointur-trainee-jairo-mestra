function ListaConductores({ conductores, seleccionar }) {
  return (
    <table border="1" cellPadding="10" style={{ marginTop: "20px" }}>
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Cédula</th>
          <th>Placa</th>
          <th>Tipo</th>
          <th>Estado</th>
        </tr>
      </thead>
      <tbody>
        {conductores.map((conductor) => (
          <tr 
            key={conductor.id}
            onClick={() => seleccionar(conductor)}
            style={{ cursor: "pointer" }}
          >
            <td>{conductor.nombre}</td>
            <td>{conductor.cedula}</td>
            <td>{conductor.placa}</td>
            <td>{conductor.tipo}</td>
            <td
              style={{
                color: conductor.estado === "Activo" ? "green" : "red",
                fontWeight: "bold",
              }}
            >
              {conductor.estado}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ListaConductores;