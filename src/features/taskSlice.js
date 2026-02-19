

{/*
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    tasks: [
        { id: 1, text: "React", status: "PENDING" },
        { id: 2, text: "Redux", status: "PENDING" },
        { id: 3, text: "Project", status: "COMPLETED" },
    ],
    filter: "ALL",
};

const taskSlice = createSlice({
    name: "tasks",
    initialState: initialState,
    reducers: {
        addTask: function (state, action) {
            console.log("Payload is:", action.payload);
            if (action.payload !== "") {
                state.tasks.push({
                    id: Date.now(),
                    text: action.payload,
                    status: "PENDING",

                });
            }
        },

        toggleTask: function (state, action) {
            state.tasks.forEach(function (task) {
                if (task.id === action.payload) {
                    if (task.status === "COMPLETED") {
                        task.status = "PENDING";
                    } else {
                        task.status = "COMPLETED";
                    }
                }
            });
        },

        deleteTask: function (state, action) {
            state.tasks = state.tasks.filter(function (task) {
                return task.id !== action.payload;
            });
        },

        setFilter: function (state, action) {
            state.filter = action.payload;
        },
    },
});

export const { addTask, toggleTask, deleteTask, setFilter } =
    taskSlice.actions;

export default taskSlice.reducer;


import { createSlice } from "@reduxjs/toolkit";

// Load saved tasks from localStorage
const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];

const initialState = {
    tasks: savedTasks,
    filter: "ALL", // Default filter is ALL, so initial tasks are visible
};

const taskSlice = createSlice({
    name: "tasks",
    initialState,
    reducers: {
        addTask: (state, action) => {
            const newTask = {
                id: Date.now(),
                text: action.payload,
                status: "PENDING",
            };
            state.tasks.push(newTask);
            localStorage.setItem("tasks", JSON.stringify(state.tasks));
        },
        deleteTask: (state, action) => {
            state.tasks = state.tasks.filter(task => task.id !== action.payload);
            localStorage.setItem("tasks", JSON.stringify(state.tasks));
        },
        toggleTask: (state, action) => {
            state.tasks.forEach(task => {
                if (task.id === action.payload) {
                    task.status = task.status === "COMPLETED" ? "PENDING" : "COMPLETED";
                }
            });
            localStorage.setItem("tasks", JSON.stringify(state.tasks));
        },
        setFilter: (state, action) => {
            state.filter = action.payload;
        },
    },
});

export const { addTask, deleteTask, toggleTask, setFilter } = taskSlice.actions;
export default taskSlice.reducer;

*/}


import { createSlice } from "@reduxjs/toolkit";

// Load tasks from localStorage if available
const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];

const initialState = {
    tasks: savedTasks,
    filter: "ALL", // default filter
};

const taskSlice = createSlice({
    name: "tasks",
    initialState,
    reducers: {
        addTask: (state, action) => {

            const newTask = {
                id: Date.now(),
                text: action.payload,
                status: "PENDING",

            };
            console.log("Payload is:", action.payload);
            state.tasks.push(newTask);
            localStorage.setItem("tasks", JSON.stringify(state.tasks));
        },
        completeTask: (state, action) => {
            state.tasks.forEach(task => {
                if (task.id === action.payload) {
                    task.status = "COMPLETED";
                }
            });
            localStorage.setItem("tasks", JSON.stringify(state.tasks));
        },
        deleteTask: (state, action) => {
            state.tasks = state.tasks.filter(task => task.id !== action.payload);
            localStorage.setItem("tasks", JSON.stringify(state.tasks));
        },
        setFilter: (state, action) => {
            state.filter = action.payload;
        },
    },
});

export const { addTask, completeTask, deleteTask, setFilter } = taskSlice.actions;
export default taskSlice.reducer;
