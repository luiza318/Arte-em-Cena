document.addEventListener("DOMContentLoaded", function () {
    const bnt = document.getElementById("ibotao");
    

bnt.onclick = () => {
    const email = document.getElementById('iemail').value;
    const senha = document.getElementById('isenha').value;
    const nome = document.getElementById('inome').value
    const data = document.getElementById('idata').value
    const cpf = document.getElementById('icpf').value

    if (email ==="" || senha ==="" || nome ==="" || data ==="" || cpf ===""){
        alert('Preencha todos os campos');
        return;
    }

alert(`Usuário ${email} cadastrado com sucesso`)

document.getElementById("iemail").value = "";
document.getElementById("isenha").value = "";
document.getElementById('inome').value = "";
document.getElementById('idata').value = "";
document.getElementById('icpf').value = "";

window.location.href = 'index.html';
}
});