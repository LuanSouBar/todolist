const input = document.getElementById("input-tarefa");

const botao = document.getElementById("btn-adicionar");

const lista = document.getElementById("lista-tarefas");

const contador = document.getElementById("contador");

function atualizarContador() {

    const tarefas = document.querySelectorAll(".texto-tarefa");

    const concluidas = document.querySelectorAll(".concluida");

    const pendentes = tarefas.length - concluidas.length;

    contador.innerText = `Tarefas pendentes: ${pendentes}`;

}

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
    atualizarContador();
    input.value = "";

    const texto = li.querySelector(".texto-tarefa");

    const botaoConcluir = li.querySelector(".concluir");


    botaoConcluir.addEventListener("click", function () {

    texto.classList.toggle("concluida");

    atualizarContador();

});
        


    const botaoRemover = li.querySelector(".remover");

    botaoRemover.addEventListener("click", function () {
        li.remove();
        atualizarContador();
    });

   


}

botao.addEventListener("click", adicionarTarefa);

input.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        
        adicionarTarefa();

    }

});
