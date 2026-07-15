const Paciente = require('../models/paciente')

let resposta = document.getElementById('resposta')

let progPrincipal = document.getElementById('progPrincipal')

progPrincipal.addEventListener('click', () => {
    let nome = document.getElementById('nome').value
    let peso = Number(document.getElementById('peso').value)
    let altura = Number(document.getElementById('altura').value)
    let circCintura = Number(document.getElementById('circCintura').value)
    let circQuadril = Number(document.getElementById('circQuadril').value)
    let genero = document.getElementById('genero').value

    console.log(`Nome: ${nome}`)
    console.log(`Nome: ${peso}`)
    console.log(`Nome: ${genero}`)

    let paciente1 = new Paciente(nome, peso, altura, circCintura, circQuadril, genero)

    console.log(paciente1)

    let imc = paciente1.calcularIMC()
    let classficiarIMC = paciente1.classificarIMC()
    let rcq = paciente1.calcularRCQ()
    let classificarRCQ = paciente1.classificarRCQ()

    resposta.innerHTML = ``
    resposta.innerHTML += `o IMC do paciente ${paciente1.nome} é: ${imc.toFixed(2)} `
    resposta.innerHTML += `a sua classificação do IMC é: ${classficiarIMC} `
    resposta.innerHTML += `o RCQ do paciente ${paciente1.nome} é: ${rcq.toFixed(2)} `
    resposta.innerHTML += `a sua classificação do RCQ é: ${classificarRCQ} `

    resposta.style.fontSize = '2.5rem'
    
}) 