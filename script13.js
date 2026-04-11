let memoriaDeUsuarios = [];

const form = document.getElementById("cadastro");
const erroNome = document.getElementById("erro-nome");
const erroEmail = document.getElementById("erro-email");
const erroSenha = document.getElementById("erro-senha");
const msgSucesso = document.getElementById("msg-sucesso");
const areaDaLista = document.getElementById("lista-usuarios");
const senha = document.getElementById("senha");
const barraForca = document.getElementById("barra-forca");
const infoSenha = document.getElementById("info-senha");

form.addEventListener('submit', function(evento){
    evento.preventDefault();

    let valido = true;
    infoSenha.textContent = "";

    const nome = document.getElementById("nome");
    const valorNome = nome.value;

    if (valorNome.trim() === ""){
        mostrarErro(nome, erroNome, "Nome é obrigatório");
        valido = false;
    } else if (valorNome.trim().length < 3) {
        mostrarErro(nome, erroNome, "Nome deve ter pelo menos 3 caracteres");
        valido = false;
    } else {
        mostrarSucesso(nome, erroNome)
    }

    const email = document.getElementById("email");
    const valorEmail = email.value;

    if (valorEmail.trim() === "") {
        mostrarErro(email, erroEmail, "O Email é obrigatório");
        valido = false;
    } else if (!validarEmail(valorEmail)) {
        mostrarErro(email, erroEmail, "Email Inválido");
        valido = false;
    } else {
        mostrarSucesso(email, erroEmail)
    }

    const valorSenha = senha.value

    if (valorSenha.length === 0) {
        mostrarErro(senha, erroSenha, "A senha é obrigatória");
        valido = false;
    } else if (!validarSenha(valorSenha)){
        mostrarErro(senha, erroSenha, "Digite uma senha forte");
        valido = false;
    } else {
        mostrarSucesso(senha, erroSenha);
    }

    if (valido) {
        let novoUsuario = {
            nome: valorNome,
            email: valorEmail 
        };

        memoriaDeUsuarios.push(novoUsuario);

        msgSucesso.textContent = "Casdastro Realizado com Sucesso!";
        form.reset();
        atualizarTela();
        barraForca.style.backgroundColor = "#f1f2f6"
    }
});

senha.addEventListener('input', function(){
   
    barraForca.className = "barra-forca";
    const valorSenha2 = senha.value
    const forca = calcularForcaSenha(valorSenha2);

    switch(forca) {
        case 1:
            barraForca.classList.add("fraca");
            infoSenha.textContent = "Senha fraca";
            infoSenha.style.color = "#e74c3c";
            break;
        case 2:
            barraForca.classList.add("media");
            infoSenha.textContent = "Senha media";
            infoSenha.style.color = "#f39c12";
            break;
        case 3:
            barraForca.classList.add("boa");
            infoSenha.textContent = "Senha boa";
            infoSenha.style.color = "#27ae60";
            break;
        case 4:
            barraForca.classList.add("forte");
            infoSenha.textContent = "Senha forte";
            infoSenha.style.color = "#16a085";
            break;
    }
});


function mostrarErro(campo, elementoErro, mensagem) {
    campo.parentElement.classList.add("invalido");
    campo.parentElement.classList.remove("valido");
    elementoErro.textContent = mensagem;
}

function mostrarSucesso(campo, elementoErro) {
    campo.parentElement.classList.add("valido");
    campo.parentElement.classList.remove("invalido");
    elementoErro.textContent = "";
}

function validarEmail(email) {
    let regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function validarSenha(senha) {
    let regexSenha = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/;
    return regexSenha.test(senha);
}

function calcularForcaSenha(senha){
    let pontos = 0;

    if(senha.length >=8) pontos++;

    if(/[a-z]/.test(senha)) pontos++;

    if(/[A-Z]/.test(senha)) pontos++;

    if(/[0-9]/.test(senha)) pontos++;

    if(/[^A-Za-z0-9]/.test(senha)) pontos++;

    if (pontos <= 2)return 1;
    if (pontos === 3)return 2;
    if (pontos === 4)return 3;
    return 4;

}

function atualizarTela(){
    areaDaLista.innerText = "";

    for( let usuario of memoriaDeUsuarios){
        areaDaLista.innerHTML +=`
        <li><stron>${usuario.nome}</stron> <br> <small>${usuario.email}</small></li>
        `
    }
}
