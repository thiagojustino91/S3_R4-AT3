const express = require('express')
const app = express();
const PORT = 8081;

app.get('/calculadora/', (req, res) => {
    try {
        const { numUm, numDois, operacao } = req.query

        if (isNaN(numUm) || numUm == undefined || isNaN(numDois) || numDois == undefined || operacao == undefined) {
            return res.status(400).send(`Dados obrigatorios nao enviados`);
        }

        const numUmInt = parseFloat(numUm);
        const numDoisInt = parseFloat(numDois);
        let resultado;
        switch(operacao) {
            case "soma":
                resultado = numUmInt+numDoisInt;
                break;
            case "subtracao":
                resultado = numUmInt-numDoisInt;
                break;
            case "multiplicacao":
                resultado = numUmInt*numDoisInt;
                break;
            case "divisao":
                resultado = numUmInt/numDoisInt;
                break;
                default:
                    return res.status(400).send(`operacao invalida`);
                    break;
        
        }

        res.status(200).send(`O resultado do calculo ${numUm} e ${numDois} e igual ${resultado}`)

    } catch (error) {
        console.log("Erro ao processar operação:", error);
        res.status(500).send(`Erro interno no servidor`);

    }
})



app.listen(PORT, () => {
    console.log(`servidor ouvindo na porta ${PORT}`)
})