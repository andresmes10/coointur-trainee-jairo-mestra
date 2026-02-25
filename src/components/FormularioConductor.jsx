import { useState } from "react";

function FormularioConductor({ agregar, cancelar }) {
  const [form, setForm] = useState({
    nombre: "",
    cedula: "",
    placa: "",
    tipo: "",
    estado: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.nombre || !form.cedula || !form.placa || !form.tipo || !form.estado) {
      alert("Todos los campos son obligatorios");
      return;
    }

    agregar(form);
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Agregar Conductor</h2>

      <form onSubmit={handleSubmit}>
        <input name="nombre" placeholder="Nombre" onChange={handleChange} /><br /><br />
        <input name="cedula" placeholder="Cédula" onChange={handleChange} /><br /><br />
        <input name="placa" placeholder="Placa" onChange={handleChange} /><br /><br />

        <select name="tipo" onChange={handleChange}>
          <option value="">Seleccione tipo</option>
          <option value="Bus">Bus</option>
          <option value="Buseta">Buseta</option>
          <option value="Colectivo">Colectivo</option>
        </select><br /><br />

        <select name="estado" onChange={handleChange}>
          <option value="">Seleccione estado</option>
          <option value="Activo">Activo</option>
          <option value="Inactivo">Inactivo</option>
        </select><br /><br />

        <button type="submit">Guardar</button>
        <button type="button" onClick={cancelar} style={{ marginLeft: "10px" }}>
          Cancelar
        </button>
      </form>
    </div>
  );
}

export default FormularioConductor;