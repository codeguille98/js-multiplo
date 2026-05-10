const DIVIDENDO = document.getElementById("dividendo");
const DIVISOR = document.getElementById("divisor");
const RESULTADO = document.getElementById("resultado");

function calcular() {

    let dividendo = parseInt(DIVIDENDO.value);
    let divisor = parseInt(DIVISOR.value);
    /* let noValido = (divisorValue < 2 || divisorValue > 7 )
 */
    
    if ( divisor < 2 || divisor > 7 ) {

         RESULTADO.innerHTML = `!El divisor debe estar entre 2 y 7! `;
         return;    

    } else {
        let esMultiplo = ((dividendo % divisor) === 0  )

        if (esMultiplo){
             RESULTADO.innerHTML = `el ${dividendo} es  multiplo de ${divisor}`;
        } else {
            RESULTADO.innerHTML = `el ${dividendo} no es  multiplo de ${divisor}`;

        }

  
    } 
    
  
}