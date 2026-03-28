// 15 TA DAVLAT - KENGAYTIRILGAN TARIXIY MA'LUMOTLAR
const countriesData = [
    { 
        name: "Amerika Qo'shma Shtatlari", 
        capital: "Vashington D.C.", 
        flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Flag_of_the_United_States.svg/320px-Flag_of_the_United_States.svg.png",
        history: {
            1492: "Kristofer Kolumb Amerika qit'asini kashf etdi. Yevropaliklarning Yangi Dunyoga kelishi boshlandi.",
            1607: "Jamestown — birinchi doimiy ingliz mustamlakasi tashkil topdi (Virjiniya).",
            1620: "Mayflower kemasi bilan pilgrimlar kelib, Plimut mustamlakasini qurdilar.",
            1773: "Boston choy partiyasi — Britaniya mustamlakachiligiga qarshi norozilik.",
            1775: "Amerika inqilobiy urushi boshlandi. Lexington va Concordda birinchi janglar.",
            1776: "4-iyul — Mustaqillik deklaratsiyasi qabul qilindi. Tomas Jefferson muallif. 13 koloniya Britaniyadan ajraldi.",
            1783: "Parij shartnomasi bilan urush tugadi. AQSh mustaqilligi tan olindi.",
            1787: "Konstitutsiya qabul qilindi. Federal tizim o'rnatildi. Jorj Vashington birinchi prezident.",
            1803: "Luiziana sotib olindi — AQSh hududi ikki barobar kengaydi (Fransiyadan 15 million dollarga).",
            1812: "1812 yilgi urush (Buyuk Britaniya bilan). Oq uy va Kapitoliy yoqib yuborildi.",
            1861: "Fuqarolar urushi boshlandi — shimol (Union) va janub (Konfederatsiya) o'rtasida qullikka qarshi kurash.",
            1863: "Linkolnning Gettisburg nutqi. Qullarni ozod qilish deklaratsiyasi.",
            1865: "Fuqarolar urushi tugadi. Qullik bekor qilindi (13-tuzatish). Avraam Linkoln o'ldirildi.",
            1917: "Birinchi jahon urushiga qo'shildi. Urushdan keyin dunyoning yetakchi kuchiga aylandi.",
            1918: "Ispan grippi pandemiyasi — 675 ming amerikalik vafot etdi.",
            1920: "Ayollarga saylov huquqi berildi (19-tuzatish).",
            1929: "Buyuk Depressiya boshlandi. Birja qulashi (Qora payshanba).",
            1933: "Franklin Ruzvelt 'Yangi kurs' (New Deal) dasturini boshladi.",
            1941: "7-dekabr — Pearl Harborga yapon hujumi. AQSh Ikkinchi jahon urushiga qo'shildi.",
            1944: "Normandiya desanti (D-Day) — Yevropada fashizmga qarshi hal qiluvchi operatsiya.",
            1945: "Ikkinchi jahon urushida g'alaba. Atom bombasi yaratildi. BMT ta'sischilaridan.",
            1954: "Irqiy segregatsiya maktablarda noqonuniy deb topildi (Brown vs Board).",
            1963: "Martin Lyuter King 'Mening orzuim bor' nutqi. Prezident Kennedi o'ldirildi.",
            1969: "Apollon 11 — odam oyga birinchi marta qo'ndi. Nil Armstrong: 'Bir kichik qadam...'",
            1991: "Sovet Ittifoqi parchalanishi bilan dunyodagi yagona superkuchga aylandi. Cho'l bo'roni operatsiyasi.",
            2001: "11-sentabr terror hujumi (Twin Towers vayron bo'ldi). 3000 ga yaqin odam halok bo'ldi.",
            2008: "Barak Obama birinchi afro-amerikalik prezident etib saylandi. Iqtisodiy inqiroz.",
            2020: "COVID-19 pandemiyasi. Ijtimoiy noroziliklar (Black Lives Matter)."
        }
    },
    { 
        name: "Germaniya", 
        capital: "Berlin", 
        flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Flag_of_Germany.svg/320px-Flag_of_Germany.svg.png",
        history: {
            800: "Karl Buyuk (Charlemagne) imperator etib toj kiydi. Muqaddas Rim imperiyasining asosi.",
            962: "Otto I tomonidan Muqaddas Rim imperiyasi tashkil topdi.",
            1517: "Martin Lyuter — 95 tezis. Reformatsiya boshlanishi. Protestanlik harakati.",
            1618: "O'ttiz yillik urush boshlandi. Yevropadagi eng qonli diniy urushlardan.",
            1648: "Vestfaliya tinchligi. Urush tugadi. Germaniya knyazliklari mustaqillikka erishdi.",
            1806: "Muqaddas Rim imperiyasi tugatildi. Napoleon bosqini.",
            1815: "Vena kongressi. Germaniya ittifoqi tuzildi (39 knyazlik).",
            1848: "Inqiloblar to'lqini. Demokratiya va birlik uchun harakatlar.",
            1862: "Otto fon Bismark Prussiya kansleri etib tayinlandi.",
            1866: "Avstriya-Prussiya urushi. Shimoliy Germaniya ittifoqi tuzildi.",
            1870: "Franko-Prussiya urushi. Fransiya mag'lubiyati.",
            1871: "18-yanvar — Versal saroyida Germaniya imperiyasi e'lon qilindi. Bismark kansler.",
            1914: "Birinchi jahon urushi boshlandi. Germaniya Markaziy kuchlar safida.",
            1918: "11-noyabr — urushda mag'lubiyat. Kayzer Vilgelm II taxtdan voz kechdi. Veymar Respublikasi e'lon qilindi.",
            1919: "Versal shartnomasi — og'ir shartlar. Germaniya hududining 13% yo'qotdi.",
            1923: "Giperinflyatsiya. Bir dollar 4,2 trillion markaga teng bo'ldi.",
            1933: "30-yanvar — Adolf Gitler kansler etib tayinlandi. Reyxstag yong'ini.",
            1935: "Nyurnberg qonunlari — yahudiylarga qarshi irqiy qonunlar.",
            1939: "1-sentabr — Polshaga bostirib kirish. Ikkinchi jahon urushi boshlandi.",
            1941: "Barbarossa operatsiyasi — Sovet Ittifoqiga hujum.",
            1945: "8-may — urushda mag'lubiyat. Mamlakat 4 zona: AQSh, SSSR, Buyuk Britaniya, Fransiya.",
            1949: "23-may — Germaniya Federativ Respublikasi (GFR), 7-oktabr — Germaniya Demokratik Respublikasi (GDR) tashkil topdi.",
            1961: "13-avgust — Berlin devori qurildi. Sovuq urush ramziga aylandi.",
            1970: "Villi Brandtning Varshavaga tiz cho'kishi — yarashuv siyosati.",
            1989: "9-noyabr — Berlin devori quladi. Sharqiy va G'arbiy Germaniya birlashish sari.",
            1990: "3-oktabr — Germaniya rasman birlashdi. Helmut Kohl kansler.",
            2005: "Angela Merkel birinchi ayol kansler bo'ldi (2021 gacha 16 yil hukmronlik).",
            2014: "Futbol bo'yicha jahon chempioni bo'ldi (Braziliyada).",
            2015: "Migrantlar inqirozi — 1 milliondan ortiq qochqin qabul qilindi.",
            2020: "Pandemiya davri. Merkelning pandemiyani boshqarishi yuqori baholandi.",
            2022: "Olaf Scholz kansler bo'ldi. Energiya inqirozi (Rossiya gaziga qaramlik)."
        }
    },
    { 
        name: "Italiya", 
        capital: "Rim", 
        flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Flag_of_Italy.svg/320px-Flag_of_Italy.svg.png",
        history: {
            476: "G'arbiy Rim imperiyasining qulashi. O'rta asrlar boshlanishi.",
            1300: "Renessans davri boshlanishi. Dante, Petrarka, Bokkachcho.",
            1500: "Leonardo da Vinchi, Mikelanjelo, Raffaelo — Uyg'onish davri yuksakligi.",
            1861: "17-mart — Italiya qirolligi tashkil topdi. Viktor Emanuel II birinchi qirol.",
            1870: "Rim Italiya poytaxti deb e'lon qilindi. Papa davlati tugatildi.",
            1915: "Birinchi jahon urushiga Antanta safida qo'shildi.",
            1919: "Urushdan keyin iqtisodiy inqiroz. Fashistik harakat kuchaydi.",
            1922: "Benito Mussolini va 'Qora ko'ylaklilar' Rimga yurish qildi. Fashistlar hokimiyatga keldi.",
            1929: "Lateran kelishuvi — Vatikan mustaqil davlat sifatida tan olindi.",
            1935: "Efiopiyaga bostirib kirish. Millatlar Ligasi sanksiyalari.",
            1940: "Ikkinchi jahon urushiga Germaniya tomonida qo'shildi.",
            1943: "Mussolini rejimi quladi. Italiya ittifoqchilar tomoniga o'tdi.",
            1946: "2-iyun — Respublika e'lon qilindi. Qirollik tugatildi. Ayollar birinchi marta ovoz berdi.",
            1948: "Yangi konstitutsiya qabul qilindi. Xristian demokratlar partiyasi hokimiyatda.",
            1957: "Yevropa Iqtisodiy Hamjamiyatiga (Yevropa Ittifoqi asoschisi) qo'shildi.",
            1960: "Rim Olimpiadasi. Iqtisodiy mo'jiza (Il miracolo economico).",
            1978: "Aldo Moro (sobiq bosh vazir) Qizil brigadalar tomonidan o'ldirildi.",
            1980: "Iqtisodiy o'sish davri. 'Made in Italy' butun dunyoga mashhur.",
            1992: "Maksitrafik va korrupsiyaga qarshi 'Tangente pol' operatsiyasi — eski siyosiy tizim quladi.",
            1994: "Silvio Berlusconi siyosatga kirdi. Media magnati bosh vazir.",
            2006: "Futbol bo'yicha jahon chempioni (4-marta, Zidanning bosh urishi).",
            2011: "Mario Monti texnokrat hukumati. Iqtisodiy inqiroz.",
            2020: "Pandemiya Italiyani qattiq urdi. Birinchi karantinlar joriy etildi. 150 mingdan ortiq vafot.",
            2022: "Jorjia Meloni — Italiya tarixidagi birinchi ayol bosh vazir."
        }
    },
    { 
        name: "Kanada", 
        capital: "Ottava", 
        flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Flag_of_Canada_%28Pantone%29.svg/320px-Flag_of_Canada_%28Pantone%29.svg.png",
        history: {
            1000: "Vikinglar (Leyf Erikson) Nyufaundlendga yetib keldi — Yevropaliklarning Amerikadagi birinchi qadamlari.",
            1497: "Jon Kabot (Italiya) Nyufaundlendga yetib keldi. Britaniya Kanada ustidan da'voni boshladi.",
            1534: "Jak Kartye (Fransiya) Sent-Lavrent daryosiga yetib keldi. Yangi Fransiya mustamlakasi.",
            1608: "Samuel de Shamplain Kvebek shahriga asos soldi.",
            1759: "Avraam tekisliklari jangi. Britaniya Kvebekni egalladi.",
            1763: "Parij shartnomasi — Yangi Fransiya Britaniya tarkibiga o'tdi.",
            1812: "1812 yilgi urush (AQSh bilan). Oq uy yoqib yuborildi. Kanada milliy ongi shakllandi.",
            1837: "Pastki va Yuqori Kanadada qo'zg'olonlar. Britaniya mustamlakachiligiga qarshi.",
            1867: "1-iyul — Kanada konfederatsiyasi tuzildi (Ontario, Kvebek, Nova Skotiya, Nyu-Brunsvik). Dominion maqomi.",
            1885: "Kanada Tinch okeani temir yo'li qurib bitkazildi. Mamlakat sharqdan g'arbgacha bog'landi.",
            1917: "Vimi Ridge jangi — Birinchi jahon urushida Kanada mustaqil harbiy kuch sifatida tanildi.",
            1931: "Vestminster statuti bilan to'liq mustaqillik. Britaniya Hamdo'stligi a'zosi.",
            1945: "BMT ta'sischilaridan. Ikkinchi jahon urushida muhim rol o'ynadi.",
            1960: "Barcha mahalliy xalqlarga ovoz berish huquqi berildi.",
            1965: "Yangi bayroq (zarang bargi) qabul qilindi. Britaniya bayrog'idan voz kechildi.",
            1970: "Oktyabr inqirozi — FLQ terrorchilari Britaniya diplomatini o'ldirdi. Harbiy holat joriy etildi.",
            1980: "Kvebek mustaqilligi referendumi — 60% qarshi ovoz berdi.",
            1982: "Kanada konstitutsiyasi qabul qilindi. Britaniya parlamentidan to'liq mustaqillik.",
            1995: "Kvebek mustaqilligi bo'yicha ikkinchi referendum — 50.6% qarshi (juda oz farq).",
            1999: "Nunavut hududi tashkil topdi — inuitlar o'zini o'zi boshqarish huquqini oldi.",
            2015: "Justin Trudeau bosh vazir bo'ldi (liberallar).",
            2020: "Pandemiya davri. Immigratsiya siyosati kengaytirildi. 1 milliondan ortiq immigrant qabul qilindi.",
            2023: "O'rmon yong'inlari rekord darajada — 15 million gektar yonib ketdi."
        }
    },
    { 
        name: "Avstraliya", 
        capital: "Kanberra", 
        flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Flag_of_Australia_%28converted%29.svg/320px-Flag_of_Australia_%28converted%29.svg.png",
        history: {
            40000: "Aborigenlar Avstraliyada yashay boshlagan. Dunyodagi eng qadimgi tirik madaniyat.",
            1606: "Villem Yanszon (Gollandiya) — Avstraliyaga yetib kelgan birinchi yevropalik.",
            1770: "Jeyms Kuk (Britaniya) sharqiy qirg'oqqa yetib keldi. Yangi Janubiy Uels deb nomladi.",
            1788: "26-yanvar — Birinchi flot (11 kema) Sidneyga yetib keldi. Mustamlaka tashkil topdi. Mahbuslar koloniyasi.",
            1851: "Oltin toshqini — oltin topilishi bilan immigrantlar oqimi. Viktoriya koloniyasi tashkil topdi.",
            1854: "Eureka qal'asi qo'zg'oloni — ishchilar va konchilar mustamlaka hokimiyatiga qarshi.",
            1901: "1-yanvar — Avstraliya ittifoqi tashkil topdi (6 mustamlakani birlashtirdi). Dominion maqomi.",
            1915: "25-aprel — ANZAC (Avstraliya va Yangi Zelandiya armiya korpusi) Galipolida (Turkiya) jang qildi. Milliy ong shakllandi.",
            1931: "Vestminster statuti — to'liq mustaqillik yo'lida.",
            1942: "Yaponiya Darvinni bombardimon qildi. Ikkinchi jahon urushi Avstraliyaga yetib keldi.",
            1945: "BMT ta'sischilaridan.",
            1956: "Melburn Olimpiadasi — birinchi marta Avstraliyada o'tkazildi.",
            1967: "Referendum — aborigenlar fuqaro sifatida tan olindi. Ularni hisoblash boshlandi.",
            1975: "Konstitutsiyaviy inqiroz — general-gubernator bosh vazir Gough Whitlamni ishdan bo'shatdi.",
            1992: "Mabo qarori — aborigenlarning yer huquqlari tan olindi.",
            2000: "Sidney Olimpiadasi — katta muvaffaqiyat. Dunyoga Avstraliyani tanitdi.",
            2008: "Bosh vazir Kevin Rudd aborigenlardan rasmiy kechirim so'radi (Stolen Generations).",
            2020: "Dahshatli o'rmon yong'inlari (Bushfires) — 18 million gektar yonib ketdi, 3 milliard hayvon halok bo'ldi. COVID-19 pandemiyasi."
        }
    },
    { 
        name: "Braziliya", 
        capital: "Brazilia", 
        flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Flag_of_Brazil.svg/320px-Flag_of_Brazil.svg.png",
        history: {
            1500: "22-aprel — Portugalyalik Pedro Alvares Kabral Braziliyani kashf etdi. Porto Seguro qirg'og'iga yetib keldi.",
            1532: "Birinchi Portugal mustamlakasi — San Visente tashkil topdi.",
            1549: "Salvador birinchi poytaxt etib tayinlandi. Iezuitlar missionerlik faoliyatini boshladi.",
            1690: "Oltin toshqini — Minas Jeraisda oltin topildi. Iqtisodiy bum.",
            1808: "Portugaliya qiroli Joao VI Napoleon bosqinidan qochib, Braziliyaga keldi. Rio-de-Janeyro imperiya poytaxti bo'ldi.",
            1822: "7-sentabr — Dom Pedro I 'Mustaqillik yoki o'lim!' deya mustaqillik e'lon qildi. Braziliya imperiyasi tashkil topdi.",
            1831: "Dom Pedro I taxtdan voz kechdi. O'g'li Dom Pedro II 5 yoshida imperator bo'ldi.",
            1850: "Qul savdosi taqiqlandi. Kofe iqtisodiyotning asosiga aylandi.",
            1888: "13-may — Oltin qonun (Lei Áurea) bilan qullik bekor qilindi. 700 ming qul ozod bo'ldi.",
            1889: "15-noyabr — Respublika tashkil topdi. Imperiya tugatiladi. Deodoro da Fonseka birinchi prezident.",
            1930: "Getulio Vargas diktaturasi boshlandi. 15 yil davomida avtoritar rejim hukmronlik qildi.",
            1942: "Ikkinchi jahon urushiga ittifoqchilar tomonida qo'shildi (Braziliya ekspeditsiya kuchlari Italiyada jang qildi).",
            1956: "Prezident Juscelino Kubitschek '50 yillik rivojlanishni 5 yilda amalga oshiramiz' deya Braziliani qurishni boshladi.",
            1960: "21-aprel — yangi poytaxt Brazilia ochildi. Modernistik me'morchilik durdonasi.",
            1964: "Harbiy to'ntarish. Harbiy diktatura hokimiyatni egalladi (21 yil davom etdi).",
            1970: "Braziliya futbol bo'yicha jahon chempioni (3-marta, Pelé bilan).",
            1985: "Demokratiyaga qaytish. Tancredo Neves prezident etib saylandi, ammo vafot etdi.",
            1994: "Real plan — iqtisodiy islohot. Hyperinflyatsiya tugatildi (2000% dan 2% gacha).",
            2002: "Luiz Inácio Lula da Silva (Lula) — ishchilar partiyasidan birinchi prezident.",
            2014: "Futbol bo'yicha jahon chempionatini o'tkazdi. Nemisiyadan 1:7 hisobida mag'lubiyat — milliy travma.",
            2016: "Rio Olimpiadasi o'tkazildi. Dilma Russef impichmenti.",
            2020: "Pandemiya — 700 mingdan ortiq odam vafot etdi. Amazon yong'inlari xalqaro norozilikka sabab bo'ldi.",
            2023: "Lula yana prezident bo'ldi (3-marta). Amazonni himoya qilish siyosati."
        }
    },
    { 
        name: "Meksika", 
        capital: "Mexiko", 
        flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/Flag_of_Mexico.svg/320px-Flag_of_Mexico.svg.png",
        history: {
            1325: "Atsteklar Tenochtitlan (hozirgi Mexiko) shahriga asos soldi.",
            1519: "Hernan Kortes (Ispaniya) Verakrusga yetib keldi. Atstek imperiyasiga qarshi bosqin boshlandi.",
            1521: "13-avgust — Tenochtitlan quladi. Ispaniya mustamlakasi (Yangi Ispaniya) tashkil topdi.",
            1810: "16-sentabr — Miguel Idalgo 'Grito de Dolores' bilan mustaqillik urushini boshladi.",
            1821: "Mustaqillik e'lon qilindi. Meksika imperiyasi tashkil topdi (Agustin de Iturbide).",
            1824: "Respublika e'lon qilindi. Birinchi konstitutsiya.",
            1836: "Texas mustaqillik e'lon qildi. Santa Anna Texasda mag'lubiyatga uchradi.",
            1846: "AQSh-Meksika urushi boshlandi. 2 yil davom etdi.",
            1848: "Guadalupe Hidalgo shartnomasi — AQSh 2.3 million km² hududni (Kaliforniya, Texas, Nevada, Yuta, Arizona, Nyu-Meksiko) egalladi. Meksika hududining yarmini yo'qotdi.",
            1861: "Fransiya bosqini. Benito Xuares prezident.",
            1864: "Avstriyalik Maksimilian I Meksika imperatori etib tayinlandi.",
            1867: "Maksimilian qatl etildi. Respublika tiklandi.",
            1910: "Meksika inqilobi boshlandi (20 yil davom etgan fuqarolar urushi). Francisco Madero, Emiliano Zapata, Pancho Villa.",
            1917: "Yangi konstitutsiya — islohotlar, agrar isloh, mehnat huquqlari.",
            1929: "Milliy inqilob partiyasi (keyinchalik PRI) tashkil topdi.",
            1938: "Prezident Lazaro Kardenas neft sanoatini milliylashtirdi (Pemex).",
            1968: "Tlatelolko qirg'ini — Mexiko Olimpiadasidan 10 kun oldin talabalarga qarshi qatag'on.",
            1985: "8.1 magnitudali zilzila — Mexiko shahri vayron bo'ldi, 10 mingdan ortiq qurbon.",
            1994: "NAFTA kuchga kirdi (AQSh-Kanada-Meksika erkin savdo). Zapatista qo'zg'oloni (Chiapas).",
            2000: "71 yillik PRI partiyasi hukmronligi tugadi. Vicente Fox (PAN) prezident.",
            2006: "Narkokartellar urushi boshlangan — 120 mingdan ortiq odam halok bo'ldi.",
            2018: "Andres Manuel Lopez Obrador (AMLO) — populist prezident. 'Meksika uchun birinchi o'rinda' siyosati.",
            2020: "Pandemiya, iqtisodiy pasayish. Narkokartellar faolligi davom etmoqda."
        }
    },
    { 
        name: "Argentina", 
        capital: "Buenos Ayres", 
        flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Flag_of_Argentina.svg/320px-Flag_of_Argentina.svg.png",
        history: {
            1536: "Buenos Ayresga asos solingan (Ispaniya mustamlakachilari).",
            1776: "Rio-de-la-Plata vitse-qirolligi tashkil topdi.",
            1810: "25-may — May inqilobi. Birinchi mahalliy hukumat tuzildi.",
            1816: "9-iyul — Ispaniyadan mustaqillik e'lon qilindi. La-Plata Birlashgan viloyatlari.",
            1829: "Xuan Manuel de Rosas diktaturasi boshlandi (23 yil).",
            1853: "Konstitutsiya qabul qilindi. Argentina konfederatsiyasi.",
            1880: "Buenos Ayres federallashtirildi. Mamlakatning siyosiy markaziga aylandi.",
            1900: "Iqtisodiy o'sish — dunyoning eng boy davlatlaridan biri. Yevropadan katta immigratsiya to'lqini.",
            1912: "Umumiy saylov huquqi joriy etildi (erkaklar uchun).",
            1930: "Harbiy to'ntarish. Demokratiya to'xtatildi.",
            1945: "Argentina BMT ta'sischilaridan.",
            1946: "Xuan Peron prezident bo'ldi. Peronizm davri. Ijtimoiy adolat va ishchilar huquqlari.",
            1952: "Eva Peron (Evita) vafot etdi. Xalq sevgisi.",
            1955: "Harbiy to'ntarish. Peron surgunga ketdi.",
            1973: "Peron qaytib keldi va yana prezident bo'ldi.",
            1976: "Harbiy xunta hokimiyatni egalladi. 'Iflos urush' — 30 ming kishi 'yo'qolgan' (desaparecidos).",
            1982: "Folklend orollari urushi (Buyuk Britaniya bilan) — mag'lubiyat. Harbiy xunta quladi.",
            1983: "Raul Alfonsin — demokratik prezident. Diktatura rahbarlari sud qilindi.",
            1989: "Karlos Menem prezident. Iqtisodiy islohotlar, neoliberal siyosat.",
            2001: "Og'ir iqtisodiy inqiroz. Bir necha prezident o'zgardi. Odamlar olomon tomonidan noroziliklar.",
            2007: "Kristina Fernandes de Kirshner — birinchi ayol prezident.",
            2020: "Pandemiya, iqtisodiy muammolar davom etmoqda. Inflyatsiya 100% dan oshdi.",
            2023: "Xaver Milei — libertar prezident. Iqtisodiy shok terapiyasi."
        }
    },
    { 
        name: "Janubiy Afrika Respublikasi", 
        capital: "Pretoriya", 
        flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Flag_of_South_Africa.svg/320px-Flag_of_South_Africa.svg.png",
        history: {
            1488: "Bartolomeu Dias (Portugaliya) Umid burniga yetib keldi.",
            1652: "Yan van Ribek (Gollandiya) Keyptaunda birinchi doimiy yevropalik aholi punktiga asos soldi.",
            1806: "Britaniya Keyp koloniyasini egalladi.",
            1835: "Boerlarning Buyuk Yurishi (Groot Trek) — Britaniya mustamlakachiligidan qochib shimolga ko'chish.",
            1867: "Olmos topilishi. Kimberley shahri olmos bum markaziga aylandi.",
            1886: "Yoxannesburgda oltin topilishi. Iqtisodiy inqilob.",
            1899: "Anglo-Boer urushi boshlandi (3 yil davom etdi). Britaniya g'alabasi.",
            1910: "Janubiy Afrika Ittifoqi tuzildi (Britaniya mustamlakasi).",
            1912: "Afrika milliy kongressi (ANC) tashkil topdi — qora tanlilarning huquqlarini himoya qilish.",
            1948: "Aparteid rejimi boshlandi (irqiy kamsitish). Afrikaner millatchilari hokimiyatga keldi.",
            1960: "Sharpeville qirg'ini — politsiya namoyishchilarga o't ochdi (69 o'lik).",
            1961: "Respublika e'lon qilindi. Hamdo'stlikdan chiqdi.",
            1964: "Nelson Mandela umrbod qamoq jazosiga hukm qilindi (Robbend orolida 18 yil).",
            1976: "Soveto qo'zg'oloni — talabalar politsiyaga qarshi. Yuzlab o'liklar.",
            1985: "Aparteidga qarshi xalqaro sanksiyalar kuchaydi. Davlat to'lovga layoqatsizlik yoqasida.",
            1990: "Nelson Mandela 27 yillik qamoqdan ozod qilindi. F. V. de Klerk aparteidni bekor qildi.",
            1993: "De Klerk va Mandela birgalikda Nobel tinchlik mukofotini oldi.",
            1994: "27-aprel — birinchi demokratik saylovlar. Nelson Mandela prezident bo'ldi. Aparteid tugadi.",
            1995: "Regbi bo'yicha jahon chempionati (Springboks) — mamlakatni birlashtirgan moment.",
            2010: "Futbol bo'yicha jahon chempionatini o'tkazdi (Afrikada birinchi marta).",
            2018: "Siril Ramafosa prezident bo'ldi. Korrupsiyaga qarshi kurash.",
            2020: "Iqtisodiy muammolar, elektr energiyasi inqirozi (yukni tashlash — load shedding)."
        }
    },
    { 
        name: "Yangi Zelandiya", 
        capital: "Vellington", 
        flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Flag_of_New_Zealand.svg/320px-Flag_of_New_Zealand.svg.png",
        history: {
            1200: "Polineziyaliklar (Maori) Yangi Zelandiyaga yetib keldi. Aotearoa ('Uzoq oq bulutlar mamlakati') deb nomlandi.",
            1642: "Abel Tasman (Gollandiya) — birinchi yevropalik, Maori bilan to'qnashuv.",
            1769: "Jeyms Kuk (Britaniya) — Yangi Zelandiyani xaritaga tushirdi. Britaniya da'vosi.",
            1840: "6-fevral — Vaitangi shartnomasi. Maori va Britaniya o'rtasida. Ikki tilli hujjat — kelishmovchiliklar manbai.",
            1860: "Yangi Zelandiya urushlari (Maori va Britaniya o'rtasida 10 yil davom etdi).",
            1867: "Maori erkaklariga saylov huquqi berildi.",
            1893: "Yangi Zelandiya ayollarga saylov huquqini bergan dunyodagi birinchi davlat.",
            1907: "Dominion maqomini oldi (deyarli mustaqil).",
            1915: "25-aprel — ANZAC kuni. Galipoli jangi (Turkiya) — milliy ong shakllandi.",
            1947: "Vestminster statuti — to'liq mustaqillik.",
            1953: "Edmund Xillarri (Yangi Zelandiya) Everest cho'qqisiga birinchi ko'tarilgan odam (Tenzing Norgay bilan).",
            1975: "Waitangi sudi — shartnoma buzilishlarini tekshiruvchi organ.",
            1980: "Yadrosiz hudud deb e'lon qilindi. AQSh harbiy kemalariga kirish taqiqlandi.",
            1987: "Maori tili rasmiy til deb e'lon qilindi.",
            1990: "Birinchi ayol bosh vazir — Jenny Shipley.",
            1998: "Yangi Zelandiyada birinchi o'zini o'zi boshqaradigan Maori televideniyesi.",
            2011: "Krayschyerchda zilzila — 185 kishi halok bo'ldi.",
            2019: "15-mart — Krayschyerchdagi masjidlarga terakt (51 kishi halok bo'ldi). Jacinda Ardern tez va samarali javob berdi.",
            2020: "Pandemiya — Jacinda Ardern rahbarligida muvaffaqiyatli boshqarish. Dunyoda eng past ko'rsatkichlar.",
            2023: "Kris Xipkins bosh vazir bo'ldi. Iqtisodiy muammolar."
        }
    },
    { 
        name: "Kuba", 
        capital: "Gavana", 
        flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Flag_of_Cuba.svg/320px-Flag_of_Cuba.svg.png",
        history: {
            1492: "Kristofer Kolumb Kubani kashf etdi. Ispaniya mustamlakasi.",
            1514: "Gavanaga asos solingan.",
            1868: "Mustaqillik uchun birinchi urush (10 yil davom etdi) — mag'lubiyat.",
            1895: "Xose Marti boshchiligida mustaqillik urushi qayta boshlandi.",
            1898: "AQSh-Ispaniya urushi. AQSh Kubaga aralashdi. Ispaniya mag'lubiyati.",
            1901: "Platt tuzatishi — AQSh Kubaga aralashuv huquqini oldi.",
            1902: "Rasmiy mustaqillik (AQSh ta'siri ostida).",
            1933: "Fulxensio Batista birinchi marta hokimiyatga keldi (harbiy to'ntarish).",
            1940: "Yangi konstitutsiya (progressiv).",
            1952: "Batista yana to'ntarish bilan hokimiyatni egalladi (diktatura).",
            1953: "26-iyul — Fidel Kastro Moncada kazarmasiga hujum (muvaffaqiyatsiz). Qamoq, keyin surgun.",
            1956: "Granma yaxtasi bilan Fidel, Che Gevara, Raul Kastro va 80 kishi Kubaga qaytib keldi. Sierra Maestra tog'larida partizan urushi.",
            1959: "1-yanvar — Batista qochib ketdi. Fidel Kastro hokimiyatni egalladi. Inqilob g'alabasi.",
            1960: "AQSh bilan munosabatlar uzildi. Sovet Ittifoqi bilan yaqinlashish.",
            1961: "17-20-aprel — AQShning 'Cho'chqalar ko'rfazi' operatsiyasi muvaffaqiyatsiz tugadi. Kastro 'sotsialistik inqilob' deb e'lon qildi.",
            1962: "Oktyabr — Kuba raketasi inqirozi. Dunyo yadro urushi yoqasida keldi. AQSh embargo (blokada) boshladi.",
            1965: "Kuba Kommunistik partiyasi tashkil topdi.",
            1975: "Angoladagi fuqarolar urushiga aralashuv (Sovet ko'magida).",
            1991: "Sovet Ittifoqi qulashi — iqtisodiy inqiroz ('Maxsus davr'). Oziq-ovqat va yoqilg'i tanqisligi.",
            1996: "AQSh Helms-Burton qonuni — embargoni kuchaytirdi.",
            2006: "Fidel Kastro kasallik tufayli hokimiyatni ukasi Raul Kastroga topshirdi.",
            2008: "Raul Kastro rasman prezident bo'ldi. Kichik iqtisodiy islohotlar (xususiy biznesga ruxsat).",
            2014: "Barak Obama va Raul Kastro munosabatlarni normallashtirishni e'lon qildi. AQSh elchixonasi qayta ochildi.",
            2021: "11-iyul — tarixdagi eng yirik norozilik namoyishlari (iqtisodiy inqiroz). Migratsiya to'lqini.",
            2021: "Migel Dias-Kanel (RKP birinchi kotibi, Fidel oilasidan emas).",
            2023: "Iqtisodiy qiyinchiliklar davom etmoqda. AQSh sanksiyalari kuchaydi."
        }
    },
    { 
        name: "Finlyandiya", 
        capital: "Xelsinki", 
        flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Flag_of_Finland.svg/320px-Flag_of_Finland.svg.png",
        history: {
            1150: "Shvetsiya Finlyandiyani bosib olishni boshladi. Taxminan 600 yil Shvetsiya tarkibida.",
            1550: "Xelsinkiga asos solingan (Shvetsiya qiroli Gustav Vasa).",
            1809: "Shvetsiyadan Rossiya imperiyasi tarkibiga o'tdi. Muxtoriyat (Buyuk Finlyandiya knyazligi).",
            1917: "6-dekabr — Rossiya inqilobidan keyin mustaqillik e'lon qilindi.",
            1918: "Fuqarolar urushi (Qizil gvardiya va Oq gvardiya). Oq gvardiya g'alabasi.",
            1939: "30-noyabr — Sovet-Fin urushi (Qishki urush). Finlyandiya hududining 11% (Kareliya) yo'qotdi.",
            1941: "Dovom urushi — Finlyandiya Germaniya tomonida Sovet Ittifoqiga qarshi.",
            1944: "Sovet Ittifoqi bilan tinchlik shartnomasi. Finlyandiya hududining bir qismini yo'qotdi.",
            1945: "Urushdan keyin neytral siyosat. Sovet Ittifoqi bilan yaxshi munosabatlar (finlyandiyalashtirish).",
            1952: "Xelsinki Olimpiadasi (Sovet Ittifoqi ishtirok etgan birinchi Olimpiada).",
            1995: "Yevropa Ittifoqiga qo'shildi. Yevro valyutasini qabul qildi.",
            2000: "Tarja Halonen — birinchi ayol prezident.",
            2010: "Nokia (mobil telefonlar) dunyodagi eng katta kompaniyalardan edi, keyinchalik inqiroz.",
            2018: "Dunyodagi eng baxtli mamlakat deb topildi (BMT hisoboti).",
            2022: "Rossiya-Ukraina urushidan keyin NATOga a'zo bo'lish to'g'risida ariza berdi.",
            2023: "4-aprel — Finlyandiya NATO a'zosi bo'ldi (31-a'zo). Rossiya bilan 1300 km chegarani yopdi."
        }
    },
    { 
        name: "Islandiya", 
        capital: "Reykyavik", 
        flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Flag_of_Iceland.svg/320px-Flag_of_Iceland.svg.png",
        history: {
            874: "Norvegiyalik viking Ingolfur Arnarson Reykyavikga asos soldi. Islandiyada birinchi doimiy aholi punkti.",
            930: "Althing — dunyodagi eng qadimgi parlament tashkil topdi. Islandiya mustaqil hamdo'stlik.",
            1000: "Xristianlikni qabul qilish to'g'risida qaror qabul qilindi.",
            1262: "Norvegiya qirolligi tarkibiga qo'shildi.",
            1380: "Daniya (Kalmar ittifoqi) tarkibiga o'tdi.",
            1550: "Reformatsiya — lyuteranlik qabul qilindi.",
            1783: "Laki vulqoni otilishi — 20-25% aholi vafot etdi. Daniya savdo monopoliyasi.",
            1874: "Daniyadan muxtoriyat. 1000-yillik yubiley.",
            1918: "Daniya bilan shaxsiy uniya (deyarli mustaqil, tashqi siyosat Daniyada).",
            1940: "Ikkinchi jahon urushi — Daniya nemislar tomonidan bosib olinganda, Britaniya Islandiyani egalladi.",
            1944: "17-iyun — Daniyadan to'liq mustaqillik e'lon qilindi. Respublika.",
            1949: "NATO a'zosi bo'ldi (harbiy ittifoq, ammo armiyasi yo'q).",
            1970: "Baliqchilik urushi (Buyuk Britaniya bilan baliq ovlash huquqi uchun). 200 milya iqtisodiy zona kengaytirildi.",
            1980: "Vigdís Finnbogadóttir — dunyodagi birinchi demokratik yo'l bilan saylangan ayol prezident.",
            1986: "Reykyavik sammiti — Reagan va Gorbachev uchrashuvi. Yadro qurollarini qisqartirish bo'yicha muhim qadam.",
            2008: "Kuchli iqtisodiy inqiroz (banklar qulashi — 3 yirik bank milliylashtirildi).",
            2010: "Eyyafyadlaiokudl vulqoni otilishi — Yevropa havo qatnovi to'xtadi (10 million yo'lovchi qoldi).",
            2012: "Konstitutsiyani xalq referendumi orqali qayta yozishga urinish.",
            2020: "Turizm va geotermal energiya iqtisodiyot asosi. Pandemiya turizmga katta zarba berdi."
        }
    },
    { 
        name: "Koreya Respublikasi", 
        capital: "Seul", 
        flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Flag_of_South_Korea.svg/320px-Flag_of_South_Korea.svg.png",
        history: {
            1392: "Choson qirolligi tashkil topdi (Koreyadagi eng uzoq davom etgan sulola, 1910 gacha).",
            1443: "Sejong Buyuk — hangul (koreys alifbosi) yaratildi.",
            1910: "22-avgust — Yaponiya tomonidan bosib olinishi (35 yil). Mustamlakachilik davri.",
            1919: "1-mart — Mustaqillik harakati (Sam'il Undong). Yaponiya qatag'oni.",
            1945: "15-avgust — Ikkinchi jahon urushidan keyin ozodlik. 38-parallel bo'ylab AQSh va SSSR tomonidan bo'linish.",
            1948: "15-avgust — Janubiy Koreya mustaqil davlat sifatida tashkil topdi. Kim Gu va Singman Ri.",
            1950: "25-iyun — Koreya urushi boshlandi (Shimoliy Koreya hujumi). 3 yil davom etdi.",
            1953: "27-iyul — Urush tugadi. 38-parallel bo'ylab demilitarizatsiya zonasi (DMZ). 4 million kishi halok bo'ldi.",
            1961: "Park Chung-hee harbiy to'ntarishi. Iqtisodiy rivojlanish boshlanishi (Chaebol — Samsung, Hyundai, LG).",
            1979: "Park Chung-hee o'ldirildi. Demokratik harakatlar kuchaydi.",
            1980: "Gvanju qirg'ini — demokratiya uchun namoyishchilarga qarshi qatag'on (yuzlab o'lik).",
            1988: "Seul Olimpiadasi — xalqaro maydonga chiqish. Demokratik o'tish.",
            1996: "OECD a'zosi bo'ldi (rivojlangan davlat maqomi).",
            1998: "Kim Dae-jung prezident — birinchi marta hokimiyat tinch yo'l bilan o'tdi. 'Quyosh nuri siyosati' (Shimol bilan yaqinlashish).",
            2000: "Kim Dae-jung Nobel tinchlik mukofoti (Shimoliy Koreya bilan birinchi sammit).",
            2002: "Yaponiya bilan birgalikda futbol bo'yicha jahon chempionatini o'tkazdi.",
            2012: "Samsung dunyodagi eng katta texnologiya kompaniyasiga aylandi.",
            2018: "Pxyonchxang Qishki Olimpiadasi. Koreya xalqaro hamjihatligi.",
            2020: "K-pop (BTS, Blackpink) va koreys dramalari (Squid Game, Parasite) butun dunyoni zabt etdi. BTS Oskarga nomzod.",
            2020: "Parasite filmi Oskar mukofotini oldi (ingliz tilidan tashqari birinchi film).",
            2022: "Yoon Suk-yol prezident bo'ldi. Shimoliy Koreya bilan munosabatlar keskinlashdi."
        }
    },
    { 
        name: "Isroil", 
        capital: "Quddus (de-fakto)", 
        flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Flag_of_Israel.svg/320px-Flag_of_Israel.svg.png",
        history: {
            1897: "Teodor Gertsl boshchiligida birinchi Sionist kongressi (Bazel). Yahudiylar davlatini qurish maqsadi.",
            1917: "Balfur deklaratsiyasi — Britaniya Falastinda yahudiylar vatanini qo'llab-quvvatladi.",
            1947: "29-noyabr — BMT 181-sonli rezolyutsiyasi: Falastinni yahudiy va arab davlatlariga bo'lish.",
            1948: "14-may — David Ben-Gurion mustaqillik e'lon qildi. 15-may — birinchi arab-isroil urushi (5 arab davlati hujum qildi).",
            1949: "Urush tugadi. Isroil hududi kengaydi. G'arbiy Sohil Iordaniya, G'azo Misr qo'lida. Quddus bo'lingan.",
            1956: "Suvaysh urushi — Misr bilan. Isroil, Buyuk Britaniya, Fransiya.",
            1967: "5-10-iyun — Olti kunlik urush. Isroil G'arbiy Sohil, G'azo, Golan tepaliklari, Sharqiy Quddus va Sinayni egalladi.",
            1973: "6-oktabr — Yom Kippur urushi (Misr va Suriya hujumi). Isroil og'ir yo'qotishlar bilan g'alaba qildi.",
            1978: "Kemp Devid kelishuvlari (Menaxem Begin va Anvar Sadat) — Misr bilan tinchlik shartnomasi. Sinay qaytarildi.",
            1982: "Livan urushi — Falastin ozodlik tashkiloti (FOT)ni Livandan quvib chiqarish.",
            1987: "Birinchi intifada — Falastin xalq qo'zg'oloni boshlangan.",
            1993: "Oslo kelishuvlari (Yitshak Rabin va Yosir Arafot) — Falastin muxtoriyati tashkil topdi. Rabin, Arafot, Peres Nobel mukofoti.",
            1995: "Yitshak Rabin isroillik ekstremist tomonidan o'ldirildi. Oslo jarayoni to'xtadi.",
            2000: "Kemp Devid sammiti muvaffaqiyatsiz. Ikkinchi intifada (Al-Aqsa) boshlandi.",
            2005: "G'azo sektoridan bir tomonlama chiqish (Ariel Sharon).",
            2006: "Ikkinchi Livan urushi (Hizbulloh bilan).",
            2020: "Ibrahim kelishuvlari — BAA, Bahrayn, Marokash, Sudan bilan normalizatsiya (Avraam kelishuvlari).",
            2023: "7-oktabr — G'azodan Hamas hujumi (Simchat Tora). 1200 dan ortiq isroillik halok bo'ldi. G'azo urushi boshlandi."
        }
    }
];

let currentModalCountry = null;

// Kartalarni yaratish
function renderCards(filterText = "") {
    const container = document.getElementById("cardsContainer");
    const filtered = countriesData.filter(c => 
        c.name.toLowerCase().includes(filterText.toLowerCase())
    );
    
    if (filtered.length === 0) {
        container.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:3rem; background:white; border-radius:40px;">
            <i class="fas fa-search fa-2x"></i><br>🔍 Hech qanday davlat topilmadi
        </div>`;
        return;
    }
    
    container.innerHTML = filtered.map(country => `
        <div class="country-card">
            <div class="flag-area">
                <img class="flag-img" src="${country.flag}" alt="${country.name} bayrog'i" onerror="this.src='https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/No_flag.svg/320px-No_flag.svg.png'">
            </div>
            <div class="card-info">
                <h3>${country.name}</h3>
                <div class="capital"><i class="fas fa-city"></i> ${country.capital}</div>
                <button class="history-btn" data-name="${country.name}">
                    <i class="fas fa-book-open"></i> Tarixini ko'rish
                </button>
            </div>
        </div>
    `).join("");
    
    document.querySelectorAll(".history-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const countryName = btn.getAttribute("data-name");
            openModal(countryName);
        });
    });
}

// Modalni ochish
function openModal(countryName) {
    const country = countriesData.find(c => c.name === countryName);
    if (!country) return;
    
    currentModalCountry = country;
    document.getElementById("modalCountryName").innerHTML = `<i class="fas fa-flag-checkered"></i> ${country.name}`;
    document.getElementById("modalCapital").innerHTML = `<i class="fas fa-city"></i> Poytaxt: ${country.capital}`;
    document.getElementById("yearInput").value = "";
    document.getElementById("historyResult").innerHTML = `
        <div class="result-header"><i class="fas fa-info-circle"></i> Tarixiy ma'lumot</div>
        <div class="result-content">Yuqoriga yil yozing va "Tarixni ko'rish" tugmasini bosing.</div>
    `;
    
    // Mavjud yillarni ko'rsatish
    const years = Object.keys(country.history).map(Number).sort((a,b) => a-b);
    const yearsHtml = years.map(y => `<span class="year-badge" onclick="document.getElementById('yearInput').value=${y}; document.getElementById('searchHistoryBtn').click();">${y}</span>`).join('');
    document.getElementById("availableYearsList").innerHTML = yearsHtml;
    
    document.getElementById("historyModal").style.display = "flex";
}

// Yil bo'yicha tarixni topish
function getHistoryByYear(country, year) {
    const yearNum = parseInt(year);
    if (isNaN(yearNum)) return "Iltimos, to'g'ri yil kiriting (masalan: 1945).";
    
    const availableYears = Object.keys(country.history).map(Number).sort((a,b) => a-b);
    let exactYear = availableYears.includes(yearNum) ? yearNum : null;
    let closestYear = null;
    
    if (exactYear) {
        closestYear = exactYear;
    } else {
        for (let y of availableYears) {
            if (y <= yearNum) closestYear = y;
            else break;
        }
    }
    
    if (closestYear && country.history[closestYear]) {
        const yearDiff = Math.abs(yearNum - closestYear);
        let note = "";
        if (yearDiff > 20 && yearDiff < 100) note = `<small style="display:block; margin-top:8px; color:#8b6946;"><i class="fas fa-info-circle"></i> Eslatma: ${yearNum}-yil uchun aniq maʼlumot yoʻq. Eng yaqin mavjud yil: ${closestYear}</small>`;
        else if (yearDiff >= 100) note = `<small style="display:block; margin-top:8px; color:#c53a1f;"><i class="fas fa-exclamation-triangle"></i> ${yearNum}-yildan ancha uzoq. Eng yaqin maʼlumot ${closestYear}-yilga tegishli.</small>`;
        
        return `<div class="result-header"><i class="fas fa-calendar-check"></i> ${closestYear}-yil</div>
                <div class="result-content">${country.history[closestYear]}${note}</div>`;
    } else {
        return `<div class="result-header"><i class="fas fa-question-circle"></i> Maʼlumot topilmadi</div>
                <div class="result-content">${yearNum}-yil uchun maʼlumot mavjud emas. Mavjud yillar: ${availableYears.join(", ")}.</div>`;
    }
}

// Event Listeners
document.getElementById("searchHistoryBtn")?.addEventListener("click", () => {
    if (!currentModalCountry) return;
    const year = document.getElementById("yearInput").value.trim();
    if (!year) {
        document.getElementById("historyResult").innerHTML = `
            <div class="result-header"><i class="fas fa-exclamation-triangle"></i> Xato</div>
            <div class="result-content">Iltimos, yil kiriting.</div>
        `;
        return;
    }
    const result = getHistoryByYear(currentModalCountry, year);
    document.getElementById("historyResult").innerHTML = result;
});

document.getElementById("closeModalBtn")?.addEventListener("click", () => {
    document.getElementById("historyModal").style.display = "none";
});

document.getElementById("historyModal")?.addEventListener("click", (e) => {
    if (e.target === document.getElementById("historyModal")) {
        document.getElementById("historyModal").style.display = "none";
    }
});

document.getElementById("searchInput")?.addEventListener("input", (e) => {
    renderCards(e.target.value);
});

// Boshlang'ich render
renderCards();