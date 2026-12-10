import { useState } from 'react'
import Button from './Button'
import Input from './Input'
import Alert from './Alert'

const produtos = [
  { id: 1, nome: 'Camiseta', preco: 49.9 },
  { id: 2, nome: 'Boné', preco: 29.9 },
  { id: 3, nome: 'Tênis', preco: 199.9 },
  { id: 4, nome: 'Mochila', preco: 89.9 },
]

function Carrinho() {
  const [carrinho, setCarrinho] = useState([])
  const [adicionado, setAdicionado] = useState(null)
  const [nome, setNome] = useState('')
  const [erro, setErro] = useState(false)
  const [sucesso, setSucesso] = useState(false)

  function adicionar(produto) {
    setCarrinho([...carrinho, { ...produto, chave: Date.now() }])
    setAdicionado(produto.id)
    setSucesso(false)
    setTimeout(() => setAdicionado(null), 1000)
  }

  function remover(chave) {
    setCarrinho(carrinho.filter((item) => item.chave !== chave))
  }

  function finalizar() {
    if (nome.trim() === '') {
      setErro(true)
      setSucesso(false)
    } else {
      setErro(false)
      setSucesso(true)
      setCarrinho([])
      setNome('')
    }
  }

  const total = carrinho.reduce((soma, item) => soma + item.preco, 0)

  return (
    <div className="p-4 space-y-6">
      <div>
        <h2 className="mb-2 text-xl font-bold">Produtos</h2>
        <div className="space-y-2">
          {produtos.map((produto) => (
            <div
              key={produto.id}
              className="flex items-center justify-between p-3 bg-white border rounded shadow-sm"
            >
              <span>
                {produto.nome} - R$ {produto.preco.toFixed(2)}
              </span>
              <Button
                variant={adicionado === produto.id ? 'secondary' : 'primary'}
                onClick={() => adicionar(produto)}
              >
                {adicionado === produto.id ? 'Adicionado ✓' : 'Adicionar'}
              </Button>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="mb-2 text-xl font-bold">Carrinho</h2>
        {carrinho.length === 0 ? (
          <p className="text-gray-500">Carrinho vazio.</p>
        ) : (
          <div className="space-y-2">
            {carrinho.map((item) => (
              <div
                key={item.chave}
                className="flex items-center justify-between p-3 bg-white border rounded"
              >
                <span>
                  {item.nome} - R$ {item.preco.toFixed(2)}
                </span>
                <Button variant="danger" onClick={() => remover(item.chave)}>
                  Remover
                </Button>
              </div>
            ))}
          </div>
        )}
        <p className="mt-4 text-lg font-bold">Total: R$ {total.toFixed(2)}</p>

        {carrinho.length > 0 && (
          <div className="mt-4 space-y-2">
            <h2 className="text-xl font-bold">Checkout</h2>
            <Input
              placeholder="Seu nome"
              value={nome}
              onChange={(e) => {
                setNome(e.target.value)
                setErro(false)
              }}
              variant={erro ? 'error' : 'default'}
            />
            {erro && <p className="text-sm text-red-600">O nome é obrigatório.</p>}
            <Button variant="primary" onClick={finalizar}>Finalizar compra</Button>
          </div>
        )}

        {sucesso && <Alert variant="success">Compra finalizada com sucesso!</Alert>}
      </div>
    </div>
  )
}

export default Carrinho