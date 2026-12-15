export interface ContactPerson {
  name: string;
  roleBm: string;
  roleEn: string;
  displayPhone: string;
  phone: string;
}

export interface ItineraryItem {
  timeBm: string;
  timeEn: string;
  activityBm: string;
  activityEn: string;
}

export interface WishItem {
  id: string;
  name: string;
  status: 'hadir' | 'tidak_hadir';
  pax?: number;
  adults?: number;
  children?: number;
  wish: string;
  createdAtMs: number;
  phone?: string;
  userId?: string;
}

export type Language = 'bm' | 'en';

export interface WeddingConfig {
  slug: string;
  hashtag: string;
  bismillahArabic: string;
  groomShort: string;
  brideShort: string;
  groomFull: string;
  brideFull: string;
  groomFirstName: string;
  groomFatherName: string;
  brideFirstName: string;
  brideFatherName: string;
  parentsHost: {
    father: string;
    mother: string;
  };
  eventDateISO: string;
  hijriDate: {
    bm: string;
    en: string;
  };
  displayDay: {
    bm: string;
    en: string;
  };
  displayDate: {
    bm: string;
    en: string;
  };
  timeRange: {
    bm: string;
    en: string;
  };
  venueName: string;
  venueAddress: string;
  venueCity: string;
  googleMapsUrl: string;
  wazeUrl: string;
  backgroundImageUrl: string;
  doorBackgroundImageUrl: string;
  pelaminImageUrl: string;
  monogramImageUrl: string;
  posterImageUrl: string;
  hallImageUrl: string;
  audioUrl: string;
  rsvpCutoffISO: string;
  itinerary: ItineraryItem[];
  doaArabic: string;
  doaTranslation: {
    bm: string;
    en: string;
  };
  contacts: ContactPerson[];
}

export const weddingConfig: WeddingConfig = {
  slug: "ahmad-izzah",
  hashtag: "#AHMADizzah2027",
  bismillahArabic: "بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ",
  groomShort: "Ahmad",
  brideShort: "Izzah",
  groomFull: "Ahmad Daniel Bin Ismail",
  brideFull: "Nurul Izzah Binti Abdullah",
  groomFirstName: "Ahmad Daniel",
  groomFatherName: "Bin Ismail",
  brideFirstName: "Nurul Izzah",
  brideFatherName: "Binti Abdullah",
  parentsHost: {
    father: "Ismail Bin Hassan",
    mother: "Siti Aminah Binti Omar",
  },
  eventDateISO: "2027-06-12T11:00:00+08:00",
  hijriDate: {
    bm: "7 Muharram 1449H",
    en: "7 Muharram 1449H",
  },
  displayDay: {
    bm: "Sabtu",
    en: "Saturday",
  },
  displayDate: {
    bm: "12 Jun 2027",
    en: "12 June 2027",
  },
  timeRange: {
    bm: "11:00 Pagi – 4:00 Petang",
    en: "11:00 AM – 4:00 PM",
  },
  venueName: "Glasshouse Taman Botani",
  venueAddress: "Glasshouse Taman Botani, Presint 1, 62000 Putrajaya",
  venueCity: "Putrajaya",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Taman+Botani+Putrajaya",
  wazeUrl:
    "https://waze.com/ul?q=Taman%20Botani%20Putrajaya&navigate=yes",
  backgroundImageUrl: "/images/greenhouse-bg.webp",
  doorBackgroundImageUrl: "/images/door1.webp",
  pelaminImageUrl: "/images/bg.jpg",
  monogramImageUrl: "/images/monogram-ai.webp",
  posterImageUrl: "/images/couple-pelamin.webp",
  hallImageUrl: "/images/greenhouse-bg.webp",
  audioUrl: "/audio/bg-music.mp3",
  rsvpCutoffISO: "2027-06-12T16:00:00+08:00",
  itinerary: [
    {
      timeBm: "11:00 PG",
      timeEn: "11:00 AM",
      activityBm: "Majlis bermula & ketibaan tetamu jemputan",
      activityEn: "Reception commences & arrival of guests",
    },
    {
      timeBm: "11:30 PG",
      timeEn: "11:30 AM",
      activityBm: "Ketibaan pasangan pengantin",
      activityEn: "Arrival of bride & groom",
    },
    {
      timeBm: "4:00 PTG",
      timeEn: "4:00 PM",
      activityBm: "Majlis bersurai",
      activityEn: "Event concludes",
    },
  ],
  doaArabic: "بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
  doaTranslation: {
    bm: "“Semoga Allah memberkati kalian berdua, melimpahkan keberkatan atas kalian, dan menghimpunkan kalian berdua dalam kebaikan.”",
    en: "“May Allah bless both of you, shower His blessings upon you, and unite both of you in goodness.”",
  },
  contacts: [
    {
      name: "Ismail Bin Hassan",
      roleBm: "Bapa Pengantin Lelaki (Demo)",
      roleEn: "Father of the Groom (Demo)",
      displayPhone: "012-345 6789",
      phone: "60123456789",
    },
    {
      name: "Siti Aminah Binti Omar",
      roleBm: "Ibu Pengantin Lelaki (Demo)",
      roleEn: "Mother of the Groom (Demo)",
      displayPhone: "012-987 6543",
      phone: "60129876543",
    },
  ],
};

export const TRANSLATIONS = {
  bm: {
    headerTitle: "WALIMATULURUS",
    openBtnTop: "BUKA",
    openBtnSub: "Jemputan",
    scrollHint: "Skrol Ke Bawah",
    salamGreeting: "Assalamualaikum W.B.T & Salam Sejahtera",
    salamHeaderBismillah: "Dengan nama Allah yang Maha Pengasih lagi Maha Penyayang",
    invitationCopy:
      "Dengan penuh kesyukuran ke hadrat Ilahi, kami menjemput Dato' / Datin / Tuan / Puan / Encik / Cik seisi keluarga hadir bagi menyerikan majlis perkahwinan putera kesayangan kami bersama pasangannya pilihan hatinya:",
    withPartner: "dengan pasangannya",
    detailsBadge: "Butiran Majlis",
    detailsTitle: "Tarikh, Masa & Lokasi",
    dateLabel: "TARIKH",
    hijriPrefix: "Bersamaan",
    timeLabel: "MASA",
    venueLabel: "TEMPAT",
    openMapBtn: "Buka Peta Lokasi",
    countdownTitle: "Menghitung Hari",
    days: "Hari",
    hours: "Jam",
    minutes: "Minit",
    seconds: "Saat",
    itineraryBadge: "Tentatif Program",
    itineraryTitle: "Aturcara Majlis",
    doaBadge: "Doa Restu",
    guestbookBadge: "Buku Tetamu",
    guestbookTitle: "Kehadiran & Ucapan",
    totalAttendingLabel: "Jumlah Hadir (Pax)",
    totalWishesLabel: "Titipan Doa",
    attendingBadge: "Hadir",
    notAttendingBadge: "Tidak Hadir",
    paxUnit: "Pax",
    rsvpMainCta: "Sahkan Kehadiran & Hantar Ucapan",
    footerCredit: "E-Kad Digital • Walimatulurus Ahmad & Izzah (Demo)",
    craftedByLabel: "Dibangunkan oleh",
    navCall: "Hubungi",
    navLocation: "Lokasi",
    navCalendar: "Kalendar",
    navRsvp: "RSVP",
    navWishes: "Ucapan",
    drawerCallSub: "Wakil Keluarga Pengantin",
    drawerCallTitle: "Hubungi Kami",
    drawerLocationSub: "Panduan Navigasi",
    drawerLocationTitle: "Lokasi Majlis",
    drawerCalendarSub: "Peringatan Tarikh",
    drawerCalendarTitle: "Simpan Ke Kalendar",
    drawerRsvpSub: "Borang Kehadiran",
    drawerRsvpTitle: "RSVP & Titipan Doa",
    copyAddressBtn: "Salin Alamat",
    copiedAddressMsg: "Alamat Disalin!",
    openWazeBtn: "Buka Waze",
    saveGoogleCal: "Simpan ke Google Calendar",
    saveAppleCal: "Apple / Outlook Calendar (.ics)",
    thankYouTitle: "Terima Kasih!",
    thankYouSub: "Maklum balas kehadiran & doa anda telah direkodkan.",
    guestNameLabel: "Nama Tetamu / Keluarga *",
    guestNamePlaceholder: "Cth: Syafiq & Keluarga",
    attendanceStatusLabel: "Status Kehadiran",
    optionAttending: "Hadir",
    optionNotAttending: "Tidak Dapat Hadir",
    paxCountLabel: "Bilangan Pax",
    peopleUnit: "Orang",
    wishLabel: "Ucapan & Doa Buat Pengantin",
    wishPlaceholder: "Titipkan ucapan atau doa manis anda di sini...",
    submitBtn: "Hantar Pengesahan",
    submittingBtn: "Menghantar...",
    defaultWishText: "Selamat Pengantin Baru Ahmad & Izzah! Semoga mahligai bahagia hingga ke Jannah.",
    waPreText: "Assalamualaikum, saya ingin bertanya berkenaan Majlis Walimatulurus Ahmad & Izzah",
    emptyWishesTitle: "Belum Ada Titipan Doa",
    emptyWishesSub: "Jadilah yang pertama menitipkan doa dan ucapan buat kedua mempelai!",
    rsvpClosedNotice: "Pendaftaran kehadiran (RSVP) telah ditutup. Terima kasih di atas maklum balas anda.",
    rsvpClosedSub: "Anda masih boleh mengirimkan doa dan ucapan tahniah buat kedua mempelai di bawah.",
    submitWishOnlyBtn: "Kirim Ucapan Sahaja",
    rsvpConfirmModalTitle: "Hantar Tanpa Ucapan?",
    rsvpConfirmModalMsg: "Anda belum menulis ucapan atau doa. Adakah anda ingin menghantar RSVP sahaja tanpa ucapan di buku tetamu?",
    rsvpConfirmYes: "Ya, Hantar RSVP Sahaja",
    rsvpConfirmNo: "Tulis Ucapan",
    rsvpOptionalWishHint: "(Pilihan - kosongkan jika hanya ingin sahkan kehadiran)",
    rsvpRecognizedTitle: "Pengesahan Kehadiran Anda",
    rsvpStatusAttending: "HADIR",
    rsvpStatusNotAttending: "TIDAK DAPAT HADIR",
    rsvpEditBtn: "Kemaskini Kehadiran",
    rsvpDeadlinePill: "RSVP & kemaskini dibuka hingga 12 Jun 2027 • Ucapan sentiasa dibuka",
    rsvpDrawerNotice: "Pengesahan & kemaskini kehadiran (RSVP) dibuka sehingga 12 Jun 2027. Ruangan ucapan & doa akan terus dibuka.",
    rsvpRecognizedEditNotice: "Perubahan rancangan? Anda boleh mengemaskini maklumat kehadiran anda bila-bila masa sehingga 12 Jun 2027.",
    adultsLabel: "Dewasa",
    adultsSubLabel: "13 tahun ke atas",
    childrenLabel: "Kanak-kanak",
    childrenSubLabel: "12 tahun ke bawah",
    totalAdultsLabel: "Dewasa",
    totalChildrenLabel: "Kanak-kanak",
    totalGuestsBadge: "Jumlah Hadir",
  },
  en: {
    headerTitle: "WALIMATULURUS",
    openBtnTop: "OPEN",
    openBtnSub: "Invitation",
    scrollHint: "Scroll Down",
    salamGreeting: "Assalamualaikum W.B.T & Warmest Greetings",
    salamHeaderBismillah: "In the name of Allah, the Most Beneficent and the Most Merciful",
    invitationCopy:
      "With joyful hearts and gratitude to the Almighty, we cordially invite Dato' / Datin / Mr. / Mrs. / Ms. and family to grace the wedding reception of our beloved son and his partner:",
    withPartner: "with his partner",
    detailsBadge: "Event Details",
    detailsTitle: "Date, Time & Venue",
    dateLabel: "DATE",
    hijriPrefix: "Corresponding to",
    timeLabel: "TIME",
    venueLabel: "VENUE",
    openMapBtn: "Open Location Map",
    countdownTitle: "Counting Down",
    days: "Days",
    hours: "Hours",
    minutes: "Mins",
    seconds: "Secs",
    itineraryBadge: "Program Schedule",
    itineraryTitle: "Event Itinerary",
    doaBadge: "Wedding Blessing",
    guestbookBadge: "Guestbook",
    guestbookTitle: "RSVP & Well Wishes",
    totalAttendingLabel: "Total Attending (Pax)",
    totalWishesLabel: "Wishes Sent",
    attendingBadge: "Attending",
    notAttendingBadge: "Not Attending",
    paxUnit: "Pax",
    rsvpMainCta: "Confirm Attendance & Send Wish",
    footerCredit: "Digital E-Card • The Wedding of Ahmad & Izzah (Demo)",
    craftedByLabel: "Crafted by",
    navCall: "Contact",
    navLocation: "Location",
    navCalendar: "Calendar",
    navRsvp: "RSVP",
    navWishes: "Wishes",
    drawerCallSub: "Family Representatives",
    drawerCallTitle: "Contact Us",
    drawerLocationSub: "Navigation Guide",
    drawerLocationTitle: "Event Venue",
    drawerCalendarSub: "Save The Date",
    drawerCalendarTitle: "Add To Calendar",
    drawerRsvpSub: "Attendance Form",
    drawerRsvpTitle: "RSVP & Well Wishes",
    copyAddressBtn: "Copy Address",
    copiedAddressMsg: "Address Copied!",
    openWazeBtn: "Open Waze",
    saveGoogleCal: "Add to Google Calendar",
    saveAppleCal: "Apple / Outlook Calendar (.ics)",
    thankYouTitle: "Thank You!",
    thankYouSub: "Your RSVP and prayer have been recorded.",
    guestNameLabel: "Guest / Family Name *",
    guestNamePlaceholder: "E.g., Syafiq & Family",
    attendanceStatusLabel: "Attendance Status",
    optionAttending: "Attending",
    optionNotAttending: "Unable to Attend",
    paxCountLabel: "Number of Pax",
    peopleUnit: "Pax",
    wishLabel: "Wishes & Prayers for the Couple",
    wishPlaceholder: "Write your heartfelt wishes or prayers here...",
    submitBtn: "Submit RSVP",
    submittingBtn: "Submitting...",
    defaultWishText: "Congratulations Ahmad & Izzah! Wishing you both a lifetime of happiness.",
    waPreText: "Assalamualaikum, I would like to inquire about the Wedding Reception of Ahmad & Izzah",
    emptyWishesTitle: "No Wishes Yet",
    emptyWishesSub: "Be the first to share your warm wishes and blessings for the couple!",
    rsvpClosedNotice: "RSVP attendance registration has closed. Thank you for your heartfelt response.",
    rsvpClosedSub: "You are still welcome to send your warm wishes and prayers for the couple below.",
    submitWishOnlyBtn: "Send Wish Only",
    rsvpConfirmModalTitle: "Submit without a wish?",
    rsvpConfirmModalMsg: "You haven't written a wish yet. Would you like to submit your RSVP without posting to the guestbook?",
    rsvpConfirmYes: "Yes, Submit RSVP Only",
    rsvpConfirmNo: "Write Wish",
    rsvpOptionalWishHint: "(Optional - leave empty to RSVP without guestbook post)",
    rsvpRecognizedTitle: "Your Attendance Confirmation",
    rsvpStatusAttending: "ATTENDING",
    rsvpStatusNotAttending: "UNABLE TO ATTEND",
    rsvpEditBtn: "Update Attendance",
    rsvpDeadlinePill: "RSVP & updates open until 12 Jun 2027 • Wishes always open",
    rsvpDrawerNotice: "RSVP confirmation & updates are open until 12 June 2027. Wishes & prayers will remain open.",
    rsvpRecognizedEditNotice: "Change of plans? You can update your attendance details anytime until 12 June 2027.",
    adultsLabel: "Adults",
    adultsSubLabel: "Ages 13 or above",
    childrenLabel: "Children",
    childrenSubLabel: "Ages 12 or below",
    totalAdultsLabel: "Adults",
    totalChildrenLabel: "Children",
    totalGuestsBadge: "Total Attending",
  },
};

export const DEMO_SEED_WISHES: WishItem[] = [
  {
    id: "demo-1",
    name: "Syafiq & Keluarga",
    status: "hadir",
    adults: 2,
    children: 1,
    pax: 3,
    wish: "Tahniah Ahmad & Izzah! Semoga ikatan perkahwinan berkekalan hingga ke Jannah.",
    createdAtMs: 1790000000000,
  },
  {
    id: "demo-2",
    name: "Aina & Haziq",
    status: "hadir",
    adults: 2,
    children: 0,
    pax: 2,
    wish: "Barakallahu lakuma wa baraka 'alaikuma. Counting down the days to celebrate with you both!",
    createdAtMs: 1789900000000,
  },
  {
    id: "demo-3",
    name: "Keluarga Hj. Rahman",
    status: "hadir",
    adults: 4,
    children: 2,
    pax: 6,
    wish: "Selamat pengantin baru buat Ahmad & Izzah. Moga sentiasa dilimpahi rahmat dan kebahagiaan.",
    createdAtMs: 1789800000000,
  },
  {
    id: "demo-4",
    name: "Farah Nabilah",
    status: "tidak_hadir",
    adults: 0,
    children: 0,
    pax: 0,
    wish: "Maaf tidak dapat hadir kerana berada di luar kawasan. Doa saya sentiasa mengiringi kalian berdua!",
    createdAtMs: 1789700000000,
  },
  {
    id: "demo-5",
    name: "Danial & Partner",
    status: "hadir",
    adults: 2,
    children: 0,
    pax: 2,
    wish: "Wishing you a lifetime of love, laughter, and endless blessings. See you at Taman Botani!",
    createdAtMs: 1789600000000,
  },
  {
    id: "demo-6",
    name: "Nurul & Family",
    status: "hadir",
    adults: 3,
    children: 1,
    pax: 4,
    wish: "Semoga majlis berjalan lancar dan diberkati Allah S.W.T. Tahniah pengantin baru!",
    createdAtMs: 1789500000000,
  },
];
