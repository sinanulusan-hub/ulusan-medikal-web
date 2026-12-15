// Sitenin bütün metinleri (TR / EN). HTML içeren alanlar set:html ile basılır.

export type Dil = 'tr' | 'en';

export const YOL = {
  tr: { ana: '/' },
  en: { ana: '/en/' },
} as const;

export const METIN = {
  tr: {
    title: 'Ulusan Medikal | Travmavet, Vimics ve RebonaVet',
    description:
      'Ulusan Medikal; veteriner ortopedi ve omurga cerrahisi için implant sistemleri, hastaya özel implantlar ve sentetik kemik grefti geliştiren mühendislik şirketi. Travmavet, Vimics ve RebonaVet markalarının sahibi.',
    icerigeGec: 'İçeriğe geç',
    anaSayfa: 'Ulusan Medikal ana sayfa',
    anaMenu: 'Ana menü',
    menuAc: 'Menüyü aç',
    digerDil: { kisa: 'EN', ad: 'English', lang: 'en' },
    menu: [
      { ad: 'Markalar', href: '#markalar' },
      { ad: 'Nasıl çalışıyoruz', href: '#calisma' },
      { ad: 'Dünyada', href: '#dunyada' },
      { ad: 'Hakkımızda', href: '#hakkimizda' },
      { ad: 'İletişim', href: '#iletisim' },
    ],

    heroH1: 'Travmavet, Vimics ve RebonaVet’in arkasındaki mühendislik şirketi.',
    heroLead:
      'Veteriner ortopedi ve omurga cerrahisi için implant sistemleri, hastaya özel implantlar ve sentetik kemik grefti geliştiriyoruz. Ürünlerimizi cerrahlarla birlikte tasarlıyor, üretimini yönetiyor; Türkiye’de doğrudan, diğer ülkelerde global partnerimiz Orthomed aracılığıyla sunuyoruz.',
    heroBtn1: 'Markalarımız',
    heroBtn2: 'Bize yazın',
    heroAlt: 'Mavi titanyum plağın ölçüsü dijital kumpasla kontrol ediliyor',

    antetBaslik: 'Kurumsal bilgiler',
    antet: [
      ['Unvan', 'Ulusan Medikal San. ve Tic. Ltd. Şti.'],
      ['Merkez', 'Hacettepe Teknokent, Ankara'],
      ['Alan', 'Veteriner ortopedi ve omurga cerrahisi'],
      ['Markalar', 'Travmavet (2016), Vimics (2023), RebonaVet'],
      ['Malzemeler', 'Titanyum alaşımı (Ti‑6Al‑4V), PEEK, β‑TCP'],
      ['Satış', 'Türkiye’de doğrudan, diğer ülkelerde Orthomed ile'],
    ],

    mrkH2: 'Markalarımız',
    mrkLead:
      'Her marka kendi alanında çalışıyor, hepsi aynı mühendislik ekibinden çıkıyor. Ürün, katalog ve sipariş bilgisi markaların kendi sitelerinde.',
    mrkGit: 'Siteye git',
    marka: {
      travmavet: {
        baslik: 'Veteriner ortopedi ve omurga cerrahisi implantları',
        metin:
          'Kilitli plak ve vida sistemleri. Hasta kilosuna göre beş kırık seti (XS’ten XL’e), TTA ve VESTA omurga stabilizasyon sistemi. Her sette ücretsiz ameliyat planlama desteği.',
      },
      vimics: {
        baslik: 'Hastaya özel implant ve cerrahi kılavuzlar',
        metin:
          'BT verisinden tasarlanan titanyum ve PEEK implantlar, osteotomi ve vida kılavuzları, anatomik modeller, sanal ameliyat planlama. Standart setlerin çözemediği vakalar için.',
      },
      rebonavet: {
        baslik: 'Sentetik kemik grefti',
        metin:
          'Silikat katkılı β‑TCP bazlı, tamamen sentetik kemik grefti. Granül, enjekte edilebilir macun, çubuk ve esnek formlar.',
      },
    },

    clsH2: 'Her ürün ameliyathanede başlar',
    clsLead:
      'Bir implantın iyi olup olmadığını en iyi onu kullanan cerrah bilir. Bu yüzden tasarım masasında cerrah ve mühendis birlikte oturur.',
    cls: [
      [
        'Tasarım',
        'Ürün fikirleri ameliyathanede karşılaştığımız ihtiyaçlardan doğar. Veteriner cerrahlarımız ihtiyacı tanımlar, mühendislerimiz tasarıma dönüştürür. Tasarım, iki taraf birlikte karar verene kadar yeniden ele alınır.',
      ],
      [
        'Üretim',
        'İmplantlar ve el aletleri, tıbbi cihaz üretiminde deneyimli üretim ortaklarımızın CNC tezgâhlarında, bizim teknik çizimlerimiz ve malzeme şartlarımızla üretilir.',
      ],
      [
        'Kontrol',
        'Gelen parçaların ölçü ve yüzey kontrolünü kendi ekibimiz yapar. Setler teslimden önce parça parça kontrol edilir.',
      ],
      [
        'Eğitim ve destek',
        'Uygulamalı workshoplarla hekimlerin sistemleri doğru kullanmasını, ameliyat planlama desteğiyle doğru implant seçimini destekliyoruz.',
      ],
    ],
    clsFoto: {
      tasarim: 'Mühendis bilgisayarda set tablası tasarlıyor',
      cnc: 'CNC tezgâhında soğutma sıvısı altında işlenen metal blok',
      olcum: 'Küçük bir parça dijital mikroskop altında inceleniyor',
      set: 'Renk kodlu vidaların bulunduğu set tablası elle kontrol ediliyor',
    },

    dnyH2: 'Türkiye dışında Orthomed ile',
    dnyMetin:
      'Türkiye dışındaki tüm ülkelerde ürünlerimizi global partnerimiz Orthomed sunuyor: kırık setleri Orthomed, omurga sistemleri Neuromed adıyla. Üretim bizde kalıyor. Yurt dışından ürün, eğitim ve sipariş talepleri için Orthomed’e ulaşabilirsiniz.',
    dnyFotoAlt: 'WVOC 2026 Roma: Orthomed ve Neuromed standında Travmavet sistemleri',
    dnyFotoAlti: 'WVOC 2026, Roma. Orthomed ve Neuromed standında Travmavet sistemleri.',

    hakH2: 'Bir veteriner cerrahın kurduğu şirket',
    hakMetin: [
      'Şirketin kurucusu ve yöneticisi Dr. Sinan Ulusan, veteriner ortopedi cerrahı. Ankara Üniversitesi Veteriner Fakültesi’nden 2007’de mezun oldu; aynı fakültenin Cerrahi Anabilim Dalı’nda yüksek lisans ve doktorasını tamamladı, ardından Balıkesir Üniversitesi Veteriner Fakültesi’nde öğretim üyesi olarak çalıştı.',
      '2016’da Travmavet’i, 2023’te Vimics’i kurdu. Veteriner Ortopedi Derneği’nin (VOD) kurucu üyesi ve yönetim kurulu üyesi. Ekibimiz veteriner cerrahlar ve mühendislerden oluşuyor; merkezimiz Hacettepe Teknokent’te.',
    ],
    hakFotoAlt: 'Dr. Sinan Ulusan uygulamalı bir workshopta katılımcılarla çalışıyor',

    sssH2: 'Sık sorulan sorular',
    sss: [
      [
        'Ulusan Medikal ne iş yapar?',
        'Ulusan Medikal, veteriner ortopedi ve omurga cerrahisi için implant sistemleri, hastaya özel implantlar ve sentetik kemik grefti geliştiren bir mühendislik şirketidir. Ürünlerini veteriner cerrahlarla birlikte tasarlar, üretimini yönetir ve kontrol eder. Merkezi Ankara’da, Hacettepe Teknokent’tedir.',
      ],
      [
        'Hangi markalar Ulusan Medikal’e ait?',
        'Travmavet, Vimics ve RebonaVet. Travmavet kırık tespiti, TTA ve omurga stabilizasyonu için titanyum implant sistemleri üretir. Vimics BT verisinden hastaya özel implantlar ve cerrahi kılavuzlar tasarlar. RebonaVet ise β‑TCP bazlı sentetik kemik greftidir.',
      ],
      [
        'Ürünleri nereden satın alabilirim?',
        'Türkiye’de ürünler doğrudan markalarımızdan satılır; ürün, katalog ve sipariş bilgisi travmavet.com, vimics.vet ve rebona.vet adreslerinde. Türkiye dışında ürünlerimizi global partnerimiz Orthomed sunar: kırık setleri Orthomed, omurga sistemleri Neuromed adıyla.',
      ],
      [
        'Ürünler nasıl üretiliyor?',
        'İmplantlar ve el aletleri, tıbbi cihaz üretiminde deneyimli üretim ortaklarımızın CNC tezgâhlarında, bizim teknik çizimlerimiz ve malzeme şartlarımızla üretilir. Gelen parçaların ölçü ve yüzey kontrolünü kendi ekibimiz yapar.',
      ],
      [
        'Ulusan Medikal’i kim kurdu?',
        'Veteriner ortopedi cerrahı Dr. Sinan Ulusan. Şirket adını kurucusunun soyadından alır; benzer adlı diğer medikal firmalarla bir bağı yoktur.',
      ],
    ] as [string, string][],

    iltH2: 'Bize yazın',
    iltLead:
      'Ortaklık, tedarik, yatırım ve kurumsal konular için bize doğrudan ulaşın. Ürün ve sipariş soruları için ilgili markanın sitesini kullanın.',
    iltEposta: 'E-posta',
    iltTelefon: 'Telefon',
    iltAdres: 'Adres',

    ftrMarkalar: 'Markalar',
    ftrHaklar: 'Tüm hakları saklıdır.',
  },

  en: {
    title: 'Ulusan Medikal | Travmavet, Vimics and RebonaVet',
    description:
      'Ulusan Medikal is the engineering company behind Travmavet, Vimics and RebonaVet: implant systems, patient-specific implants and synthetic bone graft for veterinary orthopaedic and spinal surgery.',
    icerigeGec: 'Skip to content',
    anaSayfa: 'Ulusan Medikal home',
    anaMenu: 'Main menu',
    menuAc: 'Open menu',
    digerDil: { kisa: 'TR', ad: 'Türkçe', lang: 'tr' },
    menu: [
      { ad: 'Brands', href: '#markalar' },
      { ad: 'How we work', href: '#calisma' },
      { ad: 'Worldwide', href: '#dunyada' },
      { ad: 'About', href: '#hakkimizda' },
      { ad: 'Contact', href: '#iletisim' },
    ],

    heroH1: 'The engineering company behind Travmavet, Vimics and RebonaVet.',
    heroLead:
      'We develop implant systems, patient-specific implants and synthetic bone graft for veterinary orthopaedic and spinal surgery. We design our products together with surgeons and manage their manufacture. In Türkiye we sell directly; everywhere else through our global partner Orthomed.',
    heroBtn1: 'Our brands',
    heroBtn2: 'Contact us',
    heroAlt: 'A blue titanium plate being measured with a digital calliper',

    antetBaslik: 'Company details',
    antet: [
      ['Company', 'Ulusan Medikal San. ve Tic. Ltd. Şti.'],
      ['Based at', 'Hacettepe Technopark, Ankara, Türkiye'],
      ['Field', 'Veterinary orthopaedic and spinal surgery'],
      ['Brands', 'Travmavet (2016), Vimics (2023), RebonaVet'],
      ['Materials', 'Titanium alloy (Ti‑6Al‑4V), PEEK, β‑TCP'],
      ['Sales', 'Direct in Türkiye, through Orthomed elsewhere'],
    ],

    mrkH2: 'Our brands',
    mrkLead:
      'Each brand works in its own field, and all of them come from the same engineering team. Product, catalogue and ordering information is on each brand’s own website.',
    mrkGit: 'Visit website',
    marka: {
      travmavet: {
        baslik: 'Veterinary orthopaedic and spinal surgery implants',
        metin:
          'Locking plate and screw systems. Five fracture sets sized by patient weight (XS to XL), TTA and the VESTA spinal stabilisation system. Free surgical planning support with every set.',
      },
      vimics: {
        baslik: 'Patient-specific implants and surgical guides',
        metin:
          'Titanium and PEEK implants designed from CT data, osteotomy and drill guides, anatomical models and virtual surgical planning. For cases that standard sets cannot solve.',
      },
      rebonavet: {
        baslik: 'Synthetic bone graft',
        metin:
          'Fully synthetic bone graft based on silicate-substituted β‑TCP. Available as granules, injectable putty, sticks and a flexible form.',
      },
    },

    clsH2: 'Every product starts in the operating theatre',
    clsLead:
      'The surgeon who uses an implant knows best whether it works. That is why surgeons and engineers sit at the same design table.',
    cls: [
      [
        'Design',
        'Product ideas come from needs we meet in the operating theatre. Our veterinary surgeons define the need and our engineers turn it into a design, which is revised until both sides agree.',
      ],
      [
        'Manufacturing',
        'Implants and instruments are machined on the CNC lines of manufacturing partners experienced in medical devices, to our technical drawings and material specifications.',
      ],
      [
        'Inspection',
        'Our own team checks the dimensions and surface finish of incoming parts. Every set is checked part by part before delivery.',
      ],
      [
        'Training and support',
        'Hands-on workshops help surgeons use our systems correctly, and surgical planning support helps them choose the right implant.',
      ],
    ],
    clsFoto: {
      tasarim: 'An engineer designing a set tray on a computer',
      cnc: 'A metal block being machined under coolant on a CNC machine',
      olcum: 'A small part being inspected under a digital microscope',
      set: 'A set tray with colour-coded screws being checked by hand',
    },

    dnyH2: 'Outside Türkiye, through Orthomed',
    dnyMetin:
      'In every country outside Türkiye our products are offered by our global partner Orthomed: fracture sets under the Orthomed name, spinal systems under Neuromed. Manufacturing stays with us. For products, training and orders outside Türkiye, please contact Orthomed.',
    dnyFotoAlt: 'WVOC 2026 Rome: Travmavet systems on the Orthomed and Neuromed stand',
    dnyFotoAlti: 'WVOC 2026, Rome. Travmavet systems on the Orthomed and Neuromed stand.',

    hakH2: 'A company founded by a veterinary surgeon',
    hakMetin: [
      'Our founder and managing director, Dr Sinan Ulusan, is a veterinary orthopaedic surgeon. He graduated from Ankara University Faculty of Veterinary Medicine in 2007, completed his master’s degree and PhD in its Department of Surgery, and then taught as an assistant professor at Balıkesir University Faculty of Veterinary Medicine.',
      'He founded Travmavet in 2016 and Vimics in 2023. He is a founding member and board member of the Turkish Veterinary Orthopaedics Association (VOD). Our team is made up of veterinary surgeons and engineers, based at Hacettepe Technopark in Ankara.',
    ],
    hakFotoAlt: 'Dr Sinan Ulusan working with participants at a hands-on workshop',

    sssH2: 'Frequently asked questions',
    sss: [
      [
        'What does Ulusan Medikal do?',
        'Ulusan Medikal is an engineering company that develops implant systems, patient-specific implants and synthetic bone graft for veterinary orthopaedic and spinal surgery. It designs its products with veterinary surgeons and manages and inspects their manufacture. It is based at Hacettepe Technopark in Ankara, Türkiye.',
      ],
      [
        'Which brands belong to Ulusan Medikal?',
        'Travmavet, Vimics and RebonaVet. Travmavet makes titanium implant systems for fracture fixation, TTA and spinal stabilisation. Vimics designs patient-specific implants and surgical guides from CT data. RebonaVet is a β‑TCP based synthetic bone graft.',
      ],
      [
        'Where can I buy the products?',
        'Outside Türkiye, our global partner Orthomed supplies our products: fracture sets under the Orthomed name and spinal systems under the Neuromed name. In Türkiye the brands sell directly; product, catalogue and ordering information is on travmavet.com, vimics.vet and rebona.vet.',
      ],
      [
        'How are the products made?',
        'Implants and instruments are machined on the CNC lines of manufacturing partners experienced in medical devices, to our technical drawings and material specifications. Our own team checks the dimensions and surface finish of incoming parts.',
      ],
      [
        'Who founded Ulusan Medikal?',
        'Dr Sinan Ulusan, a veterinary orthopaedic surgeon. The company is named after its founder and has no connection with other medical companies with similar names.',
      ],
    ] as [string, string][],

    iltH2: 'Contact us',
    iltLead:
      'Contact us directly about partnerships, supply, investment and corporate matters. For product and ordering questions, please use the relevant brand’s website.',
    iltEposta: 'Email',
    iltTelefon: 'Phone',
    iltAdres: 'Address',

    ftrMarkalar: 'Brands',
    ftrHaklar: 'All rights reserved.',
  },
} as const;
