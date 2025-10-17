import { useState, useEffect } from "react"


export default function counter() {
    const [count, setCount] = useState(0)
    const [name, setName] = useState("")
    useEffect(function myEffect() {
        console.log('my effect')
    }, []);
    const increment = () => {
        setCount(c => c + 1)
    }
    const handleChange = (e) => {
        setName(e.target.value)
    }
    return (
        <div>
            <h1>{count}</h1>
            <button onClick={increment}>+1</button>
            <p>name: {name}</p>
            <input type="text" onChange={handleChange} value={name} />
        </div>
    )
}