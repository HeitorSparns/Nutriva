let alimentoSelecionado = null;
let totalKcal = 0;

// Null é a mesma coisa que let alimentosSelecionados = 0;


// PEGAR TODOS OS ALIMENTOS
const alimentos = document.querySelectorAll(".alimento");


// PEGAR TODOS OS ESPAÇOS
const espacos = document.querySelectorAll(".espaco");



// QUANDO COMEÇAR A ARRASTAR
alimentos.forEach(alimento => {

    alimento.addEventListener("dragstart", () => {

        alimentoSelecionado = alimento;

    });

});

// dragstart -> elemento que permite arrastar outros elementos


// PERMITIR SOLTAR
espacos.forEach(espaco => {

    espaco.addEventListener("dragover", event => {

        event.preventDefault();

    });

// dragover -> elemento que permite que o espaço seja "alterado" para conseguir receber a div arrastada (pelo mouse)
// preventDefault -> impede o movimento automático que o browser faria


// QUANDO SOLTAR
espaco.addEventListener("drop", () => {
    if (!alimentoSelecionado) {
            return;
        }
        // drop -> elemento que deixa a div ser deixada em um local arrastável (dragover)

        // descobrir o nível do alimento
        const nivelAlimento =
            alimentoSelecionado.dataset.nivel;


        // descobrir o nível da pirâmide
        const nivelPiramide =
            espaco.parentElement.dataset.nivel;


        // verificar se está correto
        if (nivelAlimento === nivelPiramide) {

            // colocar alimento
            espaco.appendChild(alimentoSelecionado);
            const nivel = espaco.parentElement;

            const espacosDoNivel =
                nivel.querySelectorAll(".espaco");

            const todosPreenchidos =
                [...espacosDoNivel].every(
                    espaco => espaco.children.length > 0
                );
            // every -> todos // children.length -> tamanho do appendChild


            if (todosPreenchidos) {
                criarNovoEspaco(nivel);

            }

            // adicionar calorias
            const kcal =
                Number(alimentoSelecionado.dataset.kcal);

            totalKcal += kcal;

            // atualizar contador
            document.getElementById("kcal")
                .textContent = totalKcal;


            // impedir arrastar novamente
            alimentoSelecionado.draggable = false;


            alimentoSelecionado = null;

        }

        else {

            alert("Esse alimento pertence a outro nível da pirâmide!");

        }
        
        const metaKcal = 2000;

        
// ESCOLHER SUA QUANTIDADE IDEAL DE KCAL

        document.getElementById("verificarMeta").addEventListener("click", function() {

            let resultado = document.getElementById("resultadoMeta");
            let campoMeta = document.getElementById("metacaloria");
            let caloria = Number(campoMeta.value);

            if (totalKcal === caloria) {
                resultado.textContent = "Parabéns! Você atingiu exatamente sua meta de Kcal!";
            } else if (totalKcal >= caloria - 110 && totalKcal <= caloria + 110) {
                resultado.textContent = "Parabéns! Você ficou dentro da margem da sua meta de Kcal!";
            } else if (totalKcal < caloria - 110) {
                resultado.textContent = "Você ficou abaixo da sua meta de Kcal.";
            } else {
                resultado.textContent = "Você ultrapassou sua meta de Kcal.";
            }

            console.log(caloria);
        });

    });

});


// CRIAÇÃO DE MAIS ESPAÇOS CASO TENHA MAIS DE ALIMENTOS NA PIRÂMIDE

function criarNovoEspaco(nivel) {

    const novoEspaco = document.createElement("div");

    novoEspaco.classList.add("espaco");

    nivel.appendChild(novoEspaco);


    // Permitir arrastar alimentos para o novo espaço
    novoEspaco.addEventListener("dragover", event => {
        event.preventDefault();
    });


    novoEspaco.addEventListener("drop", () => {

        if (!alimentoSelecionado) {
            return;
        }

        const nivelAlimento =
            alimentoSelecionado.dataset.nivel;

        const nivelPiramide =
            nivel.dataset.nivel;


        if (nivelAlimento === nivelPiramide) {

            novoEspaco.appendChild(alimentoSelecionado);

            const kcal =
                Number(alimentoSelecionado.dataset.kcal);

            totalKcal += kcal;

            document.getElementById("kcal")
                .textContent = totalKcal;

            alimentoSelecionado.draggable = false;

            alimentoSelecionado = null;


            // Verifica se todos os espaços estão ocupados
            const espacosDoNivel =
                nivel.querySelectorAll(".espaco");

            const todosPreenchidos =
                [...espacosDoNivel].every(
                    espaco => espaco.children.length > 0
                );


            // Se todos estiverem ocupados, cria outro
            if (todosPreenchidos) {
                criarNovoEspaco(nivel);
            }

        } else {

            alert(
                "Esse alimento pertence a outro nível da pirâmide!"
            );

        }

    });
}   

// INICIAR ARRASTAR COM MOUSE OU TOQUE
alimentos.forEach(alimento => {

    alimento.style.touchAction = "none";

    alimento.addEventListener("pointerdown", event => {

        if (alimento.draggable === false) return;

        alimentoSelecionado = alimento;
        arrastando = true;

        alimento.setPointerCapture(event.pointerId);

        alimento.style.opacity = "0.6";

    });

    alimento.addEventListener("pointermove", event => {

        if (!arrastando || !alimentoSelecionado) return;

        alimentoSelecionado.style.transform =
            `translate(${event.clientX - alimentoSelecionado.getBoundingClientRect().left}px,
            ${event.clientY - alimentoSelecionado.getBoundingClientRect().top}px)`;

    });

    alimento.addEventListener("pointerup", event => {

        if (!arrastando || !alimentoSelecionado) return;

        alimentoSelecionado.style.opacity = "1";
        alimentoSelecionado.style.transform = "";

        // Encontrar o elemento que está embaixo do dedo
        const elemento = document.elementFromPoint(
            event.clientX,
            event.clientY
        );

        const espaco = elemento?.closest(".espaco");

        if (espaco) {
            colocarAlimento(espaco, alimentoSelecionado);
        }

        arrastando = false;
        alimentoSelecionado = null;

    });

    alimento.addEventListener("pointercancel", () => {

        alimento.style.opacity = "1";
        alimento.style.transform = "";

        arrastando = false;
        alimentoSelecionado = null;

    });

});
