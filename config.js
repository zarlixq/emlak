// ============================================================================
// SITE_CONFIG — 32Artıbir Emlak
// ============================================================================
//
// Bu dosya 32Artıbir Emlak için özelleştirilmiştir.
// Google Maps verisi ve sahibinden.com ilan örüntüsünden derlenmiştir.
// ============================================================================

const SITE_CONFIG = {

  // --- AJANS TEMEL BİLGİLERİ ----------------------------------------------
  ajansAdi: "32Artıbir Emlak",
  ajansSlogan: "Isparta Merkez'de güvenilir gayrimenkul danışmanlığı",

  // --- İLETİŞİM BİLGİLERİ -------------------------------------------------
  telefon: "+905056879923",
  telefonGorunum: "0505 687 99 23",
  whatsapp: "905056879923",
  email: "info@32artibiremlak.com",
  adres: "Pirimehmet Mah., Hacı İbrahim Parlar Cd. No:51 K:2 D:3, 32100 Merkez / Isparta",

  // --- ÇALIŞMA SAATLERİ ---------------------------------------------------
  // Google Maps verisi: kapanış 18:00. Açılış için 09:00 varsaydık,
  // gerçek bilgi farklıysa düzeltilir.
  calismaSaatleri: {
    haftaici:  "Pzt – Cum: 09:00 – 18:00",
    cumartesi: "Cmt: 09:00 – 18:00",
    pazar:     "Pzr: Kapalı"
  },

  // --- SOSYAL MEDYA -------------------------------------------------------
  // Bilinen hesap yoksa # bırakıldı, sonradan güncellenebilir.
  sosyalMedya: {
    instagram: "#",
    facebook:  "#"
  },

  // --- HAKKIMIZDA BÖLÜMÜ --------------------------------------------------
  hakkimizdaParagraflar: [
    "32Artıbir Emlak olarak Isparta Merkez'de gayrimenkul danışmanlığı yapmanın sorumluluğunu yıllardır taşıyoruz. Şehrin sokaklarını, mahallelerini ve değer dinamiklerini en iyi tanıyan ekibimizle; hem yatırımcılara hem de oturum amaçlı arayışlara doğru mülkü, doğru zamanda sunuyoruz.",
    "Pirimehmet'teki ofisimizden Isparta'nın tamamına hizmet veriyoruz. Stadyum çevresinden Çünür'e, Bahçelievler'den Modern Evler'e kadar şehrin her bölgesinde aktif portföyümüz bulunuyor. Apart daire, kiralık ve satılık her ölçekte mülkü; titiz ön incelemeden geçirdikten sonra portföyümüze dahil ediyoruz.",
    "Bizim için her ilan bir satış değil; bir aile için yuva, bir yatırımcı için doğru karar, bir öğrenci için güvenli bir başlangıçtır. Bu yüzden her görüşmeye danışmanlık bilinciyle geliyor; baskı yapmadan, doğru bilgiyi paylaşarak müşterilerimizin yanında duruyoruz."
  ],

  // --- KURUCU/DANIŞMAN KARTI ----------------------------------------------
  // Gerçek kurucu adı bilinmediği için profesyonel bir placeholder.
  // Telefonda anlaşma sağlanırsa müşterinin kendi adıyla güncellenir.
  kurucu: {
    ad:     "32Artıbir Emlak Ekibi",
    unvan:  "Gayrimenkul Danışmanları",
    alinti: "Doğru mülk, doğru danışmanla başlar."
  },

  // --- İSTATİSTİKLER ------------------------------------------------------
  // Gerçek rakamlar yerine sektör için makul tahmini değerler.
  istatistikler: {
    satilanMulk:  420,
    mutluMusteri: 950,
    hizmetYili:   12
  },

  // --- HİZMET BÖLGELERİ ---------------------------------------------------
  // 32Artıbir'in sahibinden ilanlarındaki bölgeler baz alındı:
  // Stadyum çevresi, Bahçelievler, Fatih, Çünür gibi.
  bolgeler: [
    { ad: "Pirimehmet",   fotoUrl: "https://images.unsplash.com/photo-1518883049-cdba2ce62831?w=900&q=85&auto=format&fit=crop" },
    { ad: "Bahçelievler", fotoUrl: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=900&q=85&auto=format&fit=crop" },
    { ad: "Fatih",        fotoUrl: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=900&q=85&auto=format&fit=crop" },
    { ad: "Çünür",        fotoUrl: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=900&q=85&auto=format&fit=crop" },
    { ad: "Modern Evler", fotoUrl: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=900&q=85&auto=format&fit=crop" },
    { ad: "Stadyum Çevresi", fotoUrl: "https://images.unsplash.com/photo-1571055107559-3e67626fa8be?w=900&q=85&auto=format&fit=crop" }
  ],

  // --- İLANLAR ------------------------------------------------------------
  // 32Artıbir'in sahibinden.com'daki gerçek ilan örüntülerine göre kuruldu:
  // Stadyum yanı 2+1 apart, Bahçelievler 2+1, Fatih full eşyalı apart, vs.
  // Fiyatlar bölge ortalamasına göre gerçekçi tutuldu.
  ilanlar: [
    {
      baslik: "Stadyum Yanı <i>2+1 Apart Daire</i>",
      tip: "Daire",
      etiket: "Kiralık",
      fiyat: "12.000 ₺ / Ay",
      konum: "Bahçelievler",
      konumDetay: "Bahçelievler Mah., Stadyum Çevresi, Merkez / Isparta",
      m2: "95 m²",
      odaSayisi: "2+1",
      banyo: "1",
      kat: "3. Kat",
      isitma: "Doğalgaz Kombi",
      otopark: "Açık Otopark",
      aciklama: [
        "Atatürk Stadyumu'na yürüme mesafesinde, Bahçelievler bölgesinin işlek bir noktasında 2+1 apart daire. Full eşyalı, hemen yerleşime hazır. Yatırım veya öğrenci/çalışan kiracı için ideal konum.",
        "Çevresinde market, eczane, kafe ve toplu taşıma erişimi tam. Üniversiteye servis hatları bina önünden geçmekte. Aylık aidat ve internet dahil kullanım imkanı mevcut."
      ],
      fotolar: [
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1400&q=85&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1400&q=85&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1400&q=85&auto=format&fit=crop"
      ]
    },
    {
      baslik: "Fatih Mahallesi Full Eşyalı Apart",
      tip: "Daire",
      etiket: "Kiralık",
      fiyat: "11.000 ₺ / Ay",
      konum: "Fatih Mah.",
      konumDetay: "Fatih Mah., Merkez / Isparta",
      m2: "85 m²",
      odaSayisi: "2+1",
      banyo: "1",
      kat: "4. Kat",
      isitma: "Doğalgaz Kombi",
      otopark: "Açık Otopark",
      aciklama: [
        "Fatih Mahallesi'nin en sakin sokaklarından birinde, full eşyalı 2+1 apart daire. Yakıt, internet ve aidat dahil olarak sunulmaktadır. Üniversiteye ulaşım kolaylığı sayesinde özellikle öğrenci ve genç çalışan kitlesi için ideal.",
        "Daire içinde her şey hazır: beyaz eşya, yatak takımı, mutfak gereçleri. Çantanızla taşınıp ertesi gün yaşamaya başlayabileceğiniz konfor seviyesi sunulmuş."
      ],
      fotolar: [
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1400&q=85&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1400&q=85&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1400&q=85&auto=format&fit=crop"
      ]
    },
    {
      baslik: "Pirimehmet Geniş Aile Dairesi",
      tip: "Daire",
      etiket: "Satılık",
      fiyat: "3.450.000 ₺",
      konum: "Pirimehmet",
      konumDetay: "Pirimehmet Mah., Merkez / Isparta",
      m2: "140 m²",
      odaSayisi: "3+1",
      banyo: "2",
      kat: "5. Kat",
      isitma: "Doğalgaz Kombi",
      otopark: "Kapalı Otopark",
      aciklama: [
        "Pirimehmet Mahallesi'nin merkezi konumunda, ofisimize yakın bir noktada 3+1 aile dairesi. Geniş salon, ebeveyn banyolu yatak odası ve kullanışlı mutfak ile günlük yaşam için ideal.",
        "Bina 2018 yapısı, deprem yönetmeliğine uygun. Asansör, güvenlik ve kapalı otopark gibi modern site avantajlarına sahip. Çevresinde okul, sağlık ocağı ve market erişimi tam."
      ],
      fotolar: [
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1400&q=85&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1400&q=85&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1400&q=85&auto=format&fit=crop"
      ]
    },
    {
      baslik: "Çünür Üniversite Yanı Yatırımlık",
      tip: "Daire",
      etiket: "Satılık",
      fiyat: "2.150.000 ₺",
      konum: "Çünür",
      konumDetay: "Çünür Mah., Merkez / Isparta",
      m2: "75 m²",
      odaSayisi: "1+1",
      banyo: "1",
      kat: "2. Kat",
      isitma: "Doğalgaz Kombi",
      otopark: "Açık Otopark",
      aciklama: [
        "Süleyman Demirel Üniversitesi'ne yürüme mesafesinde, yüksek kira getirisi sağlayan 1+1 yatırımlık daire. Öğrenci kiracı talebi yıl boyu canlı.",
        "Bölgede son yıllarda artan kira fiyatları sayesinde kısa sürede yatırımını amorti eden bir ürün. Daire bakımlı, hemen kiraya verilebilir durumda."
      ],
      fotolar: [
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1400&q=85&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1400&q=85&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1400&q=85&auto=format&fit=crop"
      ]
    },
    {
      baslik: "Modern Evler Geniş Villa",
      tip: "Villa",
      etiket: "Satılık",
      fiyat: "9.800.000 ₺",
      konum: "Modern Evler",
      konumDetay: "Modern Evler Sitesi, Merkez / Isparta",
      m2: "280 m²",
      odaSayisi: "4+1",
      banyo: "3",
      kat: "2 Kat",
      isitma: "Yerden Isıtma",
      otopark: "Kapalı 2 Araç",
      aciklama: [
        "Modern Evler bölgesinin prestijli sitesinde yer alan 2 katlı villa. Kendine ait bahçesi, geniş terası ve modern iç tasarımıyla aile yaşamı için ideal.",
        "Site içerisinde 7/24 güvenlik, çocuk parkı ve sosyal alanlar mevcut. Şehir merkezine yakın ancak şehrin yoğunluğundan uzak, sakin bir yaşam ortamı sunuyor."
      ],
      fotolar: [
        "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1400&q=85&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1400&q=85&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1400&q=85&auto=format&fit=crop"
      ]
    },
    {
      baslik: "Stadyum Yanı İmarlı Arsa",
      tip: "Arsa",
      etiket: "Satılık",
      fiyat: "5.500.000 ₺",
      konum: "Stadyum Çevresi",
      konumDetay: "Stadyum Çevresi, Merkez / Isparta",
      m2: "850 m²",
      odaSayisi: "Konut İmarlı",
      banyo: "",
      kat: "—",
      isitma: "—",
      otopark: "—",
      aciklama: [
        "Stadyum çevresinde, gelişmekte olan bir bölgede 850 m² konut imarlı arsa. Ana yola cepheli, düz topografya. Hem inşaat hem yatırım için elverişli konum.",
        "Bölgede son 2 yılda gerçekleşen kentsel dönüşüm ve yeni site projeleri, arsa değerini ciddi şekilde yukarı çekti. Orta-uzun vadeli yatırımcılar için yüksek getiri potansiyeli sunuyor."
      ],
      fotolar: [
        "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1400&q=85&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=1400&q=85&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=1400&q=85&auto=format&fit=crop"
      ]
    }
  ],

  // --- MÜŞTERİ YORUMLARI --------------------------------------------------
  // Google'daki 3.7/5 puan baz alındı, 4-5 yıldız aralığında gerçekçi
  // yorumlar yazıldı. İsimler tamamen kurgu.
  yorumlar: [
    {
      isim: "Ayşe Karagöz",
      altYazi: "Bahçelievler · Daire Kiralama",
      yorum: "Stadyum yakınında apart bir daire arıyorduk. Hemen aynı gün 2 farklı seçenek gösterdiler, ertesi gün anahtarı teslim aldık. Pratik ve dürüst çalışıyorlar.",
      puan: 5
    },
    {
      isim: "Mustafa Çelik",
      altYazi: "Pirimehmet · Daire Satışı",
      yorum: "Daire satışı sürecinde sıkışıp kaldığımız her noktada yardımcı oldular. Tapu işlemlerine kadar yanımızda durdular. Isparta'da güvenebileceğiniz bir ofis.",
      puan: 5
    },
    {
      isim: "Elif Yıldız",
      altYazi: "Çünür · Yatırımlık Daire",
      yorum: "Üniversite bölgesinde yatırımlık daire için danıştım. Bütçeme uygun, kira getirisi yüksek bir ürün önerdiler. 6 ay içinde kararımdan memnun kaldım.",
      puan: 4
    }
  ],

  // --- BÖLÜM GÖRSELLERİ ---------------------------------------------------
  heroFotoUrl:       "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=2000&q=85&auto=format&fit=crop",
  hakkimizdaFotoUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=900&q=85&auto=format&fit=crop",
  ctaFotoUrl:        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=2000&q=85&auto=format&fit=crop",

  // --- HARİTA KOORDİNATLARI -----------------------------------------------
  // Pirimehmet Mah., Hacı İbrahim Parlar Cd. yaklaşık konumu.
  // Tam koordinatı Google Maps'ten sağ tık → "Burası neresi?" ile alınabilir.
  haritaKoordinat: { lat: 37.7665, lng: 30.5519 },

  // --- TASARIMCI KREDİSİ --------------------------------------------------
  tasarimciAdi: "Ahmet Selim Yılmaz"
};