import axios from "axios";
import { useEffect, useState } from "react";

type JokeResponse = {
    value: string;
}

export function useJoke() {
    const [joke, setJoke] = useState<string | null>(null);
    const [history, setHistory] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        fetchJoke();
    }, []);

    async function fetchJoke() {
        if (joke) {
            setHistory([joke, ...history]);
        }

        setIsLoading(true);
        const response = await axios.get<JokeResponse>('https://api.chucknorris.io/jokes/random');
        setJoke(response.data.value);
        setIsLoading(false);
    }

    return {
        joke: joke,
        history,
        isLoading: isLoading,
        reload: fetchJoke
    }
}