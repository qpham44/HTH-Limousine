/**
 * Guides. Each one answers a question customers actually ask on the phone,
 * and every number in them comes from the fleet data or the measured route
 * table — nothing here is invented, and no article claims a statistic HTH
 * has not confirmed.
 */

export interface Section {
  heading?: string;
  paragraphs?: string[];
  list?: string[];
}

export interface ArticleCopy {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  category: string;
  lead: string;
  sections: Section[];
}

export interface Article {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  category: string;
  /** Plain reading time, rounded to the nearest minute. */
  minutes: number;
  lead: string;
  image: string;
  imageAlt: string;
  sections: Section[];
  related: string[];
  /** ISO date the guide was first published. */
  published?: string;
  /** Route pages (data/routes.ts slugs) the guide points readers to. */
  routes?: string[];
  /** Vehicle pages (data/fleet.ts slugs) the guide points readers to. */
  vehicles?: string[];
  /** Written for an English reader, not translated. */
  en: ArticleCopy;
}

export const articles: Article[] = [
  {
    slug: 'doan-16-khach-nen-di-xe-gi',
    title: 'Đoàn 16 khách: một xe 16 chỗ hay hai xe D’Car?',
    metaTitle: 'Đoàn 16 khách nên đi xe 16 chỗ hay D’Car?',
    description:
      'So sánh xe 16 chỗ và hai xe D’Car cho đoàn 16 khách: chỗ ngồi, hành lý, chi phí và trải nghiệm trên chặng dài. Kinh nghiệm điều phối thực tế của HTH.',
    category: 'Chọn xe',
    minutes: 4,
    lead:
      'Cùng một số lượng khách nhưng có hai cách bố trí hoàn toàn khác nhau. Sự khác biệt không lộ ra lúc lên xe mà ở tiếng thứ ba trên đường.',
    image: '/img/transit16.webp',
    imageAlt: 'Ford Transit 16 chỗ của HTH Limousine đỗ bên đường',
    sections: [
      {
        paragraphs: [
          'Đây là câu hỏi chúng tôi nhận được nhiều nhất từ các đoàn công ty và nhóm bạn đi nghỉ. Trên lý thuyết, một chiếc 16 chỗ chở đủ 16 người với chi phí thấp hơn hẳn. Trên thực tế, câu trả lời phụ thuộc vào độ dài chặng đường và lượng hành lý mỗi người mang theo.',
        ],
      },
      {
        heading: 'Một xe 16 chỗ',
        paragraphs: [
          'Ford Transit 16 chỗ đủ ghế cho 16 người, khoang sau chứa khoảng mười vali cỡ vừa. Nếu đoàn đi trong ngày, hành lý gọn nhẹ và chặng đường dưới hai tiếng, đây là phương án hợp lý: một xe, một tài xế, một điểm hẹn.',
          'Vấn đề phát sinh khi mỗi người mang một vali lớn. Mười sáu vali lớn không thể xếp vừa khoang sau, và chất vali lên hàng ghế trống sẽ nhanh chóng biến một chuyến đi thoải mái thành ba tiếng ngồi chật chội.',
        ],
      },
      {
        heading: 'Hai xe D’Car',
        paragraphs: [
          'Hai chiếc D’Car, dù là Solati hay Transit, cho tổng cộng 18 đến 24 chỗ, nghĩa là đoàn 16 người ngồi rộng rãi mà vẫn còn ghế trống. Mỗi xe có khoang hành lý riêng, cộng lại dư sức chứa 16 vali lớn.',
          'Đổi lại là hai tài xế, hai xe và chi phí cao hơn. Với chặng ngắn, khoản chênh lệch này khó xứng đáng. Nhưng với chặng Đà Lạt bảy tiếng hay Phan Thiết bốn tiếng, ghế ngả sâu và trần cao là điều khách còn nhớ khi xuống xe.',
        ],
      },
      {
        heading: 'Cách chúng tôi tư vấn',
        list: [
          'Chặng dưới hai tiếng, hành lý gọn nhẹ: một xe 16 chỗ.',
          'Chặng dưới hai tiếng, mỗi người một vali lớn: một xe 16 chỗ và một xe nhỏ chở hành lý, hoặc hai xe D’Car.',
          'Chặng trên bốn tiếng: hầu như luôn là hai xe D’Car.',
          'Đoàn có khách VIP cần ngồi riêng: bố trí hai xe, trong đó một chiếc D’Car dành cho nhóm nhỏ.',
        ],
      },
      {
        paragraphs: [
          'Khi liên hệ đặt xe, Quý khách vui lòng cho biết cùng lúc số khách và số vali. Số vali mới là yếu tố quyết định, và cũng là con số khách hay quên báo.',
        ],
      },
    ],
    related: ['chon-xe-theo-so-vali', 'tan-son-nhat-ve-trung-tam-mat-bao-lau'],
    en: {
      slug: 'one-van-or-two-limousines-for-sixteen',
      title: 'Sixteen guests: one 16-seat van, or two D’Cars?',
      metaTitle: 'Sixteen guests: a 16-seat van or two D’Cars?',
      description:
        'Comparing a 16-seat van with two D’Car limousines for a group of sixteen: seats, luggage, cost and what a long drive actually feels like.',
      category: 'Choosing a car',
      lead: 'Same number of people, two completely different arrangements. The difference shows up in the third hour, not at the kerb.',
      sections: [
        {
          paragraphs: [
            'This is the question we field most often from company groups and from friends travelling together. On paper a 16-seat van holds sixteen people and costs noticeably less. In practice the answer depends on how long the drive is and how much everyone is carrying.',
          ],
        },
        {
          heading: 'One 16-seat van',
          paragraphs: [
            'The Ford Transit seats sixteen and the rear hold takes roughly ten medium cases. For a day trip with light luggage and under two hours on the road, this is the sensible answer: one car, one driver, one meeting point.',
            'It starts to fail when everyone has a large case. Sixteen large cases do not fit in the hold, and stacking them on spare seats is the quickest way to turn a comfortable trip into three cramped hours.',
          ],
        },
        {
          heading: 'Two D’Cars',
          paragraphs: [
            'Two D’Cars, either the Solati or the Transit conversion, give you between 18 and 24 seats, so sixteen people travel with room to spare. Each car has its own luggage hold, which between them handles sixteen large cases comfortably.',
            'The trade is two drivers, two cars and a higher price. On a short run that is hard to justify. On the seven hours to Da Lat, or four to Phan Thiet, the reclining seats and the headroom are what people remember when they get out.',
          ],
        },
        {
          heading: 'How we advise it',
          list: [
            'Under two hours with light luggage: one 16-seat van.',
            'Under two hours with a large case each: a 16-seat van plus a small car for the bags, or two D’Cars.',
            'Over four hours: two D’Cars, almost every time.',
            'A senior guest who needs to travel separately: two cars, with a D’Car for the smaller party.',
          ],
        },
        {
          paragraphs: [
            'When you call, give us the number of people and the number of cases in the same breath. The luggage is the number that decides it, and it is the one people forget.',
          ],
        },
      ],
    },
  },

  {
    slug: 'tan-son-nhat-ve-trung-tam-mat-bao-lau',
    title: 'Từ Tân Sơn Nhất về trung tâm thực sự mất bao lâu?',
    metaTitle: 'Tân Sơn Nhất về trung tâm mất bao lâu?',
    description:
      'Quãng đường và thời gian di chuyển thực tế từ sân bay Tân Sơn Nhất về Quận 1, Quận 2, Quận 7, Bình Thạnh và Thủ Đức, kèm các khung giờ nên tránh.',
    category: 'Sân bay',
    minutes: 3,
    lead:
      'Từ sân bay về Quận 1 chỉ tám cây số. Con số ấy chính xác nhưng ít giá trị, bởi điều thực sự quyết định là Quý khách hạ cánh lúc mấy giờ.',
    image: '/img/solati-cabin-airport.webp',
    imageAlt: 'Khoang khách Solati D’Car nhìn ra sân đỗ máy bay lúc hoàng hôn',
    sections: [
      {
        paragraphs: [
          'Dưới đây là quãng đường và thời gian di chuyển chúng tôi dùng để xếp lịch, được đo từ chính các chuyến xe đã chạy thay vì lấy từ bản đồ. Tất cả đều tính ngoài giờ cao điểm.',
        ],
      },
      {
        heading: 'Từ Tân Sơn Nhất đến',
        list: [
          'Quận 1: 8 km, khoảng 25 phút',
          'Bình Thạnh, khu Landmark 81: 10 km, khoảng 28 phút',
          'Thảo Điền, Quận 2: 12 km, khoảng 30 phút',
          'Quận 7, Phú Mỹ Hưng: 14 km, khoảng 35 phút',
          'Thủ Đức: 18 km, khoảng 42 phút',
        ],
      },
      {
        heading: 'Khung giờ khiến mọi con số thay đổi',
        paragraphs: [
          'Buổi chiều, khoảng từ 16 đến 19 giờ, đường Trường Sơn ra khỏi sân bay và các trục đường về trung tâm đều đông xe. Cùng chặng 8 km ấy có thể mất gần gấp đôi thời gian.',
          'Ngược lại, vào sáng sớm và sau 21 giờ, đường thông thoáng và thời gian thực tế thường còn nhanh hơn các con số trên.',
        ],
      },
      {
        heading: 'Nếu Quý khách có cuộc họp lúc 9 giờ sáng',
        paragraphs: [
          'Hạ cánh trước 7 giờ thì hoàn toàn kịp. Hạ cánh trong khoảng 7 đến 8 giờ vẫn kịp nhưng không còn thời gian dự phòng. Nếu hạ cánh sau 8 giờ, chúng tôi sẽ thẳng thắn khuyên Quý khách dời lịch họp.',
          'Đó cũng là lý do chúng tôi hỏi số hiệu chuyến bay thay vì giờ đón. Tài xế canh theo giờ hạ cánh thực tế, nên khi chuyến bay trễ, lịch đón tự điều chỉnh theo mà Quý khách không cần gọi báo.',
        ],
      },
    ],
    related: ['chon-xe-theo-so-vali', 'doan-16-khach-nen-di-xe-gi'],
    en: {
      slug: 'how-long-from-tan-son-nhat-to-the-centre',
      title: 'How long from Tan Son Nhat to the centre, honestly',
      metaTitle: 'How long from Tan Son Nhat to the centre?',
      description:
        'Real distances and drive times from Tan Son Nhat airport to District 1, District 2, District 7, Binh Thanh and Thu Duc, and the hours to avoid.',
      category: 'Airport',
      lead: 'Eight kilometres from the airport to District 1. That figure is accurate and almost useless, because what decides the trip is what time you land.',
      sections: [
        {
          paragraphs: [
            'These are the distances and times we schedule against, taken from trips we have actually driven rather than from a map. All of them assume you are outside the peak.',
          ],
        },
        {
          heading: 'From Tan Son Nhat to',
          list: [
            'District 1: 8 km, about 25 minutes',
            'Binh Thanh, around Landmark 81: 10 km, about 28 minutes',
            'Thao Dien, District 2: 12 km, about 30 minutes',
            'District 7, Phu My Hung: 14 km, about 35 minutes',
            'Thu Duc: 18 km, about 42 minutes',
          ],
        },
        {
          heading: 'The hours that ruin the arithmetic',
          paragraphs: [
            'Between roughly four and seven in the afternoon, Truong Son out of the airport and every route into the centre is busy. That same eight kilometres can take close to twice as long.',
            'Early morning and after nine at night are the opposite. The road is clear and the figures above have room in them.',
          ],
        },
        {
          heading: 'If you have a nine o’clock meeting',
          paragraphs: [
            'Landing before seven gives you room. Landing between seven and eight still works, but leaves nothing spare if anything goes wrong. Landing after eight, we will tell you plainly to move the meeting.',
            'This is also why we ask for the flight number rather than a pickup time. The chauffeur works from the actual landing time, so when the plane is late the schedule moves on its own and you do not have to call.',
          ],
        },
      ],
    },
  },

  {
    slug: 'chon-xe-theo-so-vali',
    title: 'Chọn xe theo số vali, không phải theo số ghế',
    metaTitle: 'Chọn xe theo số vali, không phải số ghế',
    description:
      'Sức chứa hành lý thực tế của từng dòng xe HTH: BMW 5 Series, Kia Carnival, D’Car Transit, D’Car Solati, Transit 16 chỗ và Universe 45 chỗ.',
    category: 'Chọn xe',
    minutes: 3,
    lead:
      'Hầu hết các trường hợp phải đổi xe vào phút chót đều có chung một nguyên nhân: đủ ghế nhưng thiếu chỗ để hành lý.',
    image: '/img/solati-luggage.webp',
    imageAlt: 'Khoang hành lý phía sau Solati D’Car xếp năm vali nhôm và hai túi xách',
    sections: [
      {
        paragraphs: [
          'Khi đặt xe, hầu hết khách hàng chỉ báo số người, rất ít người nhắc đến số vali. Thế nhưng bốn khách đi công tác ba ngày và bốn khách ra sân bay với hành lý ký gửi là hai bài toán khác nhau, dù cùng cần bốn ghế.',
        ],
      },
      {
        heading: 'Sức chứa thực tế',
        list: [
          'BMW 5 Series: 3 khách, 2 vali lớn',
          'Kia Carnival: 6 khách, 4 vali lớn',
          'Ford Transit D’Car: 9 đến 11 khách, cốp sâu, vừa bốn bộ gậy golf',
          'Hyundai Solati D’Car: 9 đến 12 khách, khoang hành lý riêng, 5 vali lớn và túi xách',
          'Ford Transit 16 chỗ: 16 khách, khoảng 10 vali cỡ vừa',
          'Hyundai Universe 45 chỗ: 45 đến 47 khách, khoang hành lý dưới sàn',
        ],
      },
      {
        heading: 'Một số trường hợp thường gặp',
        paragraphs: [
          'Bốn người ra sân bay với bốn vali lớn: Carnival vừa đủ, sedan thì không. Đây là nhầm lẫn phổ biến nhất.',
          'Đoàn chơi golf: túi gậy cần chiều sâu hơn là diện tích. Cốp sau Transit D’Car xếp đứng được bốn bộ mà không phải gập ghế.',
          'Đoàn đi nhiều ngày: nên cộng thêm khoảng một phần ba so với ước tính ban đầu, vì hiếm ai mang ít hành lý hơn dự tính cho một chuyến ba ngày.',
        ],
      },
      {
        paragraphs: [
          'Muốn chọn đúng xe, Quý khách cho biết cùng lúc số khách và số vali. Nếu các con số không phù hợp với dòng xe Quý khách định đặt, điều phối viên sẽ báo ngay, kể cả khi phương án phù hợp hơn là một chiếc xe rẻ hơn.',
        ],
      },
    ],
    related: ['doan-16-khach-nen-di-xe-gi', 'tan-son-nhat-ve-trung-tam-mat-bao-lau'],
    en: {
      slug: 'choose-a-car-by-luggage',
      title: 'Choose the car by luggage, not by seats',
      metaTitle: 'Choose the car by luggage, not by seats',
      description:
        'Real luggage capacity for every HTH vehicle: BMW 5 Series, Kia Carnival, Transit D’Car, Solati D’Car, the 16-seat Transit and the 45-seat Universe.',
      category: 'Choosing a car',
      lead: 'Nearly every last-minute change of car starts in the same place: enough seats, not enough boot.',
      sections: [
        {
          paragraphs: [
            'When people book, they tell us how many passengers. Very few mention the cases. But four people on a three-day trip and four people heading to the airport with checked baggage are two different problems, even though both need four seats.',
          ],
        },
        {
          heading: 'What actually fits',
          list: [
            'BMW 5 Series: 3 passengers, 2 large cases',
            'Kia Carnival: 6 passengers, 4 large cases',
            'Ford Transit D’Car: 9 to 11 passengers, a deep hold that takes four golf bags',
            'Hyundai Solati D’Car: 9 to 12 passengers, a separate rear hold for 5 large cases and soft bags',
            'Ford Transit 16-seat: 16 passengers, roughly 10 medium cases',
            'Hyundai Universe 45-seat: 45 to 47 passengers, under-floor luggage hold',
          ],
        },
        {
          heading: 'A few cases we see often',
          paragraphs: [
            'Four people to the airport with four large cases: the Carnival just about does it, a sedan does not. This is the most common mistake.',
            'Golf parties: bags need depth rather than floor area. The rear hold of the Transit D’Car takes four sets standing, without folding a seat.',
            'Multi-day groups: add about a third to whatever you first estimated. Nobody has ever brought less than they expected on a three-day trip.',
          ],
        },
        {
          paragraphs: [
            'The fastest way to get this right is to give the passenger count and the case count together. If the numbers do not match the car you had in mind, the coordinator will say so straight away, including when the answer is a cheaper car.',
          ],
        },
      ],
    },
  },
  {
    slug: 'di-vung-tau-trong-ngay-lich-trinh-mau',
    title: 'Đi Vũng Tàu trong ngày: lịch trình mẫu từ 6 giờ sáng',
    metaTitle: 'Đi Vũng Tàu trong ngày bằng xe riêng: lịch trình mẫu',
    description:
      'Lịch trình đi Vũng Tàu và về trong ngày bằng xe có tài xế: giờ khởi hành, giờ về, chọn xe theo số người và giá trọn gói đã gồm những gì.',
    category: 'Tuyến đường',
    minutes: 4,
    published: '2026-12-17',
    lead:
      'Rời thành phố lúc 6 giờ sáng thì tới biển trước 9 giờ, và khoảng 7 giờ tối đã về lại thành phố. Một ngày như vậy vẫn đủ cho bãi biển, bữa trưa và một vòng Núi Nhỏ, miễn là giờ đi và giờ về được chốt từ trước.',
    image: '/img/carnival-hotel.webp',
    imageAlt: 'Kia Carnival đỗ trước lối vào khách sạn',
    sections: [
      {
        paragraphs: [
          'Quãng đường Sài Gòn – Vũng Tàu dài 125 km tính từ trung tâm Quận 1. Ngoài giờ cao điểm, xe chạy khoảng 2 giờ 15 phút. Đây là tuyến HTH chạy nhiều nhất, và khung giờ dưới đây cũng là lịch mà phần lớn khách đi tuyến này lựa chọn.',
        ],
      },
      {
        heading: 'Lịch trình mẫu',
        list: [
          '6 giờ: xe đón tại nhà hoặc khách sạn. Nếu đoàn ở hai, ba địa chỉ, tài xế đón lần lượt rồi mới ra cao tốc.',
          'Khoảng 8 giờ 30: tới Vũng Tàu. Buổi sáng trời còn mát, hợp để tắm biển Bãi Sau hoặc leo lên Núi Nhỏ.',
          '11 giờ 30: ăn trưa. Bánh khọt là món riêng của Vũng Tàu, đáng để dành cho nó một bữa.',
          '13 giờ 30 đến 16 giờ: nghỉ trưa, dạo Bãi Trước, ghé Bạch Dinh hoặc ngọn hải đăng.',
          '16 giờ 30: lên xe về, khoảng 19 giờ tới thành phố.',
        ],
      },
      {
        paragraphs: [
          'Gói trong ngày đã gồm thời gian chờ. Tài xế đỗ xe gần nơi Quý khách nghỉ và quay lại ngay khi được gọi, nên đoàn muốn ở bãi biển lâu hơn hay bỏ bớt một điểm thì chỉ cần báo tài xế.',
        ],
      },
      {
        heading: 'Giờ về khó tính hơn giờ đi',
        paragraphs: [
          'Đi từ sáng sớm thì đường thường thưa. Chiều về mới khó đoán, nhất là chiều Chủ nhật và ngày cuối của kỳ nghỉ lễ, khi xe từ biển cùng lúc đổ về thành phố. Nếu sáng hôm sau Quý khách có việc sớm, nên rời Vũng Tàu trước 16 giờ.',
          'Đường đi cũng đang thay đổi. Cao tốc Biên Hòa – Vũng Tàu đã thông tuyến chính từ tháng 5/2026, còn quy định cho từng loại xe vẫn đang được điều chỉnh. Tài xế sẽ chọn đường theo loại xe của đoàn và tình hình hôm đó.',
        ],
      },
      {
        heading: 'Chọn xe theo số người',
        list: [
          'Hai, ba người: BMW 5 Series, chở 3 khách và 2 vali lớn.',
          'Bốn đến sáu người: Kia Carnival, chở 6 khách và 4 vali lớn.',
          'Từ sáu người trở lên: Solati D’Car (9 đến 12 khách) hoặc Ford Transit D’Car (9 đến 11 khách). Phần lớn đoàn đông đi tuyến này chọn D’Car.',
          'Đoàn đông hơn nữa: xe 45 chỗ Hyundai Universe.',
        ],
      },
      {
        heading: 'Giá trọn gói gồm những gì',
        paragraphs: [
          'Theo bảng giá tháng 12/2026, gói đi về Vũng Tàu trong ngày là 3.800.000 đồng với Kia Carnival, 4.000.000 đồng với Ford Transit D’Car, 4.600.000 đồng với Solati D’Car, 4.900.000 đồng với BMW 5 Series và 5.600.000 đồng với xe 45 chỗ.',
          'Giá tính cho cả xe, không tính theo đầu người, và đã gồm tài xế, nhiên liệu, phí cầu đường và bảo hiểm hành khách. Nếu muốn ở lại một đêm, Quý khách chọn gói 2 ngày 1 đêm; xe và tài xế lưu lại cùng đoàn.',
          'Khi đặt xe, Quý khách cho biết số người, số vali, các địa chỉ đón và giờ muốn rời Vũng Tàu.',
        ],
      },
    ],
    related: ['gia-dinh-6-nguoi-carnival-hay-solati', 'doan-16-khach-nen-di-xe-gi'],
    routes: ['sai-gon-di-vung-tau', 'sai-gon-di-ho-tram'],
    vehicles: ['kia-carnival', 'hyundai-solati-dcar-limousine'],
    en: {
      slug: 'vung-tau-day-trip-sample-itinerary',
      title: 'Vung Tau in a day: a sample itinerary from 6 a.m.',
      metaTitle: 'Vung Tau day trip by private car: a sample itinerary',
      description:
        'A day trip from Ho Chi Minh City to Vung Tau with a driver: when to leave, when to head back, which car for how many people, and what the price covers.',
      category: 'Routes',
      lead:
        'Leave the city at six and you reach the sea before nine, then you are back in town around seven in the evening. That still leaves time for the beach, a long lunch and the walk up Small Mountain, as long as the departure and return times are settled beforehand.',
      sections: [
        {
          paragraphs: [
            'Vung Tau is 125 km from District 1. Outside peak hours the drive takes about 2 hours 15 minutes. It is the route we drive most, and the timings below are the ones most of our guests on this route end up choosing.',
          ],
        },
        {
          heading: 'A sample day',
          list: [
            '6:00: pickup at your home or hotel. If the group is spread over two or three addresses, the driver collects everyone before joining the expressway.',
            'Around 8:30: arrive in Vung Tau. The morning is the cool part of the day, good for a swim at Back Beach or the climb up Small Mountain.',
            '11:30: lunch. Banh khot, small crisp rice cakes with shrimp, is the dish Vung Tau is known for.',
            '13:30 to 16:00: rest, walk Front Beach, visit the White Palace or the lighthouse.',
            '16:30: head back, reaching the city around 19:00.',
          ],
        },
        {
          paragraphs: [
            'The day rate includes waiting time. The driver parks near wherever you are and comes back as soon as you call, so staying longer at the beach or skipping a stop is just a matter of telling the driver.',
          ],
        },
        {
          heading: 'The trip back is the part to plan',
          paragraphs: [
            'Early mornings are usually clear. The return is harder to predict, especially on Sunday afternoons and the last day of a public holiday, when everyone at the coast drives back at once. If you have an early start the next day, leave Vung Tau before 16:00.',
            'The road itself is changing. The main line of the Bien Hoa to Vung Tau expressway opened in May 2026, and the rules for different vehicle sizes are still being adjusted. Your driver picks the route that suits your vehicle and the traffic on the day.',
          ],
        },
        {
          heading: 'Which car for how many people',
          list: [
            'Two or three people: BMW 5 Series, 3 passengers and 2 large cases.',
            'Four to six: Kia Carnival, 6 passengers and 4 large cases.',
            'Six or more: Solati D’Car (9 to 12 passengers) or Ford Transit D’Car (9 to 11). Most larger groups on this route take a D’Car.',
            'Bigger groups: the 45-seat Hyundai Universe coach.',
          ],
        },
        {
          heading: 'What the price covers',
          paragraphs: [
            'On our December 2026 rates, a Vung Tau day trip costs 3,800,000 dong in a Kia Carnival, 4,000,000 in a Ford Transit D’Car, 4,600,000 in a Solati D’Car, 4,900,000 in a BMW 5 Series and 5,600,000 in the 45-seat coach.',
            'That is the price for the whole car, not per person, and it includes the driver, fuel, tolls and passenger insurance. If you would rather stay the night, the two-day rate keeps the car and driver with you.',
            'When you book, tell us how many people, how many cases, every pickup address and what time you want to leave Vung Tau.',
          ],
        },
      ],
    },
  },
  {
    slug: 'di-da-lat-cung-ong-ba-va-tre-nho',
    title: 'Đi Đà Lạt cùng ông bà và trẻ nhỏ: bảy tiếng đường sao cho nhẹ',
    metaTitle: 'Đi Đà Lạt cùng người lớn tuổi và trẻ nhỏ bằng xe riêng',
    description:
      'Kinh nghiệm đi Sài Gòn – Đà Lạt bằng xe riêng khi có người lớn tuổi và trẻ nhỏ: giờ khởi hành, chỗ ngồi qua đèo Bảo Lộc, điểm dừng nghỉ và đồ cần mang.',
    category: 'Tuyến đường',
    minutes: 5,
    published: '2026-12-17',
    lead:
      'Quãng đường 305 km, khoảng bảy tiếng kể cả hai lần dừng nghỉ. Người khỏe đi một mạch còn thấy mệt; nhà có ông bà và con nhỏ thì nên tính trước giờ đi, chỗ ngồi và chỗ dừng.',
    image: '/img/solati-cabin.webp',
    imageAlt: 'Khoang khách Hyundai Solati D’Car với ghế da ngả sâu',
    sections: [
      {
        heading: 'Đi ban ngày, khởi hành sớm',
        paragraphs: [
          'Nhiều đoàn đi đêm, khởi hành khoảng 22 giờ để sáng sớm có mặt ở Đà Lạt. Cách này hợp với người trẻ, ngủ được trên xe. Với ông bà và trẻ nhỏ, chúng tôi khuyên đi ban ngày: rời thành phố khoảng 6 giờ sáng thì đầu giờ chiều tới nơi, kịp nhận phòng và nghỉ ngơi trước khi trời trở lạnh.',
        ],
      },
      {
        heading: 'Chỗ ngồi khi qua đèo Bảo Lộc',
        paragraphs: [
          'Đèo Bảo Lộc là đoạn chậm nhất của tuyến, cũng là đoạn dễ say xe nhất. Người hay say nên ngồi hàng ghế đầu, nhìn thẳng ra đường phía trước và đừng xem điện thoại khi xe đang vào cua. Hàng ghế cuối lắc nhiều nhất, nên để cho người không say xe hoặc để đồ.',
          'Quý khách cứ báo tài xế chạy chậm lại ở các khúc cua. Tài xế tuyến này đã quen đường đèo và quen cả việc khách nhờ như thế.',
          'Nếu trong nhà có người hay say xe, nên hỏi bác sĩ hoặc dược sĩ về thuốc chống say trước chuyến đi, vì có loại phải uống trước khi lên xe một khoảng thời gian mới có tác dụng.',
        ],
      },
      {
        heading: 'Dừng nghỉ theo sức của người lớn tuổi',
        paragraphs: [
          'Lịch thường lệ có hai điểm dừng: ở Dầu Giây và trước khi lên đèo. Với người lớn tuổi, hai lần có thể chưa đủ. Quý khách báo khi đặt xe để chúng tôi đưa thêm điểm dừng vào lịch, mỗi lần đủ để đi vệ sinh và đứng dậy đi lại cho đỡ mỏi chân. Dừng nhiều hơn thì chuyến đi dài hơn bảy tiếng một chút, đổi lại cả nhà đến nơi còn sức.',
          'Gia đình ba thế hệ không muốn ngồi xe cả ngày có thể đề nghị chia đôi chặng, nghỉ một đêm ở Bảo Lộc rồi sáng hôm sau đi tiếp. Lịch nhiều ngày được báo giá riêng, trong đó ghi rõ chi phí ăn nghỉ của tài xế.',
        ],
      },
      {
        heading: 'Chọn xe',
        paragraphs: [
          'Trên chặng bảy tiếng, D’Car là xe khách đi Đà Lạt chọn nhiều nhất: ghế ngả sâu, trần cao, đứng thẳng người được trong khoang. Với người lớn tuổi, lên xuống dễ và đứng dậy duỗi lưng được giữa đường cũng quan trọng như chiếc ghế.',
          'Solati D’Car chở 9 đến 12 khách, khoang hành lý riêng phía sau chứa 5 vali lớn. Nhà sáu người trở xuống có thể đi Kia Carnival, xe có cửa trượt điện và hai ghế rời ở hàng thứ hai, nhưng cốp chỉ chứa 4 vali lớn.',
        ],
      },
      {
        heading: 'Đồ nên để trong khoang khách',
        list: [
          'Thuốc uống hằng ngày của ông bà, để trong túi xách tay chứ đừng xếp vào vali.',
          'Áo ấm cho cả nhà. Đà Lạt ở độ cao khoảng 1.500 m, lạnh hơn Sài Gòn rõ rệt, nhất là về đêm.',
          'Đồ ăn nhẹ, nước uống, túi nôn và khăn ướt cho trẻ.',
          'Ghế ngồi ô tô của bé, nếu gia đình đang dùng. Quý khách báo trước khi đặt xe để chúng tôi xếp chỗ phù hợp.',
        ],
      },
      {
        heading: 'Giá',
        paragraphs: [
          'Theo bảng giá tháng 12/2026, một chiều Sài Gòn – Đà Lạt là 5.500.000 đồng với Kia Carnival, 6.000.000 đồng với Ford Transit D’Car và 6.800.000 đồng với Solati D’Car. Giá tính cho cả xe, đã gồm tài xế, nhiên liệu, phí cầu đường và bảo hiểm hành khách. Nếu muốn xe ở lại đưa cả nhà đi trong Đà Lạt, Quý khách chọn gói 2 ngày 1 đêm hoặc 3 ngày 2 đêm.',
        ],
      },
    ],
    related: ['sai-gon-da-lat-xe-rieng-hay-xe-giuong-nam', 'gia-dinh-6-nguoi-carnival-hay-solati'],
    routes: ['sai-gon-di-da-lat'],
    vehicles: ['hyundai-solati-dcar-limousine', 'kia-carnival'],
    en: {
      slug: 'da-lat-with-grandparents-and-children',
      title: 'Da Lat with grandparents and small children: making seven hours easier',
      metaTitle: 'Saigon to Da Lat by private car with elderly parents and kids',
      description:
        'Driving from Ho Chi Minh City to Da Lat with older relatives and young children: when to leave, where to sit over the Bao Loc pass, rest stops and what to keep in the cabin.',
      category: 'Routes',
      lead:
        'It is 305 km and about seven hours, two rest stops included. That is tiring even for fit adults. With grandparents and small children in the car, it pays to plan the departure time, the seating and the stops in advance.',
      sections: [
        {
          heading: 'Go by day, and start early',
          paragraphs: [
            'Plenty of groups drive overnight, leaving around 22:00 and arriving in Da Lat at dawn. That works for younger travellers who can sleep in a car. With grandparents and children we recommend daylight: leave the city around 6:00 and you arrive in the early afternoon, with time to check in and rest before the evening cold sets in.',
          ],
        },
        {
          heading: 'Where to sit for the Bao Loc pass',
          paragraphs: [
            'The Bao Loc pass is the slowest part of the drive and the part most likely to make someone carsick. Anyone prone to it should sit in the front row, look out at the road ahead and leave the phone alone on the bends. The back row moves the most, so give it to the people who never get sick, or to the bags.',
            'Ask the driver to take the bends more slowly. Our drivers on this route know the pass well and are used to the request.',
            'If someone in the family suffers from motion sickness, talk to a doctor or pharmacist about medication before the trip. Some kinds only work if taken a while before you set off.',
          ],
        },
        {
          heading: 'Stops that suit older passengers',
          paragraphs: [
            'The usual plan has two stops, at Dau Giay and before the pass. For older passengers that may not be enough. Tell us when you book and we will add stops, each long enough for the toilet and a short walk to loosen stiff legs. More stops make the trip a little longer than seven hours, and everyone arrives in better shape.',
            'A three-generation family that would rather not spend a whole day in the car can ask to split the trip, staying a night in Bao Loc and carrying on the next morning. Multi-day trips are quoted separately, with the driver’s meals and lodging listed in the quote.',
          ],
        },
        {
          heading: 'Choosing the car',
          paragraphs: [
            'For seven hours, the D’Car is what most of our Da Lat guests choose: deep-reclining seats and a roof high enough to stand up straight. For older passengers, getting in and out easily and being able to stand and stretch matters as much as the seat.',
            'The Solati D’Car takes 9 to 12 passengers and has a separate rear hold for five large cases. A family of six or fewer can go in a Kia Carnival, which has power sliding doors and two captain seats in the second row, but its boot takes only four large cases.',
          ],
        },
        {
          heading: 'What to keep in the cabin',
          list: [
            'Daily medication for the grandparents, in a hand bag rather than a suitcase.',
            'Warm layers for everyone. Da Lat sits at around 1,500 m and is much cooler than Saigon, particularly at night.',
            'Snacks, water, sick bags and wet wipes for the children.',
            'Your child’s car seat if you use one. Mention it when you book so we can plan the seating.',
          ],
        },
        {
          heading: 'Price',
          paragraphs: [
            'On our December 2026 rates, one way from Saigon to Da Lat costs 5,500,000 dong in a Kia Carnival, 6,000,000 in a Ford Transit D’Car and 6,800,000 in a Solati D’Car. That is for the whole car and includes the driver, fuel, tolls and passenger insurance. If you want the car to stay and drive the family around Da Lat, choose the two-day or three-day rate.',
          ],
        },
      ],
    },
  },
  {
    slug: 'sai-gon-da-lat-xe-rieng-hay-xe-giuong-nam',
    title: 'Sài Gòn – Đà Lạt: thuê xe riêng hay đi xe giường nằm?',
    metaTitle: 'Sài Gòn đi Đà Lạt: thuê xe riêng hay xe giường nằm?',
    description:
      'So sánh thuê xe riêng có tài xế với xe giường nằm tuyến Sài Gòn – Đà Lạt: giá cho cả nhóm, giờ đi, điểm đón, hành lý, và khi nào đi xe khách hợp lý hơn.',
    category: 'Tuyến đường',
    minutes: 4,
    published: '2026-12-17',
    lead:
      'Với một hai người, xe giường nằm rẻ hơn thuê xe riêng nhiều lần. Từ năm, sáu người trở lên, khoảng cách về tiền thu hẹp lại, còn khác biệt về giờ giấc và sự tiện lợi thì vẫn còn nguyên.',
    image: '/img/solati-cabin-sunset.webp',
    imageAlt: 'Khoang khách D’Car nhìn ra hoàng hôn trên đường đi tỉnh',
    sections: [
      {
        heading: 'Xe giường nằm',
        paragraphs: [
          'Tuyến Sài Gòn – Đà Lạt có nhiều nhà xe chạy, phần lớn là chuyến đêm, mất khoảng 6 đến 8 tiếng. Theo giá các nhà xe công bố cuối năm 2026, vé dao động từ khoảng 260.000 đồng cho giường thường đến khoảng 850.000 đồng cho loại phòng riêng có nhà vệ sinh trên xe. Dịp lễ, Tết giá thường thay đổi.',
          'Quý khách đi theo giờ chạy của nhà xe, lên xe ở văn phòng hoặc điểm đón của nhà xe. Nhiều nhà xe có xe trung chuyển, nhưng vẫn theo lịch chung của cả chuyến.',
        ],
      },
      {
        heading: 'Xe riêng',
        paragraphs: [
          'Xe riêng đón ở cửa nhà và trả ở cửa khách sạn. Giờ đi do Quý khách chọn, muốn dừng ở đâu thì dừng, và trên xe chỉ có người và hành lý của đoàn mình. Chặng đường mất khoảng 7 tiếng, đã tính hai lần nghỉ.',
          'Giá tính cho cả xe. Theo bảng giá tháng 12/2026, một chiều Sài Gòn – Đà Lạt là 5.500.000 đồng với Kia Carnival (6 khách), 6.000.000 đồng với Ford Transit D’Car (9 đến 11 khách) và 6.800.000 đồng với Solati D’Car (9 đến 12 khách).',
        ],
      },
      {
        heading: 'Đặt hai phép tính cạnh nhau',
        list: [
          'Hai người: vé xe giường nằm khoảng 520.000 đến 1.700.000 đồng cho cả hai. Thuê xe riêng đắt hơn nhiều lần; nếu không có lý do riêng, đi xe khách hợp lý hơn.',
          'Sáu người: vé xe khoảng 1.560.000 đến 5.100.000 đồng. Kia Carnival một chiều 5.500.000 đồng, gần bằng sáu vé phòng riêng loại đắt nhất.',
          'Mười người: vé xe khoảng 2.600.000 đến 8.500.000 đồng. Ford Transit D’Car một chiều 6.000.000 đồng, nằm trong khoảng đó.',
        ],
      },
      {
        paragraphs: [
          'Các con số trên chưa tính tiền taxi từ nhà ra bến và từ bến về khách sạn. Đi xe riêng thì không có hai khoản này.',
        ],
      },
      {
        heading: 'Khi nào nên chọn xe riêng',
        list: [
          'Đi cùng người lớn tuổi hoặc trẻ nhỏ, cần dừng nghỉ theo sức của cả nhà.',
          'Muốn đi ban ngày và ghé vài điểm trên đường.',
          'Mang nhiều hành lý, xe đẩy em bé hoặc đồ cồng kềnh.',
          'Cần xe ở lại Đà Lạt để đi lại trong những ngày lưu trú. Khi đó Quý khách chọn gói 2 ngày 1 đêm hoặc 3 ngày 2 đêm.',
        ],
      },
      {
        paragraphs: [
          'Nếu chỉ đi một hai người, hành lý gọn và ngủ được trên xe, xe giường nằm là lựa chọn hợp lý.',
        ],
      },
    ],
    related: ['di-da-lat-cung-ong-ba-va-tre-nho', 'doan-16-khach-nen-di-xe-gi'],
    routes: ['sai-gon-di-da-lat'],
    vehicles: ['kia-carnival', 'ford-transit-dcar-limousine'],
    en: {
      slug: 'saigon-to-da-lat-private-car-or-sleeper-bus',
      title: 'Saigon to Da Lat: private car or sleeper bus?',
      metaTitle: 'Saigon to Da Lat: private car with driver or sleeper bus?',
      description:
        'An honest comparison of a private car with driver and the sleeper bus from Ho Chi Minh City to Da Lat: cost for the whole group, timing, pickup, luggage, and when the bus makes more sense.',
      category: 'Routes',
      lead:
        'For one or two people, the sleeper bus costs a fraction of a private car. From five or six people up, the gap in price narrows a lot, while the difference in timing and convenience stays the same.',
      sections: [
        {
          heading: 'The sleeper bus',
          paragraphs: [
            'Many companies run sleeper buses to Da Lat, mostly overnight, taking 6 to 8 hours. On the fares operators published in late 2026, a ticket runs from about 260,000 dong for a standard berth to about 850,000 for a private cabin on a bus with a toilet. Fares change around public holidays and Tet.',
            'You travel on the company’s timetable and board at its office or pickup point. Many operators run a shuttle to the bus, but it still works to the schedule of the whole coach.',
          ],
        },
        {
          heading: 'A private car',
          paragraphs: [
            'A private car collects you at your door and drops you at your hotel. You choose when to leave and where to stop, and the only people and bags on board are your own. The drive takes about 7 hours with two rest stops.',
            'The price is per car. On our December 2026 rates, one way to Da Lat costs 5,500,000 dong in a Kia Carnival (6 passengers), 6,000,000 in a Ford Transit D’Car (9 to 11) and 6,800,000 in a Solati D’Car (9 to 12).',
          ],
        },
        {
          heading: 'The two sums side by side',
          list: [
            'Two people: bus tickets come to about 520,000 to 1,700,000 dong for both. A private car costs several times more, and unless you have a particular reason, the bus is the sensible choice.',
            'Six people: tickets come to about 1,560,000 to 5,100,000 dong. A Kia Carnival one way is 5,500,000, close to six of the most expensive cabin tickets.',
            'Ten people: tickets come to about 2,600,000 to 8,500,000 dong. A Ford Transit D’Car one way is 6,000,000, inside that range.',
          ],
        },
        {
          paragraphs: [
            'None of these figures include taxis from home to the bus office and from the bus station to your hotel. With a private car those two fares disappear.',
          ],
        },
        {
          heading: 'When a private car makes sense',
          list: [
            'You are travelling with older relatives or small children and need to stop when they need to.',
            'You want to travel by day and see a few places on the way.',
            'You have a lot of luggage, a pushchair or anything bulky.',
            'You want the car in Da Lat for the days you are there. In that case, choose the two-day or three-day rate.',
          ],
        },
        {
          paragraphs: [
            'If it is just one or two of you, travelling light and able to sleep on the road, the sleeper bus is a perfectly good choice.',
          ],
        },
      ],
    },
  },
  {
    slug: 'the-bluffs-ho-tram-tinh-gio-don-theo-gio-tee-off',
    title: 'Đánh golf ở The Bluffs Hồ Tràm: tính giờ đón theo giờ tee-off',
    metaTitle: 'The Bluffs Hồ Tràm: mấy giờ xe đón để kịp tee-off?',
    description:
      'Cách tính giờ xe đón từ Sài Gòn để kịp tee-off ở sân golf The Bluffs Hồ Tràm: 130 km, khoảng 2 giờ 30 phút, và xe nào xếp vừa bốn bộ gậy.',
    category: 'Golf',
    minutes: 3,
    published: '2026-12-17',
    lead:
      'Quý khách chỉ cần báo giờ tee-off. Từ giờ đó, chúng tôi tính ngược ra giờ xe đến đón, và với phần lớn các nhóm, giờ rời thành phố rơi vào khoảng 4 giờ sáng.',
    image: '/img/transit-dcar-golf.webp',
    imageAlt: 'Bốn bộ gậy golf xếp trong cốp sau xe Ford Transit D’Car của HTH',
    sections: [
      {
        heading: 'Cách tính',
        paragraphs: [
          'The Bluffs là sân 18 lỗ do Greg Norman thiết kế, nằm trên đồi cát sát biển Hồ Tràm. Từ trung tâm Quận 1 tới đây khoảng 130 km. Ngoài giờ cao điểm, xe chạy khoảng 2 giờ 30 phút; khởi hành từ 4 đến 5 giờ sáng thì đường gần như vắng xe.',
          'Tới sân, golfer còn cần thời gian làm thủ tục, thay giày, khởi động và ra sân tập, nên tới nơi trước giờ tee-off chừng một tiếng là vừa.',
        ],
        list: [
          'Tee-off 6 giờ 30: tới sân khoảng 5 giờ 30, xe đón khoảng 3 giờ.',
          'Tee-off 7 giờ 30: tới sân khoảng 6 giờ 30, xe đón khoảng 4 giờ.',
          'Tee-off 9 giờ: tới sân khoảng 8 giờ, xe đón khoảng 5 giờ 30. Khởi hành càng muộn thì càng phải trừ hao thời gian ra khỏi thành phố.',
        ],
      },
      {
        paragraphs: [
          'Các mốc trên tính từ trung tâm. Nếu đón ở Thủ Đức, Quận 7 hoặc nhiều địa chỉ khác nhau, điều phối viên sẽ chốt giờ cụ thể khi nhận đặt xe.',
        ],
      },
      {
        heading: 'Bốn bộ gậy, một chiếc Transit D’Car',
        paragraphs: [
          'Ford Transit D’Car là xe các nhóm golf chọn nhiều nhất cho tuyến này: cốp sau đủ sâu để xếp đứng bốn bộ gậy mà không phải gập ghế, khoang khách chở 9 đến 11 người. Nhóm mang hơn bốn bộ gậy thì báo trước để chúng tôi đổi xe lớn hơn hoặc thêm xe.',
          'Nhóm nhỏ muốn đi BMW 5 Series nên báo số túi gậy khi đặt xe để điều phối viên xem cốp có xếp vừa không.',
        ],
      },
      {
        heading: 'Đi thẳng từ sân bay',
        paragraphs: [
          'Khách bay vào Tân Sơn Nhất có thể đi thẳng tới Hồ Tràm mà không ghé thành phố. Quý khách gửi số hiệu chuyến bay, tài xế đón ở cửa ra. Các resort dọc Hồ Tràm cách nhau vài cây số, nên Quý khách cho biết tên resort để tài xế đưa đến tận nơi.',
        ],
      },
      {
        heading: 'Giá',
        paragraphs: [
          'Theo bảng giá tháng 12/2026, gói một ngày Sài Gòn – sân The Bluffs là 3.800.000 đồng với Ford Transit D’Car hoặc Kia Carnival, 4.400.000 đồng với Solati D’Car và 5.000.000 đồng với BMW 5 Series. Giá tính cho cả xe, đã gồm tài xế, nhiên liệu, phí cầu đường và bảo hiểm hành khách.',
        ],
      },
    ],
    related: ['chon-xe-theo-so-vali', 'di-vung-tau-trong-ngay-lich-trinh-mau'],
    routes: ['sai-gon-di-ho-tram'],
    vehicles: ['ford-transit-dcar-limousine', 'bmw-520i'],
    en: {
      slug: 'the-bluffs-ho-tram-pickup-time-from-tee-time',
      title: 'Golf at The Bluffs Ho Tram: working out the pickup from your tee time',
      metaTitle: 'The Bluffs Ho Tram: what time to leave Saigon for your tee time',
      description:
        'How to time a pickup from Ho Chi Minh City for a tee time at The Bluffs Ho Tram: 130 km, about 2 hours 30 minutes, and which car takes four golf bags.',
      category: 'Golf',
      lead:
        'Give us your tee time and we work backwards to the pickup. For most groups that means leaving the city at around four in the morning.',
      sections: [
        {
          heading: 'How we work it out',
          paragraphs: [
            'The Bluffs is an 18-hole Greg Norman design set on the sand dunes above the beach at Ho Tram. It is about 130 km from District 1. Outside peak hours the drive takes about 2 hours 30 minutes, and if you leave between four and five in the morning the road is almost empty.',
            'Once there, you need time to check in, change shoes and warm up on the range, so arriving about an hour before the tee time is right.',
          ],
          list: [
            'Tee time 6:30: arrive around 5:30, pickup around 3:00.',
            'Tee time 7:30: arrive around 6:30, pickup around 4:00.',
            'Tee time 9:00: arrive around 8:00, pickup around 5:30. The later you leave, the more time you need to allow for getting out of the city.',
          ],
        },
        {
          paragraphs: [
            'These times assume a pickup in the centre. If you are staying in Thu Duc or District 7, or the group is at several addresses, the coordinator confirms the exact time when you book.',
          ],
        },
        {
          heading: 'Four golf bags, one Transit D’Car',
          paragraphs: [
            'The Ford Transit D’Car is what most golf groups take on this route. Its rear hold is deep enough for four bags standing upright without folding a seat, and the cabin seats 9 to 11. If you are bringing more than four bags, tell us and we will send a bigger vehicle or a second car.',
            'If a smaller group would like the BMW 5 Series, tell us how many bags when you book so the coordinator can check they fit in the boot.',
          ],
        },
        {
          heading: 'Straight from the airport',
          paragraphs: [
            'If you land at Tan Son Nhat, you can go straight to Ho Tram without stopping in the city. Send us the flight number and the driver meets you at arrivals. The Ho Tram resorts are a few kilometres apart, so give us the name of yours and the driver takes you to the door.',
          ],
        },
        {
          heading: 'Price',
          paragraphs: [
            'On our December 2026 rates, a day trip from Saigon to The Bluffs costs 3,800,000 dong in a Ford Transit D’Car or Kia Carnival, 4,400,000 in a Solati D’Car and 5,000,000 in a BMW 5 Series. That is for the whole car and includes the driver, fuel, tolls and passenger insurance.',
          ],
        },
      ],
    },
  },
  {
    slug: 'gia-dinh-6-nguoi-carnival-hay-solati',
    title: 'Gia đình sáu người: Kia Carnival hay Solati D’Car?',
    metaTitle: 'Gia đình 6 người nên thuê Kia Carnival hay Solati D’Car?',
    description:
      'Gia đình sáu người nên thuê Kia Carnival hay Hyundai Solati D’Car: số chỗ, số vali, độ dài chặng đường và chênh lệch giá ra sân bay, đi Vũng Tàu, Đà Lạt.',
    category: 'Chọn xe',
    minutes: 3,
    published: '2026-12-17',
    lead:
      'Sáu người ngồi vừa một chiếc Kia Carnival. Có nên đi Carnival hay không thì tùy vào hai điều: nhà mình mang bao nhiêu vali, và sẽ ngồi trên xe bao lâu.',
    image: '/img/carnival.webp',
    imageAlt: 'Kia Carnival của HTH Limousine chụp nghiêng trước lúc hoàng hôn',
    sections: [
      {
        heading: 'Kia Carnival',
        paragraphs: [
          'Carnival chở 6 khách và 4 vali lớn. Xe có cửa trượt điện, hàng ghế thứ hai là hai ghế rời. Đi trong thành phố, ra sân bay hoặc những chặng hai, ba tiếng như Vũng Tàu, Hồ Tràm, Carnival gọn và rẻ hơn.',
          'Giới hạn của Carnival nằm ở cốp: nếu cả sáu người đều mang vali lớn thì xe không chứa hết.',
        ],
      },
      {
        heading: 'Solati D’Car',
        paragraphs: [
          'Solati D’Car chở 9 đến 12 khách, khoang hành lý riêng phía sau chứa 5 vali lớn cùng túi xách. Ghế da ngả sâu, giữa các hàng ghế có bàn gỗ, trần đủ cao để đứng thẳng người.',
          'Sáu người đi chiếc xe chín chỗ trở lên thì ai cũng rộng chỗ, còn ghế trống để túi xách tay. Nếu nhà mang sáu vali lớn, năm chiếc xếp vào khoang sau, chiếc còn lại đặt ở hàng ghế trống.',
        ],
      },
      {
        heading: 'Chênh lệch giá',
        paragraphs: ['Theo bảng giá tháng 12/2026, giá tính cho cả xe:'],
        list: [
          'Sân bay Tân Sơn Nhất về trung tâm, một chiều: Carnival 1.200.000 đồng, Solati D’Car 1.800.000 đồng.',
          'Vũng Tàu đi về trong ngày: Carnival 3.800.000 đồng, Solati D’Car 4.600.000 đồng.',
          'Đà Lạt một chiều: Carnival 5.500.000 đồng, Solati D’Car 6.800.000 đồng.',
        ],
      },
      {
        paragraphs: [
          'Ford Transit D’Car (9 đến 11 khách) có giá nằm giữa hai xe trên ở cả ba chặng này: 1.600.000 đồng ra sân bay, 4.000.000 đồng đi Vũng Tàu trong ngày và 6.000.000 đồng đi Đà Lạt.',
        ],
      },
      {
        heading: 'Cách chúng tôi tư vấn',
        list: [
          'Đi trong thành phố hoặc ra sân bay, không quá 4 vali lớn: Carnival.',
          'Vũng Tàu, Hồ Tràm, hành lý gọn: Carnival.',
          'Năm, sáu vali lớn, hoặc mang theo xe đẩy em bé: Solati D’Car.',
          'Đà Lạt, Phan Thiết hay chặng nào từ bốn tiếng trở lên: Solati D’Car hoặc Transit D’Car. Trên chặng Đà Lạt, Solati đắt hơn Carnival 1.300.000 đồng cho cả xe, tức khoảng 217.000 đồng mỗi người.',
        ],
      },
      {
        paragraphs: [
          'Khi gọi đặt xe, Quý khách báo cùng lúc số người và số vali lớn để điều phối viên chọn đúng xe ngay từ đầu.',
        ],
      },
    ],
    related: ['chon-xe-theo-so-vali', 'doan-16-khach-nen-di-xe-gi'],
    routes: ['sai-gon-di-vung-tau', 'sai-gon-di-da-lat'],
    vehicles: ['kia-carnival', 'hyundai-solati-dcar-limousine', 'ford-transit-dcar-limousine'],
    en: {
      slug: 'family-of-six-carnival-or-solati',
      title: 'A family of six: Kia Carnival or Solati D’Car?',
      metaTitle: 'Family of six: hire a Kia Carnival or a Solati D’Car?',
      description:
        'Should a family of six hire a Kia Carnival or a Hyundai Solati D’Car? Seats, suitcases, trip length and the price difference to the airport, Vung Tau and Da Lat.',
      category: 'Choosing a car',
      lead:
        'Six people fit in a Kia Carnival. Whether it is the right car depends on two things: how many suitcases you are bringing, and how long you will be on the road.',
      sections: [
        {
          heading: 'Kia Carnival',
          paragraphs: [
            'The Carnival takes 6 passengers and 4 large cases. It has power sliding doors and two captain seats in the second row. Around the city, to the airport, or on a two or three hour run like Vung Tau or Ho Tram, it is the neater and cheaper choice.',
            'The limit is the boot. If all six of you bring a large case, they will not fit.',
          ],
        },
        {
          heading: 'Solati D’Car',
          paragraphs: [
            'The Solati D’Car seats 9 to 12 and has a separate rear hold for five large cases plus soft bags. The seats are deep-reclining leather, there is a wood table between the rows, and the roof is high enough to stand up straight.',
            'Six people in a car built for nine or more all get plenty of room, with spare seats for hand luggage. With six large cases, five go in the rear hold and the sixth rides on a spare seat.',
          ],
        },
        {
          heading: 'The price difference',
          paragraphs: ['On our December 2026 rates, per car:'],
          list: [
            'Tan Son Nhat Airport to the city centre, one way: Carnival 1,200,000 dong, Solati D’Car 1,800,000.',
            'Vung Tau day trip: Carnival 3,800,000 dong, Solati D’Car 4,600,000.',
            'Da Lat one way: Carnival 5,500,000 dong, Solati D’Car 6,800,000.',
          ],
        },
        {
          paragraphs: [
            'The Ford Transit D’Car (9 to 11 passengers) sits between the two on all three trips: 1,600,000 dong to the airport, 4,000,000 for a Vung Tau day trip and 6,000,000 to Da Lat.',
          ],
        },
        {
          heading: 'How we advise it',
          list: [
            'Around the city or to the airport with no more than 4 large cases: Carnival.',
            'Vung Tau or Ho Tram with light luggage: Carnival.',
            'Five or six large cases, or a pushchair: Solati D’Car.',
            'Da Lat, Phan Thiet or any trip of four hours or more: Solati D’Car or Transit D’Car. To Da Lat the Solati costs 1,300,000 dong more than the Carnival for the whole car, about 217,000 per person.',
          ],
        },
        {
          paragraphs: [
            'When you call, give us the number of people and the number of large cases together, so the coordinator can pick the right car the first time.',
          ],
        },
      ],
    },
  },
];

export const articleBySlug = Object.fromEntries(articles.map((a) => [a.slug, a]));
