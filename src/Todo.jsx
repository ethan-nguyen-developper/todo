import { useEffect, useState } from "react"

function Todo() {
    const  [todo, setTodo] = useState("")
    const [todos, setTodos] = useState(JSON.parse(localStorage.getItem("Todos")) || [])
    const [error, setError] = useState(false)

    useEffect(() => {
        localStorage.setItem("Todos", JSON.stringify(todos))
    }, [todos])

    function createTodo() {
        if(todo !== "") {
            setTodos([ ... todos, {
                text: todo,
                checked: false
            }])
            setTodo("")
            setError(false)
        } else {
            setError(true)
        }
    }

    function deleteTodo(deleteTodo) {
        setTodos([ ... todos.filter(todo => todo !== deleteTodo)])
    }

    function check(index) {
        setTodos(todos.map((todo, i) =>
            i === index
                ? { ...todo, checked: !todo.checked }
                : todo
        ))
    }

    return (
        <>
            <h1>Bienvenue sur ma todo</h1>

            <input type="text" value={todo} onChange={(e) => setTodo(e.target.value)} placeholder="Saisir votre todo..." />

            <button onClick={() => createTodo()}>Créer votre todo</button>

            {error && <p>Veuillez saisir une todo</p>}

            { todos.length>0 ?
                todos.map((todo, index) => (
                    <div key={index}>
                        <p
                            style={{
                                textDecoration: todo.checked ? "line-through" : "none",
                            }}
                            onClick={() => check(index)}
                        >
                            {todo.text}
                        </p>
                        <button onClick={() => deleteTodo(todo)}>X</button>
                    </div>
                ))
            :
                <p>Aucune todo trouvée</p>
            }
        </>
    )
}

export default Todo