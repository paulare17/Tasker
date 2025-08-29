import { useState } from "react";
import TaskList from "./components/TaskList";
import TaskForm from "./components/TaskForm";
import Home from "./pages/Home";
import Ejemplo from "./components/Ejemplo";
import Usuarios from "./components/Usuarios";
import Rick from "./components/Rick";


export default function App() {
  const [tasks, setTasks] = useState([
    {
      id: "t1",
      title: "Crear proyecto",
      description: "Montar Vite y limpiar plantilla",
      priority: "high",
    },
    {
      id: "t2",
      title: "Diseñar componentes",
      description: "Header, TaskList, TaskCard, Footer",
      priority: "medium",
    },
    {
      id: "t3",
      title: "Hacer css",
      description: "Montar todos los estilos",
      priority: "low",
    },
  ]);
  function addTask(task) {
    setTasks([...tasks, task]);
  }

  return (
    <div className="app">
      <Home>
        <TaskForm onAdd={addTask} />
        <TaskList tasks={tasks} />
        {/* <Contador/>
      <Cuadrado/> */}
      <Ejemplo/>
      <Usuarios/>
      <Rick/>
      </Home>
    </div>
  );
}
