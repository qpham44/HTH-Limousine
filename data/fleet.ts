import type { Locale } from '@/lib/i18n';
import { formatVnd, type NamedVehicle } from '@/lib/quote';
import type { RateColumn } from '@/data/rates';
import fleetPhotos from '@/data/fleetPhotos.json';

/**
 * Fleet data. Every claim here is either visible in the photograph or was
 * confirmed by HTH. No model years, no invented on-board equipment —
 * per the interview of 2 Sep 2026, specifications stay out until HTH supplies them.
 */

export interface Vehicle {
  slug: string;
  /** bus29 has no tariff in the quote tool yet, so it is not offered in the booking form. */
  key: NamedVehicle;
  name: string;
  nameEn: string;
  category: string;
  categoryEn: string;
  seats: string;
  seatsEn: string;
  luggage: string;
  luggageEn: string;
  /** One honest sentence about what the car is for. */
  blurb: string;
  blurbEn: string;
  intro: string;
  introEn: string;
  hero: string;
  heroAlt: string;
  gallery: { src: string; alt: string; altEn: string }[];
  /** Anchored to the published reference table. Absent = price on request (no verified price yet). */
  from?: { label: string; labelEn: string; amount: number };
  /** Column in the published rate table, when the survey covers this class. */
  rateColumn?: RateColumn;
  /** Longer copy under the prices. Paragraphs may hold [text](/path) links. */
  guide?: { heading: string; paragraphs: string[] }[];
  guideEn?: { heading: string; paragraphs: string[] }[];
  /** Services this vehicle is actually the right answer for. */
  services: string[];
}

const baseFleet: Vehicle[] = [
  {
    slug: 'hyundai-solati-dcar-limousine',
    key: 'solati',
    name: 'Hyundai Solati D’Car',
    nameEn: 'Hyundai Solati D’Car',
    category: 'Limousine D’Car · 9–12 chỗ',
    categoryEn: 'D’Car limousine · 9–12 seats',
    seats: '9 – 12 khách',
    seatsEn: '9 – 12 passengers',
    luggage: 'Khoang sau để được 5 vali lớn và túi xách.',
    luggageEn: 'A separate rear hold that takes five large cases and soft bags',
    blurb: 'Trần cao, có thể đứng thẳng trong khoang. Dòng xe được khách hàng đặt nhiều nhất.',
    blurbEn: 'A high roof you can stand up in. The car our customers ask for most.',
    intro:
      'Trên đường đi Đà Lạt, bạn có thể ngả ghế da để nghỉ hoặc dùng bàn gỗ giữa hai hàng ghế. Vali được xếp ở khoang riêng phía sau, để lối đi trong xe thông thoáng.',
    introEn:
      'Deep-reclining leather seats, a wood table between the rows, and a separate luggage hold at the back. It handles a city morning and a Saigon–Đà Lạt run equally well.',
    guide: [
      {
        heading: 'Solati D’Car chở được bao nhiêu người?',
        paragraphs: [
          'Hyundai Solati D’Car có bản 9 chỗ và bản 12 chỗ. Do trần xe cao đủ để người lớn đứng trong khoang, ông bà lên xuống hay ra vào ghế đều dễ hơn.',
          'Hành lý để riêng ở khoang phía sau, xếp vừa 5 vali lớn và túi xách. Nhờ vậy, lối đi giữa hai hàng ghế vẫn thoáng, không bị vướng đồ đạc.',
        ],
      },
      {
        heading: 'Giá thuê limousine Solati D’Car',
        paragraphs: [
          'Chuyến đưa đón sân bay Tân Sơn Nhất và trung tâm có giá 1.300.000đ một chiều. Trong nội thành, giá thuê nửa ngày là 2.000.000đ, còn trọn ngày 8 đến 10 giờ là 2.800.000đ.',
          'Đi [Đà Lạt](/tuyen-duong/sai-gon-di-da-lat), giá xe là 6.800.000đ một chiều, 10.500.000đ cho 2 ngày 1 đêm và 12.000.000đ cho 3 ngày 2 đêm. Mức này tính cho cả xe, chưa gồm VAT. Với chuyến từ 2 ngày trở lên, chi phí ăn nghỉ của tài xế sẽ tách thành một dòng riêng trong báo giá.',
        ],
      },
      {
        heading: 'Khi nào nên chọn Solati D’Car?',
        paragraphs: [
          'Bạn nên chọn Solati D’Car cho chuyến đi từ ba giờ trở lên như Đà Lạt, Nha Trang, Phan Thiết hay miền Tây. Ghế da ngả sâu cùng bàn gỗ đặt giữa hai hàng ghế khá tiện cho gia đình nhiều thế hệ hoặc nhóm công tác cần trao đổi trên đường.',
          'Còn nếu chỉ đi trong nội thành hoặc đi golf, [Ford Transit D’Car](/doi-xe/ford-transit-dcar-limousine) có giá thấp hơn nhưng vẫn đủ rộng cho 9 đến 12 khách.',
        ],
      },
      {
        heading: 'Đi hơn 12 người thì sao?',
        paragraphs: [
          'Đoàn 13 đến 16 người có thể đi [xe 16 chỗ](/doi-xe/ford-transit-16-cho) hoặc chia sang hai xe limousine để ai cũng có ghế ngả. Bạn chỉ cần gửi số khách và số vali, HTH sẽ báo giá cả hai phương án để bạn so sánh.',
        ],
      },
    ],
    guideEn: [
      {
        heading: 'How many people fit in the Solati D’Car?',
        paragraphs: [
          'It comes in a 9-seat and a 12-seat version. The roof is high enough for an adult to stand, which makes getting to a seat easier for older passengers.',
          'Bags go in a separate hold at the back, with room for five large suitcases, so the aisle stays clear.',
        ],
      },
      {
        heading: 'What does it cost with a driver?',
        paragraphs: [
          'A transfer between Tan Son Nhat airport and the city centre is 1,300,000 dong one way. In the city, a half day is 2,000,000 and a full day of 8 to 10 hours is 2,800,000.',
          '[Da Lat](/en/routes/saigon-to-da-lat) is 6,800,000 one way, 10,500,000 for two days and a night, and 12,000,000 for three days and two nights. VAT is extra. On overnight trips the driver’s meals and room are a separate line.',
        ],
      },
      {
        heading: 'When to choose it',
        paragraphs: [
          'Take it for drives of three hours or more, such as Da Lat, Nha Trang, Phan Thiet or the Mekong Delta. The seats recline deeply and there is a wooden table between the rows. For city trips or golf, the [Ford Transit D’Car](/en/fleet/ford-transit-dcar-limousine) costs less.',
          'If you are 13 to 16 people, choose the [16-seat van](/en/fleet/ford-transit-16-cho) or two limousines. Send your numbers and we will quote both.',
        ],
      },
    ],
    hero: '/img/photos/v1/solati/hero.webp',
    heroAlt: 'Hyundai Solati D’Car bên hồ lúc hoàng hôn',
    gallery: [],
    from: { label: 'Đón/tiễn sân bay', labelEn: 'Airport transfer', amount: 1_300_000 },
    rateColumn: 'solati',
    services: ['dua-don-san-bay-tan-son-nhat', 'thue-xe-theo-ngay', 'tour-du-lich'],
  },
  {
    slug: 'ford-transit-dcar-limousine',
    key: 'transitdcar',
    name: 'Ford Transit D’Car',
    nameEn: 'Ford Transit D’Car',
    category: 'Limousine D’Car · 9–12 chỗ',
    categoryEn: 'D’Car limousine · 9–12 seats',
    seats: '9 – 12 khách',
    seatsEn: '9 – 12 passengers',
    luggage: 'Cốp sau sâu, xếp vừa bốn bộ gậy golf',
    luggageEn: 'A deep rear hold. Four golf bags fit standing',
    blurb: 'Ghế da ngả, bàn gấp và rèm che riêng cho từng khoang.',
    blurbEn: 'Reclining leather, folding tables, a curtain for each bay.',
    intro:
      'Từ những chuyến đón đoàn ở sân bay đến buổi đi chơi golf lúc sáng sớm, Ford Transit D’Car có đủ không gian để khách ngả ghế nghỉ trong khi hành lý được xếp riêng ở phía sau.',
    introEn:
      'The D’Car conversion on a Ford Transit: a wide cabin, and business-class seats the moment the sliding door opens. A familiar choice for foreign delegations and early tee times.',
    guide: [
      {
        heading: 'Transit D’Car chở được bao nhiêu người?',
        paragraphs: [
          'Ford Transit D’Car có bản 9 chỗ và bản 12 chỗ. Bản 9 chỗ hợp với chuyến cần ngồi rộng, bản 12 chỗ hợp khi đoàn đông hơn. Khi đặt, bạn báo số khách và mục đích chuyến đi để HTH xếp đúng bản.',
          'Nhóm 7 đến 10 người thường thấy dòng này vừa vặn nhất vì rộng hơn xe 7 chỗ mà cả đoàn vẫn đi chung một xe. Khoang sau xếp vừa 4 bộ gậy golf hoặc vali của cả nhóm cho chuyến ngắn ngày.',
        ],
      },
      {
        heading: 'Giá thuê limousine Transit D’Car',
        paragraphs: [
          'Đưa đón giữa sân bay Tân Sơn Nhất và trung tâm có giá 1.200.000đ một chiều. Trong nội thành, thuê nửa ngày là 1.900.000đ, còn trọn ngày 8 đến 10 giờ là 2.500.000đ.',
          'Đi Vũng Tàu, giá xe là 2.600.000đ một chiều, 3.000.000đ đi về trong ngày và 5.500.000đ cho 2 ngày 1 đêm. Giá này tính trọn xe, chưa gồm VAT. Bạn xem thêm bài [giá thuê xe limousine 9 chỗ](/cam-nang/gia-thue-xe-limousine-9-cho-tphcm).',
        ],
      },
      {
        heading: 'Transit D’Car hay Solati D’Car?',
        paragraphs: [
          'Trên phần lớn các tuyến, Transit D’Car có giá thấp hơn, hợp với chuyến ngắn, đi họp hoặc đi golf. [Hyundai Solati D’Car](/doi-xe/hyundai-solati-dcar-limousine) có trần đứng được và khoang vali riêng nên hợp hơn khi đi đường dài hoặc mang nhiều hành lý.',
          'Bài [so sánh Solati D’Car và Transit D’Car](/cam-nang/solati-dcar-hay-transit-dcar) phân tích rõ từng điểm khác nhau của hai dòng xe.',
        ],
      },
      {
        heading: 'Chuyến nào nên đi Transit D’Car?',
        paragraphs: [
          'Xe hợp với đoàn công ty đi họp trong ngày, nhóm bạn ra biển cuối tuần hay nhóm chơi golf xuất phát từ sáng sớm. Ghế da ngả được và có rèm che nên mọi người dễ chợp mắt trên đường.',
          'Nếu đi tới 16 người và ưu tiên chi phí, bạn xem dòng [xe 16 chỗ](/doi-xe/ford-transit-16-cho).',
        ],
      },
    ],
    guideEn: [
      {
        heading: 'How many people fit in the Transit D’Car?',
        paragraphs: [
          'It comes in a 9-seat and a 12-seat version. The 9-seat suits trips where you want more room, the 12-seat suits a larger group. Tell us how many you are and what the trip is for, and we will send the right one.',
          'Groups of 7 to 10 find it the easiest fit: roomier than a seven-seat car, and everyone still travels together. The rear hold takes four golf bags, or luggage for a short trip.',
        ],
      },
      {
        heading: 'What does it cost with a driver?',
        paragraphs: [
          'A transfer between Tan Son Nhat airport and the city centre is 1,200,000 dong one way. In the city, a half day is 1,900,000 and a full day of 8 to 10 hours is 2,500,000.',
          'Vung Tau is 2,600,000 one way, 3,000,000 for a day trip and 5,500,000 for two days and a night. You pay for the whole van. VAT is extra.',
        ],
      },
      {
        heading: 'Transit D’Car or Solati D’Car?',
        paragraphs: [
          'The Transit costs less on most routes and suits short trips, meetings and golf. The [Hyundai Solati D’Car](/en/fleet/hyundai-solati-dcar-limousine) has a roof high enough to stand under and a separate luggage hold, so it is better for long drives with a lot of bags.',
        ],
      },
    ],
    hero: '/img/photos/v1/transitdcar/hero.webp',
    heroAlt: 'Ford Transit D’Car mở cửa trượt, thấy ghế da bên trong',
    gallery: [],
    from: { label: 'Đón/tiễn sân bay', labelEn: 'Airport transfer', amount: 1_200_000 },
    rateColumn: 'transitdcar',
    services: ['dua-don-san-bay-tan-son-nhat', 'thue-xe-theo-gio', 'tour-du-lich'],
  },
  {
    slug: 'bmw-520i',
    key: 'bmw',
    name: 'BMW 5 Series',
    nameEn: 'BMW 5 Series',
    category: 'Sedan doanh nhân · 4 chỗ',
    categoryEn: 'Executive sedan · 4 seats',
    seats: '3 khách',
    seatsEn: '3 passengers',
    luggage: '2 vali lớn',
    luggageEn: 'Two large cases',
    blurb: 'Khoang xe yên tĩnh, hợp với những buổi cần chỉn chu và kín đáo.',
    blurbEn: 'A quiet cabin, for arrivals that call for composure.',
    intro:
      'BMW 5 Series phù hợp khi cần đón đối tác tại khách sạn hoặc đưa khách đến cuộc họp. Khoang xe riêng tư để khách nghỉ ngơi hay xem lại tài liệu trên đường.',
    introEn:
      'Meeting a partner under a hotel portico, taking the board to a meeting, following a diplomatic party. The chauffeur knows when to speak and when not to.',
    guide: [
      {
        heading: 'Ai nên thuê BMW 5 Series?',
        paragraphs: [
          'BMW 5 Series hợp để chở một đến ba khách, từ đón đối tác ở sân bay, đưa ban giám đốc đi công tác cho tới đi họp nhiều nơi trong ngày. Khoang sau yên tĩnh và đủ riêng tư, nên khách dễ gọi điện hay xem lại tài liệu ngay trên xe.',
          'Cốp xe xếp được 2 vali lớn. Nếu khách mang nhiều hành lý hơn hoặc đi từ bốn người, bạn chuyển sang [Kia Carnival](/doi-xe/kia-carnival) sẽ vừa vặn hơn.',
        ],
      },
      {
        heading: 'Giá thuê BMW 5 Series có tài xế',
        paragraphs: [
          'Đưa đón giữa sân bay Tân Sơn Nhất và trung tâm giá 1.500.000đ một chiều. Chạy trong nội thành thì nửa ngày 2.000.000đ, còn trọn ngày 8 đến 10 giờ là 2.800.000đ.',
          'Chặng Bình Dương hoặc Biên Hòa một ngày giá 3.000.000đ, còn Vũng Tàu trong ngày 3.500.000đ. Mức giá đã gồm tài xế, nhiên liệu, phí cầu đường và bảo hiểm hành khách, chưa gồm VAT.',
        ],
      },
      {
        heading: 'Thuê BMW đón đối tác cần chuẩn bị gì?',
        paragraphs: [
          'Bạn chỉ cần gửi cho HTH số hiệu chuyến bay, tên khách, địa chỉ khách sạn cùng lịch họp trong ngày. Tài xế sẽ canh theo giờ hạ cánh để đón, nên chuyến bay có trễ bạn cũng không phải gọi báo lại nhiều lần.',
          'Bạn xem thêm bài [đón đối tác nước ngoài cần chuẩn bị gì](/cam-nang/don-doi-tac-nuoc-ngoai-can-chuan-bi) để nắm danh sách việc nên làm trước ngày khách đến.',
        ],
      },
      {
        heading: 'Nên thuê theo giờ hay trọn ngày?',
        paragraphs: [
          'Chỉ có một cuộc họp thì bạn [thuê theo giờ](/thue-xe-theo-gio) cho gọn, tối thiểu 4 giờ. Còn khi lịch có từ hai cuộc hẹn ở hai quận trở lên, thuê trọn ngày thường thoải mái hơn vì xe chờ sẵn sau mỗi buổi.',
        ],
      },
    ],
    guideEn: [
      {
        heading: 'Who is the BMW 5 Series for?',
        paragraphs: [
          'One to three passengers: a guest arriving at the airport, a day of meetings around the city, or a manager travelling on business. The back seat is quiet enough for a phone call.',
          'The boot takes two large suitcases. With more luggage, or four people or more, choose the [Kia Carnival](/en/fleet/kia-carnival).',
        ],
      },
      {
        heading: 'What does a BMW with driver cost?',
        paragraphs: [
          'A transfer between Tan Son Nhat airport and the city centre is 1,500,000 dong one way. In the city, a half day is 2,000,000 and a full day of 8 to 10 hours is 2,800,000.',
          'A day in Binh Duong or Bien Hoa is 3,000,000, and a day trip to Vung Tau is 3,500,000. Prices include the driver, fuel, tolls and passenger insurance. VAT is extra.',
        ],
      },
      {
        heading: 'By the hour or for the day?',
        paragraphs: [
          'For a single meeting, book [by the hour](/en/hourly-chauffeur-hire), with a minimum of four hours. For two or more meetings in different districts, a full day is usually easier, because the car waits for you after each one.',
        ],
      },
    ],
    hero: '/img/photos/v1/bmw/hero.webp',
    heroAlt: 'BMW 5 Series màu xanh đậm đỗ bên bờ sông Sài Gòn',
    gallery: [],
    from: { label: 'Đón/tiễn sân bay', labelEn: 'Airport transfer', amount: 1_500_000 },
    rateColumn: 'bmw',
    services: ['dua-don-san-bay-tan-son-nhat', 'thue-xe-theo-gio', 'thue-xe-doanh-nghiep'],
  },
  {
    slug: 'kia-carnival',
    key: 'carnival',
    name: 'Kia Carnival',
    nameEn: 'Kia Carnival',
    category: 'MPV · 7 chỗ',
    categoryEn: 'MPV · 7 seats',
    seats: '6 khách',
    seatsEn: '6 passengers',
    luggage: '4 vali lớn',
    luggageEn: 'Four large cases',
    blurb: 'Cửa trượt điện, hàng ghế thứ hai là ghế thương gia độc lập.',
    blurbEn: 'Power sliding doors and captain seats in the second row.',
    intro:
      'Với gia đình hoặc nhóm công tác 4–5 người, Kia Carnival còn khá nhiều chỗ để hành lý. Cửa trượt điện giúp khách lên xuống dễ dàng khi xe đỗ sát lề hoặc cạnh xe khác.',
    introEn:
      'Room for a family or a working group of four or five, with the boot still free. The power sliding doors make boarding easy in tight downtown kerbside spots.',
    guide: [
      {
        heading: 'Kia Carnival chở được mấy người?',
        paragraphs: [
          'Bản Carnival của HTH là xe 7 chỗ, đi được 6 khách cùng một tài xế. Khoang hành lý phía sau chứa được 4 vali lớn, đủ cho một gia đình đi từ sân bay về hoặc đi nghỉ vài ngày.',
          'Trường hợp đoàn có 7 khách và bạn đang tìm Carnival 8 chỗ, hãy cân nhắc [Ford Transit D’Car](/doi-xe/ford-transit-dcar-limousine) chở được 9 đến 12 khách. Nhiều tuyến đi bằng Transit D’Car có mức giá ngang hoặc thấp hơn Carnival.',
        ],
      },
      {
        heading: 'Giá thuê Kia Carnival có tài xế',
        paragraphs: [
          'Chặng đưa đón giữa sân bay Tân Sơn Nhất và trung tâm thành phố giá 1.100.000đ một chiều. Nếu thuê đi trong nội thành, nửa ngày là 1.900.000đ, còn trọn ngày 8 đến 10 giờ là 2.500.000đ.',
          'Với tuyến Vũng Tàu, xe có giá 3.000.000đ một chiều và 3.200.000đ cho chuyến đi về trong ngày. Mức giá trên đã gồm tài xế, nhiên liệu, phí cầu đường và bảo hiểm hành khách, chưa gồm VAT.',
        ],
      },
      {
        heading: 'Khi nào nên chọn Carnival?',
        paragraphs: [
          'Dòng này hợp với gia đình có trẻ nhỏ hay ông bà nhờ cửa lùa điện mở rộng, bước lên dễ hơn so với xe gầm cao. Hàng ghế thứ hai bố trí hai ghế tách riêng, ngả lưng thoải mái khi chạy đường dài.',
          'Khi đi họp chỉ có một đến ba khách, bạn có thể đổi sang [BMW 5 Series](/doi-xe/bmw-520i). Nếu đoàn mang nhiều hành lý và còn phân vân, bài [gia đình 6 người đi Carnival hay Solati](/cam-nang/gia-dinh-6-nguoi-carnival-hay-solati) sẽ giúp bạn dễ so sánh.',
        ],
      },
      {
        heading: 'Thuê Carnival theo ngày hay theo tháng?',
        paragraphs: [
          'Chỉ cần xe vài buổi thì bạn cứ [thuê theo ngày](/thue-xe-theo-ngay). Còn nếu dùng xe gần như mỗi ngày làm việc, bạn nên xem qua [thuê xe theo tháng](/thue-xe-theo-thang) rồi gửi lộ trình cho HTH để nhận báo giá riêng.',
        ],
      },
    ],
    guideEn: [
      {
        heading: 'How many people fit in the Carnival?',
        paragraphs: [
          'Our Carnival is the seven-seat version: six passengers and the driver. The boot holds four large suitcases, enough for a family arriving from the airport or going away for a few days.',
          'If you are seven people looking for an eight-seat car, take the [Ford Transit D’Car](/en/fleet/ford-transit-dcar-limousine), which seats 9 to 12. On many routes it costs the same or less.',
        ],
      },
      {
        heading: 'What does a Kia Carnival with driver cost?',
        paragraphs: [
          'A transfer between Tan Son Nhat airport and the city centre is 1,100,000 dong one way. In the city, a half day is 1,900,000 and a full day of 8 to 10 hours is 2,500,000.',
          'Vung Tau is 3,000,000 one way and 3,200,000 for a day trip. Prices include the driver, fuel, tolls and passenger insurance. VAT is extra.',
        ],
      },
      {
        heading: 'When to choose it',
        paragraphs: [
          'The wide sliding doors make it easy for small children and older relatives to get in, and the second row has two separate reclining seats. For one to three people going to meetings, the [BMW 5 Series](/en/fleet/bmw-520i) is a better fit.',
          'If you need the car on most working days, ask us about [monthly hire](/en/monthly-car-hire).',
        ],
      },
    ],
    hero: '/img/photos/v1/carnival/hero.webp',
    heroAlt: 'Kia Carnival màu đen đỗ cạnh bờ biển',
    gallery: [],
    from: { label: 'Đón/tiễn sân bay', labelEn: 'Airport transfer', amount: 1_100_000 },
    rateColumn: 'carnival',
    services: ['dua-don-san-bay-tan-son-nhat', 'thue-xe-theo-gio', 'thue-xe-theo-ngay'],
  },
  {
    slug: 'ford-transit-16-cho',
    key: 'transit16',
    name: 'Ford Transit 16 chỗ',
    nameEn: 'Ford Transit 16-seat',
    category: 'Xe đoàn · 16 chỗ',
    categoryEn: 'Group van · 16 seats',
    seats: '16 khách',
    seatsEn: '16 passengers',
    luggage: 'Khoang sau chứa khoảng 10 vali cỡ vừa',
    luggageEn: 'Rear hold, around ten medium cases',
    blurb: 'Dòng xe đảm nhận phần lớn các chuyến hằng ngày của HTH.',
    blurbEn: 'The car that does most of HTH’s daily work.',
    intro:
      'HTH thường bố trí Ford Transit 16 chỗ cho các tuyến đưa đón nhân viên theo ca. Đây cũng là lựa chọn cho nhóm bạn đi chơi cuối tuần muốn ngồi chung một xe.',
    introEn:
      'Morning staff routes, factory shuttles, weekend tour groups. Nothing showy about it. A clean car that turns up on time, day after day.',
    hero: '/img/photos/v1/transit16/hero.webp',
    heroAlt: 'Ford Transit 16 chỗ màu bạc chạy ngang ruộng bậc thang',
    gallery: [],
    guide: [
      {
        heading: 'Xe 16 chỗ hợp với đoàn nào?',
        paragraphs: [
          'Ford Transit 16 chỗ hợp cho công ty đưa đón nhân viên theo ca, đoàn khách đi họp ở khu công nghiệp, hay nhóm bạn đi chơi cuối tuần muốn ngồi chung một xe. Khoang sau chứa được khoảng 10 vali cỡ vừa; nếu mỗi người mang theo một vali lớn, bạn nhớ gửi trước số lượng để HTH tính xem có cần thêm xe không.',
          'Còn với đoàn vừa đúng 16 người mà đi đường dài, bạn nên cân nhắc dòng xe rộng hơn để ngồi thoải mái. Bài [đoàn 16 khách nên đi xe gì](/cam-nang/doan-16-khach-nen-di-xe-gi) so sánh giữa một xe 16 chỗ và hai xe limousine.',
        ],
      },
      {
        heading: 'Xe 16 chỗ khác limousine D’Car thế nào?',
        paragraphs: [
          'Cùng là dòng Ford Transit nhưng khoang khách của hai xe lại bố trí khác nhau. Bản 16 chỗ lắp ghế thường để chở được nhiều người hơn, còn [Ford Transit D’Car](/doi-xe/ford-transit-dcar-limousine) chỉ giữ 9 đến 12 chỗ, bù lại có ghế da ngả, bàn gấp và rèm che cho từng khoang.',
          'HTH không có xe limousine 16 chỗ. Nhóm từ 12 người trở xuống muốn ngồi rộng rãi thì chọn [Ford Transit D’Car](/doi-xe/ford-transit-dcar-limousine) hoặc [Hyundai Solati D’Car](/doi-xe/hyundai-solati-dcar-limousine) bản 12 chỗ, còn đoàn đông hơn có thể tách thành hai xe D’Car hoặc đi một xe [Thaco 29 chỗ](/doi-xe/thaco-29-cho).',
        ],
      },
      {
        heading: 'Giá thuê xe 16 chỗ tính thế nào?',
        paragraphs: [
          'Với xe 16 chỗ, HTH báo giá riêng theo từng chuyến, dựa vào ngày đi, quãng đường, số giờ dùng xe và số đêm ở lại. Giá báo đã gồm xe, tài xế, nhiên liệu, phí cầu đường cùng bảo hiểm hành khách, nhưng chưa gồm VAT.',
          'Để ước lượng trước chi phí, bạn có thể tham khảo hai dòng xe gần nhất trong [bảng giá](/bang-gia). Nếu đi trọn ngày trong nội thành, Transit D’Car có giá 2.500.000đ và xe 29 chỗ là 2.800.000đ; còn đi Vũng Tàu trong ngày, hai dòng này lần lượt là 3.000.000đ và 4.200.000đ.',
        ],
      },
      {
        heading: 'Thuê xe 16 chỗ đưa đón nhân viên',
        paragraphs: [
          'Khi công ty cần xe chạy cố định hằng ngày, bạn chỉ cần gửi giờ vào ca, giờ tan ca và các điểm đón. HTH sẽ sắp thứ tự đón rồi báo giá theo lịch chạy thực tế. Bạn xem thêm trang [thuê xe doanh nghiệp](/thue-xe-doanh-nghiep) để nắm cách làm việc và xuất hóa đơn.',
        ],
      },
    ],
    guideEn: [
      {
        heading: 'Who is the 16-seat van for?',
        paragraphs: [
          'Companies moving staff by shift, visitors heading to a meeting at an industrial park, and friends who want to travel together for a weekend. The rear hold takes around ten medium cases. If everyone has a large one, send us the number first so we can tell you whether a second vehicle is needed.',
          'A full group of 16 on a long road may want more space. Our guide on [one van or two limousines for sixteen people](/en/guides/one-van-or-two-limousines-for-sixteen) compares the two.',
        ],
      },
      {
        heading: 'How is it different from a D’Car limousine?',
        paragraphs: [
          'Both start as a Ford Transit, but the cabins are different. The 16-seat van has standard seats, so it carries more people. The [Ford Transit D’Car](/en/fleet/ford-transit-dcar-limousine) keeps only 9 to 12, with reclining leather seats, folding tables and a curtain for each bay.',
          'HTH does not have a 16-seat limousine. Up to 12 people who want the wider seats can take the 12-seat [Ford Transit D’Car](/en/fleet/ford-transit-dcar-limousine) or [Hyundai Solati D’Car](/en/fleet/hyundai-solati-dcar-limousine). A larger group can split into two D’Cars or ride in one [29-seat Thaco](/en/fleet/thaco-29-cho).',
        ],
      },
      {
        heading: 'How is the price worked out?',
        paragraphs: [
          'We quote the 16-seat van trip by trip, from the date, the distance, the hours and any nights away. The quote covers the vehicle, chauffeur, fuel, tolls and passenger insurance. It excludes VAT.',
          'For a rough idea, look at the two nearest vehicles in our [price table](/en/rates). A full day in the city is 2,500,000 dong in the Transit D’Car and 2,800,000 in the 29-seat bus. A day trip to Vung Tau is 3,000,000 and 4,200,000.',
        ],
      },
    ],
    services: ['thue-xe-doanh-nghiep', 'tour-du-lich', 'thue-xe-theo-ngay'],
  },
  {
    slug: 'hyundai-universe-45-cho',
    key: 'bus45',
    name: 'Hyundai Universe 45 chỗ',
    nameEn: 'Hyundai Universe 45-seat',
    category: 'Xe khách · 45–47 chỗ',
    categoryEn: 'Coach · 45–47 seats',
    seats: '45 – 47 khách',
    seatsEn: '45 – 47 passengers',
    luggage: 'Khoang hành lý dưới sàn',
    luggageEn: 'Under-floor luggage hold',
    blurb: 'Phục vụ hội nghị, team building và đưa đón sự kiện.',
    blurbEn: 'Conferences, company trips, event shuttles.',
    intro:
      'Hyundai Universe có ghế ngả với tựa chân, khoang hành lý dưới sàn và micro cho hướng dẫn viên. Nếu đoàn cần nhiều xe, một điều phối viên của HTH sẽ phụ trách chung.',
    introEn:
      'Reclining seats with footrests, an under-floor hold, and a PA system for the guide. A movement of several hundred guests still runs through one coordinator.',
    guide: [
      {
        heading: 'Khi nào nên thuê xe 45 chỗ?',
        paragraphs: [
          'Bạn nên thuê xe 45 chỗ khi đoàn từ 30 người trở lên, như công ty đi du lịch, dự hội nghị, trường học hoặc đoàn đi lễ. Xe có hầm hành lý dưới sàn, micro cho hướng dẫn viên và ghế ngả để nghỉ lưng trên đường dài.',
          'Còn nếu đoàn chỉ khoảng 20 đến 25 người, chọn [xe 29 chỗ](/doi-xe/thaco-29-cho) sẽ đỡ tốn kém và dễ vào đường nhỏ hơn.',
        ],
      },
      {
        heading: 'Giá thuê xe 45 chỗ là bao nhiêu?',
        paragraphs: [
          'Đi nội thành, xe 45 chỗ giá 3.200.000đ một ngày 8 đến 10 giờ, còn nửa ngày là 2.400.000đ. Với chuyến đi về trong ngày, tuyến Tây Ninh giá 5.000.000đ và tuyến Vũng Tàu 5.500.000đ.',
          'Lịch 2 ngày 1 đêm đi Vũng Tàu giá 8.000.000đ, còn tuyến [Nha Trang](/tuyen-duong/sai-gon-di-nha-trang) 3 ngày 2 đêm là 18.000.000đ. Các mức giá này chưa gồm VAT; từ 2 ngày trở lên, ăn nghỉ của tài xế được tách thành một dòng riêng.',
        ],
      },
      {
        heading: 'Xe 45 chỗ tính ra mỗi người bao nhiêu tiền?',
        paragraphs: [
          'Đoàn 40 người đi Vũng Tàu trong ngày tốn khoảng 137.500đ mỗi người tiền xe, chưa gồm VAT. Số khách càng sát ghế xe thì tiền chia đầu người càng nhẹ.',
          'Khi đoàn khoảng 30 người, bạn nên so thêm phương án đi hai xe nhỏ bằng bảng giá đối chiếu trong bài [thuê xe 29 chỗ hay 45 chỗ](/cam-nang/thue-xe-29-cho-hay-45-cho-tphcm).',
        ],
      },
      {
        heading: 'Xe 45 chỗ đón khách ở đâu cho tiện?',
        paragraphs: [
          'Vì thân xe dài, khó vào hẻm và nhiều đường nhỏ, bạn nên hẹn đoàn ở cổng công ty, bãi xe khách sạn hoặc đoạn đường rộng có chỗ dừng.',
          'Trước khi đặt, bạn gửi điểm hẹn để HTH xem xe có vào được không và gợi ý chỗ khác nếu cần. Dù đoàn thuê nhiều xe, bạn vẫn chỉ làm việc với một điều phối viên.',
        ],
      },
    ],
    guideEn: [
      {
        heading: 'When does a 45-seat coach make sense?',
        paragraphs: [
          'It suits groups of 30 or more, such as company trips, conferences and schools. There is a luggage hold under the floor, a microphone for the guide and reclining seats for long drives.',
          'For 20 to 25 people, the [29-seat bus](/en/fleet/thaco-29-cho) costs less and copes better with small streets.',
        ],
      },
      {
        heading: 'What does a 45-seat coach with driver cost?',
        paragraphs: [
          'In the city, a full day is 3,200,000 dong and a half day 2,400,000. A day trip is 5,000,000 to [Tay Ninh](/en/routes/saigon-to-tay-ninh) and 5,500,000 to Vung Tau.',
          'Two days and a night in Vung Tau is 8,000,000, and three days and two nights in [Nha Trang](/en/routes/saigon-to-nha-trang) is 18,000,000. VAT is extra. On overnight trips the driver’s meals and room are a separate line.',
        ],
      },
      {
        heading: 'Where can the coach pick you up?',
        paragraphs: [
          'A full-size coach cannot enter many of the city’s lanes and narrow streets. Meet at your office gate, a hotel car park or a wide road where it can stop.',
          'Send us the meeting point before you book. We will tell you whether the coach can get there and suggest another spot if it cannot.',
        ],
      },
    ],
    hero: '/img/photos/v1/bus45/hero.webp',
    heroAlt: 'Xe Hyundai Universe 45 chỗ của HTH trên đường ven biển',
    gallery: [],
    from: { label: 'Nội thành trọn ngày', labelEn: 'City, full day', amount: 3_200_000 },
    rateColumn: 'bus45',
    services: ['thue-xe-doanh-nghiep', 'tour-du-lich'],
  },
  {
    slug: 'thaco-29-cho',
    key: 'bus29',
    name: 'Thaco 29 chỗ',
    nameEn: 'Thaco 29-seat',
    category: 'Xe khách · 29 chỗ',
    categoryEn: 'Coach · 29 seats',
    seats: '29 chỗ',
    seatsEn: '29 seats',
    luggage: 'Khoang hành lý dưới sàn',
    luggageEn: 'Under-floor luggage hold',
    blurb: 'Cỡ xe cho đoàn hai, ba chục người, khi xe 16 chỗ không đủ và xe 45 chỗ thì thừa.',
    blurbEn: 'For groups of twenty or so: too many for the 16-seat, too few for a 45-seat coach.',
    intro:
      'Thaco 29 chỗ phù hợp để đưa khách đi dự hội nghị hoặc tham quan trong ngày. Mỗi ô cửa có rèm che nắng. Vali được xếp trong khoang dưới sàn xe.',
    introEn:
      'A company group heading to a conference, or a short sightseeing trip. Cases go in the hold under the floor, and every window has its own curtain.',
    guide: [
      {
        heading: 'Xe 29 chỗ hợp với đoàn bao nhiêu người?',
        paragraphs: [
          'Xe 29 chỗ đi thoải mái nhất khi đoàn có khoảng 20 đến 25 người. Mỗi người ngồi một ghế vẫn dư vài chỗ để áo khoác với túi xách, còn vali thì xếp trong hầm dưới sàn xe.',
          'Đoàn từ 16 người trở xuống thì chọn [xe 16 chỗ](/doi-xe/ford-transit-16-cho) là vừa. Còn nếu đông hơn 28 người hoặc có thể thêm người vào phút cuối, bạn lấy [xe 45 chỗ](/doi-xe/hyundai-universe-45-cho) cho chắc.',
        ],
      },
      {
        heading: 'Giá thuê xe 29 chỗ một ngày là bao nhiêu?',
        paragraphs: [
          'Thuê xe 29 chỗ trọn ngày trong nội thành giá 2.800.000đ cho 8 đến 10 giờ, còn nửa ngày là 2.000.000đ. Với chuyến đi về trong ngày, tuyến Vũng Tàu hết 4.200.000đ, còn tuyến Tây Ninh hoặc Mỹ Tho, Bến Tre là 4.000.000đ.',
          'Chia đều theo đầu người, đoàn 25 người đi Vũng Tàu trong ngày tốn khoảng 168.000đ mỗi người tiền xe, chưa gồm VAT. Bạn xem đủ các tuyến trong [bảng giá](/bang-gia).',
        ],
      },
      {
        heading: 'Xe 29 chỗ hay hai xe nhỏ?',
        paragraphs: [
          'Đi chung một xe thì cả đoàn xuất phát lẫn tới nơi đều cùng lượt, hướng dẫn viên cũng dễ điểm danh hơn. Tách hai xe nhỏ sẽ hợp hơn khi đoàn đón ở hai khu xa nhau hoặc khách sạn nằm trong hẻm hẹp.',
          'Bạn xem thêm bài [đoàn 30 người nên thuê một xe 45 chỗ hay hai xe nhỏ](/cam-nang/thue-xe-29-cho-hay-45-cho-tphcm) để so giá từng phương án.',
        ],
      },
      {
        heading: 'Đặt xe 29 chỗ cần gửi thông tin gì?',
        paragraphs: [
          'Bạn cần gửi ngày đi, giờ đón, các điểm đón trả cùng số khách và số vali. Nếu đón ở đường nhỏ, bạn gửi trước vị trí để HTH tìm chỗ dừng xe thuận tiện cho cả đoàn.',
        ],
      },
    ],
    guideEn: [
      {
        heading: 'How many people is a 29-seat bus right for?',
        paragraphs: [
          'It works best for 20 to 25 people. Everyone has a seat, a few are left for coats and bags, and suitcases go in the hold under the floor.',
          'For 16 or fewer, look at the [16-seat van](/en/fleet/ford-transit-16-cho). For more than 28, or if people may join late, take the [45-seat coach](/en/fleet/hyundai-universe-45-cho).',
        ],
      },
      {
        heading: 'What does a 29-seat bus with driver cost?',
        paragraphs: [
          'In the city, a full day of 8 to 10 hours is 2,800,000 dong and a half day is 2,000,000. A day trip is 4,200,000 to Vung Tau and 4,000,000 to Tay Ninh, My Tho or Ben Tre.',
          'For 25 people going to Vung Tau and back, that is about 168,000 dong each, before VAT. All routes are in the [price table](/en/rates).',
        ],
      },
      {
        heading: 'What to send when you book',
        paragraphs: [
          'Send the date, the pick-up time, every stop, and the number of people and suitcases. If the pick-up is on a narrow street, share the location so we can find a place for the bus to stop.',
        ],
      },
    ],
    hero: '/img/photos/v1/bus29/hero.webp',
    heroAlt: 'Xe Thaco 29 chỗ của HTH trong khu nghỉ dưỡng ven biển',
    gallery: [],
    from: { label: 'Nội thành trọn ngày', labelEn: 'City, full day', amount: 2_800_000 },
    rateColumn: 'bus29',
    services: ['thue-xe-doanh-nghiep', 'tour-du-lich'],
  },
];

/** Price line for a card: "1.200.000₫", or "price on request" where HTH has not set one. */
export function priceText(v: Vehicle, locale: Locale = 'vi'): string {
  if (v.from) return `${formatVnd(v.from.amount, locale)}₫`;
  return locale !== 'vi' ? 'Price on request' : 'Liên hệ báo giá';
}

/**
 * Photography comes from the folders HTH maintains (see scripts/site-photos.py):
 * the first photo is the hero, every other photo goes in the gallery, so a
 * picture added to a folder can never be left off the site.
 */
type Photo = { src: string; alt: string; altEn: string };
const photos = fleetPhotos as Record<string, Photo[]>;

/** The order the fleet is shown in everywhere (set by the owner, 30 Nov 2026). */
const ORDER = [
  'bmw-520i',
  'kia-carnival',
  'ford-transit-dcar-limousine',
  'ford-transit-16-cho',
  'hyundai-solati-dcar-limousine',
  'thaco-29-cho',
  'hyundai-universe-45-cho',
];
const rank = (slug: string) => {
  const i = ORDER.indexOf(slug);
  return i === -1 ? ORDER.length : i;
};

export const fleet: Vehicle[] = baseFleet
  .map((v) => {
    const set = photos[v.slug];
    if (!set?.length) return v;
    const [hero, ...rest] = set;
    return { ...v, hero: hero.src, heroAlt: hero.alt, gallery: rest };
  })
  .sort((a, b) => rank(a.slug) - rank(b.slug));

export const fleetBySlug = Object.fromEntries(fleet.map((v) => [v.slug, v]));
export const fleetByKey = Object.fromEntries(fleet.map((v) => [v.key, v]));
