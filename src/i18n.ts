import { ScamCategory } from './api';

export type LangCode = 'en' | 'uk' | 'pl' | 'ru' | 'de' | 'fr' | 'es' | 'it' | 'ja' | 'zh' | 'ko' | 'th';

export const LANGUAGES: { code: LangCode; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'uk', label: 'UK' },
  { code: 'pl', label: 'PL' },
  { code: 'ru', label: 'RU' },
  { code: 'de', label: 'DE' },
  { code: 'fr', label: 'FR' },
  { code: 'es', label: 'ES' },
  { code: 'it', label: 'IT' },
  { code: 'ja', label: 'JA' },
  { code: 'zh', label: 'ZH' },
  { code: 'ko', label: 'KO' },
  { code: 'th', label: 'TH' }
];

export interface CopyPack {
  mission: string;
  tagline: string;
  howBtn: string;
  plansBtn: string;
  howTitle: string;
  howSteps: [string, string, string];
  plansTitle: string;
  freeDesc: string;
  persDesc: string;
  famDesc: string;
  payBtn: string;
  shieldNote: string;
  placeholder: string;
  paste: string;
  clear: string;
  testScam: string;
  testSafe: string;
  scanBtn: string;
  scanning: string;
  riskScore: string;
  safe: string;
  suspicious: string;
  danger: string;
  redFlags: string;
  advice: string;
  linkXray: string;
  history: string;
  proKey: string;
  proHint: string;
  save: string;
  cats: Record<ScamCategory, string>;
  sampleScam: string;
  sampleSafe: string;
}

export const COPY: Record<LangCode, CopyPack> = {
    en: {
    mission: 'YOUR CYBERSECURITY — our mission',
    tagline: 'Check links, SMS, jobs & marketplace deals before you click or pay',
    howBtn: 'How it works',
    plansBtn: 'Plans',
    howTitle: 'How ATOL Scam & Link Guard Works',
    howSteps: [
      '1. Category selection is optional — the AI automatically identifies the content type (link, SMS, job offer, listing, or invoice), or you can pick one to focus the check.',
      '2. Paste any suspicious URL, bank alert, delivery SMS, or seller message.',
      '3. Tap Check Now — Link X-Ray unpacks redirects & lookalike domains while AI explains red flags.'
    ],
    planTitle: 'ATOL Scam & Link Guard · Plans',
    freeDesc: 'Free ($0/mo): 5 checks/day, Link X-Ray + AI verdict.',
    persDesc: 'Personal ($2.99/mo): 500 checks/mo, priority speed, up to 2 devices.',
    famDesc: 'Family ($5.99/mo): 2,000 checks/mo, up to 5 family devices.',
    payBtn: 'Pay',
    shieldNote: 'Already have an ATOL SHIELD key? Enter it in the key menu for full access at no extra cost.',
    placeholder: 'Paste a suspicious link, SMS, bank alert, job offer, or seller message...',
    paste: 'Paste',
    clear: 'Clear',
    testScam: 'Test Scam',
    testSafe: 'Test Safe',
    scanBtn: 'Check Now',
    scanning: 'Scanning...',
    riskScore: 'Risk Score',
    safe: 'LOOKS SAFE',
    suspicious: 'BE CAREFUL',
    danger: 'DANGER · SCAM',
    redFlags: 'Warning Signs',
    advice: 'What You Should Do',
    linkXray: 'Link X-Ray',
    history: 'Recent Checks',
    proKey: 'Access Key',
    proHint: 'Free: 5 checks/day. Enter your ATOL Scam Guard or ATOL SHIELD key.',
    save: 'Save',
    cats: { links: 'Link / URL', messages: 'SMS / Chat', jobs: 'Job Offer', marketplace: 'Buy / Sell', business: 'Invoice / Biz' },
    sampleScam: 'URGENT: Your parcel #88412 is held at customs. Pay $2.99 fee now via http://dhl-express-verify.top or it returns today.',
    sampleSafe: 'Hi Alex, your order #4920 has shipped! Track it anytime in your official Amazon account under Your Orders.'
  },
  uk: {
    mission: 'ВАША КІБЕРБЕЗПЕКА — наша місія',
    tagline: 'Перевірте посилання, СМС, вакансію чи угоду перед оплатою або кліком',
    howBtn: 'Як це працює',
    plansBtn: 'Тарифи',
    howTitle: 'Як працює ATOL Scam & Link Guard',
    howSteps: [
      '1. Вибір категорії необов’язковий — система автоматично розпізнає тип контенту (посилання, СМС, вакансію, оголошення чи рахунок), або виберіть її для точнішого фокусу.',
      '2. Вставте підозрілий лінк, СМС від банку, пошти чи повідомлення продавця.',
      '3. Натисніть Перевірити — рентген розкриє редиректи й підробні домени, а ШІ пояснить ризики.'
    ],
    planTitle: 'ATOL Scam & Link Guard · Тарифи',
    freeDesc: 'Free ($0/міс): 5 перевірок/день, рентген посилань + ШІ-вердикт.',
    persDesc: 'Personal ($2.99/міс): 500 перевірок/міс, пріоритетна швидкість, до 2 пристроїв.',
    famDesc: 'Family ($5.99/міс): 2 000 перевірок/міс, до 5 сімейних пристроїв.',
    payBtn: 'Оплатити',
    shieldNote: 'Вже маєте ключ ATOL SHIELD? Введіть його у меню ключа для повного доступу без доплат.',
    placeholder: 'Вставте підозріле посилання, СМС від банку, вакансію або повідомлення продавця...',
    paste: 'Вставити',
    clear: 'Очистити',
    testScam: 'Тест скаму',
    testSafe: 'Тест норми',
    scanBtn: 'Перевірити',
    scanning: 'Перевіряємо...',
    riskScore: 'Рівень ризику',
    safe: 'БЕЗПЕЧНО',
    suspicious: 'ОБЕРЕЖНО',
    danger: 'НЕБЕЗПЕКА · СКАМ',
    redFlags: 'Тривожні сигнали',
    advice: 'Що робити далі',
    linkXray: 'Рентген посилань',
    history: 'Історія перевірок',
    proKey: 'Ключ доступу',
    proHint: 'Безкоштовно: 5 перевірок/день. Введіть ключ ATOL Scam Guard або ATOL SHIELD.',
    save: 'Зберегти',
    cats: { links: 'Посилання', messages: 'СМС / Чат', jobs: 'Вакансія', marketplace: 'Покупки / OLX', business: 'Рахунок / Бізнес' },
    sampleScam: 'УВАГА! Вашу посилку №88412 затримано. Сплатіть мито 45 грн за посиланням http://ukrposhta-pay-id.top інакше повернення.',
    sampleSafe: 'Вітаємо! Ваше замовлення №4920 передано кур’єру. Відстежити статус можна в офіційному додатку Нової Пошти.'
  },
  pl: {
    mission: 'TWOJE CYBERBEZPIECZEŃSTWO — nasza misja',
    tagline: 'Sprawdź link, SMS, ofertę pracy lub ogłoszenie zanim klikniesz lub zapłacisz',
    howBtn: 'Jak to działa',
    plansBtn: 'Plany',
    howTitle: 'Jak działa ATOL Scam & Link Guard',
    howSteps: [
      '1. Wybór kategorii jest opcjonalny — system automatycznie rozpoznaje rodzaj treści (link, SMS, ofertę pracy, ogłoszenie lub fakturę), ale możesz wskazać ją ręcznie.',
      '2. Wklej podejrzany link, SMS z banku, dostawy lub wiadomość od sprzedawcy.',
      '3. Kliknij Sprawdź teraz — prześwietlimy przekierowania i fałszywe domeny z pomocą AI.'
    ],
    planTitle: 'ATOL Scam & Link Guard · Plany',
    freeDesc: 'Free ($0/mies.): 5 sprawdzeń/dzień, prześwietlenie linków + werdykt AI.',
    persDesc: 'Personal ($2.99/mies.): 500 sprawdzeń/mies., priorytet, do 2 urządzeń.',
    famDesc: 'Family ($5.99/mies.): 2 000 sprawdzeń/mies., do 5 urządzeń rodzinnych.',
    payBtn: 'Zapłać',
    shieldNote: 'Masz już klucz ATOL SHIELD? Wpisz go w menu klucza, aby uzyskać pełny dostęp bez dopłat.',
    placeholder: 'Wklej podejrzany link, SMS z banku, ofertę pracy lub wiadomość od sprzedawcy...',
    paste: 'Wklej',
    clear: 'Wyczyść',
    testScam: 'Test Scamu',
    testSafe: 'Test OK',
    scanBtn: 'Sprawdź teraz',
    scanning: 'Skanowanie...',
    riskScore: 'Poziom ryzyka',
    safe: 'WYGLĄDA BEZPIECZNIE',
    suspicious: 'ZACHOWAJ OSTROŻNOŚĆ',
    danger: 'NIEBEZPIECZEŃSTWO · SCAM',
    redFlags: 'Sygnały ostrzegawcze',
    advice: 'Co powinieneś zrobić',
    linkXray: 'Prześwietlenie linków',
    history: 'Ostatnie sprawdzenia',
    proKey: 'Klucz dostępu',
    proHint: 'Darmowy: 5 sprawdzeń/dzień. Wpisz klucz ATOL Scam Guard lub ATOL SHIELD.',
    save: 'Zapisz',
    cats: { links: 'Link / URL', messages: 'SMS / Chat', jobs: 'Oferta pracy', marketplace: 'Zakupy / OLX', business: 'Faktura / Firma' },
    sampleScam: 'PILNE: Twoja paczka nr 88412 została wstrzymana. Dopłać 8,50 PLN tutaj: http://inpost-paczka-oplata.xyz aby uniknąć zwrotu.',
    sampleSafe: 'Cześć! Twoje zamówienie nr 4920 zostało wysłane. Szczegóły znajdziesz w oficjalnej aplikacji Allegro w zakładce Moje zakupy.'
  },

    ru: {
    mission: 'ВАША КИБЕРБЕЗОПАСНОСТЬ — наша миссия',
    tagline: 'Проверьте ссылку, СМС, вакансию или сделку перед кликом и оплатой',
    howBtn: 'Как это работает',
    plansBtn: 'Тарифы',
    howTitle: 'Как работает ATOL Scam & Link Guard',
    howSteps: [
      '1. Выбор категории необязателен — система автоматически распознаёт тип контента (ссылку, СМС, вакансию, объявление или счёт), либо выберите её для прицельного фокуса.',
      '2. Вставьте подозрительный линк, СМС от банка, доставки или сообщение продавца.',
      '3. Нажмите Проверить — рентген раскроет редиректы и поддельные домены, а ИИ объяснит риски.'
    ],
    planTitle: 'ATOL Scam & Link Guard · Тарифы',
    freeDesc: 'Free ($0/мес): 5 проверок/день, рентген ссылок + ИИ-вердикт.',
    persDesc: 'Personal ($2.99/мес): 500 проверок/мес, приоритетная скорость, до 2 устройств.',
    famDesc: 'Family ($5.99/мес): 2 000 проверок/мес, до 5 семейных устройств.',
    payBtn: 'Оплатить',
    shieldNote: 'Уже есть ключ ATOL SHIELD? Введите его в меню ключа для полного доступа без доплат.',
    placeholder: 'Вставьте подозрительную ссылку, СМС, письмо банка, вакансию или сообщение продавца...',
    paste: 'Вставить',
    clear: 'Очистить',
    testScam: 'Тест скама',
    testSafe: 'Тест нормы',
    scanBtn: 'Проверить',
    scanning: 'Сканируем...',
    riskScore: 'Уровень риска',
    safe: 'БЕЗОПАСНО',
    suspicious: 'ОСТОРОЖНО',
    danger: 'ОПАСНОСТЬ · СКАМ',
    redFlags: 'Тревожные признаки',
    advice: 'Что делать дальше',
    linkXray: 'Рентген ссылок',
    history: 'История проверок',
    proKey: 'Ключ доступа',
    proHint: 'Бесплатно: 5 проверок/день. Введите ключ ATOL Scam Guard или ATOL SHIELD.',
    save: 'Сохранить',
    cats: { links: 'Ссылка / URL', messages: 'СМС / Чат', jobs: 'Вакансия', marketplace: 'Покупки / Сделки', business: 'Счёт / Бизнес' },
    sampleScam: 'СРОЧНО: Ваша посылка №88412 задержана. Оплатите сбор $2.99 по ссылке http://dhl-express-verify.top или она вернётся сегодня.',
    sampleSafe: 'Здравствуйте! Ваш заказ №4920 передан в доставку. Отследить посылку можно в личном кабинете официального приложения.'
  },
  de: {
    mission: 'IHRE CYBERSICHERHEIT – unsere Mission',
    tagline: 'Prüfen Sie Links, SMS, Jobangebote & Kleinanzeigen vor Klick oder Zahlung',
    howBtn: 'So funktioniert’s',
    plansBtn: 'Tarife',
    howTitle: 'So funktioniert ATOL Scam & Link Guard',
    howSteps: [
      '1. Die Kategorieauswahl ist optional – das System erkennt den Inhaltstyp (Link, SMS, Jobangebot, Anzeige oder Rechnung) automatisch oder Sie wählen ihn gezielt aus.',
      '2. Fügen Sie einen verdächtigen Link, eine Bank-SMS oder Verkäufer-Nachricht ein.',
      '3. Tippen Sie auf Jetzt prüfen – Link-Röntgen prüft Weiterleitungen und KI erklärt Warnsignale.'
    ],
    planTitle: 'ATOL Scam & Link Guard · Tarife',
    freeDesc: 'Free ($0/Mon.): 5 Prüfungen/Tag, Link-Röntgen + KI-Urteil.',
    persDesc: 'Personal ($2.99/Mon.): 500 Prüfungen/Mon., volle Geschwindigkeit, bis zu 2 Geräte.',
    famDesc: 'Family ($5.99/Mon.): 2.000 Prüfungen/Mon., bis zu 5 Familiengeräte.',
    payBtn: 'Bezahlen',
    shieldNote: 'Sie haben bereits einen ATOL SHIELD-Schlüssel? Geben Sie ihn im Schlüssel-Menü für vollen Zugriff ein.',
    placeholder: 'Verdächtigen Link, SMS, Bank-Nachricht, Jobangebot oder Käufer-Chat einfügen...',
    paste: 'Einfügen',
    clear: 'Löschen',
    testScam: 'Scam-Test',
    testSafe: 'Sicher-Test',
    scanBtn: 'Jetzt prüfen',
    scanning: 'Wird geprüft...',
    riskScore: 'Risikowert',
    safe: 'SIEHT SICHER AUS',
    suspicious: 'VORSICHT GEBOTEN',
    danger: 'GEFAHR · BETRUG',
    redFlags: 'Warnzeichen',
    advice: 'Empfohlene Schritte',
    linkXray: 'Link-Röntgen',
    history: 'Letzte Prüfungen',
    proKey: 'Zugangsschlüssel',
    proHint: 'Gratis: 5 Prüfungen/Tag. ATOL Scam Guard oder ATOL SHIELD Schlüssel eingeben.',
    save: 'Speichern',
    cats: { links: 'Link / URL', messages: 'SMS / Chat', jobs: 'Jobangebot', marketplace: 'Marktplatz', business: 'Rechnung' },
    sampleScam: 'DRINGEND: Ihr Paket #88412 liegt beim Zoll. Zahlen Sie jetzt 2,99 € unter http://dhl-paket-zoll.top sonst Rücksendung.',
    sampleSafe: 'Hallo, Ihre Bestellung #4920 wurde versandt! Den Status sehen Sie jederzeit in Ihrem offiziellen Amazon-Konto.'
  },
  fr: {
    mission: 'VOTRE CYBERSÉCURITÉ — notre mission',
    tagline: 'Vérifiez liens, SMS, offres d’emploi et annonces avant de cliquer ou payer',
    howBtn: 'Fonctionnement',
    plansBtn: 'Tarifs',
    howTitle: 'Comment fonctionne ATOL Scam & Link Guard',
    howSteps: [
      '1. Le choix de la catégorie est facultatif — le système identifie automatiquement le type de contenu (lien, SMS, offre d’emploi, annonce ou facture), ou vous pouvez le sélectionner.',
      '2. Collez un lien suspect, un SMS bancaire ou un message d’un vendeur.',
      '3. Appuyez sur Vérifier — l’analyse dévoile les redirections et l’IA explique les risques.'
    ],
    planTitle: 'ATOL Scam & Link Guard · Tarifs',
    freeDesc: 'Free (0 $/mois) : 5 analyses/jour, rayon X des liens + verdict IA.',
    persDesc: 'Personal (2,99 $/mois) : 500 analyses/mois, priorité, jusqu’à 2 appareils.',
    famDesc: 'Family (5,99 $/mois) : 2 000 analyses/mois, jusqu’à 5 appareils familiaux.',
    payBtn: 'Payer',
    shieldNote: 'Vous avez déjà une clé ATOL SHIELD ? Entrez-la dans le menu clé pour un accès complet sans surcoût.',
    placeholder: 'Collez un lien suspect, un SMS, une alerte bancaire, une offre d’emploi ou un message...',
    paste: 'Coller',
    clear: 'Effacer',
    testScam: 'Test Arnaque',
    testSafe: 'Test Sûr',
    scanBtn: 'Vérifier',
    scanning: 'Analyse...',
    riskScore: 'Score de risque',
    safe: 'SEMBLE SÛR',
    suspicious: 'SOYEZ PRUDENT',
    danger: 'DANGER · ARNAQUE',
    redFlags: 'Signaux d’alerte',
    advice: 'Que faire maintenant',
    linkXray: 'Rayon X des liens',
    history: 'Vérifications récentes',
    proKey: 'Clé d’accès',
    proHint: 'Gratuit : 5 analyses/jour. Entrez votre clé ATOL Scam Guard ou ATOL SHIELD.',
    save: 'Enregistrer',
    cats: { links: 'Lien / URL', messages: 'SMS / Chat', jobs: 'Emploi', marketplace: 'Achat / Vente', business: 'Facture / Pro' },
    sampleScam: 'URGENT : Votre colis #88412 est bloqué. Réglez 2,99 € sur http://colissimo-suivi-frais.top avant retour à l’expéditeur.',
    sampleSafe: 'Bonjour, votre commande #4920 a été expédiée. Suivez-la à tout moment depuis votre espace client officiel.'
  },

    es: {
    mission: 'TU CIBERSEGURIDAD — nuestra misión',
    tagline: 'Verifica enlaces, SMS, empleos y ofertas antes de hacer clic o pagar',
    howBtn: 'Cómo funciona',
    plansBtn: 'Planes',
    howTitle: 'Cómo funciona ATOL Scam & Link Guard',
    howSteps: [
      '1. Elegir categoría es opcional — el sistema identifica automáticamente el tipo de contenido (enlace, SMS, empleo, anuncio o factura), o puedes seleccionarla para enfocar el análisis.',
      '2. Pega cualquier URL sospechosa, SMS bancario o mensaje de un vendedor.',
      '3. Pulsa Verificar ahora — analizamos redirecciones y la IA explica las señales de alerta.'
    ],
    planTitle: 'ATOL Scam & Link Guard · Planes',
    freeDesc: 'Free ($0/mes): 5 análisis/día, rayos X de enlaces + veredicto IA.',
    persDesc: 'Personal ($2.99/mes): 500 análisis/mes, velocidad prioritaria, hasta 2 dispositivos.',
    famDesc: 'Family ($5.99/mes): 2.000 análisis/mes, hasta 5 dispositivos familiares.',
    payBtn: 'Pagar',
    shieldNote: '¿Ya tienes una clave ATOL SHIELD? Ingrésala en el menú de clave para acceso total sin costo adicional.',
    placeholder: 'Pega un enlace sospechoso, SMS, alerta bancaria, oferta de empleo o mensaje...',
    paste: 'Pegar',
    clear: 'Borrar',
    testScam: 'Probar Estafa',
    testSafe: 'Probar Seguro',
    scanBtn: 'Verificar ahora',
    scanning: 'Analizando...',
    riskScore: 'Nivel de riesgo',
    safe: 'PARECE SEGURO',
    suspicious: 'TEN CUIDADO',
    danger: 'PELIGRO · ESTAFA',
    redFlags: 'Señales de alerta',
    advice: 'Qué debes hacer',
    linkXray: 'Rayos X de enlaces',
    history: 'Historial reciente',
    proKey: 'Clave de acceso',
    proHint: 'Gratis: 5 análisis/día. Ingresa tu clave ATOL Scam Guard o ATOL SHIELD.',
    save: 'Guardar',
    cats: { links: 'Enlace / URL', messages: 'SMS / Chat', jobs: 'Empleo', marketplace: 'Compra / Venta', business: 'Factura / Empresa' },
    sampleScam: 'URGENTE: Su paquete #88412 está retenido. Pague 2,99 € en http://correos-envio-tasa.top o será devuelto hoy.',
    sampleSafe: 'Hola, tu pedido #4920 ha sido enviado. Puedes seguirlo en cualquier momento desde tu cuenta oficial de Amazon.'
  },
  it: {
    mission: 'LA TUA CYBERSICUREZZA — la nostra missione',
    tagline: 'Controlla link, SMS, offerte di lavoro e annunci prima di cliccare o pagare',
    howBtn: 'Come funziona',
    plansBtn: 'Piani',
    howTitle: 'Come funziona ATOL Scam & Link Guard',
    howSteps: [
      '1. La scelta della categoria è facoltativa — il sistema riconosce automaticamente il tipo di contenuto (link, SMS, lavoro, annuncio o fattura), oppure puoi selezionarla.',
      '2. Incolla un link sospetto, un SMS bancario o un messaggio di un venditore.',
      '3. Tocca Controlla ora — analizziamo i reindirizzamenti e l’IA spiega i rischi.'
    ],
    planTitle: 'ATOL Scam & Link Guard · Piani',
    freeDesc: 'Free ($0/mese): 5 controlli/giorno, raggi X dei link + verdetto IA.',
    persDesc: 'Personal ($2.99/mese): 500 controlli/mese, velocità prioritaria, fino a 2 dispositivi.',
    famDesc: 'Family ($5.99/mese): 2.000 controlli/mese, fino a 5 dispositivi familiari.',
    payBtn: 'Paga',
    shieldNote: 'Hai già una chiave ATOL SHIELD? Inseriscila nel menu chiave per accesso completo senza costi extra.',
    placeholder: 'Incolla un link sospetto, SMS, avviso bancario, offerta di lavoro o messaggio...',
    paste: 'Incolla',
    clear: 'Cancella',
    testScam: 'Test Truffa',
    testSafe: 'Test Sicuro',
    scanBtn: 'Controlla ora',
    scanning: 'Analisi...',
    riskScore: 'Livello di rischio',
    safe: 'SEMBRA SICURO',
    suspicious: 'FAI ATTENZIONE',
    danger: 'PERICOLO · TRUFFA',
    redFlags: 'Segnali di allarme',
    advice: 'Cosa dovresti fare',
    linkXray: 'Raggi X dei link',
    history: 'Controlli recenti',
    proKey: 'Chiave di accesso',
    proHint: 'Gratis: 5 controlli/giorno. Inserisci la tua chiave ATOL Scam Guard o ATOL SHIELD.',
    save: 'Salva',
    cats: { links: 'Link / URL', messages: 'SMS / Chat', jobs: 'Lavoro', marketplace: 'Acquisti / Usato', business: 'Fattura / Azienda' },
    sampleScam: 'URGENTE: Il tuo pacco #88412 è bloccato. Paga 2,99 € su http://poste-consegna-tassa.top per evitare il reso.',
    sampleSafe: 'Ciao, il tuo ordine #4920 è stato spedito! Puoi tracciarlo in qualsiasi momento dal tuo account ufficiale Amazon.'
  },
  ja: {
    mission: 'あなたのサイバーセキュリティ — 私たちの使命',
    tagline: 'クリックや支払いの前に、不審なリンク・SMS・求人・取引をAIで即チェック',
    howBtn: '使い方',
    plansBtn: '料金プラン',
    howTitle: 'ATOL Scam & Link Guard の使い方',
    howSteps: [
      '1. カテゴリの選択は任意です — AIが内容の種類（リンク、SMS、求人、フリマ、請求書）を自動判別します（手動選択も可能）。',
      '2. 不審なURL、銀行通知、宅配SMS、出品者のメッセージを貼り付けます。',
      '3. 「今すぐチェック」をタップ — リンク解析とAIが危険サインを分かりやすく説明します。'
    ],
    planTitle: 'ATOL Scam & Link Guard · 料金プラン',
    freeDesc: 'Free ($0/月): 1日5回まで、リンク詳細解析 + AI判定。',
    persDesc: 'Personal ($2.99/月): 月500回まで、優先速度、最大2台まで利用可能。',
    famDesc: 'Family ($5.99/月): 月2,000回まで、家族最大5台まで利用可能。',
    payBtn: '支払う',
    shieldNote: 'すでに ATOL SHIELD キーをお持ちですか？ キーメニューに入力すると追加料金なしで全機能を利用できます。',
    placeholder: '不審なURL、SMS、銀行通知、求人情報、出品者のメッセージなどを貼り付け...',
    paste: '貼り付け',
    clear: 'クリア',
    testScam: '詐欺テスト',
    testSafe: '安全テスト',
    scanBtn: '今すぐチェック',
    scanning: 'スキャン中...',
    riskScore: 'リスクスコア',
    safe: '安全そうです',
    suspicious: '注意が必要',
    danger: '危険 · 詐欺の疑い',
    redFlags: '警告サイン',
    advice: '推奨される対応',
    linkXray: 'リンク詳細解析',
    history: '最近のチェック',
    proKey: 'アクセスキー',
    proHint: '無料枠: 1日5回まで。ATOL Scam Guard または ATOL SHIELD キーを入力してください。',
    save: '保存',
    cats: { links: 'リンク / URL', messages: 'SMS / チャット', jobs: '求人', marketplace: 'フリマ / 売買', business: '請求書 / 法人' },
    sampleScam: '【緊急】お荷物#88412は保管中です。本日中に http://yamato-delivery-check.top より手数料300円をお支払いください。',
    sampleSafe: 'ご注文番号#4920の商品を発送いたしました。配送状況は公式アプリ内の注文履歴からいつでもご確認いただけます。'
  },
    zh: {
    mission: '您的网络安全 — 我们的使命',
    tagline: '点击或付款前，一键检测可疑链接、短信、招聘与二手交易骗局',
    howBtn: '使用说明',
    plansBtn: '套餐价格',
    howTitle: 'ATOL Scam & Link Guard 使用方法',
    howSteps: [
      '1. 无需手动选择类别 — 系统会自动识别内容类型（链接、短信、招聘、二手交易或账单），也可按需指定以聚焦检测。',
      '2. 粘贴可疑网址、银行短信、快递通知或卖家发来的消息。',
      '3. 点击“立即检测”——深度解析重定向与仿冒域名，AI为您通俗解读风险。'
    ],
    planTitle: 'ATOL Scam & Link Guard · 套餐价格',
    freeDesc: 'Free ($0/月): 每天5次，链接深度透视 + AI风险判定。',
    persDesc: 'Personal ($2.99/月): 每月500次，高速响应，最多支持2台设备。',
    famDesc: 'Family ($5.99/月): 每月2,000次，最多支持5台家庭设备。',
    payBtn: '支付',
    shieldNote: '已有 ATOL SHIELD 密钥？在密钥菜单中输入即可免费解锁全部功能。',
    placeholder: '粘贴可疑链接、银行短信、招聘信息或卖家发来的消息...',
    paste: '粘贴',
    clear: '清空',
    testScam: '诈骗测试',
    testSafe: '安全测试',
    scanBtn: '立即检测',
    scanning: '正在检测...',
    riskScore: '风险评分',
    safe: '看起来安全',
    suspicious: '请保持警惕',
    danger: '高危 · 疑似诈骗',
    redFlags: '危险信号',
    advice: '建议采取的行动',
    linkXray: '链接深度透视',
    history: '最近检测记录',
    proKey: '访问密钥',
    proHint: '免费版每天5次。请输入 ATOL Scam Guard 或 ATOL SHIELD 密钥。',
    save: '保存',
    cats: { links: '链接 / 网址', messages: '短信 / 聊天', jobs: '招聘求职', marketplace: '二手交易', business: '账单 / 商务' },
    sampleScam: '【紧急通知】您的包裹#88412因地址异常被扣留，请立即点击 http://sf-express-verify.top 支付2.99元清关费。',
    sampleSafe: '您好，您的订单#4920已发货！您随时可以打开官方购物App在“我的订单”中查看最新物流进度。'
  },
  ko: {
    mission: '당신의 사이버 보안 — 우리의 사명',
    tagline: '클릭하거나 결제하기 전에 의심스러운 링크, 문자, 채용, 중고거래를 확인하세요',
    howBtn: '사용 방법',
    plansBtn: '요금제',
    howTitle: 'ATOL Scam & Link Guard 사용 방법',
    howSteps: [
      '1. 카테고리 선택은 선택 사항입니다 — 시스템이 콘텐츠 유형(링크, 문자, 채용, 중고거래, 청구서)을 자동으로 인식하거나 직접 지정할 수 있습니다.',
      '2. 의심스러운 URL, 은행·택배 문자, 판매자 메시지를 붙여넣으세요.',
      '3. 지금 검사를 누르면 링크 정밀 분석과 AI가 위험 신호를 알기 쉽게 설명합니다.'
    ],
    planTitle: 'ATOL Scam & Link Guard · 요금제',
    freeDesc: 'Free ($0/월): 하루 5회, 링크 정밀 분석 + AI 판정.',
    persDesc: 'Personal ($2.99/월): 월 500회, 우선 처리 속도, 최대 2대 기기.',
    famDesc: 'Family ($5.99/월): 월 2,000회, 최대 5대 가족 기기 지원.',
    payBtn: '결제하기',
    shieldNote: '이미 ATOL SHIELD 키가 있으신가요? 키 메뉴에 입력하면 추가 비용 없이 전체 기능을 이용할 수 있습니다.',
    placeholder: '의심스러운 링크, 택배/은행 문자, 채용 제안, 판매자 메시지를 붙여넣으세요...',
    paste: '붙여넣기',
    clear: '지우기',
    testScam: '사기 테스트',
    testSafe: '안전 테스트',
    scanBtn: '지금 검사',
    scanning: '검사 중...',
    riskScore: '위험 점수',
    safe: '안전해 보임',
    suspicious: '주의 필요',
    danger: '위험 · 사기 의심',
    redFlags: '위험 신호',
    advice: '대처 방법',
    linkXray: '링크 정밀 분석',
    history: '최근 검사 기록',
    proKey: '액세스 키',
    proHint: '무료: 하루 5회. ATOL Scam Guard 또는 ATOL SHIELD 키를 입력하세요.',
    save: '저장',
    cats: { links: '링크 / URL', messages: '문자 / 채팅', jobs: '채용 제안', marketplace: '중고거래', business: '청구서 / 비즈니스' },
    sampleScam: '[긴급] 고객님 택배(#88412)가 주소 오류로 보류되었습니다. 지금 http://cj-delivery-confirm.top 에서 수수료를 결제하세요.',
    sampleSafe: '안녕하세요, 주문하신 상품(#4920)이 발송되었습니다. 공식 앱의 주문 내역에서 언제든 배송 현황을 확인하실 수 있습니다.'
  },
  th: {
    mission: 'ความปลอดภัยไซเบอร์ของคุณ — ภารกิจของเรา',
    tagline: 'ตรวจสอบลิงก์ SMS งาน และซื้อขายออนไลน์ก่อนคลิกหรือโอนเงิน',
    howBtn: 'วิธีใช้งาน',
    plansBtn: 'แพ็กเกจ',
    howTitle: 'วิธีใช้งาน ATOL Scam & Link Guard',
    howSteps: [
      '1. ไม่จำเป็นต้องเลือกหมวดหมู่ — ระบบจะวิเคราะห์ประเภทเนื้อหาอัตโนมัติ (ลิงก์, SMS, สมัครงาน, ซื้อขาย หรือใบแจ้งหนี้) หรือเลือกเองเพื่อเน้นการตรวจสอบ',
      '2. วางลิงก์ที่น่าสงสัย SMS ธนาคาร ขนส่ง หรือข้อความจากผู้ขาย',
      '3. กด ตรวจสอบทันที — ระบบจะวิเคราะห์ลิงก์ซ่อนเร้นและให้ AI อธิบายความเสี่ยง'
    ],
    planTitle: 'ATOL Scam & Link Guard · แพ็กเกจ',
    freeDesc: 'Free ($0/เดือน): 5 ครั้ง/วัน เอกซเรย์ลิงก์ + ผลวิเคราะห์ AI',
    persDesc: 'Personal ($2.99/เดือน): 500 ครั้ง/เดือน ความเร็วพิเศษ สูงสุด 2 อุปกรณ์',
    famDesc: 'Family ($5.99/เดือน): 2,000 ครั้ง/เดือน สูงสุด 5 อุปกรณ์ในครอบครัว',
    payBtn: 'ชำระเงิน',
    shieldNote: 'มีคีย์ ATOL SHIELD อยู่แล้ว? ใส่คีย์ในเมนูคีย์เพื่อใช้งานเต็มรูปแบบโดยไม่มีค่าใช้จ่ายเพิ่ม',
    placeholder: 'วางลิงก์ที่น่าสงสัย SMS ธนาคาร ข้อเสนองาน หรือข้อความจากผู้ขาย...',
    paste: 'วางข้อความ',
    clear: 'ล้าง',
    testScam: 'ทดสอบลิงก์โกง',
    testSafe: 'ทดสอบปลอดภัย',
    scanBtn: 'ตรวจสอบทันที',
    scanning: 'กำลังสแกน...',
    riskScore: 'คะแนนความเสี่ยง',
    safe: 'ดูปลอดภัย',
    suspicious: 'โปรดระมัดระวัง',
    danger: 'อันตราย · มิจฉาชีพ',
    redFlags: 'สัญญาณเตือนภัย',
    advice: 'สิ่งที่คุณควรทำ',
    linkXray: 'เอกซเรย์ลิงก์',
    history: 'ประวัติการตรวจล่าสุด',
    proKey: 'คีย์เข้าใช้งาน',
    proHint: 'ฟรี: 5 ครั้ง/วัน ใส่คีย์ ATOL Scam Guard หรือ ATOL SHIELD ของคุณ',
    save: 'บันทึก',
    cats: { links: 'ลิงก์ / URL', messages: 'SMS / แชท', jobs: 'สมัครงาน', marketplace: 'ซื้อขายออนไลน์', business: 'ใบแจ้งหนี้ / ธุรกิจ' },
    sampleScam: 'ด่วน! พัสดุ #88412 ของคุณถูกระงับ กรุณาชำระค่าธรรมเนียม 95 บาทที่ http://kerry-express-verify.top ภายในวันนี้',
    sampleSafe: 'สวัสดี คำสั่งซื้อ #4920 ของคุณจัดส่งแล้ว สามารถติดตามสถานะได้ตลอดเวลาผ่านแอปทางการในเมนูคำสั่งซื้อของฉัน'
  }


};

export function detectLang(): LangCode {
  try {
    const saved = localStorage.getItem('atol_scam_lang') as LangCode | null;
    if (saved && saved in COPY) return saved;
    const nav = (navigator.language || 'en').slice(0, 2).toLowerCase() as LangCode;
    return nav in COPY ? nav : 'en';
  } catch {
    return 'en';
  }
}
