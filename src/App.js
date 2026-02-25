import { useState } from "react";
import "./App.css";
import { conductores as data } from "./data/conductores";
import ListaConductores from "./components/ListaConductores";
import DetalleConductor from "./components/DetalleConductor";
import FormularioConductor from "./components/FormularioConductor";

function App() {
  const [conductores, setConductores] = useState(data);
  const [busqueda, setBusqueda] = useState("");
  const [conductorSeleccionado, setConductorSeleccionado] = useState(null);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);

  const conductoresFiltrados = conductores.filter((conductor) =>
    conductor.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    conductor.cedula.includes(busqueda)
  );

  const agregarConductor = (nuevo) => {
    const nuevoConductor = {
      ...nuevo,
      id: conductores.length + 1,
    };

    setConductores([...conductores, nuevoConductor]);
    setMostrarFormulario(false);
  };

  return (
    <div className="container">
      <h1>Panel de Conductores</h1>

      {conductorSeleccionado ? (
        <DetalleConductor
          conductor={conductorSeleccionado}
          volver={() => setConductorSeleccionado(null)}
        />
      ) : mostrarFormulario ? (
        <FormularioConductor
          agregar={agregarConductor}
          cancelar={() => setMostrarFormulario(false)}
        />
      ) : (
        <>
          <input
            type="text"
            placeholder="Buscar por nombre o cédula..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            style={{ padding: "8px", width: "300px", marginTop: "10px" }}
          />

          <br /><br />

          <button onClick={() => setMostrarFormulario(true)}>
            Agregar Conductor
          </button>

          <ListaConductores
            conductores={conductoresFiltrados}
            seleccionar={setConductorSeleccionado}
          />
        </>
      )}
    </div>
  );
}

export default App;