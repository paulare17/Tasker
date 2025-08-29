import { useState } from "react";
import React from 'react'

export default function TaskForm({onAdd}) {

    const [title, setTitle] = useState("")
    const [priority, setPriority] = useState("medium")
    const tooShort = title.length > 0 && title.length < 3;

    function handleSubmit(e){
        e.preventDefault()
        console.log("form correcte")
        if (!title.trim() || tooShort) return 
        const newTask = {
            id: crypto.randomUUID(),
            title,
            priority,
            done: false
        }
    onAdd(newTask);
    setTitle("");
    setPriority("");    
    }

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" placeholder="introdueixi la tasca" value={title} onChange={(e)=> setTitle(e.target.value)}></input>
    {tooShort && (
        <p style={{color: "red"}}>
            El título debe tener al menos 3 caracteres
        </p>
    )}
    
    <select value={priority} onChange={(e) => setPriority(e.target.value)}>
        <option value="low">baja</option>
        <option value="medium">media</option>
        <option value="high">alta</option>
    </select>
    <button type="submit">Añadir tarea</button>

    {(title || priority) && (
         <div className="card" style={{marginTop:"12px"}}>
          <strong>Vista previa:</strong> {title || "(sin título)"} [{priority}]
        </div>
    )}
    </form>
  )
}
