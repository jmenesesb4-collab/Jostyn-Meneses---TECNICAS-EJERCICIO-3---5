document.getElementById("btn-calcular").addEventListener("click", function(){

    let numero = parseInt(document.getElementById("txt-numero").value)

    if(isNaN(numero) || numero < 0){
        document.getElementById("txt-respuesta").value = "Ingrese un número válido"
        return
    }

    let fact = 1
    let proceso = ''

    for(let i = numero; i >= 1; i--){
        fact = fact * i
        proceso += i
        if(i > 1){
            proceso += 'x'
        }
    }

    document.getElementById("txt-respuesta").value = numero + '! = ' + proceso + ' = ' + fact
})