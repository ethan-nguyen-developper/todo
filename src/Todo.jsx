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
            <h1 className="titles">Bienvenue sur ma todo</h1>

            <p className="texts">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Voluptate amet voluptatibus laboriosam, repudiandae saepe eos ullam, corrupti eaque a deleniti ipsum consectetur, excepturi deserunt placeat nam asperiores cupiditate libero sed.</p>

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