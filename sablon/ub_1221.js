// Ucuz Bilet: 21-27 Aralık gönderileri + günlük Reels kareleri. node ub_1221.js <cikti>
const { post, vip, STORY } = require('./ucuzbilet'); const { render } = require('./ortak');
const fs = require('fs'), path = require('path');
const A = (from, to, fromCity, toCity, kicker, h1a, h1b, extra = {}) => post({ style: 'A', from, to, fromCity, toCity, kicker, h1a, h1b, ...extra });
const B = (from, to, fromCity, toCity, kicker, h1a, h1b, extra = {}) => post({ style: 'B', from, to, fromCity, toCity, kicker, h1a, h1b, ...extra });
const YI = { tag: 'Yurt içi uçuşlar' };
const H = '#ucuzbiletbak #uçakbileti #ucuzbilet #seyahat';
const HV = '#ucuzbiletbak #viptransfer #vipvito #havalimanıtransfer #seyahat';
const L = 'ucuzbiletbak.com', LV = 'Rezervasyon: ucuzbiletbak.com/vip-transfer';
const POSTS = [
 ['20261221-10', A('IST', 'CDG', 'İstanbul', 'Paris', 'İSTANBUL → PARİS', 'Paris’e uç.', 'Işıklar şehri kışın.'), `Paris'e uç, ışıklar şehrini kışın gör. 🇫🇷\n\nFransa uçuşlarını tek aramada karşılaştır.\n\n${L}\n\n${H} #paris #fransa`],
 ['20261221-15', vip({ kicker: 'SÖMESTR TATİLİ', h1a: 'Sömestrde', h1b: 'aile birlikte.', cards: [['Tek araç', 'Herkes birlikte'], ['Geniş bagaj', 'Valizlere yer'], ['Önceden ayır', 'İçin rahat']] }), `Sömestr tatilinde aile tek araçta. 🎒\n\nHavalimanından otelinize şoförlü VIP Vito; tatili şimdiden planla.\n\n${LV}\n\n${HV} #sömestr #ailetatili`],
 ['20261221-20', B('IST', 'ADB', 'İstanbul', 'İzmir', 'İSTANBUL → İZMİR', 'İzmir’e uç.', 'Kordon’da kış güneşi.', YI), `İzmir'e uç, Kordon'da kış güneşi. 🌅\n\nİzmir uçuşlarını tek aramada karşılaştır.\n\n${L}\n\n${H} #izmir #kordon`],
 ['20261222-10', B('IST', 'FCO', 'İstanbul', 'Roma', 'İSTANBUL → ROMA', 'Roma’ya uç.', 'Her sokakta tarih.'), `Roma'ya uç, her sokakta tarih var. 🇮🇹\n\nİtalya uçuşlarını tek aramada karşılaştır.\n\n${L}\n\n${H} #roma #italya`],
 ['20261222-15', vip({ kicker: 'SABAH UÇUŞU', h1a: 'Erken uçuşa', h1b: 'kapından çık.', cards: [['Kapıda bekler', 'Saatinde'], ['Şoförlü', 'Yolda dinlen'], ['Sabit fiyat', 'Baştan belli']] }), `Sabah erken uçuşun mu var? Kapından çık, araç hazır. 🌄\n\nEvden ya da otelden havalimanına şoförlü VIP Vito.\n\n${LV}\n\n${HV} #sabahuçuşu`],
 ['20261222-20', A('IST', 'VAS', 'İstanbul', 'Sivas', 'İSTANBUL → SİVAS', 'Sivas’a uç.', 'Divriği’nin şehri.', YI), `Sivas'a uç, Divriği'nin şehrine. ❄️\n\nSivas uçuşlarını tek aramada karşılaştır.\n\n${L}\n\n${H} #sivas #divriği`],
 ['20261223-10', A('IST', 'AMS', 'İstanbul', 'Amsterdam', 'İSTANBUL → AMSTERDAM', 'Amsterdam’a uç.', 'Kanallar boyunca yürü.'), `Amsterdam'a uç, kanallar boyunca yürü. 🇳🇱\n\nHollanda uçuşlarını tek aramada karşılaştır.\n\n${L}\n\n${H} #amsterdam #hollanda`],
 ['20261223-15', vip({ kicker: 'MİSAFİR KARŞILAMA', h1a: 'Misafirin gelsin,', h1b: 'sen evde bekle.', cards: [['Karşılama', 'Havalimanında'], ['Şoförlü', 'Eve kadar'], ['Sabit fiyat', 'Baştan belli']] }), `Misafirin gelsin, sen evde bekle. 🏡\n\nHavalimanında karşılama, kapına kadar şoförlü VIP Vito.\n\n${LV}\n\n${HV} #misafir`],
 ['20261223-20', B('IST', 'RZV', 'İstanbul', 'Rize-Artvin', 'İSTANBUL → RİZE-ARTVİN', 'Karadeniz’e uç.', 'Yaylalar kar altında.', YI), `Karadeniz'e uç; yaylalar kar altında. 🌲\n\nRize-Artvin uçuşlarını tek aramada karşılaştır.\n\n${L}\n\n${H} #rize #artvin #karadeniz`],
 ['20261224-10', B('IST', 'BCN', 'İstanbul', 'Barselona', 'İSTANBUL → BARSELONA', 'Barselona’ya uç.', 'Gaudí’nin şehri.'), `Barselona'ya uç, Gaudí'nin şehrinde dolaş. 🇪🇸\n\nİspanya uçuşlarını tek aramada karşılaştır.\n\n${L}\n\n${H} #barselona #ispanya`],
 ['20261224-15', vip({ kicker: 'YURT DIŞINDAN GELENLER', h1a: 'Memlekete', h1b: 'VIP varış.', cards: [['Kapıda karşılama', 'İndiğin an'], ['Geniş bagaj', 'Hediyelere yer'], ['Şoförlü', 'Eve kadar']] }), `Yurt dışından memlekete geliyorsan VIP varış. ✈️\n\nHavalimanından eve şoförlü VIP Vito, valizler ve hediyeler sığar.\n\n${LV}\n\n${HV} #memleket`],
 ['20261224-20', A('IST', 'CKZ', 'İstanbul', 'Çanakkale', 'İSTANBUL → ÇANAKKALE', 'Çanakkale’ye uç.', 'Truva bir adım ötede.', YI), `Çanakkale'ye uç, Truva bir adım ötede. 🏛️\n\nÇanakkale uçuşlarını tek aramada karşılaştır.\n\n${L}\n\n${H} #çanakkale #truva`],
 ['20261225-10', A('IST', 'LHR', 'İstanbul', 'Londra', 'İSTANBUL → LONDRA', 'Londra’ya uç.', 'Kış tatili başlasın.'), `Londra'ya uç, kış tatili başlasın. 🇬🇧\n\nİngiltere uçuşlarını tek aramada karşılaştır.\n\n${L}\n\n${H} #londra #ingiltere`],
 ['20261225-15', vip({ kicker: 'ÇOK VALİZ', h1a: 'Valizler çok,', h1b: 'yer bol.', cards: [['Geniş bagaj', 'Hepsi sığar'], ['Tek araç', 'Ayrı taksi yok'], ['Şoförlü', 'Kapına kadar']] }), `Valizler çok, yer bol. 🧳\n\nHavalimanından otele ya da eve geniş bagajlı şoförlü VIP Vito.\n\n${LV}\n\n${HV} #bagaj`],
 ['20261225-20', B('IST', 'EDO', 'İstanbul', 'Edremit', 'İSTANBUL → EDREMİT', 'Kaz Dağları’na uç.', 'Körfezde kış.', YI), `Kaz Dağları'na uç, körfezde kışı yaşa. 🫒\n\nEdremit uçuşlarını tek aramada karşılaştır.\n\n${L}\n\n${H} #kazdağları #edremit`],
 ['20261226-10', B('IST', 'DXB', 'İstanbul', 'Dubai', 'İSTANBUL → DUBAİ', 'Dubai’ye uç.', 'Kışın sıcak bir kaçış.'), `Dubai'ye uç, kışın sıcak bir kaçış. 🇦🇪\n\nBirleşik Arap Emirlikleri uçuşlarını tek aramada karşılaştır.\n\n${L}\n\n${H} #dubai #kışkaçamağı`],
 ['20261226-15', vip({ kicker: 'KIŞ TATİLİ', h1a: 'Karlı yolda', h1b: 'sen dinlen.', cards: [['Şoförlü', 'Direksiyon bizde'], ['Geniş araç', 'Rahat koltuk'], ['Kapıdan kapıya', 'Aktarma yok']] }), `Karlı yolda direksiyon bizde, sen dinlen. ⛄\n\nHavalimanından otelinize şoförlü VIP Vito.\n\n${LV}\n\n${HV} #kıştatili`],
 ['20261226-20', A('IST', 'ERC', 'İstanbul', 'Erzincan', 'İSTANBUL → ERZİNCAN', 'Erzincan’a uç.', 'Kemaliye yolu.', YI), `Erzincan'a uç, Kemaliye yolu seni bekler. 🏔️\n\nErzincan uçuşlarını tek aramada karşılaştır.\n\n${L}\n\n${H} #erzincan #kemaliye`],
 ['20261227-10', A('IST', 'BER', 'İstanbul', 'Berlin', 'İSTANBUL → BERLİN', 'Berlin’e uç.', 'Müzeler ve sokaklar.'), `Berlin'e uç; müzeler, sokaklar, kış pazarları. 🇩🇪\n\nAlmanya uçuşlarını tek aramada karşılaştır.\n\n${L}\n\n${H} #berlin #almanya`],
 ['20261227-15', vip({ kicker: 'YENİ YIL', h1a: 'Yeni yıla', h1b: 'konforla gir.', cards: [['Önceden ayır', 'Yoğun günler'], ['Şoförlü', 'Kapına kadar'], ['Sabit fiyat', 'Baştan belli']] }), `Yeni yıla konforla gir. 🥂\n\nYılbaşı uçuşun için havalimanı transferini şimdiden ayır; şoförlü VIP Vito.\n\n${LV}\n\n${HV} #yeniyıl`],
 ['20261227-20', B('IST', 'OGU', 'İstanbul', 'Ordu-Giresun', 'İSTANBUL → ORDU-GİRESUN', 'Ordu’ya uç.', 'Boztepe’den manzara.', YI), `Ordu'ya uç, Boztepe'den manzarayı gör. 🌰\n\nOrdu-Giresun uçuşlarını tek aramada karşılaştır.\n\n${L}\n\n${H} #ordu #giresun #karadeniz`],
];
const out = process.argv[2] || 'cikti';
(async () => {
  await render(POSTS.map(([d, h]) => [`ub-${d}.jpg`, h]), out);
  await render(POSTS.map(([d]) => [`st-${d}.jpg`, STORY(path.resolve(out, `ub-${d}.jpg`))]), out, 1080, 1920);
  fs.writeFileSync(path.join(out, 'posts-1221.json'), JSON.stringify(POSTS.map(([d, , t]) => ({ file: `ub-${d}.jpg`, date: `${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6, 8)}T${d.slice(9, 11)}:00:00`, text: t })), null, 1));
  console.log(POSTS.length);
})();
