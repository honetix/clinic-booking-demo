'use strict';
// Fictional sample data for the Toranj Clinic booking demo. No real people or places.
const services = [
  { id: 's1', cat: 'skin', fa: 'ویزیت و مشاوره‌ی پوست', en: 'Skin consultation', dur: 30, t: 850000, u: 35,
    dfa: 'معاینه‌ی پوست، بررسی سابقه و برنامه‌ی مراقبت شخصی.', den: 'Skin assessment, history review and a personal care plan.' },
  { id: 's2', cat: 'skin', fa: 'پاک‌سازی عمقی پوست', en: 'Deep cleansing facial', dur: 60, t: 2200000, u: 85,
    dfa: 'پاک‌سازی، لایه‌برداری ملایم و آبرسانی با محصولات پزشکی.', den: 'Cleansing, gentle exfoliation and hydration with medical-grade products.' },
  { id: 's3', cat: 'dental', fa: 'معاینه و جرم‌گیری دندان', en: 'Dental check-up & cleaning', dur: 45, t: 1600000, u: 60,
    dfa: 'معاینه‌ی کامل، جرم‌گیری و پالیش.', den: 'Full examination, scaling and polish.' },
  { id: 's4', cat: 'dental', fa: 'مشاوره‌ی سفیدکردن دندان', en: 'Teeth whitening consultation', dur: 30, t: 900000, u: 35,
    dfa: 'بررسی رنگ دندان و انتخاب روش مناسب سفیدکردن.', den: 'Shade assessment and choosing the right whitening option.' },
  { id: 's5', cat: 'physio', fa: 'جلسه‌ی فیزیوتراپی', en: 'Physiotherapy session', dur: 60, t: 1300000, u: 50,
    dfa: 'ارزیابی حرکتی، درمان دستی و تمرین‌های اصلاحی.', den: 'Movement assessment, manual therapy and corrective exercise.' },
  { id: 's6', cat: 'nutrition', fa: 'مشاوره‌ی تغذیه و رژیم', en: 'Nutrition & diet plan', dur: 45, t: 1100000, u: 45,
    dfa: 'آنالیز ترکیب بدن و برنامه‌ی غذایی متناسب با هدف شما.', den: 'Body composition analysis and a meal plan built around your goals.' },
];
const cats = { skin: ['پوست و زیبایی', 'Skin & aesthetics'], dental: ['دندان‌پزشکی', 'Dental'], physio: ['فیزیوتراپی', 'Physiotherapy'], nutrition: ['تغذیه', 'Nutrition'] };

const staff = [
  { id: 'd1', fa: 'دکتر لیلا فراهانی', en: 'Dr. Leila Farahani', tfa: 'متخصص پوست', ten: 'Dermatologist', ini: ['ل‌ف', 'LF'], color: '#2e6b5e', svc: ['s1', 's2'] },
  { id: 'd2', fa: 'دکتر سیما کاردان', en: 'Dr. Sima Kardan', tfa: 'پزشک زیبایی', ten: 'Aesthetic physician', ini: ['س‌ک', 'SK'], color: '#a0603a', svc: ['s1', 's2'] },
  { id: 'd3', fa: 'دکتر کیان صادقی', en: 'Dr. Kian Sadeghi', tfa: 'دندان‌پزشک', ten: 'Dentist', ini: ['ک‌ص', 'KS'], color: '#3b5f8a', svc: ['s3', 's4'] },
  { id: 'd4', fa: 'بهار موسوی', en: 'Bahar Mousavi', tfa: 'فیزیوتراپیست', ten: 'Physiotherapist', ini: ['ب‌م', 'BM'], color: '#7a5a8c', svc: ['s5'] },
  { id: 'd5', fa: 'دکتر امید رهبر', en: 'Dr. Omid Rahbar', tfa: 'متخصص تغذیه', ten: 'Nutritionist', ini: ['ا‌ر', 'OR'], color: '#6d7a32', svc: ['s6'] },
];

// Weekday keys follow JS getUTCDay(): 0=Sun … 6=Sat. Friday (5) is the clinic's weekly closure.
const H = (s, e, bs = 13 * 60, be = 14 * 60) => ({ s: s * 60, e: e * 60, bs, be });
const defaultHours = {
  d1: { 6: H(9, 17), 0: H(9, 17), 1: H(9, 17), 2: H(9, 17), 3: H(9, 17), 4: H(9, 13, 0, 0) },
  d2: { 6: H(12, 20, 16 * 60, 16 * 60 + 30), 1: H(12, 20, 16 * 60, 16 * 60 + 30), 3: H(12, 20, 16 * 60, 16 * 60 + 30), 4: H(9, 13, 0, 0) },
  d3: { 6: H(9, 17), 0: H(9, 17), 1: H(9, 17), 2: H(9, 17), 3: H(9, 17) },
  d4: { 6: H(10, 18), 0: H(10, 18), 2: H(10, 18), 3: H(10, 18), 4: H(10, 14, 0, 0) },
  d5: { 0: H(10, 16), 2: H(10, 16), 4: H(9, 13, 0, 0) },
};

const clinic = {
  fa: { name: 'کلینیک ترنج', addr: 'تهران، خیابان نمونه، پلاک ۱۲ (نشانی ساختگی)' },
  en: { name: 'Toranj Clinic', addr: 'No. 12, Sample Street, Tehran (fictional address)' },
  phone: '021-0000-0000',
};

const firstNames = [['مریم', 'Maryam'], ['امیر', 'Amir'], ['الهام', 'Elham'], ['رضا', 'Reza'], ['نگار', 'Negar'], ['سینا', 'Sina'], ['یاسمن', 'Yasaman'], ['حامد', 'Hamed'], ['پریا', 'Parya'], ['فرهاد', 'Farhad'], ['ترانه', 'Taraneh'], ['آرین', 'Arian']];
const lastNames = [['کیانی', 'Kiani'], ['صدری', 'Sadri'], ['نوروزی', 'Nowruzi'], ['افشار', 'Afshar'], ['رستگار', 'Rastegar'], ['بهمنی', 'Bahmani'], ['سپهری', 'Sepehri'], ['تهرانی', 'Tehrani']];

module.exports = { services, cats, staff, defaultHours, clinic, firstNames, lastNames };
