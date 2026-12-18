import credits from './credits.json'
import extra from './extra.json'
const base=[
['Registon maydoni','Samarqand','Tarix','Maydonning uch tomonida Ulug‘bek, Sherdor va Tillakori madrasalari qad rostlagan. Sherdor peshtoqidagi quyosh va yo‘lbars tasviriga e’tibor bering. Uchala binoni bir kadrga olish uchun maydonning ochiq tomonidagi supaga chiqing.'],
['Chorvoq suv ombori','Toshkent viloyati','Tabiat','Chotqol, Piskom va Ko‘ksuv daryolari tutashadigan hududdagi suv ombori tog‘lar bilan o‘ralgan. Yusufxona tomondan ko‘l manzarasi keng ochiladi. Safarni Chimyon bilan birlashtirish mumkin.'],
['Ichan qal’a','Xorazm','Tarix','Xivaning devorlar bilan o‘ralgan eski shahri. Ota darvozadan kirib, Kalta Minor yonidan Juma masjidigacha piyoda yuring. Masjidning yog‘och ustunlarida bir-biridan farq qiladigan o‘ymakor naqshlar bor.'],
['Minorai Kalon','Buxoro','Tarix','XII asrda qurilgan minora Poyi Kalon ansamblining markazida turadi. G‘ishtlarning turlicha terilishi yuzada naqshli belbog‘lar hosil qilgan. Maydondan Mir Arab madrasasi ham ko‘rinadi.'],
['Toshkent teleminorasi','Toshkent shahri','Shahar','Bo‘zsuv yaqinidagi 375 metrlik teleminora poytaxtning taniqli ramzi. Kuzatuv maydonidan shaharning shimoliy qismi ko‘rinadi. Sayrni yaqin atrofdagi Shahidlar xotirasi xiyobonida davom ettirish mumkin.'],
['Shohi Zinda','Samarqand','Tarix','Afrosiyob tepaligi yonbag‘ridagi maqbaralar yo‘lagi moviy koshinlari bilan tanilgan. Zinadan yuqoriga ko‘tarilganingizda turli davrlarga oid peshtoqlarni solishtiring. Bu ziyoratgohda sokinlikni saqlang.'],
['Temuriylar tarixi davlat muzeyi','Toshkent shahri','Madaniyat','Amir Temur xiyoboni chetidagi moviy gumbazli muzeyda Temuriylar davriga oid qo‘lyozmalar, tangalar va me’moriy maketlar bilan tanishasiz. Markaziy zaldagi devoriy tasvirlarga vaqt ajrating.'],
['Ark qal’asi','Buxoro','Tarix','Buxoro hukmdorlarining qarorgohi baland sun’iy tepalik ustiga qurilgan. Qal’a darvozasidan ichkariga ko‘tariladigan yo‘l hovlilar va muzey bo‘limlariga olib chiqadi. Qarshisida Bolo Hovuz masjidi joylashgan.'],
['Go‘ri Amir','Samarqand','Tarix','Amir Temur va temuriylar dafn etilgan maqbara qovurg‘ali moviy gumbazi bilan ajralib turadi. Ichkarida zarhal bezaklar va qora nefrit qabr toshini ko‘rish mumkin.'],
['Katta Chimyon','Toshkent viloyati','Tabiat','G‘arbiy Tyanshandagi ushbu cho‘qqi tog‘ sayohatlarini sevuvchilarni jalb qiladi. Etaklaridagi yaylovlardan ham qoyali yonbag‘irlar yaqqol ko‘rinadi. Cho‘qqiga chiqish tajriba va tayyorgarlik talab qiladi.'],
['Chor Minor','Buxoro','Tarix','Eski shaharning tor ko‘chalari orasida to‘rt moviy gumbazli darvozaxona saqlangan. Uning minorasimon burchaklariga yaqindan qarasangiz, har birining bezagi boshqacha ekanini ko‘rasiz.'],
['Oqsaroy','Qashqadaryo','Tarix','Shahrisabzda Amir Temur bunyod ettirgan saroydan ulkan peshtoqning ikki tayanchi saqlangan. Koshinlardagi geometrik naqshlarni yaqindan, binoning ko‘lamini esa xiyobondan tomosha qiling.'],
['Mo‘ynoq kemalari','Qoraqalpog‘iston','Madaniyat','Bir paytlar Orol dengizi porti bo‘lgan Mo‘ynoqda eski kemalar quruqlikda qolgan. Sobiq qirg‘oqdan kemalar safi ko‘rinadi. Mahalliy muzeydagi suratlar orqali hududning avvalgi hayoti bilan tanishing.'],
['Xudoyorxon o‘rdasi','Farg‘ona','Madaniyat','Qo‘qon xonining XIX asrdagi saroyi rang-barang koshinlar bilan qoplangan. Darvozadan hovliga o‘tgach, ayvon shiftlaridagi bo‘yoqlar va yog‘och o‘ymakorligiga e’tibor bering.']
]
export const places=[...base.map((p,i)=>[...p,credits[i]]),...extra]
