document.getElementById("btn-generar").addEventListener("click", function(){

    let n = parseInt(document.getElementById("txt-n").value)

    if(isNaN(n) || n <= 0){
        alert("Ingrese un número válido")
        return
    }

    let fibonacci = []
    let a = 1, b = 1

    for(let i = 0; i < n; i++){
        fibonacci.push(a)
        let temp = a + b
        a = b
        b = temp
    }

    function esPrimo(num){
        if(num < 2) return false
        for(let i = 2; i <= Math.sqrt(num); i++){
            if(num % i === 0){
                return false
            }
        }
        return true
    }

    let primos = []

    for(let i = 0; i < fibonacci.length; i++){
        if(esPrimo(fibonacci[i])){
            primos.push(fibonacci[i])
        }
    }

    // MOSTRAR EN LA TABLA
    document.getElementById("res-fibo").textContent = fibonacci.join(", ")
    document.getElementById("res-primos").textContent = primos.join(", ")
    document.getElementById("res-cantidad").textContent = primos.length
})
