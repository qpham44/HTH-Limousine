/**
 * Guides. Each one answers a question customers actually ask on the phone,
 * and every number in them comes from the fleet data or the measured route
 * table — nothing here is invented, and no article claims a statistic HTH
 * has not confirmed.
 */

import { guidesDec2026 } from './journalDec2026';
import { guidesDec2026b } from './journalDec2026b';
import { guidesDec2026c } from './journalDec2026c';
import { journalTet2027 } from './journalTet2027';
import { journalDec2026d } from './journalDec2026d';
import { journal2027 } from './journal2027';
import { guidesEn } from './guidesEn';

export interface Section {
  heading?: string;
  /** 3 puts the heading under the previous one, as in a list of questions. */
  level?: 3;
  image?: { src: string; alt: string };
  /** May contain [text](/path) links, as may list items and table cells. */
  paragraphs?: string[];
  table?: { head: string[]; rows: string[][] };
  list?: string[];
  /** Numbers the list, for steps the text refers to by number. */
  ordered?: boolean;
}

export interface ArticleCopy {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  category: string;
  /** The main photo described in this language; the Vietnamese text is used without it. */
  imageAlt?: string;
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
  /** Written for an English reader, not translated. Left out when the guide is Vietnamese only. */
  en?: ArticleCopy;
}

const written: Article[] = [
  ...journal2027,
  ...journalDec2026d,
  ...journalTet2027,
  ...guidesDec2026c,
  ...guidesDec2026b,
  ...guidesDec2026,
  {
    slug: 'doan-16-khach-nen-di-xe-gi',
    title: 'Đoàn 16 người nên thuê một xe hay chia thành hai xe D’Car?',
    metaTitle: 'Đoàn 16 khách nên đi xe 16 chỗ hay D’Car?',
    description:
      'So sánh chi phí, số ghế và chỗ để vali khi thuê một xe Transit 16 chỗ hoặc hai xe D’Car cho đoàn 16 người, kèm cách chọn theo hành lý.',
    category: 'Chọn xe',
    minutes: 4,
    lead:
      'Một đoàn 16 người đi họp trong ngày và một đoàn đi nghỉ mang theo 16 vali cần hai cách bố trí xe khác nhau.',
    image: '/img/photos/v1/pages/bai-doan-16-khach.webp',
    imageAlt: 'Hai xe Hyundai Solati của HTH đỗ trước trung tâm hội nghị',
    sections: [
      {
        paragraphs: [
          'Cùng là đoàn 16 người, nhóm đi hội nghị buổi sáng thường chỉ mang túi xách, còn nhóm đi Đà Lạt ba ngày có thể mang theo 16 vali. Trước khi so sánh giá một xe Transit với hai xe D’Car, hãy kiểm tra số ghế dành cho hành khách và chỗ để đồ.',
        ],
      },
      {
        heading: 'Một xe 16 chỗ',
        paragraphs: [
          'Nếu đường đi dưới 2 giờ và mọi người chỉ mang túi nhỏ, đi chung một xe giúp cả đoàn tập trung ở cùng điểm hẹn. Khoang sau Ford Transit 16 chỗ chứa khoảng 10 vali cỡ vừa. Khi đặt xe, cần xác nhận số ghế thực tế dành cho khách, kể cả khi đoàn vừa đủ 16 người.',
          'Nếu mỗi người mang một vali lớn, khoang sau sẽ không đủ chỗ cho cả 16 chiếc. Lúc này, hãy tính thêm phương án chở hành lý khi so sánh chi phí.',
        ],
      },
      {
        heading: 'Hai xe D’Car',
        paragraphs: [
          'Chia đều đoàn thành hai nhóm, mỗi xe D’Car sẽ chở 8 khách. Mỗi xe có khoang hành lý riêng. Bạn nên gửi số lượng và kích thước vali để HTH kiểm tra cách xếp đồ trên từng xe.',
          'Hai xe cần hai tài xế nên chi phí sẽ cao hơn. Với hành trình 4 giờ đến Phan Thiết hoặc 7 giờ lên Đà Lạt, khoản chênh lệch này đổi lại chỗ ngồi rộng hơn và ghế có thể ngả để nghỉ.',
        ],
      },
      {
        heading: 'Cách chúng tôi tư vấn',
        list: [
          'Đi dưới 2 giờ, ít đồ, hãy hỏi HTH xem một xe có đủ ghế cho cả đoàn không.',
          'Nếu có 16 vali lớn, hãy so sánh chi phí thuê thêm xe chở đồ với phương án đi hai xe D’Car.',
          'Với chặng dài trên 4 giờ, bạn nên cân nhắc hai xe D’Car.',
          'Nếu một nhóm cần không gian riêng, HTH có thể bố trí một xe D’Car cho nhóm đó và một xe cho những người còn lại.',
        ],
      },
      {
        paragraphs: [
          'Khi hỏi giá, hãy gửi số người, số vali lớn và số túi xách. Nếu còn phân vân, bạn có thể đề nghị HTH báo giá cả hai phương án cho cùng một lịch trình.',
        ],
      },
    ],
    related: ['chon-xe-theo-so-vali', 'tan-son-nhat-ve-trung-tam-mat-bao-lau'],
    en: {
      slug: 'one-van-or-two-limousines-for-sixteen',
      imageAlt: 'Two HTH Hyundai Solati vans parked outside a convention centre',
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
    title: 'Từ Tân Sơn Nhất về trung tâm TP.HCM mất bao lâu?',
    metaTitle: 'Tân Sơn Nhất về trung tâm mất bao lâu?',
    description:
      'Tân Sơn Nhất về Quận 1 khoảng 8 km, 25 phút ngoài giờ cao điểm. Xem số km và số phút về Quận 2, Quận 7, Thủ Đức, khác biệt giữa ga T1, T2, T3 và giá xe riêng.',
    category: 'Sân bay',
    minutes: 5,
    lead:
      'Từ Tân Sơn Nhất về Quận 1 khoảng 8 km, xe chạy chừng 25 phút ngoài giờ cao điểm. Đáp trong khoảng 16 đến 19 giờ thì có hôm mất gần gấp đôi. Nếu có hẹn ngay sau chuyến bay, bạn còn cần cộng thời gian lấy hành lý.',
    image: '/img/photos/v1/pages/bai-tan-son-nhat.webp',
    imageAlt: 'Ford Transit D’Car của HTH mở cửa đón khách ở sân bay, vali để cạnh xe',
    sections: [
      {
        paragraphs: [
          'Khi tính giờ đến nơi, hãy tách thời gian xuống máy bay, nhận hành lý và ra điểm hẹn khỏi thời gian ngồi xe. Các mốc dưới đây chỉ tính từ lúc xe rời sân bay.',
        ],
      },
      {
        heading: 'Từ sân bay Tân Sơn Nhất đi các quận bao nhiêu km, mất bao lâu?',
        table: {
          head: [
            'Nơi đến',
            'Quãng đường',
            'Xe chạy ngoài giờ cao điểm',
          ],
          rows: [
            [
              'Quận 1',
              '8 km',
              'Khoảng 25 phút',
            ],
            [
              'Bình Thạnh, khu Landmark 81',
              '10 km',
              'Khoảng 28 phút',
            ],
            [
              'Thảo Điền, Quận 2',
              '12 km',
              'Khoảng 30 phút',
            ],
            [
              'Quận 7, Phú Mỹ Hưng',
              '14 km',
              'Khoảng 35 phút',
            ],
            [
              'Thủ Đức',
              '18 km',
              'Khoảng 42 phút',
            ],
          ],
        },
      },
      {
        paragraphs: [
          'Các mốc trên mới tính thời gian xe lăn bánh. Nếu bạn cần có mặt đúng giờ ở đâu đó, hãy cộng thêm khoảng thời gian xuống máy bay, lấy hành lý và đi bộ ra điểm hẹn.',
        ],
      },
      {
        heading: 'Khung giờ khiến mọi con số thay đổi',
        paragraphs: [
          'Từ 16 đến 19 giờ, đường Trường Sơn và các tuyến vào trung tâm thường đông xe. Có hôm, đi 8 km từ sân bay đến Quận 1 mất gần gấp đôi thời gian thường lệ.',
          'Sáng sớm hoặc sau 21 giờ, đường thường thoáng hơn. Dù vậy, bạn vẫn nên dành thời gian cho việc lấy hành lý và tìm điểm đón.',
        ],
      },
      {
        heading: 'Hạ cánh buổi sáng có kịp họp lúc 9 giờ?',
        paragraphs: [
          'Nếu có cuộc họp lúc 9 giờ, bạn nên chọn chuyến hạ cánh trước 7 giờ. Từ 7 đến 8 giờ, thời gian dự phòng sẽ ít hơn, nhất là khi có hành lý ký gửi. Sau 8 giờ, bạn nên cân nhắc lùi giờ họp.',
          'Khi có số hiệu chuyến bay, HTH có thể theo dõi giờ hạ cánh và điều chỉnh giờ đón để bạn đỡ phải chờ xe.',
        ],
      },
      {
        heading: 'Từ lúc hạ cánh đến lúc lên xe cần chừa bao lâu?',
        paragraphs: [
          'Khoảng thời gian này chênh lệch nhiều hơn cả quãng đường về trung tâm. Nếu bay nội địa và chỉ mang hành lý xách tay, bạn ra tới sảnh khá nhanh. Có hành lý ký gửi thì bạn phải chờ thêm ở băng chuyền. Với chuyến quốc tế, bạn còn qua quầy nhập cảnh rồi hải quan, gặp lúc nhiều chuyến đáp cùng lúc thì hàng chờ sẽ dài hơn.',
          'Bởi vậy, người đón đừng canh cứng theo giờ in trên vé. Cách chắc ăn hơn là xem giờ hạ cánh thực tế theo số hiệu chuyến bay, và để khách nhắn khi đã cầm được vali.',
        ],
      },
      {
        heading: 'Đáp ở ga T1, T2 hay T3 thì có khác gì?',
        table: {
          head: [
            'Ga',
            'Chuyến bay',
            'Điều cần nhớ khi hẹn xe',
          ],
          rows: [
            [
              'T1',
              'Nội địa, trong đó có Vietjet',
              'Nhắn rõ chữ T1 vì T3 cũng là ga nội địa',
            ],
            [
              'T2',
              'Quốc tế',
              'Chừa thời gian nhập cảnh và hải quan',
            ],
            [
              'T3',
              'Nội địa của Vietnam Airlines, Bamboo Airways, Vietravel Airlines, Pacific Airlines, Vasco',
              'Xe cá nhân đón ở tầng 2, taxi và xe hợp đồng đón ở tầng 1',
            ],
          ],
        },
      },
      {
        paragraphs: [
          'Vì các hãng có thể thay đổi nhà ga, bạn nên mở lại vé trước ngày bay rồi mới gửi tên ga cho tài xế. Cách tìm cột đón và mẫu tin nhắn hẹn xe có trong bài [đón khách ở sân bay Tân Sơn Nhất](/cam-nang/don-khach-san-bay-tan-son-nhat).',
        ],
      },
      {
        heading: 'Câu hỏi thường gặp',
      },
      {
        heading: 'Thuê xe riêng từ Tân Sơn Nhất về trung tâm giá bao nhiêu?',
        level: 3,
        paragraphs: [
          'Năm 2027, HTH áp dụng mức giá 1.100.000đ cho Kia Carnival, 1.200.000đ cho Ford Transit D’Car, 1.300.000đ cho Hyundai Solati D’Car và 1.500.000đ cho BMW 5 Series. Giá này tính trọn xe cho một chiều, đã gồm tài xế, nhiên liệu và phí cầu đường, chưa gồm VAT. Bạn có thể xem thêm tại trang [xe đưa đón sân bay Tân Sơn Nhất](/dua-don-san-bay-tan-son-nhat).',
        ],
      },
      {
        heading: 'Đi một mình thì có nên đặt xe riêng không?',
        level: 3,
        paragraphs: [
          'Nếu bạn chỉ mang một vali nhỏ và về thẳng khách sạn, taxi hoặc xe công nghệ thường rẻ hơn. Đặt xe trước sẽ đáng tiền khi bạn đi đông, nhiều hành lý, cần đón đối tác hoặc đáp chuyến khuya.',
        ],
      },
      {
        heading: 'Chuyến bay trễ thì xe có chờ không?',
        level: 3,
        paragraphs: [
          'Bạn gửi số hiệu chuyến bay lúc đặt xe để HTH theo dõi giờ hạ cánh và dời giờ đón theo. Trường hợp đổi sang chuyến khác, bạn hãy nhắn lại số hiệu mới.',
        ],
      },
    ],
    related: ['chon-xe-theo-so-vali', 'doan-16-khach-nen-di-xe-gi'],
    en: {
      slug: 'how-long-from-tan-son-nhat-to-the-centre',
      imageAlt: 'HTH Ford Transit D’Car with its door open at the airport, suitcases beside it',
      title: 'How long does it take from Tan Son Nhat to the centre?',
      metaTitle: 'How long from Tan Son Nhat to the centre?',
      description:
        'Real distances and drive times from Tan Son Nhat airport to District 1, District 2, District 7, Binh Thanh and Thu Duc, and the hours to avoid.',
      category: 'Airport',
      lead: 'Tan Son Nhat airport is 8 km from District 1, about 25 minutes by car outside rush hour. Between four and seven in the afternoon the same drive can take close to twice as long, so the hour you land matters more than the distance.',
      sections: [
        {
          paragraphs: [
            'These are the distances and times we schedule against, taken from trips we have actually driven rather than from a map. All of them assume you are outside the peak.',
          ],
        },
        {
          heading: 'How far is it from Tan Son Nhat to each district?',
          table: {
            head: [
              'Destination',
              'Distance',
              'Drive outside rush hour',
            ],
            rows: [
              [
                'District 1',
                '8 km',
                'About 25 minutes',
              ],
              [
                'Binh Thanh, around Landmark 81',
                '10 km',
                'About 28 minutes',
              ],
              [
                'Thao Dien, District 2',
                '12 km',
                'About 30 minutes',
              ],
              [
                'District 7, Phu My Hung',
                '14 km',
                'About 35 minutes',
              ],
              [
                'Thu Duc',
                '18 km',
                'About 42 minutes',
              ],
            ],
          },
        },
        {
          paragraphs: [
            'These figures cover the drive only. If you have to be somewhere at a set time, add getting off the aircraft, collecting your bags and walking to the pick-up point.',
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
        {
          heading: 'How long from landing to getting into the car?',
          paragraphs: [
            'This part varies more than the drive. On a domestic flight with hand luggage you are outside quickly; with checked bags you wait at the belt. On an international flight you also clear immigration and customs, and the queues grow when several aircraft land together.',
            'If someone is meeting you, give them the flight number, not the time on the ticket, and send a message once you have your suitcase.',
          ],
        },
        {
          heading: 'Does the terminal matter?',
          table: {
            head: [
              'Terminal',
              'Flights',
              'When you arrange a car',
            ],
            rows: [
              [
                'T1',
                'Domestic, including Vietjet',
                'Write T1 clearly, because T3 is domestic too',
              ],
              [
                'T2',
                'International',
                'Allow for immigration and customs',
              ],
              [
                'T3',
                'Domestic flights of Vietnam Airlines, Bamboo Airways, Vietravel Airlines, Pacific Airlines and VASCO',
                'Friends and family collect on level 2, taxis and booked cars on level 1',
              ],
            ],
          },
        },
        {
          paragraphs: [
            'Airlines can change terminal, so look at your ticket again before you fly.',
          ],
        },
        {
          heading: 'Questions people ask',
        },
        {
          heading: 'How much is a private car from the airport to the centre?',
          level: 3,
          paragraphs: [
            'In 2027 HTH charges 1,100,000 VND for the Kia Carnival, 1,200,000 for the Ford Transit D’Car, 1,300,000 for the Hyundai Solati D’Car and 1,500,000 for the BMW 5 Series. That is one way for the whole vehicle, with driver, fuel and tolls. VAT not included. The [airport transfer page](/en/airport-transfer-tan-son-nhat) explains how the pick-up works.',
          ],
        },
        {
          heading: 'Is a private car worth it for one person?',
          level: 3,
          paragraphs: [
            'Often not. With one small case and a hotel in the centre, a taxi or Grab is usually cheaper. A booked car earns its price for a group, a lot of luggage, a visitor you want met, or a late arrival.',
          ],
        },
        {
          heading: 'What happens if my flight is late?',
          level: 3,
          paragraphs: [
            'Give the flight number when you book. HTH follows the actual landing time and moves the pick-up with it. If you change to another flight, send the new number.',
          ],
        },
      ],
    },
  },

  {
    slug: 'chon-xe-theo-so-vali',
    title: 'Chọn xe thế nào để đủ chỗ cho cả người và hành lý?',
    metaTitle: 'Chọn xe theo số vali, không phải số ghế',
    description:
      'Kia Carnival chở 6 khách và 4 vali lớn, Solati D’Car 5 vali. Xem bảng số vali của từng loại xe, cách đếm hành lý và khi nào nên đi hai xe.',
    category: 'Chọn xe',
    minutes: 5,
    lead:
      'Một chiếc xe có thể đủ ghế cho cả nhà nhưng vẫn thiếu chỗ cho vali. Hãy kiểm tra khoang hành lý trước khi đặt xe, nhất là khi có cả xe đẩy hoặc túi gậy golf.',
    image: '/img/photos/v1/pages/bai-so-vali.webp',
    imageAlt: 'Kia Carnival mở cửa trượt, hai vali chờ sẵn bên hông xe',
    sections: [
      {
        paragraphs: [
          'Khi một gia đình gọi đặt xe cho 6 người, câu tiếp theo HTH thường hỏi là “Cả nhà mang theo mấy vali lớn?”. Nếu mỗi người kéo theo một chiếc, xe đủ ghế vẫn có thể thiếu chỗ để đồ.',
        ],
      },
      {
        heading: 'Mỗi loại xe chở được mấy vali?',
        table: {
          head: [
            'Xe',
            'Số khách',
            'Hành lý',
            'Hợp với',
          ],
          rows: [
            [
              'BMW 5 Series',
              '3',
              '2 vali lớn',
              'Đi công tác, đón đối tác',
            ],
            [
              'Kia Carnival',
              '6',
              '4 vali lớn',
              'Gia đình đi sân bay',
            ],
            [
              'Ford Transit D’Car',
              '9 đến 11',
              'Cốp sâu, vừa 4 bộ gậy golf',
              'Nhóm đi golf, đoàn công ty nhỏ',
            ],
            [
              'Hyundai Solati D’Car',
              '9 đến 12',
              '5 vali lớn và túi xách',
              'Gia đình đông người đi vài ngày',
            ],
            [
              'Ford Transit 16 chỗ',
              'Theo xe 16 chỗ',
              'Khoảng 10 vali cỡ vừa',
              'Đoàn đi tour, về quê',
            ],
            [
              'Hyundai Universe 45 chỗ',
              '45 đến 47',
              'Khoang dưới sàn xe',
              'Đoàn lớn',
            ],
          ],
        },
      },
      {
        paragraphs: [
          'Khi đọc bảng, bạn xem cột hành lý trước rồi mới nhìn sang số khách. Đoàn 6 người mang 6 vali lớn ngồi vừa Carnival nhưng không xếp hết đồ, lúc đó bạn cần lên Solati và chuyển bớt một chiếc sang túi mềm, hoặc đi hai xe.',
        ],
      },
      {
        heading: 'Một số trường hợp thường gặp',
        paragraphs: [
          'Bốn người đi sân bay với 4 vali lớn có thể chọn Kia Carnival. Nếu còn mang theo đồ cồng kềnh, hãy báo trước cho HTH.',
          'Với nhóm chơi golf, chiều sâu của cốp rất quan trọng. Bạn nên báo riêng số bộ gậy, kể cả khi mỗi người chỉ mang thêm một túi nhỏ.',
          'Đi dài ngày, bạn nên chừa một ít chỗ cho đồ mua thêm trên đường về.',
        ],
      },
      {
        paragraphs: [
          'Khi hỏi giá, hãy gửi số người, số vali lớn, số túi nhỏ và những món đồ cần xếp riêng. HTH sẽ đối chiếu với khoang hành lý của từng xe.',
        ],
      },
      {
        heading: 'Đếm hành lý thế nào cho đúng?',
        list: [
          'Vali ký gửi loại lớn: đếm riêng từng chiếc, vì đây là yếu tố quyết định cỡ xe.',
          'Vali xách tay và ba lô: ghi rõ số lượng, phần lớn đặt được dưới chân hoặc trên ghế trống.',
          'Xe đẩy em bé, xe lăn, thùng các tông: ghi rõ có gấp lại được hay không.',
          'Bộ gậy golf, nhạc cụ, ván lướt: ghi chiều dài của món dài nhất.',
        ],
      },
      {
        paragraphs: [
          'Nếu không chắc chắn, bạn gom cả đống đồ chụp chung một tấm rồi gửi qua Zalo. Nhìn ảnh, điều phối viên sẽ ước lượng nhanh hơn đọc mô tả.',
        ],
      },
      {
        heading: 'Khi nào nên đi hai xe thay vì một xe lớn?',
        paragraphs: [
          'Thuê hai xe hợp hơn khi đoàn có hai điểm đón cách xa nhau, hoặc có người phải ra sân bay sớm hơn. Còn nếu cả đoàn đi chung một lịch trình, một xe lớn thường gọn hơn và đỡ phải chờ nhau dọc đường. Bạn có thể xem phép tính cụ thể trong bài [đoàn 16 người nên đi một xe hay hai xe](/cam-nang/doan-16-khach-nen-di-xe-gi).',
        ],
      },
      {
        heading: 'Câu hỏi thường gặp',
      },
      {
        heading: 'Xe 7 chỗ chở được mấy vali lớn?',
        level: 3,
        paragraphs: [
          'Kia Carnival của HTH chở được 6 khách và 4 vali lớn. Nếu đi đủ 6 người, vali xách tay sẽ để dưới chân.',
        ],
      },
      {
        heading: '9 người đi sân bay với 9 vali lớn thì chọn xe nào?',
        level: 3,
        paragraphs: [
          'Limousine 9 đến 12 chỗ không đủ chỗ cho 9 vali lớn. Bạn nên hỏi HTH phương án xe 16 chỗ, hoặc một xe limousine kèm thêm một xe chở đồ.',
        ],
      },
      {
        heading: 'Có được để vali lên ghế trống không?',
        level: 3,
        paragraphs: [
          'Túi mềm và ba lô thì được. Riêng vali cứng nên nằm trong khoang hành lý, phòng lúc xe phanh gấp có thể trượt trúng người ngồi gần.',
        ],
      },
    ],
    related: ['doan-16-khach-nen-di-xe-gi', 'tan-son-nhat-ve-trung-tam-mat-bao-lau'],
    en: {
      slug: 'choose-a-car-by-luggage',
      imageAlt: 'Kia Carnival with its sliding door open and two suitcases waiting beside it',
      title: 'Choose the car by luggage, not by seats',
      metaTitle: 'Choose the car by luggage, not by seats',
      description:
        'Real luggage capacity for every HTH vehicle: BMW 5 Series, Kia Carnival, Transit D’Car, Solati D’Car, the 16-seat Transit and the 45-seat Universe.',
      category: 'Choosing a car',
      lead: 'A Kia Carnival takes 6 passengers and 4 large suitcases, a BMW 5 Series 3 passengers and 2, and a Hyundai Solati D’Car 9 to 12 passengers and 5. Count the bags before the seats: most last-minute changes of car start with enough seats and not enough boot.',
      sections: [
        {
          paragraphs: [
            'When people book, they tell us how many passengers. Very few mention the cases. But four people on a three-day trip and four people heading to the airport with checked baggage are two different problems, even though both need four seats.',
          ],
        },
        {
          heading: 'How many suitcases fit in each car?',
          table: {
            head: [
              'Vehicle',
              'Passengers',
              'Luggage',
              'Suits',
            ],
            rows: [
              [
                'BMW 5 Series',
                '3',
                '2 large suitcases',
                'Business trips, meeting a visitor',
              ],
              [
                'Kia Carnival',
                '6',
                '4 large suitcases',
                'A family going to the airport',
              ],
              [
                'Ford Transit D’Car',
                '9 to 11',
                'Deep hold, 4 golf bags',
                'Golf groups, small company groups',
              ],
              [
                'Hyundai Solati D’Car',
                '9 to 12',
                '5 large suitcases and soft bags',
                'Larger families away for a few days',
              ],
              [
                'Ford Transit 16-seat',
                'As a 16-seat van',
                'About 10 medium suitcases',
                'Tour groups',
              ],
              [
                'Hyundai Universe 45-seat',
                '45 to 47',
                'Hold under the floor',
                'Large groups',
              ],
            ],
          },
        },
        {
          paragraphs: [
            'Read the luggage column first, then the passengers. Six people with six large suitcases have enough seats in a Carnival but not enough room for the bags. They need the Solati with one case swapped for a soft bag, or two cars.',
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
        {
          heading: 'How should you count your luggage?',
          list: [
            'Large checked suitcases: count each one, because they decide the size of the car.',
            'Cabin bags and backpacks: give the number. Most fit at your feet or on a spare seat.',
            'Pushchairs, wheelchairs and boxes: say whether they fold.',
            'Golf bags, instruments and surfboards: give the length of the longest item.',
          ],
        },
        {
          paragraphs: [
            'Not sure? Put everything together, take one photo and send it on WhatsApp or Zalo.',
          ],
        },
        {
          heading: 'When are two cars better than one large one?',
          paragraphs: [
            'Take two when the group starts from two distant addresses, or when some of you must be at the airport earlier. If everyone follows the same plan, one larger vehicle is simpler. The guide on [one van or two limousines for sixteen](/en/guides/one-van-or-two-limousines-for-sixteen) works through the figures.',
          ],
        },
        {
          heading: 'Questions people ask',
        },
        {
          heading: 'How many large suitcases fit in a seven-seater?',
          level: 3,
          paragraphs: [
            'HTH’s Kia Carnival takes six passengers and four large suitcases. With all six seats taken, cabin bags go at your feet.',
          ],
        },
        {
          heading: 'Which car takes nine people and nine large suitcases?',
          level: 3,
          paragraphs: [
            'Not a 9 to 12-seat limousine van: the hold is too small. Ask about the 16-seat van, or a limousine van with a second car for the bags.',
          ],
        },
        {
          heading: 'Can suitcases go on an empty seat?',
          level: 3,
          paragraphs: [
            'Soft bags can. Hard cases belong in the luggage hold, because they can slide into someone when the driver brakes hard.',
          ],
        },
      ],
    },
  },
  {
    slug: 'di-vung-tau-trong-ngay-lich-trinh-mau',
    title: 'Một ngày ở Vũng Tàu, đi từ 6 giờ sáng và về lúc 7 giờ tối',
    metaTitle: 'Đi Vũng Tàu trong ngày bằng xe riêng: lịch trình mẫu',
    description:
      'Lịch trình một ngày đi Vũng Tàu từ TP.HCM bằng xe riêng: giờ đón, điểm tham quan, giờ về để tránh kẹt xe và giá thuê từng loại xe.',
    category: 'Tuyến đường',
    minutes: 4,
    published: '2026-12-17',
    lead:
      'Nếu đi sớm, bạn có thể tắm biển buổi sáng, ăn trưa rồi ghé Núi Nhỏ trước khi về TP.HCM. Lịch gợi ý dưới đây có cả giờ nghỉ cho gia đình.',
    image: '/img/photos/v1/pages/bai-vung-tau.webp',
    imageAlt: 'Hyundai Solati D’Car của HTH trên đường ven biển Vũng Tàu',
    sections: [
      {
        paragraphs: [
          'Với quãng đường khoảng 125 km mỗi chiều, bạn có thể đi Vũng Tàu và về TP.HCM trong ngày. Lịch dưới đây dành cho gia đình muốn có một buổi sáng ở biển và về nhà trước bữa tối muộn.',
        ],
      },
      {
        heading: 'Lịch trình mẫu',
        list: [
          '6 giờ sáng, xe đón tại nhà hoặc khách sạn. Nếu cần đón thêm người, hãy thống nhất thứ tự các điểm hẹn từ tối hôm trước.',
          'Khoảng 8 giờ 30, cả nhà đến Vũng Tàu. Buổi sáng có thể dành cho tắm biển hoặc đi dạo gần bờ.',
          '11 giờ 30, nghỉ ăn trưa. Nếu muốn thử món địa phương, cả nhà có thể ghé một quán bánh khọt.',
          'Từ 13 giờ 30 đến 16 giờ, bạn có thể nghỉ trưa, đi dạo ven biển hoặc ghé Núi Nhỏ.',
          '16 giờ 30, xe đón đoàn về TP.HCM. Nếu đường thuận lợi, bạn sẽ về đến trung tâm khoảng 19 giờ.',
        ],
      },
      {
        paragraphs: [
          'Gói thuê trong ngày đã bao gồm thời gian tài xế chờ khi bạn ăn trưa hoặc tham quan. Hãy hẹn trước nơi đón để cả đoàn dễ tập trung.',
        ],
      },
      {
        heading: 'Giờ về khó tính hơn giờ đi',
        paragraphs: [
          'Đường thường thoáng hơn vào sáng sớm. Chiều về, nhất là cuối tuần, bạn nên dự phòng thêm thời gian nếu có hẹn ở TP.HCM.',
          'Tài xế sẽ chọn lộ trình phù hợp với loại xe của đoàn, quy định lưu thông và tình hình giao thông trong ngày.',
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
          'Theo [bảng giá 2027](/bang-gia), gói đi về Vũng Tàu trong ngày là 3.200.000 đồng với Kia Carnival, 3.000.000 đồng với Ford Transit D’Car, 3.500.000 đồng với Solati D’Car hoặc BMW 5 Series, 4.200.000 đồng với [xe 29 chỗ](/doi-xe/thaco-29-cho) và 5.500.000 đồng với [xe 45 chỗ](/doi-xe/hyundai-universe-45-cho).',
          'Mức giá trên tính cho cả xe. Bạn có thể chia tổng tiền thuê cho số người đi cùng để dự trù chi phí mỗi người.',
          'Khi đặt xe, hãy cho HTH biết số người, các địa chỉ cần đón và giờ bạn muốn về đến TP.HCM.',
        ],
      },
    ],
    related: ['gia-dinh-6-nguoi-carnival-hay-solati', 'doan-16-khach-nen-di-xe-gi'],
    routes: ['sai-gon-di-vung-tau', 'sai-gon-di-ho-tram'],
    vehicles: ['kia-carnival', 'hyundai-solati-dcar-limousine'],
    en: {
      slug: 'vung-tau-day-trip-sample-itinerary',
      imageAlt: 'HTH Hyundai Solati D’Car on the coast road in Vung Tau',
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
            'On our [2027 rates](/en/rates), a Vung Tau day trip costs 3,200,000 dong in a Kia Carnival, 3,000,000 in a Ford Transit D’Car, 3,500,000 in a Solati D’Car or BMW 5 Series, 4,200,000 in the [29-seat coach](/en/fleet/thaco-29-cho) and 5,500,000 in the [45-seat coach](/en/fleet/hyundai-universe-45-cho).',
            'That is the price for the whole car, not per person, and it includes the driver, fuel, tolls and passenger insurance. If you would rather stay the night, the two-day rate keeps the car and driver with you.',
            'When you book, tell us how many people, how many cases, every pickup address and what time you want to leave Vung Tau.',
          ],
        },
      ],
    },
  },
  {
    slug: 'di-da-lat-cung-ong-ba-va-tre-nho',
    title: 'Đi Đà Lạt cùng ông bà và trẻ nhỏ nên khởi hành lúc nào?',
    metaTitle: 'Đi Đà Lạt cùng người lớn tuổi và trẻ nhỏ bằng xe riêng',
    description:
      'Cách chọn giờ đi, điểm nghỉ và dòng xe cho gia đình có ông bà và trẻ nhỏ trên chặng TP.HCM – Đà Lạt.',
    category: 'Tuyến đường',
    minutes: 5,
    published: '2026-12-17',
    lead:
      'Chặng đường 305 km thường mất khoảng 7 giờ, kể cả hai lần nghỉ. Gia đình có thể chọn đi ban ngày hoặc nghỉ một đêm ở Bảo Lộc nếu muốn chia nhỏ hành trình.',
    image: '/img/photos/v1/pages/bai-da-lat-gia-dinh.webp',
    imageAlt: 'Kia Carnival trên đường đèo rừng thông Đà Lạt trong sương sớm',
    sections: [
      {
        heading: 'Đi ban ngày, khởi hành sớm',
        paragraphs: [
          'Nếu rời TP.HCM lúc 6 giờ sáng, cả nhà thường đến Đà Lạt vào đầu giờ chiều, vừa tiện nhận phòng và nghỉ ngơi. Chuyến 22 giờ phù hợp hơn với người dễ ngủ trên xe và đã có chỗ nghỉ khi đến nơi lúc sáng sớm.',
        ],
      },
      {
        heading: 'Chỗ ngồi khi qua đèo Bảo Lộc',
        paragraphs: [
          'Đến đèo Bảo Lộc, xe bắt đầu đi chậm qua nhiều khúc cua. Đây cũng là lúc gia đình nên tính đến một lần nghỉ trước khi lên đèo.',
          'Nếu thấy khó chịu, bạn cứ báo tài xế đi chậm lại hoặc tìm nơi thuận tiện để dừng nghỉ.',
          'Nếu trong nhà có người hay say xe, nên hỏi bác sĩ hoặc dược sĩ về thuốc chống say trước chuyến đi, vì có loại phải uống trước khi lên xe một khoảng thời gian mới có tác dụng.',
        ],
      },
      {
        heading: 'Dừng nghỉ theo sức của người lớn tuổi',
        paragraphs: [
          'Hai điểm nghỉ thường lệ là Dầu Giây và khu vực trước đèo Bảo Lộc. Nếu em bé cần ăn đúng giờ, hãy trao đổi với tài xế từ lúc lên xe.',
          'Nếu ông bà không muốn ngồi xe suốt 7 giờ, gia đình có thể nghỉ đêm ở Bảo Lộc rồi đi tiếp vào sáng hôm sau. HTH báo giá riêng cho lịch trình này và ghi rõ chi phí ăn nghỉ của tài xế.',
        ],
      },
      {
        heading: 'Chọn xe',
        paragraphs: [
          'Khi chọn xe cho ba thế hệ, hãy xem ông bà có thể ngả lưng thoải mái không và trong xe còn đủ chỗ cho đồ của bé không.',
          'Solati D’Car có khoang riêng để được 5 vali lớn và túi xách. Nếu mang theo xe đẩy, bạn nên gửi thêm kích thước khi gấp gọn.',
        ],
      },
      {
        heading: 'Đồ nên để trong khoang khách',
        list: [
          'Để thuốc dùng hằng ngày của ông bà trong túi xách dễ lấy.',
          'Để sẵn áo ấm trong xe để cả nhà có thể mặc ngay khi đến Đà Lạt.',
          'Đồ ăn nhẹ, nước uống, túi nôn và khăn ướt cho trẻ.',
          'Ghế ngồi ô tô của bé, nếu gia đình đang dùng. Bạn nên báo trước khi đặt xe để HTH xếp chỗ phù hợp.',
        ],
      },
      {
        heading: 'Giá',
        paragraphs: [
          'Theo bảng giá 2027, một chiều Sài Gòn – Đà Lạt là 5.500.000 đồng với Kia Carnival, 6.000.000 đồng với Ford Transit D’Car và 6.800.000 đồng với Solati D’Car. Giá tính cho cả xe, đã gồm tài xế, nhiên liệu, phí cầu đường và bảo hiểm hành khách. Nếu muốn xe ở lại đưa cả nhà đi trong Đà Lạt, bạn chọn gói 2 ngày 1 đêm hoặc 3 ngày 2 đêm.',
        ],
      },
    ],
    related: ['sai-gon-da-lat-xe-rieng-hay-xe-giuong-nam', 'gia-dinh-6-nguoi-carnival-hay-solati'],
    routes: ['sai-gon-di-da-lat'],
    vehicles: ['hyundai-solati-dcar-limousine', 'kia-carnival'],
    en: {
      slug: 'da-lat-with-grandparents-and-children',
      imageAlt: 'Kia Carnival on a pine forest pass near Da Lat in early mist',
      title: 'Da Lat with grandparents and small children: making seven hours easier',
      metaTitle: 'Saigon to Da Lat by private car with elderly parents and kids',
      description:
        'Driving to Da Lat with older relatives and young children: when to leave, where to sit over the Bao Loc pass, rest stops and what to keep in the cabin.',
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
            'On our 2027 rates, one way from Saigon to Da Lat costs 5,500,000 dong in a Kia Carnival, 6,000,000 in a Ford Transit D’Car and 6,800,000 in a Solati D’Car. That is for the whole car and includes the driver, fuel, tolls and passenger insurance. If you want the car to stay and drive the family around Da Lat, choose the two-day or three-day rate.',
          ],
        },
      ],
    },
  },
  {
    slug: 'sai-gon-da-lat-xe-rieng-hay-xe-giuong-nam',
    title: 'Sài Gòn – Đà Lạt: thuê xe riêng hay đi xe giường nằm?',
    metaTitle: 'Từ TP.HCM đi Đà Lạt: thuê xe riêng hay xe giường nằm?',
    description:
      'So sánh tổng tiền vé giường nằm với giá thuê xe riêng từ TP.HCM đi Đà Lạt cho nhóm 2, 6 hoặc 10 người, cùng giờ đi và chỗ để hành lý.',
    category: 'Tuyến đường',
    minutes: 4,
    published: '2026-12-17',
    lead:
      'Khi đi một mình, bạn chỉ cần so giá vé với ngân sách của mình. Với cả gia đình, hãy cộng tiền vé từng người và chi phí đi lại ở hai đầu rồi so với giá thuê nguyên xe.',
    image: '/img/photos/v1/pages/bai-da-lat-giuong-nam.webp',
    imageAlt: 'Ford Transit D’Car của HTH cạnh đồi chè trong sương',
    sections: [
      {
        heading: 'Xe giường nằm',
        paragraphs: [
          'Xe giường nằm từ TP.HCM đi Đà Lạt thường mất 6–8 giờ. Theo giá công bố cuối năm 2026, một vé giường thường khoảng 260.000 đồng. Loại phòng riêng có nhà vệ sinh trên xe có thể lên đến 850.000 đồng. Bạn nên kiểm tra lại giá nếu đi dịp lễ, Tết.',
          'Trước khi đặt vé, hãy xem giờ khởi hành, nơi lên xe và điểm trả khách. Nếu nhà xe có xe trung chuyển, bạn nên hỏi trước địa chỉ của mình có nằm trong khu vực đón trả hay không.',
        ],
      },
      {
        heading: 'Xe riêng',
        paragraphs: [
          'Thuê xe riêng, gia đình tự chọn giờ đi, lên xe tại nhà và xuống tại khách sạn. Nếu muốn nghỉ ở Bảo Lộc hoặc ghé ăn trưa dọc đường, bạn có thể đưa các điểm này vào lịch từ đầu.',
          'Giá tính cho cả xe. Theo [bảng giá 2027](/bang-gia), một chiều Sài Gòn – Đà Lạt là 5.500.000 đồng với Kia Carnival (6 khách), 6.000.000 đồng với Ford Transit D’Car (9 đến 11 khách) và 6.800.000 đồng với Solati D’Car (9 đến 12 khách).',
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
          'Để so sánh chi phí cho cùng một chuyến đi, hãy cộng cả tiền taxi đến điểm lên xe và từ bến về khách sạn nếu nhà xe không có dịch vụ trung chuyển phù hợp.',
        ],
      },
      {
        heading: 'Khi nào nên chọn xe riêng',
        list: [
          'Đi cùng người lớn tuổi hoặc trẻ nhỏ, cần dừng nghỉ theo sức của cả nhà.',
          'Muốn đi ban ngày và ghé vài điểm trên đường.',
          'Mang nhiều hành lý, xe đẩy em bé hoặc đồ cồng kềnh.',
          'Cần xe ở lại Đà Lạt để đi lại trong những ngày lưu trú. Khi đó bạn chọn gói 2 ngày 1 đêm hoặc 3 ngày 2 đêm.',
        ],
      },
      {
        paragraphs: [
          'Đi một hoặc hai người, ít hành lý và thuận giờ xe chạy, bạn thường tiết kiệm hơn khi mua vé giường nằm. Nếu cả gia đình đi cùng, hãy so tổng tiền vé với giá thuê xe đón tận nhà.',
        ],
      },
    ],
    related: ['di-da-lat-cung-ong-ba-va-tre-nho', 'doan-16-khach-nen-di-xe-gi'],
    routes: ['sai-gon-di-da-lat'],
    vehicles: ['kia-carnival', 'ford-transit-dcar-limousine'],
    en: {
      slug: 'saigon-to-da-lat-private-car-or-sleeper-bus',
      imageAlt: 'HTH Ford Transit D’Car beside a tea hill in the mist',
      title: 'Saigon to Da Lat: private car or sleeper bus?',
      metaTitle: 'Saigon to Da Lat: private car with driver or sleeper bus?',
      description:
        'Private car with driver or sleeper bus from Ho Chi Minh City to Da Lat: total cost for your group, timing, pickup, luggage and when the bus makes more sense.',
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
            'The price is per car. On our 2027 rates, one way to Da Lat costs 5,500,000 dong in a Kia Carnival (6 passengers), 6,000,000 in a Ford Transit D’Car (9 to 11) and 6,800,000 in a Solati D’Car (9 to 12).',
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
    title: 'Từ TP.HCM đi The Bluffs Hồ Tràm, mấy giờ nên khởi hành?',
    metaTitle: 'The Bluffs Hồ Tràm: mấy giờ xe đón để kịp tee-off?',
    description:
      'Tính giờ rời TP.HCM theo giờ phát bóng tại The Bluffs Hồ Tràm và chọn xe đủ chỗ cho cả nhóm cùng túi gậy.',
    category: 'Golf',
    minutes: 3,
    published: '2026-12-17',
    lead:
      'Nếu giờ phát bóng là 6 giờ 30, bạn nên rời trung tâm TP.HCM từ khoảng 3 giờ sáng. Cách tính này dành sẵn một giờ tại sân để làm thủ tục và khởi động.',
    image: '/img/photos/v1/transitdcar/14-1600.webp',
    imageAlt: 'Bốn bộ gậy golf trong cốp sau Ford Transit D’Car buổi tối',
    sections: [
      {
        heading: 'Cách tính',
        paragraphs: [
          'Sân golf The Bluffs có 18 lỗ, do Greg Norman thiết kế trên những đồi cát ven biển Hồ Tràm. Từ trung tâm Quận 1 đến sân khoảng 130 km, thường mất 2 giờ 30 phút khi đường thoáng.',
          'Hãy tính lùi 3 giờ 30 phút từ giờ phát bóng. Trong đó, bạn dành khoảng 2 giờ 30 phút cho quãng đường từ TP.HCM và một giờ để làm thủ tục, thay giày và khởi động tại sân.',
        ],
        list: [
          'Tee-off 6 giờ 30: tới sân khoảng 5 giờ 30, xe đón khoảng 3 giờ.',
          'Tee-off 7 giờ 30: tới sân khoảng 6 giờ 30, xe đón khoảng 4 giờ.',
          'Tee-off 9 giờ: tới sân khoảng 8 giờ, xe đón khoảng 5 giờ 30. Khởi hành càng muộn thì càng phải trừ hao thời gian ra khỏi thành phố.',
        ],
      },
      {
        paragraphs: [
          'Các giờ đón trên tính từ trung tâm Quận 1. Nếu nhóm ở nhiều địa chỉ, hãy báo trước từng điểm đón để HTH tính thêm thời gian di chuyển.',
        ],
      },
      {
        heading: 'Bốn bộ gậy, một chiếc Transit D’Car',
        paragraphs: [
          'Cốp Ford Transit D’Car có thể xếp đứng bốn bộ gậy mà không cần gập ghế. Nếu cả nhóm mang thêm vali, hãy gửi số lượng để HTH kiểm tra chỗ trống còn lại.',
          'Nếu muốn đi BMW 5 Series, bạn nên báo số túi gậy và kích thước túi để HTH kiểm tra cốp xe trước.',
        ],
      },
      {
        heading: 'Đi thẳng từ sân bay',
        paragraphs: [
          'Bạn có thể đặt xe đi thẳng từ Tân Sơn Nhất đến The Bluffs. Khi gửi số hiệu chuyến bay, nhớ cho HTH biết giờ phát bóng và số bộ gậy cần chở.',
        ],
      },
      {
        heading: 'Giá',
        paragraphs: [
          'Theo [bảng giá 2027](/bang-gia), gói một ngày Sài Gòn – sân The Bluffs là 3.200.000 đồng với Ford Transit D’Car, 3.500.000 đồng với Solati D’Car và 3.800.000 đồng với Kia Carnival hoặc BMW 5 Series. Giá tính cho cả xe, đã gồm tài xế, nhiên liệu, phí cầu đường và bảo hiểm hành khách.',
        ],
      },
    ],
    related: ['chon-xe-theo-so-vali', 'di-vung-tau-trong-ngay-lich-trinh-mau'],
    routes: ['sai-gon-di-ho-tram'],
    vehicles: ['ford-transit-dcar-limousine', 'bmw-520i'],
    en: {
      slug: 'the-bluffs-ho-tram-pickup-time-from-tee-time',
      imageAlt: 'Four golf bags in the back of a Ford Transit D’Car at night',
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
            'On our 2027 rates, a day trip from Saigon to The Bluffs costs 3,200,000 dong in a Ford Transit D’Car, 3,500,000 in a Solati D’Car and 3,800,000 in a Kia Carnival or BMW 5 Series. That is for the whole car and includes the driver, fuel, tolls and passenger insurance.',
          ],
        },
      ],
    },
  },
  {
    slug: 'gia-dinh-6-nguoi-carnival-hay-solati',
    title: 'Gia đình 6 người nên chọn Kia Carnival hay Solati D’Car?',
    metaTitle: 'Gia đình 6 người nên thuê Kia Carnival hay Solati D’Car?',
    description:
      'So sánh chỗ ngồi, sức chứa vali và giá thuê Carnival với Solati cho gia đình 6 người đi sân bay, Vũng Tàu hoặc Đà Lạt.',
    category: 'Chọn xe',
    minutes: 3,
    published: '2026-12-17',
    lead:
      'Sáu người có thể đi chung một chiếc Carnival. Nhưng nếu mỗi người mang một vali lớn, gia đình cần tính lại chỗ để hành lý trước khi đặt xe.',
    image: '/img/photos/v1/pages/bai-gia-dinh-6-nguoi.webp',
    imageAlt: 'Hai ghế thương gia hàng hai và hàng ghế cuối trong khoang xe bảy chỗ',
    sections: [
      {
        heading: 'Kia Carnival',
        paragraphs: [
          'Kia Carnival chở được 6 khách và có chỗ cho khoảng 4 vali lớn. Nếu cả nhà dùng chung vài vali, đây là lựa chọn gọn gàng cho chuyến ra sân bay.',
          'Nếu mỗi người có một vali lớn, tổng cộng 6 chiếc sẽ vượt sức chứa của cốp Carnival.',
        ],
      },
      {
        heading: 'Solati D’Car',
        paragraphs: [
          'Solati D’Car có từ 9 đến 12 chỗ cho khách, khoang sau để được khoảng 5 vali lớn cùng túi xách. Nếu có chiếc thứ sáu, hãy nhờ HTH kiểm tra kích thước trước khi chọn xe.',
          'Với gia đình 6 người, lợi thế của Solati là có thể chọn chỗ ngồi thoải mái hơn. Điều này đáng cân nhắc nếu ông bà muốn ngả lưng nghỉ trên đường đi Đà Lạt.',
        ],
      },
      {
        heading: 'Chênh lệch giá',
        paragraphs: ['Bảng giá 2027 dưới đây tính cho cả xe. Bạn có thể so sánh khoản chênh lệch trên đúng tuyến gia đình dự định đi.'],
        list: [
          'Sân bay Tân Sơn Nhất về trung tâm, một chiều: Carnival 1.100.000 đồng, Solati D’Car 1.300.000 đồng.',
          'Vũng Tàu đi về trong ngày: Carnival 3.200.000 đồng, Solati D’Car 3.500.000 đồng.',
          'Đà Lạt một chiều: Carnival 5.500.000 đồng, Solati D’Car 6.800.000 đồng.',
        ],
      },
      {
        paragraphs: [
          'Ford Transit D’Car (9 đến 11 khách) có giá 1.200.000 đồng ra sân bay và 6.000.000 đồng đi Đà Lạt, đều nằm giữa hai xe trên. Riêng Vũng Tàu trong ngày là 3.000.000 đồng, thấp hơn cả Carnival.',
        ],
      },
      {
        heading: 'Cách chúng tôi tư vấn',
        list: [
          'Đi trong thành phố hoặc ra sân bay, không quá 4 vali lớn: Carnival.',
          'Vũng Tàu, Hồ Tràm, hành lý gọn: Carnival.',
          'Với 5 vali lớn hoặc xe đẩy em bé, bạn nên hỏi về Solati. Nếu có 6 vali, hãy xác nhận trước cách xếp đồ với HTH.',
          'Đi Đà Lạt, giá Solati cao hơn Carnival 1.300.000 đồng cho cả xe. Chia đều cho 6 người, mỗi người trả thêm khoảng 217.000 đồng để có thêm không gian ngồi suốt chặng đường.',
        ],
      },
      {
        paragraphs: [
          'Khi gọi đặt xe, hãy nói rõ cả nhà đi 6 người, mang bao nhiêu vali lớn và có xe đẩy hay không. HTH sẽ kiểm tra chỗ để đồ trước khi xác nhận xe.',
        ],
      },
    ],
    related: ['chon-xe-theo-so-vali', 'doan-16-khach-nen-di-xe-gi'],
    routes: ['sai-gon-di-vung-tau', 'sai-gon-di-da-lat'],
    vehicles: ['kia-carnival', 'hyundai-solati-dcar-limousine', 'ford-transit-dcar-limousine'],
    en: {
      slug: 'family-of-six-carnival-or-solati',
      imageAlt: 'Second-row business seats and the rear bench inside a seven-seat car',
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
            'The Carnival takes 6 passengers and 4 large cases. It has power sliding doors and two captain seats in the second row. Around the city, to the airport, or on a two or three hour run like Vung Tau or Ho Tram, it is the neater choice, and usually costs less than the Solati.',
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
          paragraphs: ['On our 2027 rates, per car:'],
          list: [
            'Tan Son Nhat Airport to the city centre, one way: Carnival 1,100,000 dong, Solati D’Car 1,300,000.',
            'Vung Tau day trip: Carnival 3,200,000 dong, Solati D’Car 3,500,000.',
            'Da Lat one way: Carnival 5,500,000 dong, Solati D’Car 6,800,000.',
          ],
        },
        {
          paragraphs: [
            'The Ford Transit D’Car (9 to 11 passengers) costs 1,200,000 dong to the airport and 6,000,000 to Da Lat, between the other two. A Vung Tau day trip is 3,000,000, less than the Carnival.',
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

/** English copies kept in their own file (data/guidesEn.ts) join the Vietnamese guide they pair with. */
export const articles: Article[] = written.map((a) => (guidesEn[a.slug] ? { ...a, en: guidesEn[a.slug] } : a));

export const articleBySlug = Object.fromEntries(articles.map((a) => [a.slug, a]));
