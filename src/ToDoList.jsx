// Today we learn how to create ToDo List app in react
// we using useState array
import React, { useState } from 'react'

const ToDoList = () => {
    // we have 2 state variable
    const [task, setTask] = useState([]);
    const [newTask, SetNewTask] = useState('');

    // we handle the current value from input tags html and assign it to newTask
    const handleInputChange = (e) => {
        SetNewTask(e.target.value);
    }

    const addTask = () => {
        if (newTask.trim() !== '') { // we will create task if input not emty
            setTask(task => [...task, newTask]); // add one more element to state variable
            SetNewTask(''); // reset value ot input to be emty string
        }
    }
    const deleteTask = (index) => {
        // filter element where it index not equal to clicked index and set it to Task
        setTask(task.filter((_, i) => i !== index)); 
    }
    const moveTaskUp = (index) => {
        if (index > 0) {
            const updatedTask = [...task];
            [updatedTask[index], updatedTask[index - 1]] = [updatedTask[index - 1], updatedTask[index]];
            setTask(updatedTask);
        }
    }
    const moveTaskDown = (index) => {
        if (index !== task.length - 1) {
            const updatedTask = [...task];
            [updatedTask[index], updatedTask[index + 1]] = [updatedTask[index + 1], updatedTask[index]];
            setTask(updatedTask);
        }
    }
    return (
        <div className='to-do-list'>
            <h1>ToDo List</h1>
            <input id='input' type="text" value={newTask} placeholder='Enter a task' onChange={handleInputChange} />
            <button onClick={addTask} className='add-button'>Add Task</button>
            <ol>
                {task.map((task, index) =>
                    <li key={index}>
                        <span className='text'>{task}</span>
                        <button className='delete-button' onClick={() => deleteTask(index)}>Delete</button>
                        <button className='move-button' onClick={() => moveTaskUp(index)}>☝️</button>
                        <button className='move-button' onClick={() => moveTaskDown(index)}>👇</button>
                    </li>
                )}
            </ol>
        </div>

    )
}

export default ToDoList
