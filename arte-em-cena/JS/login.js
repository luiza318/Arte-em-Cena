document.addEventListener("DOMContentLoaded", function () {
    const bnt = document.getElementById("ibotao");
    

bnt.onclick = () => {
    const email = document.getElementById('iemail').value;
    const senha = document.getElementById('isenha').value;

    if (email ==="" || senha ===""){
        alert('Preencha todos os campos');
        return;
    }

alert(`Usuário ${email} cadastrado com sucesso`)

document.getElementById("iemail").value = "";
document.getElementById("isenha").value = "";

window.location.href = 'index.html';
}
});