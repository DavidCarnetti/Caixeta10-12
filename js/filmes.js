const btnMode = document.getElementById('btnMode');
const conteudo = document.getElementById('conteudo');
let darkModeEstaAtivo = false;

btnMode.onclick = function () {

    darkModeEstaAtivo = !darkModeEstaAtivo;

    if (darkModeEstaAtivo === true) {
        conteudo.style.backgroundColor = '#0e0e0eff';
        conteudo.style.Color = '#ffffffff'
        btnMode.innerText = 'Desativar Dark Mode';
        Txt

    }
    else {
        conteudo.style.backgroundColor = '#ffffffff';
        conteudo.style.Color = '#000000ff'
        btnMode.innerText = 'Ativar Dark Mode';
    }
};