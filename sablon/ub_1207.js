// Ucuz Bilet: 7-13 Aralık gönderileri + günlük Reels kareleri. node ub_1207.js <cikti>
const { post, vip, STORY } = require('./ucuzbilet'); const { render } = require('./ortak');
const fs = require('fs'), path = require('path');
const A = (from, to, fromCity, toCity, kicker, h1a, h1b, extra = {}) => post({ style: 'A', from, to, fromCity, toCity, kicker, h1a, h1b, ...extra });
const B = (from, to, fromCity, toCity, kicker, h1a, h1b, extra = {}) => post({ style: 'B', from, to, fromCity, toCity, kicker, h1a, h1b, ...extra });
const YI = { tag: 'Yurt içi uçuşlar' };
const H = '#ucuzbiletbak #uçakbileti #ucuzbilet #seyahat';
const HV = '#ucuzbiletbak #viptransfer #vipvito #havalimanıtransfer #seyahat';
const L = 'ucuzbiletbak.com', LV = 'Rezervasyon: ucuzbiletbak.com/vip-transfer';
const POSTS = [
 ['20261207-10', A('IST', 'NCE', 'İstanbul', 'Nice', 'İSTANBUL → NİCE', 'Nice’e uç.', 'Kışın da Akdeniz.'), `Nice'e uç, kışın da Akdeniz güneşi. 🇫🇷\n\nFransız Rivierası uçuşlarını tek aramada karşılaştır.\n\n${L}\n\n${H} #nice #fransa`],
 ['20261207-15', vip({ kicker: 'BÜYÜKLERİMİZ İÇİN', h1a: 'Annemler geliyor,', h1b: 'araç kapıda.', cards: [['Kapıdan kapıya', 'Yorulmadan'], ['Geniş araç', 'Rahat koltuk'], ['Şoförlü', 'Güvenli yolculuk']] }), `Annemler geliyor, araç kapıda. 👵👴\n\nBüyüklerin havalimanından evine şoförlü VIP Vito ile rahatça gelsin.\n\n${LV}\n\n${HV} #aile`],
 ['20261207-20', B('IST', 'KCM', 'İstanbul', 'Kahramanmaraş', 'İSTANBUL → K.MARAŞ', 'Maraş’a uç.', 'Dondurmanın memleketi.', YI), `Maraş'a uç, dondurmanın memleketine. 🍦\n\nKahramanmaraş uçuşlarını tek aramada karşılaştır.\n\n${L}\n\n${H} #kahramanmaraş #yurtiçi`],
 ['20261208-10', B('IST', 'OTP', 'İstanbul', 'Bükreş', 'İSTANBUL → BÜKREŞ', 'Bükreş’e uç.', 'Yakın ve uygun.'), `Bükreş'e uç, yakın ve uygun bir kaçamak. 🇷🇴\n\nRomanya uçuşlarını tek aramada karşılaştır.\n\n${L}\n\n${H} #bükreş #romanya`],
 ['20261208-15', vip({ kicker: 'GRUP GEZİSİ', h1a: 'Ekip kalabalık,', h1b: 'araç tek.', cards: [['Herkes birlikte', 'Tek araçta'], ['Bagaj', 'Geniş alan'], ['Tek fiyat', 'Araç başına']] }), `Ekip kalabalık, araç tek. 👥\n\nGrup gezilerinde herkes şoförlü VIP Vito ile birlikte, fiyat araç başına.\n\n${LV}\n\n${HV} #grupgezisi`],
 ['20261208-20', A('IST', 'MQM', 'İstanbul', 'Mardin', 'İSTANBUL → MARDİN', 'Mardin’e uç.', 'Taş evler, gün batımı.', YI), `Mardin'e uç; taş evler ve Mezopotamya'ya bakan gün batımı. 🌅\n\nMardin uçuşlarını tek aramada karşılaştır.\n\n${L}\n\n${H} #mardin #yurtiçi`],
 ['20261209-10', A('IST', 'SOF', 'İstanbul', 'Sofya', 'İSTANBUL → SOFYA', 'Sofya’ya uç.', 'Kısa bir uçuş uzağında.'), `Sofya'ya uç, kısa bir uçuşla Balkan kışı. 🇧🇬\n\nBulgaristan uçuşlarını tek aramada karşılaştır.\n\n${L}\n\n${H} #sofya #bulgaristan`],
 ['20261209-15', vip({ kicker: 'KIŞ YOLCULUĞU', h1a: 'Yağmur, kar,', h1b: 'fark etmez.', cards: [['Kapıda karşılama', 'Islanmadan'], ['Konforlu araç', 'Rahat yolculuk'], ['Sabit fiyat', 'Hava fark etmez']] }), `Yağmur, kar, fark etmez. 🌧️\n\nHavalimanında taksi kuyruğunda ıslanma; şoförlü VIP Vito seni kapıda karşılasın.\n\n${LV}\n\n${HV} #kış`],
 ['20261209-20', B('IST', 'SZF', 'İstanbul', 'Samsun', 'İSTANBUL → SAMSUN', 'Samsun’a uç.', 'Karadeniz’in kapısı.', YI), `Samsun'a uç, Karadeniz'in kapısına. 🌊\n\nSamsun uçuşlarını tek aramada karşılaştır.\n\n${L}\n\n${H} #samsun #karadeniz`],
 ['20261210-10', B('IST', 'KUL', 'İstanbul', 'Kuala Lumpur', 'İSTANBUL → KUALA LUMPUR', 'Kuala Lumpur’a uç.', 'Uzak Doğu’da sıcak kış.'), `Kuala Lumpur'a uç, Uzak Doğu'da sıcak bir kış. 🇲🇾\n\nMalezya uçuşlarını tek aramada karşılaştır.\n\n${L}\n\n${H} #kualalumpur #malezya`],
 ['20261210-15', vip({ kicker: 'YURT İÇİ UÇUŞ', h1a: 'İndin mi?', h1b: 'Şehre geç.', cards: [['Tüm havalimanları', 'Türkiye geneli'], ['Şoförlü', 'Kapıda karşılama'], ['Sabit fiyat', 'Baştan belli']] }), `Yurt içi uçuşla indin mi? Şehre VIP geç. ✈️🚐\n\nBileti bizden al, havalimanından otelinize şoförlü VIP Vito ekle.\n\n${LV}\n\n${HV} #yurtiçi`],
 ['20261210-20', A('IST', 'KYA', 'İstanbul', 'Konya', 'İSTANBUL → KONYA', 'Konya’ya uç.', 'Şeb-i Arus zamanı.', YI), `Konya'ya uç, Şeb-i Arus zamanı yaklaşıyor. 🕊️\n\nKonya uçuşlarını tek aramada karşılaştır.\n\n${L}\n\n${H} #konya #şebiarus`],
 ['20261211-10', A('IST', 'ZAG', 'İstanbul', 'Zagreb', 'İSTANBUL → ZAGREB', 'Zagreb’e uç.', 'Avrupa’nın Noel pazarı.'), `Zagreb'e uç, Avrupa'nın sevilen Noel pazarlarından birine. 🇭🇷\n\nHırvatistan uçuşlarını tek aramada karşılaştır.\n\n${L}\n\n${H} #zagreb #hırvatistan`],
 ['20261211-15', vip({ kicker: 'SPOR TAKIMI', h1a: 'Takım ve ekipman', h1b: 'aynı araçta.', cards: [['Geniş bagaj', 'Ekipman sığar'], ['Herkes birlikte', 'Tek araçta'], ['Şoförlü', 'Maça dinlenmiş']] }), `Takım ve ekipman aynı araçta. ⚽\n\nMaç ya da turnuva yolculuğunda havalimanından otele şoförlü VIP Vito.\n\n${LV}\n\n${HV} #sporkulübü`],
 ['20261211-20', B('IST', 'EZS', 'İstanbul', 'Elazığ', 'İSTANBUL → ELAZIĞ', 'Elazığ’a uç.', 'Harput’tan şehre bakış.', YI), `Elazığ'a uç, Harput'tan şehre bak. 🏞️\n\nElazığ uçuşlarını tek aramada karşılaştır.\n\n${L}\n\n${H} #elazığ #harput`],
 ['20261212-10', B('IST', 'TIA', 'İstanbul', 'Tiran', 'İSTANBUL → TİRAN', 'Tiran’a uç.', 'Renkli bir Balkan şehri.'), `Tiran'a uç, renkli bir Balkan şehri. 🇦🇱\n\nArnavutluk uçuşlarını tek aramada karşılaştır.\n\n${L}\n\n${H} #tiran #arnavutluk`],
 ['20261212-15', vip({ kicker: 'SÜRPRİZ KARŞILAMA', h1a: 'Sevdiğini', h1b: 'VIP karşıla.', cards: [['Önceden ayır', 'Sürprizi hazırla'], ['Şoförlü', 'Kapıda bekler'], ['Sabit fiyat', 'Baştan belli']] }), `Sevdiğini havalimanında VIP karşıla. 💐\n\nŞoförlü VIP Vito'yu önceden ayır, sürprizi tamamla.\n\n${LV}\n\n${HV} #sürpriz`],
 ['20261212-20', A('IST', 'ADA', 'İstanbul', 'Adana', 'İSTANBUL → ADANA', 'Adana’ya uç.', 'Kebabın başkenti.', YI), `Adana'ya uç, kebabın başkentine. 🔥\n\nAdana uçuşlarını tek aramada karşılaştır.\n\n${L}\n\n${H} #adana #lezzet`],
 ['20261213-10', A('IST', 'CPT', 'İstanbul', 'Cape Town', 'İSTANBUL → CAPE TOWN', 'Cape Town’a uç.', 'Aralıkta yaz var.'), `Cape Town'a uç, aralıkta yaz var. 🇿🇦\n\nGüney Afrika uçuşlarında birçok havayolunu tek aramada karşılaştır.\n\n${L}\n\n${H} #capetown #güneyafrika`],
 ['20261213-15', vip({ kicker: 'DÖNÜŞ TRANSFERİ', h1a: 'Otelden', h1b: 'havalimanına VIP.', cards: [['Uçuşa göre', 'Alınış saati'], ['Kapında araç', 'Bavullar dahil'], ['Sabit fiyat', 'Sürpriz yok']] }), `Tatil bitti, dönüş de rahat olsun. 🧳\n\nOtelden havalimanına şoförlü VIP Vito, uçuş saatine göre.\n\n${LV}\n\n${HV} #dönüş`],
 ['20261213-20', B('IST', 'ADF', 'İstanbul', 'Adıyaman', 'İSTANBUL → ADIYAMAN', 'Nemrut’a uç.', 'Zirvede gün doğumu.', YI), `Nemrut'a uç, zirvede gün doğumunu izle. 🌄\n\nAdıyaman uçuşlarını tek aramada karşılaştır.\n\n${L}\n\n${H} #nemrut #adıyaman`],
];
const out = process.argv[2] || 'cikti';
(async () => {
  await render(POSTS.map(([d, h]) => [`ub-${d}.jpg`, h]), out);
  await render(POSTS.map(([d]) => [`st-${d}.jpg`, STORY(path.resolve(out, `ub-${d}.jpg`))]), out, 1080, 1920);
  fs.writeFileSync(path.join(out, 'posts-1207.json'), JSON.stringify(POSTS.map(([d, , t]) => ({ file: `ub-${d}.jpg`, date: `${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6, 8)}T${d.slice(9, 11)}:00:00`, text: t })), null, 1));
  console.log(POSTS.length);
})();
