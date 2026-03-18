document.getElementById("loginForm").addEventListener("submit",function(e){

e.preventDefault()

let m=document.getElementById("matricula").value
let p=document.getElementById("password").value
let error=document.getElementById("error")

if(m==="" || p===""){
error.innerText="Complete todos los campos"
return
}

if(m==="admin" && p==="1234"){
alert("Bienvenido al SIAA")
}else{
error.innerText="Datos incorrectos"
}
})