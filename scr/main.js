import express from 'express';

const app = express()

app.get('/productos', (req, res) => {
    res.json({
        'message': 'Hola'
    });
});


app.listen(3000, () => { console.log('Servidor corriendo en puerto 3000') })