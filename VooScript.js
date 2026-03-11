const formCadastroV = document.getElementById("FormularioVoo");
const apiURLV = "http://localhost:5015/api/Voos";
const apiURL = "http://localhost:5015/api/Avioes";

const divCardsV = document.getElementById("cardsVoo")

async function buscarVoo() {
    try {
        const resposta = await fetch(apiURL);

        if (!resposta.ok) {
            throw new Error(`Erro HTTP: ${resposta.status}`);
        }
        const dados = await resposta.json();
        divCardsV.innerHTML = "";
        dados.forEach((dado) => {
            //Criar elementos HTML para exibir os dados
            let card = document.createElement("div");
            card.classList.add("card");
            card.innerHTML = `<h2>${dado.codigoVoo}</h2>
        <p>: codigoVoo: ${dado.codigoVoo}</p>
        <p>: origem: ${dado.origem}</p>
        <p>: destino: ${dado.destino}</p>
        <p>: dataPartida ${dado.dataPartida}</p>
        <p>: aviaoId: ${dado.aviaoId}</p>
        <p>: custoCombustivel: ${dado.custoCombustivel}</p>
        <p>: lucroMinimoEsperado: ${dado.lucroMinimoEsperado}</p>`


            divCardsV.appendChild(card);
        });
    } catch (error) {
        console.log("Erro ao buscar os dados:", error);
    }
}

async function cadastrarVoo(event) {
    event.preventDefault();

    const codigoVoo = document.getElementById("codigoVoo").value;

    const origem = document.getElementById("origem").value;

    const destino = document.getElementById("destino").value;

    const dataPartida = document.getElementById("dataPartida").value;

    const aviaoId = document.getElementById("aviaoId").value;

    const custoCombustivel = document.getElementById("custoCombustivel").value;

     const lucroMinimoEsperado = document.getElementById("lucroMinimoEsperado").value;


    try {
        const resposta = await fetch(apiURLV, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                codigoVoo: codigoVoo,
                origem: origem,
                destino: destino,
                dataPartida: dataPartida,
                aviaoId:aviaoId,
                custoCombustivel:custoCombustivel,
                lucroMinimoEsperado:lucroMinimoEsperado,

            })
        });
//////////////////////////////////////////////////////////////////////////////////////
        
    

///////////////////////////////////////////////////////////////////////////////////////////
        console.log("Resposta da API:", resposta);
        if (!resposta.ok) {
            throw new Error("Erro ao cadastrar o Voo");

        }
        //const dados = await resposta.json();
        //console.log("Avião cadrastadocom sucesso:", dados);
        formCadastroV.reset();
        await buscarVoo();

    } catch (error) {
        console.log("Erro ao cadastrar o Voo:", error);
    }

}
async function carregarAvioes(){
            try{
                const resposta = await fetch(apiURL);
                if (!resposta.ok) throw new Error ("Falha ao carregar Aviões");

                const dados = await resposta.json();

                console.log("Aviões encontrados:", dados);

                const selectAviao = document.getElementById("Aviao");
                //selectAviao.innerHTML = "<option value = '' >Selecione um Aviao </option>";
                dados.forEach((dado) => {
                    const option = document.createElement("option");
                    option.value = dado.id;
                    option.textContent = dado.modelo;
                    selectAviao.appendChild(option);
            });
    
            } catch (error){
                console.error("Erro ao listar os Aviões:", error);
            }
        }   
formCadastroV.addEventListener("submit", cadastrarVoo);
carregarAvioes();
listarAviaoSelect()
carregarAvioes()





