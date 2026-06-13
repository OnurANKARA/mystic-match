const express = require('express');
const path = require('path');
const hesaplamaYonlendiricisi = require('./yonlendiriciler/hesaplamaYonlendiricisi');

const app = express();
const PORT = process.env.PORT || 3000;

// EJS şablon motorunu ayarlıyoruz
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'gorunumler'));

// Gelen POST istek gövdelerini okumak için ara yazılımları (middleware) tanımlıyoruz
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Statik dosyaları (CSS, resimler vb.) public klasöründen sunuyoruz
app.use(express.static(path.join(__dirname, 'public')));

// Yönlendiriciyi uygulamaya bağlıyoruz
app.use('/', hesaplamaYonlendiricisi);

// Belirtilen port üzerinde sunucuyu ayağa kaldırıyoruz
app.listen(PORT, () => {
  console.log(`Kozmik Analiz Sunucusu http://localhost:${PORT} adresinde aktif!`);
});
