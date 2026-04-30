
# 📖 Introdução

Pocket Duels é um projeto inspirado no [Simulador de Corridas do Mario Kart com Node.js](https://github.com/digitalinnovationone/formacao-nodejs/blob/main/03-projeto-mario-kart/readme.md) da [Formação Node.js Fundamentals da DIO](https://web.dio.me/track/formacao-nodejs-fundamentals) 

Seu intuito é trocar a temática do Mario Kart para um Simulador de Combate entre personagens de Pokémon e Yu-Gi-Oh!, adaptando os termos do projeto original.

---

# 👾 Monstros

| Nome                                                                  | Poder | Magia | Resistência |
| --------------------------------------------------------------------- | ----- | ----- | ----------- |
| Eevee<br><img src="https://github.com/joaoviantexe/pocket-duels/blob/main/docs/Eevee.png"></img>                                               | 4     | 3     | 3           |
| Dragão Branco de Olhos Azuis<br><img src="https://github.com/joaoviantexe/pocket-duels/blob/main/docs/Dragão Branco de Olhos Azuis.png"></img>  | 8     | 1     | 1           |
| Dragonite<br><img src="https://github.com/joaoviantexe/pocket-duels/blob/main/docs/Dragonite.png"></img>                                 | 3     | 2     | 5           |
| Gardevoir<br><img src="https://github.com/joaoviantexe/pocket-duels/blob/main/docs/Gardevoir.png"></img>                                       | 3     | 5     | 2           |
| Guardião Celta<br><img src="https://github.com/joaoviantexe/pocket-duels/blob/main/docs/Guardião Celta.png"></img>                  | 5     | 1     | 5           |
| Pequena Maga Negra<br><img src="https://github.com/joaoviantexe/pocket-duels/blob/main/docs/Pequena Maga Negra.png"></img>            | 2     | 7     | 1           |

---

# 📜 Regras

O computador deve receber dois monstros para disputar um combate separado em cinco sessões de golpes.

- Os monstros irão combater em uma arena
- A cada rodada, será sorteado um tipo de combate, podendo ser um combate de poder, magia ou resistência
- Caso seja um embate FÍSICO, o jogador deve jogar um dado de 6 lados e somar o atributo PODER, quem vencer ganha um ponto.
- Caso seja um embate MÁGICO, o jogador deve jogar um dado de 6 lados e somar o atributo MAGIA, quem vencer ganha um ponto.
- Caso seja um embate de SOBREVIVÊNCIA, o jogador deve jogar um dado de 6 lados e somar o atributo RESISTÊNCIA, quem perder, perde um ponto.
- Nenhum jogador pode ter pontuação negativa (abaixo de 0)

**Condição de Vitória**
Ao final, vence quem acumulou mais pontos
