import { useCallback, useState } from 'react';

function App() {

  const [count, setCount] = useState(0);

  const incrementar = useCallback(() => {

    setCount(prev => prev + 2);

  }, []);

  return (

    <div>

      <p>Contador: {count}</p>

      <button onClick={incrementar}>Incrementar</button>

    </div>

  );

}

export default App;