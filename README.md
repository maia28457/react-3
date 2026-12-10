# Atividade 3 - Estado com useState (Carrinho de Compras)

App React com Vite e Tailwind CSS contendo um contador e um carrinho de compras com adicionar, remover, cálculo do total e checkout com validação.

## Reflexão

**Por que não devemos mutar o estado diretamente (ex: `carrinho.push(item)`) e qual a importância do spread operator (`[...carrinho, item]`) no React?**

### Por que não mutar o estado

O React só redesenha a tela quando percebe que o estado mudou, e ele faz isso comparando o valor antigo com o novo. Se eu uso `carrinho.push(item)`, altero o mesmo array que já existia, então para o React o valor continua sendo "o mesmo" e a tela pode não atualizar. Além disso, mudar o estado sem usar a função atualizadora (`setCarrinho`) pode causar bugs difíceis de achar.

### Importância do spread operator

O spread operator (`...`) copia os itens do array antigo para um array novo. Com `setCarrinho([...carrinho, item])`, eu crio um array novo com o item adicionado, sem alterar o original. Como a referência é diferente, o React percebe a mudança e atualiza a tela corretamente. Isso é o que chamamos de imutabilidade do estado.