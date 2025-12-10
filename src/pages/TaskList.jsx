import React from "react";
import { useState, useEffect } from "react";
import { getTasks, deleteTask } from "../api/api";

function TaskList() {

    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
// 1. import React + useState + useEffect
// 2. import { getTasks, deleteTask } from "../api/api";

// 3. function TaskList() {

//     4. tasks state
//     5. loading state

//     6. loadTasks function

//     7. useEffect to run loadTasks once

//     8. handleDelete function

//     9. return (
//         - If loading → show "Loading..."
//         - Else → loop through tasks and display:
//             - title
//             - description
//             - completed status
//             - delete button
//             - edit button (we'll handle later)
//         )
// }

// 10. export default TaskList
