require("dotenv").config();
const mysql = require("mysql2");

const host = process.env.DB_HOST || "localhost";
const port = Number(process.env.DB_PORT) || 3306;
const user = process.env.DB_USER || "root";
const password = process.env.DB_PASSWORD || "";
const database = process.env.DB_NAME || "tienda";

const configuracion = {
  host,
  port,
  user,
  password,
  database,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  connectTimeout: 10000,
  enableKeepAlive: true,
  keepAliveInitialDelay: 10000,
};

if (host !== "localhost" && host !== "127.0.0.1") {
  configuracion.ssl = {
    minVersion: "TLSv1.2",
    rejectUnauthorized: true,
  };
}

const pool = mysql.createPool(configuracion);

pool.getConnection((error, connection) => {
  if (error) {
    console.error("Error al conectar con la Base de Datos:", error.message);
    return;
  }
  console.log(`Conexión exitosa con la Base de Datos (${host}:${port})`);
  connection.release();
});

module.exports = pool;