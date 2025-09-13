const express = require("express");
const app = express();
const PORT = 3000

app.get('/soma/:numUm/:numDois', (req, res) => {

    try {
        const { numUm, numDois } = req.params

        if (isNaN(numUm) || numUm == undefined || isNaN(numDois) || numDois == undefined) {
            return res.status(400).send(`dados obrigatorios nao enviados`)

        }
        const numUmInt = parseFloat(numUm);
        const numDoisInt = parseFloat(numDois);
        const soma = numUmInt + numDoisInt;


        res.status(200).send(`O resultado da somo de ${numUm} e ${numDois} e igual a: ${soma}`)

    } catch (error) {
        console.log("Erro ao preocessar:", error);
        res.status(500).send(`Erro interno no servidor`);
    }
});

app.get('/subtracao/:numUm/:numDois', (req, res) => {
    try {
        const { numUm, numDois } = req.params

        if (isNaN(numUm) || numUm == undefined || isNaN(numDois) || numDois == undefined) {
            return res.status(400).send(`dados obrigatorios nao enviados`)
        }
        const numUmInt = parseFloat(numUm);
        const numDoisInt = parseFloat(numDois);
        const subtracao = numUmInt - numDoisInt;

        res.status(200).send(`O resultado da subtracao ${numUm} e ${numDois} e igual a: ${subtracao}`)


    } catch (error) {
        console.log("Erro ao preocessar:", error);
        res.status(500).send(`Erro interno no servidor`);

    }
});

app.get(`/multiplicacao/:numUm/:numDois`, (req, res) => {
    try {

        const { numUm, numDois } = req.params

        if (isNaN(numUm) || numUm == undefined || isNaN(numDois) || numDois == undefined) {
            return res.status(400).send(`dados obrigatorios nao enviados`)
        }
        const numUmInt = parseFloat(numUm);
        const numDoisInt = parseFloat(numDois);
        const multiplicacao = numUmInt * numDoisInt;

        res.status(200).send(`O resultado da multiplicacao ${numUm} e ${numDois} e igual a: ${multiplicacao}`)



    } catch (error) {
        console.log("Erro ao preocessar:", error);
        res.status(500).send(`Erro interno no servidor`);

    }
})

app.get(`/divisao/:numUm/:numDois`, (req, res) => {
    try {

        const { numUm, numDois } = req.params

        if (isNaN(numUm) || numUm == undefined || isNaN(numDois) || numDois == undefined) {
            return res.status(400).send(`dados obrigatorios nao enviados`)
        }
        const numUmInt = parseFloat(numUm);
        const numDoisInt = parseFloat(numDois);
        const divisao = numUmInt / numDoisInt;

         res.status(200).send(`O resultado da divisao ${numUm} e ${numDois} e igual a: ${divisao}`)



    } catch (error) {
        console.log("Erro ao preocessar:", error);
        res.status(500).send(`Erro interno no servidor`);

    }
})

app.listen(PORT, () => {
    console.log(`servidor ouvindo na porta ${PORT}`);
})



