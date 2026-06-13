const express = require('express');
const yonlendirici = express.Router();
const hesaplamaDenetleyicisi = require('../denetleyiciler/hesaplamaDenetleyicisi');

// GET ana sayfa - Kişisel Analiz Formu
yonlendirici.get('/', hesaplamaDenetleyicisi.anasayfaGoster);

// POST kişisel hesaplama - Kişisel Analiz Raporu
yonlendirici.post('/hesapla', hesaplamaDenetleyicisi.kisiselHesaplamaYap);

// GET uyum sayfası - İlişki Uyumu Formu
yonlendirici.get('/uyum', hesaplamaDenetleyicisi.uyumSayfasiGoster);

// POST uyum hesaplama - İlişki Uyumu Raporu
yonlendirici.post('/uyum', hesaplamaDenetleyicisi.uyumHesaplamaYap);

module.exports = yonlendirici;
