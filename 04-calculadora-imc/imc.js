
//  var resultdoimc

function calcularIMC(altura, peso) {
        
       let imc = peso / (altura * altura)
       return imc
}
function validarIMC(peso, altura) {
  if (peso == '' || altura == '') {
    return 'ERRO: Não deixar nenhum espaço em branco'
  }else if (peso == 0 && altura == 0) {
    return 'ERRO: colocar numeros maior que zero'
  }else if (peso >= 0.9 && peso <= 10 || altura >= 0.9 && altura <= 10) {
    return 'ERRO: colocar numeros descente para a realização do calculo'
  }
}

function resultadoIMC (){
  let imcresult
    if (calcularIMC <= 18.5) {
      imcresult = " abaixo do peso";
    } else if (calcularIMC >= 18.6 && calcularIMC <= 24.9) {
      imcresult = " peso ideal";
    } else if (calcularIMC >= 25.0 && calcularIMC <= 29.9) {
      imcresult = " levemente acima do peso";
    } else if (calcularIMC >= 30.0 && calcularIMC <= 34.9) {
      imcresult = " obesidade grau 1";
    } else if (calcularIMC >= 35.0 && calcularIMC <= 39.9) {
      imcresult = " obesidade grau 2 (severa)";
    } else if (calcularIMC >= 40.0) {
      imcresult = " obesidade grau 3 (mórbida)";
   }
   
   return imcresult
}

function colorSelect(resultadoIMC) {
  if (resultadoIMC == 'abaixo do peso' ) {
    return 'imc1'
} else if (resultadoIMC =='peso ideal') {
    return 'imc2'
} else if(resultadoIMC == 'levemente acima do peso')  {
    return 'imc3'
} else if(resultadoIMC == 'obesidade grau 1')  {
  return 'imc4'
} else if(resultadoIMC == 'obesidade grau 2 (severa)')  {
  return 'imc5'
} else if(resultadoIMC == 'obesidade grau 3 (mórbida)')  {
  return 'imc6'
}
}

function handleclick() {
    const peso = Number(document.getElementById('peso').value)
    const altura = Number(document.getElementById('altura').value)
    const resultado = document.getElementById('resultado')

    const Valorimc = calcularIMC(peso, altura)
    const precofinal = validarIMC(peso, Valorimc)
    const cor = colorSelect(resultadoIMC())

    resultado.textContent = `${ValorEconomizado} - ${precofinal.toFixed(2)}`
    resultado.classList.remove('imc1','imc2','imc3','imc4','imc5','imc6')
    resultado.classList.add(cor)

}







