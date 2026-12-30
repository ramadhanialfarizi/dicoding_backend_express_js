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

router.use((_, response) => {
    response.send('Halaman tidak ditemukan');
});

export default router;
