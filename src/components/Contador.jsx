import { useState } from 'react'
import Button from './Button'

function Contador() {
  const [contador, setContador] = useState(0)

  return (
    <div className="p-4 space-y-2">
      <p className="text-xl font-bold">Contador: {contador}</p>
      <div className="flex gap-2">
        <Button variant="primary" onClick={() => setContador(contador + 1)}>+1</Button>
        <Button variant="danger" onClick={() => setContador(contador - 1)}>-1</Button>
        <Button variant="secondary" onClick={() => setContador(0)}>Zerar</Button>
      </div>
    </div>
  )
}

export default Contador