import { useJoke } from "./useJoke";

export function Joke() {
    const { joke, history, isLoading, reload } = useJoke();

    return <div>
        <button onClick={reload}>nacti joke</button>
        {isLoading ? <div>LOADING...</div> : <p>{joke}</p>}
        <ul>
            {history.map(joke => <li>{joke}</li>)}
        </ul>
    </div>
}