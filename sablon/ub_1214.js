// Ucuz Bilet: 14-20 Aralık gönderileri + günlük Reels kareleri. node ub_1214.js <cikti>
const { post, vip, STORY } = require('./ucuzbilet'); const { render } = require('./ortak');
const fs = require('fs'), path = require('path');
const A = (from, to, fromCity, toCity, kicker, h1a, h1b, extra = {}) => post({ style: 'A', from, to, fromCity, toCity, kicker, h1a, h1b, ...extra });
const B = (from, to, fromCity, toCity, kicker, h1a, h1b, extra = {}) => post({ style: 'B', from, to, fromCity, toCity, kicker, h1a, h1b, ...extra });
const YI = { tag: 'Yurt içi uçuşlar' };
const H = '#ucuzbiletbak #uçakbileti #ucuzbilet #seyahat';
const HV = '#ucuzbiletbak #viptransfer #vipvito #havalimanıtransfer #seyahat';
const L = 'ucuzbiletbak.com', LV = 'Rezervasyon: ucuzbiletbak.com/vip-transfer';
const POSTS = [
 ['20261214-10', A('IST', 'AMM', 'İstanbul', 'Amman', 'İSTANBUL → AMMAN', 'Amman’a uç.', 'Petra’ya açılan kapı.'), `Amman'a uç, Petra'ya açılan kapıdan geç. 🇯🇴\n\nÜrdün uçuşlarını tek aramada karşılaştır.\n\n${L}\n\n${H} #amman #ürdün`],
 ['20261214-15', vip({ kicker: 'YILBAŞI TATİLİ', h1a: 'Yılbaşına', h1b: 'VIP varış.', cards: [['Önceden ayır', 'Yoğun günler'], ['Şoförlü', 'Kapıda karşılama'], ['Sabit fiyat', 'Baştan belli']] }), `Yılbaşı tatiline VIP varış. 🎄\n\nHavalimanından otelinize şoförlü VIP Vito; yoğun günler gelmeden ayırt.\n\n${LV}\n\n${HV} #yılbaşıtatili`],
 ['20261214-20', B('IST', 'DNZ', 'İstanbul', 'Denizli', 'İSTANBUL → DENİZLİ', 'Pamukkale’ye uç.', 'Beyaz travertenler.', YI), `Pamukkale'ye uç, beyaz travertenleri gör. 🤍\n\nDenizli uçuşlarını tek aramada karşılaştır.\n\n${L}\n\n${H} #pamukkale #denizli`],
 ['20261215-10', B('IST', 'LJU', 'İstanbul', 'Ljubljana', 'İSTANBUL → LJUBLJANA', 'Ljubljana’ya uç.', 'Sakin bir Avrupa kışı.'), `Ljubljana'ya uç, sakin bir Avrupa kışı. 🇸🇮\n\nSlovenya uçuşlarını tek aramada karşılaştır.\n\n${L}\n\n${H} #ljubljana #slovenya`],
 ['20261215-15', vip({ kicker: 'ERKEN REZERVASYON', h1a: 'Tatilini planla,', h1b: 'transferi şimdi ayır.', cards: [['Önceden ayır', 'İçin rahat'], ['Gidiş-dönüş', 'İkisi birden'], ['Sabit fiyat', 'Baştan belli']] }), `Tatilini planladıysan transferini de şimdi ayır. 📅\n\nGidiş ve dönüşte şoförlü VIP Vito, fiyat baştan belli.\n\n${LV}\n\n${HV} #erkenrezervasyon`],
 ['20261215-20', A('IST', 'ESB', 'İstanbul', 'Ankara', 'İSTANBUL → ANKARA', 'Başkente uç.', 'İş ya da gezi.', YI), `Başkente uç; iş için de gezi için de. 🏛️\n\nAnkara uçuşlarını tek aramada karşılaştır.\n\n${L}\n\n${H} #ankara #yurtiçi`],
 ['20261216-10', A('IST', 'ALA', 'İstanbul', 'Almatı', 'İSTANBUL → ALMATI', 'Almatı’ya uç.', 'Karlı dağlar, büyük şehir.'), `Almatı'ya uç; karlı dağlar ve büyük bir şehir. 🇰🇿\n\nKazakistan uçuşlarını tek aramada karşılaştır.\n\n${L}\n\n${H} #almatı #kazakistan`],
 ['20261216-15', vip({ kicker: 'BEBEKLİ AİLE', h1a: 'Bebek arabası, valiz,', h1b: 'hepsi sığar.', cards: [['Geniş bagaj', 'Her şeye yer'], ['Tek araç', 'Aile birlikte'], ['Şoförlü', 'Sen bebeğe bak']] }), `Bebek arabası, valizler, hepsi sığar. 👶\n\nBebekli aileler için havalimanından eve ya da otele şoförlü VIP Vito.\n\n${LV}\n\n${HV} #bebekliseyahat`],
 ['20261216-20', B('IST', 'BJV', 'İstanbul', 'Bodrum', 'İSTANBUL → BODRUM', 'Bodrum’a uç.', 'Kışın sakin hâli.', YI), `Bodrum'a uç, kışın sakin hâlini gör. 🌊\n\nBodrum uçuşlarını tek aramada karşılaştır.\n\n${L}\n\n${H} #bodrum #kış`],
 ['20261217-10', B('IST', 'TAS', 'İstanbul', 'Taşkent', 'İSTANBUL → TAŞKENT', 'Taşkent’e uç.', 'İpek Yolu başlıyor.'), `Taşkent'e uç, İpek Yolu yolculuğu başlasın. 🇺🇿\n\nÖzbekistan uçuşlarını tek aramada karşılaştır.\n\n${L}\n\n${H} #taşkent #özbekistan`],
 ['20261217-15', vip({ kicker: 'KONGRE', h1a: 'Kongreye', h1b: 'rahat ulaşım.', cards: [['Havalimanı', 'Otel ve salon'], ['Birden çok araç', 'Tek seferde'], ['Şoförlü', 'Zamanında']] }), `Kongreye ya da sempozyuma rahat ulaşım. 🎤\n\nHavalimanından otele ve salona şoförlü VIP Vito.\n\n${LV}\n\n${HV} #kongre`],
 ['20261217-20', A('IST', 'AYT', 'İstanbul', 'Antalya', 'İSTANBUL → ANTALYA', 'Antalya’ya uç.', 'Kışın da güneş.', YI), `Antalya'ya uç, kışın da güneş var. ☀️\n\nAntalya uçuşlarını tek aramada karşılaştır.\n\n${L}\n\n${H} #antalya #yurtiçi`],
 ['20261218-10', A('IST', 'VNO', 'İstanbul', 'Vilnius', 'İSTANBUL → VİLNİUS', 'Vilnius’a uç.', 'Baltık’ta eski şehir.'), `Vilnius'a uç, Baltık'ın eski şehrinde dolaş. 🇱🇹\n\nLitvanya uçuşlarını tek aramada karşılaştır.\n\n${L}\n\n${H} #vilnius #litvanya`],
 ['20261218-15', vip({ kicker: 'ŞEHİRLER ARASI', h1a: 'Şehirden şehre', h1b: 'VIP yolculuk.', cards: [['Kapıdan kapıya', 'Aktarma yok'], ['Geniş araç', 'Rahat koltuk'], ['Sabit fiyat', 'Baştan belli']] }), `Şehirden şehre VIP yolculuk. 🛣️\n\nOtelden otele, kapıdan kapıya şoförlü VIP Vito.\n\n${LV}\n\n${HV} #şehirlerarası`],
 ['20261218-20', B('IST', 'BAL', 'İstanbul', 'Batman', 'İSTANBUL → BATMAN', 'Batman’a uç.', 'Hasankeyf yakın.', YI), `Batman'a uç, Hasankeyf çok yakın. 🏞️\n\nBatman uçuşlarını tek aramada karşılaştır.\n\n${L}\n\n${H} #batman #hasankeyf`],
 ['20261219-10', B('IST', 'RMO', 'İstanbul', 'Kişinev', 'İSTANBUL → KİŞİNEV', 'Kişinev’e uç.', 'Bağların şehri.'), `Kişinev'e uç, bağların şehrine. 🇲🇩\n\nMoldova uçuşlarını tek aramada karşılaştır.\n\n${L}\n\n${H} #kişinev #moldova`],
 ['20261219-15', vip({ kicker: 'OKUL GEZİSİ', h1a: 'Okul gezisi', h1b: 'tek araçla.', cards: [['Öğrenciler', 'Hep birlikte'], ['Bagaj', 'Geniş alan'], ['Şoförlü', 'Güvenli yolculuk']] }), `Okul gezisinde herkes tek araçla. 🎒\n\nÖğrenci ve öğretmen grupları için havalimanından otele şoförlü VIP Vito.\n\n${LV}\n\n${HV} #okulgezisi`],
 ['20261219-20', A('IST', 'GZP', 'İstanbul', 'Gazipaşa', 'İSTANBUL → GAZİPAŞA', 'Alanya’ya uç.', 'En yakın havalimanı.', YI), `Alanya'ya en yakın havalimanına uç: Gazipaşa. 🏖️\n\nGazipaşa uçuşlarını tek aramada karşılaştır.\n\n${L}\n\n${H} #alanya #gazipaşa`],
 ['20261220-10', A('IST', 'MLE', 'İstanbul', 'Maldivler', 'İSTANBUL → MALDİVLER', 'Maldivler’e uç.', 'Yılbaşında okyanus.'), `Maldivler'e uç, yılbaşında okyanus manzarası. 🇲🇻\n\nMaldivler uçuşlarında birçok havayolunu tek aramada karşılaştır.\n\n${L}\n\n${H} #maldivler #balayı`],
 ['20261220-15', vip({ kicker: 'VIP VİTO TRANSFER', h1a: 'Sessiz, geniş,', h1b: 'konforlu.', cards: [['Geniş iç hacim', 'Rahat yolculuk'], ['Şoförlü', 'Sen dinlen'], ['Sabit fiyat', 'Sürpriz yok']] }), `Sessiz, geniş, konforlu. 🚐\n\nHavalimanından otelinize şoförlü VIP Vito ile yolculuğun tadını çıkar.\n\n${LV}\n\n${HV}`],
 ['20261220-20', B('IST', 'ISE', 'İstanbul', 'Isparta', 'İSTANBUL → ISPARTA', 'Isparta’ya uç.', 'Göller bölgesi seni bekler.', YI), `Isparta'ya uç, Göller Bölgesi seni bekler. 🏔️\n\nIsparta uçuşlarını tek aramada karşılaştır.\n\n${L}\n\n${H} #ısparta #eğirdir`],
];
const out = process.argv[2] || 'cikti';
(async () => {
  await render(POSTS.map(([d, h]) => [`ub-${d}.jpg`, h]), out);
  await render(POSTS.map(([d]) => [`st-${d}.jpg`, STORY(path.resolve(out, `ub-${d}.jpg`))]), out, 1080, 1920);
  fs.writeFileSync(path.join(out, 'posts-1214.json'), JSON.stringify(POSTS.map(([d, , t]) => ({ file: `ub-${d}.jpg`, date: `${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6, 8)}T${d.slice(9, 11)}:00:00`, text: t })), null, 1));
  console.log(POSTS.length);
})();
