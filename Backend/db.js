const mysql = require('mysql2');

const connection = mysql.createConnection( {
    host: 'localhost',
    user:'fabio_root',
    password:'C4f3t3r0#',
    database:'inevntario_tienda',
    port:3307
});

connection.connect((err)=> {
    if (err) {
        console.error('Error al conectar a la base de datos: ',err);
        return;
    }
    
    console.log('Conexion exitosa a la base de datos');
});

module.exports = connection;