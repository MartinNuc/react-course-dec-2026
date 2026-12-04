import { useEffect, useState } from "react";

export function Counter() {
    const [count, setCount] = useState(Number(localStorage.getItem('count') ?? 0));

    useEffect(() => {
        localStorage.setItem('count', `${count}`);
    }, [count]);

    function handleIncrement() {
        setCount(count + 1);
    }

    return <button onClick={handleIncrement}>{count}</button>
}
