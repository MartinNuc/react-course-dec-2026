import { useState } from 'react';
import { Counter } from './Counter';
import { Dropdown } from './Dropdown';
import { Joke } from './Joke';
import {Table} from './Table';
import { VendingMachine } from './VendingMachine';

function App() {
  const array = [1,2,3];
  const input = [1,2,3,4,5,6,7];
  const [count, setCount] = useState(0);

  return (
    <>
      <button onClick={() => setCount(count+1)}>inc</button>
      <h1>{array}</h1>
      <button type="button" onClick={() => console.log('Hello')}>
        Hello world
      </button>

      <Dropdown label="Open dropdown">
        Hello, this is dropdown!
      </Dropdown>

      <Table pole={input} />

      <VendingMachine />

      <Counter />
      <Counter />
      <Counter />

      <Joke />
    </>
  );
}

export default App
