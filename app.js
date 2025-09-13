const express = require('express')
const app = express();
const PORT = 8081;

app.get(`/calculadora`, (req, res) => {
    try {
        const { numUm, numDois, operacao } = req.query

            

    } catch (error) {

    }
})



app.listen(PORT, () => {
    console.log(`servidor ouvindo na porta ${PORT}`)
})