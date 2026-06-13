const fs = require('fs');
const path = require('path');

// JSON dosyalarının yollarını belirliyoruz
const burclarDosyaYolu = path.join(__dirname, '..', 'veriler', 'burclar.json');
const numerolojiDosyaYolu = path.join(__dirname, '..', 'veriler', 'numeroloji.json');
const uyumDosyaYolu = path.join(__dirname, '..', 'veriler', 'uyum.json');

/**
 * JSON dosyasından güvenli bir şekilde veri okuyan yardımcı fonksiyon.
 * @param {string} dosyaYolu 
 * @returns {object}
 */
function dosyaOku(dosyaYolu) {
  try {
    const hamVeri = fs.readFileSync(dosyaYolu, 'utf-8');
    return JSON.parse(hamVeri);
  } catch (hata) {
    console.error(`Dosya okuma hatası (${dosyaYolu}):`, hata);
    return {};
  }
}

/**
 * Belirtilen burç adına göre burç bilgilerini getirir.
 * @param {string} burcAdi 
 * @returns {object|null}
 */
function burcBilgisiGetir(burcAdi) {
  const burclar = dosyaOku(burclarDosyaYolu);
  return burclar[burcAdi] || null;
}

/**
 * Belirtilen türe (kader veya ruh_gudusu) ve sayıya göre numeroloji yorumunu getirir.
 * @param {string} tur - 'kader' veya 'ruh_gudusu'
 * @param {number|string} sayi 
 * @returns {object|null}
 */
function numerolojiBilgisiGetir(tur, sayi) {
  const numeroloji = dosyaOku(numerolojiDosyaYolu);
  const turVerisi = numeroloji[tur];
  if (!turVerisi) return null;
  return turVerisi[sayi.toString()] || null;
}

/**
 * Uyum tablosu ve numeroloji gruplarını getirir.
 * @returns {object}
 */
function uyumVerisiGetir() {
  return dosyaOku(uyumDosyaYolu);
}

module.exports = {
  burcBilgisiGetir,
  numerolojiBilgisiGetir,
  uyumVerisiGetir
};
