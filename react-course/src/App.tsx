import { Counter } from './Counter';
import {Table} from './Table';
import { VendingMachine } from './VendingMachine';

function App() {
  const array = [1,2,3];
  const input = [1,2,3,4,5,6,7];

  return (
    <>
      <h1>{array}</h1>
      <button type="button" onClick={() => console.log('Hello')}>
        Hello world
      </button>

      <Table pole={input} />

      <VendingMachine />

      <Counter />
      <Counter />
      <Counter />
    </>
  );
}

export default App
