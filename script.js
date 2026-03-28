// --- PARTE 1: Contador ---
const valorContadorTexto = document.getElementById('valor-contador');
const btnAumentar = document.getElementById('btn-aumentar');
const btnDiminuir = document.getElementById('btn-diminuir');
let contador = 0;

btnAumentar.addEventListener('click', function () {
    contador++;
    valorContadorTexto.innerText = contador;
});

btnDiminuir.addEventListener('click', function () {
    if (contador > 0) {
        contador--;
        valorContadorTexto.innerText = contador;
    } else {
        alert("O contador já está em zero!");
    }
});

// --- PARTE 2: Textos ---
const campoTexto = document.getElementById('campo-texto');
const contadorCaracteresTexto = document.getElementById('contador-caracteres');
const areaTextos = document.getElementById('area-textos');

campoTexto.addEventListener('input', function () {
    let textoDigitado = campoTexto.value;
    let textoSemEspaco = textoDigitado.replaceAll(' ', '');
    contadorCaracteresTexto.innerText = textoSemEspaco.length;
});

campoTexto.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
        if (campoTexto.value.trim() !== '') {
            const novoParagrafo = document.createElement('p');
            novoParagrafo.innerText = campoTexto.value;
            areaTextos.appendChild(novoParagrafo);
            campoTexto.value = '';
            contadorCaracteresTexto.innerText = '0';
        }
    }
});

// --- PARTE 3: Listas ---
const btnNovaLista = document.getElementById('btn-nova-lista');
const tipoLista = document.getElementById('tipo-lista');
const areaListas = document.getElementById('area-listas');

btnNovaLista.addEventListener('click', function () {
    let escolha = tipoLista.value;
    let novaLista = document.createElement(escolha);

    for (let i = 1; i <= 3; i++) {
        let itemLista = document.createElement('li');
        itemLista.innerText = "Item " + i;
        novaLista.appendChild(itemLista);
    }
    areaListas.appendChild(novaLista);
});

// --- PARTE 4: Reset ---
const btnReset = document.getElementById('btn-reset');

btnReset.addEventListener('click', function () {
    contador = 0;
    valorContadorTexto.innerText = contador;
    campoTexto.value = '';
    contadorCaracteresTexto.innerText = '0';
    areaTextos.innerHTML = '';
    areaListas.innerHTML = '';
});