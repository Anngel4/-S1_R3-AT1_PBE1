const express = require("express");

const app = express();

const PORT = 8081; //portas que vai rodar

//ESSA PRECISA SER A ULTIMA LINHA DO CÓDIGO
app.listen(
    PORT, ()=> {
        console.log(`Servidor rodando no Servidor de Pedidos: ${PORT}`); //para ficar visivel no terminal
    }
);