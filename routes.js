import express from 'express';

const router = express.Router();

router.get('/', (_, response) => {
    response.send('Homepage');
});

router.get('/about', (_, response) => {
    response.send('About page');
});

router.all('/', (_, response) => {
    response.status(405).send('Halaman tidak dapat diakses dengan method tersebut');
});

router.all('/about', (_, response) => {
    response.status(405).send('Halaman tidak dapat diakses dengan method tersebut');
});

// Path Parameter
// router.get('/hello{/:name}', (request, response) => {
//     const { name = 'stranger' } = request.params;
//     response.send(`Hello, ${name}!`);
// });


// Route 1: Menangani permintaan tanpa parameter nama
router.get('/hello', (request, response) => {
    const { lang } = request.query;

    if (lang === 'id') {
        return response.send('Hai, stranger!');
    }

    response.send('Hello, stranger!');
});

// Route 2: Menangani permintaan dengan parameter nama
router.get('/hello/:name', (request, response) => {
    const { name } = request.params;
    const { lang } = request.query;

    if (lang === 'id') {
        return response.send(`Hai, ${name}!`);
    }

    response.send(`Hello, ${name}!`);
});

router.use((_, response) => {
    response.send('Halaman tidak ditemukan');
});

export default router;
