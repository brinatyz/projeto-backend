
const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;
const DB_FILE = path.join(__dirname, 'db.json');

//middlewere
app.use(cors()); // Permite requisições de outras origens
app.use(express.json()); //permite receber dados em formato JSON
app.use(express.static(path.join(__dirname, 'public'))); // Serve os arquivos do frontend

