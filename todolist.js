const input = document.getElementById("input-tarefa");

const botao = document.getElementById("btn-adicionar");

const lista = document.getElementById("lista-tarefas");

function adicionarTarefa() {

    const textoTarefa = input.value;

    if (textoTarefa === "") {
        return;
    }

    const li = document.createElement("li");

   li.innerHTML = `
    <span class="texto-tarefa">
        ${textoTarefa}
    </span>

    <div class="acaobutton">
        <button class="concluir">
            ✔
        </button>

        <button class="remover">
            X
        </button>
    </div>
`;
    lista.appendChild(li);

    input.value = "";

    const texto = li.querySelector(".texto-tarefa");

     const botaoConcluir = li.querySelector(".concluir");

    botaoConcluir.addEventListener("click", function () {

    if (texto.style.textDecoration === "line-through") {

        texto.style.textDecoration = "none";
        texto.style.color = "white";
        return;
    }

    texto.style.textDecoration = "line-through";
    texto.style.color = "#888";
        

    });
    const botaoRemover = li.querySelector(".remover");

    botaoRemover.addEventListener("click", function () {

        li.remove();

    });

   


}

botao.addEventListener("click", adicionarTarefa);

input.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        adicionarTarefa();

    }

});