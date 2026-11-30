# Joguinho de Pokémon do Heberson

## Sobre o projeto

Este projeto foi desenvolvido como trabalho da disciplina de Front-end III do curso de Tecnologia em Sistemas para Internet do IFSul.

O jogo utiliza Pokémon de três tipos: Fogo, Água e Planta. O objetivo é capturar somente os Pokémon do tipo escolhido pelo jogador, evitando clicar nos tipos errados.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- PokeAPI (API pública de Pokémon)

## Como funciona o jogo

1. O jogador escolhe um tipo: Fogo, Água ou Planta.
2. O jogo busca três Pokémon do tipo escolhido na PokeAPI.
3. Após clicar em "Iniciar Jogo", Pokémon dos três tipos começam a aparecer na tela.
4. O jogador deve clicar somente nos Pokémon do tipo escolhido.

### Regras

- Cada Pokémon correto vale 1 ponto.
- Cada Pokémon incorreto contabiliza 1 erro.
- O jogador vence ao alcançar 10 pontos.
- O jogador perde ao acumular 3 erros.
- Os Pokémon aparecem em grupos de três e ficam visíveis por aproximadamente 1 segundo.

## API utilizada

O projeto utiliza a [PokeAPI](https://pokeapi.co/) para buscar os dados e as imagens dos Pokémon.

## Como executar

1. Baixe ou clone este repositório.
2. Abra a pasta do projeto no Visual Studio Code.
3. Abra o arquivo `index.html` no navegador.
4. Tenha acesso à internet para que o jogo consiga consultar a PokeAPI.

## Autor

Heberson Duarte de Souza

Tecnologia em Sistemas para Internet – IFSul