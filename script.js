const formCadastro = document.getElementById("FormularioId");
const apiURL = "http://localhost:5015/api/Avioes";
const divCards = document.getElementById("cards")

////////////////////////////////////////////////////////////////////////////////////////////////
async function buscarAviao() {
    try {
        const resposta = await fetch(apiURL);

        if (!resposta.ok) {
            throw new Error(`Erro HTTP: ${resposta.status}`);
        }
        const dados = await resposta.json();
        divCards.innerHTML = "";
        dados.forEach((dado) => {
            //Criar elementos HTML para exibir os dados
            let card = document.createElement("div");
            card.classList.add("card");
            card.innerHTML = `<h2>${dado.modelo}</h2>
        <p>Capacidade: ${dado.capacidadeTotal}</p>`;

            divCards.appendChild(card);
        });
    } catch (error) {
        console.log("Erro ao buscar os dados:", error);
    }
}

async function cadastrarAviao(event) {
    event.preventDefault();

    const modelo = document.getElementById("modelo").value;

    const capacidade = document.getElementById("capacidade").value;

    const matricula = document.getElementById("matricula").value;

    try {
        const resposta = await fetch(apiURL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                modelo: modelo,
                capacidade: capacidade,
                matricula: matricula

            })
        });
        console.log("Resposta da API:", resposta);
        if (!resposta.ok) {
            throw new Error("Erro ao cadastrar o Avião");

        }
        //const dados = await resposta.json();
        //console.log("Avião cadrastadocom sucesso:", dados);
        formCadastro.reset();
        await buscarAviao();

    } catch (error) {
        console.log("Erro ao cadastrar o Avião:", error);
    }

}
formCadastro.addEventListener("submit", cadastrarAviao);
buscarAviao();






