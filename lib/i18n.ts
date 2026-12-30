import ready from '@/i18n/ready.json';
import { translator, type Messages } from './translate';

export type Locale = 'vi' | 'en' | 'ko' | 'zh' | 'ja' | 'ru' | 'th';
type Added = 'ko' | 'zh' | 'ja' | 'ru' | 'th';
/** Languages listed in i18n/ready.json, each with its translated guides. Nothing else is published. */
export const addedLocales = (['ko', 'zh', 'ja', 'ru', 'th'] as const).filter((l) => l in ready);
export const hasGuide = (locale: Locale, guide: { en?: { slug: string } }): boolean =>
  locale === 'vi' || Boolean(guide.en && (locale === 'en' || (ready as Partial<Record<Added, string[]>>)[locale]?.includes(guide.en.slug)));
export const locales: Locale[] = ['vi', 'en', ...addedLocales];
export const nativeNames = { vi: 'Tiếng Việt', en: 'English', ko: '한국어', zh: '中文', ja: '日本語', ru: 'Русский', th: 'ไทย' };
export const htmlLang = (l: Locale) => l === 'zh' ? 'zh-Hans' : l;
export const hrefLang = (l: Locale) => l === 'vi' ? 'vi-VN' : htmlLang(l);
export const localePrefix = { vi: '', en: '/en', ko: '/ko', zh: '/zh', ja: '/ja', ru: '/ru', th: '/th' };

export function localeHref(locale: Locale, path: string): string {
  const clean = path === '/' ? '' : path;
  return `${localePrefix[locale]}${clean}` || '/';
}

interface Dictionary {
  htmlLang: string;
  /** Chrome */
  skipToContent: string;
  homeLabel: string;
  mainNavLabel: string;
  breadcrumbLabel: string;
  menuOpen: string;
  menuClose: string;
  menuLabel: string;
  menuCloseLabel: string;
  menuExplore: string;
  otherLanguage: string;
  otherLanguageName: string;
  callAction: string;
  book: string;
  chatZalo: string;
  home: string;

  /** Navigation labels */
  nav: { services: string; fleet: string; rates: string; about: string; journal: string; contact: string };

  /** Section furniture reused across page types */
  eyebrow: {
    services: string;
    fleet: string;
    rates: string;
    routes: string;
    contact: string;
    about: string;
    clients: string;
    journal: string;
    faq: string;
    booking: string;
    included: string;
    howToBook: string;
    beforeYouBook: string;
    theDrive: string;
    otherServices: string;
    otherRoutes: string;
    suitsYou: string;
  };

  cta: { title: string; body: string; quote: string; details: string; seeAllFleet: string; seeAll: string; readMore: string };

  booking: {
    title: string;
    note: string;
    pickup: string;
    pickupPlaceholder: string;
    dropoff: string;
    dropoffPlaceholder: string;
    date: string;
    time: string;
    passengers: string;
    vehicle: string;
    vehicleAuto: string;
    trip: string;
    oneWay: string;
    roundTrip: string;
    phone: string;
    phonePlaceholder: string;
    name: string;
    namePlaceholder: string;
    note2: string;
    notePlaceholder: string;
    submit: string;
    sending: string;
    /** Consent line split around the privacy-policy link (Nghị định 13/2023). */
    consent: { before: string; link: string; after: string };
    missingConsent: string;
    missingDateTime: string;
    returnDate: string;
    returnNotNeeded: string;
    datePlaceholder: string;
    timePlaceholder: string;
    missingReturn: string;
    returnBeforePickup: string;
    prevMonth: string;
    nextMonth: string;
    chooseDate: string;
    chooseTime: string;
    pastTime: string;
    invalidPhone: string;
    routeAndQuote: string;
    distance: string;
    driveTime: string;
    estimate: string;
    mapHint: string;
    statusSearching: string;
    statusMeasured: string;
    statusRoad: string;
    statusApprox: string;
    statusEstimate: string;
    statusSameArea: string;
    statusUnknownPlace: string;
    statusRegion: string;
    sameAreaShort: string;
    sameAreaNote: string;
    approxNote: string;
    quoteNoteSuffix: (vehicle: string, roundTrip: boolean, days: number) => string;
    quoteNoteEmpty: string;
    /** Shown instead of a figure when HTH has no published price for the vehicle. */
    quoteOnRequest: string;
    quoteOnRequestNote: (vehicle: string) => string;
    sentTitle: string;
    sentTitleFallback: string;
    sentDelivered: string;
    sentFallback: string;
    sendZalo: string;
    email: string;
    newRequest: string;
    serviceGroup: string;
    services: { id: string; label: string }[];
    emailSubject: string;
    messageHeading: string;
    messageLabels: {
      service: string; pickup: string; dropoff: string; when: string; passengers: string;
      vehicle: string; estimate: string; customer: string; note: string; oneWay: string; roundTrip: string;
      located: string; returnDate: string;
    };
  };

  rates: { route: string; unit: string; onRequest: string };
  facts: { seats: string; luggage: string; distance: string; driveTime: string; vehiclesSuited: string; from: string };
  footer: { blurb: (year: number) => string; servicesHead: string; fleetHead: string; routesHead: string; contactHead: string; operating: string };
  contactLabels: { hotline: string; office: string; email: string; messaging: string; company: string; booking: string; openMap: string; headOffice: string };
}

const vi: Dictionary = {
  htmlLang: 'vi',
  skipToContent: 'Chuyển đến nội dung chính',
  homeLabel: 'Trang chủ HTH Limousine',
  mainNavLabel: 'Điều hướng chính',
  breadcrumbLabel: 'Đường dẫn',
  menuOpen: 'Mở menu',
  menuClose: 'Đóng menu',
  menuLabel: 'Danh mục',
  menuCloseLabel: 'Đóng',
  menuExplore: 'Tìm hiểu thêm',
  otherLanguage: 'EN',
  otherLanguageName: 'English',
  callAction: 'Gọi',
  book: 'Đặt xe',
  chatZalo: 'Nhắn Zalo',
  home: 'Trang chủ',

  nav: {
    services: 'Dịch vụ',
    fleet: 'Các dòng xe',
    rates: 'Bảng giá',
    about: 'Về HTH',
    journal: 'Cẩm nang du lịch',
    contact: 'Liên hệ',
  },

  eyebrow: {
    services: 'Dịch vụ',
    fleet: 'Các dòng xe',
    rates: 'Bảng giá',
    routes: 'Các tuyến phổ biến',
    contact: 'Liên hệ',
    about: 'Về HTH',
    clients: 'Khách hàng',
    journal: 'Cẩm nang du lịch',
    faq: 'Câu hỏi thường gặp',
    booking: 'Đặt xe',
    included: 'Giá đã bao gồm',
    howToBook: 'Quy trình đặt xe',
    beforeYouBook: 'Lưu ý trước khi đặt',
    theDrive: 'Cung đường',
    otherServices: 'Dịch vụ khác',
    otherRoutes: 'Tuyến khác',
    suitsYou: 'Phù hợp với',
  },

  cta: {
    title: 'Bạn cần đi đâu, vào lúc nào?',
    body: 'Gửi điểm đón, điểm đến và giờ khởi hành để nhận báo giá từ HTH.',
    quote: 'Nhận báo giá',
    details: 'Chi tiết →',
    seeAllFleet: 'Xem tất cả dòng xe →',
    seeAll: 'Xem tất cả →',
    readMore: 'Xem thông tin xe →',
  },

  booking: {
    title: 'Gửi thông tin chuyến đi',
    note: 'HTH nhận yêu cầu cả ngày lẫn đêm, kể cả cuối tuần.',
    pickup: 'Điểm đón',
    pickupPlaceholder: 'Khách sạn, địa chỉ, sân bay…',
    dropoff: 'Điểm đến',
    dropoffPlaceholder: 'Điểm đến hoặc lịch trình',
    date: 'Ngày đón',
    time: 'Giờ đón',
    passengers: 'Số khách',
    vehicle: 'Dòng xe',
    vehicleAuto: 'Để HTH tư vấn chọn xe',
    trip: 'Hình thức chuyến đi',
    oneWay: 'Một chiều',
    roundTrip: 'Khứ hồi',
    phone: 'Số điện thoại hoặc Zalo',
    phonePlaceholder: 'Số để HTH gọi lại báo giá',
    name: 'Họ và tên',
    namePlaceholder: 'Nhập họ và tên',
    note2: 'Yêu cầu khác',
    notePlaceholder: 'Ví dụ, số hiệu chuyến bay, tên trên bảng đón hoặc yêu cầu ghế trẻ em',
    submit: 'Gửi yêu cầu báo giá',
    sending: 'Đang gửi yêu cầu…',
    consent: {
      before: 'Tôi đồng ý cho HTH Limousine sử dụng họ tên và số điện thoại của tôi để báo giá, xác nhận và liên hệ về chuyến đi này theo ',
      link: 'Chính sách bảo mật',
      after: '. Tôi có thể rút lại sự đồng ý bất cứ lúc nào.',
    },
    missingConsent: 'Vui lòng đọc chính sách bảo mật và đánh dấu đồng ý để HTH có thể liên hệ báo giá.',
    missingDateTime: 'Bạn chưa chọn đủ ngày và giờ đón.',
    returnDate: 'Ngày trở về',
    returnNotNeeded: 'Không cần',
    datePlaceholder: 'Chọn ngày',
    timePlaceholder: 'Chọn giờ',
    missingReturn: 'Chọn ngày về cho chuyến khứ hồi.',
    returnBeforePickup: 'Vui lòng chọn ngày về cùng ngày đón hoặc muộn hơn.',
    prevMonth: 'Tháng trước',
    nextMonth: 'Tháng sau',
    chooseDate: 'Chọn ngày trên lịch',
    chooseTime: 'Chọn giờ đón',
    pastTime: 'Giờ đón đã qua. Vui lòng chọn thời gian khác.',
    invalidPhone: 'Vui lòng kiểm tra lại số điện thoại bạn vừa nhập.',
    routeAndQuote: 'Lộ trình và chi phí dự kiến',
    distance: 'Quãng đường',
    driveTime: 'Thời gian di chuyển',
    estimate: 'Giá tạm tính',
    mapHint: 'Nhập điểm đón và điểm đến để xem đường đi và giá dự kiến.',
    statusSearching: 'Đang tìm địa điểm…',
    statusMeasured: 'Quãng đường thực tế HTH đã đi',
    statusRoad: 'Theo lộ trình đường bộ',
    statusApprox: 'Vị trí xác định qua bản đồ',
    statusEstimate: 'Cự ly ước tính',
    statusSameArea: 'Trong cùng khu vực',
    statusUnknownPlace: 'Chưa tìm thấy địa chỉ trên bản đồ',
    statusRegion: 'Đón tại TP.HCM, đưa khách đi các tỉnh',
    sameAreaShort: 'Nội khu',
    sameAreaNote: 'Chuyến ngắn trong cùng khu vực áp dụng giá nội thành.',
    approxNote: 'Đây là vị trí do bản đồ gợi ý. HTH sẽ kiểm tra lại địa chỉ với bạn.',
    quoteNoteSuffix: (vehicle, roundTrip, days) =>
      `${vehicle}, ${!roundTrip ? 'một chiều' : days > 1 ? `khứ hồi, ${days} ngày` : 'khứ hồi trong ngày'}. Đã gồm xe, tài xế, nhiên liệu và phí cầu đường. ${days > 1 ? 'Chi phí ăn nghỉ của tài xế được ghi riêng trong báo giá. ' : ''}Điều phối viên sẽ xác nhận giá chính thức trước giờ khởi hành.`,
    quoteOnRequest: 'Liên hệ báo giá',
    quoteOnRequestNote: (vehicle) => `Bạn cứ gửi yêu cầu, HTH sẽ gọi lại báo giá ${vehicle} theo lịch trình.`,
    quoteNoteEmpty:
      'Bạn vẫn có thể gửi yêu cầu nếu không tìm thấy địa chỉ trên bản đồ. HTH sẽ gọi điện hoặc nhắn Zalo để báo giá.',
    sentTitle: 'HTH đã nhận được yêu cầu của bạn',
    sentTitleFallback: 'Vui lòng gửi yêu cầu qua kênh khác',
    sentDelivered: 'Điều phối viên HTH sẽ gọi lại để xác nhận dòng xe và giá thuê.',
    sentFallback: 'Bạn có thể gửi nội dung đã điền qua WhatsApp hoặc email. Nếu cần xe gấp, hãy nhắn Zalo hoặc gọi 0903 760 187.',
    sendZalo: 'Nhắn Zalo',
    email: 'Email',
    newRequest: 'Yêu cầu báo giá cho chuyến khác',
    serviceGroup: 'Chọn loại dịch vụ',
    services: [
      { id: 'airport', label: 'Đưa đón sân bay' },
      { id: 'hourly', label: 'Thuê theo giờ' },
      { id: 'daily', label: 'Thuê theo ngày' },
      { id: 'corporate', label: 'Doanh nghiệp' },
      { id: 'tour', label: 'Tour và đi tỉnh' },
    ],
    emailSubject: 'Đề nghị báo giá thuê xe',
    messageHeading: 'YÊU CẦU ĐẶT XE · HTH LIMOUSINE',
    messageLabels: {
      service: 'Dịch vụ', pickup: 'Điểm đón', dropoff: 'Điểm đến', when: 'Thời gian',
      passengers: 'Số khách', vehicle: 'Dòng xe', estimate: 'Giá tạm tính',
      customer: 'Khách hàng', note: 'Ghi chú', oneWay: 'Một chiều', roundTrip: 'Khứ hồi',
      located: 'định vị', returnDate: 'Ngày về',
    },
  },

  rates: { route: 'Tuyến', unit: 'Đơn vị: đồng.', onRequest: 'Liên hệ' },
  facts: {
    seats: 'Số chỗ', luggage: 'Hành lý', distance: 'Quãng đường',
    driveTime: 'Thời gian di chuyển', vehiclesSuited: 'Xe phù hợp', from: 'Giá từ',
  },
  footer: {
    blurb: (year) => `HTH cho thuê xe limousine và xe du lịch có tài xế tại TP.HCM từ năm ${year}.`,
    servicesHead: 'Dịch vụ', fleetHead: 'Các dòng xe', routesHead: 'Các tuyến phổ biến',
    contactHead: 'Liên hệ', operating: 'TP.HCM · Hỗ trợ đặt xe 24/7',
  },
  contactLabels: {
    hotline: 'Hotline', office: 'Văn phòng', email: 'Email', messaging: 'Nhắn tin',
    company: 'Công ty', booking: 'Đặt xe', openMap: 'Xem đường đến văn phòng →',
    headOffice: 'Trụ sở · TP. Hồ Chí Minh',
  },
};

const en: Dictionary = {
  htmlLang: 'en',
  skipToContent: 'Skip to content',
  homeLabel: 'HTH Limousine, home',
  mainNavLabel: 'Main navigation',
  breadcrumbLabel: 'Breadcrumb',
  menuOpen: 'Open menu',
  menuClose: 'Close menu',
  menuLabel: 'Menu',
  menuCloseLabel: 'Close',
  menuExplore: 'Explore',
  otherLanguage: 'VI',
  otherLanguageName: 'Tiếng Việt',
  callAction: 'Call',
  book: 'Book a car',
  chatZalo: 'Message on Zalo',
  home: 'Home',

  nav: {
    services: 'Services',
    fleet: 'Fleet',
    rates: 'Rates',
    about: 'About',
    journal: 'Travel guides',
    contact: 'Contact',
  },

  eyebrow: {
    services: 'Services',
    fleet: 'Fleet',
    rates: 'Rates',
    routes: 'Routes',
    contact: 'Contact',
    about: 'About HTH',
    clients: 'Clients',
    journal: 'Travel guides',
    faq: 'Common questions',
    booking: 'Book',
    included: 'What the price covers',
    howToBook: 'How it works',
    beforeYouBook: 'Before you book',
    theDrive: 'The drive',
    otherServices: 'Other services',
    otherRoutes: 'Other routes',
    suitsYou: 'Suited to',
  },

  cta: {
    title: 'Tell us where you need to be',
    body: 'Send a pickup point, a destination and a time. A coordinator calls back, confirms the car and fixes the price before you travel.',
    quote: 'Get a quote',
    details: 'Details →',
    seeAllFleet: 'See the whole fleet →',
    seeAll: 'See all →',
    readMore: 'Read more →',
  },

  booking: {
    title: 'Book a car or get a quote',
    note: 'Dispatch answers around the clock, including outside office hours',
    pickup: 'Pickup',
    pickupPlaceholder: 'Hotel, address, airport…',
    dropoff: 'Drop-off',
    dropoffPlaceholder: 'Destination or itinerary',
    date: 'Pickup date',
    time: 'Pickup time',
    passengers: 'Passengers',
    vehicle: 'Vehicle',
    vehicleAuto: 'Recommend one for me',
    trip: 'Trip',
    oneWay: 'One way',
    roundTrip: 'Return',
    phone: 'Phone / Zalo / WhatsApp',
    phonePlaceholder: 'So we can call you back',
    name: 'Your name',
    namePlaceholder: 'Mr / Ms',
    note2: 'Anything else',
    notePlaceholder: 'Flight number, child seat, name board…',
    submit: 'Send request',
    sending: 'Sending…',
    consent: {
      before: 'I agree that HTH Limousine may use my name and phone number to quote, confirm and contact me about this trip, as set out in the ',
      link: 'privacy policy',
      after: '. I can withdraw this consent at any time.',
    },
    missingConsent: 'Please tick the consent box so we can contact you with a quote.',
    missingDateTime: 'Please choose a pickup date and time.',
    returnDate: 'Return date',
    returnNotNeeded: 'Not needed',
    datePlaceholder: 'Select date',
    timePlaceholder: 'Select time',
    missingReturn: 'Please choose a return date for the round trip.',
    returnBeforePickup: 'The return date must be on or after the pickup date.',
    prevMonth: 'Previous month',
    nextMonth: 'Next month',
    chooseDate: 'Choose a date on the calendar',
    chooseTime: 'Choose a pickup time',
    pastTime: 'That pickup time has already passed. Please choose another.',
    invalidPhone: 'That phone number does not look right. Please check it.',
    routeAndQuote: 'Route and indicative price',
    distance: 'Distance',
    driveTime: 'Drive time',
    estimate: 'Indicative price',
    mapHint: 'Enter a pickup and a destination and the map draws the route and prices it.',
    statusSearching: 'Looking up the address…',
    statusMeasured: 'Distance measured by HTH',
    statusRoad: 'Road route',
    statusApprox: 'Located on the map',
    statusEstimate: 'Estimated distance',
    statusSameArea: 'Same area',
    statusUnknownPlace: 'Place not found yet',
    statusRegion: 'Ho Chi Minh City and the south',
    sameAreaShort: 'Local',
    sameAreaNote: 'Trips within one area use the city rate.',
    approxNote: 'The address was located automatically; a coordinator will check it.',
    quoteNoteSuffix: (vehicle, roundTrip, days) =>
      `${vehicle}, ${!roundTrip ? 'one way' : days > 1 ? `return, ${days} days` : 'same-day return'}. Covers the car, the chauffeur, fuel and tolls. ${days > 1 ? 'The chauffeur’s meals and lodging are listed separately in the quote. ' : ''}A coordinator confirms the final price before the car sets off.`,
    quoteOnRequest: 'Price on request',
    quoteOnRequestNote: (vehicle) => `Send the request and we will call back with a price for the ${vehicle}.`,
    quoteNoteEmpty:
      'If the map cannot find a place, send the request anyway and we will quote by phone or Zalo.',
    sentTitle: 'Request received',
    sentTitleFallback: 'One more step',
    sentDelivered: 'Your request is with dispatch. We will call shortly to confirm the car and the price.',
    sentFallback: 'Your request is written out below. Send it by WhatsApp or email, message us on Zalo, or call the hotline.',
    sendZalo: 'Message on Zalo',
    email: 'Email',
    newRequest: 'Send another request',
    serviceGroup: 'Choose a service',
    services: [
      { id: 'airport', label: 'Airport transfer' },
      { id: 'hourly', label: 'By the hour' },
      { id: 'daily', label: 'By the day' },
      { id: 'corporate', label: 'Corporate' },
      { id: 'tour', label: 'Tours, intercity' },
    ],
    emailSubject: 'Booking request from the website',
    messageHeading: 'BOOKING REQUEST · HTH LIMOUSINE',
    messageLabels: {
      service: 'Service', pickup: 'Pickup', dropoff: 'Drop-off', when: 'When',
      passengers: 'Passengers', vehicle: 'Vehicle', estimate: 'Estimate',
      customer: 'Customer', note: 'Notes', oneWay: 'One way', roundTrip: 'Return',
      located: 'located as', returnDate: 'Return date',
    },
  },

  rates: { route: 'Route', unit: 'In Vietnamese dong.', onRequest: 'On request' },
  facts: {
    seats: 'Seats', luggage: 'Luggage', distance: 'Distance',
    driveTime: 'Drive time', vehiclesSuited: 'Suitable vehicles', from: 'From',
  },
  footer: {
    blurb: (year) => `Chauffeured limousines and passenger vehicles in Ho Chi Minh City since ${year}.`,
    servicesHead: 'Services', fleetHead: 'Fleet', routesHead: 'Routes',
    contactHead: 'Contact', operating: 'Ho Chi Minh City · Dispatch on duty 24/7',
  },
  contactLabels: {
    hotline: 'Hotline', office: 'Office', email: 'Email', messaging: 'Messaging',
    company: 'Company', booking: 'Booking', openMap: 'Open in Maps →',
    headOffice: 'Head office · Ho Chi Minh City',
  },
};

export function t(locale: Locale, messages?: Messages): Dictionary {
  if (locale === 'vi') return vi;
  if (locale === 'en') return en;
  const { data, text } = translator(locale, messages);
  const copy = data(en);
  copy.htmlLang = htmlLang(locale);
  copy.booking.quoteNoteSuffix = (vehicle, roundTrip, days) => text(
    !roundTrip
      ? '{vehicle}, one way. Covers the car, the chauffeur, fuel and tolls. A coordinator confirms the final price before the car sets off.'
      : days > 1
        ? '{vehicle}, return, {days} days. Covers the car, the chauffeur, fuel and tolls. The chauffeur’s meals and lodging are listed separately in the quote. A coordinator confirms the final price before the car sets off.'
        : '{vehicle}, same-day return. Covers the car, the chauffeur, fuel and tolls. A coordinator confirms the final price before the car sets off.',
    { vehicle, days },
  );
  copy.booking.quoteOnRequestNote = (vehicle) => text('Send the request and we will call back with a price for the {vehicle}.', { vehicle });
  copy.footer.blurb = (year) => text('Chauffeured limousines and passenger vehicles in Ho Chi Minh City since {year}.', { year });
  return copy;
}

/* -------------------------------------------------------------------------- */
/* Content helpers                                                            */
/* -------------------------------------------------------------------------- */

/**
 * Merge an entry's English block over its Vietnamese fields, so a page can read
 * one shape regardless of language. Vietnamese entries pass straight through.
 */
export function localised<T extends { en?: Partial<T> }>(item: T, locale: Locale): T {
  return locale !== 'vi' ? ({ ...item, ...item.en } as T) : item;
}

/** Path builders, so a link is written once and resolves per language. */
export const paths = {
  home: (l: Locale) => localeHref(l, '/'),
  service: (l: Locale, slug: string) => localeHref(l, `/${slug}`),
  fleet: (l: Locale) => localeHref(l, l !== 'vi' ? '/fleet' : '/doi-xe'),
  vehicle: (l: Locale, slug: string) => localeHref(l, `${l !== 'vi' ? '/fleet' : '/doi-xe'}/${slug}`),
  routes: (l: Locale) => localeHref(l, l !== 'vi' ? '/routes' : '/tuyen-duong'),
  route: (l: Locale, slug: string) => localeHref(l, `${l !== 'vi' ? '/routes' : '/tuyen-duong'}/${slug}`),
  rates: (l: Locale) => localeHref(l, l !== 'vi' ? '/rates' : '/bang-gia'),
  clients: (l: Locale) => l !== 'vi' && l !== 'en' ? localeHref(l, '/#khach-hang') : localeHref(l, l !== 'vi' ? '/clients' : '/khach-hang'),
  about: (l: Locale) => localeHref(l, l !== 'vi' ? '/about' : '/ve-chung-toi'),
  contact: (l: Locale) => localeHref(l, l !== 'vi' ? '/contact' : '/lien-he'),
  booking: (l: Locale) => localeHref(l, l !== 'vi' ? '/book' : '/dat-xe'),
  journal: (l: Locale) => localeHref(l, l !== 'vi' ? '/guides' : '/cam-nang'),
  privacy: (l: Locale) => localeHref(l, l !== 'vi' ? '/privacy' : '/chinh-sach-bao-mat'),
  article: (l: Locale, slug: string) => localeHref(l, `${l !== 'vi' ? '/guides' : '/cam-nang'}/${slug}`),
};

export const otherLocale = (l: Locale): Locale => (l === 'vi' ? 'en' : 'vi');

/** Thai dates default to the Buddhist year (2569). The Thai text on the site uses 2026, so dates do too. */
export const calendarLocale = (locale: Locale): string => (locale === 'th' ? 'th-u-ca-gregory' : locale);
