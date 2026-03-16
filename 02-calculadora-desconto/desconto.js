



function CalcularValorEconomizado(preco, desconto) {
    return preco * desconto / 100
}

function CalcularPrecoFinal(ValorEconomizado, preco) {
    return preco - ValorEconomizado
}

function colorSelect(desconto) {

    if (desconto <= 5 ) {
        return 'desconto1'
    } else if (desconto <=10) {
        return 'desconto2'
    } else  {
        return 'desconto3'
    }

}

function handleclick() {
    const preco = Number(document.getElementById('preco').value)
    const desconto = Number(document.getElementById('desconto').value)
    const resultado = document.getElementById('resultado')

    const ValorEconomizado = CalcularValorEconomizado(preco, desconto)
    const precofinal = CalcularPrecoFinal(preco, ValorEconomizado)
    const cor = colorSelect(desconto)

    resultado.textContent = `${ValorEconomizado} - ${precofinal.toFixed(2)}`
    resultado.classList.remove('desconto1','desconto2','desconto3')
    resultado.classList.add(cor)
}


