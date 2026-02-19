

{/*
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    addTask,
    toggleTask,
    deleteTask,
    setFilter,
} from "../features/taskSlice";

function AddTask() {
    const dispatch = useDispatch();

    const data = useSelector(function (state) {
        return state.tasks;
    });

    const tasks = data.tasks;
    const filter = data.filter;

    const [text, setText] = useState("");
    const [showFilter, setShowFilter] = useState(false);
    const [showInput, setShowInput] = useState(false);

    // to display the filter list 

    let filteredTasks = [];

    if (filter === "ALL") {
        filteredTasks = tasks;
    } else if (filter === "COMPLETED") {
        filteredTasks = tasks.filter(function (task) {
            return task.status === "COMPLETED";
        });
    } else if (filter === "PENDING") {
        filteredTasks = tasks.filter(function (task) {
            return task.status === "PENDING";
        });
    }

    function handleAdd() {
        if (text.length > 2) {
            dispatch(addTask(text));
            setText("");
        }
    }

    function handleFilterClick() {
        if (showFilter === true) {
            setShowFilter(false);
        } else {
            setShowFilter(true);
        }
    }

    // if condition for button to print only if the value is greater than 2 
    let actionButtons = null;

    if (text.length > 2) {
        actionButtons = (
            <>
                <button
                    onClick={function () {
                        handleAdd();
                        setShowInput(false);
                    }}
                    className="bg-green-600 px-2 py-1 rounded"
                >
                    ➕
                </button>

                <button
                    onClick={function () {
                        setText("");
                        setShowInput(false);
                    }}
                    className="bg-white px-2 py-1 rounded"
                >
                    ❌
                </button>
            </>
        );
    }

    return (
        <div className="min-h-screen bg-white flex items-center justify-center">
            <div className="w-96 bg-black text-white p-6 rounded-xl">

                <h2 className="text-center text-xl font-bold mb-4">
                    Task Manager
                </h2>

                <button
                    onClick={handleFilterClick}
                    className="mb-3 px-3 py-1 bg-gray-700 rounded"
                >
                    Filter
                </button>


                {showFilter ? (
                    <div className="mb-4 space-y-1 cursor-pointer">
                        <p onClick={() => dispatch(setFilter("ALL"))}>All</p>
                        <p onClick={() => dispatch(setFilter("COMPLETED"))}>
                            Completed
                        </p>
                        <p onClick={() => dispatch(setFilter("PENDING"))}>
                            Pending
                        </p>
                    </div>
                ) : null}


                <div className="space-y-2">
                    {filteredTasks.map(function (task) {

                        let textStyle = "";

                        if (task.status === "COMPLETED") {

                        } else {
                            textStyle = "";
                        }

                        return (
                            <div
                                key={task.id}
                                className="flex justify-between items-center border border-gray-600 p-2 rounded"
                            >
                                <span className={textStyle}>{task.text}</span>

                                <div className="space-x-2">
                                    <button
                                        onClick={() => dispatch(toggleTask(task.id))}
                                        className="px-2 bg-green-600 rounded"
                                    >
                                        ✔
                                    </button>

                                    <button
                                        onClick={() => dispatch(deleteTask(task.id))}
                                        className="px-2 bg-black rounded"
                                    >
                                        ❌
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>


                <button
                    onClick={function () {
                        setShowInput(true);
                    }}
                    className="w-full mt-4 py-2 bg-white text-black rounded"
                >
                    Add
                </button>


                {showInput ? (
                    <div className="mt-3 flex items-center bg-gray-800 border border-gray-600 rounded p-2 space-x-2">

                        <input
                            type="text"
                            value={text}
                            onChange={function (e) {
                                setText(e.target.value);
                            }}
                            placeholder="Enter ..."
                            className="flex-1 bg-transparent outline-none"
                        />

                        {actionButtons}

                    </div>
                ) : null}

            </div>
        </div>
    );
}

export default AddTask;
*/}





import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTask, completeTask, deleteTask, setFilter } from "../features/taskSlice";

function AddTask() {
    const dispatch = useDispatch();
    const { tasks, filter } = useSelector(state => state.tasks);

    const [input, setInput] = useState("");       // user input
    const [showButtons, setShowButtons] = useState(false);



    //const filteredTasks = tasks.filter(task => filter === "ALL" || task.status === filter);
    let filteredTasks = [];

    if (filter === "ALL") {
        filteredTasks = tasks;
    } else if (filter === "COMPLETED") {
        filteredTasks = tasks.filter(function (task) {
            return task.status === "COMPLETED";
        });
    } else if (filter === "PENDING") {
        filteredTasks = tasks.filter(function (task) {
            return task.status === "PENDING";
        });
    }

    // Add new task (only if input length > 2)
    const handleAdd = () => {
        if (input.length > 2) {
            dispatch(addTask(input));
            setInput("");       // clear input
            setShowButtons(false);  // hide buttons
        }
    };

    return (
        <div className="min-h-screen bg-cover bg-center flex items-center justify-center"
            style={{ backgroundImage: "url('https://i.pinimg.com/736x/24/ca/2d/24ca2d9a51d1a44d3eb5fc6b4dc69657.jpg')", }}>
            <div className="w-100 h-full bg-blue-200 text-black p-6 rounded-xl">
                <h2 className="text-center text-2xl font-bold mb-4">Task Manager</h2>


                <select
                    className="mb-3 p-1 rounded text-black w-40 bg-white cursor-pointer mt-5 text-center"
                    value={filter}
                    onChange={(e) => dispatch(setFilter(e.target.value))}
                >
                    <option value="ALL">All</option>
                    <option value="PENDING">Pending</option>
                    <option value="COMPLETED">Completed</option>
                </select>

                <div className="space-y-2 mt-4">
                    {filteredTasks.map(task => (
                        <div
                            key={task.id}
                            className="flex justify-between items-center border border-gray-600 p-2 rounded"
                        >

                            <span className=" text-black">{task.text}</span>

                            <div className="flex items-center space-x-2">

                                {task.status === "PENDING" ? (
                                    <button
                                        className="px-2 bg- rounded cursor-pointer"
                                        onClick={() => dispatch(completeTask(task.id))}
                                    >
                                        ✔
                                    </button>
                                ) : (
                                    <span className="text-black font-bold ">Completed!</span>

                                )}


                                <button
                                    className="px-2 bg- rounded cursor-pointer"
                                    onClick={() => dispatch(deleteTask(task.id))}
                                >
                                    ❌
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <button
                    className="w-full mt-4 py-2 bg-black text-white rounded cursor-pointer  
            hover:shadow-5xl ease-in-out"
                    onClick={() => setShowButtons(true)}
                >
                    Add
                </button>


                {showButtons && (
                    <div className="mt-3 flex items-center bg-white border  rounded p-2 space-x-2 cursor-pointer">
                        <input
                            type="text"
                            placeholder="Enter ..."
                            className="flex-1 bg-transparent outline-none text-black  decoration-white"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                        />
                        <button
                            className="px-2 bg-green-600 rounded cursor-pointer"
                            onClick={handleAdd}
                        >
                            ➕
                        </button>
                        <button
                            className="px-2 bg-white rounded cursor-pointer"
                            onClick={() => { setInput(""); setShowButtons(false); }}
                        >
                            ❌
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default AddTask;
