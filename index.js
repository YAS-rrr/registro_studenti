import express from 'express';
import mysql from 'mysql2/promise';

const webserverapp = express();
const port = 3000;

const dbConfig = {
  host: 'localhost',
  user: 'app_user',
  password: 'tua_password',
  database: 'registro_studenti'
};

async function start() {
  let db;
  try {
    db = await mysql.createConnection(dbConfig);
    console.log("Connesso a MySQL");
  } catch (err) {
    console.error("ERRORE CONNESSIONE:", err.message, err.code);
    process.exit(1);
  }

  webserverapp.get('/', async (req, res) => {
    const classe = (req.query.classe || '').trim().toUpperCase();

    if (!classe) {
      return res.send("Specifica una classe, es: /?classe=5MD");
    }

    try {
      const [rows] = await db.execute(
        "SELECT nome FROM studenti WHERE classe = ?",[classe]
      );

      if (rows.length === 0) {
        return res.send("Nessuno studente trovato per la classe " + classe);
      }

      const lista = rows.map(r => r.nome).join('<br>');
      res.send(`<h1>Classe ${classe}</h1>${lista}`);
    } catch (err) {
      console.error("ERRORE QUERY:", err.message, err.code);
      res.status(500).send("Errore interno del server");
    }
  });

  webserverapp.listen(port, () => {
    console.log(`In ascolto nella porta  ${port}`);
  });
}

start();