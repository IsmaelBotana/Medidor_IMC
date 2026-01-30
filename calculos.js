let calculo_de_imc = document.getElementById("form_success")
formulario_validado.style.display = "none"

function mostrarResultado(){
    let peso = document.getElementById("peso_from")
     let altura = document.getElementById("altura_from")

     let nombre_error = document.getElementById("nombre_error")
            nombre_error.innerHTML = ""
            nombre_error.style.display = "none"

    let error = false

    console.log("peso", peso.value)

    if (peso.value.length < 1) {
        nombre_error.innerHTML = "Introduzca un peso"
        nombre_error.style.display = "block"
        error = true
    }


    console.log("altura", altura.value)

    if (altura.value.length < 1) {
        mail_error.innerHTML = "Introduzca una altura"
        mail_error.style.display = "block"
        error = true
    }

    if(!error){

    }
}