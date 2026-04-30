const player1 = {
    NOME: "Eevee",
    PODER: 4,
    MAGIA: 3,
    RESISTÊNCIA: 3,
    PONTOS: 0,
}

const player2 = { 
    NOME: "Guardião Celta",
    PODER: 5,
    MAGIA: 1,
    RESISTÊNCIA: 5,
    PONTOS: 0,
}

async function rollDice() { 
    return Math.floor(Math.random() * 6) + 1
}

async function getRandomBlock() { 
    let random = Math.random() 
    let result
    switch (true) {
        case random < 0.33: 
            result = "FÍSICO"
            break
        case random < 0.66:
            result = "MÁGICO"
            break
        default:
            result = "SOBREVIVÊNCIA"
            break
    }
    return result
}

async function logRollResult(characterNOME, block, diceResult, attribute) {
    console.log(`${characterNOME} 🎲 rolou um dado de ${block} ${diceResult} + ${attribute} = ${diceResult + attribute}`)
}

async function playRaceEngine(character1, character2) {
    for (let round = 1; round < 6; round++) {
        console.log(`🏁 Rodada ${round}`)

        let block = await getRandomBlock()
        if (block === "SOBREVIVÊNCIA") 
            console.log(`Embate de ${block}`)
        else
            console.log(`Embate ${block}`)

        let diceResult1 = await rollDice()
        let diceResult2 = await rollDice()

        let totalTestSkill1 = 0
        let totalTestSkill2 = 0

        if (block === "FÍSICO") {
            totalTestSkill1 = diceResult1 + character1.PODER
            totalTestSkill2 = diceResult2 + character2.PODER

            await logRollResult(
                character1.NOME,
                "PODER",
                diceResult1,
                character1.PODER
            )

            await logRollResult(
                character2.NOME,
                "PODER",
                diceResult2,
                character2.PODER
            )
        }

        if (block === "MÁGICO") {
            totalTestSkill1 = diceResult1 + character1.MAGIA
            totalTestSkill2 = diceResult2 + character2.MAGIA
            await logRollResult(
                character1.NOME,
                "MAGIA",
                diceResult1,
                character1.MAGIA
            )
            await logRollResult(
                character2.NOME,
                "MAGIA",
                diceResult2,
                character2.MAGIA
            )
        }

        if (block === "SOBREVIVÊNCIA") {
            let resistenceResult1 = diceResult1 + character1.RESISTÊNCIA 
            let resistenceResult2 = diceResult2 + character2.RESISTÊNCIA

            console.log(`${character1.NOME} e ${character2.NOME} fizeram um embate de sobrevivência! 🛡️`)

            await logRollResult(
                character1.NOME,
                "RESISTÊNCIA",
                diceResult1,
                character1.RESISTÊNCIA
            )
            await logRollResult(
                character2.NOME,
                "RESISTÊNCIA",
                diceResult2,
                character2.RESISTÊNCIA
            )

            if (resistenceResult1 > resistenceResult2 && character2.PONTOS > 0) {
                console.log(`${character1.NOME} venceu o embate! ${character2.NOME} perdeu 1 ponto ⬇️`)
                character2.PONTOS--
            }

            if (resistenceResult2 > resistenceResult1 && character1.PONTOS > 0) {
                console.log(`${character2.NOME} venceu o embate! ${character1.NOME} perdeu 1 ponto ⬇️`)
                character1.PONTOS--
            }

            console.log(resistenceResult2 === resistenceResult1 ? "Embate empatado, nenhum ponto foi perdido" : "")
        }


        if (totalTestSkill1 > totalTestSkill2) {
            console.log(`${character1.NOME} marcou um ponto!`);
            character1.PONTOS++
        }

        else if (totalTestSkill2 > totalTestSkill1) {
            console.log(`${character2.NOME} marcou um ponto!`);
            character2.PONTOS++
        }
        console.log("------------------------------")
    }
}

async function declareWinner(character1, character2) {
    console.log("Resultado final:")
    console.log(`${character1.NOME}: ${character1.PONTOS} ponto(s)`)
    console.log(`${character2.NOME}: ${character2.PONTOS} ponto(s)`)

    if (character1.PONTOS > character2.PONTOS)
        console.log(`\n${character1.NOME} venceu o duelo! Parabéns 🏆`)
    else if (character2.PONTOS > character1.PONTOS)
        console.log(`\n${character2.NOME} venceu o duelo! Parabéns 🏆`)
    else
        console.log("O duelo terminou em empate!")


}

(async function main() {
    console.log(`⚔️ Duelo entre ${player1.NOME} e ${player2.NOME} Começando... \n`)

    await playRaceEngine(player1, player2)
    await declareWinner(player1, player2)
})()

