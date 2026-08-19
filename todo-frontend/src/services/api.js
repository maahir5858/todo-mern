const mapServeItemToLocalItem = (serverItem) => {
    return {
        id: serverItem._id,
        text: serverItem.task,
        deadline: serverItem.date,
        completed: serverItem.completed,
        createdAt: serverItem.createdAt,
        updatedAt: serverItem.updatedAt,
    }
}

export const addItemToServer = async (task, date) => {
    const response = await fetch("http://localhost:5000/api/todos", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({task, date})
    });

    const data = await response.json();
    return mapServeItemToLocalItem(data.item);
}

export const getTodoItems = async () => {
    const response = await fetch("http://localhost:5000/api/todos");
    const data = await response.json();
    return data.map(mapServeItemToLocalItem);           // Shorter equivalent to  -->  map(todo)
}

export const toggleComplete = async (id) => {
    const response = await fetch(`http://localhost:5000/api/todos/toggle/${id}`, {
        method: 'PATCH'
    });

    const data = await response.json();
    return data;
}

export const deleteTodoFromServer = async (id) => {
    await fetch(`http://localhost:5000/api/todos/delete/${id}`, {
        method: 'DELETE'
    });
}
