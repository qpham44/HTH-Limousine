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
  /** Longer copy below the vehicles. Paragraphs may hold [text](/path) links. */
  guide?: { heading: string; paragraphs: string[] }[];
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
  /** Longer Vietnamese copy below the vehicles. Paragraphs may hold [text](/path) links. */
  guide?: { heading: string; paragraphs: string[] }[];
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
    updated: '2026-12-26',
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
    guide: [
      {
        heading: 'Thuê xe limousine đi Vũng Tàu loại nào?',
        paragraphs: [
          'Có giá thấp nhất trong bảng ở cả ba lịch là [Ford Transit D’Car](/doi-xe/ford-transit-dcar-limousine), chở 9 đến 11 khách với mức 2.600.000đ một chiều và 3.000.000đ đi về trong ngày. Nếu đoàn có 10 người đi trong ngày, chia ra mỗi người tốn khoảng 300.000đ.',
          'Rộng rãi hơn và chở tối đa 12 khách là [Hyundai Solati D’Car](/doi-xe/hyundai-solati-dcar-limousine), giá 3.000.000đ một chiều và 3.500.000đ trong ngày. Nhờ trần cao cùng khoang sau xếp vừa 5 vali lớn, xe này rất hợp nếu nhóm bạn ở qua đêm và mang nhiều hành lý.',
          'Đi gia đình từ 6 người trở xuống thì bạn chọn [Kia Carnival](/doi-xe/kia-carnival), giá 3.000.000đ một chiều và 3.200.000đ trong ngày. Đoàn đông hơn có xe 29 chỗ giá 4.200.000đ và xe 45 chỗ giá 5.500.000đ nếu đi về trong ngày.',
        ],
      },
      {
        heading: 'Thuê một chiều, trong ngày hay 2 ngày 1 đêm?',
        paragraphs: [
          'Đi và về luôn thì nên lấy gói trong ngày, vì giá chỉ chênh so với một chiều 400.000đ với Transit D’Car và 200.000đ với Kia Carnival. Thuê một chiều chỉ hợp khi bạn ở lại dài ngày hoặc đã có xe khác đón lượt về.',
          'Trường hợp ngủ lại một đêm, gói 2 ngày 1 đêm của Transit D’Car và Kia Carnival đồng giá 5.500.000đ, gồm cả xe và tài xế ở lại Vũng Tàu để sáng hôm sau đưa bạn đi tiếp. Bạn có thể đọc thêm bài [thuê xe Vũng Tàu một chiều hay khứ hồi](/cam-nang/thue-xe-di-vung-tau-1-chieu-hay-khu-hoi) để so sánh kỹ hơn từng loại xe.',
        ],
      },
      {
        heading: 'Từ TP.HCM đi Vũng Tàu đường nào?',
        paragraphs: [
          'Đường đi quen thuộc là cao tốc TP.HCM - Long Thành - Dầu Giây rồi rẽ vào Quốc lộ 51. Gần đây có thêm cao tốc Biên Hòa - Vũng Tàu, nhưng trong giai đoạn khai thác tạm thì chỉ xe dưới 9 chỗ mới được chạy.',
          'Theo thông tin công bố ngày 23/12/2026, tuyến này dự kiến mở cho các loại ô tô đủ điều kiện trước Tết Dương lịch 2027 với tốc độ tối đa 100 km/h. Khi tuyến đã mở, tài xế sẽ chọn đường theo tình hình đường sá trong ngày. Giá thuê đã tính luôn phí cầu đường, nên bạn không phải trả thêm tiền nếu đổi đường.',
        ],
      },
      {
        heading: 'Thuê nguyên xe khác mua vé limousine thế nào?',
        paragraphs: [
          'Khác với xe chạy tuyến, HTH không bán vé từng ghế và cũng không ghép khách lạ. Bạn tự chọn giờ đi, điểm đón lẫn chỗ dừng, còn xe chở thẳng tới tận khách sạn. Nếu chỉ đi một hoặc hai người, mua vé ghế lẻ sẽ rẻ hơn. Từ sáu người trở lên, bạn cứ lấy giá thuê nguyên xe chia đều đầu người rồi so lại với tiền vé.',
        ],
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
      {
        q: 'Thuê xe đi Vũng Tàu 1 chiều giá bao nhiêu?',
        a: 'Giá một chiều từ TP.HCM đi Vũng Tàu tính cho cả xe là: Ford Transit D’Car 2.600.000đ, Kia Carnival 3.000.000đ, Hyundai Solati D’Car 3.000.000đ, BMW 5 Series 3.500.000đ, xe 29 chỗ 4.000.000đ và xe 45 chỗ 5.000.000đ.',
      },
      {
        q: 'Thuê xe 16 chỗ đi Vũng Tàu giá bao nhiêu?',
        a: 'HTH có dòng Ford Transit 16 chỗ, nhưng mức giá chưa có trong bảng nên sẽ báo theo ngày đi. Bạn chỉ cần gửi ngày đi, số khách và giờ về là nhận được giá trọn chuyến.',
      },
      {
        q: 'Có đón ở sân bay Tân Sơn Nhất đi thẳng Vũng Tàu không?',
        a: 'Có. Bạn gửi số hiệu chuyến bay để tài xế đón ngay tại ga đến rồi chạy thẳng Vũng Tàu. HTH sẽ xác nhận giá dựa trên giờ hạ cánh và loại xe bạn chọn.',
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
      guide: [
        {
          heading: 'Which car should you take to Vung Tau?',
          paragraphs: [
            'The [Ford Transit D’Car](/en/fleet/ford-transit-dcar-limousine), a limousine van for 9 to 11, has the lowest price in our table: 2,600,000 dong one way and 3,000,000 for a day trip. Shared by ten people, a day trip works out at about 300,000 each.',
            'The [Hyundai Solati D’Car](/en/fleet/hyundai-solati-dcar-limousine) seats up to 12 and costs 3,000,000 one way or 3,500,000 for the day. Six or fewer can take the [Kia Carnival](/en/fleet/kia-carnival), 3,000,000 one way and 3,200,000 for the day.',
          ],
        },
        {
          heading: 'One way, a day trip or overnight?',
          paragraphs: [
            'A day trip costs only 400,000 dong more than one way in the Transit D’Car, and 200,000 more in the Carnival. One way makes sense if you are staying several days or already have a ride back.',
            'For one night, the two-day package is 5,500,000 in either vehicle. The car and chauffeur stay in Vung Tau and drive you again the next morning.',
          ],
        },
        {
          heading: 'Which road do we take?',
          paragraphs: [
            'The usual way is the Ho Chi Minh City to Long Thanh expressway, then National Road 51. The new Bien Hoa to Vung Tau expressway is running on a trial basis, for cars with fewer than nine seats only.',
            'According to an update on 23 December 2026, it should open to all cars that qualify for expressways before New Year 2027. Once it does, your chauffeur picks the road on the day. Tolls are in the price either way.',
          ],
        },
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
        {
          q: 'How much is a one-way private car from Ho Chi Minh City to Vung Tau?',
          a: 'For the whole vehicle: Ford Transit D’Car 2,600,000 dong, Kia Carnival 3,000,000, Hyundai Solati D’Car 3,000,000, BMW 5 Series 3,500,000, 29-seat bus 4,000,000 and 45-seat coach 5,000,000.',
        },
        {
          q: 'Can you collect us at Tan Son Nhat airport and drive straight to Vung Tau?',
          a: 'Yes. Send the flight number and the chauffeur meets you at arrivals. We confirm the price from your landing time and the vehicle.',
        },
      ],
    },
  },

  {
    slug: 'sai-gon-di-ho-tram',
    updated: '2026-12-26',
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
    guide: [
      {
        heading: 'Thuê xe đi Hồ Tràm nên chọn xe nào?',
        paragraphs: [
          'Trong bảng giá, [Ford Transit D’Car](/doi-xe/ford-transit-dcar-limousine) có mức thấp nhất: 3.000.000đ cho chuyến đi về trong ngày và 5.700.000đ nếu đi 2 ngày 1 đêm. Xe chở được 9 đến 11 khách, nên nhóm 10 người đi trong ngày tính ra khoảng 300.000đ mỗi người.',
          'Đi ít người hơn, nhóm 3 khách có thể chọn [BMW 5 Series](/doi-xe/bmw-520i) giá 3.800.000đ trong ngày, cốp vừa 2 vali lớn. Gia đình 6 người trở xuống thì hợp với [Kia Carnival](/doi-xe/kia-carnival), giá 4.000.000đ trong ngày và 6.000.000đ cho 2 ngày 1 đêm.',
          'Với đoàn công ty đi nghỉ hoặc họp ở resort, bạn có thể thuê xe 29 chỗ giá 4.500.000đ trong ngày hoặc xe 45 chỗ giá 6.000.000đ.',
        ],
      },
      {
        heading: 'Đi trong ngày hay ở lại một đêm?',
        paragraphs: [
          'Chuyến trong ngày để lại cho bạn khoảng nửa ngày ở biển, vì mỗi lượt chạy xe mất khoảng 2 giờ 30 phút. Ví dụ rời TP.HCM lúc 7 giờ thì khoảng 9 giờ 30 mới tới nơi, còn 16 giờ quay về thì khoảng 18 giờ 30 vào tới thành phố.',
          'Nếu ở lại một đêm, bạn có thể thuê gói 2 ngày 1 đêm để xe ở lại cùng đoàn. Riêng khách chỉ nghỉ trong resort và không cần đi đâu thì nên hỏi giá hai lượt đưa và đón riêng, HTH sẽ xác nhận khi báo giá. Bạn có thể xem thêm bài [du lịch Hồ Tràm](/cam-nang/du-lich-ho-tram) để có thêm gợi ý lịch đi.',
        ],
      },
      {
        heading: 'Thuê xe đi sân golf The Bluffs',
        paragraphs: [
          'Tuyến đi The Bluffs trong ngày áp dụng mức giá riêng: Transit D’Car 3.200.000đ, Solati D’Car 3.500.000đ, còn BMW 5 Series và Kia Carnival cùng giá 3.800.000đ. Cốp xe Transit D’Car xếp được 4 bộ gậy mà vẫn giữ nguyên hàng ghế.',
          'Bạn chỉ cần gửi giờ phát bóng, HTH sẽ tính ngược ra giờ đón. Bài [tính giờ đón theo giờ tee-off](/cam-nang/the-bluffs-ho-tram-tinh-gio-don-theo-gio-tee-off) có sẵn vài mốc giờ để bạn đối chiếu trước.',
        ],
      },
      {
        heading: 'Đường đi Hồ Tràm có gì mới?',
        paragraphs: [
          'Cao tốc Biên Hòa - Vũng Tàu đang khai thác tạm, nhưng giai đoạn này chỉ xe dưới 9 chỗ mới được chạy. Theo thông tin công bố ngày 23/12/2026, tuyến dự kiến mở cho các loại ô tô đủ điều kiện trước Tết Dương lịch 2027.',
          'Từ TP.HCM đi Hồ Tràm, rời cao tốc xong xe vẫn phải chạy tiếp đường tỉnh. Tài xế sẽ chọn đường tùy tình hình trong ngày, và phí cầu đường đã gồm trong giá thuê.',
        ],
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
      {
        q: 'Thuê xe 16 chỗ đi Hồ Tràm giá bao nhiêu?',
        a: 'HTH có Ford Transit 16 chỗ và sẽ báo giá theo ngày đi, vì mức giá xe này chưa nằm trong bảng. Để bạn dễ so sánh, limousine D’Car 9 đến 11 chỗ đi trong ngày là 3.000.000đ và xe 29 chỗ là 4.500.000đ.',
      },
      {
        q: 'Thuê xe đi Hồ Tràm một chiều được không?',
        a: 'Được. Bạn gửi ngày đi và tên khu nghỉ dưỡng, HTH sẽ báo giá một chiều riêng vì bảng giá trên trang chỉ có chuyến trong ngày và 2 ngày 1 đêm.',
      },
      {
        q: 'Từ Vũng Tàu sang Hồ Tràm có đi chung một chuyến được không?',
        a: 'Được. Bạn báo trước các điểm muốn ghé để HTH tính lại quãng đường rồi báo giá cho cả lịch đi.',
      },
      {
        q: 'HTH có đưa khách đến Hồ Cốc, Bình Châu hay Long Hải không?',
        a: 'Có. Các nơi này nằm cùng dải biển với Hồ Tràm. Bạn gửi tên khách sạn hoặc khu nghỉ dưỡng, HTH sẽ tính lại quãng đường và xác nhận giá khi báo giá, vì bảng trên trang chỉ ghi giá đi Hồ Tràm.',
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
      guide: [
        {
          heading: 'Which car should you take to Ho Tram?',
          paragraphs: [
            'The [Ford Transit D’Car](/en/fleet/ford-transit-dcar-limousine) is the lowest price in our table: 3,000,000 dong for a day trip, 5,700,000 for two days and a night. It seats 9 to 11.',
            'A party of three can take the [BMW 5 Series](/en/fleet/bmw-520i) for 3,800,000 a day, with room for two large cases. Six or fewer fit in the [Kia Carnival](/en/fleet/kia-carnival), 4,000,000 for the day and 6,000,000 overnight.',
          ],
        },
        {
          heading: 'A day trip or a night at the resort?',
          paragraphs: [
            'Each leg takes about two and a half hours, so a day trip leaves roughly half a day by the sea. Leave the city at seven, arrive around half past nine, start back at four and you are home around half past six.',
            'If you stay a night, the two-day package keeps the car with you. If you will not leave the resort, ask us to price a drop-off and a pickup instead.',
          ],
        },
        {
          heading: 'Playing The Bluffs',
          paragraphs: [
            'A day at The Bluffs has its own price: 3,200,000 dong in the Transit D’Car, 3,500,000 in the Solati D’Car, 3,800,000 in the BMW 5 Series or Kia Carnival. The Transit D’Car takes four golf bags without folding a seat. Send us your tee time and we work back to a pickup time.',
          ],
        },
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
        {
          q: 'Can I book one way to Ho Tram?',
          a: 'Yes. Send the date and the name of your resort. The table on this page covers day trips and overnight stays, so we quote one-way trips separately.',
        },
      ],
    },
  },

  {
    slug: 'sai-gon-di-da-lat',
    updated: '2026-12-26',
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
    guide: [
      {
        heading: 'Đi Đà Lạt nên thuê xe mấy chỗ?',
        paragraphs: [
          'Nhóm từ 6 người trở xuống chọn [Kia Carnival](/doi-xe/kia-carnival) là vừa, giá 5.500.000đ một chiều và 12.000.000đ cho 3 ngày 2 đêm. Xe chở được 4 vali lớn, nên nếu cả 6 người đều mang vali to thì bạn báo trước số lượng.',
          'Từ 7 đến 11 người, [Ford Transit D’Car](/doi-xe/ford-transit-dcar-limousine) có giá 6.000.000đ một chiều và 11.000.000đ cho 3 ngày 2 đêm. Đoàn 12 người hay nhà có ông bà đi cùng thì nên xem [Hyundai Solati D’Car](/doi-xe/hyundai-solati-dcar-limousine), vì trần cao giúp người lớn đứng được trong khoang, giá 3 ngày 2 đêm là 12.000.000đ.',
          'Đoàn đông hơn có thể chuyển sang xe 29 chỗ giá 15.000.000đ cho 3 ngày 2 đêm, hoặc xe 45 chỗ giá 17.000.000đ. Hai loại xe này đều có hầm riêng để hành lý.',
        ],
      },
      {
        heading: 'Thuê một chiều hay trọn gói 3 ngày 2 đêm?',
        paragraphs: [
          'Để biết cách nào lợi hơn, bạn cứ lấy giá một chiều nhân đôi rồi so với giá trọn gói. Với Transit D’Car, hai lượt một chiều là 12.000.000đ, trong khi gói 3 ngày 2 đêm chỉ 11.000.000đ mà xe còn ở lại đưa đoàn đi chơi. Solati D’Car cũng vậy, chọn trọn gói thấp hơn 1.600.000đ.',
          'Kia Carnival thì ngược lại, bởi hai lượt một chiều là 11.000.000đ, thấp hơn gói 3 ngày 2 đêm 1.000.000đ. Nếu lên Đà Lạt chỉ ở một chỗ và không cần xe đi lại, bạn có thể hỏi giá tách riêng hai lượt; riêng giá lượt từ Đà Lạt về, HTH sẽ xác nhận khi báo giá.',
          'Chuyến 2 ngày 1 đêm bằng Transit D’Car có giá 9.200.000đ. Do riêng chặng đi và về đã mất khoảng 14 giờ, lịch này chỉ hợp khi bạn có việc cụ thể ở Đà Lạt.',
        ],
      },
      {
        heading: 'Nên khởi hành lúc mấy giờ?',
        paragraphs: [
          'Bạn đi lúc 6 giờ sáng thì khoảng 13 giờ tới nơi, vừa kịp giờ nhận phòng của nhiều khách sạn. Nếu chạy lúc 22 giờ, xe lên đến Đà Lạt khoảng 5 giờ sáng hôm sau, nên bạn nhớ hỏi trước khách sạn có cho nhận phòng sớm không.',
          'Ngày về, rời Đà Lạt lúc 8 giờ thì khoảng 15 giờ sẽ tới TP.HCM. Nếu sau đó vẫn phải ra sân bay Tân Sơn Nhất, bạn nên chừa thêm vài giờ vì đường vào thành phố buổi chiều thường đông.',
        ],
      },
      {
        heading: 'Đã có cao tốc lên Đà Lạt chưa?',
        paragraphs: [
          'Hiện vẫn chưa có cao tốc đi suốt tuyến lên Đà Lạt. Cao tốc Tân Phú - Bảo Lộc đang được xây. Trong lúc chờ, xe vẫn chạy theo Quốc lộ 20 và qua đèo Bảo Lộc, nên thời gian khoảng 7 giờ ghi trên trang này đã tính cả đoạn đèo lẫn hai lần dừng nghỉ.',
        ],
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
      {
        q: 'Thuê xe limousine đi Đà Lạt 3 ngày 2 đêm giá bao nhiêu?',
        a: 'Giá cả xe là 11.000.000đ với Ford Transit D’Car và 12.000.000đ với Hyundai Solati D’Car. Nếu đi nhóm 10 người bằng Transit D’Car thì mỗi người khoảng 1.100.000đ, chưa tính ăn nghỉ của tài xế.',
      },
      {
        q: 'Thuê xe 16 chỗ đi Đà Lạt giá bao nhiêu?',
        a: 'HTH có Ford Transit 16 chỗ nhưng chưa đưa vào bảng giá nên sẽ báo theo ngày đi. Bạn gửi ngày khởi hành, số khách và số vali để HTH tính giá trọn chuyến.',
      },
      {
        q: 'Giá đi Đà Lạt đã gồm ăn nghỉ của tài xế chưa?',
        a: 'Chưa gồm với chuyến từ 2 ngày trở lên. Giá trong bảng đã tính xe, tài xế, nhiên liệu, phí cầu đường và bảo hiểm hành khách, còn ăn nghỉ của tài xế được ghi thành một dòng riêng trong báo giá để bạn biết trước tổng số tiền.',
      },
      {
        q: 'Người dễ say xe nên ngồi đâu khi đi Đà Lạt?',
        a: 'Nên ngồi gần phía trước và báo tài xế từ lúc đón để xe chạy chậm hơn ở đèo Bảo Lộc. Xe thường nghỉ một lần ở Dầu Giây và một lần trước khi lên đèo, bạn cần thêm điểm dừng thì nói với tài xế.',
      },
      {
        q: 'Có đón tại sân bay Tân Sơn Nhất rồi đi thẳng Đà Lạt không?',
        a: 'Có. Bạn gửi số hiệu chuyến bay, ngày đến và số vali để HTH sắp xếp tài xế đón tại ga đến rồi đi thẳng Đà Lạt. Đường đi mất khoảng 7 giờ, nên nếu máy bay đáp buổi chiều thì xe sẽ tới nơi vào ban đêm.',
      },
    ],
    related: ['sai-gon-di-nha-trang', 'sai-gon-di-phan-thiet', 'sai-gon-di-vung-tau'],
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
      guide: [
        {
          heading: 'Which car should you take to Da Lat?',
          paragraphs: [
            'Up to six people fit in a [Kia Carnival](/en/fleet/kia-carnival): 5,500,000 dong one way, 12,000,000 for three days and two nights. It holds four large cases, so tell us if all six of you are bringing one.',
            'For 7 to 11, the [Ford Transit D’Car](/en/fleet/ford-transit-dcar-limousine) is 6,000,000 one way and 11,000,000 for three days. A group of 12, or a family travelling with grandparents, will be better off in the [Hyundai Solati D’Car](/en/fleet/hyundai-solati-dcar-limousine), where adults can stand up inside. That is 12,000,000 for three days.',
            'Larger groups take the 29-seat bus, 15,000,000 for three days, or the 45-seat coach at 17,000,000. Both have a separate luggage hold.',
          ],
        },
        {
          heading: 'One way, or a three-day package?',
          paragraphs: [
            'Double the one-way price and compare. In the Transit D’Car that comes to 12,000,000 dong, while the three-day package is 11,000,000 and the van stays to drive you around Da Lat. In the Solati D’Car the package is 1,600,000 lower.',
            'The Carnival works the other way: two one-way fares come to 11,000,000, which is 1,000,000 less than the package. If you are staying in one place and will not need a car, ask us to price two separate trips. We confirm the return leg when we quote.',
          ],
        },
        {
          heading: 'When should you leave Saigon?',
          paragraphs: [
            'Leave at six in the morning and you arrive around one in the afternoon. Leave at ten at night and you arrive around five, so ask your hotel about early check-in first.',
            'Coming back, an eight o’clock start puts you in Ho Chi Minh City around three. If you have a flight that evening, leave several spare hours, because afternoon traffic into the city is slow.',
          ],
        },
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
        {
          q: 'Is there an expressway all the way to Da Lat?',
          a: 'Not yet. The Tan Phu to Bao Loc expressway is under construction. For now cars use National Road 20 over the Bao Loc pass, and our seven-hour figure already allows for the pass and two stops.',
        },
        {
          q: 'Are the chauffeur’s meals and hotel included?',
          a: 'Not on trips of two days or more. The price covers the vehicle, chauffeur, fuel, tolls and passenger insurance. The chauffeur’s meals and room are a separate line in the quote, so you know the total before you book.',
        },
      ],
    },
  },

  {
    slug: 'sai-gon-di-phan-thiet',
    updated: '2026-12-26',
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
    guide: [
      {
        heading: 'Đi Phan Thiết nên thuê xe nào?',
        paragraphs: [
          'Gia đình từ 6 người trở xuống chọn [Kia Carnival](/doi-xe/kia-carnival) là vừa, còn nhóm 9 đến 11 người thì đi [Ford Transit D’Car](/doi-xe/ford-transit-dcar-limousine). Cả hai dòng xe này đều có giá 4.500.000đ cho chuyến đi về trong ngày.',
          'Đi tối đa 12 khách, bạn có thể chọn [Hyundai Solati D’Car](/doi-xe/hyundai-solati-dcar-limousine) với giá 5.000.000đ trong ngày và 7.500.000đ cho 2 ngày 1 đêm. Khoang sau xếp vừa 5 vali lớn, tiện khi cả nhóm ở lại resort. Riêng đoàn công ty đi 2 ngày 1 đêm, xe 29 chỗ giá 9.500.000đ, còn xe 45 chỗ là 11.000.000đ.',
        ],
      },
      {
        heading: 'Đi trong ngày hay 2 ngày 1 đêm?',
        paragraphs: [
          'Mỗi chiều chạy xe mất khoảng 4 giờ, nên bạn vẫn có thể đi trong ngày hoặc chọn 2 ngày 1 đêm cho thong thả. Chẳng hạn, rời TP.HCM lúc 5 giờ sáng thì khoảng 9 giờ bạn tới Phan Thiết, còn 16 giờ khởi hành về thì khoảng 20 giờ vào lại thành phố.',
          'Gói 2 ngày 1 đêm bằng Transit D’Car giá 6.800.000đ, cao hơn chuyến trong ngày 2.300.000đ. Đổi lại, xe và tài xế ở lại nên sáng hôm sau bạn có thể đi đồi cát sớm rồi về TP.HCM sau bữa trưa. Bài [du lịch Phan Thiết, Mũi Né](/cam-nang/du-lich-phan-thiet-mui-ne) có thêm gợi ý điểm đến cho bạn.',
        ],
      },
      {
        heading: 'Đường đi Phan Thiết, Mũi Né',
        paragraphs: [
          'Xe đi theo cao tốc TP.HCM - Long Thành - Dầu Giây rồi nhập thẳng vào cao tốc Dầu Giây - Phan Thiết. Đoạn đông xe nhất thường rơi vào lúc mới ra khỏi thành phố, nên đi cuối tuần bạn nên xuất phát sớm.',
          'Nếu nghỉ ở Mũi Né, bạn nhớ gửi trước tên khách sạn khi đặt xe. Từ trung tâm Phan Thiết chạy ra Mũi Né mất thêm khoảng 20 phút, và tài xế sẽ đưa bạn vào tận sảnh.',
        ],
      },
    ],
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
      {
        q: 'Thuê xe limousine đi Phan Thiết giá bao nhiêu?',
        a: 'Nếu đi về trong ngày, Ford Transit D’Car có giá 4.500.000đ còn Hyundai Solati D’Car là 5.000.000đ; với gói 2 ngày 1 đêm, giá lần lượt là 6.800.000đ và 7.500.000đ. Chi phí này tính cho cả xe, đã gồm nhiên liệu và phí cầu đường.',
      },
      {
        q: 'Thuê xe đi Mũi Né một chiều được không?',
        a: 'Được. Do bảng giá trên trang chỉ hiển thị chuyến trong ngày và 2 ngày 1 đêm, bạn gửi giúp ngày đi cùng tên khách sạn để HTH báo giá một chiều riêng.',
      },
    ],
    related: ['sai-gon-di-nha-trang', 'sai-gon-di-da-lat', 'sai-gon-di-ho-tram'],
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
      guide: [
        {
          heading: 'Which car should you take to Phan Thiet or Mui Ne?',
          paragraphs: [
            'The [Kia Carnival](/en/fleet/kia-carnival) and the [Ford Transit D’Car](/en/fleet/ford-transit-dcar-limousine) are both 4,500,000 dong for a day trip. Take the Carnival for six or fewer and the Transit for 9 to 11.',
            'The [Hyundai Solati D’Car](/en/fleet/hyundai-solati-dcar-limousine) seats up to 12 and holds five large cases, which helps if everyone is staying at a resort. It is 5,000,000 for the day and 7,500,000 for two days and a night.',
          ],
        },
        {
          heading: 'A day trip or overnight?',
          paragraphs: [
            'It is about four hours each way. Leave at five in the morning and you reach Phan Thiet around nine. Start back at four and you are in the city around eight.',
            'Two days and a night in the Transit D’Car is 6,800,000 dong, 2,300,000 more than the day trip. The van stays with you, so you can see the dunes early the next morning and drive home after lunch.',
          ],
        },
      ],
      faq: [
        { q: 'How long is Saigon to Phan Thiet?', a: '205 km, about 4 hours on the Dau Giay to Phan Thiet expressway. Carrying on to Mui Ne adds roughly 20 minutes.' },
        { q: 'Can it be done in one day?', a: 'Yes. Four hours each way makes for a long day, but many groups still choose it.' },
        {
          q: 'What car for a group of 16?',
          a: 'A 16-seat Transit if you want it simple and economical, or two D’Cars for the wider cabin and reclining seats. The coordinator quotes both so you can compare.',
        },
        {
          q: 'Can I book a one-way car to Mui Ne?',
          a: 'Yes. The table here covers day trips and overnight stays, so send the date and the name of your hotel and we will quote the one-way trip.',
        },
      ],
    },
  },

  {
    slug: 'sai-gon-di-can-tho',
    updated: '2026-12-26',
    nav: 'Sài Gòn – Cần Thơ',
    h1: 'Thuê xe Sài Gòn đi Cần Thơ, miền Tây',
    title: 'Thuê xe Sài Gòn đi Cần Thơ từ 4,2 triệu',
    description:
      'Thuê xe riêng có tài xế từ TP.HCM đi Cần Thơ, miền Tây: trong ngày từ 4,2 triệu, 2 ngày 1 đêm từ 6,5 triệu. 170 km, khoảng 3 giờ 15. Gọi 0903 760 187.',
    lead: 'Đi cao tốc qua Trung Lương và Mỹ Thuận, xe đến Cần Thơ sau khoảng 3 giờ 15 phút. Từ đây, bạn có thể đi tiếp đến các tỉnh miền Tây.',
    km: 170,
    minutes: 195,
    image: '/img/photos/v1/pages/can-tho.webp',
    imageAlt: 'Kia Carnival của HTH trên con đường ven kênh ở miền Tây',
    body: [
      'Từ TP.HCM đi Cần Thơ, phần lớn quãng đường là cao tốc: qua Trung Lương, Mỹ Thuận, Vĩnh Long rồi tới cầu Cần Thơ.',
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
    guide: [
      {
        heading: 'Đi Cần Thơ nên thuê xe nào?',
        paragraphs: [
          'Đi về trong ngày, [Ford Transit D’Car](/doi-xe/ford-transit-dcar-limousine) và BMW 5 Series đều có giá 4.200.000đ, nhưng Transit D’Car chở được 9 đến 11 khách cho nhóm đông còn BMW chở 3 khách. Với gia đình từ 6 người trở xuống, bạn có thể chọn [Kia Carnival](/doi-xe/kia-carnival) giá 4.500.000đ.',
          'Nếu nhóm đến 12 khách, bạn đi [Hyundai Solati D’Car](/doi-xe/hyundai-solati-dcar-limousine) với giá 4.800.000đ trong ngày và 7.000.000đ cho chuyến 2 ngày 1 đêm. Đoàn đông hơn nữa thì lấy xe 29 chỗ giá 6.000.000đ hoặc xe 45 chỗ giá 7.500.000đ cho chuyến trong ngày.',
        ],
      },
      {
        heading: 'Từ TP.HCM đi Cần Thơ đường nào?',
        paragraphs: [
          'Xe chạy cao tốc TP.HCM - Trung Lương - Mỹ Thuận, qua cầu Mỹ Thuận 2 rồi nối sang cao tốc Mỹ Thuận - Cần Thơ, qua cầu Cần Thơ là vào thành phố. Quãng đường khoảng 170 km, thường mất khoảng 3 giờ 15 phút.',
          'Đoạn TP.HCM - Trung Lương - Mỹ Thuận hiện đang thi công mở rộng, dự kiến xong vào tháng 12/2028. Trong giai đoạn này có lúc đường được phân luồng ban đêm, nên nếu cần kịp giờ họp hay giờ bay, bạn chịu khó xuất phát sớm hơn dự tính.',
        ],
      },
      {
        heading: 'Đi trong ngày hay ở lại một đêm?',
        paragraphs: [
          'Tính riêng chuyện ngồi xe cả đi lẫn về đã khoảng 6 giờ 30 phút, thành ra đi trong ngày hợp với chuyến công tác có một cuộc hẹn. Còn nếu muốn ghé chợ nổi Cái Răng, bạn nên ở lại một đêm vì chợ họp từ sáng sớm.',
          'Với gói 2 ngày 1 đêm, BMW 5 Series, Kia Carnival và Transit D’Car đều có giá 6.500.000đ. Nếu chỉ có một ngày để đi miền Tây, bạn có thể chọn Mỹ Tho hoặc Bến Tre với giá Transit D’Car là 2.800.000đ; bài [thuê xe đi miền Tây](/cam-nang/thue-xe-di-mien-tay-tu-tphcm) có sẵn lịch mẫu từ 1 đến 3 ngày.',
        ],
      },
    ],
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
      {
        q: 'Thuê xe limousine đi Cần Thơ giá bao nhiêu?',
        a: 'Đi về trong ngày, Ford Transit D’Car có giá 4.200.000đ và Hyundai Solati D’Car có giá 4.800.000đ. Gói 2 ngày 1 đêm lần lượt là 6.500.000đ và 7.000.000đ, tính cho cả xe chứ không thu theo ghế.',
      },
    ],
    related: ['sai-gon-di-my-tho-ben-tre', 'sai-gon-di-tay-ninh', 'sai-gon-di-vung-tau', 'sai-gon-di-phan-thiet'],
    en: {
      slug: 'saigon-to-can-tho',
      nav: 'Saigon to Can Tho',
      h1: 'Car and chauffeur, Saigon to Can Tho and the Mekong',
      title: 'Saigon to Can Tho by car: 170 km, 3h15',
      description:
        'Chauffeured car from Ho Chi Minh City to Can Tho and the Mekong Delta: 170 km, about 3 hours 15 minutes. All-in prices for a day or a longer itinerary.',
      lead: 'Can Tho is 170 km from Saigon, about 3 hours 15 minutes by car over the Trung Luong expressway and the Can Tho bridge. Most Mekong itineraries start here.',
      body: [
        'It is expressway for most of the way, past Trung Luong, My Thuan and Vinh Long, then across Can Tho bridge into the city.',
        'Most people going to Can Tho are not stopping at Can Tho. It is the first leg of something longer, down to Soc Trang or Ca Mau, or round through Ben Tre and Tra Vinh. Send the whole itinerary and we price the trip rather than each leg.',
        'Cai Rang floating market starts early, so guests who want to see it either leave Saigon late the night before or stay a night in Can Tho.',
      ],
      notes: [
        { title: 'The market starts early', body: 'To make Cai Rang floating market, staying a night in Can Tho works better than driving down in the morning.' },
        { title: 'Going further into the delta', body: 'Can Tho is usually just the first leg. Send the full itinerary for one price covering the whole trip.' },
        { title: 'Ferries', body: 'A few places in the delta still involve a ferry. Where your itinerary includes one, we say so in the quote.' },
      ],
      guide: [
        {
          heading: 'Which car should you take to Can Tho?',
          paragraphs: [
            'For a day trip, the [Ford Transit D’Car](/en/fleet/ford-transit-dcar-limousine) and the BMW 5 Series are both 4,200,000 dong. The Transit is a limousine van for 9 to 11, the BMW takes three. A family of six or fewer fits in the [Kia Carnival](/en/fleet/kia-carnival) at 4,500,000.',
            'The [Hyundai Solati D’Car](/en/fleet/hyundai-solati-dcar-limousine) seats up to 12: 4,800,000 for the day, 7,000,000 for two days and a night. Larger groups can take the 29-seat bus at 6,000,000 or the 45-seat coach at 7,500,000 for the day.',
          ],
        },
        {
          heading: 'A private car or the bus?',
          paragraphs: [
            'A bus or a seat on a scheduled limousine van costs less if you are travelling alone or as a pair. You go at its times, from its stops.',
            'A private car makes sense from about four people, or if you want to stop on the way. It collects you at your hotel, leaves when you say and drops you at the door in Can Tho. The price is for the whole vehicle, with tolls included.',
          ],
        },
        {
          heading: 'A day trip or a night in Can Tho?',
          paragraphs: [
            'There and back is about six and a half hours on the road, which suits a business trip with one meeting. For Cai Rang floating market, stay the night, because it starts early. The two-day package is 6,500,000 dong in the BMW, Carnival or Transit D’Car.',
            'If you only have one day for the Mekong Delta, My Tho or Ben Tre is closer. A day there is 2,800,000 in the Transit D’Car.',
          ],
        },
      ],
      faq: [
        { q: 'How far is Saigon to Can Tho?', a: '170 km, about 3 hours 15 minutes via the Trung Luong expressway and the Can Tho bridge.' },
        {
          q: 'How do you price a multi-province Mekong trip?',
          a: 'Send the whole itinerary and we quote one price for the trip instead of adding up the legs. It usually works out cheaper.',
        },
        { q: 'Are ferry fares included?', a: 'If your itinerary involves a ferry, we set it out in the quote we send you before the trip.' },
        {
          q: 'How do you get from Ho Chi Minh City to Can Tho by car?',
          a: 'Take the Ho Chi Minh City to Trung Luong to My Thuan expressway, cross My Thuan 2 bridge, continue on the My Thuan to Can Tho expressway and cross Can Tho bridge into the city. The first part is being widened until late 2028, so allow extra time if you have a flight or a meeting.',
        },
      ],
    },
  },
  {
    slug: 'sai-gon-di-nha-trang',
    updated: '2026-12-27',
    nav: 'Sài Gòn – Nha Trang',
    h1: 'Thuê xe Sài Gòn đi Nha Trang',
    title: 'Thuê xe Sài Gòn đi Nha Trang từ 12 triệu',
    description: 'Thuê xe riêng có tài xế từ TP.HCM đi Nha Trang, 3 ngày 2 đêm từ 12 triệu, đã gồm nhiên liệu và phí cầu đường. Khoảng 435 km, phần lớn là cao tốc. Gọi 0903 760 187.',
    lead: 'Từ TP.HCM ra Nha Trang dài khoảng 435 km, gần như trọn tuyến đều là cao tốc. Riêng giờ xe chạy mất khoảng 6 giờ, còn cộng thêm lúc dừng ăn uống và nghỉ dọc đường thì bạn nên dành từ 7 đến 8 giờ.',
    km: 435,
    minutes: 360,
    image: '/img/photos/v1/solati/03-1600.webp',
    imageAlt: 'Tài xế đứng cạnh Hyundai Solati D’Car trên đèo ven biển',
    body: [
      'Xe lần lượt qua Dầu Giây, Phan Thiết, Vĩnh Hảo và Cam Lâm rồi vào Nha Trang. Đường này không có đèo dài như lối lên Đà Lạt, nên người dễ say xe đi cũng đỡ mệt hơn.',
      'Với gói 3 ngày 2 đêm, xe và tài xế sẽ ở lại cùng bạn suốt chuyến. Muốn ghé những chỗ nào quanh Nha Trang, bạn cứ báo trước để HTH tính vào lịch trình.',
    ],
    notes: [
      {
        title: 'Nên đi từ sáng sớm',
        body: 'Rời thành phố khoảng 5 giờ 30, bạn sẽ tới Nha Trang đầu giờ chiều, vừa đúng lúc nhiều khách sạn bắt đầu nhận phòng.',
      },
      {
        title: 'Không nên đi về trong ngày',
        body: 'Cả đi lẫn về dài khoảng 870 km, quá sức cho một tài xế trong một ngày. Chuyến này bạn nên ở lại ít nhất hai đêm.',
      },
      {
        title: 'Bay ra, đi xe về',
        body: 'Nếu chỉ cần xe một chiều hoặc muốn đón tại sân bay Cam Ranh, bạn gửi lịch bay để HTH báo giá riêng.',
      },
    ],
    rateFilter: (row) => row.route.includes('Nha Trang'),
    vehicles: ['ford-transit-dcar-limousine', 'kia-carnival', 'hyundai-solati-dcar-limousine', 'ford-transit-16-cho'],
    guide: [
      {
        heading: 'Đi Nha Trang nên thuê xe nào?',
        paragraphs: [
          'Gia đình từ 6 người trở xuống có thể chọn [Kia Carnival](/doi-xe/kia-carnival), giá 13.000.000đ cho gói 3 ngày 2 đêm, để vừa 4 vali lớn. Nhóm từ 9 đến 11 người thì đi [Ford Transit D’Car](/doi-xe/ford-transit-dcar-limousine), giá 12.000.000đ.',
          '[Hyundai Solati D’Car](/doi-xe/hyundai-solati-dcar-limousine) chở tối đa 12 khách với giá 13.500.000đ, khoang sau chứa được 5 vali lớn. Đoàn công ty đi xe 29 chỗ giá 16.000.000đ, còn xe 45 chỗ giá 18.000.000đ.',
        ],
      },
      {
        heading: 'Giá thuê xe đi Nha Trang gồm những gì?',
        paragraphs: [
          'Giá gói 3 ngày 2 đêm tính cho cả xe, đã gồm tài xế, nhiên liệu, phí cầu đường và bảo hiểm hành khách, nhưng chưa gồm VAT. Tiền ăn ở của tài xế được tách thành một dòng riêng ngay trong báo giá.',
          'Nếu đi 4 ngày 3 đêm hoặc ghé thêm Phan Rang, Đà Lạt lúc về, bạn gửi lịch trình để HTH tính lại. Đừng lấy giá 3 ngày chia ra rồi nhân lên, vì quãng đường mỗi ngày khác nhau.',
        ],
      },
      {
        heading: 'Nghỉ ở đâu trên đường đi?',
        paragraphs: [
          'Dọc đường bạn nên dừng nghỉ ít nhất hai lần cho đỡ mỏi. Phan Thiết nằm gần giữa chặng, tiện để ăn trưa hoặc ngủ lại một đêm khi đi cùng ông bà, trẻ nhỏ. Các trạm dừng nghỉ và lịch trình theo giờ có sẵn trong bài [Sài Gòn đi Nha Trang bao nhiêu km](/cam-nang/sai-gon-di-nha-trang-bao-nhieu-km-may-tieng).',
        ],
      },
    ],
    faq: [
      {
        q: 'Thuê xe 16 chỗ đi Nha Trang giá bao nhiêu?',
        a: 'Dòng Ford Transit 16 chỗ được báo giá theo lịch trình. Bạn gửi ngày đi, số khách và số vali để HTH kiểm tra xe rồi báo giá.',
      },
      {
        q: 'Có xe một chiều đi Nha Trang không?',
        a: 'Có. Giá niêm yết trên trang áp dụng cho gói 3 ngày 2 đêm, nên nếu chỉ đi một chiều thì bạn gửi ngày đi và địa chỉ khách sạn để nhận báo giá riêng.',
      },
      {
        q: 'Đi Nha Trang rồi về qua Đà Lạt được không?',
        a: 'Được. Bạn cứ gửi số đêm ở mỗi nơi, HTH sẽ báo một giá chung cho cả hành trình.',
      },
      {
        q: 'Đi ban đêm có được không?',
        a: 'Được, có điều bạn sẽ tới nơi trước giờ nhận phòng nhiều giờ. Nếu vẫn muốn đi đêm, bạn báo sớm để HTH sắp xếp tài xế.',
      },
    ],
    related: ['sai-gon-di-phan-thiet', 'sai-gon-di-da-lat'],
    en: {
      slug: 'saigon-to-nha-trang',
      nav: 'Saigon to Nha Trang',
      h1: 'Private car with driver, Saigon to Nha Trang',
      title: 'Saigon to Nha Trang by private car: 435 km',
      description: 'Private car and driver from Ho Chi Minh City to Nha Trang: about 435 km, 7 to 8 hours with stops. Three days and two nights from 12,000,000 dong, fuel and tolls included.',
      lead: 'Nha Trang is about 435 km from Saigon, nearly all of it on expressway. Allow around 6 hours of driving, or 7 to 8 hours with meals and rest stops.',
      body: [
        'The road runs through Dau Giay, Phan Thiet, Vinh Hao and Cam Lam. There is no long mountain pass like the one on the way to Da Lat, which helps if anyone gets carsick.',
        'Our price is for three days and two nights, with the car and driver staying with you. Tell us which places around Nha Trang you want to visit so we can include them.',
      ],
      notes: [
        {
          title: 'Leave early',
          body: 'Set off around 5:30 and you arrive in the early afternoon, when many hotels start check-in.',
        },
        {
          title: 'Not a day trip',
          body: 'There and back is about 870 km, too much for one driver in a day. Plan on at least two nights.',
        },
        {
          title: 'Fly one way',
          body: 'If you want a car for one direction only, or a pick-up at Cam Ranh airport, send your flight details for a separate quote.',
        },
      ],
      guide: [
        {
          heading: 'Which car should you take?',
          paragraphs: [
            'For up to six people, the [Kia Carnival](/en/fleet/kia-carnival) is 13,000,000 dong for three days and two nights and holds four large suitcases. Groups of 9 to 11 can take the [Ford Transit D’Car](/en/fleet/ford-transit-dcar-limousine) for 12,000,000.',
            'The [Hyundai Solati D’Car](/en/fleet/hyundai-solati-dcar-limousine) seats up to 12 for 13,500,000 and carries five large suitcases. Company groups can book a 29-seat bus for 16,000,000 or a 45-seat coach for 18,000,000.',
          ],
        },
        {
          heading: 'What the price includes',
          paragraphs: [
            'You pay for the whole vehicle, not per person. The price covers the driver, fuel, tolls and passenger insurance. VAT is extra, and the driver’s meals and room appear as a separate line in your quote.',
            'For four days, or a return through Da Lat or Phan Rang, send us the plan and we will price the full trip.',
          ],
        },
        {
          heading: 'Where to stop on the way',
          paragraphs: [
            'Take at least two breaks. Phan Thiet is roughly halfway and works for lunch, or for a night by the sea if you are travelling with small children or older relatives. We also run cars [from Saigon to Phan Thiet and Mui Ne](/en/routes/saigon-to-phan-thiet).',
          ],
        },
      ],
      faq: [
        {
          q: 'How long is the drive from Saigon to Nha Trang?',
          a: 'About 6 hours on the road for roughly 435 km. With meals and rest stops, plan on 7 to 8 hours.',
        },
        {
          q: 'Can I book a one-way car?',
          a: 'Yes. The table shows the three-day price, so send your date and hotel for a one-way quote.',
        },
        {
          q: 'Can we come back through Da Lat?',
          a: 'Yes. Tell us how many nights you want in each place and we will give you one price for the whole trip.',
        },
      ],
    },
  },
  {
    slug: 'sai-gon-di-tay-ninh',
    updated: '2026-12-27',
    nav: 'Sài Gòn – Tây Ninh',
    h1: 'Thuê xe Sài Gòn đi Tây Ninh, Núi Bà Đen',
    title: 'Thuê xe đi Tây Ninh, Núi Bà Đen từ 3 triệu',
    description: 'Thuê xe riêng có tài xế từ TP.HCM đi Tây Ninh, Núi Bà Đen trong ngày từ 3 triệu, đã gồm nhiên liệu và phí cầu đường. Xe 4 đến 45 chỗ. Gọi 0903 760 187.',
    lead: 'Chuyến từ trung tâm TP.HCM tới chân Núi Bà Đen dài khoảng 100 km, chạy mất hơn 2 giờ nên khá gọn để thuê xe đi về trong ngày.',
    km: 100,
    minutes: 130,
    image: '/img/photos/v1/bus45/06-1600.webp',
    imageAlt: 'Xe Hyundai Universe 45 chỗ dưới chân núi Bà Đen',
    body: [
      'Tuyến này đi theo quốc lộ 22, ngang qua Củ Chi và Trảng Bàng rồi tới Tây Ninh. Do không có cao tốc song song nên đoạn ra khỏi thành phố vào sáng cuối tuần dễ bị chậm.',
      'Lúc bạn lên núi hoặc vào Tòa Thánh, tài xế sẽ chờ ngoài bãi xe, đồ đạc chưa dùng tới bạn cứ để lại trên xe.',
    ],
    notes: [
      {
        title: 'Đi sớm để tránh nắng',
        body: 'Rời nhà khoảng 5 giờ 30, tính cả lúc ghé ăn sáng thì hơn 8 giờ bạn đã tới chân núi.',
      },
      {
        title: 'Tháng Giêng rất đông',
        body: 'Sau Tết vào đúng mùa lễ hội Núi Bà Đen nên lượng người rất đông. Bạn nên ưu tiên ngày giữa tuần và đặt xe từ sớm.',
      },
      {
        title: 'Ghé thêm Tòa Thánh hoặc Củ Chi',
        body: 'Hai điểm này đều nằm gần tuyến đường, bạn báo trước nơi muốn ghé để HTH xếp giờ chạy và báo giá theo đúng lịch đó.',
      },
    ],
    rateFilter: (row) => row.route.includes('Tây Ninh'),
    vehicles: ['kia-carnival', 'hyundai-solati-dcar-limousine', 'ford-transit-dcar-limousine', 'hyundai-universe-45-cho'],
    guide: [
      {
        heading: 'Đi Tây Ninh nên thuê xe nào?',
        paragraphs: [
          'Gia đình từ 6 người trở xuống cứ chọn [Kia Carnival](/doi-xe/kia-carnival), giá 3.500.000đ một ngày, còn nhóm 9 đến 11 người đi [Ford Transit D’Car](/doi-xe/ford-transit-dcar-limousine) giá chỉ 3.000.000đ.',
          'Với đoàn tối đa 12 khách, [Hyundai Solati D’Car](/doi-xe/hyundai-solati-dcar-limousine) giá 3.500.000đ khá tiện vì trần xe cao, ông bà lên xuống đỡ phải cúi. Đoàn đi lễ đông hơn có thể lấy [xe 29 chỗ](/doi-xe/thaco-29-cho) giá 4.000.000đ hoặc [xe 45 chỗ](/doi-xe/hyundai-universe-45-cho) giá 5.000.000đ.',
        ],
      },
      {
        heading: 'Giá thuê xe đi Tây Ninh gồm những gì?',
        paragraphs: [
          'Mức giá một ngày tính cho cả xe, đã gồm tài xế, nhiên liệu, phí cầu đường cùng bảo hiểm hành khách, chưa gồm VAT. Riêng vé cáp treo với tiền ăn uống bạn trả riêng tại chỗ.',
          'Nếu đoàn 30 người đi xe 45 chỗ, chia ra mỗi người khoảng 167.000đ tiền xe, chưa gồm VAT. Đi đông thì lấy chung một xe lớn sẽ dễ giữ đoàn hơn là chia nhiều xe nhỏ.',
        ],
      },
      {
        heading: 'Đi Núi Bà Đen trong ngày thế nào cho thong thả?',
        paragraphs: [
          'Bạn nên lên núi vào buổi sáng, xuống ăn trưa dưới chân núi rồi khoảng 14 giờ quay về. Xem thêm lịch theo giờ và cách chọn tuyến cáp treo ở bài [đi Núi Bà Đen trong một ngày](/cam-nang/di-nui-ba-den-tu-tphcm-trong-ngay).',
        ],
      },
    ],
    faq: [
      {
        q: 'Sài Gòn đi Tây Ninh bao nhiêu km?',
        a: 'Tính từ trung tâm TP.HCM đến Núi Bà Đen khoảng 100 km, chạy xe mất hơn 2 giờ mỗi chiều.',
      },
      {
        q: 'Thuê xe 16 chỗ đi Tây Ninh trong ngày được không?',
        a: 'Được. Xe Ford Transit 16 chỗ sẽ báo giá theo lịch trình, bạn gửi ngày đi, điểm đón và số khách để HTH tính giá.',
      },
      {
        q: 'Đi chùa Bà Tây Ninh lúc nửa đêm có xe không?',
        a: 'Có. Bạn báo giờ đón và giờ về dự kiến để HTH xếp tài xế rồi gửi báo giá theo khung giờ đó.',
      },
      {
        q: 'Đi Tây Ninh 2 ngày 1 đêm tính giá thế nào?',
        a: 'Bảng giá trên trang chỉ áp dụng cho chuyến trong ngày. Nếu ở lại một đêm, bạn gửi lịch trình để HTH báo giá riêng.',
      },
    ],
    related: ['sai-gon-di-binh-duong', 'sai-gon-di-my-tho-ben-tre', 'sai-gon-di-can-tho'],
    en: {
      slug: 'saigon-to-tay-ninh',
      nav: 'Saigon to Tay Ninh',
      h1: 'Private car with driver, Saigon to Tay Ninh and Ba Den Mountain',
      title: 'Saigon to Tay Ninh, Ba Den Mountain by car',
      description: 'Private car and driver from Ho Chi Minh City to Ba Den Mountain and the Cao Dai temple in Tay Ninh. 100 km, just over 2 hours. Day trips from 3,000,000 dong.',
      lead: 'Ba Den Mountain in Tay Ninh is about 100 km from central Saigon, a little over 2 hours by car. It is an easy day trip.',
      body: [
        'The route follows National Highway 22 through Cu Chi and Trang Bang. There is no expressway yet, so getting out of the city can be slow on weekend mornings.',
        'Your driver waits in the car park while you take the cable car or visit the Cao Dai temple. You can leave anything you do not need in the car.',
      ],
      notes: [
        {
          title: 'Start early',
          body: 'Leave around 5:30, stop for breakfast, and you reach the mountain soon after 8:00, before the heat.',
        },
        {
          title: 'Busy after Tet',
          body: 'The festival season follows the lunar new year. Choose a weekday and book early.',
        },
        {
          title: 'Add the temple or Cu Chi',
          body: 'The Cao Dai Holy See and the Cu Chi tunnels are both close to the route. Tell us which stops you want and we will plan the times and the price.',
        },
      ],
      guide: [
        {
          heading: 'Which car should you take?',
          paragraphs: [
            'Up to six people fit in the [Kia Carnival](/en/fleet/kia-carnival) for 3,500,000 dong a day. Groups of 9 to 11 pay 3,000,000 for the [Ford Transit D’Car](/en/fleet/ford-transit-dcar-limousine).',
            'The [Hyundai Solati D’Car](/en/fleet/hyundai-solati-dcar-limousine) is 3,500,000 for up to 12 people, and its high roof makes getting in easier for older passengers. Larger groups can take a [29-seat bus](/en/fleet/thaco-29-cho) for 4,000,000 or a [45-seat coach](/en/fleet/hyundai-universe-45-cho) for 5,000,000.',
          ],
        },
        {
          heading: 'What the price includes',
          paragraphs: [
            'The day price is for the whole vehicle and covers the driver, fuel, tolls and passenger insurance. VAT, cable car tickets and meals are extra.',
          ],
        },
        {
          heading: 'A relaxed day on Ba Den Mountain',
          paragraphs: [
            'Go up in the morning, come down for lunch and start back at about 14:00. Check the cable car hours the day before, because they change with the season and on public holidays.',
          ],
        },
      ],
      faq: [
        {
          q: 'How far is Tay Ninh from Ho Chi Minh City?',
          a: 'Ba Den Mountain is about 100 km from the centre, a little over 2 hours each way.',
        },
        {
          q: 'Can we see the Cu Chi tunnels on the same day?',
          a: 'Yes, if you start early and keep one of the visits short. Tell us when you book so the driver can plan the route.',
        },
        {
          q: 'Can we stay overnight?',
          a: 'Yes. The table shows the day-trip price, so send us your plan for a two-day quote.',
        },
      ],
    },
  },
  {
    slug: 'sai-gon-di-binh-duong',
    updated: '2026-12-27',
    nav: 'Sài Gòn – Bình Dương, Biên Hòa',
    h1: 'Thuê xe Sài Gòn đi Bình Dương, Biên Hòa',
    title: 'Thuê xe đi Bình Dương, Biên Hòa từ 2,5 triệu',
    description: 'Thuê xe có tài xế từ TP.HCM đi Bình Dương, Biên Hòa một ngày từ 2,5 triệu, đã gồm nhiên liệu và phí cầu đường. Xe 4 đến 45 chỗ, có hóa đơn. Gọi 0903 760 187.',
    lead: 'Từ trung tâm TP.HCM đến Thủ Dầu Một hay Biên Hòa đều khoảng 31 km. Quãng đường gần nhưng xe thường chạy khoảng một giờ, nếu rơi vào giờ cao điểm thì còn lâu hơn.',
    km: 31,
    minutes: 60,
    image: '/img/photos/v1/bus45/04-1600.webp',
    imageAlt: 'Xe Hyundai Universe 45 chỗ trên đường trong khu công nghiệp',
    body: [
      'Người đặt tuyến này phần lớn để đi họp, đón chuyên gia, ghé nhà máy hoặc đưa đoàn đi chơi trong ngày. Vì tài xế chờ sẵn tại chỗ nên bạn cứ chuyển từ cuộc hẹn này sang cuộc hẹn khác mà không phải mất công gọi lại xe mới.',
    ],
    notes: [
      {
        title: 'Tránh giờ cao điểm',
        body: 'Quốc lộ 13 hướng đi Bình Dương hay đông vào đầu giờ sáng lẫn cuối giờ chiều. Nếu có hẹn lúc 9 giờ, bạn nên rời trung tâm trước 7 giờ 30 cho chủ động.',
      },
      {
        title: 'Gửi đủ các điểm dừng',
        body: 'Trong ngày mà ghé hai hoặc ba khu công nghiệp, bạn cứ gửi trước địa chỉ từng nơi. Dựa vào đó, HTH sắp xếp lộ trình cho gọn rồi báo giá đúng theo lịch đi.',
      },
      {
        title: 'Báo tên khách trước',
        body: 'Nhiều nhà máy yêu cầu đăng ký biển số xe cùng tên khách. Bạn nên báo sớm để HTH chuyển thông tin xe và tài xế cho bộ phận bảo vệ.',
      },
    ],
    rateFilter: (row) => /Bình Dương|Biên Hòa/.test(row.route),
    vehicles: ['bmw-520i', 'kia-carnival', 'ford-transit-dcar-limousine', 'hyundai-universe-45-cho'],
    guide: [
      {
        heading: 'Đi Bình Dương, Biên Hòa nên thuê xe nào?',
        paragraphs: [
          'Đi họp từ một đến ba người, bạn chọn [BMW 5 Series](/doi-xe/bmw-520i) với giá 3.000.000đ một ngày. Nếu nhóm đông đến 6 khách, dòng [Kia Carnival](/doi-xe/kia-carnival) có giá 3.000.000đ đi Bình Dương và 2.600.000đ đi Biên Hòa.',
          'Nhóm từ 9 đến 11 người chọn [Ford Transit D’Car](/doi-xe/ford-transit-dcar-limousine), giá 2.600.000đ tuyến Bình Dương và 2.500.000đ tuyến Biên Hòa. Còn với đoàn tham quan nhà máy, bạn có thể lấy [xe 29 chỗ](/doi-xe/thaco-29-cho) hoặc [xe 45 chỗ](/doi-xe/hyundai-universe-45-cho).',
        ],
      },
      {
        heading: 'Giá thuê xe đi Bình Dương gồm những gì?',
        paragraphs: [
          'Mức giá một ngày được tính cho cả xe, đã gồm tài xế, nhiên liệu, phí cầu đường và bảo hiểm hành khách, chưa gồm VAT. Nếu công ty cần hóa đơn, bạn gửi thông tin xuất hóa đơn ngay khi đặt xe.',
          'Trường hợp tuần nào cũng đi, bạn xem thêm [thuê xe theo tháng](/thue-xe-theo-thang) hoặc [thuê xe cho doanh nghiệp](/thue-xe-doanh-nghiep) để HTH báo giá theo lịch cố định.',
        ],
      },
      {
        heading: 'Đang ở Bình Dương hoặc Biên Hòa muốn đi tỉnh khác?',
        paragraphs: [
          'Nếu cần đi từ Bình Dương hoặc Biên Hòa tới Vũng Tàu, Đà Lạt, Phan Thiết hay ra sân bay Tân Sơn Nhất, HTH đều có xe đón. Do giá trong bảng tính xuất phát từ TP.HCM, bạn gửi điểm đón để HTH báo giá riêng cho chuyến đó.',
        ],
      },
    ],
    faq: [
      {
        q: 'Sài Gòn đi Bình Dương bao nhiêu km?',
        a: 'Từ trung tâm TP.HCM chạy đến Thủ Dầu Một khoảng 31 km, mất khoảng một giờ ngồi xe. Nếu ghé khu du lịch Đại Nam thì xa hơn một chút, khoảng 39 km.',
      },
      {
        q: 'Thuê xe 16 chỗ đi Bình Dương được không?',
        a: 'Được. HTH báo giá dòng Ford Transit 16 chỗ theo lịch trình, bạn chỉ cần gửi ngày đi, điểm đón và số khách cho HTH.',
      },
      {
        q: 'Có xe đón chuyên gia từ sân bay về Bình Dương không?',
        a: 'Có. Bạn gửi số hiệu chuyến bay, số khách, số vali cùng địa chỉ khách sạn hoặc nhà máy để HTH tính và báo giá.',
      },
      {
        q: 'Chỉ cần xe nửa ngày thì tính thế nào?',
        a: 'Bảng giá trên trang đang tính cho một ngày. Nếu bạn chỉ đi một buổi, cứ gửi giờ đón và giờ về để HTH báo giá riêng.',
      },
    ],
    related: ['sai-gon-di-vung-tau', 'sai-gon-di-tay-ninh'],
    en: {
      slug: 'saigon-to-binh-duong',
      nav: 'Saigon to Binh Duong, Bien Hoa',
      h1: 'Car with driver, Saigon to Binh Duong and Bien Hoa',
      title: 'Saigon to Binh Duong, Bien Hoa: car with driver',
      description: 'Car and driver for a day from Ho Chi Minh City to Binh Duong or Bien Hoa: factory visits, meetings, industrial parks. From 2,500,000 dong, fuel and tolls included.',
      lead: 'Thu Dau Mot in Binh Duong and Bien Hoa are each about 31 km from central Saigon. Allow around an hour, and longer at rush hour.',
      body: [
        'Most people book this route for meetings, factory visits or to bring visiting specialists to a plant. Your driver waits on site, so you can go from one appointment to the next without calling another car.',
      ],
      notes: [
        {
          title: 'Avoid rush hour',
          body: 'National Highway 13 to Binh Duong is busy early in the morning and late in the afternoon. For a 9:00 meeting, leave the centre before 7:30.',
        },
        {
          title: 'Send every stop',
          body: 'If you are visiting two or three industrial parks, send all the addresses. We will put them in a sensible order and quote for the day.',
        },
        {
          title: 'Give visitor names early',
          body: 'Many factories register the number plate and visitor names in advance. Tell us early and we will send the car and driver details for the gate.',
        },
      ],
      guide: [
        {
          heading: 'Which car should you take?',
          paragraphs: [
            'For one to three people, the [BMW 5 Series](/en/fleet/bmw-520i) is 3,000,000 dong a day. The [Kia Carnival](/en/fleet/kia-carnival) takes up to six for 3,000,000 to Binh Duong or 2,600,000 to Bien Hoa.',
            'Groups of 9 to 11 can take the [Ford Transit D’Car](/en/fleet/ford-transit-dcar-limousine) for 2,600,000 to Binh Duong or 2,500,000 to Bien Hoa. For larger factory tours we have a [29-seat bus](/en/fleet/thaco-29-cho) and a [45-seat coach](/en/fleet/hyundai-universe-45-cho).',
          ],
        },
        {
          heading: 'What the price includes',
          paragraphs: [
            'The day price is for the whole vehicle and covers the driver, fuel, tolls and passenger insurance. VAT is extra. We can invoice your company.',
            'If you go every week, ask about [monthly car hire](/en/monthly-car-hire) or [corporate transport](/en/corporate-transport).',
          ],
        },
        {
          heading: 'Starting from Binh Duong or Bien Hoa?',
          paragraphs: [
            'We also collect passengers there for Vung Tau, Da Lat, Phan Thiet or Tan Son Nhat airport. The table is priced from Ho Chi Minh City, so send your pick-up address for a quote.',
          ],
        },
      ],
      faq: [
        {
          q: 'How far is Binh Duong from Ho Chi Minh City?',
          a: 'Thu Dau Mot is about 31 km from the centre, roughly an hour by car.',
        },
        {
          q: 'Can you collect a visitor at the airport and drive to Binh Duong?',
          a: 'Yes. Send the flight number, number of passengers and bags, and the hotel or factory address, and we will quote.',
        },
        {
          q: 'Can I book the car for half a day?',
          a: 'Yes. The table shows full-day prices, so send your start and finish times for a separate quote.',
        },
      ],
    },
  },
  {
    slug: 'sai-gon-di-my-tho-ben-tre',
    updated: '2026-12-27',
    nav: 'Sài Gòn – Mỹ Tho, Bến Tre',
    h1: 'Thuê xe Sài Gòn đi Mỹ Tho, Bến Tre',
    title: 'Thuê xe đi Mỹ Tho, Bến Tre từ 2,8 triệu',
    description: 'Thuê xe riêng có tài xế từ TP.HCM đi Mỹ Tho, Bến Tre trong ngày từ 2,8 triệu, đã gồm nhiên liệu và phí cầu đường. Xe 4 đến 45 chỗ. Gọi 0903 760 187.',
    lead: 'Nếu thuê xe từ Sài Gòn đi Mỹ Tho hay Bến Tre thì đây là chuyến miền Tây dễ đi về trong ngày nhất. Từ trung tâm TP.HCM xuống Mỹ Tho khoảng 72 km, tới Bến Tre khoảng 85 km và xe chạy mất từ một tiếng rưỡi đến hai tiếng.',
    km: 85,
    minutes: 120,
    image: '/img/photos/v1/bus45/02-1600.webp',
    imageAlt: 'Xe Hyundai Universe 45 chỗ đậu cạnh hàng dừa',
    body: [
      'Xe bám theo cao tốc TP.HCM - Trung Lương rồi rẽ vào Mỹ Tho; nếu sang Bến Tre thì đi tiếp qua cầu Rạch Miễu hoặc cầu Rạch Miễu 2.',
    ],
    notes: [
      {
        title: 'Đi ngày thường cho thoáng',
        body: 'Cao tốc thường đông vào sáng thứ Bảy và chiều Chủ nhật, nên nếu chủ động được lịch thì bạn nên chọn ngày giữa tuần.',
      },
      {
        title: 'Khởi hành khoảng 7 giờ',
        body: 'Xuất phát giờ này giúp bạn tới bến thuyền trước lúc nắng gắt, sau đó vẫn đủ thời gian ăn trưa trong vườn rồi chạy về lại thành phố buổi chiều.',
      },
      {
        title: 'Vé thuyền trả riêng',
        body: 'Tiền thuê xe chưa gồm vé thuyền, vé tham quan và bữa ăn. Bạn có thể đặt thuyền trước hoặc mua thẳng tại bến, trong lúc đó tài xế chờ ở bãi xe.',
      },
    ],
    rateFilter: (row) => row.route.includes('Bến Tre'),
    vehicles: ['ford-transit-dcar-limousine', 'kia-carnival', 'hyundai-solati-dcar-limousine', 'ford-transit-16-cho'],
    guide: [
      {
        heading: 'Đi Mỹ Tho, Bến Tre nên thuê xe nào?',
        paragraphs: [
          'Nếu đi gia đình tối đa 6 khách, bạn có thể chọn [Kia Carnival](/doi-xe/kia-carnival) giá 3.200.000đ một ngày, còn nhóm từ 9 đến 11 người sẽ hợp với [Ford Transit D’Car](/doi-xe/ford-transit-dcar-limousine) giá 2.800.000đ.',
          'Với đoàn có ông bà đi cùng, bạn cân nhắc [Hyundai Solati D’Car](/doi-xe/hyundai-solati-dcar-limousine) giá 3.200.000đ nhờ trần xe cao. Trường hợp đoàn đông hơn, HTH có [xe 29 chỗ](/doi-xe/thaco-29-cho) giá 4.000.000đ hoặc [xe 45 chỗ](/doi-xe/hyundai-universe-45-cho) giá 5.000.000đ.',
        ],
      },
      {
        heading: 'Giá thuê xe đi Bến Tre gồm những gì?',
        paragraphs: [
          'Mức giá một ngày tính cho cả xe, đã gồm tài xế, nhiên liệu, phí cầu đường và bảo hiểm hành khách, chưa gồm VAT. Nếu nhóm 10 người đi Ford Transit D’Car thì mỗi người khoảng 280.000đ tiền xe.',
        ],
      },
      {
        heading: 'Một ngày ở Mỹ Tho và Bến Tre đi đâu?',
        paragraphs: [
          'Sáng tới nơi, bạn đi thuyền trên sông Tiền rồi ghé cồn Thới Sơn; đến trưa thì qua Bến Tre ăn trong vườn dừa, khoảng 15 giờ lên xe về lại TP.HCM.',
          'Nếu muốn xem chợ nổi Cái Răng, vì chợ họp từ sáng sớm nên bạn nên ngủ lại một đêm và đi [tuyến Sài Gòn đi Cần Thơ](/tuyen-duong/sai-gon-di-can-tho).',
        ],
      },
    ],
    faq: [
      {
        q: 'Sài Gòn đi Bến Tre bao nhiêu km?',
        a: 'Từ trung tâm TP.HCM đi Bến Tre khoảng 85 km, xe chạy khoảng hai tiếng, còn Mỹ Tho gần hơn với khoảng 72 km.',
      },
      {
        q: 'Đi cả Mỹ Tho và Bến Tre trong một ngày được không?',
        a: 'Được, vì hai nơi chỉ cách nhau một cây cầu và bảng giá trên trang tính chung cho cả hai.',
      },
      {
        q: 'Có xe 16 chỗ đi Bến Tre không?',
        a: 'Có. Dòng Ford Transit 16 chỗ được báo giá theo lịch trình, bạn gửi ngày đi và số khách cho HTH.',
      },
      {
        q: 'Muốn ở lại Bến Tre một đêm thì tính sao?',
        a: 'Bảng giá chỉ áp dụng cho chuyến trong ngày, nên bạn gửi lịch trình hai ngày để HTH báo giá riêng.',
      },
    ],
    related: ['sai-gon-di-can-tho', 'sai-gon-di-tay-ninh'],
    en: {
      slug: 'saigon-to-my-tho-ben-tre',
      nav: 'Saigon to My Tho, Ben Tre',
      h1: 'Mekong Delta day trip by private car: My Tho and Ben Tre',
      title: 'Mekong Delta day trip by private car from Saigon',
      description: 'Private car and driver from Ho Chi Minh City to My Tho and Ben Tre for a day in the Mekong Delta. Up to 2 hours each way, from 2,800,000 dong for the whole car.',
      lead: 'My Tho is about 72 km from central Saigon and Ben Tre about 85 km. The drive takes an hour and a half to two hours, which makes this the easiest part of the Mekong Delta to see in a day.',
      body: [
        'You take the expressway to Trung Luong and turn off for My Tho. Ben Tre is on the other side of the river, across the Rach Mieu or Rach Mieu 2 bridge.',
        'We provide the car and driver, not a guided tour, so you set the pace. Your driver waits while you are on the river.',
      ],
      notes: [
        {
          title: 'Pick a weekday',
          body: 'The expressway is often busy on Saturday mornings and Sunday afternoons.',
        },
        {
          title: 'Leave at about 7:00',
          body: 'You reach the boats before the strongest sun, with time for lunch in a garden before driving back.',
        },
        {
          title: 'Boats are paid separately',
          body: 'The car price does not include boat tickets, entry fees or meals. Book a boat ahead or buy a ticket at the pier.',
        },
      ],
      guide: [
        {
          heading: 'Which car should you take?',
          paragraphs: [
            'Families of up to six fit in the [Kia Carnival](/en/fleet/kia-carnival) for 3,200,000 dong a day. Groups of 9 to 11 pay 2,800,000 for the [Ford Transit D’Car](/en/fleet/ford-transit-dcar-limousine).',
            'The [Hyundai Solati D’Car](/en/fleet/hyundai-solati-dcar-limousine) is 3,200,000 and has a high roof, which older passengers find easier. Larger groups can take a [29-seat bus](/en/fleet/thaco-29-cho) for 4,000,000 or a [45-seat coach](/en/fleet/hyundai-universe-45-cho) for 5,000,000.',
          ],
        },
        {
          heading: 'What the price includes',
          paragraphs: [
            'You pay for the whole vehicle, not per person. The price covers the driver, fuel, tolls and passenger insurance. VAT is extra.',
          ],
        },
        {
          heading: 'What to do in one day',
          paragraphs: [
            'Take a boat on the Tien River in the morning and stop at Thoi Son island. Cross to Ben Tre for lunch among the coconut palms, and start back at about 15:00.',
            'The Cai Rang floating market is in Can Tho, much further south, and it is best early in the morning. For that, stay a night and see our [Saigon to Can Tho](/en/routes/saigon-to-can-tho) page.',
          ],
        },
      ],
      faq: [
        {
          q: 'How long is the drive from Saigon to the Mekong Delta?',
          a: 'My Tho is about 72 km away and Ben Tre about 85 km. Allow an hour and a half to two hours each way.',
        },
        {
          q: 'Can we visit My Tho and Ben Tre on the same day?',
          a: 'Yes. They face each other across the river, and one price covers both.',
        },
        {
          q: 'Is a guide included?',
          a: 'No. The price is for the car and driver. You can book a boat or a local guide separately.',
        },
        {
          q: 'Can we stay overnight?',
          a: 'Yes. The table shows the day-trip price, so send us your plan for a two-day quote.',
        },
      ],
    },
  },
];

export const routeBySlug = Object.fromEntries(routes.map((r) => [r.slug, r]));
