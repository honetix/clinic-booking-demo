/* Toranj Clinic — demo appointment booking + admin (vanilla JS SPA). Fictional clinic & data. */
(function () {
  'use strict';
  const C = window.Core, I = C.icons, esc = C.esc, $ = C.$, $$ = C.$$;
  const st = C.store('toranj');
  let lang = st.get('lang', 'fa');
  let token = st.get('admin', null);
  let META = null;

  const T = {
    fa: {
      brand: 'ترنج', sub: 'کلینیک تخصصی', ribbon: 'سامانه‌ی نوبت‌دهی نمایشی با داده‌های ساختگی', ribbonAdmin: 'پنل پذیرش',
      nav_book: 'گرفتن نوبت', nav_services: 'خدمات', nav_team: 'پزشکان', nav_manage: 'مدیریت نوبت', nav_admin: 'پنل پذیرش', theme: 'تغییر پوسته', menu: 'منو', home: 'خانه',
      hero_eyebrow: 'نوبت‌دهی آنلاین، بدون تماس و انتظار', hero_title: 'وقت ملاقات‌تان را در کمتر از یک دقیقه رزرو کنید', hero_lead: 'خدمت و پزشک را انتخاب کنید، روز و ساعت خالی را از تقویم ببینید و کد پیگیری بگیرید. یادآوری پیش از نوبت هم برایتان فرستاده می‌شود.',
      book_now: 'گرفتن نوبت', manage_cta: 'جابه‌جایی یا لغو نوبت', trust1: 'تقویم شمسی', trust2: 'یادآوری پیامکی و تلگرامی', trust3: 'لغو و جابه‌جایی با کد',
      services: 'خدمات کلینیک', team: 'پزشکان و درمانگران', min: 'دقیقه', from_price: 'هزینه', book_this: 'رزرو', hours_title: 'ساعات کاری', hours_text: 'شنبه تا چهارشنبه ۹ تا ۲۰ · پنجشنبه ۹ تا ۱۴ · جمعه تعطیل',
      addr_title: 'نشانی', contact_title: 'تماس', step1: 'خدمت', step2: 'پزشک', step3: 'روز و ساعت', step4: 'مشخصات', choose_service: 'چه خدمتی لازم دارید؟', choose_staff: 'با چه کسی؟',
      any_staff: 'اولین نوبت خالی', any_staff_d: 'هر پزشکی که زودتر وقت دارد', choose_time: 'روز و ساعت را انتخاب کنید', no_slots: 'برای این روز نوبت خالی نیست. روز دیگری را امتحان کنید.', pick_day: 'یک روز از تقویم انتخاب کنید.',
      morning: 'صبح', afternoon: 'بعدازظهر', evening: 'عصر', available: 'نوبت خالی', today: 'امروز', holiday: 'تعطیل', your_details: 'مشخصات شما', full_name: 'نام و نام خانوادگی', mobile: 'شماره موبایل',
      note: 'توضیح برای پزشک (اختیاری)', confirm_booking: 'ثبت نهایی نوبت', next: 'ادامه', back: 'بازگشت', summary: 'خلاصه‌ی نوبت', with: 'با', at: 'ساعت', duration: 'مدت', fee: 'هزینه', pay_at_clinic: 'پرداخت در محل کلینیک',
      err_name: 'نام را کامل وارد کنید', err_phone: 'شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود', slot_taken: 'این ساعت همین حالا رزرو شد. لطفاً ساعت دیگری انتخاب کنید.', error: 'خطایی رخ داد. دوباره تلاش کنید.', rate: 'درخواست‌ها زیاد است؛ کمی بعد امتحان کنید.',
      booked: 'نوبت شما ثبت شد', booked_d: 'کد پیگیری را نگه دارید؛ برای جابه‌جایی یا لغو نوبت لازم است.', code: 'کد پیگیری', add_cal: 'افزودن به تقویم', manage: 'مدیریت این نوبت', new_booking: 'نوبت جدید',
      reminder_title: 'یادآوری نوبت', simulated: 'شبیه‌سازی‌شده', sim_note: 'در نسخه‌ی واقعی این پیام ۲۴ ساعت پیش از نوبت با پیامک یا ربات تلگرام فرستاده می‌شود. در این نسخه‌ی نمایشی هیچ پیامی واقعاً ارسال نمی‌شود.', sms: 'پیامک', telegram: 'تلگرام',
      sched_send: 'زمان ارسال', manage_title: 'مدیریت نوبت', manage_d: 'کد پیگیری و شماره موبایلی را که هنگام رزرو وارد کردید بنویسید.', find: 'نمایش نوبت', not_found: 'نوبتی با این مشخصات پیدا نشد.',
      cancel_booking: 'لغو نوبت', reschedule: 'تغییر زمان', confirm_cancel: 'این نوبت لغو شود؟ این کار قابل بازگشت نیست.', yes_cancel: 'بله، لغو شود', keep: 'منصرف شدم', cancelled_ok: 'نوبت لغو شد', resched_ok: 'زمان نوبت تغییر کرد',
      new_time: 'زمان جدید را انتخاب کنید', save_new_time: 'ثبت زمان جدید', status: 'وضعیت', st_confirmed: 'تأییدشده', st_cancelled: 'لغوشده', st_completed: 'انجام‌شده', st_no_show: 'مراجعه نکرد', st_rescheduled: 'زمان تغییر کرد',
      recent: 'نوبت‌های این دستگاه', history: 'تاریخچه', not_active: 'این نوبت دیگر فعال نیست.',
      admin_login: 'ورود به پنل پذیرش', demo_creds: 'اطلاعات ورود نمایشی (عمومی)', user: 'نام کاربری', pass: 'رمز عبور', login: 'ورود', fill: 'پر کردن خودکار', bad_login: 'نام کاربری یا رمز عبور اشتباه است',
      a_schedule: 'برنامه‌ی روز', a_bookings: 'نوبت‌ها', a_hours: 'ساعات کاری', a_holidays: 'تعطیلات', a_reminders: 'یادآوری‌ها', a_stats: 'آمار', view_site: 'دیدن سایت', reset: 'بازنشانی داده‌ها', logout: 'خروج',
      k_today: 'نوبت‌های امروز', k_upcoming: 'نوبت‌های آینده', k_util: 'پر بودن ظرفیت امروز', k_cancel: 'نرخ لغو (۷ روز)', k_done: 'انجام‌شده (۷ روز)', k_rev: 'درآمد ۷ روز', k_noshow: 'عدم مراجعه (۷ روز)',
      prev_day: 'روز قبل', next_day: 'روز بعد', go_today: 'امروز', no_appts: 'نوبتی ثبت نشده', closed: 'تعطیل', mark: 'تغییر وضعیت', saved: 'ذخیره شد', save: 'ذخیره', all: 'همه', search: 'جستجوی کد، نام یا موبایل…',
      all_staff: 'همه‌ی پزشکان', upcoming_only: 'آینده', past_only: 'گذشته', date: 'تاریخ', time: 'ساعت', patient: 'مراجع', service: 'خدمت', staff: 'پزشک', source: 'منبع', online: 'آنلاین', phone_src: 'تلفنی',
      open: 'باز', start: 'شروع', end: 'پایان', brk: 'استراحت', hours_hint: 'تغییر ساعت‌ها بلافاصله روی نوبت‌های قابل رزرو در سایت اثر می‌گذارد.', hours_saved: 'ساعات کاری ذخیره شد', bad_hours: 'ساعت پایان باید بعد از شروع باشد',
      add_holiday: 'افزودن تعطیلی', hol_label_fa: 'عنوان فارسی', hol_label_en: 'عنوان انگلیسی', remove: 'حذف', hol_added: 'تعطیلی اضافه شد', hol_affected: (n) => `${C.faDigits(n)} نوبت تأییدشده در این روز هست؛ با مراجعان تماس بگیرید.`, pick_date: 'تاریخ را از تقویم انتخاب کنید',
      no_holidays: 'تعطیلی ثبت نشده', rem_hint: 'صف پیام‌های یادآوری که سامانه‌ی واقعی ۲۴ ساعت پیش از هر نوبت می‌فرستد. اینجا فقط نمایش داده می‌شوند و ارسال نمی‌شوند.', rem_sent: 'ارسال‌شده (شبیه‌سازی)', rem_queued: 'در صف',
      by_service: 'نوبت‌ها بر اساس خدمت (۴ هفته)', per_day: 'نوبت‌های روزانه', confirm_reset: 'همه‌ی داده‌های نمایشی به حالت اولیه برمی‌گردد. ادامه می‌دهید؟', reset_done: 'داده‌های نمایشی بازنشانی شد', cancel: 'انصراف',
      toman: 'تومان', footer_about: 'ترنج یک کلینیک خیالی است که برای نمایش یک سامانه‌ی کامل نوبت‌دهی آنلاین ساخته شده: تقویم شمسی، رزرو، لغو و جابه‌جایی، یادآوری و پنل پذیرش.',
      footer_demo: 'نمونه‌کار — داده‌ها هر شب ساعت ۴ بازنشانی می‌شوند', sms_text: (b) => `${b.clinic}\n${b.name} عزیز، یادآوری نوبت ${b.service} با ${b.staff}\n${b.date} ساعت ${b.time}\nکد پیگیری: ${b.code}\nلغو یا تغییر: ${b.url}`,
      details: 'جزئیات', patient_note: 'توضیح مراجع', notes_none: '—', select: 'انتخاب', weekday: 'روز هفته',
    },
    en: {
      brand: 'TORANJ', sub: 'Clinic', ribbon: 'Demo booking system with fictional data', ribbonAdmin: 'Reception panel',
      nav_book: 'Book', nav_services: 'Services', nav_team: 'Team', nav_manage: 'Manage booking', nav_admin: 'Reception', theme: 'Toggle theme', menu: 'Menu', home: 'Home',
      hero_eyebrow: 'Online booking — no calls, no waiting', hero_title: 'Book your appointment in under a minute', hero_lead: 'Pick a service and a specialist, see open times on the calendar and get a booking code. We send a reminder before your visit.',
      book_now: 'Book an appointment', manage_cta: 'Reschedule or cancel', trust1: 'Persian & Gregorian calendars', trust2: 'SMS & Telegram reminders', trust3: 'Change or cancel with a code',
      services: 'Clinic services', team: 'Our specialists', min: 'min', from_price: 'Fee', book_this: 'Book', hours_title: 'Opening hours', hours_text: 'Sat–Wed 9:00–20:00 · Thu 9:00–14:00 · Fri closed',
      addr_title: 'Address', contact_title: 'Contact', step1: 'Service', step2: 'Specialist', step3: 'Date & time', step4: 'Your details', choose_service: 'What do you need?', choose_staff: 'Who would you like to see?',
      any_staff: 'First available', any_staff_d: 'Whoever has the earliest opening', choose_time: 'Choose a day and time', no_slots: 'No openings on this day. Try another date.', pick_day: 'Pick a day on the calendar.',
      morning: 'Morning', afternoon: 'Afternoon', evening: 'Evening', available: 'Openings', today: 'Today', holiday: 'Closed', your_details: 'Your details', full_name: 'Full name', mobile: 'Mobile number',
      note: 'Note for the clinician (optional)', confirm_booking: 'Confirm booking', next: 'Continue', back: 'Back', summary: 'Booking summary', with: 'with', at: 'at', duration: 'Duration', fee: 'Fee', pay_at_clinic: 'Pay at the clinic',
      err_name: 'Please enter your full name', err_phone: 'Mobile must be 11 digits starting with 09', slot_taken: 'That time was just taken. Please choose another.', error: 'Something went wrong. Please try again.', rate: 'Too many requests — please try again shortly.',
      booked: 'Your appointment is booked', booked_d: 'Keep your booking code — you need it to reschedule or cancel.', code: 'Booking code', add_cal: 'Add to calendar', manage: 'Manage this booking', new_booking: 'New booking',
      reminder_title: 'Appointment reminder', simulated: 'Simulated', sim_note: 'In production this message is sent by SMS or Telegram bot 24 hours before the visit. In this demo nothing is actually sent.', sms: 'SMS', telegram: 'Telegram',
      sched_send: 'Scheduled for', manage_title: 'Manage your booking', manage_d: 'Enter your booking code and the mobile number you booked with.', find: 'Find booking', not_found: 'No booking matches those details.',
      cancel_booking: 'Cancel booking', reschedule: 'Reschedule', confirm_cancel: 'Cancel this appointment? This cannot be undone.', yes_cancel: 'Yes, cancel it', keep: 'Keep it', cancelled_ok: 'Booking cancelled', resched_ok: 'Appointment rescheduled',
      new_time: 'Choose a new time', save_new_time: 'Save new time', status: 'Status', st_confirmed: 'Confirmed', st_cancelled: 'Cancelled', st_completed: 'Completed', st_no_show: 'No-show', st_rescheduled: 'Rescheduled',
      recent: 'Bookings on this device', history: 'History', not_active: 'This booking is no longer active.',
      admin_login: 'Reception sign in', demo_creds: 'Demo credentials (public)', user: 'Username', pass: 'Password', login: 'Sign in', fill: 'Autofill', bad_login: 'Wrong username or password',
      a_schedule: 'Day schedule', a_bookings: 'Bookings', a_hours: 'Working hours', a_holidays: 'Holidays', a_reminders: 'Reminders', a_stats: 'Statistics', view_site: 'View site', reset: 'Reset demo data', logout: 'Sign out',
      k_today: 'Appointments today', k_upcoming: 'Upcoming', k_util: 'Capacity used today', k_cancel: 'Cancellation rate (7d)', k_done: 'Completed (7d)', k_rev: 'Revenue (7d)', k_noshow: 'No-shows (7d)',
      prev_day: 'Previous day', next_day: 'Next day', go_today: 'Today', no_appts: 'No appointments', closed: 'Closed', mark: 'Set status', saved: 'Saved', save: 'Save', all: 'All', search: 'Search code, name or mobile…',
      all_staff: 'All specialists', upcoming_only: 'Upcoming', past_only: 'Past', date: 'Date', time: 'Time', patient: 'Patient', service: 'Service', staff: 'Specialist', source: 'Source', online: 'Online', phone_src: 'Phone',
      open: 'Open', start: 'Start', end: 'End', brk: 'Break', hours_hint: 'Changes apply immediately to the bookable times on the public site.', hours_saved: 'Working hours saved', bad_hours: 'End time must be after start time',
      add_holiday: 'Add closure', hol_label_fa: 'Label (Persian)', hol_label_en: 'Label (English)', remove: 'Remove', hol_added: 'Closure added', hol_affected: (n) => `${n} confirmed appointment(s) fall on this day — contact those patients.`, pick_date: 'Pick a date on the calendar',
      no_holidays: 'No closures yet', rem_hint: 'The reminder queue a live system would send 24 hours before each visit. Shown here only — nothing is sent.', rem_sent: 'Sent (simulated)', rem_queued: 'Queued',
      by_service: 'Bookings by service (4 weeks)', per_day: 'Appointments per day', confirm_reset: 'All demo data will return to its initial state. Continue?', reset_done: 'Demo data reset', cancel: 'Cancel',
      toman: 'Toman', footer_about: 'Toranj is a fictional clinic built to showcase a complete online booking system: Persian calendar, booking, cancel & reschedule, reminders and a reception panel.',
      footer_demo: 'Portfolio demo — data resets nightly at 4 am Tehran time', sms_text: (b) => `${b.clinic}\nHi ${b.name}, a reminder of your ${b.service} appointment with ${b.staff}\n${b.date} at ${b.time}\nBooking code: ${b.code}\nChange or cancel: ${b.url}`,
      details: 'Details', patient_note: 'Patient note', notes_none: '—', select: 'Select', weekday: 'Weekday',
    },
  };
  const t = (k, ...a) => { const v = T[lang][k]; return typeof v === 'function' ? v(...a) : (v ?? k); };
  const D = (s) => C.digits(s, lang);
  const N = (n) => C.num(n, lang);
  const ic = (name, style = 'vertical-align:-4px') => I[name].replace('<svg', `<svg style="${style}"`);
  const svc = (id) => META.services.find(s => s.id === id);
  const stf = (id) => META.staff.find(s => s.id === id);
  const nm = (o) => o[lang];
  const fee = (s) => lang === 'fa' ? `${N(s.t)} <small>${t('toman')}</small>` : `$${s.u}`;
  const feeTxt = (s) => lang === 'fa' ? `${N(s.t)} ${t('toman')}` : `$${s.u}`;
  const hm = (m) => C.hm(m, lang);
  const day = (iso, o) => C.fmtDay(iso, lang, o);
  const avatar = (s, cls = '') => `<span class="avatar ${cls}" style="background:${s.color}" aria-hidden="true">${s.ini[lang === 'fa' ? 0 : 1]}</span>`;
  const pill = (s) => { const k = { confirmed: 'info', completed: 'ok', cancelled: 'err', no_show: 'warn', rescheduled: '' }[s]; return `<span class="pill ${k}">${t('st_' + s)}</span>`; };
  const siteUrl = () => location.origin + '/#/manage';

  const logo = () => `<a class="logo" href="#/" aria-label="${t('brand')} — ${t('home')}">
    <svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="12" fill="var(--accent)"/><path d="M20 8c6 5.4 8.6 9.4 8.6 14a8.6 8.6 0 0 1-17.2 0C11.4 17.4 14 13.4 20 8Z" fill="none" stroke="var(--accent-ink)" stroke-width="2.1"/><path d="M20 17.5c2.3 2 3.3 3.6 3.3 5.3a3.3 3.3 0 0 1-6.6 0c0-1.7 1-3.3 3.3-5.3Z" fill="var(--apricot)"/></svg>
    <span class="wm"><b>${t('brand')}</b><span>${t('sub')}</span></span></a>`;

  function applyLang() { document.documentElement.lang = lang; document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr'; document.title = lang === 'fa' ? 'کلینیک ترنج — نوبت‌دهی آنلاین (نمایشی)' : 'Toranj Clinic — online booking demo'; }
  function applyTheme(th) { document.documentElement.dataset.theme = th; st.set('theme', th); $('meta[name=theme-color]').content = th === 'dark' ? '#0d1412' : '#f4f3ee'; }
  const curTheme = () => document.documentElement.dataset.theme || 'light';
  async function loadMeta(force) { if (!META || force) META = await C.api('/api/meta'); }

  function shell(isAdmin) {
    return `<div class="ribbon">${esc(t('ribbon'))}${isAdmin ? '' : ` · <a href="#/admin">${t('ribbonAdmin')}</a>`}</div>
    <header class="hdr"><div class="wrap">
      <button class="icon-btn only-mobile" data-act="menu" aria-label="${t('menu')}">${I.menu}</button>
      ${logo()}
      <nav aria-label="main"><a href="#/book" data-nav="book">${t('nav_book')}</a><a href="#/?s=services" data-nav="services">${t('nav_services')}</a><a href="#/?s=team" data-nav="team">${t('nav_team')}</a><a href="#/manage" data-nav="manage">${t('nav_manage')}</a><a href="#/admin" data-nav="admin">${t('nav_admin')}</a></nav>
      <span class="spacer"></span>
      <button class="lang-btn" data-act="lang" aria-label="Language">${lang === 'fa' ? 'EN' : 'فا'}</button>
      <button class="icon-btn" data-act="theme" aria-label="${t('theme')}">${curTheme() === 'dark' ? I.sun : I.moon}</button>
      ${isAdmin ? '' : `<a class="btn sm accent" href="#/book" style="height:38px">${I.calendar}<span class="hide-xs">${t('nav_book')}</span></a>`}
    </div></header>
    <main id="main" tabindex="-1"></main>
    ${isAdmin ? '' : `<footer class="ftr"><div class="wrap"><div class="cols">
      <div class="stack">${logo()}<p>${t('footer_about')}</p></div>
      <div><h4>${t('hours_title')}</h4><p>${t('hours_text')}</p><h4 style="margin-top:14px">${t('addr_title')}</h4><p>${esc(META.clinic[lang].addr)}</p></div>
      <div><h4>${lang === 'fa' ? 'دسترسی سریع' : 'Quick links'}</h4><ul><li><a href="#/book">${t('nav_book')}</a></li><li><a href="#/manage">${t('nav_manage')}</a></li><li><a href="#/admin">${t('nav_admin')}</a></li></ul></div>
    </div><p class="tiny" style="margin-top:26px">© ${lang === 'fa' ? '۱۴۰۵' : '2026'} ${esc(META.clinic[lang].name)} · ${t('footer_demo')}</p></div></footer>`}`;
  }

  function openMenu() {
    C.modal(`<div class="modal-head">${logo()}<button class="icon-btn" data-close aria-label="close">${I.close}</button></div>
      <div class="drawer-links stack" style="gap:4px">
        <a class="btn accent" href="#/book" data-close>${I.calendar} ${t('nav_book')}</a>
        <a class="btn ghost" href="#/?s=services" data-close>${t('nav_services')}</a><a class="btn ghost" href="#/?s=team" data-close>${t('nav_team')}</a>
        <a class="btn ghost" href="#/manage" data-close>${t('nav_manage')}</a><a class="btn ghost" href="#/admin" data-close>${t('nav_admin')}</a></div>`);
  }

  // ---------- calendar ----------
  // Renders a month grid. fa → Solar Hijri (week starts Saturday); en → Gregorian (week starts Monday).
  function monthBounds(view) {
    if (lang === 'fa') {
      const len = C.jMonthLength(view.y, view.m);
      const g1 = C.toGregorian(view.y, view.m, 1), g2 = C.toGregorian(view.y, view.m, len);
      const iso = (g) => `${g.gy}-${String(g.gm).padStart(2, '0')}-${String(g.gd).padStart(2, '0')}`;
      return { first: iso(g1), last: iso(g2), len, title: `${C.J_MONTHS[view.m - 1]} ${C.faDigits(view.y)}` };
    }
    const len = new Date(Date.UTC(view.y, view.m, 0)).getUTCDate();
    const p = (n) => String(n).padStart(2, '0');
    return { first: `${view.y}-${p(view.m)}-01`, last: `${view.y}-${p(view.m)}-${p(len)}`, len, title: `${C.G_MONTHS[view.m - 1]} ${view.y}` };
  }
  function viewOf(iso) { const [y, m, d] = C.isoParts(iso); if (lang === 'fa') { const j = C.toJalali(y, m, d); return { y: j.jy, m: j.jm }; } return { y, m }; }
  function shiftView(v, n) { let m = v.m + n, y = v.y; while (m > 12) { m -= 12; y++; } while (m < 1) { m += 12; y--; } return { y, m }; }

  // opts: {view, selected, avail: {iso:count}|null, min, max, holidays:Set, onPick(iso), onNav(view), showCounts}
  function calendarHtml(o) {
    const b = monthBounds(o.view);
    const wdFirst = C.weekday(b.first);
    const offset = lang === 'fa' ? (wdFirst + 1) % 7 : (wdFirst + 6) % 7;
    const names = lang === 'fa' ? ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'] : ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
    const today = C.tehranToday();
    const canPrev = !o.min || b.first > o.min, canNext = !o.max || b.last < o.max;
    let cells = '';
    for (let i = 0; i < offset; i++) cells += '<span></span>';
    for (let d = 0; d < b.len; d++) {
      const iso = C.addDays(b.first, d);
      const inRange = (!o.min || iso >= o.min) && (!o.max || iso <= o.max);
      const hol = o.holidays && o.holidays.has(iso);
      const cnt = o.avail ? (o.avail[iso] || 0) : null;
      const enabled = inRange && (o.avail ? cnt > 0 : true);
      const cls = ['day', enabled && o.avail ? 'avail' : '', iso === o.selected ? 'on' : '', iso === today ? 'today' : '', hol ? 'hol' : ''].join(' ');
      const label = `${day(iso)}${hol ? ' — ' + t('holiday') : ''}${cnt ? ` — ${D(cnt)} ${t('available')}` : ''}`;
      cells += `<button type="button" class="${cls}" data-day="${iso}" ${enabled ? '' : 'disabled'} aria-label="${esc(label)}" ${iso === o.selected ? 'aria-pressed="true"' : ''}>${D(d + 1)}${o.showCounts && cnt ? `<small>${D(cnt)}</small>` : ''}</button>`;
    }
    const prevIc = lang === 'fa' ? I.back.replace('<svg', '<svg style="transform:scaleX(-1)"') : I.back;
    const nextIc = lang === 'fa' ? I.back : I.back.replace('<svg', '<svg style="transform:scaleX(-1)"');
    return `<div class="cal"><div class="cal-head"><button type="button" class="icon-btn" data-cal="-1" ${canPrev ? '' : 'disabled style="opacity:.3"'} aria-label="prev">${prevIc}</button><b>${b.title}</b><button type="button" class="icon-btn" data-cal="1" ${canNext ? '' : 'disabled style="opacity:.3"'} aria-label="next">${nextIc}</button></div>
      <div class="cal-grid">${names.map(n => `<span class="wd">${n}</span>`).join('')}${cells}</div>
      <div class="cal-legend">${o.avail ? `<span><i></i>${t('available')}</span>` : ''}<span><i class="t"></i>${t('today')}</span><span><i class="h"></i>${t('holiday')}</span></div></div>`;
  }
  // Mounts an interactive calendar into el; returns controller.
  function mountCalendar(el, o) {
    const draw = async () => {
      if (o.service) {
        const b = monthBounds(o.view);
        const from = b.first < o.min ? o.min : b.first, to = b.last > o.max ? o.max : b.last;
        o.avail = {};
        if (from <= to) { try { const r = await C.api(`/api/availability?service=${o.service}&staff=${o.staff || 'any'}&from=${from}&to=${to}${o.ignore ? '&ignore=' + o.ignore : ''}`); o.avail = r.days; } catch { } }
      }
      el.innerHTML = calendarHtml(o);
    };
    el.onclick = (e) => {
      const nav = e.target.closest('[data-cal]'); if (nav && !nav.disabled) { o.view = shiftView(o.view, +nav.dataset.cal); draw(); return; }
      const d = e.target.closest('[data-day]'); if (d && !d.disabled) { o.selected = d.dataset.day; $$('.day', el).forEach(x => x.classList.toggle('on', x === d)); o.onPick && o.onPick(o.selected); }
    };
    draw();
    return { redraw: draw, o };
  }
  async function firstAvailableView(o) {
    // jump to the first month with an opening
    let v = viewOf(o.min);
    for (let i = 0; i < 3; i++) {
      const b = monthBounds(v); const from = b.first < o.min ? o.min : b.first, to = b.last > o.max ? o.max : b.last;
      if (from > to) break;
      const r = await C.api(`/api/availability?service=${o.service}&staff=${o.staff || 'any'}&from=${from}&to=${to}${o.ignore ? '&ignore=' + o.ignore : ''}`);
      const first = Object.keys(r.days).find(k => r.days[k] > 0);
      if (first) return { view: v, first };
      v = shiftView(v, 1);
    }
    return { view: viewOf(o.min), first: null };
  }
  function slotsHtml(slots, selected) {
    if (!slots.length) return `<div class="empty" style="padding:24px">${I.clock}<p>${t('no_slots')}</p></div>`;
    const groups = [['morning', s => s.start < 12 * 60], ['afternoon', s => s.start >= 12 * 60 && s.start < 16 * 60], ['evening', s => s.start >= 16 * 60]];
    return `<div class="slots">${groups.map(([k, f]) => { const l = slots.filter(f); return l.length ? `<div class="slot-group"><h4>${t(k)}</h4><div class="slot-list">${l.map(s => `<button type="button" class="slot ${s.start === selected ? 'on' : ''}" data-slot="${s.start}">${hm(s.start)}</button>`).join('')}</div></div>` : ''; }).join('')}</div>`;
  }

  // ---------- routing ----------
  function parseHash() { const h = location.hash.slice(1) || '/'; const [p, qs] = h.split('?'); return { parts: p.split('/').filter(Boolean), q: new URLSearchParams(qs || '') }; }
  let seqN = 0;
  async function render() {
    const seq = ++seqN;
    applyLang();
    const { parts, q } = parseHash();
    const isAdmin = parts[0] === 'admin';
    try { await loadMeta(true); } catch { }
    if (seq !== seqN) return;
    if (!META) { document.getElementById('app').innerHTML = `<div class="wrap empty">${t('error')}</div>`; return; }
    document.getElementById('app').innerHTML = shell(isAdmin);
    $$('.hdr nav a').forEach(a => a.classList.toggle('on', a.dataset.nav === (parts[0] || (q.get('s') || ''))));
    const main = $('#main');
    main.innerHTML = '<div class="loader"></div>';
    try {
      const v = isAdmin ? await adminView(parts.slice(1), q) : await publicView(parts, q);
      if (seq !== seqN) return;
      if (typeof v === 'string') main.innerHTML = v;
      if (!isAdmin && !parts[0] && q.get('s')) { const el = document.getElementById(q.get('s')); el && setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 60); }
    } catch (e) { console.error(e); main.innerHTML = `<div class="wrap empty">${t('error')}<br><br><button class="btn sm ghost" data-act="reload">${I.refresh} ${t('back')}</button></div>`; }
    main.classList.add('fade-in');
  }
  async function publicView(parts, q) {
    switch (parts[0] || '') {
      case '': return homeView();
      case 'book': return bookView(q);
      case 'booking': return confirmView(parts[1]);
      case 'manage': return manageView(q);
      default: return `<div class="wrap empty">404<br><br><a class="btn sm ghost" href="#/">${t('home')}</a></div>`;
    }
  }

  // ---------- public views ----------
  function svcCard(s, opts = {}) {
    const tag = opts.button ? 'button type="button"' : 'a';
    return `<${tag} class="svc ${opts.on ? 'on' : ''}" ${opts.button ? `data-svc="${s.id}"` : `href="#/book?service=${s.id}"`}>
      <div class="top"><h3>${esc(nm(s))}</h3><span class="cat-tag">${esc(META.cats[s.cat][lang === 'fa' ? 0 : 1])}</span></div>
      <p class="small muted">${esc(lang === 'fa' ? s.dfa : s.den)}</p>
      <div class="meta"><span>${ic('clock', '')} ${D(s.dur)} ${t('min')}</span><span>${fee(s)}</span>${opts.button ? '' : `<span style="margin-inline-start:auto;color:var(--accent);font-weight:700">${t('book_this')} ${lang === 'fa' ? '←' : '→'}</span>`}</div></${opts.button ? 'button' : 'a'}>`;
  }
  function homeView() {
    return `<div class="wrap">
      <section class="hero"><div class="in"><span class="eyebrow">${t('hero_eyebrow')}</span><h1>${t('hero_title')}</h1><p class="lead">${t('hero_lead')}</p>
        <div class="row wrap-row"><a class="btn accent" href="#/book">${I.calendar} ${t('book_now')}</a><a class="btn ghost" href="#/manage">${t('manage_cta')}</a></div>
        <div class="trust"><span>${I.calendar} ${t('trust1')}</span><span>${I.message} ${t('trust2')}</span><span>${I.refresh} ${t('trust3')}</span></div></div>
        <div class="media"><img src="/img/hero.webp" alt="" fetchpriority="high"></div></section>
      <section class="section" id="services"><div class="section-head"><h2>${t('services')}</h2></div><div class="svc-grid three">${META.services.map(s => svcCard(s)).join('')}</div></section>
      <section class="section" id="team"><div class="section-head"><h2>${t('team')}</h2></div><div class="team">${META.staff.map(s => `<a class="doc" href="#/book?staff=${s.id}&service=${s.svc[0]}">${avatar(s)}<div><b>${esc(nm(s))}</b><div class="small muted">${esc(lang === 'fa' ? s.tfa : s.ten)}</div></div></a>`).join('')}</div></section>
      <section class="section info-band">
        <div class="card">${I.clock}<div><h3>${t('hours_title')}</h3><p class="small muted">${t('hours_text')}</p></div></div>
        <div class="card">${I.home}<div><h3>${t('addr_title')}</h3><p class="small muted">${esc(META.clinic[lang].addr)}</p></div></div>
        <div class="card">${I.phone}<div><h3>${t('contact_title')}</h3><p class="small muted ltr">${D(META.clinic.phone)}</p></div></div>
      </section></div>`;
  }

  async function bookView(q) {
    const s = { service: q.get('service') || null, staff: q.get('staff') || null, date: null, start: null, step: 1 };
    if (s.service && !svc(s.service)) s.service = null;
    if (s.staff && (!stf(s.staff) || (s.service && !stf(s.staff).svc.includes(s.service)))) s.staff = null;
    if (s.service) s.step = s.staff ? 3 : 2;
    const saved = st.get('person', { name: '', phone: '' });
    const main = $('#main');
    main.innerHTML = `<div class="wrap"><h1 style="margin-top:26px">${t('nav_book')}</h1>
      <div class="stepper" id="stepper"></div><div class="book-layout"><section id="stepBox"></section><aside id="sumBox"></aside></div></div>`;
    const steps = ['step1', 'step2', 'step3', 'step4'];
    const drawStepper = () => { $('#stepper').innerHTML = steps.map((k, i) => `<button type="button" data-step="${i + 1}" class="${i + 1 < s.step ? 'done' : ''} ${i + 1 === s.step ? 'on' : ''}" ${i + 1 < s.step ? '' : 'disabled'}><i></i>${D(i + 1)}. ${t(k)}</button>`).join(''); };
    const drawSummary = () => {
      const sv = s.service && svc(s.service), sf = s.staff && s.staff !== 'any' && stf(s.staff);
      $('#sumBox').innerHTML = `<div class="card pad summary"><h3>${t('summary')}</h3>
        <div class="r">${I.tag}<span>${sv ? esc(nm(sv)) : '—'}</span></div>
        <div class="r">${I.user}<span>${sf ? esc(nm(sf)) : s.staff === 'any' ? t('any_staff') : '—'}</span></div>
        <div class="r">${I.calendar}<span>${s.date ? day(s.date) : '—'}</span></div>
        <div class="r">${I.clock}<span>${s.start != null ? hm(s.start) + (sv ? ` – ${hm(s.start + sv.dur)}` : '') : '—'}</span></div>
        ${sv ? `<hr class="sep"><div class="row between small"><span class="muted">${t('fee')}</span><b>${fee(sv)}</b></div><div class="tiny muted">${t('pay_at_clinic')}</div>` : ''}</div>`;
    };
    const go = (n) => { s.step = n; draw(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
    async function draw() {
      drawStepper(); drawSummary();
      const box = $('#stepBox');
      if (s.step === 1) {
        box.innerHTML = `<h2 style="margin-bottom:14px">${t('choose_service')}</h2><div class="svc-grid">${META.services.map(x => svcCard(x, { button: true, on: x.id === s.service })).join('')}</div>`;
      } else if (s.step === 2) {
        const sv = svc(s.service), people = META.staff.filter(p => p.svc.includes(sv.id));
        box.innerHTML = `<h2 style="margin-bottom:14px">${t('choose_staff')}</h2><div class="team" style="grid-template-columns:repeat(auto-fill,minmax(230px,1fr))">
          <button type="button" class="doc ${s.staff === 'any' ? 'on' : ''}" data-staff="any"><span class="avatar any">${I.clock}</span><div><b>${t('any_staff')}</b><div class="small muted">${t('any_staff_d')}</div></div></button>
          ${people.map(p => `<button type="button" class="doc ${s.staff === p.id ? 'on' : ''}" data-staff="${p.id}">${avatar(p)}<div><b>${esc(nm(p))}</b><div class="small muted">${esc(lang === 'fa' ? p.tfa : p.ten)}</div></div></button>`).join('')}</div>
          <div class="row" style="margin-top:18px"><button type="button" class="btn ghost sm" data-go="1">${t('back')}</button></div>`;
      } else if (s.step === 3) {
        box.innerHTML = `<h2 style="margin-bottom:14px">${t('choose_time')}</h2><div class="grid2" style="align-items:start"><div class="card pad" id="calBox"><div class="loader" style="margin:40px auto"></div></div><div class="card pad" id="slotBox"><p class="muted">${t('pick_day')}</p></div></div>
          <div class="row" style="margin-top:18px"><button type="button" class="btn ghost sm" data-go="2">${t('back')}</button><button type="button" class="btn accent" data-go="4" id="toDetails" ${s.start != null ? '' : 'disabled'}>${t('next')}</button></div>`;
        const today = META.today, max = C.addDays(today, META.horizon);
        const o = { service: s.service, staff: s.staff, min: today, max, selected: s.date, holidays: new Set(META.holidays.map(h => h.date)), showCounts: true,
          onPick: (iso) => { s.date = iso; s.start = null; drawSummary(); loadSlots(); $('#toDetails').disabled = true; } };
        if (s.date) o.view = viewOf(s.date); else { const f = await firstAvailableView(o); o.view = f.view; if (f.first) { s.date = f.first; o.selected = f.first; } }
        mountCalendar($('#calBox'), o);
        drawSummary();
        if (s.date) loadSlots();
      } else if (s.step === 4) {
        box.innerHTML = `<h2 style="margin-bottom:14px">${t('your_details')}</h2><form class="card pad stack" id="pf" novalidate>
          <label class="field" data-f="name"><span>${t('full_name')}</span><input class="input" name="name" autocomplete="name" maxlength="80" value="${esc(saved.name)}"><span class="err-msg">${t('err_name')}</span></label>
          <label class="field" data-f="phone"><span>${t('mobile')}</span><input class="input" name="phone" inputmode="tel" autocomplete="tel" dir="ltr" placeholder="09xxxxxxxxx" maxlength="14" value="${esc(saved.phone)}"><span class="err-msg">${t('err_phone')}</span></label>
          <label class="field"><span>${t('note')}</span><textarea class="input" name="note" maxlength="300"></textarea></label>
          <div class="row"><button type="button" class="btn ghost" data-go="3">${t('back')}</button><button class="btn accent" style="flex:1" id="confirmBtn">${I.check} ${t('confirm_booking')}</button></div></form>`;
        const f = $('#pf');
        f.addEventListener('input', (e) => { const fl = e.target.closest('.field'); fl && fl.classList.remove('err'); });
        f.addEventListener('submit', async (e) => {
          e.preventDefault();
          const name = f.name.value.trim(), phone = C.enDigits(f.phone.value).replace(/\D/g, '');
          let bad = false;
          if (name.length < 2) { $('[data-f=name]', f).classList.add('err'); bad = true; }
          if (!/^09\d{9}$/.test(phone)) { $('[data-f=phone]', f).classList.add('err'); bad = true; }
          if (bad) return;
          $('#confirmBtn').disabled = true;
          try {
            const r = await C.api('/api/bookings', { body: { service: s.service, staff: s.staff, date: s.date, start: s.start, name, phone, note: f.note.value, lang } });
            st.set('person', { name, phone });
            remember(r.code, phone);
            location.hash = '#/booking/' + r.code;
          } catch (err) {
            $('#confirmBtn').disabled = false;
            if (err.status === 409) { C.toast(t('slot_taken'), 'err'); s.start = null; go(3); }
            else if (err.status === 422 && err.data.fields) Object.keys(err.data.fields).forEach(k => $(`[data-f=${k}]`, f) && $(`[data-f=${k}]`, f).classList.add('err'));
            else C.toast(err.status === 429 ? t('rate') : t('error'), 'err');
          }
        });
      }
    }
    async function loadSlots() {
      const box = $('#slotBox'); box.innerHTML = '<div class="loader" style="margin:30px auto"></div>';
      const r = await C.api(`/api/slots?service=${s.service}&staff=${s.staff || 'any'}&date=${s.date}`);
      box.innerHTML = `<h3 style="margin-bottom:12px">${day(s.date)}</h3>${slotsHtml(r.slots, s.start)}`;
    }
    main.onclick = (e) => {
      const sv = e.target.closest('[data-svc]'); if (sv) { s.service = sv.dataset.svc; if (s.staff && s.staff !== 'any' && !stf(s.staff).svc.includes(s.service)) s.staff = null; s.date = null; s.start = null; go(2); }
      const sf = e.target.closest('[data-staff]'); if (sf) { s.staff = sf.dataset.staff; s.date = null; s.start = null; go(3); }
      const sl = e.target.closest('[data-slot]'); if (sl) { s.start = +sl.dataset.slot; $$('.slot').forEach(x => x.classList.toggle('on', x === sl)); drawSummary(); $('#toDetails').disabled = false; if (innerWidth < 980) $('#toDetails').scrollIntoView({ behavior: 'smooth', block: 'center' }); }
      const g = e.target.closest('[data-go]'); if (g && !g.disabled) go(+g.dataset.go);
      const stp = e.target.closest('[data-step]'); if (stp && !stp.disabled) go(+stp.dataset.step);
    };
    draw();
    return null;
  }

  function remember(code, phone) { const l = st.get('bookings', []).filter(b => b.code !== code); l.unshift({ code, phone }); st.set('bookings', l.slice(0, 8)); }
  const mine = (code) => st.get('bookings', []).find(b => b.code === code);

  function reminderText(b) {
    const sv = svc(b.service), sf = stf(b.staff), L2 = b.lang || lang;
    const prev = lang; lang = L2;
    const txt = t('sms_text', { clinic: META.clinic[L2].name, name: b.name, service: sv[L2], staff: sf[L2], date: day(b.date), time: hm(b.start), code: b.code, url: siteUrl().replace(/^https?:\/\//, '') });
    lang = prev; return txt;
  }
  function reminderSendAt(b) { return new Date(Date.parse(b.date + 'T00:00:00Z') + (b.start - 24 * 60) * 60000 - C.TEHRAN_MS); }

  function icsFor(b) {
    const sv = svc(b.service), sf = stf(b.staff);
    const toUtc = (min) => { const d = new Date(Date.parse(b.date + 'T00:00:00Z') + min * 60000 - C.TEHRAN_MS); return d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''); };
    const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Toranj Clinic Demo//EN', 'BEGIN:VEVENT', `UID:${b.code}@toranj-demo`, `DTSTAMP:${toUtc(0)}`, `DTSTART:${toUtc(b.start)}`, `DTEND:${toUtc(b.end)}`,
      `SUMMARY:${sv[lang]} — ${sf[lang]}`, `DESCRIPTION:${t('code')}: ${b.code}`, `LOCATION:${META.clinic[lang].addr}`, 'BEGIN:VALARM', 'TRIGGER:-PT2H', 'ACTION:DISPLAY', 'DESCRIPTION:Reminder', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'];
    return URL.createObjectURL(new Blob([lines.join('\r\n')], { type: 'text/calendar' }));
  }

  function bookingCard(b) {
    const sv = svc(b.service), sf = stf(b.staff);
    return `<div class="ticket"><div class="band"><span class="small" style="opacity:.85">${t('code')}</span><span class="code" id="bkCode">${esc(b.code)}</span></div>
      <div class="body"><div class="row between"><b>${esc(nm(sv))}</b>${pill(b.status)}</div>
        <div class="row">${avatar(sf, 'sm')}<span>${esc(nm(sf))} · <span class="muted small">${esc(lang === 'fa' ? sf.tfa : sf.ten)}</span></span></div>
        <div class="row">${ic('calendar', '')}<span>${day(b.date)}</span></div>
        <div class="row">${ic('clock', '')}<span>${hm(b.start)} – ${hm(b.end)} · ${D(sv.dur)} ${t('min')}</span></div>
        <div class="row">${ic('user', '')}<span>${esc(b.name)} · <span class="ltr">${D(b.phone)}</span></span></div></div>
      <div class="cut"></div><div class="body"><div class="row between small"><span class="muted">${t('fee')}</span><b>${fee(sv)}</b></div><div class="tiny muted">${t('pay_at_clinic')} · ${esc(META.clinic[lang].addr)}</div></div></div>`;
  }
  function reminderSim(b) {
    const txt = esc(reminderText(b)), at = reminderSendAt(b);
    const when = C.fmtDateTime(new Date(Math.max(at.getTime(), Date.now())).toISOString(), lang);
    return `<div class="sim"><div class="row between wrap-row"><h3>${ic('message')} ${t('reminder_title')}</h3><span class="test-badge">${t('simulated')}</span></div>
      <p class="small muted">${t('sim_note')}</p>
      <div class="sim-tabs seg" role="group"><button type="button" class="on" data-sim="sms">${t('sms')}</button><button type="button" data-sim="tg">${t('telegram')}</button></div>
      <div class="phone-mock"><div class="scr"><div class="from" id="simFrom">TORANJ · ${t('sms')}</div><div class="bubble sms" id="simBubble" dir="auto">${txt}<span class="tm">${t('sched_send')}: ${when}</span></div></div></div></div>`;
  }
  function bindSim(root) {
    root.addEventListener('click', (e) => {
      const b = e.target.closest('[data-sim]'); if (!b) return;
      $$('[data-sim]', root).forEach(x => x.classList.toggle('on', x === b));
      $('#simBubble', root).className = 'bubble ' + (b.dataset.sim === 'tg' ? 'tg' : 'sms');
      $('#simFrom', root).textContent = b.dataset.sim === 'tg' ? '@ToranjClinicBot · Telegram' : 'TORANJ · ' + t('sms');
    });
  }

  async function confirmView(code) {
    const m = mine(code);
    if (!m) { location.hash = '#/manage?code=' + encodeURIComponent(code || ''); return null; }
    let b; try { b = await C.api(`/api/bookings/${code}?phone=${m.phone}`); } catch { return `<div class="wrap empty">${t('not_found')}</div>`; }
    const main = $('#main');
    main.innerHTML = `<div class="wrap" style="max-width:1000px"><section class="stack" style="text-align:center;justify-items:center;margin:30px 0 24px">
      <div class="avatar" style="background:var(--accent-soft);color:var(--accent);width:70px;height:70px;border-radius:50%">${I.check.replace('<svg', '<svg style="width:34px;height:34px;stroke-width:2.4"')}</div>
      <h1>${t('booked')}</h1><p class="muted" style="max-width:520px">${t('booked_d')}</p></section>
      <div class="grid2" style="align-items:start">${bookingCard(b)}<div class="stack">${reminderSim(b)}
        <div class="row wrap-row"><a class="btn" id="icsBtn" download="toranj-${b.code}.ics" href="${icsFor(b)}">${I.download} ${t('add_cal')}</a><a class="btn ghost" href="#/manage?code=${b.code}">${t('manage')}</a><a class="btn ghost" href="#/book">${t('new_booking')}</a></div></div></div></div>`;
    bindSim(main);
    return null;
  }

  async function manageView(q) {
    const recent = st.get('bookings', []);
    const pre = recent.find(b => b.code === q.get('code'));
    const main = $('#main');
    main.innerHTML = `<div class="wrap" style="max-width:1000px"><h1 style="margin-top:26px">${t('manage_title')}</h1><p class="muted" style="margin-top:6px">${t('manage_d')}</p>
      <form id="mf" class="card pad grid2" style="margin-top:18px;align-items:end">
        <label class="field"><span>${t('code')}</span><input class="input" name="code" dir="ltr" placeholder="TR-XXXXX" value="${esc(q.get('code') || '')}" required></label>
        <label class="field"><span>${t('mobile')}</span><input class="input" name="phone" dir="ltr" inputmode="tel" placeholder="09xxxxxxxxx" value="${esc(pre ? pre.phone : '')}" required></label>
        <button class="btn accent" style="grid-column:1/-1">${t('find')}</button></form>
      ${recent.length ? `<div class="small muted" style="margin-top:14px;display:flex;gap:6px;flex-wrap:wrap;align-items:center">${t('recent')}: ${recent.map(b => `<button type="button" class="chip" style="height:30px;font-family:ui-monospace,monospace" data-recent="${b.code}">${b.code}</button>`).join('')}</div>` : ''}
      <div id="mres" style="margin-top:22px"></div></div>`;
    const f = $('#mf');
    const show = async () => {
      const code = C.enDigits(f.code.value).trim().toUpperCase(), phone = C.enDigits(f.phone.value).replace(/\D/g, '');
      let b; try { b = await C.api(`/api/bookings/${encodeURIComponent(code.startsWith('TR-') ? code : 'TR-' + code.replace(/^TR-?/, ''))}?phone=${phone}`); } catch { $('#mres').innerHTML = `<div class="empty">${t('not_found')}</div>`; return; }
      remember(b.code, phone);
      const active = b.status === 'confirmed' && (b.date > META.today || (b.date === META.today && b.start > META.nowMin));
      $('#mres').innerHTML = `<div class="grid2" style="align-items:start">${bookingCard(b)}<div class="stack">
        ${active ? `<div class="card pad stack"><div class="row wrap-row"><button class="btn accent" id="reschedBtn">${I.calendar} ${t('reschedule')}</button><button class="btn danger" id="cancelBtn">${t('cancel_booking')}</button></div><div id="reschedBox"></div></div>${reminderSim(b)}`
          : `<div class="card pad"><p class="muted">${t('not_active')}</p><a class="btn sm ghost" style="margin-top:12px" href="#/book?service=${b.service}">${t('new_booking')}</a></div>`}
        <div class="card pad stack"><h3>${t('history')}</h3>${b.history.map(h => `<div class="row between small">${pill(h.s)}<span class="muted">${C.fmtDateTime(h.t, lang)}</span></div>`).join('')}</div></div></div>`;
      if (active) bindSim($('#mres'));
      const cb = $('#cancelBtn'); cb && (cb.onclick = () => {
        const m = C.modal(`<h3>${t('cancel_booking')}</h3><p class="muted" style="margin-top:8px">${t('confirm_cancel')}</p><div class="row" style="margin-top:18px"><button class="btn danger" id="yes">${t('yes_cancel')}</button><button class="btn ghost" data-close>${t('keep')}</button></div>`);
        $('#yes', m.el).onclick = async () => { try { await C.api(`/api/bookings/${b.code}/cancel`, { body: { phone } }); C.toast(t('cancelled_ok')); } catch { C.toast(t('error'), 'err'); } m.close(); show(); };
      });
      const rb = $('#reschedBtn'); rb && (rb.onclick = () => reschedule(b, phone, show));
    };
    f.addEventListener('submit', (e) => { e.preventDefault(); show(); });
    main.addEventListener('click', (e) => { const r = e.target.closest('[data-recent]'); if (r) { const x = recent.find(y => y.code === r.dataset.recent); f.code.value = x.code; f.phone.value = x.phone; show(); } });
    if (q.get('code') && pre) show();
    return null;
  }

  function reschedule(b, phone, done) {
    const box = $('#reschedBox'); const st2 = { date: null, start: null };
    box.innerHTML = `<h3>${t('new_time')}</h3><div id="rcal"></div><div id="rslots"></div><button class="btn accent block" id="saveResched" disabled>${t('save_new_time')}</button>`;
    const o = { service: b.service, staff: b.staff, ignore: b.code, min: META.today, max: C.addDays(META.today, META.horizon), holidays: new Set(META.holidays.map(h => h.date)), view: viewOf(b.date), selected: null,
      onPick: async (iso) => { st2.date = iso; st2.start = null; $('#saveResched').disabled = true; const r = await C.api(`/api/slots?service=${b.service}&staff=${b.staff}&date=${iso}&ignore=${b.code}`); $('#rslots').innerHTML = `<h4 style="margin:10px 0">${day(iso)}</h4>` + slotsHtml(r.slots.filter(s => !(iso === b.date && s.start === b.start)), null); } };
    mountCalendar($('#rcal'), o);
    box.onclick = async (e) => {
      const sl = e.target.closest('[data-slot]'); if (sl) { st2.start = +sl.dataset.slot; $$('.slot', box).forEach(x => x.classList.toggle('on', x === sl)); $('#saveResched').disabled = false; }
      if (e.target.closest('#saveResched') && st2.start != null) {
        try { await C.api(`/api/bookings/${b.code}/reschedule`, { body: { phone, date: st2.date, start: st2.start, staff: b.staff } }); C.toast(t('resched_ok')); done(); }
        catch (err) { C.toast(err.status === 409 ? t('slot_taken') : t('error'), 'err'); }
      }
    };
    box.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // ---------- admin ----------
  const adminApi = (url, opts = {}) => C.api(url, { ...opts, token }).catch(e => { if (e.status === 401) { token = null; st.set('admin', null); render(); } throw e; });
  async function adminView(parts, q) {
    if (!token) return loginView();
    const tab = parts[0] || 'schedule';
    const tabs = [['schedule', 'calendar', 'a_schedule'], ['bookings', 'list', 'a_bookings'], ['hours', 'clock', 'a_hours'], ['holidays', 'tag', 'a_holidays'], ['reminders', 'message', 'a_reminders'], ['stats', 'chart', 'a_stats']];
    $('#main').innerHTML = `<div class="adm"><aside class="adm-side"><nav class="adm-tabs" aria-label="admin">
      ${tabs.map(([k, i, l]) => `<a href="#/admin/${k === 'schedule' ? '' : k}" class="${tab === k ? 'on' : ''}">${I[i]} ${t(l)}</a>`).join('')}
      <a href="#/">${I.home} ${t('view_site')}</a><button data-act="reset">${I.refresh} ${t('reset')}</button><button data-act="logout">${I.logout} ${t('logout')}</button></nav></aside>
      <section class="adm-main" id="admMain"><div class="loader"></div></section></div>`;
    const box = $('#admMain');
    try {
      if (tab === 'bookings') await bookingsAdmin(box, q);
      else if (tab === 'hours') await hoursAdmin(box);
      else if (tab === 'holidays') await holidaysAdmin(box);
      else if (tab === 'reminders') await remindersAdmin(box);
      else if (tab === 'stats') await statsAdmin(box);
      else await scheduleAdmin(box, q);
    } catch (e) { if (e.status !== 401) { console.error(e); box.innerHTML = `<div class="empty">${t('error')}</div>`; } }
    return null;
  }

  function loginView() {
    $('#main').innerHTML = `<div class="wrap"><form class="card pad stack login" id="lf"><div style="text-align:center;justify-items:center" class="stack">${logo()}<h2>${t('admin_login')}</h2></div>
      <div class="card" style="padding:14px 16px;background:var(--surface-2);border-style:dashed"><div class="row between" style="margin-bottom:6px"><b class="small">${t('demo_creds')}</b><button type="button" class="link small" id="fill">${t('fill')}</button></div>
        <div class="cred"><span class="muted">user</span><b>${META.adminHint.user}</b><span class="muted">pass</span><b>${META.adminHint.pass}</b></div></div>
      <label class="field"><span>${t('user')}</span><input class="input" name="user" autocomplete="username" dir="ltr" required></label>
      <label class="field"><span>${t('pass')}</span><input class="input" name="pass" type="password" autocomplete="current-password" dir="ltr" required></label>
      <p class="small" id="lerr" style="color:var(--err)" role="alert"></p><button class="btn block accent">${t('login')}</button></form></div>`;
    const f = $('#lf');
    $('#fill').onclick = () => { f.user.value = META.adminHint.user; f.pass.value = META.adminHint.pass; };
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      try { const r = await C.api('/api/admin/login', { body: { user: f.user.value.trim(), pass: f.pass.value } }); token = r.token; st.set('admin', token); render(); }
      catch (err) { $('#lerr').textContent = err.status === 429 ? t('rate') : t('bad_login'); }
    });
    return null;
  }

  function statusMenu(b) {
    const m = C.modal(`<div class="modal-head"><h3>${esc(b.name)}</h3><button class="icon-btn" data-close aria-label="close">${I.close}</button></div>
      <div class="stack"><div class="row wrap-row"><span class="code-box" style="font-size:16px">${b.code}</span>${pill(b.status)}</div>
      <div class="small">${esc(nm(svc(b.service)))} · ${esc(nm(stf(b.staff)))}<br>${day(b.date)} · ${hm(b.start)}–${hm(b.end)}<br><span class="ltr">${D(b.phone)}</span>${b.note ? `<br><span class="muted">${t('patient_note')}:</span> ${esc(b.note)}` : ''}</div>
      <hr class="sep"><b class="small">${t('mark')}</b><div class="row wrap-row">${['confirmed', 'completed', 'no_show', 'cancelled'].map(s => `<button class="btn xs ${s === b.status ? '' : 'ghost'}" data-set="${s}">${t('st_' + s)}</button>`).join('')}</div>
      <details class="small"><summary class="muted" style="cursor:pointer">${t('reminder_title')} · ${t('simulated')}</summary><div class="bubble sms" style="margin-top:8px" dir="auto">${esc(reminderText(b))}</div></details></div>`);
    return new Promise((res) => {
      m.el.addEventListener('click', async (e) => {
        const s = e.target.closest('[data-set]'); if (!s) return;
        try { await adminApi(`/api/admin/bookings/${b.code}/status`, { body: { status: s.dataset.set } }); C.toast(t('saved')); m.close(); res(true); }
        catch (err) { C.toast(err.status === 409 ? t('slot_taken') : t('error'), 'err'); }
      });
    });
  }

  async function scheduleAdmin(box, q) {
    const date = q.get('date') || META.today;
    const [stats, r] = await Promise.all([adminApi('/api/admin/stats'), adminApi('/api/admin/bookings?date=' + date + '&order=asc')]);
    const hol = META.holidays.find(h => h.date === date);
    const wd = C.weekday(date);
    const cols = META.staff.map(s => {
      const h = META.hours.find(x => x.staff === s.id && x.wd === wd);
      const items = r.items.filter(b => b.staff === s.id);
      return `<div class="sched-col"><header>${avatar(s, 'sm')}<div style="min-width:0"><b class="small">${esc(nm(s))}</b><div class="tiny muted">${hol || !h || !h.open ? t('closed') : `${hm(h.s)}–${hm(h.e)}`}</div></div></header>
        <div class="items">${items.length ? items.map(b => `<button class="appt ${b.status}" style="--c:${s.color}" data-code="${b.code}"><span class="row between"><b>${hm(b.start)}–${hm(b.end)}</b>${b.status !== 'confirmed' ? pill(b.status) : ''}</span><span>${esc(b.name)}</span><span class="tiny muted">${esc(nm(svc(b.service)))}</span></button>`).join('') : `<p class="tiny muted" style="padding:6px">${t('no_appts')}</p>`}</div></div>`;
    }).join('');
    box.innerHTML = `<div class="stack" style="gap:20px">
      <div class="kpis"><div class="kpi"><span class="muted small">${t('k_today')}</span><b>${D(stats.today.length)}</b></div><div class="kpi"><span class="muted small">${t('k_upcoming')}</span><b>${D(stats.upcoming)}</b></div>
        <div class="kpi"><span class="muted small">${t('k_util')}</span><b>${D(stats.util)}٪</b></div><div class="kpi"><span class="muted small">${t('k_cancel')}</span><b>${D(stats.cancelRate)}٪</b></div></div>
      <div class="row between wrap-row"><div><h1 style="font-size:24px">${day(date)}</h1>${hol ? `<span class="pill err">${esc(hol[lang])}</span>` : ''}</div>
        <div class="day-nav"><a class="btn xs ghost" href="#/admin/?date=${C.addDays(date, -1)}" aria-label="${t('prev_day')}">${lang === 'fa' ? '→' : '←'}</a><a class="btn xs ${date === META.today ? '' : 'ghost'}" href="#/admin/">${t('go_today')}</a><a class="btn xs ghost" href="#/admin/?date=${C.addDays(date, 1)}" aria-label="${t('next_day')}">${lang === 'fa' ? '←' : '→'}</a>
        <input type="date" class="input" style="height:32px;width:auto;font-size:13px" id="pickDate" value="${date}" aria-label="${t('date')}"></div></div>
      <div class="sched cols" style="--n:${META.staff.length}">${cols}</div></div>`;
    $('#pickDate').onchange = (e) => { if (e.target.value) location.hash = '#/admin/?date=' + e.target.value; };
    box.onclick = async (e) => { const a = e.target.closest('[data-code]'); if (!a) return; const b = r.items.find(x => x.code === a.dataset.code); if (await statusMenu(b)) scheduleAdmin(box, q); };
  }

  async function bookingsAdmin(box, q) {
    const p = new URLSearchParams(); ['status', 'staff', 'q'].forEach(k => q.get(k) && p.set(k, q.get(k)));
    const when = q.get('when') || 'upcoming';
    if (when === 'upcoming') { p.set('from', META.today); p.set('order', 'asc'); } else if (when === 'past') p.set('to', C.addDays(META.today, -1));
    const r = await adminApi('/api/admin/bookings?' + p);
    const set = (k, v) => { const n = new URLSearchParams(q); v ? n.set(k, v) : n.delete(k); return '#/admin/bookings?' + n; };
    box.innerHTML = `<div class="stack" style="gap:16px"><h1 style="font-size:24px">${t('a_bookings')}</h1>
      <div class="chips">${[['upcoming', 'upcoming_only'], ['past', 'past_only'], ['all', 'all']].map(([k, l]) => `<a class="chip ${when === k ? 'on' : ''}" href="${set('when', k)}">${t(l)}</a>`).join('')}</div>
      <div class="tool-row"><label class="searchbox" style="flex:1;min-width:220px">${I.search}<input class="input" id="bq" type="search" placeholder="${t('search')}" value="${esc(q.get('q') || '')}" aria-label="${t('search')}"></label>
        <select class="input" id="bs" aria-label="${t('status')}"><option value="">${t('status')}: ${t('all')}</option>${['confirmed', 'completed', 'no_show', 'cancelled'].map(s => `<option value="${s}" ${q.get('status') === s ? 'selected' : ''}>${t('st_' + s)}</option>`).join('')}</select>
        <select class="input" id="bf" aria-label="${t('staff')}"><option value="">${t('all_staff')}</option>${META.staff.map(s => `<option value="${s.id}" ${q.get('staff') === s.id ? 'selected' : ''}>${esc(nm(s))}</option>`).join('')}</select></div>
      ${r.items.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>${t('code')}</th><th>${t('date')}</th><th>${t('patient')}</th><th>${t('service')}</th><th>${t('staff')}</th><th>${t('status')}</th></tr></thead><tbody>
        ${r.items.map(b => `<tr class="click" data-code="${b.code}"><td><b class="ltr" style="font-family:ui-monospace,monospace">${b.code}</b><div class="tiny muted">${b.source === 'online' ? t('online') : t('phone_src')}</div></td><td class="small">${day(b.date, { noWeekday: true })}<div class="tiny muted">${hm(b.start)}</div></td><td>${esc(b.name)}<div class="tiny muted ltr">${D(b.phone)}</div></td><td class="small">${esc(nm(svc(b.service)))}</td><td class="small">${esc(nm(stf(b.staff)))}</td><td>${pill(b.status)}</td></tr>`).join('')}
      </tbody></table></div>` : `<div class="empty">${I.list}<p>${t('no_appts')}</p></div>`}</div>`;
    const upd = () => { const n = new URLSearchParams(q); [['status', '#bs'], ['staff', '#bf'], ['q', '#bq']].forEach(([k, s]) => { const v = $(s).value.trim(); v ? n.set(k, v) : n.delete(k); }); location.hash = '#/admin/bookings?' + n; };
    $('#bs').onchange = upd; $('#bf').onchange = upd; let tm; $('#bq').oninput = () => { clearTimeout(tm); tm = setTimeout(upd, 500); };
    if (q.get('q')) { const i = $('#bq'); i.focus(); i.setSelectionRange(i.value.length, i.value.length); }
    box.onclick = async (e) => { const tr = e.target.closest('tr[data-code]'); if (!tr) return; if (await statusMenu(r.items.find(x => x.code === tr.dataset.code))) bookingsAdmin(box, q); };
  }

  async function hoursAdmin(box) {
    const r = await adminApi('/api/admin/hours');
    let cur = st.get('hoursStaff', META.staff[0].id); if (!stf(cur)) cur = META.staff[0].id;
    const order = [6, 0, 1, 2, 3, 4, 5];
    const toT = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
    const fromT = (v) => { const [h, m] = (v || '0:0').split(':').map(Number); return h * 60 + (m || 0); };
    const draw = () => {
      box.innerHTML = `<div class="stack" style="gap:16px"><h1 style="font-size:24px">${t('a_hours')}</h1><p class="muted small">${t('hours_hint')}</p>
        <div class="staff-tabs">${META.staff.map(s => `<button class="chip ${s.id === cur ? 'on' : ''}" data-st="${s.id}">${esc(nm(s))}</button>`).join('')}</div>
        <form id="hf"><div class="tbl-wrap"><table class="tbl hours-tbl" style="min-width:560px"><thead><tr><th>${t('weekday')}</th><th>${t('open')}</th><th>${t('start')}</th><th>${t('end')}</th><th>${t('brk')}</th><th></th></tr></thead><tbody>
        ${order.map(wd => { const h = r.items.find(x => x.staff === cur && x.wd === wd);
          return `<tr class="${h.open ? '' : 'closed'}" data-wd="${wd}"><td><b class="small">${lang === 'fa' ? C.FA_WEEKDAYS[wd] : C.EN_WEEKDAYS[wd]}</b></td>
            <td><label class="switch"><input type="checkbox" data-k="open" ${h.open ? 'checked' : ''} aria-label="${t('open')}"><span></span></label></td>
            <td><input class="input" type="time" step="1800" data-k="s" value="${toT(h.s)}" aria-label="${t('start')}"></td><td><input class="input" type="time" step="1800" data-k="e" value="${toT(h.e)}" aria-label="${t('end')}"></td>
            <td><input class="input" type="time" step="1800" data-k="bs" value="${h.be > h.bs ? toT(h.bs) : ''}" aria-label="${t('brk')} ${t('start')}"></td><td><input class="input" type="time" step="1800" data-k="be" value="${h.be > h.bs ? toT(h.be) : ''}" aria-label="${t('brk')} ${t('end')}"></td></tr>`; }).join('')}
        </tbody></table></div><div class="row" style="margin-top:14px"><button class="btn accent">${t('save')}</button></div></form></div>`;
    };
    draw();
    box.onclick = (e) => { const b = e.target.closest('[data-st]'); if (b) { cur = b.dataset.st; st.set('hoursStaff', cur); draw(); } };
    box.onchange = (e) => { if (e.target.dataset.k === 'open') e.target.closest('tr').classList.toggle('closed', !e.target.checked); };
    box.onsubmit = async (e) => {
      e.preventDefault();
      const items = $$('#hf tr[data-wd]').map(tr => { const g = (k) => $(`[data-k=${k}]`, tr); return { staff: cur, wd: +tr.dataset.wd, open: g('open').checked, s: fromT(g('s').value), e: fromT(g('e').value), bs: g('bs').value ? fromT(g('bs').value) : 0, be: g('be').value ? fromT(g('be').value) : 0 }; });
      if (items.some(h => h.open && h.e <= h.s)) { C.toast(t('bad_hours'), 'err'); return; }
      try { r.items = (await adminApi('/api/admin/hours', { method: 'PUT', body: { items } })).items; await loadMeta(true); C.toast(t('hours_saved')); draw(); }
      catch (err) { C.toast(err.status === 422 ? t('bad_hours') : t('error'), 'err'); }
    };
  }

  async function holidaysAdmin(box) {
    let items = (await adminApi('/api/admin/holidays')).items, picked = null;
    const draw = () => {
      box.innerHTML = `<div class="stack" style="gap:16px"><h1 style="font-size:24px">${t('a_holidays')}</h1>
        <div class="grid2" style="align-items:start"><form class="card pad stack" id="hf"><h3>${t('add_holiday')}</h3><div id="hcal"></div>
          <p class="small" id="hpicked">${picked ? `<b>${day(picked)}</b>` : `<span class="muted">${t('pick_date')}</span>`}</p>
          <label class="field"><span>${t('hol_label_fa')}</span><input class="input" name="fa" maxlength="60" placeholder="تعطیل رسمی"></label>
          <label class="field"><span>${t('hol_label_en')}</span><input class="input" name="en" maxlength="60" dir="ltr" placeholder="Public holiday"></label>
          <button class="btn accent" id="addHol" ${picked ? '' : 'disabled'}>${I.plus} ${t('add_holiday')}</button></form>
        <div class="card pad stack"><h3>${t('a_holidays')}</h3>${items.length ? items.map(h => `<div class="row between"><div><b class="small">${day(h.date)}</b><div class="tiny muted">${esc(h[lang])}</div></div><button class="btn xs danger" data-del="${h.date}">${t('remove')}</button></div>`).join('') : `<p class="muted small">${t('no_holidays')}</p>`}</div></div></div>`;
      mountCalendar($('#hcal'), { view: viewOf(picked || META.today), min: META.today, max: C.addDays(META.today, 365), selected: picked, holidays: new Set(items.map(h => h.date)),
        onPick: (iso) => { picked = iso; $('#hpicked').innerHTML = `<b>${day(iso)}</b>`; $('#addHol').disabled = false; } });
    };
    draw();
    box.onsubmit = async (e) => {
      e.preventDefault(); if (!picked) return;
      const f = $('#hf');
      const r = await adminApi('/api/admin/holidays', { body: { date: picked, fa: f.fa.value, en: f.en.value } });
      items = r.items; picked = null; await loadMeta(true); C.toast(t('hol_added')); if (r.affected) C.toast(t('hol_affected', r.affected)); draw();
    };
    box.onclick = async (e) => { const d = e.target.closest('[data-del]'); if (!d) return; items = (await adminApi('/api/admin/holidays/' + d.dataset.del, { method: 'DELETE' })).items; await loadMeta(true); draw(); };
  }

  async function remindersAdmin(box) {
    const r = await adminApi(`/api/admin/bookings?from=${META.today}&to=${C.addDays(META.today, 2)}&status=confirmed&order=asc`);
    const now = Date.now();
    box.innerHTML = `<div class="stack" style="gap:16px"><div class="row between wrap-row"><h1 style="font-size:24px">${t('a_reminders')}</h1><span class="test-badge">${t('simulated')}</span></div><p class="muted small">${t('rem_hint')}</p>
      ${r.items.length ? r.items.map(b => { const at = reminderSendAt(b), sent = at.getTime() <= now;
        return `<div class="card pad stack" style="gap:8px"><div class="row between wrap-row"><div class="row">${avatar(stf(b.staff), 'sm')}<div><b class="small">${esc(b.name)}</b> <span class="tiny muted ltr">${D(b.phone)}</span><div class="tiny muted">${day(b.date)} · ${hm(b.start)}</div></div></div>
          <span class="pill ${sent ? 'ok' : ''}">${sent ? t('rem_sent') : t('rem_queued')} · ${C.fmtDateTime(at.toISOString(), lang)}</span></div><div class="bubble sms" dir="auto" style="max-width:100%">${esc(reminderText(b))}</div></div>`; }).join('') : `<div class="empty">${I.message}<p>${t('no_appts')}</p></div>`}</div>`;
  }

  async function statsAdmin(box) {
    const s = await adminApi('/api/admin/stats');
    const max = Math.max(1, ...s.series.map(d => d.n)), tot = s.bySvc.reduce((a, x) => a + x.n, 0) || 1;
    box.innerHTML = `<div class="stack" style="gap:20px"><h1 style="font-size:24px">${t('a_stats')}</h1>
      <div class="kpis"><div class="kpi"><span class="muted small">${t('k_done')}</span><b>${D(s.done)}</b></div><div class="kpi"><span class="muted small">${t('k_rev')}</span><b>${lang === 'fa' ? `${N(s.revenue.t)} <small>${t('toman')}</small>` : '$' + N(s.revenue.u)}</b></div>
        <div class="kpi"><span class="muted small">${t('k_noshow')}</span><b>${D(s.noshow)}</b></div><div class="kpi"><span class="muted small">${t('k_cancel')}</span><b>${D(s.cancelRate)}٪</b></div></div>
      <section class="card pad"><h3>${t('per_day')}</h3><div class="bars">${s.series.map(d => `<div class="b" title="${day(d.d)}: ${d.n}"><span>${D(d.n)}</span><i style="height:${Math.max(3, d.n / max * 100)}%;${d.d === META.today ? 'background:var(--apricot)' : ''}"></i><span>${lang === 'fa' ? C.faDigits(C.toJalali(...C.isoParts(d.d)).jd) : +d.d.slice(8)}</span></div>`).join('')}</div></section>
      <section class="card pad stack"><h3>${t('by_service')}</h3><div class="donut-list">${s.bySvc.map(x => `<div class="hbar"><div class="row between small"><span>${esc(nm(svc(x.service)))}</span><b>${D(x.n)}</b></div><div class="track"><i style="width:${x.n / tot * 100}%"></i></div></div>`).join('')}</div></section></div>`;
  }

  // ---------- global ----------
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-act]'); if (!a) return;
    const act = a.dataset.act;
    if (act === 'lang') { lang = lang === 'fa' ? 'en' : 'fa'; st.set('lang', lang); render(); }
    if (act === 'theme') { applyTheme(curTheme() === 'dark' ? 'light' : 'dark'); a.innerHTML = curTheme() === 'dark' ? I.sun : I.moon; }
    if (act === 'menu') openMenu();
    if (act === 'reload') render();
    if (act === 'logout') { C.api('/api/admin/logout', { method: 'POST', token }).catch(() => { }); token = null; st.set('admin', null); location.hash = '#/'; }
    if (act === 'reset') {
      const m = C.modal(`<h3>${t('reset')}</h3><p class="muted" style="margin-top:8px">${t('confirm_reset')}</p><div class="row" style="margin-top:18px"><button class="btn accent" id="yes">${t('reset')}</button><button class="btn ghost" data-close>${t('cancel')}</button></div>`);
      $('#yes', m.el).onclick = async () => { await adminApi('/api/admin/reset', { method: 'POST' }); m.close(); C.toast(t('reset_done')); token = null; st.set('admin', null); if (location.hash === '#/admin') render(); else location.hash = '#/admin'; };
    }
  });
  window.addEventListener('hashchange', () => { render(); window.scrollTo(0, 0); });
  if (!st.get('theme', null)) st.set('theme', curTheme());
  applyTheme(curTheme());
  render();
})();
