import fs from 'node:fs';
import path from 'node:path';

const translations = new Map([
  ['Engin Deniz Erbaş’ın projeleri, notları ve yazı arşivi.','Projects, notes and writing by Engin Deniz Erbaş.'],
  ['Luxar, Enderova ve müşteri projeleri.','Luxar, Enderova and client projects.'],
  ['Engin Deniz Erbaş hakkında.','About Engin Deniz Erbaş.'],
  ['Engin Deniz Erbaş’ın önceki yazıları.','Earlier writing by Engin Deniz Erbaş.'],
  ['Luxar Studio projection mapping projesi.','The Luxar Studio projection mapping project.'],
  ['İzmir’den yerel gıda ve bölgesel teslimat projesi.','Local food and regional delivery in İzmir.'],
  ['Bu adresi sabit bir CV yerine, yaptığım işleri ve düşüncelerimi zaman içinde bir araya getiren kişisel bir alan olarak görüyorum. Luxar Studio ve Enderova güncel çalışmalarım; önceki teknik yazılarım da arşivde duruyor.','I see this site as a personal space for bringing together my work and thoughts over time. Luxar Studio and Enderova are my current projects; my earlier technical writing remains in the archive.'],
  ['Gömülü sistemlerden web uygulamalarına uzanan farklı alanlarda çalıştım. Son zamanlarda kendi ürün fikirlerimi geliştirmeye daha çok zaman ayırıyorum.','I have worked across fields ranging from embedded systems to web applications. Lately, I have been spending more time developing my own product ideas.'],
  ['Yazılım ve mühendislik çözümleri geliştiriyorum; farklı fikirleri çalışan ürünlere dönüştürmeyi seviyorum. Burada üzerinde çalıştığım projeleri ve geçmişte yazdığım teknik notları bir araya getiriyorum.','I develop software and engineering solutions, and enjoy turning ideas into working products. This is where I bring together current projects and technical notes from earlier work.'],
  ['Telefon ve Android TV arasında çalışan bir projection mapping uygulaması. Yüzeyleri belirleme, görselleri seçme ve görüntüyü mekâna uyarlama fikrini tek bir akışta topluyor.','A projection mapping app connecting a phone and Android TV. It brings surface setup, visual selection and calibration into one workflow.'],
  ['İzmir’de yerel gıdayı bölgesel teslimatla buluşturan bir girişim. Ürünlerin görünürlüğünden sipariş ve teslimat akışına kadar hem fiziksel hem dijital tarafını geliştiriyorum.','A venture connecting local food in İzmir with regional delivery. I work on both its physical and digital sides, from product discovery to ordering and delivery.'],
  ['Gömülü sistemlerden yazılım mimarisine, daha önce yaptığım işleri anlattığım kayıtlar.','A record of earlier work, from embedded systems to software architecture.'],
  ['Burada ürünlerin kendisinden çok onları geliştirme sürecini, karşılaştığım soruları ve aldığım kararları anlatıyorum.','I focus on how these products were built, the questions I faced and the decisions behind them.'],
  ['Önceki projelerimle ilgili yazıları da arşivde tutuyorum.','Writing about earlier projects remains in the archive.'],
  ['Projeler ve yazılar hakkında konuşmak istersen ','If you would like to talk about a project or a piece of writing, you can send an '],
  [' gönderebilir veya ',' or reach me on '],
  [' üzerinden ulaşabilirsin. Kodlar ve açık çalışmalar için ','. For code and open work, visit my '],
  [' hesabıma bakabilirsin.',' profile.'],
  ['Geçmişte üzerinde çalıştığım konuların kayıtları.','A record of subjects I have worked on.'],
  ['Telefon ve Android TV’yi aynı projection mapping akışının iki parçası olarak bir araya getiren uygulama.','An app that brings phones and Android TV together in one projection mapping workflow.'],
  ['Luxar’da mobil arayüz projeyi oluşturuyor: yüzeyleri tanımlama, köşeleri ayarlama ve görselleri seçme burada yapılıyor. Android TV ise yerel ağ üzerinden gelen projeyi ekranda işliyor.','The mobile interface builds the project: you define surfaces, adjust corners and select visuals there. Android TV renders the project received over the local network.'],
  ['Uygulama dört köşeli yüzey kalibrasyonu, birden fazla bağımsız yüzey, animasyon ve video oynatma desteği sunuyor. Kontrol ile görüntüleme aynı uygulama paketinde, farklı cihaz rollerinde çalışıyor.','The app supports four-corner calibration, multiple independent surfaces, animation and video playback. Control and rendering run in the same app package with different device roles.'],
  ['Uygulamayı ','You can find the app on '],
  [' inceleyebilirsin.','.'],
  ['İzmir’de yerel ürünleri haftalık bölge teslimatlarıyla buluşturmayı amaçlayan bir girişim.','A venture bringing local products in İzmir to customers through weekly regional deliveries.'],
  ['Süt, zeytin, zeytinyağı ve mevsimlik ürünlerin güncel stokları uygulamada görülebiliyor. Android ve iOS müşteri uygulamaları ürün, stok ve teslimat bilgilerini aynı altyapıdan alıyor.','The app shows current availability for milk, olives, olive oil and seasonal products. Android and iOS clients draw product, stock and delivery information from the same backend.'],
  ['Siparişler haftalık bölge teslimatları için alınıyor. Müşteri ev adresi veya toplu teslimat noktası seçebiliyor; sipariş ve stok akışı dijital olarak yönetiliyor.','Orders are placed for weekly regional deliveries. Customers can choose a home address or a shared pickup point; orders and inventory are managed digitally.'],
  ['Sahada hayata geçen çözümler.','Solutions put to work on site.'],
  ['Endüstriyel üretim için yürüttüğüm iki farklı müşteri işi.','Two client projects I carried out for industrial manufacturers.'],
  ['Fabrika içi varlık güvenliği','Factory asset security'],
  ['Değerli varlıkların fabrika dışına yetkisiz çıkarılmasını önlemeye yönelik bir güvenlik çözümünü ihtiyaç analizinden kuruluma taşıdım.','I led a security project to prevent valuable assets from leaving a factory without authorization, from needs analysis through installation.'],
  ['Endüstriyel üretim yapan bir müşterinin, fabrika içindeki değerli varlıklarını koruyacak bir güvenlik sistemine ihtiyacı vardı. İhtiyacın tanımlanmasından çözümün kurulmasına kadar süreci uçtan uca yürüttüm.','An industrial manufacturer needed a security system to protect valuable assets inside its factory. I led the process end to end, from defining the need to installing the solution.'],
  ['İhtiyacı tanımlamak','Defining the need'],
  ['Müşteriyle görüşerek korunması gereken varlıkları, güvenlik beklentilerini ve sistemin fabrika içindeki işleyişe nasıl uyacağını netleştirdim. Bu çalışma, olası çözümleri müşterinin gerçek ihtiyacına göre karşılaştırmanın temelini oluşturdu.','I worked with the client to clarify which assets needed protection, the security expectations, and how the system would fit into factory operations. This provided a basis for comparing possible solutions against the actual need.'],
  ['Çözüm sağlayıcıları değerlendirmek','Evaluating solution providers'],
  ['Olası üreticileri ve çözüm sağlayıcıları araştırdım. Teknik görüşmeleri ve ticari pazarlıkları yürüttüm; önerilen sistemlerin ihtiyaçları nasıl karşıladığını müşteriyle birlikte değerlendirdim.','I researched potential manufacturers and solution providers, led technical discussions and commercial negotiations, and evaluated with the client how each proposed system met the requirements.'],
  ['Kurulum ve entegrasyon','Installation and integration'],
  ['Seçilen çözümün müşteri tarafından benimsenmesi, fabrika süreçlerine entegre edilmesi ve kurulumun tamamlanması aşamalarını takip ettim. Proje, müşteriye kurulu bir sistemin sağlanmasıyla sonuçlandı.','I followed the selected solution through client adoption, integration into factory processes, and installation. The project concluded with an installed system delivered to the client.'],
  ['Üretim kodları için OCR ve MES entegrasyonu','OCR and MES integration for production codes'],
  ['Gerçekte üretilen ürün bilgilerini OCR ile okuyup MES sistemine aktaran cihazı ve yazılımını geliştirdim.','I developed a device and its software to read actual production information with OCR and send it to the MES.'],
  ['Endüstriyel bir üreticide, üretim planındaki bilgi ile fiilen üretilen ürün farklılaştığında yanlış üretim koduyla markalama riski ortaya çıkıyordu. Üretimden gelen gerçek bilgiyi kayıt sürecine dahil etmek için OCR tabanlı bir cihaz ve yazılım geliştirdim.','At an industrial manufacturer, a mismatch between the production plan and what was actually made created a risk of marking products with the wrong production code. I developed an OCR-based device and software to bring actual production data into the recording process.'],
  ['Üretimden gelen bilgiyi okumak','Reading production data'],
  ['Cihazı, üretilmiş ürüne ait bilgileri optik karakter tanıma ile okuyacak şekilde geliştirdim. Okuma ve kayıt akışını yöneten yazılımını da hazırladım.','I developed the device to read information about finished products using optical character recognition, along with the software that manages the reading and recording flow.'],
  ['MES entegrasyonu','MES integration'],
  ['Okunan gerçek üretim bilgilerini MES sistemine aktardım. Böylece üretim planındaki varsayım yerine fiilen üretilen ürüne ait veri sisteme kaydedildi.','I sent the actual production information read by the device to the MES. This recorded data about what was actually produced instead of relying solely on the production plan.'],
  ['Doğru kodla markalama','Marking with the right code'],
  ['Ürün, üretim tamamlandıktan sonra doğru üretim koduyla markalanabilir hale geldi. Bu akış, yanlış koddan kaynaklanan fireyi ve düzeltme için gereken ek iş yükünü azaltıyor.','After production, the product could be marked with the correct production code. This flow reduces waste caused by incorrect codes and the extra work needed to correct them.'],
  ['Merhaba, ben Engin.','Hello, I’m Engin.'],
  ['Luxar Studio: fikrin ekrana yansıması','Luxar Studio: bringing ideas to the screen'],
  ['Enderova: yerel üretimin dijital yolu','Enderova: a digital path for local food'],
  ['Üzerinde çalıştığım şeyler.','Things I’m working on.'],
  ['Önceki yazılar','Earlier writing'],
  ['Notlar ve önceki yazılar','Notes and earlier writing'],
  ['Yazı arşivi.','Writing archive.'],
  ['Yazı arşivi','Writing archive'],
  ['Teknik çalışmalar','Technical work'],
  ['Bu sayfa','This site'],
  ['İletişim','Contact'],
  ['Ürün ve uygulama','Product and app'],
  ['Teslimat akışı','Delivery workflow'],
  ['Nasıl çalışıyor?','How it works'],
  ['Fikir','The idea'],
  ['ÖNE ÇIKAN PROJE','FEATURED PROJECT'],
  ['MÜŞTERİ PROJELERİ','CLIENT PROJECTS'],
  ['MÜŞTERİ PROJESİ / ENDÜSTRİYEL ÜRETİM','CLIENT PROJECT / INDUSTRIAL MANUFACTURING'],
  ['KİŞİSEL SAYFA / İZMİR','PERSONAL SITE / İZMİR'],
  ['NOTLAR VE ARŞİV','NOTES AND ARCHIVE'],
  ['ARŞİVDEN','FROM THE ARCHIVE'],
  ['DAHA ÖNCE','EARLIER WORK'],
  ['HAKKIMDA','ABOUT'],
  ['PROJELER','PROJECTS'],
  ['YAZILAR','WRITING'],
  ['Projenin hikâyesi','Project story'],
  ['Enderova’yı tanı','Explore Enderova'],
  ['Tüm yazılara bak','All writing'],
  ['Tüm arşiv','Full archive'],
  ['Yazılarda ara','Search writing'],
  ['Başlık, yıl veya etiket','Title, year or tag'],
  ['Bu arama için yazı bulunamadı.','No writing matches this search.'],
  ['Yazılara dön','Back to writing'],
  ['Yazı arşivine dön','Back to writing archive'],
  ['Projelere dön','Back to projects'],
  ['Temsili görsel','Concept image'],
  ['Projection mapping için temsili görsel','Illustrative projection mapping image'],
  ['Bir binada projection mapping uygulamasını temsil eden görsel','Illustrative projection mapping on a building'],
  ['İzmir Saat Kulesi çizimi','Illustration of the İzmir Clock Tower'],
  ['Ulu zeytin ağacı çizimi','Illustration of an ancient olive tree'],
  ['Enderova için ürün sofrası','A table of Enderova products'],
  ['PROJE / YEREL ÜRETİM / DİJİTAL ÜRÜN','PROJECT / LOCAL FOOD / DIGITAL PRODUCT'],
  ['PROJE / ANDROID / PROJECTION MAPPING','PROJECT / ANDROID / PROJECTION MAPPING'],
  ['Google Play’de','Google Play'],
  ['e-posta','email'],
  ['Ana sayfa','Home'],
  ['Sosyal bağlantılar','Social links'],
  ['Ana menü','Main menu'],
  ['Dil seçimi','Language'],
  ['Renk temasını değiştir','Change color theme'],
  ['Koyu tema','Dark theme'],
  ['E-posta','Email'],
  ['Başlangıç','Home'],
  ['Hakkımda','About'],
  ['Projeler','Projects'],
  ['Yazılar','Writing'],
  ['Notlar','Notes'],
  ['Şirketlere yazılım, gömülü sistem ve endüstriyel çözümler geliştiren mühendislik çözüm ortağı.','An engineering solution partner developing software, embedded systems and industrial solutions for companies.'],
  ['Şirketlere yazılım, gömülü sistem, yapay zekâ ve endüstriyel otomasyon çözümleri geliştiriyorum. İhtiyaç analizi, sistem tasarımı ve uygulama aşamalarını uçtan uca yürütürken fikirleri çalışan ürünlere dönüştürüyorum.','I develop software, embedded systems, AI and industrial automation solutions for companies. I lead needs analysis, system design and implementation end to end, turning ideas into working products.'],
]);

const enDate = value => new Intl.DateTimeFormat('en-US',{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'}).format(new Date(value+'T00:00:00Z'));

export function localize({out,cfg,urls,englishPath}) {
  const known = new Set(urls);
  for (const url of urls) {
    const source = path.join(out,url.slice(1),url.endsWith('/')?'index.html':'');
    const enUrl = englishPath(url);
    const target = path.join(out,enUrl.slice(1),enUrl.endsWith('/')?'index.html':'');
    let html = fs.readFileSync(source,'utf8');
    html = html.replace('<html lang="tr">','<html lang="en">');
    html = html.replace(`<link rel="canonical" href="${cfg.siteUrl}${url}">`,`<link rel="canonical" href="${cfg.siteUrl}${enUrl}">`);
    html = html.replace(`<meta property="og:url" content="${cfg.siteUrl}${url}">`,`<meta property="og:url" content="${cfg.siteUrl}${enUrl}">`);
    html = html.replace(/<div class="language-switch"[^>]*>.*?<\/div>/,`<div class="language-switch" aria-label="Language"><a href="${url}" lang="tr" hreflang="tr">TR</a><span aria-current="true">EN</span></div>`);
    for (const [tr,en] of [...translations].sort((a,b)=>b[0].length-a[0].length)) html = html.replaceAll(tr,en);
    html = html.replace(/<time datetime="(\d{4}-\d{2}-\d{2})">[^<]*<\/time>/g,(_,date)=>`<time datetime="${date}">${enDate(date)}</time>`);
    html = html.replace(/href="(\/[^"]*)"/g, (match,href) => known.has(href) ? `href="${englishPath(href)}"` : match);
    // Keep the language switch pointing back to the original Turkish page.
    html = html.replace(`<div class="language-switch" aria-label="Language"><a href="${englishPath(url)}"`, `<div class="language-switch" aria-label="Language"><a href="${url}"`);
    fs.mkdirSync(path.dirname(target),{recursive:true});
    fs.writeFileSync(target,html);
  }
}
