import { useEffect, useState } from "react"

function Todo() {
    const  [todo, setTodo] = useState("")
    const [todos, setTodos] = useState(JSON.parse(localStorage.getItem("Todos")) || [])

    useEffect(() => {
        localStorage.setItem("Todos", JSON.stringify(todos))
    }, [todos])

    function createTodo() {
        setTodos([ ... todos, todo])
    }

    function deleteTodo(toDelete) {
        setTodos([ ... todos.filter(todo => todo !== toDelete)])
    }

    return (
        <>
            <h1>Bienvenue sur ma todo</h1>

            <input type="text" value={todo} onChange={(e) => setTodo(e.target.value)} placeholder="Saisir votre todo..." />

            <button onClick={() => createTodo()}>Créer votre todo</button>

            { todos.length>0 ?
                todos.map((todo) => (
                    <>
                        <p key={todo}>{todo}</p>
                        <button onClick={() => deleteTodo(todo)}>X</button>
                    </>
                ))
            :
                <p>Aucune todo trouvée</p>
            }
        </>
    )
}

export default Todo