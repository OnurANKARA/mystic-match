const veriModeli = require('../modeller/veriModeli');

// Türkçe karakter hassasiyetine sahip küçük harfe çevirme fonksiyonu
function turkceKucukHarf(metin) {
  if (!metin) return "";
  return metin
    .replace(/I/g, 'ı')
    .replace(/İ/g, 'i')
    .replace(/Ğ/g, 'ğ')
    .replace(/Ü/g, 'ü')
    .replace(/Ş/g, 'ş')
    .replace(/Ö/g, 'ö')
    .replace(/Ç/g, 'ç')
    .toLowerCase();
}

// Pisagor numeroloji sistemine göre harf-sayı eşleşmesi
const HARF_DEGERLERI = {
  'a': 1, 'j': 1, 's': 1, 'ş': 1,
  'b': 2, 'k': 2, 't': 2,
  'c': 3, 'ç': 3, 'l': 3, 'u': 3, 'ü': 3,
  'd': 4, 'm': 4, 'v': 4,
  'e': 5, 'n': 5, 'w': 5,
  'f': 6, 'o': 6, 'ö': 6, 'x': 6,
  'g': 7, 'ğ': 7, 'p': 7, 'y': 7,
  'h': 8, 'q': 8, 'z': 8,
  'i': 9, 'ı': 9, 'r': 9
};

const UNLU_HARFLER = ['a', 'e', 'ı', 'i', 'o', 'ö', 'u', 'ü'];

// Sayıyı tek basamağa veya üstat sayılara (11, 22) sadeleştiren fonksiyon
function sayiyiSadelestir(sayi) {
  while (sayi > 9 && sayi !== 11 && sayi !== 22) {
    let toplam = 0;
    let gecici = sayi;
    while (gecici > 0) {
      toplam += gecici % 10;
      gecici = Math.floor(gecici / 10);
    }
    sayi = toplam;
  }
  return sayi;
}

// Kader Sayısı hesaplama (Ad ve Soyadın tüm harflerinin toplamı)
function kaderSayisiHesapla(ad, soyad) {
  const tamIsim = turkceKucukHarf(ad + soyad);
  let toplam = 0;
  for (let i = 0; i < tamIsim.length; i++) {
    const harf = tamIsim[i];
    toplam += HARF_DEGERLERI[harf] || 0;
  }
  return sayiyiSadelestir(toplam);
}

// Ruh Güdüsü Sayısı hesaplama (Ad ve Soyadın sadece ünlü harflerinin toplamı)
function ruhGudusuSayisiHesapla(ad, soyad) {
  const tamIsim = turkceKucukHarf(ad + soyad);
  let toplam = 0;
  for (let i = 0; i < tamIsim.length; i++) {
    const harf = tamIsim[i];
    if (UNLU_HARFLER.includes(harf)) {
      toplam += HARF_DEGERLERI[harf] || 0;
    }
  }
  return sayiyiSadelestir(toplam);
}

// Doğum gün ve ayına göre burç hesaplayan fonksiyon
function burcHesapla(tarihStr) {
  if (!tarihStr) return null;
  const parcalar = tarihStr.split('-');
  if (parcalar.length !== 3) return null;

  const gun = parseInt(parcalar[2], 10);
  const ay = parseInt(parcalar[1], 10);

  if (isNaN(gun) || isNaN(ay)) return null;

  if ((ay === 3 && gun >= 21) || (ay === 4 && gun <= 19)) return "Koç";
  if ((ay === 4 && gun >= 20) || (ay === 5 && gun <= 20)) return "Boğa";
  if ((ay === 5 && gun >= 21) || (ay === 6 && gun <= 20)) return "İkizler";
  if ((ay === 6 && gun >= 21) || (ay === 7 && gun <= 22)) return "Yengeç";
  if ((ay === 7 && gun >= 23) || (ay === 8 && gun <= 22)) return "Aslan";
  if ((ay === 8 && gun >= 23) || (ay === 9 && gun <= 22)) return "Başak";
  if ((ay === 9 && gun >= 23) || (ay === 10 && gun <= 22)) return "Terazi";
  if ((ay === 10 && gun >= 23) || (ay === 11 && gun <= 21)) return "Akrep";
  if ((ay === 11 && gun >= 22) || (ay === 12 && gun <= 21)) return "Yay";
  if ((ay === 12 && gun >= 22) || (ay === 1 && gun <= 19)) return "Oğlak";
  if ((ay === 1 && gun >= 20) || (ay === 2 && gun <= 18)) return "Kova";
  if ((ay === 2 && gun >= 19) || (ay === 3 && gun <= 20)) return "Balık";
  
  return null;
}

// İki sayının numerolojik uyumunu hesaplayan fonksiyon
function numerolojikUyumHesapla(sayi1, sayi2, uyumGruplari) {
  const s1 = parseInt(sayi1, 10);
  const s2 = parseInt(sayi2, 10);

  if (s1 === s2) return 95;

  let grup1 = "";
  let grup2 = "";

  for (const [grupAdi, sayilar] of Object.entries(uyumGruplari)) {
    if (sayilar.includes(s1)) grup1 = grupAdi;
    if (sayilar.includes(s2)) grup2 = grupAdi;
  }

  if (grup1 && grup1 === grup2) return 85;

  if ((grup1 === "zihinsel" && grup2 === "sosyal") || (grup1 === "sosyal" && grup2 === "zihinsel")) return 70;
  if ((grup1 === "pratik" && grup2 === "sosyal") || (grup1 === "sosyal" && grup2 === "pratik")) return 65;
  if ((grup1 === "zihinsel" && grup2 === "pratik") || (grup1 === "pratik" && grup2 === "zihinsel")) return 50;

  return 60;
}

// ================= CO-ORDINATING CONTROLLER EXPORTS =================

// 1. GET Rota - Kişisel Analiz Sayfası (anasayfa)
const anasayfaGoster = (req, res) => {
  res.render('anasayfa', { 
    aktifSekme: 'kisisel', 
    hata: null 
  });
};

// 2. POST Rota - Kişisel Analiz Sonucu (sonuc)
const kisiselHesaplamaYap = (req, res) => {
  const { ad, soyad, dogumTarihi } = req.body;

  if (!ad || !soyad || !dogumTarihi) {
    return res.render('anasayfa', { 
      aktifSekme: 'kisisel',
      hata: "Lütfen ad, soyad ve doğum tarihi alanlarının tamamını doldurunuz." 
    });
  }

  const temizAd = ad.trim();
  const temizSoyad = soyad.trim();

  const kaderSayisi = kaderSayisiHesapla(temizAd, temizSoyad);
  const ruhGudusuSayisi = ruhGudusuSayisiHesapla(temizAd, temizSoyad);
  const burcAdi = burcHesapla(dogumTarihi);

  if (!burcAdi) {
    return res.render('anasayfa', { 
      aktifSekme: 'kisisel',
      hata: "Geçersiz doğum tarihi girdiniz." 
    });
  }

  const burcDetay = veriModeli.burcBilgisiGetir(burcAdi);
  const kaderDetay = veriModeli.numerolojiBilgisiGetir('kader', kaderSayisi);
  const ruhGudusuDetay = veriModeli.numerolojiBilgisiGetir('ruh_gudusu', ruhGudusuSayisi);

  let formatliTarih = dogumTarihi;
  try {
    const parcalar = dogumTarihi.split('-');
    formatliTarih = `${parcalar[2]}.${parcalar[1]}.${parcalar[0]}`;
  } catch (hata) {}

  res.render('sonuc', {
    aktifSekme: 'kisisel',
    ad: temizAd,
    soyad: temizSoyad,
    dogumTarihi: formatliTarih,
    burc: burcDetay,
    kader: {
      sayi: kaderSayisi,
      ozet: kaderDetay ? kaderDetay.ozet : "Açıklama bulunamadı",
      aciklama: kaderDetay ? kaderDetay.aciklama : "Detaylı açıklama bulunamadı."
    },
    ruhGudusu: {
      sayi: ruhGudusuSayisi,
      ozet: ruhGudusuDetay ? ruhGudusuDetay.ozet : "Açıklama bulunamadı",
      aciklama: ruhGudusuDetay ? ruhGudusuDetay.aciklama : "Detaylı açıklama bulunamadı."
    },
    hata: null
  });
};

// 3. GET Rota - İlişki Uyumu Formu (uyum)
const uyumSayfasiGoster = (req, res) => {
  res.render('uyum', { 
    aktifSekme: 'uyum', 
    hata: null 
  });
};

// 4. POST Rota - İlişki Uyumu Hesaplama Sonucu (uyum-sonuc)
const uyumHesaplamaYap = (req, res) => {
  const { 
    ad1, soyad1, dogumTarihi1,
    ad2, soyad2, dogumTarihi2 
  } = req.body;

  if (!ad1 || !soyad1 || !dogumTarihi1 || !ad2 || !soyad2 || !dogumTarihi2) {
    return res.render('uyum', { 
      aktifSekme: 'uyum',
      hata: "Lütfen her iki kişinin de ad, soyad ve doğum tarihi alanlarının tamamını doldurunuz." 
    });
  }

  const temizAd1 = ad1.trim();
  const temizSoyad1 = soyad1.trim();
  const temizAd2 = ad2.trim();
  const temizSoyad2 = soyad2.trim();

  // 1. Kişi Hesaplamaları
  const kaderSayisi1 = kaderSayisiHesapla(temizAd1, temizSoyad1);
  const ruhGudusuSayisi1 = ruhGudusuSayisiHesapla(temizAd1, temizSoyad1);
  const burcAdi1 = burcHesapla(dogumTarihi1);

  // 2. Kişi Hesaplamaları
  const kaderSayisi2 = kaderSayisiHesapla(temizAd2, temizSoyad2);
  const ruhGudusuSayisi2 = ruhGudusuSayisiHesapla(temizAd2, temizSoyad2);
  const burcAdi2 = burcHesapla(dogumTarihi2);

  if (!burcAdi1 || !burcAdi2) {
    return res.render('uyum', { 
      aktifSekme: 'uyum',
      hata: "Girdiğiniz doğum tarihlerinden biri veya ikisi geçersizdir." 
    });
  }

  // Modelden detaylı açıklamaları çekiyoruz
  const burcDetay1 = veriModeli.burcBilgisiGetir(burcAdi1);
  const kaderDetay1 = veriModeli.numerolojiBilgisiGetir('kader', kaderSayisi1);
  const ruhGudusuDetay1 = veriModeli.numerolojiBilgisiGetir('ruh_gudusu', ruhGudusuSayisi1);

  const burcDetay2 = veriModeli.burcBilgisiGetir(burcAdi2);
  const kaderDetay2 = veriModeli.numerolojiBilgisiGetir('kader', kaderSayisi2);
  const ruhGudusuDetay2 = veriModeli.numerolojiBilgisiGetir('ruh_gudusu', ruhGudusuSayisi2);

  // Uyum Verilerini Yüklüyoruz
  const uyumTablosu = veriModeli.uyumVerisiGetir();
  const element1 = burcDetay1.element;
  const element2 = burcDetay2.element;

  // Element Uyum Oranı ve Açıklaması
  const elementUyumObj = uyumTablosu.element_uyumu[element1][element2];
  const elementUyumOrani = elementUyumObj.oran;
  const elementUyumAciklamasi = elementUyumObj.aciklama;

  // Numerolojik Uyum Hesaplaması
  const kaderUyumOrani = numerolojikUyumHesapla(kaderSayisi1, kaderSayisi2, uyumTablosu.numeroloji_gruplari);
  const ruhGudusuUyumOrani = numerolojikUyumHesapla(ruhGudusuSayisi1, ruhGudusuSayisi2, uyumTablosu.numeroloji_gruplari);
  const numerolojiUyumOrani = Math.round((kaderUyumOrani + ruhGudusuUyumOrani) / 2);

  // Genel Uyum Oranı
  const genelUyumOrani = Math.round((elementUyumOrani + numerolojiUyumOrani) / 2);

  // Genel Uyum Yorumu
  let genelUyumAciklamasi = "";
  if (genelUyumOrani >= 85) {
    genelUyumAciklamasi = "Ruhlarınız ve yıldızlarınız en yüksek seviyede rezonansa giriyor. Birbirinizi tamamlayan muazzam bir kozmik enerjiye sahipsiniz.";
  } else if (genelUyumOrani >= 70) {
    genelUyumAciklamasi = "Çok güçlü ve sağlıklı bir bağ. İletişiminiz, hayata bakışınız ve duygusal frekansınız son derece paralel gidiyor. Ufak tefek pürüzleri sevgiyle aşabilirsiniz.";
  } else if (genelUyumOrani >= 50) {
    genelUyumAciklamasi = "Farklılıkların cazibesi bu ilişkide hâkim. Birbirinizden çok şey öğrenebilirsiniz ancak empati kurmak ve birbirinizin alanına saygı duymak için çaba sarf etmelisiniz.";
  } else {
    genelUyumAciklamasi = "Zorlu ama ruhsal olarak son derece geliştirici bir ilişki. Farklı karakter yapınız sık sık anlaşmazlıklara yol açabilir; sürdürmek için sabır, fedakarlık ve olgunluk gerekir.";
  }

  // Tarihleri GG.AA.YYYY olarak formatlıyoruz
  const tarihFormatla = (tarihStr) => {
    try {
      const parcalar = tarihStr.split('-');
      return `${parcalar[2]}.${parcalar[1]}.${parcalar[0]}`;
    } catch (e) {
      return tarihStr;
    }
  };

  res.render('uyum-sonuc', {
    aktifSekme: 'uyum',
    kisi1: {
      ad: temizAd1,
      soyad: temizSoyad1,
      dogumTarihi: tarihFormatla(dogumTarihi1),
      burc: burcDetay1,
      kader: {
        sayi: kaderSayisi1,
        ozet: kaderDetay1 ? kaderDetay1.ozet : "",
        aciklama: kaderDetay1 ? kaderDetay1.aciklama : ""
      },
      ruhGudusu: {
        sayi: ruhGudusuSayisi1,
        ozet: ruhGudusuDetay1 ? ruhGudusuDetay1.ozet : "",
        aciklama: ruhGudusuDetay1 ? ruhGudusuDetay1.aciklama : ""
      }
    },
    kisi2: {
      ad: temizAd2,
      soyad: temizSoyad2,
      dogumTarihi: tarihFormatla(dogumTarihi2),
      burc: burcDetay2,
      kader: {
        sayi: kaderSayisi2,
        ozet: kaderDetay2 ? kaderDetay2.ozet : "",
        aciklama: kaderDetay2 ? kaderDetay2.aciklama : ""
      },
      ruhGudusu: {
        sayi: ruhGudusuSayisi2,
        ozet: ruhGudusuDetay2 ? ruhGudusuDetay2.ozet : "",
        aciklama: ruhGudusuDetay2 ? ruhGudusuDetay2.aciklama : ""
      }
    },
    uyum: {
      elementOrani: elementUyumOrani,
      elementAciklamasi: elementUyumAciklamasi,
      kaderOrani: kaderUyumOrani,
      ruhGudusuOrani: ruhGudusuUyumOrani,
      numerolojiOrani: numerolojiUyumOrani,
      genelOran: genelUyumOrani,
      genelAciklama: genelUyumAciklamasi
    },
    hata: null
  });
};

module.exports = {
  anasayfaGoster,
  kisiselHesaplamaYap,
  uyumSayfasiGoster,
  uyumHesaplamaYap
};
