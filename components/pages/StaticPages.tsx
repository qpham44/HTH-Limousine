import type { Metadata } from 'next';
import Link from 'next/link';
import { rateRows } from '@/data/rates';
import { routes } from '@/data/routes';
import { services } from '@/data/services';
import { site } from '@/lib/site';
import { localised, paths, t, type Locale } from '@/lib/i18n';
import { alternates } from '@/lib/routeMap';
import { pageOpenGraph } from '@/lib/seo';
import BookingModule from '@/components/booking/BookingModule';
import AboutFilm from '@/components/about/AboutFilm';
import GoogleMapEmbed from '@/components/site/GoogleMapEmbed';
import InView from '@/components/site/InView';
import JsonLd, { breadcrumbLd, faqLd } from '@/components/site/JsonLd';
import {
  Breadcrumbs,
  Checklist,
  CtaBand,
  FaqList,
  LinkList,
  RelatedGuides,
  PageHero,
  pageStyles,
} from '@/components/site/PageParts';
import RateTable from '@/components/rates/RateTable';
import clientStyles from '@/app/(vi)/khach-hang/clients.module.css';
import contactStyles from '@/app/(vi)/lien-he/contact.module.css';
import bookingStyles from '@/app/(vi)/dat-xe/booking.module.css';

const C = {
  vi: {
    servicesTitle: 'Dịch vụ thuê xe có tài xế tại TP.HCM',
    servicesDescription:
      'Sáu nhóm dịch vụ của HTH Limousine tại TP.HCM: đưa đón sân bay Tân Sơn Nhất, thuê xe theo giờ, theo ngày, theo tháng, đưa đón doanh nghiệp và tour đi tỉnh.',
    servicesH1: 'Từ một chuyến ra sân bay đến tuyến đưa đón cả công ty',
    servicesLead:
      'Chuyến nào cũng theo một quy trình: thống nhất lịch trình, chọn xe hợp với số khách và hành lý, chốt giá trước khi khởi hành.',
    servicesCtaTitle: 'Nhu cầu nằm ngoài các nhóm trên?',
    servicesCtaBody: 'Đoàn phim, lịch lưu diễn hay đón đoàn ngoại giao. Bạn mô tả nhu cầu, chúng tôi sắp xếp xe và tài xế.',
    servicesMore: 'Xem thông tin xe →',

    ratesTitle: 'Bảng giá thuê xe có tài xế TP.HCM năm 2027',
    ratesDescription:
      'Bảng giá thuê xe 4, 7, 9, 12, 29 và 45 chỗ có tài xế tại TP.HCM: sân bay, theo ngày, đi Vũng Tàu, Đà Lạt, Phan Thiết, Cần Thơ. Gọi 0903 760 187.',
    ratesH1: 'Biết trước giá thuê cho cả chuyến',
    ratesLead:
      'Giá trong bảng áp dụng cho cả xe, đã bao gồm tài xế, nhiên liệu và phí cầu đường. Nếu đi đúng lịch trình đã xác nhận, bạn chỉ thanh toán số tiền đã thống nhất.',
    ratesCaption: 'Giá tính bằng đồng Việt Nam cho một chiều hoặc theo thời lượng ghi ở từng dòng.',
    ratesNote:
      'Bạn chưa thấy tuyến cần tìm? Gửi lịch trình để HTH báo giá riêng.',
    includedH2: 'Giá đã bao gồm những gì',
    includedLead:
      'HTH sẽ báo trước nếu có chi phí ngoài các khoản dưới đây.',
    included: [
      'Xe đúng dòng đã xác nhận',
      'Tài xế riêng',
      'Nhiên liệu trong phạm vi lịch trình',
      'Phí cầu đường và cao tốc',
      'Bảo hiểm hành khách',
      'Vệ sinh và kiểm tra xe trước mỗi chuyến',
    ],
    byRoute: 'Chi tiết từng tuyến đường',
    byRouteLead: 'Chọn tuyến để xem quãng đường, thời gian di chuyển và các điểm dừng.',
    ratesFaqH2: 'Câu hỏi về giá',
    ratesFaqLead: (phone: string) => `Cần giải thích thêm về giá thuê? Gọi HTH theo số ${phone}.`,
    ratesFaq: [
      {
        q: 'Giá trong bảng đã là giá cuối cùng chưa?',
        a: 'Giá áp dụng cho tuyến và thời lượng ghi trong bảng. Nếu bạn muốn ghé thêm điểm, đổi đường đi hoặc kéo dài thời gian thuê, HTH sẽ báo giá mới để bạn xác nhận trước.',
      },
      {
        q: 'Đi nhiều ngày thì nên chọn BMW 5 Series hay Kia Carnival?',
        a: 'BMW 5 Series hợp với nhóm tối đa 3 khách và 2 vali lớn. Đi đông hơn hoặc mang nhiều hành lý, bạn nên chọn Kia Carnival: 6 khách, 4 vali lớn, và giá bằng BMW ở hầu hết các gói nhiều ngày.',
      },
      {
        q: 'Giá có thay đổi theo mùa không?',
        a: 'Giá có thể thay đổi vào dịp lễ và những cuối tuần cao điểm. HTH sẽ báo giá theo ngày bạn chọn trước khi bạn xác nhận đặt xe.',
      },
      {
        q: 'HTH tính giá thuê xe theo tháng như thế nào?',
        a: 'Giá phụ thuộc vào số chuyến, quãng đường và giờ đưa đón. Sau khi nhận lịch dự kiến, HTH sẽ khảo sát tuyến và gửi báo giá cho doanh nghiệp.',
      },
    ],

    clientsTitle: 'Khách hàng của HTH Limousine',
    clientsDescription:
      'Đoàn nghệ sĩ quốc tế, phòng thương mại, doanh nghiệp sản xuất và hãng lữ hành đã tin chọn HTH: DJ Hardwell, Hà Anh Vũ, AmCham, Uber, Unilever, Logitem, Asian Trails.',
    clientsH1: 'Khách hàng tiêu biểu của HTH',
    clientsLead:
      'Đoàn nghệ sĩ, phòng thương mại, doanh nghiệp sản xuất và hãng lữ hành quốc tế. Phần lớn quay lại vì cùng một lý do: xe chạy đúng lịch đã hẹn.',
    notable: [
      {
        name: 'DJ Hardwell',
        what: 'Đưa đón nghệ sĩ trong đêm diễn tại TP.HCM',
        detail:
          'Lịch trình của một đêm diễn khác hẳn một chuyến đi thông thường: giờ ra sân bay, giờ sound check, giờ lên sân khấu và giờ rời đi đều có thể thay đổi. Nhiệm vụ của chúng tôi là bảo đảm xe luôn có mặt đúng chỗ, dù lịch trình biến động thế nào.',
      },
      {
        name: 'Hà Anh Vũ',
        what: 'Xe riêng phục vụ siêu mẫu',
        detail: 'Xe riêng nhiều ngày liền, một tài xế cố định, và lịch trình được giữ kín. Ba điều này quan trọng ngang nhau.',
      },
    ],
    corporateH2: 'Hợp đồng và tuyến cố định',
    corporateLead:
      'Đưa đón nhân viên, tuyến nhà máy, đón đoàn và xe phục vụ khách của doanh nghiệp. Mảng công việc này ít người thấy nhưng chiếm phần lớn lịch chạy hằng tuần.',
    corporate: [
      { name: 'AmCham', what: 'Đưa đón đoàn và sự kiện' },
      { name: 'Uber', what: 'Hợp đồng đưa đón doanh nghiệp' },
      { name: 'Unilever', what: 'Tuyến đưa đón nhân viên' },
      { name: 'Logitem', what: 'Tuyến nhà máy' },
      { name: 'Asian Trails', what: 'Đoàn khách du lịch quốc tế' },
    ],
    whyEyebrow: 'Vì sao khách hàng quay lại',
    whyH2: 'Khác biệt nằm ở lúc kế hoạch thay đổi',
    why: [
      'Xe của các đơn vị trong ngành phần lớn giống nhau. Chỗ khác nhau là cách xử lý khi lịch trình không như dự tính: chuyến bay trễ bốn tiếng, đoàn cần thêm một xe lúc chín giờ tối, hay tài xế phải chờ thêm hai tiếng ở nơi không có chỗ đỗ.',
      'HTH là đơn vị đầu tiên đưa D’Car Limousine về Việt Nam, và đó là lý do nhiều khách hàng tìm đến lần đầu. Còn lý do họ quay lại thì đơn giản hơn: gọi là có người nghe máy, và xe đến đúng hẹn.',
    ],
    clientsCtaTitle: 'Đoàn của bạn cần bao nhiêu xe?',
    clientsCtaBody: 'Sự kiện, hội nghị, lịch lưu diễn hay đón đoàn nhiều ngày. Bạn gửi lịch trình, phần điều phối đã có chúng tôi lo.',

    aboutTitle: 'HTH Limousine: thuê xe có tài xế tại TP.HCM từ 2011',
    aboutDescription:
      'HTH bắt đầu đưa đón khách tại TP.HCM năm 2011 và đưa D’Car Limousine vào phục vụ từ năm 2013. Tìm hiểu về đội xe và những người phụ trách từng chuyến đi.',
    aboutH1: '15 năm đưa đón khách từ TP.HCM',
    aboutLead: (year: number) =>
      `HTH bắt đầu ở Sài Gòn năm ${year} với vài chiếc xe và một số điện thoại. Đến nay, chúng tôi đã chạy hơn 6.000 chuyến, có đội xe từ 4 đến 47 chỗ và điều phối viên trực suốt ngày đêm.`,
    dcarH2: 'Chiếc D’Car đầu tiên ở Việt Nam là của HTH',
    dcar: [
      'Khi chưa có đơn vị nào tại Việt Nam khai thác dòng D’Car, HTH là đơn vị đầu tiên đưa dòng xe này về. Quyết định đó đã định hình con đường phát triển của công ty: khoang khách rộng, ghế ngả sâu, khoang hành lý riêng, và cách phục vụ phải tương xứng với chiếc xe.',
      'Hiện nay HTH khai thác D’Car trên hai nền xe Hyundai Solati và Ford Transit, bên cạnh sedan, MPV, xe 16 chỗ và xe khách 45 chỗ. Dù vậy, D’Car vẫn là dòng xe được khách hàng quan tâm nhiều nhất.',
    ],
    principlesEyebrow: 'Cách chúng tôi làm việc',
    principlesH2: 'Ba nguyên tắc không thay đổi',
    principles: [
      {
        title: 'Tài xế gắn bó lâu năm',
        body: 'Phần lớn tài xế đã gắn bó với HTH nhiều năm. Họ mặc đồng phục, quen quy trình đón khách quốc tế và nói được tiếng Anh khi cần. Khách quen hay yêu cầu đích danh tài xế, và chúng tôi đáp ứng được vì đội ngũ ít thay đổi.',
      },
      {
        title: 'Xe được kiểm tra trước mỗi chuyến',
        body: 'Bảo dưỡng theo lịch cố định, vệ sinh trước giờ đón. Nếu có sự cố dọc đường, điều phối viên cho xe khác tới ngay. Vì vậy HTH luôn giữ xe dự phòng, không cho chạy hết số xe mỗi ngày.',
      },
      {
        title: 'Linh hoạt khi lịch trình thay đổi',
        body: 'Chuyến bay trễ giờ, thêm điểm dừng hay đổi lộ trình giữa chừng. Một người phụ trách theo chuyến từ lúc báo giá đến khi trả khách, nên bạn không phải kể lại với người thứ hai.',
      },
    ],
    processEyebrow: 'Quy trình',
    processH2: 'Một chuyến xe được thực hiện ra sao',
    process: [
      { title: 'Bạn gửi lịch trình', body: 'Qua biểu mẫu, Zalo hoặc điện thoại: điểm đón, điểm đến, ngày giờ và số khách.' },
      { title: 'Chúng tôi báo giá', body: 'Một mức giá trọn gói cho đúng lịch trình, kèm đề xuất dòng xe nếu bạn chưa chọn.' },
      { title: 'Xác nhận xe', body: 'Bạn nhận thông tin xe và tài xế trước ngày đi, không phải chờ đến sát giờ.' },
      { title: 'Khởi hành', body: 'Tài xế nắm đầy đủ lịch trình. Nếu có phát sinh dọc đường, bạn gọi điều phối viên, số máy luôn có người trực 24/7.' },
    ],
    seeFleet: 'Xem các dòng xe →',

    contactTitle: 'Liên hệ đặt xe và nhận báo giá',
    contactDescription:
      'Gọi 0903 760 187 bất cứ lúc nào hoặc gửi lịch trình qua Zalo, WhatsApp hay email sales4@hth.com.vn. Văn phòng HTH tại tòa nhà Millennium, 132 Bến Vân Đồn, TP.HCM.',
    contactH1: 'Liên hệ đặt xe',
    urgent: 'Điện thoại hỗ trợ 24/7',
    sendRequest: 'Gửi lịch trình để nhận báo giá →',
    officeName: 'Millennium, Bến Vân Đồn',

    bookingTitle: 'Đặt xe có tài xế và nhận báo giá',
    bookingDescription:
      'Gửi lịch trình để HTH tư vấn dòng xe và báo giá. Bạn có thể xem trước quãng đường và chi phí dự kiến ngay trên bản đồ.',
    bookingH1: 'Nhận báo giá theo lịch trình của bạn',
    bookingLead:
      'Bạn có thể nhập tên khu vực, khách sạn hoặc địa chỉ cụ thể. Bản đồ sẽ hiển thị quãng đường, thời gian đi và giá dự kiến. HTH sẽ liên hệ để xác nhận giá chính thức.',
    urgentLabel: 'Cần xe gấp',
    urgentBody: 'Nếu cần xe gấp, hãy gọi 0903 760 187. Điều phối viên trực 24/7.',
    afterEyebrow: 'Sau khi gửi',
    afterH2: 'Các bước tiếp theo',
    afterLead: 'Sau khi nhận yêu cầu, HTH sẽ liên hệ để bạn kiểm tra lịch trình và xác nhận giá thuê.',
    after: [
      'Điều phối viên gọi lại để xác nhận xe và chốt giá',
      'Trước ngày đi, HTH gửi bạn biển số xe và thông tin tài xế.',
      'Tài xế liên hệ trước giờ đón',
      'Trong chuyến đi, bạn có thể gọi trực tiếp cho điều phối viên nếu cần hỗ trợ.',
    ],
    whichServiceH2: 'Bạn cần tư vấn chọn dịch vụ?',
    whichServiceLead: 'Chọn từng dịch vụ để xem giá thuê và các khoản đã bao gồm. Bạn cũng có thể gửi lịch trình để HTH tư vấn.',
  },

  en: {
    servicesTitle: 'Chauffeured car services in Ho Chi Minh City',
    servicesDescription:
      'What HTH does in Ho Chi Minh City: Tan Son Nhat airport transfers, hourly, daily and monthly hire, corporate shuttles and intercity trips.',
    servicesH1: 'Our services, one way of working',
    servicesLead:
      'Collecting one guest from the airport or running a shuttle for a whole company, the process is the same: fix the schedule, fix the car, fix the price before anyone sets off.',
    servicesCtaTitle: 'Something not on the list?',
    servicesCtaBody: 'Film crews, artist tours, diplomatic parties. Call and describe the situation and we will arrange it.',
    servicesMore: 'Read more →',

    ratesTitle: 'Limousine rental prices, Ho Chi Minh City 2027',
    ratesDescription:
      'All-in rates from HTH Limousine: airport transfers, half and full days in the city, and routes out to the provinces, for vehicles from 4 to 45 seats.',
    ratesH1: 'One price, agreed before the car sets off',
    ratesLead:
      'A single figure for the whole trip, covering the car, the chauffeur, fuel and tolls. There is no second price list waiting at the end of the journey.',
    ratesCaption: 'In Vietnamese dong. One way or all-in for the duration shown on each row.',
    ratesNote:
      'For a route or a plan that is not in the table, use the quote tool on the home page for an indicative figure, or call the hotline for an exact one.',
    includedH2: 'What sits inside the number',
    includedLead:
      'If anything falls outside it, the coordinator tells you before you confirm. That is the whole of our pricing policy.',
    included: [
      'The vehicle class you confirmed',
      'The chauffeur',
      'Fuel across the agreed itinerary',
      'Road and expressway tolls',
      'Passenger insurance',
      'Cleaning and a check before every trip',
    ],
    byRoute: 'Look at a route in detail',
    byRouteLead: 'Every route has its own page with the distance, the real drive time and what is worth knowing before you go.',
    ratesFaqH2: 'About the prices',
    ratesFaqLead: (phone: string) => `If something is still unclear, call ${phone}.`,
    ratesFaq: [
      {
        q: 'Is the table price the final price?',
        a: 'It is the all-in price for exactly the route and duration shown. If the plan changes, adding a stop, running longer, taking a different road, the coordinator gives you the revised figure before you confirm.',
      },
      {
        q: 'For a trip of several days, BMW 5 Series or Kia Carnival?',
        a: 'The BMW suits up to three passengers with two large cases. For more people or more luggage, take the Kia Carnival: six passengers, four large cases, and the same price as the BMW on most multi-day packages.',
      },
      {
        q: 'Do prices change with the season?',
        a: 'Busy weekends and public holidays sit at a different level. The coordinator gives you the figure for your actual date when quoting, rather than letting it appear at the end.',
      },
      {
        q: 'How do monthly company bookings work?',
        a: 'Monthly contracts are priced separately on the number of runs, the distance and the hours. Send the route and we survey it before quoting.',
      },
    ],

    clientsTitle: 'HTH Limousine clients',
    clientsDescription:
      'Artists, chambers of commerce, manufacturers and tour operators who travel with HTH: DJ Hardwell, Ha Anh Vu, AmCham, Uber, Unilever, Asian Trails.',
    clientsH1: 'A few of the names that have travelled with us',
    clientsLead:
      'Artist parties, chambers of commerce, manufacturers and international tour operators. Most come back for the same reason: the schedule runs as agreed.',
    notable: [
      {
        name: 'DJ Hardwell',
        what: 'Artist transport, show in Ho Chi Minh City',
        detail:
          'A show night runs on a different kind of schedule. Airport time, sound check, stage time and departure can all move. Our job is that the car is in the right place when they do.',
      },
      {
        name: 'Ha Anh Vu',
        what: 'Private car for the supermodel',
        detail: 'A private car over several days, the same chauffeur, and discretion. All three matter equally.',
      },
    ],
    corporateH2: 'Contracts and fixed routes',
    corporateLead:
      'Staff shuttles, factory routes, delegation transfers and cars for company visitors. Nobody sees this part of the work, and it fills most of the week.',
    corporate: [
      { name: 'AmCham', what: 'Delegation transfers and events' },
      { name: 'Uber', what: 'Corporate transport contract' },
      { name: 'Unilever', what: 'Staff routes' },
      { name: 'Logitem', what: 'Factory routes' },
      { name: 'Asian Trails', what: 'Inbound tour groups' },
    ],
    whyEyebrow: 'Why they come back',
    whyH2: 'Not because of the car',
    why: [
      'The cars in this industry are largely the same. What differs is what happens when the plan does not hold: a flight four hours late, a group that needs an extra vehicle at nine at night, a chauffeur waiting two extra hours at an address with nowhere to park.',
      'HTH was the first company to bring the D’Car limousine to Vietnam, and that is why many people call the first time. Why they call again is simpler: someone answers, and the car turns up.',
    ],
    clientsCtaTitle: 'How many cars does your group need?',
    clientsCtaBody: 'Events, conferences, tour schedules or multi-day delegations. Send the plan and we handle the dispatch.',

    aboutTitle: 'About HTH Limousine',
    aboutDescription:
      'HTH has run in Ho Chi Minh City since 2011 and was first to bring the D’Car limousine to Vietnam. Over 6,000 trips, 4 to 47 seats, dispatch 24/7.',
    aboutH1: 'Fifteen years, mostly work nobody sees',
    aboutLead: (year: number) =>
      `HTH started in ${year} in Saigon with a handful of cars and one phone number. Today that is over 6,000 trips, a fleet from 4 to 47 seats, and a dispatch desk staffed through the night.`,
    dcarH2: 'The first D’Car in Vietnam was ours',
    dcar: [
      'When nobody in Vietnam was running the D’Car, HTH brought the first one in. That decision shaped everything after it: a wide cabin, deep-reclining seats, a separate luggage hold, and a standard of service that had to keep up with the car.',
      'Today HTH runs two D’Car platforms, on the Hyundai Solati and the Ford Transit, alongside sedans, MPVs, a 16-seat van and 45-seat coaches. The D’Car is still what people ask for most.',
    ],
    principlesEyebrow: 'How we work',
    principlesH2: 'Three things that do not change',
    principles: [
      {
        title: 'Chauffeurs who stay',
        body: 'Most of our chauffeurs have been here for years. Uniformed, used to receiving international guests, English-speaking when a guest needs it. Regulars often ask for someone by name, and we can honour that because the drivers do not turn over.',
      },
      {
        title: 'Every car checked before it goes out',
        body: 'A fixed service schedule and a clean before each pickup. If something fails on the road, the coordinator sends a replacement immediately. That is why we hold spare vehicles instead of running every car every day.',
      },
      {
        title: 'Plans change, and that is normal',
        body: 'A delayed flight, an added stop, a different road halfway. One person owns your trip from the quote to the drop-off, so you never have to explain it twice.',
      },
    ],
    processEyebrow: 'Process',
    processH2: 'How a trip actually runs',
    process: [
      { title: 'You send the plan', body: 'By form, Zalo or phone. Pickup, destination, date and time, how many people.' },
      { title: 'We quote', body: 'One all-in figure for that exact plan, with a vehicle suggestion if you are unsure.' },
      { title: 'The car is confirmed', body: 'You get the vehicle and chauffeur details before the day, not at the last minute.' },
      { title: 'You travel', body: 'The chauffeur has the full plan. Anything that comes up on the road goes to the coordinator, on a number staffed 24/7.' },
    ],
    seeFleet: 'See the fleet →',

    contactTitle: 'Contact HTH Limousine',
    contactDescription:
      'Hotline 0903 760 187 staffed 24/7, plus Zalo, WhatsApp and sales4@hth.com.vn. Office at Millennium tower, 132 Ben Van Don, Ho Chi Minh City.',
    contactH1: 'Contact HTH Limousine',
    urgent: 'Điện thoại hỗ trợ 24/7',
    sendRequest: 'Send a request and get a quote →',
    officeName: 'Millennium, Ben Van Don',

    bookingTitle: 'Book a car and get a quote',
    bookingDescription:
      'Send a pickup, a destination and a time for an all-in quote. See the route and an indicative price on the page, or call 0903 760 187.',
    bookingH1: 'Send the plan, get a price',
    bookingLead:
      'Type a pickup and a destination, an area, a hotel or a street address, to see the distance, the drive time and an indicative price right on the page. A coordinator confirms the final figure.',
    urgentLabel: 'Need a car now',
    urgentBody: 'On duty 24/7. Calling is quicker than the form, and whoever answers knows what is free.',
    afterEyebrow: 'After you send it',
    afterH2: 'What happens next',
    afterLead: 'There is no step you have to chase. We make contact, you confirm.',
    after: [
      'A coordinator calls to confirm the car and fix the price',
      'You get the chauffeur details and plate number before the day',
      'The chauffeur messages before pickup',
      'Anything on the road goes straight to the coordinator, not to a call centre',
    ],
    whichServiceH2: 'Not sure which service you need',
    whichServiceLead: 'Each service page sets out what it covers and what it costs. Or just send the plan and we will suggest one.',
  },
} as const;

/* Rates --------------------------------------------------------------------- */

export function ratesMetadata(locale: Locale): Metadata {
  return {
    title: C[locale].ratesTitle,
    description: C[locale].ratesDescription,
    alternates: { canonical: paths.rates(locale), languages: alternates('/bang-gia') },
    openGraph: pageOpenGraph({
      locale,
      title: C[locale].ratesTitle,
      description: C[locale].ratesDescription,
      path: paths.rates(locale),
    }),
  };
}

export function RatesPage({ locale = 'vi' }: { locale?: Locale }) {
  const copy = t(locale);
  const c = C[locale];
  const trail = [{ name: copy.nav.rates, href: paths.rates(locale) }];

  return (
    <>
      <JsonLd data={breadcrumbLd(trail)} />
      <JsonLd data={faqLd([...c.ratesFaq])} />
      <Breadcrumbs trail={trail} locale={locale} />

      <PageHero
        eyebrow={copy.eyebrow.rates}
        title={c.ratesH1}
        lead={c.ratesLead}
        image="/img/photos/v1/pages/bang-gia.webp"
        imageAlt="BMW màu đen chạy qua trung tâm Sài Gòn lúc chập tối"
        locale={locale}
      />

      <section className="section--tight">
        <div className="wrap">
          <RateTable rows={rateRows} caption={c.ratesCaption} note={c.ratesNote} locale={locale} />
        </div>
      </section>

      <section className="section section--alt section--rule-top">
        <div className="wrap">
          <div className={pageStyles.split}>
            <div className="stack stack-20">
              <h2>{c.includedH2}</h2>
              <p className="u-lead">{c.includedLead}</p>
            </div>
            <Checklist items={[...c.included]} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="head">
            <div className="head-title">
              <h2>{c.byRoute}</h2>
            </div>
            <p className="u-lead">{c.byRouteLead}</p>
          </div>
          <LinkList
            items={routes.map((base) => {
              const route = localised(base, locale);
              return { href: paths.route(locale, route.slug), label: `${route.h1} · ${base.km} km` };
            })}
          />
        </div>
      </section>

      <section className="section section--alt section--rule-top">
        <div className="wrap">
          <div className={pageStyles.split}>
            <div className="stack stack-20">
              <h2>{c.ratesFaqH2}</h2>
              <p className="u-lead">{c.ratesFaqLead(site.phone.display)}</p>
            </div>
            <FaqList faq={[...c.ratesFaq]} />
          </div>
        </div>
      </section>

      <RelatedGuides page="bang-gia" locale={locale} />

      <section className="section--tight">
        <div className="wrap">
          <CtaBand locale={locale} />
        </div>
      </section>
    </>
  );
}

/* Clients ------------------------------------------------------------------- */

export function clientsMetadata(locale: Locale): Metadata {
  return {
    title: C[locale].clientsTitle,
    description: C[locale].clientsDescription,
    alternates: { canonical: paths.clients(locale), languages: alternates('/khach-hang') },
    openGraph: pageOpenGraph({
      locale,
      title: C[locale].clientsTitle,
      description: C[locale].clientsDescription,
      path: paths.clients(locale),
    }),
  };
}

export function ClientsPage({ locale = 'vi' }: { locale?: Locale }) {
  const copy = t(locale);
  const c = C[locale];
  const trail = [{ name: copy.eyebrow.clients, href: paths.clients(locale) }];

  return (
    <>
      <JsonLd data={breadcrumbLd(trail)} />
      <Breadcrumbs trail={trail} locale={locale} />

      <PageHero
        eyebrow={copy.eyebrow.clients}
        title={c.clientsH1}
        lead={c.clientsLead}
        image="/img/photos/v1/pages/bai-doan-16-khach.webp"
        imageAlt="Hai xe Hyundai Solati của HTH đỗ trước trung tâm hội nghị"
        locale={locale}
      />

      <section className="section--tight">
        <div className="wrap">
          <div className={clientStyles.notable}>
            {c.notable.map((client) => (
              <article key={client.name} className={clientStyles.notableItem}>
                <div className="stack stack-10">
                  <span className="label">{client.what}</span>
                  <h2 className={clientStyles.notableName}>{client.name}</h2>
                </div>
                <p className={clientStyles.notableDetail}>{client.detail}</p>
                {/* Photography pending from HTH; permission is already confirmed. */}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt section--rule-top">
        <div className="wrap">
          <div className="head">
            <div className="head-title">
              <h2>{c.corporateH2}</h2>
            </div>
            <p className="u-lead">{c.corporateLead}</p>
          </div>

          <div className={clientStyles.list}>
            {c.corporate.map((client) => (
              <div key={client.name} className={clientStyles.listItem}>
                <span className={clientStyles.listName}>{client.name}</span>
                <span className={clientStyles.listWhat}>{client.what}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className={pageStyles.split}>
            <div className="stack stack-20">
              <h2>{c.whyH2}</h2>
            </div>
            <div className="stack stack-20">
              {c.why.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="u-lead">{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section--tight">
        <div className="wrap">
          <CtaBand title={c.clientsCtaTitle} body={c.clientsCtaBody} locale={locale} />
        </div>
      </section>
    </>
  );
}

/* About --------------------------------------------------------------------- */

export function aboutMetadata(locale: Locale): Metadata {
  return {
    title: locale === 'vi' ? { absolute: C[locale].aboutTitle } : C[locale].aboutTitle,
    description: C[locale].aboutDescription,
    alternates: { canonical: paths.about(locale), languages: alternates('/ve-chung-toi') },
    openGraph: pageOpenGraph({
      locale,
      title: C[locale].aboutTitle,
      description: C[locale].aboutDescription,
      path: paths.about(locale),
    }),
  };
}

/**
 * Plain facts about the company, in question form. Search engines and AI
 * assistants quote this block when someone asks who HTH Limousine is, so every
 * answer stands on its own and repeats only what the site states elsewhere.
 */
const ABOUT_FAQ = {
  vi: {
    h2: 'Vài điều khách hay hỏi về HTH',
    intro:
      'HTH Limousine cho thuê xe có tài xế tại TP.HCM từ năm 2011. Đội xe có từ sedan 4 chỗ đến xe khách 45 chỗ, chạy đưa đón sân bay, thuê theo giờ, theo ngày, phục vụ doanh nghiệp và đi các tỉnh.',
    faq: [
      {
        q: 'HTH Limousine là công ty nào, văn phòng ở đâu?',
        a: 'HTH Limousine là thương hiệu của Công ty Cổ phần Đầu tư Phát Triển HTH. Văn phòng ở B3.21 và B3.22, tòa nhà Millennium, 132 Bến Vân Đồn, phường Khánh Hội, TP.HCM. Bạn gọi hoặc nhắn Zalo số 0903 760 187 vào giờ nào cũng có người trực, hoặc gửi thư đến sales4@hth.com.vn.',
      },
      {
        q: 'HTH có những xe nào?',
        a: 'Khách đi ít người thường chọn BMW 5 Series chở 3 khách hoặc Kia Carnival chở 6 khách. Nhóm 9 đến 12 người có hai mẫu limousine là Ford Transit D’Car và Hyundai Solati D’Car. Đoàn đông hơn thì có Ford Transit 16 chỗ, Thaco 29 chỗ và Hyundai Universe 45 chỗ.',
      },
      {
        q: 'HTH có cho thuê xe tự lái không?',
        a: 'Không. Mọi xe của HTH đều đi kèm tài xế, nên bạn không cần đặt cọc xe hay tự lo giấy tờ, bãi đỗ. HTH cũng không bán vé lẻ từng ghế: bạn thuê trọn chiếc xe và tự chọn giờ đi, điểm đón, điểm dừng.',
      },
      {
        q: 'Giá thuê xe của HTH gồm những gì?',
        a: 'Giá trọn gói gồm xe, tài xế, nhiên liệu theo lịch trình, phí cầu đường và bảo hiểm hành khách, chưa gồm VAT. Ngày lễ, cuối tuần cao điểm và quãng đường phát sinh được tính riêng và báo trước khi bạn chốt xe. Mức giá từng dòng xe, từng tuyến có ở trang bảng giá.',
      },
      {
        q: 'HTH phục vụ ở những tỉnh nào?',
        a: 'Xe xuất phát từ TP.HCM và chạy nhiều nhất tới Vũng Tàu, Hồ Tràm, Phan Thiết, Đà Lạt và Cần Thơ. Nếu nơi bạn muốn đến chưa có trong bảng giá, hãy gửi điểm đón, điểm đến và ngày đi để HTH tính quãng đường rồi báo giá.',
      },
      {
        q: 'Đặt xe với HTH như thế nào?',
        a: 'Bạn gửi ngày giờ, điểm đón, điểm đến, số người và số vali qua điện thoại, Zalo hoặc biểu mẫu đặt xe trên trang này. Điều phối viên chọn dòng xe vừa với đoàn, báo giá, rồi xác nhận lại thông tin chuyến với bạn trước ngày đi.',
      },
    ],
  },
  en: {
    h2: 'What people ask about HTH',
    intro:
      'HTH Limousine has hired out cars with drivers in Ho Chi Minh City since 2011. The fleet runs from a four-seat sedan to a 45-seat coach, for airport transfers, hourly and daily hire, company transport and trips to the provinces.',
    faq: [
      {
        q: 'Who runs HTH Limousine, and where is the office?',
        a: 'HTH Limousine is the trading name of Công ty Cổ phần Đầu tư Phát Triển HTH. The office is at B3.21 and B3.22, Millennium building, 132 Ben Van Don, Khanh Hoi Ward, Ho Chi Minh City. The phone, WhatsApp and Zalo number is +84 903 760 187, answered day and night. Email: sales4@hth.com.vn.',
      },
      {
        q: 'Which vehicles does HTH have?',
        a: 'For a few people there is the BMW 5 Series (3 passengers) or the Kia Carnival (6 passengers). Groups of 9 to 12 travel in one of two limousine vans, the Ford Transit D’Car or the Hyundai Solati D’Car. Larger groups take the 16-seat Ford Transit, the 29-seat Thaco or the 45-seat Hyundai Universe.',
      },
      {
        q: 'Can I rent a car without a driver?',
        a: 'No. Every HTH vehicle comes with its driver, so there is no car deposit and no licence paperwork. HTH does not sell single seats either: you hire the whole vehicle and set the time, the pick-up point and the stops.',
      },
      {
        q: 'What does the price include?',
        a: 'The vehicle, the driver, fuel for the agreed route, road tolls and passenger insurance. VAT is not included. Public holidays, peak weekends and extra distance are priced separately, and you are told before you confirm.',
      },
      {
        q: 'Which places does HTH drive to?',
        a: 'Trips start in Ho Chi Minh City. The most frequent ones go to Vung Tau, Ho Tram, Phan Thiet, Da Lat and Can Tho. For anywhere else, send the pick-up point, the destination and the date, and HTH works out the distance and the price.',
      },
      {
        q: 'How do I book?',
        a: 'Send the date and time, pick-up point, destination, number of people and number of suitcases by phone, WhatsApp, Zalo or the booking form. The dispatcher suggests a vehicle that fits, gives you the price, and confirms the details with you before the day.',
      },
    ],
  },
} as const;

export function AboutPage({ locale = 'vi' }: { locale?: Locale }) {
  const copy = t(locale);
  const trail = [{ name: copy.nav.about, href: paths.about(locale) }];

  return (
    <>
      <JsonLd data={breadcrumbLd(trail)} />
      <JsonLd data={faqLd([...ABOUT_FAQ[locale].faq])} />
      <AboutFilm locale={locale} />
      <section className="section">
        <div className="wrap">
          <div className="head">
            <div className="head-title">
              <h2>{ABOUT_FAQ[locale].h2}</h2>
              <p>{ABOUT_FAQ[locale].intro}</p>
            </div>
          </div>
          <FaqList faq={[...ABOUT_FAQ[locale].faq]} />
          <div style={{ marginTop: 28 }}>
            <LinkList
              items={
                locale === 'en'
                  ? [
                      { href: paths.rates(locale), label: 'Prices by vehicle and route' },
                      { href: paths.fleet(locale), label: 'All vehicles, with photos' },
                      { href: paths.contact(locale), label: 'Office address and map' },
                    ]
                  : [
                      { href: paths.rates(locale), label: 'Bảng giá theo dòng xe và theo tuyến' },
                      { href: paths.fleet(locale), label: 'Toàn bộ đội xe, có ảnh' },
                      { href: paths.contact(locale), label: 'Địa chỉ văn phòng và bản đồ' },
                    ]
              }
            />
          </div>
        </div>
      </section>
      <section className="section--tight">
        <div className="wrap">
          <CtaBand locale={locale} />
        </div>
      </section>
    </>
  );
}

/* Contact ------------------------------------------------------------------- */

export function contactMetadata(locale: Locale): Metadata {
  return {
    title: C[locale].contactTitle,
    description: C[locale].contactDescription,
    alternates: { canonical: paths.contact(locale), languages: alternates('/lien-he') },
    openGraph: pageOpenGraph({
      locale,
      title: C[locale].contactTitle,
      description: C[locale].contactDescription,
      path: paths.contact(locale),
    }),
  };
}

/** What to send for a price, and the questions callers ask before they book. */
const CONTACT_HELP = {
  vi: {
    h2: 'Nhắn gì để có giá ngay trong lần trả lời đầu?',
    intro:
      'Bạn chỉ cần một tin nhắn đủ sáu thông tin dưới đây. Thiếu một mục, điều phối viên sẽ phải hỏi lại rồi mới tính được giá.',
    list: [
      'Ngày đi, giờ cần có mặt tại nơi đến và ngày về nếu đi khứ hồi',
      'Địa chỉ đón cụ thể, kèm số hiệu chuyến bay nếu đón ở Tân Sơn Nhất',
      'Nơi đến và các điểm muốn ghé dọc đường',
      'Số người lớn, số trẻ em',
      'Số vali lớn, xe đẩy em bé, xe lăn hoặc bộ gậy golf',
      'Có cần hóa đơn VAT cho công ty hay không',
    ],
    sampleLabel: 'Tin nhắn mẫu',
    sample:
      'Chào HTH, tôi cần xe thứ Bảy tuần này, đón 7 giờ tại Quận 7 đi Vũng Tàu, về trong ngày. Đoàn 6 người lớn, 2 trẻ em, 3 vali nhỏ. Nhờ báo giá Kia Carnival và Transit D’Car.',
    faq: [
      {
        q: 'Gọi điện hay nhắn Zalo thì nhanh hơn?',
        a: 'Đi trong ngày hoặc đang ở sân bay thì bạn gọi 0903 760 187. Chuyến đi từ hôm sau trở đi thì nhắn Zalo tiện hơn, vì địa chỉ, giờ đón và mức giá đều nằm lại trong tin nhắn để hai bên cùng xem.',
      },
      {
        q: 'Ban đêm có người nghe máy không?',
        a: 'Có. Số 0903 760 187 trực 24 giờ mỗi ngày, kể cả cuối tuần.',
      },
      {
        q: 'Công ty cần báo giá bằng văn bản thì gửi về đâu?',
        a: 'Bạn gửi lịch trình về sales4@hth.com.vn, ghi rõ tên công ty và mã số thuế nếu cần hóa đơn. Lịch chạy cố định hằng ngày được tính theo hợp đồng tháng.',
      },
      {
        q: 'Có thể ghé văn phòng HTH không?',
        a: 'Được. Văn phòng ở B3.21 và B3.22, tòa nhà Millennium, 132 Bến Vân Đồn, phường Khánh Hội, TP.HCM. Bạn gọi trước để có người chờ sẵn.',
      },
    ],
  },
  en: {
    h2: 'What to send for a price in the first reply',
    intro:
      'One message with these six details is enough. If something is missing, the dispatcher has to come back with a question before working out the price.',
    list: [
      'The date, the time you need to arrive, and the return date for a round trip',
      'The exact pick-up address, or the flight number if you land at Tan Son Nhat',
      'The destination and any stops on the way',
      'The number of adults and children',
      'Large suitcases, pushchairs, wheelchairs or golf bags',
      'Whether your company needs a VAT invoice',
    ],
    sampleLabel: 'Example message',
    sample:
      'Hello HTH, we need a car this Saturday: pick-up at 7:00 in District 7, Vung Tau and back the same day. Six adults, two children, three small suitcases. Please quote for the Kia Carnival and the Transit D’Car.',
    faq: [
      {
        q: 'Is it faster to call or to send a message?',
        a: 'For a trip today, or if you are already at the airport, call +84 903 760 187. From tomorrow onwards a WhatsApp or Zalo message works better, because the address, the time and the price stay in writing for both sides.',
      },
      {
        q: 'Does anyone answer at night?',
        a: 'Yes. The line is staffed 24 hours a day, weekends included.',
      },
      {
        q: 'Where do companies send a request for a written quotation?',
        a: 'Email the itinerary to sales4@hth.com.vn with the company name, and the tax code if you need an invoice. Fixed daily runs are priced as a monthly contract.',
      },
      {
        q: 'Can I visit the office?',
        a: 'Yes. It is at B3.21 and B3.22, Millennium building, 132 Ben Van Don, Khanh Hoi Ward, Ho Chi Minh City. Call first so that someone is there to meet you.',
      },
    ],
  },
} as const;

export function ContactPage({ locale = 'vi' }: { locale?: Locale }) {
  const copy = t(locale);
  const c = C[locale];
  const trail = [{ name: copy.nav.contact, href: paths.contact(locale) }];

  return (
    <>
      <JsonLd data={breadcrumbLd(trail)} />
      <JsonLd data={faqLd([...CONTACT_HELP[locale].faq])} />
      <Breadcrumbs trail={trail} locale={locale} />

      <section className="section--tight">
        <div className="wrap">
          {/* Only the ways to reach the desk: hotline, Zalo, WhatsApp, Messenger. */}
          <div className={contactStyles.top} style={{ gridTemplateColumns: 'minmax(0, 44rem)' }}>
            <h1 style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap' }}>
              {c.contactH1}
            </h1>
            <div className={contactStyles.callCard}>
              <span className="label">{c.urgent}</span>
              <a href={`tel:${site.phone.tel}`} className={contactStyles.phone}>{site.phone.display}</a>
              <div className={contactStyles.callActions}>
                <a href={site.phone.zalo} target="_blank" rel="noopener" className="btn btn--gold">
                  {copy.chatZalo}
                </a>
                <a href={site.phone.whatsapp} target="_blank" rel="noopener" className="btn btn--outline">
                  WhatsApp
                </a>
                <a href={site.phone.messenger} target="_blank" rel="noopener" className="btn btn--outline">
                  Facebook Messenger
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section--tight">
        <div className="wrap">
          <div className={contactStyles.grid}>
            <div className={contactStyles.details}>
              <div className={contactStyles.detail}>
                <span className={contactStyles.detailKey}>{copy.contactLabels.email}</span>
                <a href={`mailto:${site.email}`} className={contactStyles.detailValue}>{site.email}</a>
              </div>
              <div className={contactStyles.detail}>
                <span className={contactStyles.detailKey}>{copy.contactLabels.office}</span>
                <p className={contactStyles.detailValue}>
                  {site.address.line}
                  <br />
                  {site.address.ward}, {site.address.city}
                </p>
              </div>
              <div className={contactStyles.detail}>
                <span className={contactStyles.detailKey}>{copy.contactLabels.company}</span>
                <p className={contactStyles.detailValue}>{site.legalName}</p>
              </div>
              <div className={contactStyles.detail}>
                <span className={contactStyles.detailKey}>{copy.contactLabels.messaging}</span>
                <div className={contactStyles.channels}>
                  <a className={contactStyles.channel} href={site.phone.zalo} target="_blank" rel="noopener">Zalo</a>
                  <a className={contactStyles.channel} href={site.phone.whatsapp} target="_blank" rel="noopener">WhatsApp</a>
                  <a className={contactStyles.channel} href={site.phone.messenger} target="_blank" rel="noopener">Messenger</a>
                </div>
              </div>
              <div className={contactStyles.detail}>
                <span className={contactStyles.detailKey}>{copy.contactLabels.booking}</span>
                <p className={contactStyles.detailValue}>
                  <Link href={paths.booking(locale)} className="tlink">{c.sendRequest}</Link>
                </p>
              </div>
            </div>

            <div className={contactStyles.officeCard}>
              <div className={contactStyles.officeMap}>
                <InView>
                  <GoogleMapEmbed locale={locale} title={copy.contactLabels.headOffice} />
                </InView>
              </div>
              <div className={contactStyles.officeFoot}>
                <div>
                  <div className="label" style={{ marginBottom: 7 }}>{copy.contactLabels.headOffice}</div>
                  <div style={{ fontSize: '1.15rem', fontWeight: 600, lineHeight: 1.4 }}>{c.officeName}</div>
                </div>
                <a href={site.address.mapsUrl} target="_blank" rel="noopener" className="tlink">
                  {copy.contactLabels.openMap}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="head">
            <div className="head-title">
              <h2>{CONTACT_HELP[locale].h2}</h2>
              <p>{CONTACT_HELP[locale].intro}</p>
            </div>
          </div>
          <div style={{ maxWidth: '44rem', marginBottom: 40 }}>
            <ol style={{ paddingLeft: '1.3em', display: 'grid', gap: 10, listStyle: 'decimal' }}>
              {CONTACT_HELP[locale].list.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
            <p style={{ marginTop: 24 }}>
              <strong>{CONTACT_HELP[locale].sampleLabel}:</strong> {CONTACT_HELP[locale].sample}
            </p>
          </div>
          <FaqList faq={[...CONTACT_HELP[locale].faq]} />
          <div style={{ marginTop: 28 }}>
            <LinkList
              items={
                locale === 'en'
                  ? [
                      { href: paths.rates(locale), label: 'Prices by vehicle and route' },
                      { href: paths.booking(locale), label: 'Send the booking form' },
                      { href: '/en/monthly-car-hire', label: 'Monthly car hire for companies' },
                      { href: paths.about(locale), label: 'About HTH Limousine' },
                    ]
                  : [
                      { href: paths.rates(locale), label: 'Bảng giá theo dòng xe và theo tuyến' },
                      { href: paths.booking(locale), label: 'Gửi biểu mẫu đặt xe' },
                      { href: '/thue-xe-theo-thang', label: 'Thuê xe theo tháng cho công ty' },
                      { href: paths.about(locale), label: 'Giới thiệu HTH Limousine' },
                    ]
              }
            />
          </div>
        </div>
      </section>
    </>
  );
}

/* Booking ------------------------------------------------------------------- */

export function bookingMetadata(locale: Locale): Metadata {
  return {
    title: C[locale].bookingTitle,
    description: C[locale].bookingDescription,
    alternates: { canonical: paths.booking(locale), languages: alternates('/dat-xe') },
    openGraph: pageOpenGraph({
      locale,
      title: C[locale].bookingTitle,
      description: C[locale].bookingDescription,
      path: paths.booking(locale),
    }),
  };
}

const BOOKING_HELP = {
  vi: {
    h2: 'Câu hỏi khi đặt xe',
    intro: 'Bạn xem thêm mức giá từng tuyến ở bảng giá, hoặc nhắn Zalo nếu lịch trình có nhiều điểm dừng.',
    faq: [
      {
        q: 'Giá hiện trên bản đồ đã là giá cuối cùng chưa?',
        a: 'Chưa. Đó là giá dự kiến tính theo quãng đường và loại xe bạn chọn. Điều phối viên xem lại điểm dừng, giờ đi và ngày lễ rồi mới gửi giá chính thức.',
      },
      {
        q: 'Gửi yêu cầu rồi có bắt buộc phải thuê không?',
        a: 'Không. Biểu mẫu này để nhận báo giá. Chuyến đi chỉ được xếp xe sau khi bạn đồng ý với mức giá và lịch trình HTH gửi lại.',
      },
      {
        q: 'Giá thuê đã gồm những gì?',
        a: 'Giá tính cho cả xe, đã có tài xế, nhiên liệu theo lịch trình và phí cầu đường, chưa gồm VAT. Với chuyến từ 2 ngày trở lên, tiền ăn ở của tài xế là khoản riêng và được ghi trong báo giá.',
      },
      {
        q: 'Không tìm thấy địa chỉ trên bản đồ thì làm sao?',
        a: 'Bạn nhập tên khu vực hoặc khách sạn gần nhất rồi ghi địa chỉ đúng vào ô yêu cầu khác. HTH vẫn nhận được yêu cầu và sẽ gọi lại để hỏi thêm.',
      },
      {
        q: 'Cần đổi giờ đón sau khi đã chốt thì báo ai?',
        a: 'Bạn gọi 0903 760 187, có người trực cả ngày lẫn đêm. Báo càng sớm thì càng dễ xếp lại xe, nhất là vào cuối tuần và dịp lễ.',
      },
    ],
  },
  en: {
    h2: 'Questions about booking',
    intro: 'Prices for each route are on the rates page. If your trip has several stops, a message on WhatsApp or Zalo is easier.',
    faq: [
      {
        q: 'Is the price on the map final?',
        a: 'No. It is an estimate based on the distance and the vehicle you choose. The dispatcher checks stops, departure time and public holidays, then sends the confirmed price.',
      },
      {
        q: 'Does sending the form commit me to anything?',
        a: 'No. The form asks for a quote. A car is assigned only after you agree to the price and the plan HTH sends back.',
      },
      {
        q: 'What does the price include?',
        a: 'The whole vehicle with its driver, fuel for the agreed route and road tolls. VAT is extra. On trips of two days or more, the driver’s meals and room are a separate line in the quote.',
      },
      {
        q: 'What if the map cannot find my address?',
        a: 'Enter the nearest area or hotel and write the exact address in the notes. HTH still receives the request and will contact you for the details.',
      },
      {
        q: 'Who do I tell if the pick-up time changes?',
        a: 'Call +84 903 760 187. The line is staffed day and night. The earlier you call, the easier it is to rearrange the car, especially at weekends and on public holidays.',
      },
    ],
  },
} as const;

export function BookingPage({ locale = 'vi' }: { locale?: Locale }) {
  const copy = t(locale);
  const c = C[locale];
  const trail = [{ name: copy.eyebrow.booking, href: paths.booking(locale) }];

  return (
    <>
      <JsonLd data={breadcrumbLd(trail)} />
      <JsonLd data={faqLd([...BOOKING_HELP[locale].faq])} />
      <Breadcrumbs trail={trail} locale={locale} />

      <section className="section--tight">
        <div className="wrap">
          <div className={bookingStyles.intro}>
            <div className="stack stack-20">
              <div className="eyebrow">{copy.eyebrow.booking}</div>
              <h1>{c.bookingH1}</h1>
              <p className="u-lead" style={{ maxWidth: '36rem' }}>{c.bookingLead}</p>
            </div>
            <div className={bookingStyles.callout}>
              <span className="label">{c.urgentLabel}</span>
              <a href={`tel:${site.phone.tel}`} className={bookingStyles.phone}>{site.phone.display}</a>
              <p>{c.urgentBody}</p>
              <div className={bookingStyles.calloutActions}>
                <a href={site.phone.zalo} target="_blank" rel="noopener" className="btn btn--outline">
                  {copy.chatZalo}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section--tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <BookingModule locale={locale} />
        </div>
      </section>

      <section className="section section--alt section--rule-top">
        <div className="wrap">
          <div className={pageStyles.split}>
            <div className="stack stack-20">
              <h2>{c.afterH2}</h2>
              <p className="u-lead">{c.afterLead}</p>
            </div>
            <Checklist items={[...c.after]} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="head">
            <div className="head-title">
              <h2>{BOOKING_HELP[locale].h2}</h2>
            </div>
            <p className="u-lead">{BOOKING_HELP[locale].intro}</p>
          </div>
          <FaqList faq={[...BOOKING_HELP[locale].faq]} />
        </div>
      </section>

      <section className="section section--rule-top">
        <div className="wrap">
          <div className="head">
            <div className="head-title">
              <h2>{c.whichServiceH2}</h2>
            </div>
            <p className="u-lead">{c.whichServiceLead}</p>
          </div>
          <LinkList
            items={services.map((base) => {
              const service = localised(base, locale);
              return { href: paths.service(locale, service.slug), label: service.h1 };
            })}
          />
        </div>
      </section>
    </>
  );
}
