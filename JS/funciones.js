//creo una función que limitara los caracteres prohibida usar en mi cuadro de texto
function remplazar(elemento){
  let texto = elemento.value.split(/[^a-z, ]+/g); //creo una variable que actuara como un arreglo a partir de la frase pero solo permitirá los caracteres (a - z) minúsculas y el espacio en blanco estar dentro de la celdas y los demás los ignorara.
  //En caso de que la fase empieza con un carácter prohibido, ese carácter se guardara en la primera celda como espacio vació. 
  texto = texto.join(""); //le indico que unifique todos los contenidos de las celdas como una cadena de caracteres pero las celdas que están en blanco las ignore
  if(elemento.value!=texto){
    alert("El programa no permite vocales con tildes, mayúsculas y símbolos.");
  }
  elemento.value = texto;
}

// creo función de codificar
function encriptar(){
  let fe = '!Ingrese un texto para comenzar.';
  if(frase.value == ""){ // valido si el contenido del imput esta vació o no a traves de la id
    alert("Porfavor ingrese una palabra para codificar"); 
  } else {    
    let ini=0;
    var cant = frase.value.length; // calculo la cantidad de carácter que tiene
    let enc= frase.value.split(''); // creo un arreglo a partir de la frase (cada carácter tendrá su propia celda) para cambiar las casillas requeridas
    // compruebo cada casilla para cambiar las vocales
    while (ini < cant) {

        if(enc [ini] == "a"){ enc [ini] = 'ai'; } // remplazo la vocal en la casilla correspondiente
        if(enc [ini] == "e"){ enc [ini] = 'enter'; }
        if(enc [ini] == "i"){ enc [ini] = 'imes'; }
        if(enc [ini] == "o"){ enc [ini] = 'ober'; }
        if(enc [ini] == "u"){ enc [ini] = 'ufat'; }

        fe=enc.join(""); //le indico que unifique todos los contenidos de las celdas como una cadena de caracteres pero las celdas que están en blanco las ignore
        ini = ini + 1;
    }
  }
  respuesta.value = fe; //el cuadro de texto remplazara su contenido con el contenido de la variable

  if(fe != "!Ingrese un texto para comenzar."){   //si el programa codifico la frase, el botón se habilita
    let btncop = document.getElementById('cop');  //el botón copiar se habilita
    btncop.disabled = false;
    
    let encontrar = document.getElementById('búsqueda'); //La imagen cambia
    encontrar.setAttribute("src", "IMG/lleno.gif");

    let titulo = document.getElementById('mensaje'); //El titulo cambia
    titulo.innerHTML="El texto codificado es";
  }

}

// función de decodificar
function copiar(){
  let encontrar = document.getElementById('búsqueda');
  let titulo = document.getElementById('mensaje');
  let btncop = document.getElementById('cop');

  encontrar.setAttribute("src", "IMG/vació.png"); //La imagen cambia
  titulo.innerHTML="Ningún texto fue encontrado"; //El titulo cambia
  navigator.clipboard.readText().then((clipText) => (document.querySelector(".cliptext").innerText = clipText),); //Solicito que admita la función de copiar al portapapeles el navegador del móvil
  navigator.clipboard.writeText(respuesta.value); //El mensaje es copiado al portapapeles
  respuesta.value = ""; //el cuadro de texto remplazara su contenido con el contenido de la variable
  alert("La palabra se copio con éxito"); 
  btncop.disabled = true; //deshabilito el botón
}

// función de decodificar
function desencriptar(){
  let fd = '!Ingrese un texto para comenzar.'; //creo la variable de texto vació para contener la frase modificado
  if(frase.value == ""){  // valido si el contenido del imput esta vació o no a traves de la id
    alert("Porfavor ingrese una palabra para decodificar"); 
  } else {
    fd=frase.value.replaceAll("ai","a").replaceAll("enter","e").replaceAll("imes","i").replaceAll("ober","o").replaceAll("ufat","u"); // mi variable tendrá la frase y realizara un remplazo total de todas las coincidencia que tenga
  }

  respuesta.value = fd; //el cuadro de texto remplazara su contenido con el contenido de la variable

    if(fd != "!Ingrese un texto para comenzar."){   //si el programa codifico la frase, el botón se habilita
      let btncop = document.getElementById('cop'); //el botón copiar se habilita
      btncop.disabled = false;

      let encontrar = document.getElementById('búsqueda'); //La imagen cambia
      encontrar.setAttribute("src", "IMG/lleno.gif");

      let titulo = document.getElementById('mensaje'); //El titulo cambia
      titulo.innerHTML="El texto decodificado es";

    }
}