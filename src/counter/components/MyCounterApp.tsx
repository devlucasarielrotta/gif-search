
import { useCounter } from './hooks/useCounter';

export default function MyCounterApp() {
    const {counter,handleAdd,handleSubtract,reset} = useCounter();

  return (
    <div
    style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <h1>Counter: {counter}</h1>
        <div style={{display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: '15px'}}>
            <button onClick={handleAdd}>+1</button>
            <button onClick={handleSubtract}>-1</button>
            <button onClick={reset}>RESET</button>
        </div>
    </div>
  )
}
