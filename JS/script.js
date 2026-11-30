// Elementos HTML
const botoes = document.querySelectorAll(".botoes");
const botaoIniciar = document.getElementById("iniciarJogo");
const statusAPI = document.getElementById("statusAPI");
const mensagemsgH2 = document.querySelectorAll(".msgh2");
const msgOrientacao = document.getElementById("msgOrienta");
const paragrafoPoke = document.getElementById("paragrafoPoke");
const subtitulo = document.getElementById("subtitulo");
const imgPokemon = document.getElementById("imagensPokemons");
const pokemonsJogo = document.getElementById("pokemonsJogo");
const areaJogo = document.getElementById("areaDeJogo");
const areaInstrucao = document.getElementById("pokemonsSelecionados");
const painelEsquerdo = document.getElementById("painelEsquerdo");
const pontuacao = document.getElementById("pontuacao");
const erros = document.getElementById("erros");

//Dados e Objetos
const listaPokemons = [];


const configuracaoJogo = {
    quantidadePokemonPorTipo: 3,
    tiposDisponiveis: ["fire", "water", "grass"],
    pontosParaVencer: 10,
    errosParaDerrota: 3
};
const estadoJogo = {
    tipoEscolhido: null,
    pontuacao: 0,
    erros: 0,
    jogoAtivo: false
};

//Funcao construtora
function Pokemon(nome, imagem, tipo) {
    this.nome = nome;
    this.imagem = imagem;
    this.tipo = tipo;

    this.criarCartao = function () {
        let divPokemon = document.createElement("div");
        let imagem = document.createElement("img");
        imagem.src = this.imagem;
        let nome = document.createElement("h5");
        divPokemon.appendChild(imagem);

        nome.textContent = this.nome.toUpperCase();
        if (!estadoJogo.jogoAtivo) {
            divPokemon.appendChild(nome);
        }

        divPokemon.addEventListener("click", () => {
            if (estadoJogo.jogoAtivo) {
                if (this.tipo === estadoJogo.tipoEscolhido) {
                    estadoJogo.pontuacao++;
                    pontuacao.textContent = "Pontuação: " + estadoJogo.pontuacao;
                    if (estadoJogo.pontuacao == configuracaoJogo.pontosParaVencer) {
                        alert("Parabéns! Você venceu o jogo!");
                        estadoJogo.jogoAtivo = false;
                        fimDeJogo();
                    }
                } else {
                    estadoJogo.erros++;
                    erros.textContent = "Erros: " + estadoJogo.erros;
                    if (estadoJogo.erros == configuracaoJogo.errosParaDerrota) {
                        alert("Game Over! Você perdeu o jogo.");
                        estadoJogo.jogoAtivo = false;
                        fimDeJogo();
                    }
                }
            }
        });
        return divPokemon;
    }
}

//async functions, tratamento de erros e comunicacao com a API
async function buscarPokemonPorTipo(tipo) {
    try {
        statusAPI.style.display = "block";
        statusAPI.innerText = "Buscando pokemons do tipo...";
        const resposta = await fetch(`https://pokeapi.co/api/v2/type/${tipo}`);

        if (!resposta.ok) {
            throw new Error(`Erro na requisição! Status HTTP: ${resposta.status}`);
        }
        const dados = await resposta.json();

        const pokemons = dados.pokemon.slice(0, configuracaoJogo.quantidadePokemonPorTipo);
        const promessas = pokemons.map((i) => {

            return buscarDetalhesPokemon(i.pokemon.url);
        });

        await Promise.all(promessas);

        if (!estadoJogo.jogoAtivo) {
            statusAPI.style.display = "none";
            msgOrientacao.style.display = "block";

            mensagemsgH2.forEach((msg) => {
                msg.style.display = "block";
            });
        }

    } catch (error) {
        statusAPI.innerText = "Não foi possivel carregar os Pokemons, tente novamente!!!";
        console.error(error);
    }
}

async function buscarDetalhesPokemon(url) {
    try {
        const resposta = await fetch(url);
        if (!resposta.ok) {
            throw new Error(`Erro ao buscar detalhes do Pokémon`);
        }
        const dados = await resposta.json();

        let tipopokemon = dados.types.find(item =>
            configuracaoJogo.tiposDisponiveis.includes(item.type.name));

        let pokemon = new Pokemon(dados.name, dados.sprites.other["official-artwork"].front_default, tipopokemon.type.name);

        listaPokemons.push(pokemon);

        if (!estadoJogo.jogoAtivo) {
            imgPokemon.appendChild(pokemon.criarCartao());
            botaoIniciar.style.display = "flex";
        }
    } catch (error) {
        console.error("Erro ao buscar detalhes do Pokémon:", error);
    }
}

//Eventos
botoes.forEach((botao) => {
    botao.addEventListener("click", () => {
        const tipo = botao.dataset.tipo;
        const nomeTipo = botao.textContent;
        estadoJogo.tipoEscolhido = tipo;
        subtitulo.innerText = "Capture os Pokemons do tipo " + nomeTipo;
        paragrafoPoke.innerText = "Clique apenas nos Pokemons do tipo " + nomeTipo + "!";

        botoes.forEach((botao) => {
            botao.style.display = "none";
        });

        buscarPokemonPorTipo(estadoJogo.tipoEscolhido);
    });
});



botaoIniciar.addEventListener("click", async () => {
    if (botaoIniciar.textContent === "Iniciar Jogo") {
        listaPokemons.length = 0;
        estadoJogo.jogoAtivo = true;

        pokemonsJogo.innerHTML = "";

        const promessasTipo = configuracaoJogo.tiposDisponiveis.map((tipo) => { return buscarPokemonPorTipo(tipo); });

        await Promise.all(promessasTipo);

        console.log(listaPokemons);

        areaJogo.style.display = "block";

        iniciarRodadas();


        areaInstrucao.style.display = "none";
        botaoIniciar.style.display = "none";
        painelEsquerdo.style.display = "block";
        statusAPI.style.display = "none";
        msgOrientacao.style.display = "block";
        mensagemsgH2.forEach((msg) => {
            msg.style.display = "block";
        });

        botoes.forEach((botao) => {
            botao.style.display = "none";
        });
    } else if (botaoIniciar.textContent === "Reiniciar Jogo") {
        estadoJogo.jogoAtivo = false;
        estadoJogo.pontuacao = 0;
        estadoJogo.erros = 0;
        pontuacao.textContent = "Pontuação: 0";
        erros.textContent = "Erros: 0";

        estadoJogo.tipoEscolhido = null;
        botoes.forEach((botao) => {
            botao.style.display = "block";
        });
        botaoIniciar.style.display = "none";
        botaoIniciar.textContent = "Iniciar Jogo";
        areaJogo.style.display = "none";
        areaInstrucao.style.display = "block";
        imgPokemon.innerHTML = "";
        painelEsquerdo.style.display = "none";
    }
});

//funcoes de sorteio e exibicao
function sortearTipoPokemon() {
    const numero = Math.random();

    const outrosTipos = configuracaoJogo.tiposDisponiveis.filter((tipo) => tipo !== estadoJogo.tipoEscolhido);

    if (numero < 0.20) {
        return estadoJogo.tipoEscolhido;
    } else if (numero < 0.60) {
        return outrosTipos[0];
    } else {
        return outrosTipos[1];
    }
}

function sortearPokemon() {
    const tipo = sortearTipoPokemon();

    const pokemonsDoTipo = listaPokemons.filter(
        pokemon => pokemon.tipo === tipo
    );

    const indice = Math.floor(Math.random() * pokemonsDoTipo.length);

    return pokemonsDoTipo[indice];
}

function sortearGruposPokemons() {
    const grupo = [];

    for (let i = 0; i < 3; i++) {
        const pokemon = sortearPokemon();
        grupo.push(pokemon);
    }
    return grupo;
}

function sortearPosicao() {
    const largura = areaJogo.clientWidth;
    const altura = areaJogo.clientHeight;

    const x = Math.random() * (largura - 100);
    const y = Math.random() * (altura - 100);

    return { x, y };
}

function exibirPokemon(pokemon) {
    const cartao = pokemon.criarCartao();

    const posicao = sortearPosicao();


    cartao.style.position = "absolute";
    cartao.style.left = posicao.x + "px";
    cartao.style.top = posicao.y + "px";

    pokemonsJogo.appendChild(cartao);
}

function limparPokemon() {
    pokemonsJogo.innerHTML = "";
}

//funcoes de iniciar e finalizar jogo
async function iniciarRodadas() {
    while (estadoJogo.jogoAtivo) {
        const grupo = sortearGruposPokemons();
        grupo.forEach(pokemon => {
            exibirPokemon(pokemon);
        });

        await new Promise(resolve => setTimeout(resolve, 1000));

        limparPokemon();
    }
}


function fimDeJogo() {
    if (estadoJogo.jogoAtivo == false) {

        areaJogo.style.display = "none";
        botaoIniciar.textContent = "Reiniciar Jogo";
        botaoIniciar.style.display = "block";
        pokemonsJogo.innerHTML = "";
    }
};


