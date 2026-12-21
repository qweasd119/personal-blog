/* 多语言文案（v4.0.0）
   I18N_KEYS 与每个语言数组按顺序一一对应；缺省时回退到英文。 */
var I18N_KEYS = [
  "about", "projects", "posts", "archive", "guestbook", "contact",
  "about_me", "skills", "recent", "ranking", "tags", "changelog",
  "random", "search_ph", "read_more", "dark", "light",
  "like", "liked", "fav", "faved", "copy_link", "publish",
  "name_ph", "msg_ph", "empty_guest", "all", "quote_prefix", "footer",
  "first_post", "last_post", "tagline"
];

var I18N_LANGS = [
  ["zh-CN", "简体中文"], ["zh-TW", "繁體中文"], ["en", "English"],
  ["ja", "日本語"], ["ko", "한국어"], ["es", "Español"],
  ["fr", "Français"], ["de", "Deutsch"], ["ru", "Русский"],
  ["pt", "Português"], ["it", "Italiano"], ["ar", "العربية"],
  ["hi", "हिन्दी"], ["th", "ไทย"], ["vi", "Tiếng Việt"],
  ["id", "Bahasa Indonesia"], ["tr", "Türkçe"], ["nl", "Nederlands"],
  ["pl", "Polski"], ["uk", "Українська"]
];

var I18N_RAW = {
  "zh-CN": ["关于", "项目", "文章", "归档", "留言", "找到我", "关于我", "技能", "最近阅读", "阅读排行", "标签", "更新日志", "🎲 随便看看", "搜索文章标题或内容…", "阅读全文 →", "🌙 夜间", "☀️ 日间", "👍 点赞", "❤️ 已点赞", "⭐ 收藏", "⭐ 已收藏", "🔗 复制文章链接", "发布", "你的名字", "说点什么…", "还没有留言，来抢个沙发吧～", "全部", "今日一句：", "© 2026 大肥鱼 · 用 ❤️ 和原生 HTML 搭建", "已经是第一篇", "已经是最后一篇", "前端开发者 · 摄影爱好者 · 偶尔写点东西"],

  "zh-TW": ["關於", "專案", "文章", "歸檔", "留言", "找到我", "關於我", "技能", "最近閱讀", "閱讀排行", "標籤", "更新日誌", "🎲 隨便看看", "搜尋文章標題或內容…", "閱讀全文 →", "🌙 夜間", "☀️ 日間", "👍 按讚", "❤️ 已按讚", "⭐ 收藏", "⭐ 已收藏", "🔗 複製文章連結", "發佈", "你的名字", "說點什麼…", "還沒有留言，來搶個沙發吧～", "全部", "今日一句：", "© 2026 大肥鱼 · 用 ❤️ 和原生 HTML 搭建", "已經是第一篇", "已經是最後一篇", "前端開發者 · 攝影愛好者 · 偶爾寫點東西"],

  "en": ["About", "Projects", "Posts", "Archive", "Guestbook", "Contact", "About Me", "Skills", "Recently Read", "Top Reads", "Tags", "Changelog", "🎲 Surprise Me", "Search posts…", "Read more →", "🌙 Dark", "☀️ Light", "👍 Like", "❤️ Liked", "⭐ Save", "⭐ Saved", "🔗 Copy link", "Publish", "Your name", "Say something…", "No messages yet — be the first!", "All", "Quote of the day: ", "© 2026 大肥鱼 · Built with ❤️ and vanilla HTML", "This is the first post", "This is the last post", "Front-end developer · Photography lover · writes now and then"],

  "ja": ["概要", "プロジェクト", "記事", "アーカイブ", "掲示板", "連絡先", "自己紹介", "スキル", "最近読んだ記事", "人気記事", "タグ", "更新履歴", "🎲 おまかせ", "記事を検索…", "続きを読む →", "🌙 ダーク", "☀️ ライト", "👍 いいね", "❤️ いいね済み", "⭐ お気に入り", "⭐ お気に入り済み", "🔗 リンクをコピー", "投稿", "名前", "メッセージを書く…", "まだメッセージはありません", "すべて", "今日の一言：", "© 2026 大肥鱼 · 素の HTML で作りました", "最初の記事です", "最後の記事です", "フロントエンド開発者 · 写真好き · ときどき書く"],

  "ko": ["소개", "프로젝트", "글", "보관함", "방명록", "연락처", "자기소개", "기술", "최근 읽은 글", "인기 글", "태그", "변경 기록", "🎲 랜덤 글", "글 검색…", "더 보기 →", "🌙 다크", "☀️ 라이트", "👍 좋아요", "❤️ 좋아요함", "⭐ 즐겨찾기", "⭐ 즐겨찾기됨", "🔗 링크 복사", "등록", "이름", "한마디 남기기…", "아직 방명록이 없어요", "전체", "오늘의 한마디: ", "© 2026 大肥鱼 · 순수 HTML로 만들었습니다", "첫 번째 글입니다", "마지막 글입니다", "프론트엔드 개발자 · 사진 애호가 · 가끔 글을 씁니다"],

  "es": ["Acerca de", "Proyectos", "Artículos", "Archivo", "Libro de visitas", "Contacto", "Sobre mí", "Habilidades", "Leído recientemente", "Más leídos", "Etiquetas", "Cambios", "🎲 Al azar", "Buscar artículos…", "Leer más →", "🌙 Oscuro", "☀️ Claro", "👍 Me gusta", "❤️ Me gusta", "⭐ Guardar", "⭐ Guardado", "🔗 Copiar enlace", "Publicar", "Tu nombre", "Escribe algo…", "Aún no hay mensajes", "Todos", "Frase del día: ", "© 2026 大肥鱼 · Hecho con ❤️ y HTML puro", "Es el primer artículo", "Es el último artículo", "Desarrollador front-end · Aficionado a la fotografía · escribe de vez en cuando"],

  "fr": ["À propos", "Projets", "Articles", "Archives", "Livre d'or", "Contact", "À propos de moi", "Compétences", "Lus récemment", "Les plus lus", "Étiquettes", "Journal des mises à jour", "🎲 Au hasard", "Rechercher des articles…", "Lire la suite →", "🌙 Sombre", "☀️ Clair", "👍 J'aime", "❤️ Aimé", "⭐ Favori", "⭐ En favori", "🔗 Copier le lien", "Publier", "Votre nom", "Un petit mot…", "Aucun message pour l'instant", "Tous", "Citation du jour : ", "© 2026 大肥鱼 · Fait avec ❤️ et du HTML pur", "C'est le premier article", "C'est le dernier article", "Développeur front-end · Passionné de photo · écrit parfois"],

  "de": ["Über", "Projekte", "Artikel", "Archiv", "Gästebuch", "Kontakt", "Über mich", "Fähigkeiten", "Zuletzt gelesen", "Meistgelesen", "Schlagwörter", "Änderungsprotokoll", "🎲 Zufällig", "Artikel suchen…", "Weiterlesen →", "🌙 Dunkel", "☀️ Hell", "👍 Gefällt mir", "❤️ Gefällt mir", "⭐ Merken", "⭐ Gemerkt", "🔗 Link kopieren", "Senden", "Dein Name", "Schreib etwas…", "Noch keine Nachrichten", "Alle", "Spruch des Tages: ", "© 2026 大肥鱼 · Mit ❤️ und purem HTML gebaut", "Das ist der erste Artikel", "Das ist der letzte Artikel", "Frontend-Entwickler · Fotografie-Fan · schreibt gelegentlich"],

  "ru": ["Обо мне", "Проекты", "Статьи", "Архив", "Гостевая", "Контакты", "Обо мне", "Навыки", "Недавно прочитано", "Топ по просмотрам", "Теги", "История изменений", "🎲 Случайная статья", "Поиск статей…", "Читать далее →", "🌙 Тёмная", "☀️ Светлая", "👍 Нравится", "❤️ Нравится", "⭐ В избранное", "⭐ В избранном", "🔗 Копировать ссылку", "Отправить", "Ваше имя", "Напишите что-нибудь…", "Сообщений пока нет", "Все", "Цитата дня: ", "© 2026 大肥鱼 · Сделано на чистом HTML", "Это первая статья", "Это последняя статья", "Frontend-разработчик · любитель фотографии · иногда пишет"],

  "pt": ["Sobre", "Projetos", "Artigos", "Arquivo", "Livro de visitas", "Contato", "Sobre mim", "Habilidades", "Lidos recentemente", "Mais lidos", "Tags", "Registro de alterações", "🎲 Aleatório", "Pesquisar artigos…", "Ler mais →", "🌙 Escuro", "☀️ Claro", "👍 Curtir", "❤️ Curtido", "⭐ Salvar", "⭐ Salvo", "🔗 Copiar link", "Publicar", "Seu nome", "Diga algo…", "Ainda não há mensagens", "Todos", "Frase do dia: ", "© 2026 大肥鱼 · Feito com ❤️ e HTML puro", "Este é o primeiro artigo", "Este é o último artigo", "Desenvolvedor front-end · Fã de fotografia · escreve de vez em quando"],

  "it": ["Chi sono", "Progetti", "Articoli", "Archivio", "Libro degli ospiti", "Contatti", "Chi sono", "Competenze", "Letti di recente", "Più letti", "Tag", "Registro modifiche", "🎲 A caso", "Cerca articoli…", "Leggi tutto →", "🌙 Scuro", "☀️ Chiaro", "👍 Mi piace", "❤️ Piaciuto", "⭐ Salva", "⭐ Salvato", "🔗 Copia link", "Pubblica", "Il tuo nome", "Scrivi qualcosa…", "Ancora nessun messaggio", "Tutti", "Frase del giorno: ", "© 2026 大肥鱼 · Fatto con ❤️ e HTML puro", "È il primo articolo", "È l'ultimo articolo", "Sviluppatore front-end · appassionato di fotografia · scrive ogni tanto"],

  "ar": ["حول", "المشاريع", "المقالات", "الأرشيف", "سجل الزوار", "تواصل", "عني", "المهارات", "قرأتها مؤخرًا", "الأكثر قراءة", "الوسوم", "سجل التحديثات", "🎲 مقال عشوائي", "ابحث في المقالات…", "اقرأ المزيد →", "🌙 ليلي", "☀️ نهاري", "👍 إعجاب", "❤️ أعجبني", "⭐ حفظ", "⭐ محفوظ", "🔗 نسخ الرابط", "نشر", "اسمك", "اكتب شيئًا…", "لا توجد رسائل بعد", "الكل", "حكمة اليوم: ", "© 2026 大肥鱼 · صُنع بـ ❤️ و HTML خالص", "هذه أول مقالة", "هذه آخر مقالة", "مطوّر واجهات · عاشق للتصوير · يكتب أحيانًا"],

  "hi": ["परिचय", "प्रोजेक्ट", "लेख", "संग्रह", "मेहमान पुस्तिका", "संपर्क", "मेरे बारे में", "कौशल", "हाल में पढ़े", "सबसे अधिक पढ़े", "टैग", "बदलाव लॉग", "🎲 कोई भी लेख", "लेख खोजें…", "पूरा पढ़ें →", "🌙 डार्क", "☀️ लाइट", "👍 पसंद", "❤️ पसंद किया", "⭐ सेव", "⭐ सेव किया", "🔗 लिंक कॉपी करें", "पोस्ट करें", "आपका नाम", "कुछ लिखें…", "अभी कोई संदेश नहीं", "सभी", "आज का विचार: ", "© 2026 大肥鱼 · शुद्ध HTML से बना", "यह पहला लेख है", "यह आखिरी लेख है", "फ्रंटएंड डेवलपर · फ़ोटोग्राफ़ी शौक़ीन · कभी-कभी लिखता हूँ"],

  "th": ["เกี่ยวกับ", "โปรเจกต์", "บทความ", "คลัง", "สมุดเยี่ยม", "ติดต่อ", "เกี่ยวกับฉัน", "ทักษะ", "เพิ่งอ่าน", "ยอดนิยม", "แท็ก", "บันทึกการอัปเดต", "🎲 สุ่มบทความ", "ค้นหาบทความ…", "อ่านต่อ →", "🌙 โหมดมืด", "☀️ โหมดสว่าง", "👍 ถูกใจ", "❤️ ถูกใจแล้ว", "⭐ บันทึก", "⭐ บันทึกแล้ว", "🔗 คัดลอกลิงก์", "โพสต์", "ชื่อของคุณ", "เขียนอะไรสักหน่อย…", "ยังไม่มีความคิดเห็น", "ทั้งหมด", "คำคมวันนี้: ", "© 2026 大肥鱼 · สร้างด้วย ❤️ และ HTML ล้วน", "นี่คือบทความแรก", "นี่คือบทความสุดท้าย", "นักพัฒนา front-end · ชอบถ่ายรูป · เขียนบ้างเป็นครั้งคราว"],

  "vi": ["Giới thiệu", "Dự án", "Bài viết", "Lưu trữ", "Sổ lưu bút", "Liên hệ", "Về tôi", "Kỹ năng", "Vừa đọc", "Đọc nhiều nhất", "Thẻ", "Nhật ký cập nhật", "🎲 Bài ngẫu nhiên", "Tìm bài viết…", "Đọc tiếp →", "🌙 Tối", "☀️ Sáng", "👍 Thích", "❤️ Đã thích", "⭐ Lưu", "⭐ Đã lưu", "🔗 Sao chép liên kết", "Đăng", "Tên của bạn", "Viết gì đó…", "Chưa có lời nhắn nào", "Tất cả", "Câu nói hôm nay: ", "© 2026 大肥鱼 · Làm bằng ❤️ và HTML thuần", "Đây là bài đầu tiên", "Đây là bài cuối cùng", "Lập trình viên front-end · Mê nhiếp ảnh · thỉnh thoảng viết"],

  "id": ["Tentang", "Proyek", "Artikel", "Arsip", "Buku tamu", "Kontak", "Tentang saya", "Keahlian", "Baru dibaca", "Paling banyak dibaca", "Tag", "Catatan perubahan", "🎲 Acak", "Cari artikel…", "Baca selengkapnya →", "🌙 Gelap", "☀️ Terang", "👍 Suka", "❤️ Disukai", "⭐ Simpan", "⭐ Tersimpan", "🔗 Salin tautan", "Kirim", "Nama Anda", "Tulis sesuatu…", "Belum ada pesan", "Semua", "Kutipan hari ini: ", "© 2026 大肥鱼 · Dibuat dengan ❤️ dan HTML murni", "Ini artikel pertama", "Ini artikel terakhir", "Pengembang front-end · Suka fotografi · sesekali menulis"],

  "tr": ["Hakkında", "Projeler", "Yazılar", "Arşiv", "Konuk defteri", "İletişim", "Hakkımda", "Beceriler", "Son okunanlar", "En çok okunanlar", "Etiketler", "Güncelleme günlüğü", "🎲 Rastgele", "Yazı ara…", "Devamını oku →", "🌙 Koyu", "☀️ Açık", "👍 Beğen", "❤️ Beğenildi", "⭐ Kaydet", "⭐ Kaydedildi", "🔗 Bağlantıyı kopyala", "Gönder", "Adınız", "Bir şeyler yazın…", "Henüz mesaj yok", "Tümü", "Günün sözü: ", "© 2026 大肥鱼 · Saf HTML ile yapıldı", "Bu ilk yazı", "Bu son yazı", "Front-end geliştirici · Fotoğraf meraklısı · ara sıra yazar"],

  "nl": ["Over", "Projecten", "Artikelen", "Archief", "Gastenboek", "Contact", "Over mij", "Vaardigheden", "Recent gelezen", "Meest gelezen", "Tags", "Wijzigingslog", "🎲 Willekeurig", "Artikelen zoeken…", "Lees verder →", "🌙 Donker", "☀️ Licht", "👍 Vind ik leuk", "❤️ Leuk gevonden", "⭐ Bewaren", "⭐ Bewaard", "🔗 Link kopiëren", "Plaatsen", "Je naam", "Schrijf iets…", "Nog geen berichten", "Alle", "Quote van de dag: ", "© 2026 大肥鱼 · Gemaakt met ❤️ en pure HTML", "Dit is het eerste artikel", "Dit is het laatste artikel", "Front-end ontwikkelaar · Fotografie-fan · schrijft af en toe"],

  "pl": ["O mnie", "Projekty", "Artykuły", "Archiwum", "Księga gości", "Kontakt", "O mnie", "Umiejętności", "Ostatnio czytane", "Najczęściej czytane", "Tagi", "Dziennik zmian", "🎲 Losuj artykuł", "Szukaj artykułów…", "Czytaj dalej →", "🌙 Ciemny", "☀️ Jasny", "👍 Lubię", "❤️ Polubiono", "⭐ Zapisz", "⭐ Zapisano", "🔗 Kopiuj link", "Opublikuj", "Twoje imię", "Napisz coś…", "Brak wiadomości", "Wszystkie", "Cytat dnia: ", "© 2026 大肥鱼 · Zbudowane z ❤️ i czystego HTML", "To pierwszy artykuł", "To ostatni artykuł", "Front-end developer · fan fotografii · czasem pisze"],

  "uk": ["Про", "Проєкти", "Статті", "Архів", "Гостьова", "Контакти", "Про мене", "Навички", "Нещодавно прочитані", "Найпопулярніші", "Теги", "Історія змін", "🎲 Випадкова стаття", "Пошук статей…", "Читати далі →", "🌙 Темна", "☀️ Світла", "👍 Подобається", "❤️ Вподобано", "⭐ Зберегти", "⭐ Збережено", "🔗 Копіювати посилання", "Надіслати", "Ваше ім'я", "Напишіть щось…", "Повідомлень ще немає", "Усі", "Цитата дня: ", "© 2026 大肥鱼 · Зроблено на чистому HTML", "Це перша стаття", "Це остання стаття", "Front-end розробник · любитель фотографії · іноді пише"]
};

var I18N = {};
I18N_LANGS.forEach(function (pair) {
  var code = pair[0];
  var arr = I18N_RAW[code] || I18N_RAW["en"];
  var obj = {};
  I18N_KEYS.forEach(function (k, i) { obj[k] = arr[i]; });
  I18N[code] = obj;
});

var RTL_LANGS = ["ar", "he", "fa", "ur"];
