function anyadirPersona(){
	const nombre=document.getElementById("entrada").value;
	if(nombre==""){
		alert("Error")
	}
	else {
	document.getElementById("lista").innerHTML+=("<li>"+nombre+ " presente </li>");
	//vaciar el campo de entrada
	document.getElementById("entrada").value="";

	}
}
function validaciono(){
	const estadoCheck = document.getElementById("validacion").checked;
	if(estadoCheck){//si estan aceptadas
		document.getElementById("boton").disabled=false;
	}
	else {//no estan aceptadas
		document.getElementById("boton").disabled=true
	}
}