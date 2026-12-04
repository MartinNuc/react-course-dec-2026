import axios from "axios";
import { useEffect, useState } from "react";

type JokeResponse = {
    value: string;
}

export function Joke() {
    const [joke, setJoke] = useState<string | null>(null);

    useEffect(() => {
        fetchJoke();
    }, []);

    async function fetchJoke() {
        const response = await axios.get<JokeResponse>('https://api.chucknorris.io/jokes/random');
        setJoke(response.data.value);
    }

    return <div>
        <button onClick={fetchJoke}>nacti joke</button>
        <p>{joke}</p>
    </div>
}