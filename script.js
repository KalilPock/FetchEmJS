const URL_API = "https://pokeapi.co/api/v2/pokemon/ditto"

//elementos do DOM
const botaoBuscar = document.getElementById("buscar");
const paragrafoTitulo = document.getElementById("titulo-tarefa");

//função assincrona Principal(promessa)
function buscarDados(){
    paragrafoTitulo.textContent = "Buscando.. por favor, aguarde!";

    fetch(URL_API)
        .then(resposta => {
            console.log('----Passo 1: resposta bruta do servidor----')
            console.log(resposta)

            return resposta.json();
        })
        .then(dadosJson => {
            console.log('----Passo 2: Dados Prontos(Objeto Json)')
            console.log(dadosJson);

            paragrafoTitulo.textContent = 'Tarefa encontrata: ' + dadosJson.name;
        })
        .catch(erro => {
            console.error("ocorreunum erro na requisição: ", erro)
            paragrafoTitulo.textContent = 'Erro ao buscar dados. verifique o console'
        })
}

botaoBuscar.addEventListener('click', buscarDados);