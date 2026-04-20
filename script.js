/* Música */
function tocarMusica(){
    document.getElementById("musica").play();
}

/* Mensagens */
function mensagem1(){
    document.getElementById("mensagem").innerText =
    "Você é meu lugar favorito 💙";
}

function mensagem2(){
    document.getElementById("mensagem").innerText =
    "Quando tudo começou";
}

function mensagem3(){
    document.getElementById("mensagem").innerText =
    "Nosso amor cresce como o Snivy";
}

/* Cursor */
const cursor = document.querySelector(".cursor");
document.addEventListener("mousemove",(e)=>{
    cursor.style.top=e.clientY+"px";
    cursor.style.left=e.clientX+"px";
});