import type { RateColumn, RateRow } from '@/data/rates';

/**
 * Service pages. Copy describes how HTH actually works — no invented policies,
 * no surcharge or VAT detail (per the owner interview, both stay in the quote).
 */

export interface ServiceStep {
  title: string;
  body: string;
}

export interface Faq {
  q: string;
  a: string;
}

/** Longer copy under the steps. Paragraphs may hold [text](/path) links. */
export interface GuideBlock {
  heading: string;
  paragraphs: string[];
}

export interface ServiceCopy {
  slug: string;
  nav: string;
  h1: string;
  title: string;
  description: string;
  eyebrow: string;
  lead: string;
  steps: ServiceStep[];
  included: string[];
  rateNote?: string;
  guide?: GuideBlock[];
  faq: Faq[];
}

export interface Service {
  slug: string;
  /** Header and breadcrumb label. */
  nav: string;
  h1: string;
  title: string;
  description: string;
  eyebrow: string;
  lead: string;
  image: string;
  imageAlt: string;
  /** Booking really is a sequence, so these are numbered. */
  steps: ServiceStep[];
  included: string[];
  /** Which published rows to show, or null to show none. */
  rateFilter: ((row: RateRow) => boolean) | null;
  rateNote?: string;
  /** Quoted per contract: no vehicle price is shown on the page. */
  quoteOnly?: boolean;
  guide?: GuideBlock[];
  /** Photos shown above the guide sections. */
  photos?: { src: string; alt: string; altEn: string }[];
  /** Show only these vehicles' prices. Omit to show every class. */
  rateColumns?: RateColumn[];
  /** Vehicle slugs, most relevant first. */
  vehicles: string[];
  faq: Faq[];
  /** Written for an English reader, not translated from the Vietnamese. */
  en: ServiceCopy;
}

export const services: Service[] = [
  {
    slug: 'thue-xe-limousine-tphcm',
    nav: 'Thuê xe limousine',
    h1: 'Thuê xe limousine TP.HCM có tài xế',
    title: 'Thuê xe limousine TP.HCM 9 đến 12 chỗ từ 1,2 triệu',
    description:
      'Thuê xe limousine D’Car 9 đến 12 chỗ có tài xế tại TP.HCM: sân bay từ 1,2 triệu, trọn ngày từ 2,5 triệu, Vũng Tàu từ 2,6 triệu. Gọi 0903 760 187.',
    eyebrow: 'Dịch vụ',
    lead:
      'HTH cho thuê nguyên xe limousine D’Car từ 9 đến 12 chỗ có tài xế tại Sài Gòn. Giá khởi điểm từ 1.200.000đ cho một chuyến sân bay Tân Sơn Nhất, 2.500.000đ khi đi trọn ngày trong thành phố và 2.600.000đ cho chuyến Vũng Tàu một chiều.',
    image: '/img/photos/v1/solati/hero.webp',
    imageAlt: 'Hyundai Solati D’Car, xe limousine 9 đến 12 chỗ của HTH tại TP.HCM',
    steps: [
      { title: 'Cho biết ngày đi và số khách', body: 'Gửi ngày giờ, điểm đón, điểm đến, số người và số vali qua Zalo hoặc biểu mẫu đặt xe.' },
      { title: 'Chọn Transit hay Solati', body: 'HTH gợi ý dòng xe theo số khách, hành lý và quãng đường.' },
      { title: 'Xác nhận giá trọn gói', body: 'Bạn nhận một giá cho cả xe trước khi chốt chuyến.' },
      { title: 'Nhận thông tin tài xế', body: 'Trước giờ đón, HTH gửi tên, số điện thoại tài xế và biển số xe.' },
    ],
    included: [
      'Nguyên xe D’Car và tài xế theo lịch đã thống nhất',
      'Nhiên liệu và phí cầu đường trên lộ trình',
      'Nước suối và khăn lạnh',
      'Bảo hiểm hành khách',
    ],
    photos: [
      { src: '/img/photos/v1/transitdcar/08-1600.webp', alt: 'Khoang khách Ford Transit D’Car nhìn từ cửa trượt', altEn: 'The Ford Transit D’Car cabin from the sliding door' },
      { src: '/img/photos/v1/transitdcar/07-1600.webp', alt: 'Ghế da đen có bệ tì tay trong Ford Transit D’Car', altEn: 'A black leather armchair in the Ford Transit D’Car' },
      { src: '/img/photos/v1/transitdcar/06-1600.webp', alt: 'Khoang khách Ford Transit D’Car nhìn dọc lối đi', altEn: 'The Ford Transit D’Car cabin along the aisle' },
      { src: '/img/photos/v1/transitdcar/14-1600.webp', alt: 'Bốn bộ gậy golf trong cốp sau Ford Transit D’Car', altEn: 'Four sets of golf clubs in the Ford Transit D’Car hold' },
      { src: '/img/photos/v1/solati/20-1600.webp', alt: 'Hyundai Solati D’Car mở cửa trượt trong xưởng', altEn: 'The Hyundai Solati D’Car in the workshop, door open' },
      { src: '/img/photos/v1/solati/16-1600.webp', alt: 'Ghế da màu cam có bệ tì tay gỗ trong Solati D’Car', altEn: 'Tan leather armchairs with wood trim in the Solati D’Car' },
      { src: '/img/photos/v1/solati/19-1600.webp', alt: 'Trần đèn hoa văn trong khoang Solati D’Car', altEn: 'The patterned light ceiling of the Solati D’Car' },
      { src: '/img/photos/v1/solati/25-1600.webp', alt: 'Khoang hành lý Solati D’Car xếp vali nhôm và túi xách', altEn: 'The Solati D’Car luggage hold with aluminium cases and bags' },
    ],
    guide: [
      {
        heading: 'Nên thuê Transit D’Car hay Solati D’Car?',
        paragraphs: [
          '[Ford Transit D’Car](/doi-xe/ford-transit-dcar-limousine) chở 9 đến 12 khách, giá thấp hơn trên phần lớn các tuyến. Cốp sau đủ sâu để xếp gọn 4 bộ gậy golf, hợp khi nhóm đi họp trong thành phố, ra sân golf hoặc đi Vũng Tàu về trong ngày.',
          'Còn [Hyundai Solati D’Car](/doi-xe/hyundai-solati-dcar-limousine) chở 9 đến 12 khách, trần xe cao nên người lớn đứng được trong khoang và khoang sau để vừa 5 vali lớn kèm túi xách. Nếu đi Đà Lạt, trong đoàn có người lớn tuổi hoặc ai cũng mang vali thì bạn nên chọn Solati. Chi tiết từng khoang xe có trong bài [so sánh Solati và Transit D’Car](/cam-nang/solati-dcar-hay-transit-dcar).',
        ],
      },
      {
        heading: 'Thuê limousine hợp với chuyến nào?',
        paragraphs: [
          'Ngắn nhất là chuyến đón sân bay: bạn gửi số hiệu chuyến bay, tài xế canh giờ hạ cánh thực tế rồi cầm bảng tên chờ ở cửa ra. Thông tin thêm nằm ở trang [đưa đón sân bay Tân Sơn Nhất](/dua-don-san-bay-tan-son-nhat).',
          'Đi đường dài thì khoảng trống trước đầu gối và lưng ghế ngả sâu mới thật sự đáng tiền. Từ TP.HCM xuống [Vũng Tàu](/tuyen-duong/sai-gon-di-vung-tau) khoảng 125 km, chạy chừng 2 giờ 15 phút. Còn lên [Đà Lạt](/tuyen-duong/sai-gon-di-da-lat) khoảng 305 km, tính cả hai lần dừng nghỉ là khoảng 7 giờ.',
          'Với lịch đón đối tác, các công ty thường thuê nửa ngày hoặc trọn ngày để một tài xế đi cùng suốt buổi. Nếu cần xe đều đặn, bạn xem trang [thuê xe doanh nghiệp](/thue-xe-doanh-nghiep).',
        ],
      },
      {
        heading: 'Thuê nguyên xe khác mua vé limousine thế nào?',
        paragraphs: [
          'HTH không bán vé lẻ theo ghế và không ghép khách lạ. Nguyên chiếc xe là của riêng nhóm nên bạn chủ động chọn giờ đi, điểm đón và chỗ dừng dọc đường. Nếu chỉ có một hoặc hai người đi Vũng Tàu thì mua vé ghế lẻ của nhà xe chạy tuyến sẽ rẻ hơn; từ sáu người trở lên, bạn cứ lấy giá thuê xe chia đầu người rồi so với giá vé.',
          'Nhóm 6 khách trở xuống có thể chọn [Kia Carnival](/doi-xe/kia-carnival). Nếu đoàn đông hơn 12 khách, bạn xem các xe 16, 29 và 45 chỗ trong [danh sách xe](/doi-xe).',
        ],
      },
      {
        heading: 'Bên trong xe limousine D’Car có gì?',
        paragraphs: [
          'Transit D’Car bố trí ghế da ngả, bàn gấp cùng rèm che cho từng khoang, để bạn kéo rèm nghỉ ngơi hoặc mở bàn làm việc ngay lúc di chuyển.',
          'Solati D’Car lại có trần cao với đèn hoa văn, ghế da và bệ tì tay ốp gỗ kèm sạc điện thoại không dây. Vì vali để ở khoang riêng phía sau nên lối đi giữa các ghế vẫn trống. Xe nào của HTH cũng để sẵn nước suối và khăn lạnh.',
        ],
      },
      {
        heading: 'Giá thuê limousine nửa ngày, trọn ngày và đi tỉnh',
        paragraphs: [
          'Nếu đi trong nội thành, Transit D’Car có giá 1.900.000đ cho gói nửa ngày từ 4 đến 5 giờ và 2.500.000đ cho trọn ngày từ 8 đến 10 giờ, còn Solati D’Car là 2.000.000đ và 2.800.000đ. Với Transit, gói trọn ngày chỉ nhỉnh hơn nửa ngày 600.000đ, nên bạn cứ chọn trọn ngày nếu thấy lịch trình có thể kéo dài.',
          'Trường hợp đi về trong ngày quanh TP.HCM bằng Transit D’Car, tuyến Củ Chi và Biên Hòa đồng giá 2.500.000đ, Bình Dương 2.600.000đ, Mỹ Tho và Bến Tre 2.800.000đ, còn Tây Ninh là 3.000.000đ. Bạn xem bảng so sánh từng tuyến trong bài [giá thuê xe limousine 9 chỗ](/cam-nang/gia-thue-xe-limousine-9-cho-tphcm).',
        ],
      },
      {
        heading: 'Thuê limousine đi đánh golf',
        paragraphs: [
          'Với chuyến đi sân golf Long Thành trong 8 giờ, Transit D’Car giá 3.000.000đ và Solati D’Car 3.200.000đ, còn đi The Bluffs ở Hồ Tràm trong ngày lần lượt là 3.200.000đ và 3.500.000đ. Cốp Transit D’Car xếp vừa 4 bộ gậy.',
          'Bạn cứ gửi giờ phát bóng, HTH sẽ tính ngược ra giờ đón ở nhà. Bạn có thể xem thêm đường đi và thời gian ở tuyến [Sài Gòn đi Hồ Tràm](/tuyen-duong/sai-gon-di-ho-tram).',
        ],
      },
      {
        heading: 'Đoàn đông hơn 12 người thì thuê xe nào?',
        paragraphs: [
          'Dòng limousine D’Car của HTH chở tối đa 12 khách, nên đoàn khoảng 13 đến 15 người có thể chuyển sang [Ford Transit 16 chỗ](/doi-xe/ford-transit-16-cho) hoặc tách thành hai xe limousine nếu muốn ghế rộng. Hai phương án này được so sánh trong bài [đoàn 16 khách nên đi xe gì](/cam-nang/doan-16-khach-nen-di-xe-gi).',
          'Khi đoàn từ khoảng 20 người, bạn cân nhắc [xe 29 chỗ](/doi-xe/thaco-29-cho) và [xe 45 chỗ](/doi-xe/hyundai-universe-45-cho) vì cả hai đều có hầm hành lý riêng.',
        ],
      },
    ],
    rateFilter: () => true,
    rateColumns: ['transitdcar', 'solati'],
    vehicles: ['ford-transit-dcar-limousine', 'hyundai-solati-dcar-limousine'],
    faq: [
      {
        q: 'Thuê xe limousine 9 chỗ một ngày giá bao nhiêu?',
        a: 'Với lịch trình trong TP.HCM từ 8 đến 10 giờ, Ford Transit D’Car có giá 2.500.000đ, còn Hyundai Solati D’Car là 2.800.000đ. Đi tỉnh sẽ tính theo từng tuyến, chẳng hạn Vũng Tàu trong ngày từ 3.000.000đ.',
      },
      {
        q: 'Giá thuê limousine gồm những gì?',
        a: 'Giá bao gồm xe, tài xế, nhiên liệu, phí cầu đường và bảo hiểm hành khách. Nếu phát sinh khoản nào ngoài lịch trình đã thống nhất, HTH báo trước để bạn quyết định.',
      },
      {
        q: 'HTH có cho thuê limousine tự lái không?',
        a: 'Không. Xe của HTH luôn đi kèm tài xế, và chi phí tài xế đã tính trong giá thuê.',
      },
      {
        q: 'HTH có xe limousine từ khi nào?',
        a: 'HTH bắt đầu chạy dịch vụ xe có tài xế tại TP.HCM từ năm 2011. Đến tháng 3/2013, HTH hợp tác cùng D’Car đưa dòng limousine 10 chỗ vào chở khách tại Việt Nam.',
      },
      {
        q: 'Cần đặt limousine trước bao lâu?',
        a: 'Bạn nên đặt ngay khi chốt ngày đi, nhất là dịp cuối tuần và lễ Tết. Cần xe gấp thì gọi thẳng 0903 760 187 để biết ngay còn xe hay không.',
      },
      {
        q: 'Thuê xe limousine tối thiểu mấy giờ?',
        a: 'HTH nhận thuê theo giờ từ 4 giờ trở lên. Riêng đón hoặc tiễn sân bay Tân Sơn Nhất lại tính theo chuyến, giá từ 1.200.000đ cho Transit D’Car.',
      },
      {
        q: 'Giá thuê limousine đã gồm VAT chưa?',
        a: 'Chưa, giá trên trang chưa gồm VAT. Nếu công ty cần xuất hóa đơn, bạn dặn trước khi đặt để HTH ghi rõ vào báo giá.',
      },
      {
        q: 'HTH có xe limousine 16 chỗ không?',
        a: 'Không, dòng 16 chỗ bên HTH là Ford Transit ghế thường, còn limousine D’Car có từ 9 đến 12 chỗ. Trường hợp cần chỗ ngồi rộng cho 16 người, bạn có thể đặt hai xe limousine.',
      },
      {
        q: 'Thuê limousine nhiều ngày thì tính thế nào?',
        a: 'Đi từ 2 ngày sẽ có giá trọn gói theo tuyến, chẳng hạn Đà Lạt 3 ngày 2 đêm bằng Transit D’Car là 11.000.000đ. Chi phí ăn nghỉ của tài xế được tách thành một dòng riêng trong báo giá.',
      },
    ],
    en: {
      slug: 'limousine-hire-ho-chi-minh-city',
      nav: 'Limousine hire',
      h1: 'Limousine hire in Ho Chi Minh City',
      title: 'Limousine hire Ho Chi Minh City, 9 to 12 seats',
      description:
        'Private 9 to 12-seat limousine vans with a chauffeur in Ho Chi Minh City. Airport from 1,200,000 dong, full day from 2,500,000, Vung Tau from 2,600,000.',
      eyebrow: 'Service',
      lead:
        'A private D’Car limousine van with a chauffeur, for 9 to 12 people. From 1,200,000 dong for Tan Son Nhat airport, 2,500,000 for a full day in the city and 2,600,000 one way to Vung Tau.',
      steps: [
        { title: 'Send the date and group size', body: 'Tell us the time, pickup, destination, number of passengers and number of cases.' },
        { title: 'Pick Transit or Solati', body: 'We suggest one based on passengers, luggage and distance.' },
        { title: 'Agree the price', body: 'One price for the whole vehicle, before you confirm.' },
        { title: 'Get the chauffeur’s details', body: 'Name, phone number and plate arrive before pickup.' },
      ],
      included: [
        'The whole D’Car and its chauffeur for the agreed plan',
        'Fuel and tolls along the route',
        'Bottled water and cold towels',
        'Passenger insurance',
      ],
      guide: [
        {
          heading: 'Transit D’Car or Solati D’Car?',
          paragraphs: [
            'The [Ford Transit D’Car](/en/fleet/ford-transit-dcar-limousine) seats 9 to 12 and costs less on most routes. Its rear hold takes four golf bags, so it suits a morning on the course, a day of meetings in the city or a day trip to Vung Tau.',
            'The [Hyundai Solati D’Car](/en/fleet/hyundai-solati-dcar-limousine) seats 9 to 12. Adults can stand up inside, and the hold behind the seats takes five large cases plus soft bags. For Da Lat, for older passengers, or when everyone has a suitcase, take the Solati.',
          ],
        },
        {
          heading: 'Which trips is a limousine van good for?',
          paragraphs: [
            'The shortest is an [airport transfer](/en/airport-transfer-tan-son-nhat). Send the flight number, and the chauffeur follows the actual landing time and waits at arrivals with a name board.',
            'Legroom and deep-reclining seats matter most on long roads. [Vung Tau](/en/routes/saigon-to-vung-tau) is about 125 km, or 2 hours 15 minutes. [Da Lat](/en/routes/saigon-to-da-lat) is about 305 km, roughly seven hours with two stops.',
            'Companies hosting visitors usually book a half day or a full day, so one chauffeur stays with the group throughout. For regular use, see [corporate transport](/en/corporate-transport).',
          ],
        },
        {
          heading: 'Private hire or a limousine bus ticket?',
          paragraphs: [
            'HTH hires out the whole vehicle. There are no strangers on board and no seat tickets, so your group sets the departure time, the pickup point and the stops. For one or two people going to Vung Tau, a seat on a scheduled limousine bus is cheaper. From six people up, divide our price by the number of passengers and compare.',
            'Groups of six or fewer can take the [Kia Carnival](/en/fleet/kia-carnival). For more than 12, look at the 16, 29 and 45-seat vehicles in [our fleet](/en/fleet).',
          ],
        },
        {
          heading: 'What is inside a D’Car limousine van?',
          paragraphs: [
            'The Transit D’Car has reclining leather seats, folding tables and a curtain for each bay, so you can sleep or get some work done on the way.',
            'The Solati D’Car adds a high roof with patterned lighting and wood-trimmed armrests with wireless phone charging. Cases go in their own hold at the back, which keeps the aisle clear. Every HTH vehicle carries bottled water and cold towels.',
          ],
        },
        {
          heading: 'Half day, full day and golf prices',
          paragraphs: [
            'In the city, the Transit D’Car is 1,900,000 dong for four to five hours and 2,500,000 for eight to ten. The Solati D’Car is 2,000,000 and 2,800,000. The Transit’s full day costs only 600,000 more, so take it if your schedule might run over.',
            'Eight hours for the Long Thanh golf course is 3,000,000 in the Transit D’Car and 3,200,000 in the Solati D’Car. A day at The Bluffs in [Ho Tram](/en/routes/saigon-to-ho-tram) is 3,200,000 and 3,500,000. The Transit takes four golf bags.',
          ],
        },
      ],
      faq: [
        {
          q: 'How much is a limousine van for a day in Ho Chi Minh City?',
          a: 'For 8 to 10 hours in the city, the Ford Transit D’Car is 2,500,000 dong and the Hyundai Solati D’Car is 2,800,000 dong. Trips out of town are priced by route: a day trip to Vung Tau starts at 3,000,000 dong.',
        },
        {
          q: 'What does the price cover?',
          a: 'The vehicle, the chauffeur, fuel, tolls and passenger insurance. If something falls outside the agreed plan, HTH tells you before you decide.',
        },
        {
          q: 'Can I rent a limousine without a driver?',
          a: 'No. Every HTH vehicle comes with a chauffeur, and that is already in the price.',
        },
        {
          q: 'How long has HTH run limousines?',
          a: 'HTH has offered chauffeured vehicles in Ho Chi Minh City since 2011. In March 2013 it worked with D’Car to bring a 10-seat limousine into passenger service in Vietnam.',
        },
        {
          q: 'How far ahead should I book?',
          a: 'As soon as you know the date, especially for weekends and public holidays. If you need a car today, call +84 903 760 187 and we will tell you what is free.',
        },
        {
          q: 'What is the minimum hire time?',
          a: 'Four hours for hourly hire. Tan Son Nhat airport transfers are priced per trip, from 1,200,000 dong in the Transit D’Car.',
        },
        {
          q: 'Does the price include VAT?',
          a: 'No. Prices on this page exclude VAT. If your company needs a VAT invoice, tell us before booking and it will be in the quote.',
        },
        {
          q: 'Do you have a 16-seat limousine?',
          a: 'No. Our 16-seat Ford Transit has standard seats, and the D’Car limousines seat 9 to 12. For 16 people who want the wide seats, two limousines work well.',
        },
      ],
    },
  },

  {
    slug: 'dua-don-san-bay-tan-son-nhat',
    nav: 'Đưa đón sân bay',
    h1: 'Đưa đón sân bay Tân Sơn Nhất',
    title: 'Thuê xe đón sân bay Tân Sơn Nhất từ 1,1 triệu',
    description:
      'Xe riêng có tài xế đón, tiễn sân bay Tân Sơn Nhất từ 1,1 triệu một chiều. Theo dõi giờ hạ cánh, đón bằng bảng tên, xe 4 đến 45 chỗ. Gọi 0903 760 187.',
    eyebrow: 'Dịch vụ',
    lead:
      'Khi bạn ra khỏi ga đến, tài xế sẽ chờ tại điểm hẹn với bảng tên. Nếu chuyến bay đổi giờ, HTH sẽ điều chỉnh giờ đón theo giờ hạ cánh thực tế.',
    image: '/img/photos/v1/pages/san-bay.webp',
    imageAlt: 'Hyundai Solati D’Car của HTH ở làn đón khách sân bay',
    steps: [
      {
        title: 'Gửi số hiệu chuyến bay và điểm đến',
        body: 'Gửi số hiệu chuyến bay và địa chỉ cần đến qua Zalo hoặc biểu mẫu đặt xe để HTH theo dõi giờ hạ cánh.',
      },
      {
        title: 'Nhận báo giá và xác nhận xe',
        body: 'Trước ngày bay, HTH sẽ gọi cho bạn để xác nhận dòng xe và giá trọn gói.',
      },
      {
        title: 'Tài xế liên hệ trước giờ hạ cánh',
        body: 'HTH sẽ nhắn cho bạn tên và số điện thoại của tài xế cùng biển số xe để bạn dễ nhận xe khi đến sân bay.',
      },
      {
        title: 'Đón tại cửa ra ga đến',
        body: 'Tài xế cầm bảng tên đón bạn tại cửa ra và hỗ trợ mang hành lý.',
      },
    ],
    included: [
      'Theo dõi chuyến bay, chờ theo giờ hạ cánh thực tế',
      'Bảng đón tên khách',
      'Hỗ trợ hành lý từ cửa ra đến xe',
      'Nước suối và khăn lạnh trên xe',
      'Giá trọn gói đã gồm xe, tài xế, nhiên liệu và phí cầu đường',
    ],
    rateFilter: (row) => row.route.includes('Tân Sơn Nhất'),
    rateNote:
      'Bảng giá áp dụng cho một chiều. Nếu bạn đi xa hơn khu vực trung tâm, hãy tra giá dự kiến trên trang chủ hoặc gọi HTH để được báo giá.',
    vehicles: ['kia-carnival', 'ford-transit-dcar-limousine', 'hyundai-solati-dcar-limousine', 'bmw-520i'],
    guide: [
      {
        heading: 'Đón sân bay nên chọn xe nào?',
        paragraphs: [
          'Đi công tác một mình hoặc nhóm 3 người, bạn có thể chọn [BMW 5 Series](/doi-xe/bmw-520i) giá 1.500.000đ một chiều, xe để được 2 vali lớn. Với gia đình từ 6 người trở xuống, [Kia Carnival](/doi-xe/kia-carnival) giá 1.100.000đ hợp hơn vì để được 4 vali lớn, lại có cửa lùa cho trẻ nhỏ lên xuống dễ.',
          'Nhóm 9 đến 12 người nên đi [Ford Transit D’Car](/doi-xe/ford-transit-dcar-limousine) giá 1.200.000đ, còn nếu cần trần cao hoặc mang nhiều vali lớn thì [Hyundai Solati D’Car](/doi-xe/hyundai-solati-dcar-limousine) giá 1.300.000đ sẽ rộng hơn. Với đoàn đông, HTH có xe 29 chỗ giá 1.500.000đ và xe 45 chỗ giá 1.800.000đ.',
        ],
      },
      {
        heading: 'Khi nào nên thuê xe riêng thay vì gọi taxi?',
        paragraphs: [
          'Nếu chỉ đi một hai người và ít hành lý về trung tâm, taxi hay xe công nghệ thường rẻ hơn. Xe riêng hợp hơn khi bạn đi cả gia đình, mang nhiều vali, hạ cánh khuya, hoặc cần đón đối tác lúc bạn không tự ra sân bay được.',
          'Riêng với khách của công ty, HTH chuẩn bị bảng tên theo đúng nội dung bạn gửi. Bạn có thể xem bài [chuẩn bị đón đối tác nước ngoài](/cam-nang/don-doi-tac-nuoc-ngoai-can-chuan-bi) để nắm danh sách việc nên làm trước.',
        ],
      },
      {
        heading: 'Từ sân bay đi thẳng Vũng Tàu, Hồ Tràm, Phan Thiết',
        paragraphs: [
          'Bạn không cần ghé qua khách sạn trong thành phố, vì tài xế đón ở ga đến rồi chạy thẳng [Vũng Tàu](/tuyen-duong/sai-gon-di-vung-tau), [Hồ Tràm](/tuyen-duong/sai-gon-di-ho-tram) hay [Phan Thiết](/tuyen-duong/sai-gon-di-phan-thiet). HTH sẽ báo giá theo giờ hạ cánh, điểm đến và loại xe bạn đi.',
          'Ở chiều ngược lại từ tỉnh về sân bay, bạn báo trước giờ bay để HTH tính giờ xuất phát. Bạn nên trừ hao thêm thời gian cho đoạn vào thành phố, nhất là buổi chiều.',
        ],
      },
    ],
    faq: [
      {
        q: 'Nếu chuyến bay hạ cánh trễ thì sao?',
        a: 'Bạn không cần gọi lại khi chuyến bay đổi giờ. HTH theo dõi chuyến bay và sắp xếp tài xế đón theo giờ hạ cánh thực tế.',
      },
      {
        q: 'Tài xế đón ở đâu trong sân bay?',
        a: 'Tài xế cầm bảng tên tại cửa ra ga đến. Bạn có thể gọi trực tiếp cho tài xế theo số HTH đã gửi.',
      },
      {
        q: 'Đoàn đông, nhiều hành lý nên chọn xe nào?',
        a: 'Khi đặt xe, hãy cho HTH biết số hành khách và số vali, đặc biệt nếu bạn mang theo hành lý cồng kềnh.',
      },
      {
        q: 'Nên đặt xe trước bao lâu?',
        a: 'Bạn nên đặt sớm nếu bay vào cuối tuần hoặc dịp lễ. Nếu cần xe ngay, hãy gọi 0903 760 187 để HTH kiểm tra xe còn trống.',
      },
      {
        q: 'Thuê xe 7 chỗ đón sân bay Tân Sơn Nhất giá bao nhiêu?',
        a: 'Xe Kia Carnival chở 6 khách có giá 1.100.000đ một chiều cho chặng giữa sân bay và khu trung tâm TP.HCM. Mức giá này đã tính xe, tài xế, nhiên liệu cùng phí cầu đường, nhưng chưa gồm VAT.',
      },
      {
        q: 'Bay đêm hoặc sáng sớm có xe đón không?',
        a: 'Có, HTH nghe máy 24/7 và đón theo giờ hạ cánh. Với những chuyến hạ cánh khuya, bạn nên đặt trước ngày bay để HTH xếp tài xế.',
      },
    ],
    en: {
      slug: 'airport-transfer-tan-son-nhat',
      nav: 'Airport transfers',
      h1: 'Tan Son Nhat airport transfers',
      title: 'Tan Son Nhat airport transfer, private car',
      description:
        'Chauffeured airport transfers at Tan Son Nhat, Ho Chi Minh City. Fixed price by route, flight tracked, and a driver waiting at arrivals with a name board.',
      eyebrow: 'Service',
      lead:
        'A fixed price for the route, a chauffeur waiting at arrivals with a name board, and a number that someone answers when your flight slips.',
      steps: [
        {
          title: 'Send your flight number and destination',
          body: 'Through the form or on Zalo. The flight number is the only thing we genuinely need to get the timing right.',
        },
        {
          title: 'Get a price and confirm the car',
          body: 'A coordinator calls back, agrees the vehicle class and fixes the all-in price before you fly.',
        },
        {
          title: 'Your chauffeur messages before you land',
          body: 'You get a name, a phone number and a plate number in writing, so you are not looking around for anyone when the doors open.',
        },
        {
          title: 'Met at the arrivals gate',
          body: 'Name board in hand, help with the bags to the car. If you would rather meet somewhere else in the terminal, tell us in advance.',
        },
      ],
      included: [
        'Flight tracking, with waiting time based on when you actually land',
        'Name board at arrivals',
        'Help with luggage from the gate to the car',
        'Bottled water and cold towels',
        'One price covering the car, chauffeur, fuel and tolls',
      ],
      rateNote:
        'Airport routes are priced one way. For destinations outside the centre, use the quote tool on the home page or call the hotline.',
      guide: [
        {
          heading: 'Which car should meet you at Tan Son Nhat?',
          paragraphs: [
            'One to three people with two large cases fit in the [BMW 5 Series](/en/fleet/bmw-520i), 1,500,000 dong one way. A family of six or fewer can take the [Kia Carnival](/en/fleet/kia-carnival) at 1,100,000. It holds four large cases and has sliding doors.',
            'For 9 to 12, the [Ford Transit D’Car](/en/fleet/ford-transit-dcar-limousine) is 1,200,000. For a higher roof or a lot of large luggage, take the [Hyundai Solati D’Car](/en/fleet/hyundai-solati-dcar-limousine) at 1,300,000. The 29-seat bus is 1,500,000 and the 45-seat coach 1,800,000.',
          ],
        },
        {
          heading: 'When is a taxi enough?',
          paragraphs: [
            'For one or two people with light bags going to the centre, a taxi or a ride-hailing car is usually cheaper. A private car is worth it for a family with several cases, a late landing, or a visitor you cannot meet yourself.',
          ],
        },
        {
          heading: 'Straight from the airport to the coast',
          paragraphs: [
            'You do not have to stop in the city first. The chauffeur can meet you at arrivals and drive to [Vung Tau](/en/routes/saigon-to-vung-tau), [Ho Tram](/en/routes/saigon-to-ho-tram) or [Phan Thiet](/en/routes/saigon-to-phan-thiet). We quote from your landing time, the destination and the vehicle.',
          ],
        },
      ],
      faq: [
        {
          q: 'What happens if my flight is late?',
          a: 'We track the flight number and the chauffeur waits according to the actual landing time, not the time printed on your ticket. You do not need to call ahead.',
        },
        {
          q: 'Where does the chauffeur meet me?',
          a: 'At the arrivals gate, holding a name board. If you would rather meet at the car park, at departures or at an airline lounge, tell the coordinator beforehand.',
        },
        {
          q: 'We are a group with a lot of luggage. Which car?',
          a: 'Give us the number of passengers and the number of cases together. The coordinator picks the vehicle on that basis, or sends two cars if the boot will not take it.',
        },
        {
          q: 'How far ahead should I book?',
          a: 'Earlier is safer, especially at weekends and around holidays. We still take last-minute bookings when a car is free, though for those it is quicker to call than to fill in the form.',
        },
        {
          q: 'Can you meet a flight that lands at night?',
          a: 'Yes. Our phone is answered 24 hours a day and the chauffeur works to the actual landing time. For a late arrival, book before the day you fly.',
        },
      ],
    },
  },

  {
    slug: 'thue-xe-theo-gio',
    nav: 'Thuê xe theo giờ',
    h1: 'Thuê xe theo giờ có tài xế',
    title: 'Thuê xe theo giờ có tài xế TP.HCM từ 1,9 triệu',
    description:
      'Thuê xe có tài xế theo giờ tại TP.HCM, tối thiểu 4 giờ. Nửa ngày từ 1,9 triệu, trọn ngày từ 2,5 triệu. Tài xế chờ giữa các điểm hẹn. Gọi 0903 760 187.',
    eyebrow: 'Dịch vụ',
    lead:
      'Nếu bạn có nhiều cuộc hẹn trong một buổi, tài xế sẽ đưa bạn đến từng nơi và chờ gần đó. Thời gian thuê tối thiểu là 4 giờ.',
    image: '/img/photos/v1/pages/theo-gio.webp',
    imageAlt: 'BMW 5 Series màu đen chờ khách ở Thủ Thiêm',
    steps: [
      {
        title: 'Gửi lịch trình trong ngày',
        body: 'Cho HTH biết giờ đón, những nơi bạn cần ghé và giờ kết thúc dự kiến.',
      },
      {
        title: 'Chọn xe và xác nhận giá',
        body: 'Dựa vào số người và lịch trình, HTH sẽ gợi ý dòng xe và báo giá cho thời gian bạn cần thuê.',
      },
      {
        title: 'Tài xế chờ gần điểm hẹn',
        body: 'Một tài xế sẽ đưa đón bạn suốt buổi. Khi bạn vào họp, tài xế tìm chỗ đỗ gần đó để tiện quay lại đón.',
      },
      {
        title: 'Khi bạn cần thêm thời gian',
        body: 'Nếu cuộc họp kéo dài hoặc bạn muốn ghé thêm một nơi, hãy báo trực tiếp cho tài xế.',
      },
    ],
    included: [
      'Xe và tài xế túc trực trong suốt khung giờ đã đặt',
      'Nhiên liệu và phí cầu đường trong nội thành',
      'Nước suối và khăn lạnh',
      'Tài xế giao tiếp tiếng Anh theo yêu cầu',
    ],
    rateFilter: (row) => row.route.includes('Nội thành'),
    rateNote:
      'Giá theo giờ áp dụng trong nội thành. Nếu bạn cần đi xa hơn, hãy xem bảng giá theo tuyến hoặc gọi HTH.',
    vehicles: ['bmw-520i', 'kia-carnival', 'ford-transit-dcar-limousine', 'hyundai-solati-dcar-limousine'],
    guide: [
      {
        heading: 'Thuê nửa ngày hay trọn ngày?',
        paragraphs: [
          'Lịch có ba cuộc hẹn trở lên hoặc kèm bữa tối tiếp khách thì bạn nên lấy trọn ngày, còn nếu chỉ có một cuộc họp rồi ra sân bay thì nửa ngày thường đủ. Trong nội thành, nửa ngày kéo dài 4 đến 5 giờ và trọn ngày là 8 đến 10 giờ.',
          'Với [Kia Carnival](/doi-xe/kia-carnival) và [Ford Transit D’Car](/doi-xe/ford-transit-dcar-limousine), nửa ngày giá 1.900.000đ, trọn ngày 2.500.000đ, chênh nhau 600.000đ. Riêng [BMW 5 Series](/doi-xe/bmw-520i) là 2.000.000đ cho nửa ngày và 2.800.000đ cho trọn ngày.',
        ],
      },
      {
        heading: 'Lịch nào hợp với thuê xe theo giờ?',
        paragraphs: [
          'Thuê theo giờ tiện khi bạn cần ghé nhiều nơi mà ngại gọi xe lại từng chặng. Chẳng hạn như gặp khách hàng ở hai ba quận, đưa đối tác xem nhà xưởng rồi về khách sạn, hay đưa người lớn tuổi đi khám bệnh rồi chờ đón về.',
          'Còn nếu chỉ đi từ một điểm đến một điểm, giá theo chuyến sẽ hợp hơn. Bạn xem bài [thuê xe theo giờ, theo ngày hay theo tuyến](/cam-nang/thue-xe-theo-gio-theo-ngay-hay-theo-tuyen) để chọn nhanh.',
        ],
      },
      {
        heading: 'Cách để không bị quá giờ',
        paragraphs: [
          'Trước khi đi, bạn gửi sẵn địa chỉ và giờ hẹn từng nơi để HTH xem lại thứ tự các điểm có hợp lý chưa. Ở TP.HCM, giờ cao điểm buổi sáng và buổi chiều dễ làm trễ cuộc hẹn sau, nên bạn nhớ chừa dư thời gian giữa hai điểm ở xa nhau.',
          'Nếu cuộc họp kéo dài, bạn báo tài xế càng sớm càng tốt. HTH sẽ báo phần phát sinh trước để bạn quyết định có thuê thêm hay không.',
        ],
      },
    ],
    faq: [
      {
        q: 'Gói thuê ngắn nhất là bao lâu?',
        a: 'Thời gian thuê tối thiểu là 4 giờ. Nếu chỉ cần đi một chặng ngắn, bạn có thể nhờ HTH so sánh giá thuê theo giờ với giá một chiều.',
      },
      {
        q: 'Xe chờ ở đâu giữa các điểm?',
        a: 'Tài xế sẽ đỗ xe ở vị trí được phép gần nhất và quay lại đón khi bạn gọi.',
      },
      {
        q: 'Gói theo giờ có đi ra ngoại thành được không?',
        a: 'Có. HTH sẽ xem lịch trình và báo giá theo tuyến hoặc theo ngày.',
      },
      {
        q: 'Thuê xe theo giờ ở Sài Gòn giá bao nhiêu?',
        a: 'Với gói nửa ngày 4 đến 5 giờ trong nội thành, Kia Carnival và Ford Transit D’Car có giá 1.900.000đ, BMW 5 Series và Hyundai Solati D’Car 2.000.000đ, xe 29 chỗ 2.000.000đ, còn xe 45 chỗ là 2.400.000đ. Mức giá này tính cho cả xe và có tài xế.',
      },
    ],
    en: {
      slug: 'hourly-chauffeur-hire',
      nav: 'By the hour',
      h1: 'Hourly chauffeur hire',
      title: 'Hourly chauffeur hire in Ho Chi Minh City',
      description:
        'Hire a car and chauffeur by the hour in Ho Chi Minh City, from four hours. Meetings, site visits, client pickups, dinner. One all-in price.',
      eyebrow: 'Service',
      lead:
        'From four hours. The car and chauffeur follow your schedule around the city, and where to wait is our problem, not yours.',
      steps: [
        {
          title: 'Send the day',
          body: 'Start time, the places you need to stop, roughly when you expect to finish. It does not have to be exact.',
        },
        {
          title: 'Agree the car and the price',
          body: 'The coordinator suggests a vehicle for the group size and fixes one price for that block of hours.',
        },
        {
          title: 'The same chauffeur all day',
          body: 'One driver from start to finish. The car waits somewhere sensible nearby and comes back when you call.',
        },
        {
          title: 'Running over is normal',
          body: 'If the meeting drags or you add a stop, say so to the driver. You do not have to ring the office again.',
        },
      ],
      included: [
        'Car and chauffeur on hand for the whole booked block',
        'Fuel and city tolls',
        'Bottled water and cold towels',
        'An English-speaking chauffeur on request',
      ],
      rateNote:
        'City rates. If the day takes you out of town, look at the route prices or call the hotline.',
      guide: [
        {
          heading: 'Half a day or a full day?',
          paragraphs: [
            'Half a day is four to five hours and a full day is eight to ten, inside the city. The [Kia Carnival](/en/fleet/kia-carnival) and the [Ford Transit D’Car](/en/fleet/ford-transit-dcar-limousine) are 1,900,000 dong for the half day and 2,500,000 for the full day. The [BMW 5 Series](/en/fleet/bmw-520i) is 2,000,000 and 2,800,000.',
            'With three meetings or a client dinner, take the full day. One meeting and then the airport usually fits in half a day.',
          ],
        },
        {
          heading: 'When does hiring by the hour make sense?',
          paragraphs: [
            'It suits a day with several stops: clients in two or three districts, a factory visit and back to the hotel, or taking an older relative to a clinic and waiting to bring them home. If you only need to get from one place to another, a one-way price is usually better.',
          ],
        },
        {
          heading: 'How to avoid running over',
          paragraphs: [
            'Send every address and appointment time in advance and we will check whether the order works. Morning and late afternoon traffic in Ho Chi Minh City can make you late for the next appointment, so leave a gap between two stops that are far apart. If a meeting runs on, tell the chauffeur early. We tell you the extra cost before you decide to keep the car longer.',
          ],
        },
      ],
      faq: [
        {
          q: 'What is the shortest booking?',
          a: 'Four hours. Below that a one-way transfer is usually the better deal, and the coordinator will say so rather than sell you the bigger package.',
        },
        {
          q: 'Where does the car wait between stops?',
          a: 'The chauffeur finds legal parking nearby and comes back when you call. Where stopping is not allowed, they agree a specific pickup point with you first.',
        },
        {
          q: 'Can an hourly booking leave the city?',
          a: 'Yes, though at that point a route or full-day price is usually cheaper. Tell us the real plan and we will quote the cheaper option.',
        },
        {
          q: 'How much is a car with a driver per hour in Ho Chi Minh City?',
          a: 'We hire by the block, from four hours. A half day of four to five hours is 1,900,000 dong in the Kia Carnival or Ford Transit D’Car, and 2,000,000 in the BMW 5 Series or Hyundai Solati D’Car. That is for the whole vehicle with a chauffeur.',
        },
      ],
    },
  },

  {
    slug: 'thue-xe-theo-ngay',
    nav: 'Thuê xe theo ngày',
    h1: 'Thuê xe theo ngày có tài xế',
    title: 'Thuê xe 1 ngày có tài xế TP.HCM từ 2,5 triệu',
    description:
      'Thuê xe theo ngày có tài xế tại TP.HCM: 8 đến 10 giờ nội thành từ 2,5 triệu, đi Củ Chi, Cần Giờ, Vũng Tàu trong ngày. Xe 4 đến 45 chỗ. Gọi 0903 760 187.',
    eyebrow: 'Dịch vụ',
    lead:
      'Bạn có thể dành cả ngày gặp đối tác ở nhiều nơi trong thành phố hoặc đi tỉnh và về trong ngày. HTH sẽ sắp xếp xe theo giờ hẹn của bạn.',
    image: '/img/photos/v1/pages/theo-ngay.webp',
    imageAlt: 'Tài xế HTH đứng cạnh Hyundai Solati D’Car trên đèo ven biển',
    steps: [
      {
        title: 'Gửi lịch dự kiến',
        body: 'Cho HTH biết nơi đón, các điểm cần ghé, giờ đi và giờ về dự kiến.',
      },
      {
        title: 'Chọn xe theo số khách và hành lý',
        body: 'Nếu mỗi người mang theo một vali lớn, hãy báo trước để HTH chọn xe có khoang hành lý đủ rộng.',
      },
      {
        title: 'Xác nhận giá thuê cả ngày',
        body: 'Giá thuê cả ngày đã bao gồm xe, tài xế, nhiên liệu và phí cầu đường theo lịch trình đã thống nhất.',
      },
      {
        title: 'Khởi hành',
        body: 'Tài xế nhận lịch trình và thông tin các điểm đón trước khi khởi hành.',
      },
    ],
    included: [
      'Xe và tài xế trọn ngày theo lịch đã thống nhất',
      'Nhiên liệu và phí cầu đường trên lộ trình',
      'Nước suối và khăn lạnh',
      'Bảo hiểm hành khách',
    ],
    rateFilter: (row) => row.duration === '1 ngày' || row.duration.includes('Trọn ngày'),
    rateNote: 'Giá các gói từ hai ngày nằm trong trang Bảng giá. Bạn cũng có thể gọi HTH để được tư vấn.',
    vehicles: ['kia-carnival', 'hyundai-solati-dcar-limousine', 'ford-transit-dcar-limousine', 'ford-transit-16-cho'],
    guide: [
      {
        heading: 'Một ngày thuê xe từ Sài Gòn đi được đâu?',
        paragraphs: [
          'Trong ngày bạn có thể đi các tuyến gần như Củ Chi, Biên Hòa và Bình Dương, hoặc xa hơn tới Mỹ Tho, Bến Tre, Cần Giờ và Tây Ninh. Tính theo xe [Ford Transit D’Car](/doi-xe/ford-transit-dcar-limousine), Củ Chi và Biên Hòa cùng giá 2.500.000đ, Bình Dương 2.600.000đ, Mỹ Tho hoặc Bến Tre 2.800.000đ, còn Cần Giờ và Tây Ninh cùng mức 3.000.000đ.',
          'Muốn ra biển thì [Vũng Tàu](/tuyen-duong/sai-gon-di-vung-tau) cách khoảng 125 km và [Hồ Tràm](/tuyen-duong/sai-gon-di-ho-tram) khoảng 130 km, đi về trong ngày bằng Transit D’Car đều giá 3.000.000đ. Phan Thiết và Cần Thơ cũng đi về trong ngày được, nhưng bạn phải ngồi xe từ 6 đến 8 giờ nên ở lại một đêm sẽ thoải mái hơn.',
        ],
      },
      {
        heading: 'Nhóm mấy người thì thuê xe nào?',
        paragraphs: [
          'Từ 3 người trở xuống đi nội thành, bạn chọn [BMW 5 Series](/doi-xe/bmw-520i) giá 2.800.000đ một ngày. Gia đình 6 người trở xuống hợp với [Kia Carnival](/doi-xe/kia-carnival) giá 2.500.000đ, còn nhóm 9 đến 12 người đi Transit D’Car cũng giá 2.500.000đ nên chia đầu người sẽ rẻ hơn nhiều.',
          'Nếu muốn trần xe cao hơn, HTH có [Hyundai Solati D’Car](/doi-xe/hyundai-solati-dcar-limousine) giá 2.800.000đ. Đoàn lớn hơn nữa thì đi xe 29 chỗ giá 2.800.000đ hoặc xe 45 chỗ giá 3.200.000đ.',
        ],
      },
      {
        heading: 'Thuê xe có tài xế khác thuê xe tự lái thế nào?',
        paragraphs: [
          'Khác biệt rõ nhất nằm ở khâu lo liệu trên đường: thuê xe tự lái thì bạn phải đặt cọc, tự đổ xăng, tự dò đường và lo chỗ đậu. Khi có tài xế, tiền nhiên liệu và phí cầu đường đã tính gọn trong một mức giá, còn bạn có thể nghỉ ngơi hoặc làm việc ngay trên xe. Riêng HTH chỉ nhận thuê xe có tài xế.',
          'Tất nhiên, nếu bạn quen tay lái và chỉ chạy quanh thành phố thì xe tự lái có thể rẻ hơn. Bạn xem so sánh từng khoản ở bài [thuê xe tự lái hay có tài xế](/cam-nang/thue-xe-tu-lai-hay-co-tai-xe).',
        ],
      },
    ],
    faq: [
      {
        q: 'Một ngày được tính bao nhiêu giờ?',
        a: 'Trong nội thành, một ngày thuê xe thường kéo dài 8–10 giờ. Với chuyến đi tỉnh, HTH tính giá theo tuyến, đã bao gồm thời gian di chuyển.',
      },
      {
        q: 'Có đổi tài xế giữa hành trình không?',
        a: 'Thông thường, một tài xế sẽ đi cùng bạn suốt chuyến. Với hành trình dài ngày, HTH sẽ báo trước nếu cần đổi tài xế để bảo đảm thời gian lái xe theo quy định.',
      },
      {
        q: 'Có thể ghé thêm điểm giữa đường không?',
        a: 'Có. Bạn có thể báo trực tiếp cho tài xế hoặc gọi điều phối viên để điều chỉnh lịch.',
      },
      {
        q: 'Thuê xe 7 chỗ 1 ngày ở Sài Gòn giá bao nhiêu?',
        a: 'Kia Carnival có tài xế giá 2.500.000đ cho 8 đến 10 giờ đi nội thành TP.HCM. Đi tỉnh trong ngày sẽ tính theo tuyến, chẳng hạn Vũng Tàu 3.200.000đ và Tây Ninh 3.500.000đ.',
      },
      {
        q: 'Thuê xe nhiều ngày có rẻ hơn không?',
        a: 'Tùy tuyến và loại xe. Với chuyến từ 2 ngày, HTH tính giá trọn gói theo tuyến trong [bảng giá](/bang-gia). Phần ăn nghỉ của tài xế được tách riêng một dòng để bạn nắm trước tổng số tiền.',
      },
    ],
    en: {
      slug: 'daily-car-hire',
      nav: 'By the day',
      h1: 'Daily car hire with a chauffeur',
      title: 'Car rental with driver in Ho Chi Minh City',
      description:
        'Chauffeured car hire by the day in Ho Chi Minh City or out to the southern provinces. One driver for the whole trip, one price agreed before you leave.',
      eyebrow: 'Service',
      lead:
        'A full day in the city, or a run out to the provinces. One chauffeur for the whole trip, with no change of driver halfway.',
      steps: [
        { title: 'Describe the trip', body: 'Where you start, where you need to stop, what time you leave and when you want to be back.' },
        { title: 'Choose on luggage, not seats', body: 'Cases decide more than seats do. Tell us how many, so nobody has to swap cars at the kerb.' },
        { title: 'Fix the price', body: 'One number for the day, covering the car, the chauffeur, fuel and tolls.' },
        { title: 'Go', body: 'The chauffeur has the full plan and knows the stops. If the day changes, call the coordinator.' },
      ],
      included: [
        'Car and chauffeur for the agreed day',
        'Fuel and tolls along the route',
        'Bottled water and cold towels',
        'Passenger insurance',
      ],
      rateNote: 'Packages of two days or more are on the Rates page, or call the hotline.',
      guide: [
        {
          heading: 'Where can you go in a day from Ho Chi Minh City?',
          paragraphs: [
            'Close to the city, Cu Chi and Bien Hoa are 2,500,000 dong each in the [Ford Transit D’Car](/en/fleet/ford-transit-dcar-limousine). My Tho or Ben Tre is 2,800,000, and Can Gio or Tay Ninh is 3,000,000.',
            'For the sea, [Vung Tau](/en/routes/saigon-to-vung-tau) is about 125 km away and [Ho Tram](/en/routes/saigon-to-ho-tram) about 130 km, both 3,000,000 for the day. Phan Thiet and Can Tho are possible in a day, but you would spend six to eight hours in the car. A night there is easier.',
          ],
        },
        {
          heading: 'Which car for how many people?',
          paragraphs: [
            'For up to three, the [BMW 5 Series](/en/fleet/bmw-520i) is 2,800,000 dong a day in the city. A family of six or fewer fits in the [Kia Carnival](/en/fleet/kia-carnival) at 2,500,000. The Transit D’Car takes 9 to 12 for the same price.',
            'For 12, the [Hyundai Solati D’Car](/en/fleet/hyundai-solati-dcar-limousine) is 2,800,000. The 29-seat bus is 2,800,000 and the 45-seat coach 3,200,000.',
          ],
        },
        {
          heading: 'Do you rent cars without a driver?',
          paragraphs: [
            'No. Every HTH vehicle comes with a chauffeur, and fuel and tolls are already in the price. You do not need a Vietnamese driving licence, a deposit for the car or a place to park.',
          ],
        },
      ],
      faq: [
        {
          q: 'How long is a day?',
          a: 'Usually eight to ten hours for city work. Provincial trips are priced by route rather than by the clock, because the driving time is already in the route price.',
        },
        {
          q: 'Will the driver change during the trip?',
          a: 'No. One chauffeur stays with you. On long consecutive multi-day schedules we tell you in advance if driving-hours rules force a different arrangement.',
        },
        {
          q: 'Can we add a stop along the way?',
          a: 'Yes. Tell the chauffeur or call the coordinator. If it adds significantly to the original plan we tell you before anything is charged.',
        },
        {
          q: 'How much does a car with a driver cost per day in Ho Chi Minh City?',
          a: 'From 2,500,000 dong for eight to ten hours in the city, in a Kia Carnival or Ford Transit D’Car. Trips out of town are priced by route, for example 3,200,000 to Vung Tau and back in the Carnival. Prices exclude VAT.',
        },
      ],
    },
  },

  {
    slug: 'thue-xe-doanh-nghiep',
    nav: 'Xe cho doanh nghiệp',
    h1: 'Đưa đón nhân viên và khách doanh nghiệp',
    title: 'Thuê xe doanh nghiệp, đưa đón nhân viên TP.HCM',
    description:
      'Thuê xe đưa đón nhân viên theo ca, đón khách và phục vụ các tuyến nhà máy. HTH khảo sát lộ trình và báo giá theo tháng.',
    eyebrow: 'Dịch vụ',
    lead:
      'HTH nhận hợp đồng tháng đưa đón nhân viên theo ca tại nhà máy, phục vụ ban giám đốc và đón khách công tác. Mỗi doanh nghiệp có một điều phối viên phụ trách.',
    image: '/img/photos/v1/pages/doanh-nghiep.webp',
    imageAlt: 'Nhân viên lên xe Ford Transit 16 chỗ của HTH sau giờ làm ở Bình Dương',
    steps: [
      {
        title: 'Gửi tuyến và khung giờ',
        body: 'Doanh nghiệp gửi các điểm đón trả, số người mỗi chuyến và giờ vào ca, tan ca.',
      },
      {
        title: 'Khảo sát tuyến đưa đón',
        body: 'HTH chạy thử để tính thời gian di chuyển và đề xuất thứ tự đón phù hợp với giờ làm việc.',
      },
      {
        title: 'Ký hợp đồng theo tháng',
        body: 'Hai bên thống nhất mức phí hằng tháng và cách đối soát dựa trên bảng kê chuyến xe.',
      },
      {
        title: 'Liên hệ điều phối viên phụ trách',
        body: 'Khi cần đổi giờ đón, thêm điểm dừng hoặc điều chỉnh số xe, doanh nghiệp chỉ cần gọi cho điều phối viên phụ trách.',
      },
    ],
    included: [
      'Xe và tài xế cố định cho từng tuyến',
      'Bảng kê chuyến hằng tháng',
      'Một điều phối viên phụ trách toàn bộ hợp đồng',
      'Xe thay thế khi có sự cố dọc đường',
    ],
    rateFilter: null,
    rateNote:
      'Với tuyến cố định hoặc hợp đồng tháng, HTH sẽ khảo sát đường đi và báo giá dựa trên quãng đường, số chuyến và khung giờ đưa đón.',
    vehicles: ['ford-transit-16-cho', 'hyundai-universe-45-cho', 'bmw-520i', 'kia-carnival'],
    guide: [
      {
        heading: 'Doanh nghiệp thường thuê xe cho việc gì?',
        paragraphs: [
          'Thường có ba việc chính mà doanh nghiệp cần đến xe: một là đưa đón nhân viên theo ca trên cùng một tuyến mỗi ngày, hai là đón đối tác ở sân bay rồi đưa đi họp, thăm nhà máy, ăn tối, ba là chở cả đoàn đi hội nghị hoặc du lịch công ty.',
          'Nếu chạy tuyến cố định thì bạn nên ký hợp đồng theo tháng, còn chuyến đón khách hay đi lẻ cứ đặt theo ngày hoặc theo tuyến, giá có sẵn trong [bảng giá](/bang-gia).',
          'Nếu chỉ cần xe riêng cho ban giám đốc hoặc chuyên gia, bạn xem trang [thuê xe theo tháng](/thue-xe-theo-thang).',
        ],
      },
      {
        heading: 'Chọn xe theo số người',
        paragraphs: [
          'Nếu cần đón giám đốc hoặc một đến ba khách trong nội thành, bạn chọn [BMW 5 Series](/doi-xe/bmw-520i) với giá 2.800.000đ một ngày. Nhóm 9 đến 12 người muốn trao đổi công việc trên đường có thể đi [Ford Transit D’Car](/doi-xe/ford-transit-dcar-limousine) giá 2.500.000đ.',
          'Đoàn hội nghị có xe 29 chỗ giá 2.800.000đ và xe 45 chỗ giá 3.200.000đ, còn xe 16 chỗ chở nhân viên được HTH báo giá riêng theo tuyến. Bạn xem thêm bài [thuê xe cho hội nghị, sự kiện](/cam-nang/thue-xe-cho-hoi-nghi-su-kien) để biết cách tính số xe.',
        ],
      },
      {
        heading: 'Cần gửi gì để nhận báo giá theo tháng?',
        paragraphs: [
          'Để HTH báo giá theo tháng, bạn gửi giúp năm thông tin gồm địa chỉ các điểm đón, số người ở mỗi điểm, giờ vào ca và tan ca, số ngày chạy trong tuần và ngày muốn bắt đầu. Nếu có làm thêm giờ hoặc làm thứ Bảy, bạn ghi rõ ngay từ đầu.',
          'Khi so sánh báo giá, bạn nhớ xem trên cùng một số ngày chạy và cùng quãng đường. Bài [thuê xe theo tháng cho doanh nghiệp](/cam-nang/thue-xe-theo-thang-cho-doanh-nghiep) giải thích rõ từng khoản.',
        ],
      },
    ],
    faq: [
      {
        q: 'Thời hạn hợp đồng ngắn nhất là bao lâu?',
        a: 'HTH ký hợp đồng theo tháng. Nếu chỉ cần xe trong thời gian diễn ra sự kiện hoặc mùa cao điểm, doanh nghiệp có thể nhận báo giá riêng cho từng đợt.',
      },
      {
        q: 'Nếu xe hỏng giữa tuyến thì sao?',
        a: 'HTH sẽ điều xe dự phòng đến thay và thông báo ngay cho người phụ trách của doanh nghiệp.',
      },
      {
        q: 'HTH có phục vụ tuyến nhà máy ngoài TP.HCM không?',
        a: 'Có. HTH thường xuyên đưa đón nhân viên tại Bình Dương, Đồng Nai và Long An.',
      },
      {
        q: 'HTH có xuất hóa đơn cho doanh nghiệp không?',
        a: 'Có. Doanh nghiệp cung cấp thông tin xuất hóa đơn khi ký hợp đồng. Kế toán HTH sẽ xuất hóa đơn theo từng kỳ.',
      },
      {
        q: 'Thuê xe đón đối tác một ngày giá bao nhiêu?',
        a: 'Thuê trọn ngày 8 đến 10 giờ trong nội thành TP.HCM, BMW 5 Series có giá 2.800.000đ, còn Kia Carnival và Ford Transit D’Car cùng mức 2.500.000đ. Giá này chưa gồm VAT.',
      },
    ],
    en: {
      slug: 'corporate-transport',
      nav: 'Corporate',
      h1: 'Staff shuttles and corporate transport',
      title: 'Corporate transport and staff shuttles',
      description:
        'Staff shuttles, factory routes and executive cars in Ho Chi Minh City and nearby provinces. Monthly contracts with one coordinator and a trip log.',
      eyebrow: 'Service',
      lead:
        'Staff routes, factory runs, cars for the board and transport for your visitors. Monthly contracts with one person permanently on the account.',
      steps: [
        { title: 'Send the route and the hours', body: 'Pickup points, drop-off, how many people per run, which days of the week.' },
        { title: 'We drive it before we price it', body: 'We run the route to see what it actually takes at peak, then quote.' },
        { title: 'Sign a monthly contract', body: 'A fixed monthly price with a trip log you can reconcile at the end of the period.' },
        { title: 'One coordinator', body: 'One number for every change: a new time, an extra run, a replacement car when something goes wrong.' },
      ],
      included: [
        'A regular car and chauffeur for each route',
        'A monthly trip log',
        'One coordinator across the whole contract',
        'A replacement car if a vehicle fails on the road',
      ],
      rateNote:
        'Monthly contracts and fixed routes are priced individually on the number of runs, the distance and the hours. Send us the route and we will survey it before quoting.',
      guide: [
        {
          heading: 'What do companies book?',
          paragraphs: [
            'Mostly three things: a daily run that brings staff to work, a car for a visitor who has to get from the airport to meetings and a factory, and a coach for a conference or company trip.',
            'A fixed run is best on a monthly contract. Visitors and one-off trips are booked by the day or by route, at the prices in our [price table](/en/rates).',
            'For a car and driver for one manager or a visiting specialist, see [monthly hire](/en/monthly-car-hire).',
          ],
        },
        {
          heading: 'Choosing the vehicle',
          paragraphs: [
            'For a director or up to three guests, the [BMW 5 Series](/en/fleet/bmw-520i) is 2,800,000 dong for a full day in the city. A group of 9 to 12 who want to talk on the way can take the [Ford Transit D’Car](/en/fleet/ford-transit-dcar-limousine) at 2,500,000.',
            'For a conference, the 29-seat bus is 2,800,000 and the 45-seat coach 3,200,000. The 16-seat staff van is quoted by route.',
          ],
        },
        {
          heading: 'What to send for a monthly quote',
          paragraphs: [
            'Send the pick-up addresses, the number of people at each one, shift start and finish times, how many days a week you run and the date you want to start. If there is overtime or Saturday work, say so at the beginning.',
          ],
        },
      ],
      faq: [
        {
          q: 'What is the shortest contract?',
          a: 'We work monthly. For an event or a short busy period we quote per project instead, with no long contract needed.',
        },
        {
          q: 'What if a vehicle breaks down mid-route?',
          a: 'The coordinator sends a replacement and tells your contact directly. That is why we keep spare vehicles rather than running every car every day.',
        },
        {
          q: 'Do you cover factory routes outside the city?',
          a: 'Yes. Binh Duong, Dong Nai and Long An are routes we run regularly.',
        },
        {
          q: 'Can you invoice the company?',
          a: 'Yes. Send the invoicing details when the contract is signed and accounts handles it each period.',
        },
      ],
    },
  },

  {
    slug: 'tour-du-lich',
    nav: 'Thuê xe du lịch, đi tỉnh',
    h1: 'Thuê xe du lịch và đi tỉnh',
    title: 'Thuê xe du lịch có tài xế từ TP.HCM đi tỉnh',
    description:
      'Thuê xe du lịch 4 đến 45 chỗ có tài xế từ TP.HCM đi Vũng Tàu, Phan Thiết, Đà Lạt, Nha Trang, miền Tây. Báo giá trọn chuyến. Gọi 0903 760 187.',
    eyebrow: 'Dịch vụ',
    lead:
      'Bạn đã đặt phòng ở Hồ Tràm, Phan Thiết hay Đà Lạt? HTH sẽ dựa vào giờ nhận phòng để gợi ý giờ khởi hành. Với chuyến đi xa đến Đà Nẵng, Huế hoặc Hà Nội, chúng tôi cùng bạn chia từng chặng để cả đoàn có thời gian nghỉ.',
    image: '/img/photos/v1/pages/du-lich.webp',
    imageAlt: 'Ford Transit 16 chỗ của HTH chạy ngang đồng lúa và hàng thốt nốt An Giang',
    steps: [
      {
        title: 'Cho biết điểm đến và số ngày',
        body: 'Nếu đã đặt phòng, bạn hãy gửi tên khách sạn và giờ nhận phòng để HTH tính giờ đón.',
      },
      {
        title: 'Chọn điểm dừng dọc đường',
        body: 'Dựa trên các tuyến thường chạy, HTH sẽ gợi ý nơi nghỉ chân và ăn trưa thuận đường.',
      },
      {
        title: 'Xác nhận xe và giá thuê',
        body: 'Giá áp dụng cho cả hành trình đã thống nhất, bao gồm cả chiều về nếu bạn đặt khứ hồi.',
      },
      {
        title: 'Một tài xế suốt chuyến',
        body: 'Tài xế quen đường sẽ chọn chỗ đỗ gần điểm tham quan và tư vấn giờ về để tránh ùn tắc ở cửa ngõ thành phố.',
      },
    ],
    included: [
      'Xe và tài xế cho toàn bộ hành trình',
      'Nhiên liệu và phí cầu đường trên tuyến',
      'Nước suối và khăn lạnh',
      'Gợi ý điểm dừng nghỉ trên đường',
    ],
    rateFilter: (row) => !row.route.includes('Nội thành') && !row.route.includes('Tân Sơn Nhất'),
    rateNote:
      'Nếu bạn đi dài ngày hơn hoặc chưa thấy điểm đến trong bảng giá, hãy gọi HTH để cùng lên lịch và nhận báo giá trọn chuyến.',
    vehicles: ['hyundai-solati-dcar-limousine', 'ford-transit-dcar-limousine', 'kia-carnival', 'hyundai-universe-45-cho'],
    guide: [
      {
        heading: 'Đi mấy ngày thì chọn điểm nào?',
        paragraphs: [
          'Nếu chỉ có một ngày, bạn chọn [Vũng Tàu](/tuyen-duong/sai-gon-di-vung-tau) hay [Hồ Tràm](/tuyen-duong/sai-gon-di-ho-tram) cho gần, mỗi chiều mất khoảng 2 giờ 15 đến 2 giờ 30 phút. Có hai ngày một đêm thì đi [Phan Thiết](/tuyen-duong/sai-gon-di-phan-thiet) hoặc [Cần Thơ](/tuyen-duong/sai-gon-di-can-tho) sẽ thong thả, không bị vội.',
          'Riêng [Đà Lạt](/tuyen-duong/sai-gon-di-da-lat) chạy khoảng 7 giờ mỗi chiều kể cả lúc dừng nghỉ, nên bạn dành ba ngày hai đêm là vừa. Nha Trang cũng vậy.',
        ],
      },
      {
        heading: 'Giá thuê xe du lịch trọn chuyến',
        paragraphs: [
          'Chọn Ford Transit D’Car thì Vũng Tàu 2 ngày 1 đêm là 5.500.000đ, Phan Thiết 2 ngày 1 đêm là 6.800.000đ. Với Đà Lạt 3 ngày 2 đêm, giá là 11.000.000đ và Nha Trang 3 ngày 2 đêm là 12.000.000đ.',
          'Nếu đoàn đông đi xe 45 chỗ, giá cho Vũng Tàu 2 ngày 1 đêm là 8.000.000đ, Đà Lạt 3 ngày 2 đêm là 17.000.000đ và Nha Trang 3 ngày 2 đêm là 18.000.000đ. Mức giá này tính cho cả xe, đã gồm tài xế, nhiên liệu cùng phí cầu đường, chưa gồm VAT và phần ăn nghỉ của tài xế.',
        ],
      },
      {
        heading: 'Thuê xe riêng hay mua tour ghép?',
        paragraphs: [
          'Nếu đi một mình hoặc hai người, tour ghép sẽ hợp hơn vì tiền tính theo đầu khách, đổi lại bạn phải đi theo giờ và điểm dừng của đoàn.',
          'Từ khoảng 5 người trở lên thì thuê xe riêng dễ chủ động hơn: bạn tự chọn giờ xuất phát, chỗ ăn và ở lại lâu hơn khi thích. Gia đình có trẻ nhỏ hay người lớn tuổi cũng dễ ghé dừng nghỉ giữa đường. HTH lo xe và tài xế, còn phòng khách sạn với vé tham quan bạn tự đặt.',
        ],
      },
    ],
    faq: [
      {
        q: 'Giá đã gồm chi phí ăn nghỉ của tài xế chưa?',
        a: 'Với chuyến đi từ hai ngày, HTH ghi rõ chi phí ăn nghỉ của tài xế trong báo giá để bạn biết trước khi đặt xe.',
      },
      {
        q: 'HTH có hỗ trợ lên lộ trình không?',
        a: 'Có. Bạn chỉ cần cho biết nơi muốn đến và số ngày dự kiến. HTH sẽ gợi ý thứ tự các điểm tham quan và nơi nghỉ dọc đường.',
      },
      {
        q: 'Đi Đà Lạt hoặc Nha Trang nên chọn xe nào?',
        a: 'Nhiều gia đình chọn Solati D’Car hoặc Transit D’Car vì khoang khách cao và ghế có thể ngả sâu để nghỉ trên đường.',
      },
      {
        q: 'Thuê xe đi Nha Trang 3 ngày 2 đêm giá bao nhiêu?',
        a: 'Giá thuê Ford Transit D’Car là 12.000.000đ, Kia Carnival và BMW 5 Series đồng giá 13.000.000đ, còn Hyundai Solati D’Car là 13.500.000đ. Với xe lớn hơn, xe 29 chỗ có giá 16.000.000đ và xe 45 chỗ là 18.000.000đ.',
      },
      {
        q: 'Nên đặt xe du lịch trước bao lâu?',
        a: 'Cuối tuần và ngày lễ xe hết nhanh nhất, vì vậy bạn cứ đặt ngay khi đã chốt ngày đi. Còn ngày thường, bạn gọi 0903 760 187 để HTH kiểm tra xe còn trống.',
      },
    ],
    en: {
      slug: 'tours-and-intercity',
      nav: 'Tours, intercity',
      h1: 'Tours and intercity travel',
      title: 'Chauffeured trips to Da Lat and the Mekong',
      description:
        'Chauffeured trips from Ho Chi Minh City to Vung Tau, Ho Tram, Phan Thiet, Da Lat, Nha Trang and the Mekong Delta. Routes planned around your check-in time.',
      eyebrow: 'Service',
      lead:
        'Vung Tau, Ho Tram, Phan Thiet, Da Lat, Nha Trang, the Mekong. Routes built around real check-in times and the pace people actually travel at.',
      steps: [
        { title: 'Tell us where and how long', body: 'Include the hotel if you have booked one. Check-in time decides what a sensible departure looks like.' },
        { title: 'We suggest the route', body: 'Including where to stop and where lunch works, based on the roads we drive every week.' },
        { title: 'Fix one price for the trip', body: 'One number for the whole journey, with no meter running on the way home.' },
        { title: 'One chauffeur throughout', body: 'Someone who knows the road, knows where to park at the sights, and knows which hours to avoid at the city limits.' },
      ],
      included: [
        'Car and chauffeur for the whole journey',
        'Fuel and tolls on the route',
        'Bottled water and cold towels',
        'Suggested rest stops along the way',
      ],
      rateNote:
        'For a route outside the table or a longer itinerary, call the hotline. We plan the trip and then quote one all-in price.',
      guide: [
        {
          heading: 'How many days do you need?',
          paragraphs: [
            'With one day, [Vung Tau](/en/routes/saigon-to-vung-tau) and [Ho Tram](/en/routes/saigon-to-ho-tram) are the closest, a little over two hours each way. Two days and a night is comfortable for [Phan Thiet](/en/routes/saigon-to-phan-thiet) or [Can Tho](/en/routes/saigon-to-can-tho).',
            '[Da Lat](/en/routes/saigon-to-da-lat) is about seven hours each way with stops, so give it three days and two nights. The same goes for Nha Trang.',
          ],
        },
        {
          heading: 'What a whole trip costs',
          paragraphs: [
            'In the Ford Transit D’Car, two days in Vung Tau is 5,500,000 dong and two days in Phan Thiet is 6,800,000. Three days in Da Lat is 11,000,000 and three days in Nha Trang is 12,000,000.',
            'The price is for the whole vehicle with chauffeur, fuel and tolls. It excludes VAT and the chauffeur’s meals and room, which we list on a separate line for trips of two days or more.',
          ],
        },
        {
          heading: 'A private car or a group tour?',
          paragraphs: [
            'If you are travelling alone or as a couple, a group tour usually costs less, but you follow its timetable. From about five people, a private car is easier: you choose when to leave and where to eat, and can stop when a child or an older relative needs a break. We provide the vehicle and the chauffeur. You book your own hotel and tickets.',
          ],
        },
      ],
      faq: [
        {
          q: 'Does the price include the chauffeur food and lodging?',
          a: 'On trips of two days or more, those costs are written into the quote we send you, not mentioned for the first time on the day.',
        },
        {
          q: 'Will you plan the itinerary?',
          a: 'Yes. Tell us the destination and the number of days and we will propose a route, rest stops included, based on the roads we run regularly.',
        },
        {
          q: 'Which car for Da Lat or Nha Trang?',
          a: 'On long runs a high cabin and a deep-reclining seat make a real difference. The Solati and the Transit D’Car are what most people on those routes choose.',
        },
        {
          q: 'How much is a car with a driver to Nha Trang for three days?',
          a: 'The Ford Transit D’Car is 12,000,000 dong, the Kia Carnival and BMW 5 Series 13,000,000, and the Hyundai Solati D’Car 13,500,000, for three days and two nights.',
        },
      ],
    },
  },
  {
    slug: 'thue-xe-theo-thang',
    nav: 'Thuê xe theo tháng',
    h1: 'Thuê xe theo tháng có tài xế',
    title: 'Thuê xe theo tháng có tài xế tại TP.HCM',
    description: 'Thuê xe theo tháng có tài xế tại TP.HCM, xe 4 đến 45 chỗ cho ban giám đốc, chuyên gia, nhóm dự án và nhân viên. Gửi lộ trình để nhận báo giá. Gọi 0903 760 187.',
    eyebrow: 'Dịch vụ',
    lead: 'HTH nhận thuê xe theo tháng có tài xế cho người cần xe gần như mỗi ngày làm việc. Bạn gửi lộ trình và số ngày cần xe, HTH báo giá riêng theo lịch đó.',
    image: '/img/photos/v1/carnival/03-1600.webp',
    imageAlt: 'Kia Carnival nhìn thẳng từ phía trước ở Thủ Thiêm',
    steps: [
      {
        title: 'Gửi lịch đi lại',
        body: 'Bạn gửi điểm đón, điểm đến, giờ dùng xe mỗi ngày và số ngày cần xe trong tuần.',
      },
      {
        title: 'Chọn xe và nhận báo giá',
        body: 'HTH kiểm tra xe còn trống, đề xuất loại xe hợp với số khách rồi gửi báo giá cho cả tháng.',
      },
      {
        title: 'Ký hợp đồng',
        body: 'Hai bên ghi rõ số ngày, số giờ đã gồm trong giá và cách tính khi dùng thêm.',
      },
      {
        title: 'Bắt đầu chạy',
        body: 'Khi cần đổi giờ đón hoặc thêm điểm dừng, bạn báo cho điều phối viên phụ trách.',
      },
    ],
    included: ['Tài xế đi cùng xe', 'Bảng kê chuyến hằng tháng', 'Một điều phối viên phụ trách hợp đồng', 'Xe thay thế khi có sự cố dọc đường'],
    rateFilter: null,
    quoteOnly: true,
    rateNote: 'Giá thuê theo tháng được báo riêng theo loại xe, số ngày, số giờ mỗi ngày và quãng đường. Bạn gửi lộ trình để HTH tính giá cho đúng lịch của mình.',
    vehicles: ['bmw-520i', 'kia-carnival', 'ford-transit-dcar-limousine', 'ford-transit-16-cho'],
    guide: [
      {
        heading: 'Ai nên thuê xe theo tháng?',
        paragraphs: [
          'Thuê theo tháng sẽ hợp khi gần như ngày làm việc nào bạn cũng cần xe, như đưa đón ban giám đốc, chuyên gia nước ngoài sang làm việc vài tháng, nhóm dự án đi công trường hay nhân viên đi làm theo ca.',
          'Còn nếu mỗi tháng chỉ cần xe vài buổi, bạn nên đặt từng chuyến. Bạn xem mức theo chuyến và theo ngày trong [bảng giá](/bang-gia), cộng thử số ngày cần xe rồi so với báo giá tháng là rõ.',
        ],
      },
      {
        heading: 'Chọn xe nào để thuê theo tháng?',
        paragraphs: [
          'Nếu chỉ đưa đón một đến ba người, [BMW 5 Series](/doi-xe/bmw-520i) là lựa chọn gọn. Với chuyên gia hay đi sân bay hoặc nhóm nhỏ đi chung, [Kia Carnival](/doi-xe/kia-carnival) hợp hơn vì chở được 6 khách và để vừa 4 vali lớn.',
          'Đi đông hơn, nhóm 9 đến 12 người có thể chọn [Ford Transit D’Car](/doi-xe/ford-transit-dcar-limousine) để làm việc hoặc nghỉ ngơi trên đường. Khi cần chở nhiều nhân viên hơn, HTH có [xe 16 chỗ](/doi-xe/ford-transit-16-cho), [xe 29 chỗ](/doi-xe/thaco-29-cho) và [xe 45 chỗ](/doi-xe/hyundai-universe-45-cho).',
        ],
      },
      {
        heading: 'Giá thuê xe theo tháng tính thế nào?',
        paragraphs: [
          'Lịch chạy mỗi khách mỗi khác nên HTH báo giá riêng cho từng hợp đồng. Mức giá phụ thuộc vào loại xe, số ngày dùng trong tháng, số giờ mỗi ngày, quãng đường và việc có đi tỉnh hay không.',
          'Lúc nhận báo giá, bạn nhớ xem kỹ ba điểm: số ngày và số giờ đã nằm trong giá, cách tính khi phát sinh thêm giờ hoặc chạy ngày lễ, và giá đã gồm VAT hay chưa. Bạn cũng có thể đọc bài [thuê xe theo tháng cho doanh nghiệp](/cam-nang/thue-xe-theo-thang-cho-doanh-nghiep) để nắm danh sách điều khoản cần ghi trong hợp đồng.',
        ],
      },
      {
        heading: 'Gửi gì để nhận báo giá?',
        paragraphs: [
          'Bạn nhắn qua Zalo 0903 760 187 bốn thông tin: điểm đón và điểm đến thường đi, giờ bắt đầu và kết thúc, số ngày cần xe mỗi tuần, cùng số người đi. Nếu đã có ngày bắt đầu, bạn gửi kèm luôn để HTH kiểm tra xe.',
          'Trường hợp lịch chưa cố định, bạn cứ mô tả một tuần điển hình. Phần còn thiếu HTH sẽ hỏi thêm rồi gửi báo giá.',
        ],
      },
    ],
    faq: [
      {
        q: 'Thuê xe theo tháng giá bao nhiêu?',
        a: 'Thuê tháng ở HTH không áp một mức giá chung. Bạn gửi lộ trình cùng số ngày và số giờ cần xe, HTH sẽ báo giá sát theo đúng lịch đó.',
      },
      {
        q: 'Thuê xe Kia Carnival theo tháng được không?',
        a: 'Được. Dòng Carnival chở được 6 khách, có tài xế đi cùng; bạn gửi ngày bắt đầu và lịch đi lại để HTH kiểm tra xe còn trống rồi báo giá.',
      },
      {
        q: 'Hợp đồng thuê xe ngắn nhất là bao lâu?',
        a: 'HTH ký hợp đồng theo tháng. Nếu bạn chỉ cần xe vài ngày hay một đợt ngắn, có thể thuê theo ngày hoặc lấy báo giá riêng cho đợt đó.',
      },
      {
        q: 'Thuê xe theo tháng có tự lái được không?',
        a: 'Không. Dù thuê theo tháng thì xe của HTH vẫn luôn có tài xế đi cùng.',
      },
      {
        q: 'Có xuất hóa đơn cho công ty không?',
        a: 'Có. Lúc ký hợp đồng bạn gửi thông tin xuất hóa đơn, sau đó kế toán HTH sẽ xuất theo từng kỳ.',
      },
    ],
    en: {
      slug: 'monthly-car-hire',
      nav: 'Monthly hire',
      h1: 'Monthly car hire with a driver',
      title: 'Monthly car hire with driver, Ho Chi Minh City',
      description: 'A car and driver by the month in Ho Chi Minh City, from a BMW sedan to a 45-seat coach. Send your usual route and hours and we will quote. Call +84 903 760 187.',
      eyebrow: 'Service',
      lead: 'If you need a car on most working days, hire one by the month. Tell us where you go and how many days a week, and we quote for that schedule.',
      steps: [
        {
          title: 'Send your usual week',
          body: 'Where you are picked up, where you go, the hours each day and how many days a week.',
        },
        {
          title: 'Get a car and a price',
          body: 'We check which cars are free, suggest one that fits your group and quote for the month.',
        },
        {
          title: 'Sign the contract',
          body: 'It states the days and hours included and what extra time costs.',
        },
        {
          title: 'Start driving',
          body: 'To move a pick-up or add a stop, call the coordinator who looks after your contract.',
        },
      ],
      included: [
        'A driver with the car',
        'A monthly trip log',
        'One coordinator for the contract',
        'A replacement car if a vehicle fails on the road',
      ],
      rateNote: 'Monthly hire is quoted individually. The price depends on the vehicle, the days, the hours per day and the distance. Send us your route and we will work it out.',
      guide: [
        {
          heading: 'Who is monthly hire for?',
          paragraphs: [
            'It suits managers who travel to the office and to meetings every day, engineers and specialists posted to Vietnam for a few months, project teams visiting a site, and companies that need to bring staff to work.',
            'If you only need a car a few times a month, book each trip instead. Add up the days in our [price table](/en/rates) and compare the total with a monthly quote.',
          ],
        },
        {
          heading: 'Which car should you choose?',
          paragraphs: [
            'For one to three people, take the [BMW 5 Series](/en/fleet/bmw-520i). The [Kia Carnival](/en/fleet/kia-carnival) seats six and holds four large suitcases, which helps if you fly often.',
            'Teams of 9 to 12 can work on the road in the [Ford Transit D’Car](/en/fleet/ford-transit-dcar-limousine). For staff transport we have [16-seat vans](/en/fleet/ford-transit-16-cho), [29-seat buses](/en/fleet/thaco-29-cho) and [45-seat coaches](/en/fleet/hyundai-universe-45-cho). Fixed staff routes are covered on our [corporate transport](/en/corporate-transport) page.',
          ],
        },
        {
          heading: 'What to check in a monthly quote',
          paragraphs: [
            'Look at three things: how many days and hours are included, what you pay for extra hours and public holidays, and whether VAT is in the price.',
            'To get a quote, send your usual pick-up and drop-off points, start and finish times, days per week and number of passengers by WhatsApp or phone on +84 903 760 187.',
          ],
        },
      ],
      faq: [
        {
          q: 'How much does monthly car hire cost?',
          a: 'There is no single price. We quote for your vehicle, days, hours and route, so send us a typical week.',
        },
        {
          q: 'Can I hire a car by the month and drive it myself?',
          a: 'No. Every HTH car comes with a driver.',
        },
        {
          q: 'What is the shortest contract?',
          a: 'One month. For a few days or a short project, book by the day or ask us for a separate quote.',
        },
        {
          q: 'Can you invoice my company?',
          a: 'Yes. Send the invoicing details when you sign, and our accounts team will invoice each period.',
        },
      ],
    },
  },
];

export const serviceBySlug = Object.fromEntries(services.map((s) => [s.slug, s]));
