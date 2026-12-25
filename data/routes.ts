import type { RateRow } from '@/data/rates';

/**
 * Route pages — generated from data, never hand-written one by one.
 * Adding a route is adding an entry here.
 *
 * Distances and drive times come from the measured pairs in lib/quote.ts,
 * which are HTH's own numbers. Everything else describes the drive as it
 * actually is; nothing about traffic or timing is invented.
 */

export interface RouteFaq {
  q: string;
  a: string;
}

export interface RouteCopy {
  slug: string;
  nav: string;
  h1: string;
  title: string;
  description: string;
  lead: string;
  body: string[];
  notes: { title: string; body: string }[];
  faq: RouteFaq[];
}

export interface Route {
  slug: string;
  nav: string;
  h1: string;
  title: string;
  description: string;
  lead: string;
  /** Measured one way. */
  km: number;
  /** Minutes, one way, outside peak. */
  minutes: number;
  image: string;
  imageAlt: string;
  /** Two or three paragraphs about the drive itself. */
  body: string[];
  /** Concrete things worth knowing before booking this route. */
  notes: { title: string; body: string }[];
  rateFilter: (row: RateRow) => boolean;
  vehicles: string[];
  faq: RouteFaq[];
  related: string[];
  /** ISO date this page's own text last changed, when later than the price table. */
  updated?: string;
  /** Written for an English reader, not translated. */
  en: RouteCopy;
}

export const routes: Route[] = [
  {
    slug: 'sai-gon-di-vung-tau',
    updated: '2026-12-25',
    nav: 'Sài Gòn – Vũng Tàu',
    h1: 'Thuê xe Sài Gòn đi Vũng Tàu',
    title: 'Thuê xe limousine đi Vũng Tàu từ 2,6 triệu',
    description:
      'Bảng giá xe có tài xế từ TP.HCM đi Vũng Tàu: 1 chiều, trong ngày, 2 ngày 1 đêm. Đã gồm nhiên liệu, phí cầu đường. Xe 4 đến 45 chỗ. Gọi 0903 760 187.',
    lead: 'Từ TP.HCM đến Vũng Tàu khoảng 125 km qua cao tốc Long Thành. Nếu đi sớm và đường thông thoáng, bạn có thể đến biển sau hơn hai giờ.',
    km: 125,
    minutes: 135,
    image: '/img/photos/v1/pages/vung-tau.webp',
    imageAlt: 'Hyundai Solati D’Car của HTH chạy trên đường ven biển Vũng Tàu',
    body: [
      'Từ TP.HCM, xe đi theo cao tốc TP.HCM – Long Thành – Dầu Giây, rẽ vào Quốc lộ 51 rồi qua Bà Rịa để đến Vũng Tàu. Giờ xuất phát ảnh hưởng khá nhiều đến thời gian di chuyển.',
      'Chiều thứ Sáu và sáng thứ Bảy, đoạn qua Bà Rịa thường đông xe. Nếu lịch cho phép, bạn nên rời thành phố trước 6 giờ sáng hoặc sau 20 giờ.',
      'Nhóm nhỏ đi về trong ngày có thể chọn Kia Carnival. Nếu đi từ 6 người và muốn có thêm chỗ để đồ, bạn nên cân nhắc limousine D’Car.',
    ],
    notes: [
      {
        title: 'Có thể đi về trong ngày',
        body: 'Nếu khởi hành lúc 6 giờ, bạn thường có thể đến biển trước 9 giờ và về tới TP.HCM khoảng 19 giờ.',
      },
      {
        title: 'Trạm dừng trên cao tốc',
        body: 'Giữa đường có trạm nghỉ. Bạn có thể báo tài xế ghé vào hoặc đi thẳng đến Vũng Tàu.',
      },
      {
        title: 'Đón nhiều điểm trong thành phố',
        body: 'Nếu cần đón ở hai hoặc ba địa chỉ, hãy gửi trước từng địa chỉ để HTH sắp xếp thứ tự đón.',
      },
    ],
    rateFilter: (row) => row.route.includes('Vũng Tàu'),
    vehicles: ['kia-carnival', 'hyundai-solati-dcar-limousine', 'ford-transit-dcar-limousine', 'hyundai-universe-45-cho'],
    faq: [
      {
        q: 'Sài Gòn đi Vũng Tàu bao nhiêu km và mất bao lâu?',
        a: 'Từ trung tâm Quận 1 đến Vũng Tàu khoảng 125 km. Khi đường thoáng, xe đi khoảng 2 giờ 15 phút. Chiều thứ Sáu và sáng thứ Bảy, bạn nên dự phòng thêm 30–45 phút cho đoạn Quốc lộ 51.',
      },
      {
        q: 'Giá đã gồm phí cao tốc chưa?',
        a: 'Có. Giá thuê đã gồm phí cao tốc và các phí cầu đường khác, cùng với xe, tài xế, nhiên liệu và bảo hiểm hành khách.',
      },
      {
        q: 'Giá đi trong ngày và 2 ngày 1 đêm khác nhau thế nào?',
        a: 'Gói trong ngày bao gồm lượt đi và về trong cùng ngày. Gói 2 ngày 1 đêm có giá cao hơn vì xe và tài xế ở lại Vũng Tàu để phục vụ đoàn hôm sau.',
      },
      {
        q: 'Xe có chờ tại Vũng Tàu trong lúc đoàn tham quan không?',
        a: 'Có. Gói trong ngày đã tính cả thời gian chờ. Khi cần đi tiếp, bạn gọi tài xế quay lại điểm hẹn.',
      },
    ],
    related: ['sai-gon-di-ho-tram', 'sai-gon-di-phan-thiet'],
    en: {
      slug: 'saigon-to-vung-tau',
      nav: 'Saigon to Vung Tau',
      h1: 'Car and chauffeur, Saigon to Vung Tau',
      title: 'Saigon to Vung Tau by car: 125 km, 2h15',
      description:
        'Chauffeured car from Ho Chi Minh City to Vung Tau: 125 km, about 2 hours 15 minutes. All-in prices one way, for the day or two days and a night.',
      lead: 'Vung Tau is 125 km from Saigon, about 2 hours 15 minutes by car on the Long Thanh expressway. It is the route we drive most.',
      body: [
        'The road barely varies: the Ho Chi Minh City to Long Thanh expressway, onto Highway 51, through Ba Ria and down into Vung Tau. There is no meaningful choice of route, so the time depends almost entirely on when you leave the city.',
        'The hours to watch are Friday afternoon and Saturday morning, when Highway 51 around Ba Ria backs up. Weekenders usually leave before six in the morning or after eight at night to miss it.',
        'The trip is short enough to do in a day and long enough that the seat matters. Groups of six and up mostly take a D’Car; smaller parties usually go in the Carnival.',
      ],
      notes: [
        { title: 'A day trip works', body: 'Leave at six, be on the beach before nine, back in the city around seven. That is how most people book this route.' },
        { title: 'One sensible stop', body: 'There is a rest area about halfway. The chauffeur pulls in if you want it, otherwise drives straight through.' },
        { title: 'Several pickups in town', body: 'Collecting people from two or three addresses before the expressway is routine. Tell us in advance so we can order the stops sensibly.' },
      ],
      faq: [
        {
          q: 'How far is Saigon to Vung Tau, and how long does it take?',
          a: '125 km from District 1. Outside peak it takes about 2 hours 15 minutes. Friday afternoon and Saturday morning can add 30 to 45 minutes because of Highway 51.',
        },
        { q: 'Are tolls included?', a: 'Yes. The price covers the car, the chauffeur, fuel, tolls and passenger insurance.' },
        {
          q: 'What is the difference between a day trip and two days?',
          a: 'A day trip is priced as a single day out. Two days and a night costs more because the car and chauffeur stay with you. The figures are in the table below.',
        },
        {
          q: 'Can the car wait while we are at the beach?',
          a: 'Yes, that is how the day package works. The chauffeur parks near where you are and comes back when you call.',
        },
      ],
    },
  },

  {
    slug: 'sai-gon-di-ho-tram',
    updated: '2026-12-25',
    nav: 'Sài Gòn – Hồ Tràm',
    h1: 'Thuê xe Sài Gòn đi Hồ Tràm',
    title: 'Thuê xe Sài Gòn đi Hồ Tràm từ 3 triệu',
    description:
      'Xe riêng có tài xế từ TP.HCM đến tận resort Hồ Tràm, sân golf The Bluffs. Giá trong ngày từ 3 triệu, đã gồm nhiên liệu, phí cầu đường. Gọi 0903 760 187.',
    lead: 'Từ TP.HCM đến Hồ Tràm khoảng 130 km, đi xe mất khoảng 2 giờ 30 phút. HTH đón khách đến các khu nghỉ dưỡng ven biển và sân golf The Bluffs.',
    km: 130,
    minutes: 150,
    image: '/img/photos/v1/pages/ho-tram.webp',
    imageAlt: 'Ba túi gậy golf đứng trong cốp sau Ford Transit D’Car của HTH',
    body: [
      'Xe đi theo hướng Vũng Tàu đến Bà Rịa, sau đó rẽ về Long Hải và men theo đường ven biển tới Hồ Tràm.',
      'Với những lượt phát bóng đầu ngày tại The Bluffs, nhiều nhóm cần rời TP.HCM từ khoảng 4 giờ sáng. HTH sẽ tính giờ đón theo địa chỉ của từng nhóm.',
      'Cốp Ford Transit D’Car đủ sâu để xếp đứng bốn bộ gậy golf mà vẫn giữ nguyên các hàng ghế.',
    ],
    notes: [
      {
        title: 'Mấy giờ cần rời TP.HCM?',
        body: 'Cho HTH biết giờ phát bóng để chúng tôi tính giờ đón, kể cả thời gian dự phòng khi ra khỏi thành phố.',
      },
      {
        title: 'Chỗ để gậy golf',
        body: 'Nếu mang hơn bốn bộ gậy, bạn hãy báo trước để HTH xem có cần đổi xe hoặc bố trí thêm xe không.',
      },
      {
        title: 'Địa chỉ khu nghỉ dưỡng',
        body: 'Các khu nghỉ dưỡng ở Hồ Tràm có thể cách nhau vài kilômét. Hãy gửi đúng tên nơi bạn đặt phòng để tài xế đưa bạn đến tận sảnh.',
      },
    ],
    rateFilter: (row) => row.route.includes('Hồ Tràm'),
    vehicles: ['ford-transit-dcar-limousine', 'hyundai-solati-dcar-limousine', 'kia-carnival', 'bmw-520i'],
    faq: [
      {
        q: 'Sài Gòn đi Hồ Tràm mất bao lâu?',
        a: 'Từ TP.HCM đến Hồ Tràm khoảng 130 km. Ngoài giờ cao điểm, xe đi khoảng 2 giờ 30 phút. Đường thường vắng hơn nếu bạn đi lúc 4–5 giờ sáng.',
      },
      {
        q: 'Xe chở được mấy bộ gậy golf?',
        a: 'Transit D’Car có thể chở bốn bộ gậy trong cốp mà vẫn đủ ghế cho khách. Nếu nhóm mang nhiều hơn, HTH sẽ sắp xếp xe lớn hơn hoặc thêm xe.',
      },
      {
        q: 'Đoàn 12 đến 16 người đi Hồ Tràm nên thuê xe nào?',
        a: 'Đến 12 người, bạn có thể chọn Solati D’Car. Đông hơn thì chọn Ford Transit 16 chỗ, HTH báo giá theo ngày đi và nơi nghỉ của đoàn. Nếu mang nhiều vali, hãy gửi số lượng trước.',
      },
      {
        q: 'Có đón tại sân bay Tân Sơn Nhất đi thẳng Hồ Tràm không?',
        a: 'Có. Bạn gửi số hiệu chuyến bay để tài xế đón tại ga đến và đưa bạn đi thẳng Hồ Tràm.',
      },
    ],
    related: ['sai-gon-di-vung-tau', 'sai-gon-di-phan-thiet'],
    en: {
      slug: 'saigon-to-ho-tram',
      nav: 'Saigon to Ho Tram',
      h1: 'Car and chauffeur, Saigon to Ho Tram',
      title: 'Saigon to Ho Tram by car: 130 km, 2h30',
      description:
        'Chauffeured car from Ho Chi Minh City to Ho Tram: 130 km, about 2 hours 30 minutes. All-in prices for the Ho Tram resorts and The Bluffs golf course.',
      lead: 'Ho Tram is 130 km from Saigon, about 2 hours 30 minutes by car. The usual run for resort guests and for tee times at The Bluffs.',
      body: [
        'The same road as Vung Tau as far as Ba Ria, then off onto the coast road through Long Hai to Ho Tram. The last stretch runs beside the sea, wide and largely empty.',
        'Golfers book very early pickups to make their tee time, which means leaving the city around four in the morning. Our chauffeurs take that booking often enough that it needs no explaining.',
        'Golf bags are the main reason people pick the Transit D’Car for this route. The rear hold is deep enough to take four sets standing, without folding a seat.',
      ],
      notes: [
        { title: 'Give us the tee time', body: 'Tell us when you tee off rather than when you want collecting. We work backwards and allow for the city limits.' },
        { title: 'Room for the clubs', body: 'Four sets fit in the Transit D’Car. More than that, say so in advance and we will change the car or add one.' },
        { title: 'The resorts are spread out', body: 'The properties along Ho Tram sit kilometres apart. Give the exact resort so the chauffeur takes you to the door.' },
      ],
      faq: [
        { q: 'How long does Saigon to Ho Tram take?', a: '130 km, about 2 hours 30 minutes outside peak. Leaving between four and five in the morning, the road is almost empty.' },
        {
          q: 'How many golf bags fit?',
          a: 'Four sets stand in the rear hold of the Transit D’Car without folding a seat. For more we arrange a larger vehicle or a second car.',
        },
        {
          q: 'Can you collect from Tan Son Nhat and drive straight to Ho Tram?',
          a: 'Yes. Send the flight number and the chauffeur meets you at arrivals and goes direct, with no stop in the city.',
        },
      ],
    },
  },

  {
    slug: 'sai-gon-di-da-lat',
    updated: '2026-12-25',
    nav: 'Sài Gòn – Đà Lạt',
    h1: 'Thuê xe Sài Gòn đi Đà Lạt',
    title: 'Thuê xe Sài Gòn đi Đà Lạt từ 5,5 triệu',
    description:
      'Bảng giá xe riêng có tài xế từ TP.HCM đi Đà Lạt: 1 chiều, 2 hoặc 3 ngày. Đã gồm nhiên liệu, phí cầu đường. Đi khoảng 7 giờ, có 2 lần nghỉ. Gọi 0903 760 187.',
    lead: 'Chuyến đi mất khoảng 7 giờ, qua đèo Bảo Lộc. Nếu đi cùng ông bà hoặc trẻ nhỏ, bạn nên tính thêm thời gian nghỉ dọc đường.',
    km: 305,
    minutes: 420,
    image: '/img/photos/v1/pages/da-lat.webp',
    imageAlt: 'Ford Transit D’Car của HTH dừng ở điểm ngắm cảnh trên đèo',
    body: [
      'Từ TP.HCM, xe qua Dầu Giây rồi lên đèo Bảo Lộc. Đây là đoạn nhiều khúc cua, xe thường đi chậm hơn các chặng còn lại.',
      'Hành trình thường mất khoảng 7 giờ, đã tính hai lần nghỉ. Nếu đi cùng trẻ nhỏ, bạn có thể thống nhất thêm điểm dừng với tài xế.',
      'Nhiều gia đình chọn D’Car cho hành trình dài vì ghế có thể ngả sâu và trần xe cao. Nếu muốn đi sedan, bạn nên kiểm tra trước chỗ để hành lý cho cả lượt về.',
    ],
    notes: [
      {
        title: 'Đèo Bảo Lộc',
        body: 'Nếu dễ say xe, bạn có thể đề nghị ngồi gần phía trước và báo tài xế khi cần đi chậm hơn.',
      },
      {
        title: 'Hai điểm dừng',
        body: 'Xe thường dừng ở Dầu Giây và trước khi lên đèo Bảo Lộc. Hãy báo trước nếu bạn muốn ghé thêm điểm khác.',
      },
      {
        title: 'Lịch nhiều ngày',
        body: 'Với chuyến đi từ hai ngày, HTH ghi riêng chi phí ăn nghỉ của tài xế trong báo giá.',
      },
    ],
    rateFilter: (row) => row.route.includes('Đà Lạt'),
    vehicles: ['hyundai-solati-dcar-limousine', 'ford-transit-dcar-limousine', 'kia-carnival', 'hyundai-universe-45-cho'],
    faq: [
      {
        q: 'Sài Gòn đi Đà Lạt bao nhiêu km, mất mấy tiếng?',
        a: 'Từ TP.HCM đến Đà Lạt khoảng 305 km. Bạn nên dành khoảng 7 giờ cho hành trình, gồm cả hai lần dừng nghỉ.',
      },
      {
        q: 'Chặng này nên chọn xe nào?',
        a: 'Solati D’Car và Transit D’Car đều có trần cao và ghế ngả sâu. Để chọn giữa hai dòng xe, bạn nên cân nhắc thêm số vali cả đoàn mang theo.',
      },
      {
        q: 'Có thể đi đêm không?',
        a: 'Có. Nếu muốn đến Đà Lạt vào sáng sớm, bạn có thể đặt xe khởi hành khoảng 22 giờ hôm trước.',
      },
      {
        q: 'Nếu muốn xe ở lại Đà Lạt vài ngày thì tính thế nào?',
        a: 'Bạn có thể chọn gói 2 ngày 1 đêm hoặc 3 ngày 2 đêm. Trong thời gian đó, tài xế ở lại để đưa đoàn đi các điểm trong thành phố.',
      },
    ],
    related: ['sai-gon-di-phan-thiet', 'sai-gon-di-vung-tau'],
    en: {
      slug: 'saigon-to-da-lat',
      nav: 'Saigon to Da Lat',
      h1: 'Car and chauffeur, Saigon to Da Lat',
      title: 'Saigon to Da Lat by car: 305 km, 7 hours',
      description:
        'Chauffeured car from Ho Chi Minh City to Da Lat: 305 km, around 7 hours driving. All-in prices one way, two days and three days, for 4 to 45 seats.',
      lead: 'Da Lat is 305 km from Saigon, about 7 hours by car with two stops and the Bao Loc pass on the way. On a drive this long, the seat matters.',
      body: [
        'The road runs through Dau Giay and Bao Loc, then climbs. The Bao Loc pass is the slowest part and the part that makes people car sick if they are in a hard seat or the back row.',
        'Seven hours is the realistic figure and it already includes two stops. Driving it straight through is quicker, but nobody has asked for that twice.',
        'Because it is long, most people take a D’Car. Deep-reclining seats and a high roof make an obvious difference after the fourth hour. A four-seat sedan will do it, though few choose that for a two-day return.',
      ],
      notes: [
        { title: 'The Bao Loc pass', body: 'Our chauffeurs know this climb. Anyone who gets car sick should sit in the front row, and tell the driver so they take the bends slower.' },
        { title: 'Two stops', body: 'Usually at Dau Giay and again before the climb. If you want to add somewhere, say so and we build it into the plan.' },
        { title: 'Multi-day trips', body: 'On two days or more, the chauffeur costs are written into the quote we send you.' },
      ],
      faq: [
        { q: 'How far is Saigon to Da Lat and how long does it take?', a: '305 km. About 7 hours including two rest stops. The Bao Loc pass is the slow section.' },
        {
          q: 'Which car suits this route?',
          a: 'The Solati or the Transit D’Car are what people going to Da Lat usually pick: deep-reclining seats, a high roof, and enough headroom to stand up in the cabin. After the fourth hour the difference is obvious.',
        },
        { q: 'Can we travel overnight?', a: 'Yes. Plenty of groups leave around ten at night to arrive in the morning. Our chauffeurs run that overnight leg regularly.' },
        {
          q: 'What if we want the car with us in Da Lat for a few days?',
          a: 'Take the two-day or three-day package. The car and chauffeur stay with the group and drive you around the town. Prices are in the table below.',
        },
      ],
    },
  },

  {
    slug: 'sai-gon-di-phan-thiet',
    updated: '2026-12-25',
    nav: 'Sài Gòn – Phan Thiết',
    h1: 'Thuê xe Sài Gòn đi Phan Thiết, Mũi Né',
    title: 'Thuê xe đi Phan Thiết, Mũi Né từ 4,5 triệu',
    description:
      'Xe riêng có tài xế từ TP.HCM đi Phan Thiết, Mũi Né: trong ngày từ 4,5 triệu, 2 ngày 1 đêm từ 6,8 triệu. Đường 205 km, khoảng 4 giờ. Gọi 0903 760 187.',
    lead: 'Đi theo cao tốc Dầu Giây – Phan Thiết, bạn sẽ đến nơi sau khoảng 4 giờ. Tuyến này ít đoạn đèo.',
    km: 205,
    minutes: 240,
    image: '/img/photos/v1/pages/phan-thiet.webp',
    imageAlt: 'Hyundai Solati của HTH chạy qua đồi cát đỏ Mũi Né',
    body: [
      'Đi cao tốc Dầu Giây – Phan Thiết mất khoảng 4 giờ mỗi chiều. Nếu muốn về trong ngày, bạn nên đi sớm để có thêm thời gian ở biển.',
      'Nếu đặt phòng tại Mũi Né, bạn cần đi thêm khoảng 20 phút dọc đường ven biển từ trung tâm Phan Thiết.',
      'Sau chuyến tham quan đồi cát, HTH sẽ lo việc vệ sinh xe.',
    ],
    notes: [
      {
        title: 'Phan Thiết hay Mũi Né',
        body: 'Bạn hãy gửi tên khách sạn khi đặt xe. Từ trung tâm Phan Thiết đến Mũi Né còn khoảng 20 phút đi ô tô.',
      },
      {
        title: 'Đi về trong ngày',
        body: 'Đi về trong ngày mất khoảng 8 giờ ngồi xe. Nếu đi cùng trẻ nhỏ, gia đình có thể nghỉ lại một đêm để lịch trình thong thả hơn.',
      },
      {
        title: 'Đón thẳng từ sân bay',
        body: 'Bạn có thể đi thẳng từ sân bay Tân Sơn Nhất đến Phan Thiết. Hãy gửi số hiệu chuyến bay để HTH sắp xếp giờ đón.',
      },
    ],
    rateFilter: (row) => row.route.includes('Phan Thiết'),
    vehicles: ['hyundai-solati-dcar-limousine', 'kia-carnival', 'ford-transit-dcar-limousine', 'ford-transit-16-cho'],
    faq: [
      {
        q: 'Sài Gòn đi Phan Thiết mất bao lâu?',
        a: 'Quãng đường đến Phan Thiết khoảng 205 km, đi cao tốc mất khoảng 4 giờ. Đến Mũi Né mất thêm khoảng 20 phút.',
      },
      {
        q: 'Có đi về trong ngày được không?',
        a: 'Được. Bạn nên tính khoảng 4 giờ mỗi chiều trước khi sắp xếp thời gian ăn trưa và tham quan.',
      },
      {
        q: 'Đoàn 16 người nên chọn xe nào?',
        a: 'Nếu muốn cả đoàn đi chung với chi phí thấp hơn, bạn có thể cân nhắc Ford Transit 16 chỗ. Nếu cần thêm chỗ để đồ và ghế ngả, hãy hỏi giá hai xe D’Car để so sánh.',
      },
    ],
    related: ['sai-gon-di-da-lat', 'sai-gon-di-ho-tram'],
    en: {
      slug: 'saigon-to-phan-thiet',
      nav: 'Saigon to Phan Thiet',
      h1: 'Car and chauffeur, Saigon to Phan Thiet and Mui Ne',
      title: 'Saigon to Phan Thiet, Mui Ne: 205 km, 4 hours',
      description:
        'Chauffeured car from Ho Chi Minh City to Phan Thiet and Mui Ne: 205 km, about 4 hours. All-in prices for a day trip or two days and a night.',
      lead: 'Phan Thiet is 205 km from Saigon, about 4 hours by car on the Dau Giay to Phan Thiet expressway. Mui Ne is another 20 minutes along the coast.',
      body: [
        'The expressway has cut this run to around four hours, which makes Phan Thiet a sensible day trip. A few years ago it was not.',
        'Mui Ne is another twenty minutes beyond the centre of Phan Thiet, along the coast. If your hotel is in Mui Ne, add that to the arrival time.',
        'Sand and sun are the two things guests forget: the car will be dustier after a day at the dunes than when it set off. That is our problem to deal with, not yours.',
      ],
      notes: [
        { title: 'Phan Thiet or Mui Ne', body: 'The two are about twenty minutes apart. Give the hotel address so the arrival time is right.' },
        { title: 'There and back in a day', body: 'Four hours each way makes a day trip possible, if long. Groups with small children usually stay the night.' },
        { title: 'Straight from the airport', body: 'Plenty of guests land at Tan Son Nhat and drive straight out. The flight number is all we need.' },
      ],
      faq: [
        { q: 'How long is Saigon to Phan Thiet?', a: '205 km, about 4 hours on the Dau Giay to Phan Thiet expressway. Carrying on to Mui Ne adds roughly 20 minutes.' },
        { q: 'Can it be done in one day?', a: 'Yes. Four hours each way makes for a long day, but many groups still choose it.' },
        {
          q: 'What car for a group of 16?',
          a: 'A 16-seat Transit if you want it simple and economical, or two D’Cars for the wider cabin and reclining seats. The coordinator quotes both so you can compare.',
        },
      ],
    },
  },

  {
    slug: 'sai-gon-di-can-tho',
    updated: '2026-12-25',
    nav: 'Sài Gòn – Cần Thơ',
    h1: 'Thuê xe Sài Gòn đi Cần Thơ, miền Tây',
    title: 'Thuê xe Sài Gòn đi Cần Thơ từ 4,2 triệu',
    description:
      'Thuê xe riêng có tài xế từ TP.HCM đi Cần Thơ, miền Tây: trong ngày từ 4,2 triệu, 2 ngày 1 đêm từ 6,5 triệu. 170 km, khoảng 3 giờ 15. Gọi 0903 760 187.',
    lead: 'Qua cao tốc Trung Lương và cầu Mỹ Thuận, xe đến Cần Thơ sau khoảng 3 giờ 15 phút. Từ đây, bạn có thể đi tiếp đến các tỉnh miền Tây.',
    km: 170,
    minutes: 195,
    image: '/img/photos/v1/pages/can-tho.webp',
    imageAlt: 'Kia Carnival của HTH trên con đường ven kênh ở miền Tây',
    body: [
      'Một lộ trình từ TP.HCM đi Cần Thơ là theo cao tốc đến Trung Lương, sau đó đi Quốc lộ 1 qua Cái Bè, Vĩnh Long và cầu Cần Thơ.',
      'Nếu sau Cần Thơ bạn còn đi Sóc Trăng, Cà Mau hoặc muốn ghé Bến Tre, Trà Vinh, hãy gửi cả lịch trình để HTH báo giá cho toàn chuyến.',
      'Chợ nổi Cái Răng họp từ sáng sớm. Bạn có thể đến Cần Thơ từ chiều hôm trước, nghỉ một đêm rồi ra bến vào sáng hôm sau.',
    ],
    notes: [
      {
        title: 'Chợ nổi họp sớm',
        body: 'Muốn kịp buổi chợ sớm mà không phải đi xe từ khuya, bạn nên nghỉ đêm ở Cần Thơ.',
      },
      {
        title: 'Đi tiếp xuống miền Tây',
        body: 'Bạn dự định ghé thêm tỉnh nào sau Cần Thơ? Hãy gửi danh sách điểm đến để HTH báo giá trọn chuyến.',
      },
      {
        title: 'Đi phà',
        body: 'Nếu phải qua phà, HTH sẽ ghi rõ chặng qua phà trong báo giá.',
      },
    ],
    rateFilter: (row) => row.route.includes('Cần Thơ') || row.route.includes('Mỹ Tho'),
    vehicles: ['kia-carnival', 'hyundai-solati-dcar-limousine', 'ford-transit-16-cho', 'hyundai-universe-45-cho'],
    faq: [
      {
        q: 'Sài Gòn đi Cần Thơ bao nhiêu km?',
        a: 'Từ TP.HCM đến Cần Thơ khoảng 170 km, thường đi mất 3 giờ 15 phút.',
      },
      {
        q: 'HTH tính giá thế nào nếu đoàn ghé nhiều tỉnh miền Tây?',
        a: 'HTH báo một mức giá cho toàn bộ hành trình. Bạn chỉ cần gửi các điểm muốn ghé và số ngày dự kiến.',
      },
      {
        q: 'Giá đã gồm phí phà chưa?',
        a: 'HTH sẽ ghi rõ các chặng qua phà trong báo giá gửi bạn trước ngày đi.',
      },
    ],
    related: ['sai-gon-di-vung-tau', 'sai-gon-di-phan-thiet'],
    en: {
      slug: 'saigon-to-can-tho',
      nav: 'Saigon to Can Tho',
      h1: 'Car and chauffeur, Saigon to Can Tho and the Mekong',
      title: 'Saigon to Can Tho by car: 170 km, 3h15',
      description:
        'Chauffeured car from Ho Chi Minh City to Can Tho and the Mekong Delta: 170 km, about 3 hours 15 minutes. All-in prices for a day or a longer itinerary.',
      lead: 'Can Tho is 170 km from Saigon, about 3 hours 15 minutes by car over the Trung Luong expressway and the Can Tho bridge. Most Mekong itineraries start here.',
      body: [
        'Expressway as far as Trung Luong, then Highway 1 through Cai Be and Vinh Long and across the Can Tho bridge. Good road, easy going.',
        'Most people going to Can Tho are not stopping at Can Tho. It is the first leg of something longer, down to Soc Trang or Ca Mau, or round through Ben Tre and Tra Vinh. Send the whole itinerary and we price the trip rather than each leg.',
        'Cai Rang floating market starts early, so guests who want to see it either leave Saigon late the night before or stay a night in Can Tho.',
      ],
      notes: [
        { title: 'The market starts early', body: 'To make Cai Rang floating market, staying a night in Can Tho works better than driving down in the morning.' },
        { title: 'Going further into the delta', body: 'Can Tho is usually just the first leg. Send the full itinerary for one price covering the whole trip.' },
        { title: 'Ferries', body: 'A few places in the delta still involve a ferry. Where your itinerary includes one, we say so in the quote.' },
      ],
      faq: [
        { q: 'How far is Saigon to Can Tho?', a: '170 km, about 3 hours 15 minutes via the Trung Luong expressway and the Can Tho bridge.' },
        {
          q: 'How do you price a multi-province Mekong trip?',
          a: 'Send the whole itinerary and we quote one price for the trip instead of adding up the legs. It usually works out cheaper.',
        },
        { q: 'Are ferry fares included?', a: 'If your itinerary involves a ferry, we set it out in the quote we send you before the trip.' },
      ],
    },
  },
];

export const routeBySlug = Object.fromEntries(routes.map((r) => [r.slug, r]));
