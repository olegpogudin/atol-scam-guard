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
  tagline: string;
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
  getPro: string;
  cats: Record<ScamCategory, string>;
  sampleScam: string;
  sampleSafe: string;
}

export const COPY: Record<LangCode, CopyPack> = {
  en: {
    tagline: 'Check links, SMS, jobs & marketplace deals before you click or pay',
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
    proKey: 'ATOL Pro Key',
    proHint: 'Free: 20 checks/day. Enter an ATOL SHIELD key for higher limits.',
    save: 'Save',
    getPro: 'Get Pro Key',
    cats: { links: 'Link / URL', messages: 'SMS / Chat', jobs: 'Job Offer', marketplace: 'Buy / Sell', business: 'Invoice / Biz' },
    sampleScam: 'URGENT: Your parcel #88412 is held at customs. Pay $2.99 fee now via http://dhl-express-verify.top or it returns today.',
    sampleSafe: 'Hi Alex, your order #4920 has shipped! Track it anytime in your official Amazon account under Your Orders.'
  },
  uk: {
    tagline: 'Перевірте посилання, СМС, вакансію чи угоду перед оплатою або кліком',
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
    proKey: 'Ключ ATOL Pro',
    proHint: 'Безкоштовно: 20 перевірок/день. Введіть ключ ATOL SHIELD для розширення ліміту.',
    save: 'Зберегти',
    getPro: 'Отримати ключ',
    cats: { links: 'Посилання', messages: 'СМС / Чат', jobs: 'Вакансія', marketplace: 'Покупки / OLX', business: 'Рахунок / Бізнес' },
    sampleScam: 'УВАГА! Вашу посилку №88412 затримано. Сплатіть мито 45 грн за посиланням http://ukrposhta-pay-id.top інакше повернення.',
    sampleSafe: 'Вітаємо! Ваше замовлення №4920 передано курʼєру. Відстежити статус можна в офіційному додатку Нової Пошти.'
  },
  pl: {
    tagline: 'Sprawdź link, SMS, ofertę pracy lub ogłoszenie zanim klikniesz lub zapłacisz',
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
    proKey: 'Klucz ATOL Pro',
    proHint: 'Darmowy: 20 sprawdzeń/dzień. Wpisz klucz ATOL SHIELD, aby zwiększyć limit.',
    save: 'Zapisz',
    getPro: 'Kup klucz Pro',
    cats: { links: 'Link / URL', messages: 'SMS / Czat', jobs: 'Oferta pracy', marketplace: 'Zakupy / OLX', business: 'Faktura / Firma' },
    sampleScam: 'PILNE: Twoja paczka nr 88412 została wstrzymana. Dopłać 8,50 PLN tutaj: http://inpost-paczka-oplata.xyz aby uniknąć zwrotu.',
    sampleSafe: 'Cześć! Twoje zamówienie nr 4920 zostało wysłane. Szczegóły znajdziesz w oficjalnej aplikacji Allegro w zakładce Moje zakupy.'
  },
  ru: {
    tagline: 'Проверьте ссылку, СМС, вакансию или сделку перед кликом и оплатой',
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
    proKey: 'Ключ ATOL Pro',
    proHint: 'Бесплатно: 20 проверок/день. Введите ключ ATOL SHIELD для снятия лимитов.',
    save: 'Сохранить',
    getPro: 'Получить ключ',
    cats: { links: 'Ссылка / URL', messages: 'СМС / Чат', jobs: 'Вакансия', marketplace: 'Покупки / Сделки', business: 'Счёт / Бизнес' },
    sampleScam: 'СРОЧНО: Ваша посылка №88412 задержана. Оплатите сбор $2.99 по ссылке http://dhl-express-verify.top или она вернётся сегодня.',
    sampleSafe: 'Здравствуйте! Ваш заказ №4920 передан в доставку. Отследить посылку можно в личном кабинете официального приложения.'
  },
  de: {
    tagline: 'Prüfen Sie Links, SMS, Jobangebote & Kleinanzeigen vor Klick oder Zahlung',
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
    proKey: 'ATOL Pro-Schlüssel',
    proHint: 'Gratis: 20 Prüfungen/Tag. ATOL SHIELD-Schlüssel für höhere Limits eingeben.',
    save: 'Speichern',
    getPro: 'Pro-Schlüssel holen',
    cats: { links: 'Link / URL', messages: 'SMS / Chat', jobs: 'Jobangebot', marketplace: 'Marktplatz', business: 'Rechnung' },
    sampleScam: 'DRINGEND: Ihr Paket #88412 liegt beim Zoll. Zahlen Sie jetzt 2,99 € unter http://dhl-paket-zoll.top sonst Rücksendung.',
    sampleSafe: 'Hallo, Ihre Bestellung #4920 wurde versandt! Den Status sehen Sie jederzeit in Ihrem offiziellen Amazon-Konto.'
  },
  fr: {
    tagline: 'Vérifiez liens, SMS, offres d’emploi et annonces avant de cliquer ou payer',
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
    proKey: 'Clé ATOL Pro',
    proHint: 'Gratuit : 20 analyses/jour. Entrez une clé ATOL SHIELD pour plus de crédits.',
    save: 'Enregistrer',
    getPro: 'Obtenir une clé',
    cats: { links: 'Lien / URL', messages: 'SMS / Chat', jobs: 'Emploi', marketplace: 'Achat / Vente', business: 'Facture / Pro' },
    sampleScam: 'URGENT : Votre colis #88412 est bloqué. Réglez 2,99 € sur http://colissimo-suivi-frais.top avant retour à l’expéditeur.',
    sampleSafe: 'Bonjour, votre commande #4920 a été expédiée. Suivez-la à tout moment depuis votre espace client officiel.'
  },
    es: {
    tagline: 'Verifica enlaces, SMS, empleos y ofertas antes de hacer clic o pagar',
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
    proKey: 'Clave ATOL Pro',
    proHint: 'Gratis: 20 análisis/día. Ingresa una clave ATOL SHIELD para ampliar límites.',
    save: 'Guardar',
    getPro: 'Obtener clave',
    cats: { links: 'Enlace / URL', messages: 'SMS / Chat', jobs: 'Empleo', marketplace: 'Compra / Venta', business: 'Factura / Empresa' },
    sampleScam: 'URGENTE: Su paquete #88412 está retenido. Pague 2,99 € en http://correos-envio-tasa.top o será devuelto hoy.',
    sampleSafe: 'Hola, tu pedido #4920 ha sido enviado. Puedes seguirlo en cualquier momento desde tu cuenta oficial de Amazon.'
  },
  it: {
    tagline: 'Controlla link, SMS, offerte di lavoro e annunci prima di cliccare o pagare',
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
    proKey: 'Chiave ATOL Pro',
    proHint: 'Gratis: 20 controlli/giorno. Inserisci una chiave ATOL SHIELD per limiti maggiori.',
    save: 'Salva',
    getPro: 'Ottieni chiave',
    cats: { links: 'Link / URL', messages: 'SMS / Chat', jobs: 'Lavoro', marketplace: 'Acquisti / Usato', business: 'Fattura / Azienda' },
    sampleScam: 'URGENTE: Il tuo pacco #88412 è bloccato. Paga 2,99 € su http://poste-consegna-tassa.top per evitare il reso.',
    sampleSafe: 'Ciao, il tuo ordine #4920 è stato spedito! Puoi tracciarlo in qualsiasi momento dal tuo account ufficiale Amazon.'
  },
  ja: {
    tagline: 'クリックや支払いの前に、不審なリンク・SMS・求人・取引をAIで即チェック',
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
    proKey: 'ATOL Pro キー',
    proHint: '無料枠：1日20回まで。ATOL SHIELDキー入力で上限を拡張できます。',
    save: '保存',
    getPro: 'キーを取得',
    cats: { links: 'リンク / URL', messages: 'SMS / チャット', jobs: '求人', marketplace: 'フリマ / 売買', business: '請求書 / 法人' },
    sampleScam: '【緊急】お荷物#88412は保管中です。本日中に http://yamato-delivery-check.top より手数料300円をお支払いください。',
    sampleSafe: 'ご注文番号#4920の商品を発送いたしました。配送状況は公式アプリ内の注文履歴からいつでもご確認いただけます。'
  },
  zh: {
    tagline: '点击或付款前，一键检测可疑链接、短信、招聘与二手交易骗局',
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
    proKey: 'ATOL Pro 密钥',
    proHint: '免费版每天20次。输入 ATOL SHIELD 密钥可解锁更高额度。',
    save: '保存',
    getPro: '获取密钥',
    cats: { links: '链接 / 网址', messages: '短信 / 聊天', jobs: '招聘求职', marketplace: '二手交易', business: '账单 / 商务' },
    sampleScam: '【紧急通知】您的包裹#88412因地址异常被扣留，请立即点击 http://sf-express-verify.top 支付2.99元清关费。',
    sampleSafe: '您好，您的订单#4920已发货！您随时可以打开官方购物App在“我的订单”中查看最新物流进度。'
  },
  ko: {
    tagline: '클릭하거나 결제하기 전에 의심스러운 링크, 문자, 채용, 중고거래를 확인하세요',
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
    proKey: 'ATOL Pro 키',
    proHint: '무료: 하루 20회. ATOL SHIELD 키를 입력하면 한도가 늘어납니다.',
    save: '저장',
    getPro: '키 발급받기',
    cats: { links: '링크 / URL', messages: '문자 / 채팅', jobs: '채용 제안', marketplace: '중고거래', business: '청구서 / 비즈니스' },
    sampleScam: '[긴급] 고객님 택배(#88412)가 주소 오류로 보류되었습니다. 지금 http://cj-delivery-confirm.top 에서 수수료를 결제하세요.',
    sampleSafe: '안녕하세요, 주문하신 상품(#4920)이 발송되었습니다. 공식 앱의 주문 내역에서 언제든 배송 현황을 확인하실 수 있습니다.'
  },
  th: {
    tagline: 'ตรวจสอบลิงก์ SMS งาน และซื้อขายออนไลน์ก่อนคลิกหรือโอนเงิน',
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
    proKey: 'คีย์ ATOL Pro',
    proHint: 'ฟรี: 20 ครั้ง/วัน ใส่คีย์ ATOL SHIELD เพื่อเพิ่มโควตาการใช้งาน',
    save: 'บันทึก',
    getPro: 'รับคีย์ Pro',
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
