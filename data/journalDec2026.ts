import type { Article } from './journal';

/**
 * Ten guides edited and approved by the owner, December 2026. Vietnamese only.
 * Prose may contain [text](/path) links; JournalPages renders them.
 */
export const guidesDec2026: Article[] = [
  {
    slug: 'thue-xe-co-tai-xe-tphcm-can-biet-gi',
    title: 'Lần đầu thuê xe có tài xế ở TP.HCM, nên hỏi gì trước khi đặt?',
    metaTitle: 'Thuê xe có tài xế tại TP.HCM cần chuẩn bị gì?',
    description: 'Cách chọn xe theo số khách và hành lý, chọn hình thức thuê và kiểm tra báo giá trước khi đặt xe có tài xế tại TP.HCM.',
    category: 'Thuê xe',
    minutes: 3,
    published: '2026-12-24',
    lead: 'Bốn người đi họp trong thành phố và bốn người ra sân bay với tám chiếc vali cần hai chiếc xe rất khác nhau. Vì thế, khi hỏi giá thuê xe, ngoài số người đi cùng, bạn nên cho nhà xe biết cả đoàn mang theo những gì và cần xe đến mấy giờ.',
    image: '/img/photos/v1/carnival/04-1600.webp',
    imageAlt: 'Kia Carnival chạy qua cầu Ba Son lúc hoàng hôn',
    sections: [
      {
        heading: 'Bạn cần xe đưa đến nơi hay chờ để đi tiếp?',
        paragraphs: [
          'Nếu chỉ cần đón ở Tân Sơn Nhất và trả tại khách sạn, bạn có thể đặt một chuyến một chiều. Còn nếu muốn ghé khách sạn gửi hành lý, đi ăn trưa rồi đến văn phòng, hãy hỏi giá thuê theo giờ. Tại HTH, thời gian thuê tối thiểu cho gói này là 4 giờ.',
          'Với lịch di chuyển từ sáng đến chiều trong nội thành, bạn có thể thuê trọn ngày, thường từ 8 đến 10 giờ. Chuyến đi tỉnh rồi về trong ngày được tính theo tuyến. Riêng doanh nghiệp cần đưa đón nhân viên đều đặn có thể thuê theo tháng sau khi hai bên khảo sát tuyến và thống nhất giờ đón.',
          'Bạn có thể đối chiếu lịch của mình với [các ví dụ thuê xe theo giờ, theo ngày và theo tuyến](/cam-nang/thue-xe-theo-gio-theo-ngay-hay-theo-tuyen).',
        ],
      },
      {
        heading: 'Xe 7 chỗ có đủ cho 7 khách không?',
        image: {
          src: '/img/photos/v1/carnival/02-1600.webp',
          alt: 'Kia Carnival mở cửa trượt, hai vali chờ sẵn bên hông xe',
        },
        paragraphs: [
          'Với Kia Carnival của HTH, một trong bảy ghế dành cho tài xế. Xe chở tối đa 6 khách. Tương tự, BMW 5 Series có 3 ghế dành cho khách. Khi đi đông người, hãy hỏi số ghế còn lại khi đã dành chỗ cho tài xế và trưởng đoàn.',
        ],
        table: {
          head: [
            'Dòng xe',
            'Số khách tham khảo',
            'Chỗ để hành lý',
          ],
          rows: [
            [
              'BMW 5 Series',
              '1–3 khách',
              '2 vali lớn',
            ],
            [
              'Kia Carnival',
              '4–6 khách',
              '4 vali lớn',
            ],
            [
              'Limousine D’Car',
              'Nhóm 7–12 người, tùy phiên bản',
              'Solati có chỗ cho 5 vali lớn và túi xách',
            ],
            [
              'Ford Transit 16 chỗ',
              'Xác nhận số ghế khách khi đặt',
              'Khoảng 10 vali cỡ vừa',
            ],
            [
              'Xe 29 hoặc 45 chỗ',
              'Đoàn đông người',
              'Khoang hành lý dưới sàn',
            ],
          ],
        },
      },
      {
        paragraphs: [
          'Nếu mang theo xe lăn gấp, xe đẩy trẻ em, thùng hàng mẫu hay túi gậy golf, bạn nên gửi thêm kích thước. Xem trước [hình ảnh và thông số từng dòng xe](/doi-xe) cũng giúp bạn hình dung việc lên xuống xe, nhất là khi đi cùng người lớn tuổi.',
        ],
      },
      {
        heading: 'Một tin nhắn hỏi giá cần những gì?',
        paragraphs: [
          'Bạn có thể gửi cho HTH một tin nhắn như sau.',
          '“Ngày 18, gia đình tôi có 5 người, mang 3 vali lớn và một xe đẩy gấp. Nhờ HTH đón tại khách sạn ở Quận 1 lúc 8 giờ, ghé thêm một địa chỉ ở Bình Thạnh rồi đi Hồ Tràm. Gia đình chỉ cần xe chiều đi. Xin báo giúp giá đã gồm cả điểm đón thứ hai.”',
          'Khi đặt thật, nhớ ghi đủ ngày, tháng, địa chỉ và số điện thoại liên hệ. Nếu đón tại sân bay, hãy thêm số hiệu chuyến bay. Điểm nào còn có thể thay đổi, bạn cứ ghi rõ để hai bên thống nhất cách tính phí.',
        ],
      },
      {
        heading: 'Trước khi xác nhận chuyến',
        image: {
          src: '/img/photos/v1/solati/10-1600.webp',
          alt: 'Hyundai Solati trên con đường cổ thụ ở Sài Gòn',
        },
        paragraphs: [
          'Kiểm tra lại dòng xe, các điểm đón trả, giờ kết thúc và tổng tiền. Giá trọn gói của HTH đã gồm xe, tài xế, nhiên liệu theo lịch trình, phí cầu đường và bảo hiểm hành khách. Bạn nên hỏi thêm cách tính tiền nếu cần xe lâu hơn dự kiến và số liên hệ khi xe gặp sự cố.',
          'Sau khi nhận lịch qua điện thoại, Zalo hoặc [biểu mẫu đặt xe](/dat-xe), điều phối viên sẽ liên hệ để thống nhất xe và giá. Trước giờ đi, HTH gửi tên tài xế, số điện thoại và biển số xe.',
        ],
      },
      {
        heading: 'Một vài tình huống khi đặt xe',
      },
      {
        heading: 'Có thể yêu cầu tài xế biết tiếng Anh không?',
        level: 3,
        paragraphs: [
          'Có. Hãy báo từ lúc hỏi xe để HTH sắp xếp tài xế phù hợp với ngày đi.',
        ],
      },
      {
        heading: 'Đang đi có thể ghé thêm một nơi không?',
        level: 3,
        paragraphs: [
          'Bạn có thể báo tài xế hoặc gọi điều phối viên. Nếu thay đổi làm tăng chi phí, HTH sẽ báo giá để bạn quyết định trước khi đi tiếp.',
        ],
      },
      {
        heading: 'Cần xe ngay trong ngày thì liên hệ thế nào?',
        level: 3,
        paragraphs: [
          'Gọi 0903 760 187 để hỏi điều phối viên xem còn xe không. Bạn nên chuẩn bị sẵn địa chỉ đón và giờ muộn nhất có thể khởi hành.',
        ],
      },
    ],
    related: [
      'thue-xe-theo-gio-theo-ngay-hay-theo-tuyen',
      'chon-nha-xe-uy-tin-tphcm',
      'chon-xe-theo-so-vali',
    ],
    routes: [],
    vehicles: [
      'kia-carnival',
      'bmw-520i',
    ],
  },
  {
    slug: 'xe-limousine-dcar-la-gi',
    title: 'Limousine D’Car là gì? Vì sao xe rộng mà lại ít ghế?',
    metaTitle: 'Limousine D’Car khác xe 16 chỗ thông thường thế nào?',
    description: 'Cùng sử dụng thân xe Ford Transit, vì sao bản D’Car có ít ghế hơn? So sánh chỗ ngồi, khoang hành lý và cách chọn xe cho từng chuyến.',
    category: 'Chọn xe',
    minutes: 3,
    published: '2026-12-24',
    lead: 'Nhìn từ ngoài, một chiếc Ford Transit D’Car có thể khá giống chiếc Transit 16 chỗ đỗ bên cạnh. Mở cửa trượt ra, bạn sẽ thấy khác biệt ngay ở khoảng cách giữa các hàng ghế. Trên bản D’Car, một số ghế được bỏ bớt để hành khách có thêm chỗ duỗi chân và ngả lưng.',
    image: '/img/photos/v1/transitdcar/01-1600.webp',
    imageAlt: 'Ford Transit D’Car mở cửa trượt, thấy ghế da bên trong',
    sections: [
      {
        heading: 'D’Car là tên của đơn vị nào?',
        paragraphs: [
          'Ford và Hyundai sản xuất xe. D’Car thiết kế và cải tạo khoang khách. Vì vậy, tên Ford Transit D’Car cho biết cả dòng xe ban đầu lẫn đơn vị làm nội thất.',
          'Ở Việt Nam, khi hỏi thuê limousine 9 chỗ, khách thường muốn tìm loại xe có khoang ngồi rộng như vậy. Cách gọi này cũng giải thích vì sao chiếc limousine bạn đặt có thể là một chiếc xe cửa trượt, khác với kiểu sedan thân dài thường thấy trên phim.',
          'Tháng 3/2013, HTH hợp tác với D’Car đưa dòng limousine 10 chỗ vào phục vụ hành khách tại Việt Nam. Những chiếc đầu tiên được cải tạo từ Ford Transit và Mercedes Sprinter 16 chỗ. Hiện HTH có hai lựa chọn là Ford Transit D’Car và Hyundai Solati D’Car.',
        ],
      },
      {
        heading: 'Cùng một chuyến đi, thêm khoảng trống có đáng không?',
        image: {
          src: '/img/photos/v1/transit16/01-1600.webp',
          alt: 'Ford Transit 16 chỗ màu bạc chạy ngang ruộng bậc thang',
        },
        table: {
          head: [
            'Điểm so sánh',
            'Limousine D’Car',
            'Xe 16 chỗ thông thường',
          ],
          rows: [
            [
              'Chỗ ngồi',
              '9–12 khách tùy xe',
              'Nhiều hàng ghế hơn',
            ],
            [
              'Ghế và lối đi',
              'Ghế da ngả sâu, khoảng cách giữa các hàng rộng hơn',
              'Ghế tiêu chuẩn, ưu tiên số chỗ ngồi',
            ],
            [
              'Bàn trong khoang',
              'Bàn gấp hoặc bàn gỗ tùy phiên bản',
              'Cần hỏi theo xe cụ thể',
            ],
            [
              'Nhu cầu phù hợp',
              'Đi xa, đón đối tác, nghỉ trên xe',
              'Đoàn đông muốn đi chung một xe',
            ],
          ],
        },
      },
      {
        paragraphs: [
          'Chẳng hạn, 14 đồng nghiệp cùng đi dự hội nghị cách văn phòng một quãng ngắn. Nếu xe 16 chỗ đủ ghế cho cả đoàn và mọi người chỉ mang túi xách, đi chung giúp ban tổ chức dễ điểm danh và đón trả khách.',
          'Với nhóm 8 người đi Đà Lạt, thời gian ngồi xe có thể lên tới khoảng 7 giờ. Lúc này, khoảng trống phía trước đầu gối và độ ngả của lưng ghế đáng để cân nhắc, nhất là khi có người muốn ngủ một giấc trước khi đến nơi.',
        ],
      },
      {
        heading: 'Khoang khách rộng thì có để được nhiều vali hơn?',
        image: {
          src: '/img/photos/v1/transitdcar/08-1600.webp',
          alt: 'Khoang khách Ford Transit D’Car nhìn từ cửa trượt',
        },
        paragraphs: [
          'Muốn biết xe có chở hết đồ hay không, hãy xem khoang hành lý phía sau. Solati D’Car có chỗ cho 5 vali lớn cùng túi xách. Cốp Transit D’Car đủ sâu để xếp 4 bộ gậy golf. Hai con số này mô tả hai loại hành lý khác nhau.',
          'Nếu cả 9 người đều mang vali lớn, hãy gửi số đo hoặc ảnh hành lý để nhà xe kiểm tra trước. Bạn có thể cần thêm xe chở đồ. Bài [chọn xe theo số vali](/cam-nang/chon-xe-theo-so-vali) có thêm ví dụ cho nhóm đi sân bay.',
        ],
      },
      {
        heading: 'Trước khi đặt limousine',
      },
      {
        heading: 'Đoàn 12 người có đi chung một xe D’Car được không?',
        level: 3,
        paragraphs: [
          'Có thể, nếu đặt đúng bản Solati D’Car có 12 ghế khách và đủ chỗ cho hành lý. Transit D’Car của HTH phục vụ từ 9 đến 11 khách tùy phiên bản.',
        ],
      },
      {
        heading: 'Thuê D’Car ở HTH có tài xế đi cùng không?',
        level: 3,
        paragraphs: [
          'Có. Khi hỏi xe, bạn cho biết giờ khởi hành, điểm đến và thời gian cần xe chờ để HTH báo giá cho cả chuyến.',
        ],
      },
      {
        heading: 'Nên xem ảnh nào trước khi chọn xe?',
        level: 3,
        paragraphs: [
          'Hãy xem ảnh hàng ghế, lối lên xuống và cốp sau của xe dự kiến đón bạn. Nếu đang cân nhắc hai phiên bản, bạn có thể [so sánh Solati D’Car và Transit D’Car](/cam-nang/solati-dcar-hay-transit-dcar).',
        ],
      },
    ],
    related: [
      'solati-dcar-hay-transit-dcar',
      'doan-16-khach-nen-di-xe-gi',
      'chon-xe-theo-so-vali',
    ],
    routes: [],
    vehicles: [
      'ford-transit-dcar-limousine',
      'hyundai-solati-dcar-limousine',
      'ford-transit-16-cho',
    ],
  },
  {
    slug: 'solati-dcar-hay-transit-dcar',
    title: 'Chọn Solati D’Car hay Transit D’Car cho đoàn 9 người?',
    metaTitle: 'Solati D’Car hay Transit D’Car cho chuyến đi của bạn?',
    description: 'So sánh hai dòng limousine HTH theo trần xe, bàn, rèm, chỗ để vali và túi gậy golf. Gợi ý cho chuyến đi Đà Lạt, đi họp và đón sân bay.',
    category: 'Chọn xe',
    minutes: 3,
    published: '2026-12-24',
    lead: 'Nếu 9 người cùng đi họp và mỗi người chỉ mang một chiếc ba lô, bạn có thể chọn xe theo kiểu ghế, bàn và rèm trong khoang. Vẫn 9 người ấy, nhưng lần này cả đoàn đi nghỉ ba ngày, câu hỏi đầu tiên nên là “Mình có bao nhiêu vali lớn?”.',
    image: '/img/photos/v1/solati/12-1600.webp',
    imageAlt: 'Hyundai Solati D’Car trên đường ven biển Vũng Tàu',
    sections: [
      {
        heading: 'Hai khoang xe khác nhau ở đâu?',
        image: {
          src: '/img/photos/v1/transitdcar/06-1600.webp',
          alt: 'Khoang khách Ford Transit D’Car nhìn dọc lối đi',
        },
        table: {
          head: [
            'Chi tiết',
            'Hyundai Solati D’Car',
            'Ford Transit D’Car',
          ],
          rows: [
            [
              'Số khách',
              '9–12 người',
              '9–11 người',
            ],
            [
              'Khoang khách',
              'Trần cao, thuận tiện khi di chuyển giữa các hàng ghế',
              'Có rèm che riêng từng khoang',
            ],
            [
              'Bàn',
              'Bàn gỗ giữa hai hàng ghế',
              'Bàn gấp',
            ],
            [
              'Hành lý',
              'Khoang riêng phía sau, khoảng 5 vali lớn và túi xách',
              'Cốp sâu, xếp vừa 4 bộ gậy golf',
            ],
          ],
        },
      },
      {
        paragraphs: [
          'Cả hai dòng đều có ghế da ngả lưng. Nếu trong đoàn có người cao, bạn nên xem ảnh khoảng trống từ mặt ghế đến trần và lối đi giữa các hàng. Với khách muốn nghỉ trong lúc những người khác vẫn làm việc, rèm trên Transit là một chi tiết hữu ích.',
        ],
      },
      {
        heading: 'Gia đình ba thế hệ đi Đà Lạt',
        image: {
          src: '/img/photos/v1/solati/25-1600.webp',
          alt: 'Khoang hành lý Solati D’Car xếp vali nhôm và túi xách',
        },
        paragraphs: [
          'Trên chặng đường khoảng 7 giờ, cả nhà có thể lên xuống xe vài lần để ăn trưa và nghỉ chân. Trần cao của Solati giúp người ngồi phía trong di chuyển ra cửa thuận tiện hơn. Khoang riêng phía sau để vừa khoảng 5 vali lớn và túi xách, nhờ vậy lối đi giữa các hàng ghế vẫn thoáng.',
          'Nếu gia đình mang thêm xe đẩy hoặc định mua quà trên đường về, hãy tính cả phần đồ này khi chọn xe. Kích thước vali khác nhau nên tốt nhất là báo trước những chiếc quá khổ.',
        ],
      },
      {
        heading: 'Nhóm đi đánh golf ở Hồ Tràm',
        image: {
          src: '/img/photos/v1/transitdcar/10-1600.webp',
          alt: 'Ba túi gậy golf đứng trong cốp sau Ford Transit D’Car',
        },
        paragraphs: [
          'Điểm thuận tiện của Transit là cốp sau đủ sâu để xếp đứng 4 bộ gậy mà không cần gập ghế. Nếu nhóm ở lại qua đêm, hãy báo thêm số túi quần áo và vali để HTH kiểm tra phần chỗ còn lại.',
          'Với buổi chơi sớm tại The Bluffs, bạn có thể [tính giờ đón theo giờ phát bóng](/cam-nang/the-bluffs-ho-tram-tinh-gio-don-theo-gio-tee-off) rồi gửi luôn địa chỉ của từng người cho điều phối viên.',
        ],
      },
      {
        heading: 'Đón 8 khách quốc tế tại sân bay',
        paragraphs: [
          'Tám người có thể ngồi vừa trên cả hai dòng xe. Tuy nhiên, nếu có tới 8 vali lớn, số hành lý này đã vượt sức chứa tham khảo của khoang sau Solati. Bạn nên hỏi giá hai phương án, chia đoàn thành hai xe hoặc bố trí thêm xe chở hành lý.',
        ],
      },
      {
        heading: 'Khi đặt xe cần xác nhận gì?',
      },
      {
        heading: 'Đoàn 12 người có thể chọn Transit không?',
        level: 3,
        paragraphs: [
          'Transit D’Car của HTH có tối đa 11 ghế khách. Với 12 người, hãy yêu cầu đúng phiên bản Solati 12 ghế và xác nhận chỗ để đồ.',
        ],
      },
      {
        heading: 'Có thể chọn đúng dòng xe mình đã xem không?',
        level: 3,
        paragraphs: [
          'Bạn có thể ghi rõ [Hyundai Solati D’Car](/doi-xe/hyundai-solati-dcar-limousine) hoặc [Ford Transit D’Car](/doi-xe/ford-transit-dcar-limousine) khi gửi lịch. Hãy đợi HTH xác nhận xe còn trống vào ngày đi, nhất là nếu bạn cần một kiểu bàn hoặc cách bố trí ghế cụ thể.',
        ],
      },
    ],
    related: [
      'xe-limousine-dcar-la-gi',
      'gia-dinh-6-nguoi-carnival-hay-solati',
      'the-bluffs-ho-tram-tinh-gio-don-theo-gio-tee-off',
    ],
    routes: [
      'sai-gon-di-da-lat',
      'sai-gon-di-ho-tram',
    ],
    vehicles: [
      'hyundai-solati-dcar-limousine',
      'ford-transit-dcar-limousine',
    ],
  },
  {
    slug: 'don-khach-san-bay-tan-son-nhat',
    title: 'Đón khách ở Tân Sơn Nhất, hẹn thế nào để dễ tìm nhau?',
    metaTitle: 'Đón khách ở Tân Sơn Nhất nên hẹn ở đâu, lúc nào?',
    description: 'Cách kiểm tra nhà ga, tính thời gian nhận hành lý và hẹn người đón tại Tân Sơn Nhất, kể cả khi chuyến bay trễ hoặc đến sau nửa đêm.',
    category: 'Sân bay',
    minutes: 3,
    published: '2026-12-24',
    lead: '“Em đang đứng ở cửa ra rồi” chưa giúp hai người tìm thấy nhau nếu một người đứng ở T1 còn người kia vừa ra khỏi T3. Trước khi lên đường, hãy thống nhất với người đi máy bay cả nhà ga đến lẫn điểm gặp cụ thể trong nhà ga đó.',
    image: '/img/photos/v1/solati/02-1600.webp',
    imageAlt: 'Hyundai Solati D’Car ở làn đón khách sân bay',
    sections: [
      {
        heading: 'Kiểm tra lại nhà ga vào ngày bay',
        paragraphs: [
          'Khách quốc tế đến Tân Sơn Nhất qua ga T2. Với chuyến nội địa, hãy kiểm tra T1 hay T3 trên vé hoặc ứng dụng của hãng. Sau khi T3 đi vào hoạt động năm 2025, người từng đón khách ở T1 có thể phải đổi sang nhà ga khác cho chuyến đi lần này.',
          'Nếu nhờ tài xế đón giúp, bạn chỉ cần gửi số hiệu chuyến bay, ngày hạ cánh và ga đến. Chẳng hạn, nếu khách lên máy bay tối thứ Sáu và hạ cánh lúc 0 giờ 30 sáng thứ Bảy, xe phải đến đón vào thứ Bảy. Hãy dùng ngày tháng hiển thị ở mục giờ đến trên vé.',
        ],
      },
      {
        heading: 'Máy bay đã hạ cánh, bao giờ thì khách ra ngoài?',
        image: {
          src: '/img/photos/v1/transitdcar/02-1600.webp',
          alt: 'Ford Transit D’Car mở cửa đón khách ở sân bay, vali để cạnh xe',
        },
        paragraphs: [
          'Người chỉ mang hành lý xách tay có thể ra sảnh khá nhanh. Khách quốc tế còn phải làm thủ tục nhập cảnh, nhận hành lý ký gửi và qua hải quan. Hai người cùng chuyến bay vì thế có thể ra cửa cách nhau khá lâu.',
          'Nếu tự đi đón, bạn nên theo dõi tình trạng chuyến bay và nhờ người thân nhắn khi nhận đủ vali. Khi đặt [xe đưa đón Tân Sơn Nhất](/dua-don-san-bay-tan-son-nhat), HTH theo dõi giờ hạ cánh thực tế qua số hiệu chuyến bay. Nếu hãng chỉ đổi giờ, bạn không cần gọi lại. Nếu khách chuyển sang chuyến khác, hãy gửi số hiệu mới.',
        ],
      },
      {
        heading: 'Gửi điểm hẹn trước khi khách lên máy bay',
        paragraphs: [
          'Với người thân, bạn có thể nhắn ngắn gọn thế này.',
          '“Ra đến sảnh, mẹ chờ ở điểm mình đã hẹn trong ga đến nhé. Nếu ra cửa khác, mẹ nhắn con số cửa và đứng ở đó để con qua đón.”',
          'Khi đón đối tác lần đầu, hãy hỏi cách viết tên khách muốn dùng trên bảng đón. Sau khi HTH xác nhận thông tin, bạn gửi cho khách tên tài xế, số điện thoại, biển số xe và nội dung trên bảng. Nếu khách dùng số điện thoại nước ngoài, nên thống nhất trước ứng dụng nhắn tin mà hai bên đều dùng được.',
        ],
      },
      {
        heading: 'Tính cả chỗ để hành lý trên xe',
        image: {
          src: '/img/photos/v1/carnival/02-1600.webp',
          alt: 'Kia Carnival mở cửa trượt, hai vali chờ sẵn bên hông xe',
        },
        paragraphs: [
          'Tài xế HTH cầm bảng tên tại cửa ra ga đến và hỗ trợ khách đưa hành lý ra xe. Nếu muốn gặp tại vị trí khác, bạn nên trao đổi trước với điều phối viên.',
          'Gia đình 4 người về nước, mỗi người mang 2 vali lớn, sẽ có tổng cộng 8 vali. Khi hỏi xe, hãy nói ngay con số này để nhà xe kiểm tra cốp và đề xuất phương án chở đồ.',
        ],
      },
      {
        heading: 'Sau khi gặp khách',
      },
      {
        heading: 'Hạ cánh lúc nửa đêm có xe đón không?',
        level: 3,
        paragraphs: [
          'HTH nhận lịch đón ban đêm và có điều phối viên trực 24/7. Hãy đặt trước để xác nhận xe và ngày đón.',
        ],
      },
      {
        heading: 'Có thể từ sân bay đi thẳng ra tỉnh không?',
        level: 3,
        paragraphs: [
          'Có. Bạn có thể hẹn xe đi thẳng Vũng Tàu, Hồ Tràm hoặc Phan Thiết. Nếu cần dừng ăn hoặc đón thêm người, hãy gửi cả điểm dừng khi hỏi giá.',
        ],
      },
      {
        heading: 'Nếu có cuộc hẹn trong thành phố thì tính giờ thế nào?',
        level: 3,
        paragraphs: [
          'Hãy cộng thời gian làm thủ tục và lấy hành lý vào [thời gian đi xe từ Tân Sơn Nhất về trung tâm](/cam-nang/tan-son-nhat-ve-trung-tam-mat-bao-lau). Nếu cuộc hẹn quan trọng, nên chừa thêm thời gian đề phòng chuyến bay đến muộn.',
        ],
      },
    ],
    related: [
      'tan-son-nhat-ve-trung-tam-mat-bao-lau',
      'don-doi-tac-nuoc-ngoai-can-chuan-bi',
      'chon-xe-theo-so-vali',
    ],
    routes: [],
    vehicles: [
      'hyundai-solati-dcar-limousine',
      'kia-carnival',
    ],
  },
  {
    slug: 'thue-xe-theo-gio-theo-ngay-hay-theo-tuyen',
    title: 'Thuê xe theo giờ, theo ngày hay theo tuyến? Thử tính từ lịch hẹn',
    metaTitle: 'Thuê xe theo giờ, theo ngày hay theo tuyến ở TP.HCM?',
    description: 'So sánh ba cách tính giá qua lịch đi họp, đón sân bay, dự tiệc và đi tỉnh. Biết khi nào nên hỏi thêm giá hai chuyến một chiều.',
    category: 'Thuê xe',
    minutes: 3,
    published: '2026-12-24',
    lead: 'Bạn có cuộc họp kéo dài 3 giờ ở Bình Dương. Nếu xe đón ở TP.HCM, chờ họp xong rồi đưa bạn về, tổng thời gian cần xe còn gồm cả hai lượt đi đường. Khi hỏi giá, hãy gửi đủ điểm đón, giờ họp và nơi trả khách để nhà xe tính trọn chuyến.',
    image: '/img/photos/v1/bmw/06-1600.webp',
    imageAlt: 'BMW màu đen chờ khách ở Thủ Thiêm',
    sections: [
      {
        heading: 'Đi một chiều, trả khách tại điểm hẹn',
        paragraphs: [
          'Từ sân bay về khách sạn, từ nhà ra ga hay từ TP.HCM xuống Vũng Tàu nghỉ cuối tuần đều có thể đặt theo tuyến một chiều nếu bạn không cần xe ở lại. Địa chỉ đón và trả là căn cứ để báo giá.',
          'Nếu muốn ghé đón thêm một gia đình trước khi lên cao tốc, hãy gửi cả hai địa chỉ. Nhà xe có thể sắp xếp thứ tự đón và tính trước phần đường đi thêm.',
        ],
      },
      {
        heading: 'Nhiều điểm hẹn trong một buổi',
        image: {
          src: '/img/photos/v1/carnival/03-1600.webp',
          alt: 'Kia Carnival nhìn thẳng từ phía trước ở Thủ Thiêm',
        },
        paragraphs: [
          'Giả sử bạn đón khách lúc 8 giờ, họp ở Quận 1 lúc 9 giờ, đi xem mặt bằng tại Thủ Đức lúc 11 giờ rồi đưa khách đi ăn. Nếu xe trả khách ở điểm cuối lúc 13 giờ, bạn cần xe trong 5 giờ.',
          'Với lịch này, [thuê xe theo giờ](/thue-xe-theo-gio) giúp bạn giữ cùng một tài xế suốt buổi. Khi bạn vào họp, tài xế sẽ tìm chỗ đỗ gần đó và quay lại đón theo giờ hẹn. Tại nơi hạn chế dừng đỗ, hai bên nên thống nhất trước vị trí gặp lại.',
          'HTH nhận thuê theo giờ từ 4 giờ. Nếu chỉ cần đi một chặng ngắn, bạn có thể hỏi thêm giá một chiều để so sánh.',
        ],
      },
      {
        heading: 'Khi lịch kéo dài đến chiều tối',
        image: {
          src: '/img/photos/v1/bmw/07-1600.webp',
          alt: 'BMW màu đen chạy qua trung tâm Sài Gòn lúc chập tối',
        },
        paragraphs: [
          'Nếu sau bữa trưa bạn còn đưa khách đi thăm văn phòng và đến 17 giờ mới về khách sạn, tổng thời gian thuê từ 8 giờ sáng là 9 giờ. Lúc này, hãy xem [gói thuê xe theo ngày](/thue-xe-theo-ngay). Một ngày trong nội thành thường kéo dài 8–10 giờ.',
          'Với chuyến đi tỉnh như buổi họp ở Bình Dương, HTH tính theo tuyến. Bạn nên hỏi giá đi về trong ngày và ghi rõ thời gian xe cần chờ.',
        ],
      },
      {
        heading: 'Ba lịch trình nên hỏi thêm một phương án',
      },
      {
        heading: 'Đón sân bay, đi ăn rồi về khách sạn',
        level: 3,
        paragraphs: [
          'Nếu khách mang nhiều vali và muốn xe chờ trong bữa ăn, hãy so giá thuê theo giờ với giá hai lượt riêng. Khi đi hai xe khác nhau, bạn cũng cần tính xem sẽ gửi hành lý ở đâu trong lúc ăn.',
        ],
      },
      {
        heading: 'Đi Vũng Tàu hai ngày nhưng chỉ ở trong khu nghỉ dưỡng',
        level: 3,
        paragraphs: [
          'Hãy hỏi giá hai lượt một chiều nếu cả nhà chỉ cần xe lúc đi và lúc về. Nếu dự định ra ngoài ăn tối hoặc đi tham quan, gói 2 ngày 1 đêm có xe và tài xế ở lại cùng đoàn sẽ thuận tiện hơn.',
        ],
      },
      {
        heading: 'Dự tiệc buổi tối, chưa biết giờ tan',
        level: 3,
        paragraphs: [
          'Bạn có thể đặt theo giờ, báo khoảng thời gian dự kiến rồi hỏi mức phí nếu buổi tiệc kéo dài. Trước khi xác nhận, hai bên nên thống nhất ai sẽ báo cho tài xế khi khách sẵn sàng ra về.',
        ],
      },
      {
        heading: 'Nếu lịch thay đổi giữa chuyến',
        paragraphs: [
          'Bạn có thể đề nghị tài xế ghé thêm điểm hoặc liên hệ điều phối viên khi cần kéo dài thời gian thuê. Nếu có chênh lệch chi phí, HTH sẽ báo trước để bạn cân nhắc. Khi cuộc họp chưa có giờ kết thúc chắc chắn, hãy hỏi trước giá cho cả hai trường hợp kết thúc đúng giờ và muộn thêm một giờ.',
        ],
      },
    ],
    related: [
      'thue-xe-co-tai-xe-tphcm-can-biet-gi',
      'thue-xe-cho-hoi-nghi-su-kien',
      'thue-xe-tu-lai-hay-co-tai-xe',
    ],
    routes: [],
    vehicles: [
      'bmw-520i',
      'kia-carnival',
    ],
  },
  {
    slug: 'don-doi-tac-nuoc-ngoai-can-chuan-bi',
    title: 'Đón đối tác nước ngoài tại TP.HCM, từ sân bay đến cuộc họp đầu tiên',
    metaTitle: 'Đón đối tác nước ngoài tại TP.HCM cần chuẩn bị gì?',
    description: 'Lịch chuẩn bị cho người phụ trách đón đối tác, từ lúc nhận vé máy bay đến khi khách tới phòng họp, kèm mẫu tin nhắn tiếng Anh.',
    category: 'Doanh nghiệp',
    minutes: 4,
    published: '2026-12-24',
    lead: 'Giả sử khách vừa hạ cánh thì bạn nhận được tin phòng họp đã đổi sang một tòa nhà khác. Ai sẽ báo địa chỉ mới cho tài xế? Ai sẽ đợi khách ở sảnh? Khi chuẩn bị chuyến công tác, nên ghi tên người phụ trách ngay bên cạnh từng điểm hẹn để lúc đổi lịch, cả đoàn biết cần gọi cho ai.',
    image: '/img/photos/v1/bmw/09-1600.webp',
    imageAlt: 'Bệ tì tay hạ xuống ở hàng ghế sau BMW, trên đặt cặp tài liệu',
    sections: [
      {
        heading: 'Trước chuyến đi khoảng một tuần',
        image: {
          src: '/img/photos/v1/bmw/01-1600.webp',
          alt: 'BMW 5 Series màu xanh đậm đỗ bên bờ sông Sài Gòn',
        },
        paragraphs: [
          'Xin lịch bay của từng người, gồm số hiệu chuyến bay, ngày giờ đến theo giờ Việt Nam và nhà ga. Kiểm tra cách viết tên khách trên bảng đón, địa chỉ khách sạn và số điện thoại hoặc ứng dụng khách dùng được khi vừa đến.',
          'Nếu khách mang theo thiết bị trình diễn, thùng hàng mẫu hoặc cần hỗ trợ đi lại, hãy hỏi trước để chọn xe. Những yêu cầu về bữa ăn nên chuyển riêng cho người đặt nhà hàng.',
          'Với một hoặc hai đối tác, [BMW 5 Series](/doi-xe/bmw-520i) có thể chở thêm người của công ty đi đón, miễn là tổng số khách không quá 3 người và hành lý vừa cốp 2 vali lớn. Nhóm 4–5 người có thể cân nhắc [Kia Carnival](/doi-xe/kia-carnival). Từ 7 người, hãy xem các phiên bản D’Car hoặc chia xe nếu trưởng đoàn có lịch riêng.',
        ],
      },
      {
        heading: 'Xếp giờ họp theo giờ khách có thể rời sân bay',
        paragraphs: [
          'Theo thời gian tham khảo của HTH, khi đường thoáng, từ Tân Sơn Nhất về Quận 1 mất khoảng 25 phút, đến Quận 7 khoảng 35 phút. Từ 16 đến 19 giờ, thời gian đi có thể gần gấp đôi. Các mốc này chỉ tính từ lúc xe rời sân bay.',
          'Khách vừa qua một chuyến bay dài còn cần nhận hành lý, về khách sạn và thay đồ. Nếu có thể, hãy để cuộc họp đầu tiên ở gần khách sạn. Với cuộc họp buộc phải bắt đầu đúng giờ, nên tính trước ai có thể chủ trì phần mở đầu nếu khách đến muộn.',
        ],
      },
      {
        heading: 'Trước ngày đón, gửi hai tin nhắn riêng',
        paragraphs: [
          'Gửi cho tài xế địa chỉ từng điểm dừng, tên tòa nhà, cổng dành cho ô tô và số người đợi ở đó. Nếu hai tòa nhà cùng nằm trong một khuôn viên, hãy gửi thêm ghim bản đồ.',
          'Với khách, một tin nhắn tiếng Anh ngắn thường dễ tìm lại hơn cả tệp lịch trình. Bạn có thể điền thông tin vào mẫu sau.',
          '“Welcome to Ho Chi Minh City. Your driver, [name], will meet you at [meeting point] with a sign that reads [sign text]. The car’s license plate is [plate number]. You can reach the driver at [phone number]. If you need any help, please call me at [your number].”',
        ],
      },
      {
        heading: 'Trong ngày khách đến',
        image: {
          src: '/img/photos/v1/solati/04-1600.webp',
          alt: 'Hyundai Solati D’Car trước khách sạn buổi tối',
        },
        paragraphs: [
          'Nếu không ra sân bay, bạn có thể nhờ tài xế HTH cầm bảng tên và hỗ trợ hành lý, còn người của công ty đợi tại khách sạn. Nếu cần tài xế giao tiếp bằng tiếng Anh, hãy đề nghị từ lúc đặt xe.',
          'Khi chuyến bay đến trễ, liên hệ người phụ trách cuộc họp để điều chỉnh lịch. Nếu khách đổi chuyến, gửi ngay số hiệu mới cho điều phối viên.',
        ],
      },
      {
        heading: 'Kiểm tra trước khi gửi lịch cuối cùng',
        list: [
          'Tên trên bảng đón, nhà ga và chuyến bay của từng khách đã đúng chưa?',
          'Đã tính ghế cho người đi đón và chỗ để hàng mẫu chưa?',
          'Khách đã nhận thông tin tài xế và số điện thoại của người phụ trách chưa?',
          'Lịch họp đã có thời gian di chuyển, nghỉ ngơi và ăn trưa chưa?',
          'Bộ phận kế toán đã gửi thông tin xuất hóa đơn chưa?',
        ],
      },
      {
        heading: 'Những việc có thể thống nhất với HTH',
      },
      {
        heading: 'Khách đến trên nhiều chuyến bay thì nên chia xe thế nào?',
        level: 3,
        paragraphs: [
          'Nếu giờ đến gần nhau và khách cùng về một nơi, bạn có thể hỏi phương án đi chung. Người có cuộc hẹn sớm nên có xe riêng để khỏi chờ đoàn sau.',
        ],
      },
      {
        heading: 'Có thể bố trí cùng một tài xế trong nhiều ngày không?',
        level: 3,
        paragraphs: [
          'Hãy gửi toàn bộ lịch công tác để HTH kiểm tra khả năng bố trí cùng một tài xế và báo trước nếu cần thay đổi.',
        ],
      },
      {
        heading: 'Công ty có thể nhận hóa đơn không?',
        level: 3,
        paragraphs: [
          'Có. Khi xác nhận [xe đưa đón doanh nghiệp](/thue-xe-doanh-nghiep), hãy gửi thông tin xuất hóa đơn cho HTH.',
        ],
      },
    ],
    related: [
      'don-khach-san-bay-tan-son-nhat',
      'thue-xe-cho-hoi-nghi-su-kien',
      'tan-son-nhat-ve-trung-tam-mat-bao-lau',
    ],
    routes: [],
    vehicles: [
      'bmw-520i',
      'kia-carnival',
      'hyundai-solati-dcar-limousine',
    ],
  },
  {
    slug: 'thue-xe-cho-hoi-nghi-su-kien',
    title: 'Thuê xe cho hội nghị, nên chia khách và hẹn giờ đón thế nào?',
    metaTitle: 'Thuê xe hội nghị, sự kiện có nhiều điểm đón tại TP.HCM',
    description: 'Cách chia xe theo khách sạn, tính giờ tập trung từ giờ khai mạc và sắp xếp lượt về riêng cho diễn giả, khách mời và ban tổ chức.',
    category: 'Doanh nghiệp',
    minutes: 3,
    published: '2026-12-24',
    lead: 'Hai xe 45 chỗ có đủ để đón 80 khách dự hội nghị không? Nếu khách ở bốn khách sạn, một nơi nằm trong hẻm và hai diễn giả phải đến sớm để thử âm thanh, bạn sẽ cần biết ai đi từ đâu và lúc nào phải có mặt trước khi quyết định số xe.',
    image: '/img/photos/v1/solati/09-1600.webp',
    imageAlt: 'Hai xe Hyundai Solati của HTH trước trung tâm hội nghị',
    sections: [
      {
        heading: 'Lập danh sách theo điểm đón',
        paragraphs: [
          'Mỗi khách sạn nên có một dòng riêng trong lịch đón, ghi rõ số khách, giờ cần đến hội trường, vị trí xe có thể dừng và người điểm danh. Nếu có khách trả phòng ngay buổi sáng, hãy ghi thêm số vali.',
          'Tách những người cần đến sớm như diễn giả, kỹ thuật viên và ban tổ chức. Một chiếc xe riêng cho nhóm này giúp khách mời có thêm thời gian ăn sáng, còn người phụ trách chương trình có thể đến hội trường đúng giờ chuẩn bị.',
        ],
      },
      {
        heading: 'Chọn xe cho từng nhóm',
        image: {
          src: '/img/photos/v1/bus29/02-1600.webp',
          alt: 'Xe Thaco 29 chỗ đón đoàn trước khách sạn trên phố',
        },
        table: {
          head: [
            'Nhóm khách dự kiến',
            'Dòng xe nên hỏi',
            'Điều cần kiểm tra',
          ],
          rows: [
            [
              '1–3 người',
              'BMW 5 Series',
              'Số ghế cho người đi cùng diễn giả',
            ],
            [
              '4–6 người',
              'Kia Carnival',
              'Số vali sau khi trả phòng',
            ],
            [
              '7–12 người',
              'Limousine D’Car',
              'Số ghế của phiên bản được bố trí',
            ],
            [
              '13–16 người',
              'Ford Transit 16 chỗ hoặc xe lớn hơn',
              'Số ghế khách thực tế, kể cả trưởng nhóm',
            ],
            [
              '17–28 người',
              'Thaco 29 chỗ',
              'Lối vào khách sạn và chỗ để thiết bị',
            ],
            [
              '29–45 người',
              'Hyundai Universe 45 chỗ hoặc chia xe',
              'Ghế dành cho khách, chỗ quay đầu và đỗ xe',
            ],
          ],
        },
      },
      {
        paragraphs: [
          'Với khách sạn trong hẻm hoặc tuyến đường hạn chế xe lớn theo giờ, hãy hỏi lễ tân về điểm đón phù hợp. Nếu khách phải đi bộ ra đường lớn, thư mời nên có ghim bản đồ và ghi rõ thời gian tập trung tại điểm đó.',
        ],
      },
      {
        heading: 'Tính ngược từ giờ khách cần ngồi trong hội trường',
        paragraphs: [
          'Giả sử hội nghị khai mạc lúc 8 giờ 30 và ban tổ chức muốn khách ổn định chỗ ngồi lúc 8 giờ 15. Trong ví dụ này, đoàn cần 15 phút để xuống xe, nhận thẻ và vào hội trường. Quãng đường từ khách sạn dự tính mất 40 phút.',
        ],
        list: [
          '7 giờ 10, khách tập trung ở sảnh để điểm danh.',
          '7 giờ 20, xe rời khách sạn.',
          '8 giờ, đoàn tới địa điểm tổ chức.',
          '8 giờ 15, khách đã có mặt trong hội trường.',
        ],
      },
      {
        paragraphs: [
          'Lịch trên chưa có thời gian dự phòng cho ùn tắc. Trước khi gửi giờ hẹn, hãy nhờ điều phối viên kiểm tra lại từng tuyến và điều chỉnh giờ rời khách sạn nếu cần.',
        ],
      },
      {
        heading: 'Chia lại danh sách cho chiều về',
        image: {
          src: '/img/photos/v1/bus45/07b-1600.webp',
          alt: 'Dàn xe Hyundai Universe của HTH trong bãi đỗ',
        },
        paragraphs: [
          'Khách đi thẳng ra sân bay cần lấy hành lý sớm. Ban tổ chức có thể còn ở lại thu dọn. Hãy hỏi điểm đến chiều về ngay khi khách đăng ký, sau đó xếp lại xe theo giờ khởi hành của từng nhóm.',
          'Với đoàn đi Vũng Tàu, Hồ Tràm hoặc Phan Thiết, cần tính thêm chỗ cho loa, đạo cụ và thùng nước. Xe 29 và 45 chỗ có khoang dưới sàn. Nếu thiết bị cần đến trước để lắp đặt, bạn có thể bố trí xe chở riêng.',
        ],
      },
      {
        heading: 'Ai phụ trách khi lịch thay đổi?',
        paragraphs: [
          'Ở HTH, một điều phối viên phụ trách lịch xe của sự kiện và sắp xếp xe dự phòng khi có sự cố. Mỗi xe nên có một người điểm danh rồi báo về cho đại diện ban tổ chức. Trên xe Universe 45 chỗ, trưởng đoàn có thể dùng micro để nhắc lại địa điểm và giờ đón chiều về.',
        ],
      },
      {
        heading: 'Chưa có danh sách cuối cùng thì đặt được chưa?',
        level: 3,
        paragraphs: [
          'Bạn có thể gửi số khách ước tính để HTH kiểm tra xe, nhất là khi cần nhiều xe cùng loại. Hai bên nên thống nhất thời hạn xác nhận số lượng cuối cùng.',
        ],
      },
      {
        heading: 'Tổ chức một buổi có phải thuê dài hạn không?',
        level: 3,
        paragraphs: [
          'Không. HTH nhận đặt theo từng sự kiện và có thể bố trí sedan hoặc limousine riêng cho diễn giả. Bạn có thể [gửi lịch đón trả](/dat-xe) hoặc gọi 0903 760 187.',
        ],
      },
    ],
    related: [
      'don-doi-tac-nuoc-ngoai-can-chuan-bi',
      'doan-16-khach-nen-di-xe-gi',
      'thue-xe-theo-gio-theo-ngay-hay-theo-tuyen',
    ],
    routes: [],
    vehicles: [
      'thaco-29-cho',
      'hyundai-universe-45-cho',
    ],
  },
  {
    slug: 'chon-nha-xe-uy-tin-tphcm',
    title: 'Chọn nhà xe ở TP.HCM, hãy hỏi 8 câu trước khi đặt',
    metaTitle: '8 câu hỏi giúp chọn nhà xe uy tín tại TP.HCM',
    description: 'Cách kiểm tra đơn vị cho thuê xe, đối chiếu báo giá, xác nhận xe đón và hỏi phương án thay thế trước khi đặt xe tại TP.HCM.',
    category: 'Thuê xe',
    minutes: 4,
    published: '2026-12-24',
    lead: 'Hai nhà xe cùng báo giá cho chuyến đi Vũng Tàu. Một bên tính đến lúc trả khách tại khách sạn, bên kia đã tính cả thời gian chờ và lượt về. Muốn biết bên nào phù hợp hơn, trước hết hãy gửi cùng một lịch trình cho cả hai rồi so từng câu trả lời dưới đây.',
    image: '/img/photos/v1/bus45/08b-1600.webp',
    imageAlt: 'Hai xe Hyundai Universe của HTH trên con đường nhiều cây',
    sections: [
      {
        heading: '1. Đơn vị nào nhận đặt xe và xác nhận chuyến đi?',
        paragraphs: [
          'Hãy xin tên đầy đủ của doanh nghiệp, địa chỉ văn phòng và số điện thoại liên hệ. Bạn có thể tra tên trên Cổng thông tin quốc gia về đăng ký doanh nghiệp, đối chiếu địa chỉ và gọi thử số tổng đài. Nếu bên nhận tiền mang tên khác, hãy hỏi lý do và yêu cầu xác nhận bằng văn bản trước khi chuyển tiền.',
        ],
      },
      {
        heading: '2. Xe đến đón có đúng phiên bản trong ảnh không?',
        image: {
          src: '/img/photos/v1/transitdcar/06-1600.webp',
          alt: 'Khoang khách Ford Transit D’Car nhìn dọc lối đi',
        },
        paragraphs: [
          'Cùng tên xe nhưng cách bố trí ghế và khoang hành lý có thể khác nhau. Nếu chọn xe vì cần bàn gấp, rèm che hoặc cốp đủ sâu cho túi gậy golf, hãy yêu cầu xác nhận cụ thể chi tiết ấy. Hỏi thêm cách xử lý nếu sát ngày đi phải đổi xe.',
        ],
      },
      {
        heading: '3. Giá đã bao gồm những khoản nào?',
        paragraphs: [
          'Kiểm tra giá tính cho một chiều hay khứ hồi, thời gian chờ và các điểm đón trả. Hỏi riêng về nhiên liệu, phí cầu đường, bảo hiểm hành khách và chi phí ăn nghỉ của tài xế nếu đi nhiều ngày. Khoản nào thanh toán riêng nên được ghi ngay trong báo giá.',
        ],
      },
      {
        heading: '4. Nếu cuộc họp kéo dài thêm một giờ thì tính thế nào?',
        paragraphs: [
          'Chẳng hạn, nếu xe dự kiến trả khách lúc 17 giờ nhưng đến 18 giờ đoàn mới ra về, chi phí tăng bao nhiêu? Nếu ghé thêm một địa chỉ trên đường về thì ai sẽ xác nhận mức phí?',
        ],
      },
      {
        heading: '5. Bao giờ tôi nhận được thông tin tài xế?',
        paragraphs: [
          'Thống nhất thời điểm nhà xe gửi tên tài xế, số điện thoại và biển số xe. Nếu đặt xe cho người khác, hãy dành đủ thời gian chuyển thông tin cho người đi. Đón khách quốc tế thì hỏi thêm khả năng bố trí tài xế nói tiếng Anh.',
        ],
      },
      {
        heading: '6. Xe gặp sự cố giữa đường thì ai điều xe khác?',
        image: {
          src: '/img/photos/v1/bus45/06-1600.webp',
          alt: 'Xe Hyundai Universe 45 chỗ dưới chân núi Bà Đen',
        },
        paragraphs: [
          'Hãy xin số của người trực tiếp xử lý, hỏi cách nhà xe sắp xếp phương tiện thay thế và ai sẽ cập nhật giờ đón mới. Nếu đoàn cần kịp chuyến bay, hãy cho nhà xe biết mốc giờ này từ đầu.',
        ],
      },
      {
        heading: '7. Chuyến bay đến sau nửa đêm thì gọi cho ai?',
        paragraphs: [
          'Nếu chỉ có số của nhân viên nhận đặt xe trong giờ hành chính, hãy xin thêm số trực đêm. Bạn cũng nên hỏi cách báo khi đổi chuyến bay hoặc đổi nhà ga.',
        ],
      },
      {
        heading: '8. Có thể ký hợp đồng và nhận hóa đơn không?',
        paragraphs: [
          'Nếu công ty thanh toán, hãy xin mẫu hợp đồng hoặc nội dung xác nhận chuyến, hỏi thời điểm xuất hóa đơn và gửi thông tin doanh nghiệp cho đúng người phụ trách.',
        ],
      },
      {
        heading: 'Khi nào nên khoan xác nhận?',
        paragraphs: [
          'Bạn chưa cần vội chuyển tiền nếu báo giá chỉ có một con số, bên nhận đặt xe chưa nói rõ xe nào sẽ đến hoặc liên tục thay đổi điều kiện thanh toán. Đặt qua tin nhắn vẫn thuận tiện nếu hai bên lưu được lịch trình, giá, các khoản có thể phát sinh và điều kiện đổi hoặc hủy chuyến.',
        ],
      },
      {
        heading: 'Nếu bạn đang hỏi xe của HTH',
        paragraphs: [
          'HTH Limousine thuộc Công ty Cổ phần Đầu tư Phát Triển HTH, hoạt động tại TP.HCM từ năm 2011. Văn phòng đặt tại tòa nhà Millennium, 132 Bến Vân Đồn. Bạn có thể xem [thông tin về HTH](/ve-chung-toi) và [các kênh liên hệ](/lien-he).',
          'Giá trọn gói của HTH gồm xe, tài xế, nhiên liệu theo lịch trình, phí cầu đường và bảo hiểm hành khách. Điều phối viên thông báo trước các khoản ngoài gói. HTH có xe dự phòng, trực điện thoại 24/7 và xuất hóa đơn cho doanh nghiệp.',
        ],
      },
      {
        heading: 'Nên hỏi xe trước bao lâu?',
        level: 3,
        paragraphs: [
          'Ngay khi có ngày đi và số người dự kiến, bạn đã có thể hỏi xe. Nếu đi sát lễ hoặc cần nhiều xe cùng loại, hãy liên hệ sớm và hỏi rõ khi nào nhà xe xác nhận giữ xe cho đoàn.',
        ],
      },
    ],
    related: [
      'thue-xe-co-tai-xe-tphcm-can-biet-gi',
      'thue-xe-theo-gio-theo-ngay-hay-theo-tuyen',
      'thue-xe-tu-lai-hay-co-tai-xe',
    ],
    routes: [],
    vehicles: [],
  },
  {
    slug: 'thue-xe-tu-lai-hay-co-tai-xe',
    title: 'Thuê xe tự lái hay có tài xế? Hãy tính cả chiều về',
    metaTitle: 'Thuê xe tự lái hay có tài xế cho chuyến đi gia đình?',
    description: 'So sánh chi phí, thủ tục, mức độ riêng tư và thời gian nghỉ của người lái khi thuê xe đi chơi cùng gia đình hoặc đi tỉnh nhiều ngày.',
    category: 'Thuê xe',
    minutes: 3,
    published: '2026-12-24',
    lead: 'Lúc lên kế hoạch đi Đà Lạt, cả nhà thường bàn xem mấy giờ xuất phát, nghỉ ở đâu và ăn trưa món gì. Nhưng sau hai ngày đi chơi, ai sẽ lái xe thêm khoảng 7 giờ để đưa cả nhà về TP.HCM?',
    image: '/img/photos/v1/carnival/06-1600.webp',
    imageAlt: 'Kia Carnival trên đường đèo rừng thông Đà Lạt trong sương',
    sections: [
      {
        paragraphs: [
          'Nếu có người thích lái xe, quen đường và muốn cả nhà tự quyết định giờ đi, thuê xe tự lái có thể rất hợp. Nếu chỉ một người cầm lái suốt kỳ nghỉ, bạn nên tính cả thời gian người ấy cần nghỉ khi đến nơi.',
        ],
      },
      {
        heading: 'Hai cách thuê khác nhau ở những việc nào?',
        table: {
          head: [
            'Việc cần tính',
            'Thuê xe tự lái',
            'Thuê xe có tài xế',
          ],
          rows: [
            [
              'Người lái',
              'Thành viên trong nhóm',
              'Tài xế do nhà xe bố trí',
            ],
            [
              'Giờ đi và điểm dừng',
              'Gia đình tự sắp xếp trong thời hạn thuê',
              'Thống nhất lịch với tài xế, trao đổi khi cần thay đổi',
            ],
            [
              'Nhận xe',
              'Chuẩn bị giấy tờ, kiểm tra xe và tiền cọc theo hợp đồng',
              'Xác nhận lịch, loại xe, giá và điểm đón',
            ],
            [
              'Khi xe gặp sự cố',
              'Người thuê liên hệ đơn vị cho thuê theo hợp đồng',
              'Tài xế phối hợp với điều phối viên để xử lý',
            ],
            [
              'Dòng xe thường gặp',
              'Xe 4–7 chỗ',
              'Từ xe nhỏ đến xe đoàn 45 chỗ tại HTH',
            ],
          ],
        },
      },
      {
        heading: 'So chi phí cho cùng một lịch trình',
        image: {
          src: '/img/photos/v1/carnival/07-1600.webp',
          alt: 'Kia Carnival chạy ngang vườn thanh long',
        },
        paragraphs: [
          'Khi hỏi xe tự lái, hãy ghi lại giá thuê, giờ phải trả xe, giới hạn quãng đường nếu có và cách tính phí trả muộn. Cộng thêm tiền nhiên liệu, cầu đường và gửi xe mà bạn dự kiến tự thanh toán. Tiền cọc cần chuẩn bị riêng vì đây là khoản phải đối chiếu khi trả xe.',
          'Với xe có tài xế, hãy gửi đúng lịch trình ấy cho nhà xe. Nếu đi hai ngày, bạn cần biết xe có đưa gia đình đi ăn tối và tham quan tại điểm đến hay chỉ phục vụ hai lượt đi về. Hỏi rõ phần ăn nghỉ của tài xế và chi phí khi thêm điểm dừng.',
        ],
      },
      {
        heading: 'Ai sẽ đi tìm chỗ đỗ xe?',
        paragraphs: [
          'Với gia đình có trẻ nhỏ, một bất tiện dễ gặp là cả nhà xuống trước cửa nhà hàng, còn người lái phải vòng đi tìm chỗ đỗ. Nếu một ngày ghé nhiều nơi, thời gian tìm bãi xe và quay lại đón người nhà có thể chiếm khá nhiều thời gian nghỉ.',
          'Ngược lại, nếu dự định đến một khu nghỉ dưỡng gần thành phố rồi ở nguyên tại đó, bạn chỉ cần lái hai chặng ngắn. Gia đình thích không gian riêng và muốn tùy hứng đổi giờ về có thể thấy tự lái thuận tiện hơn.',
        ],
      },
      {
        heading: 'Khi đi đường dài hoặc khởi hành ban đêm',
        image: {
          src: '/img/photos/v1/solati/14-1600.webp',
          alt: 'Hyundai Solati chạy ven hồ Dầu Tiếng lúc bình minh',
        },
        paragraphs: [
          'Hãy xem trước [quãng đường và thời gian từng tuyến đi tỉnh](/tuyen-duong), chọn điểm dừng và dành thời gian nghỉ cho người lái. Nếu cả nhóm muốn ngủ trên đường để sáng hôm sau bắt đầu tham quan, hãy cân nhắc thuê xe có tài xế và trao đổi trước lịch chạy đêm.',
        ],
      },
      {
        heading: 'Những câu hỏi gia đình thường đặt ra',
      },
      {
        heading: 'HTH có cho thuê xe tự lái không?',
        level: 3,
        paragraphs: [
          'HTH chỉ cung cấp xe có tài xế.',
        ],
      },
      {
        heading: 'Muốn yên tĩnh trên xe thì sao?',
        level: 3,
        paragraphs: [
          'Bạn có thể nói trước với tài xế rằng cả nhà muốn nghỉ ngơi hoặc trò chuyện riêng. Nếu cần trao đổi công việc kín đáo, hãy xem trước cách bố trí khoang khách của từng xe.',
        ],
      },
      {
        heading: 'Có thể ghé chụp ảnh giữa đường không?',
        level: 3,
        paragraphs: [
          'Bạn có thể đề nghị tài xế chọn nơi dừng phù hợp. Nếu đã biết điểm muốn ghé, hãy đưa vào lịch từ đầu để tính đủ thời gian.',
        ],
      },
      {
        heading: 'Đi nhiều ngày thì tài xế ở đâu?',
        level: 3,
        paragraphs: [
          'Với gói xe ở lại phục vụ đoàn, tài xế cũng ở lại tại điểm đến. HTH ghi rõ chi phí ăn nghỉ của tài xế trong báo giá trước chuyến đi.',
        ],
      },
    ],
    related: [
      'di-da-lat-cung-ong-ba-va-tre-nho',
      'cuoi-tuan-tu-tphcm-di-dau-bang-xe-rieng',
      'thue-xe-co-tai-xe-tphcm-can-biet-gi',
    ],
    routes: [
      'sai-gon-di-da-lat',
    ],
    vehicles: [
      'kia-carnival',
      'hyundai-solati-dcar-limousine',
    ],
  },
  {
    slug: 'cuoi-tuan-tu-tphcm-di-dau-bang-xe-rieng',
    title: 'Cuối tuần từ TP.HCM đi đâu nếu chỉ có một, hai hoặc ba ngày?',
    metaTitle: 'Cuối tuần từ TP.HCM đi đâu bằng xe riêng trong 1–3 ngày?',
    description: 'So sánh thời gian đi Vũng Tàu, Hồ Tràm, Cần Thơ, Phan Thiết và Đà Lạt từ TP.HCM. Gợi ý giờ đi, giờ về và số đêm nên ở lại.',
    category: 'Tuyến đường',
    minutes: 3,
    published: '2026-12-24',
    lead: 'Nếu chỉ rảnh Chủ nhật và muốn về nhà trước bữa tối, bạn có thể dành buổi sáng ở biển Vũng Tàu. Nếu muốn đi chợ nổi Cái Răng lúc còn sớm, một đêm ở Cần Thơ sẽ giúp cả nhà khỏi phải rời TP.HCM từ khuya. Còn với Đà Lạt, thêm một ngày nghỉ sẽ tạo ra khác biệt lớn vì riêng hai lượt đi về đã mất khoảng 14 giờ.',
    image: '/img/photos/v1/solati/13-1600.webp',
    imageAlt: 'Hyundai Solati D’Car chạy dọc biển Vũng Tàu, xa xa là tượng Chúa',
    sections: [
      {
        heading: 'Từ TP.HCM đi mỗi nơi mất bao lâu?',
        table: {
          head: [
            'Điểm đến',
            'Quãng đường một chiều',
            'Thời gian dự kiến',
            'Lịch gợi ý',
          ],
          rows: [
            [
              'Vũng Tàu',
              '125 km',
              '2 giờ 15 phút',
              'Trong ngày hoặc 2 ngày',
            ],
            [
              'Hồ Tràm',
              '130 km',
              '2 giờ 30 phút',
              'Trong ngày hoặc 2 ngày',
            ],
            [
              'Cần Thơ',
              '170 km',
              '3 giờ 15 phút',
              '2 ngày 1 đêm',
            ],
            [
              'Phan Thiết',
              '205 km',
              '4 giờ',
              '2 ngày 1 đêm',
            ],
            [
              'Đà Lạt',
              '305 km',
              '7 giờ',
              '3 ngày 2 đêm',
            ],
          ],
        },
      },
      {
        paragraphs: [
          'Các mốc trên là thời gian tham khảo của HTH. Khi tính giờ nhận phòng hay giờ về đến nhà, hãy tính thêm những điểm đón ngoài lộ trình, bữa ăn dọc đường và tình hình giao thông cuối tuần.',
        ],
      },
      {
        heading: 'Có một ngày, chọn Vũng Tàu hay Hồ Tràm?',
      },
      {
        heading: 'Vũng Tàu cho buổi sáng ở biển',
        level: 3,
        paragraphs: [
          'Rời TP.HCM lúc 6 giờ, nếu đường thuận lợi, bạn có thể tới biển trước 9 giờ. Sau bữa trưa, cả nhà vẫn còn thời gian đi dạo hoặc ghé Núi Nhỏ trước khi về. Bạn có thể tham khảo [lịch đi Vũng Tàu trong ngày](/cam-nang/di-vung-tau-trong-ngay-lich-trinh-mau) để chọn giờ đón chiều về.',
        ],
      },
      {
        heading: 'Hồ Tràm cho một ngày nghỉ tại một nơi',
        level: 3,
        image: {
          src: '/img/photos/v1/transitdcar/14-1600.webp',
          alt: 'Bốn bộ gậy golf trong cốp sau Ford Transit D’Car buổi tối',
        },
        paragraphs: [
          'Thời gian đi Hồ Tràm chỉ dài hơn khoảng 15 phút mỗi chiều theo bảng trên. Nếu muốn dành phần lớn thời gian ở khu nghỉ dưỡng hoặc chơi golf tại The Bluffs, hãy tính giờ đi theo giờ nhận phòng hoặc giờ phát bóng. Bạn nên gửi đúng tên khu nghỉ dưỡng vì các điểm dọc bờ biển có thể cách nhau vài kilômét.',
        ],
      },
      {
        heading: 'Có hai ngày, bạn muốn dậy sớm đi chợ hay ngủ thêm ở biển?',
      },
      {
        heading: 'Cần Thơ và buổi sáng ở chợ nổi Cái Răng',
        level: 3,
        image: {
          src: '/img/photos/v1/carnival/08-1600.webp',
          alt: 'Kia Carnival trên con đường ven kênh ở miền Tây',
        },
        paragraphs: [
          'Bạn có thể rời TP.HCM vào thứ Bảy, [đến Cần Thơ](/tuyen-duong/sai-gon-di-can-tho) ăn trưa rồi dành buổi chiều đi dạo. Nghỉ lại một đêm giúp bạn ra bến sớm hôm sau mà không cần ngồi xe hơn 3 giờ giữa đêm. Nếu muốn ghé thêm Bến Tre trên đường về, hãy hỏi lại thời gian đi để tránh xếp quá nhiều điểm trong chiều Chủ nhật.',
        ],
      },
      {
        heading: 'Phan Thiết và Mũi Né',
        level: 3,
        image: {
          src: '/img/photos/v1/solati/11-1600.webp',
          alt: 'Hyundai Solati chạy qua đồi cát đỏ Mũi Né',
        },
        paragraphs: [
          'Mỗi chiều đi Phan Thiết mất khoảng 4 giờ. Nếu ở Mũi Né, hãy dự trù thêm khoảng 20 phút từ trung tâm Phan Thiết. Với lịch 2 ngày 1 đêm, bạn có thể dành chiều thứ Bảy cho biển, sáng hôm sau đi đồi cát rồi trở về sau bữa trưa.',
        ],
      },
      {
        heading: 'Có ba ngày, dành trọn ngày giữa cho Đà Lạt',
        image: {
          src: '/img/photos/v1/carnival/06-1600.webp',
          alt: 'Kia Carnival trên đường đèo rừng thông Đà Lạt trong sương',
        },
        paragraphs: [
          'Đi ban ngày từ sáng thứ Sáu, cả nhà có thể đến Đà Lạt vào đầu giờ chiều. Thứ Bảy bạn có trọn một ngày tham quan, còn Chủ nhật có thể thong thả thu xếp hành lý và về sớm.',
          'Nếu chỉ nghỉ hai ngày, một lựa chọn là đi từ khoảng 22 giờ thứ Sáu. Trước khi chọn chuyến đêm, hãy hỏi khách sạn về giờ nhận phòng sớm. Với gia đình [đi Đà Lạt cùng ông bà và trẻ nhỏ](/cam-nang/di-da-lat-cung-ong-ba-va-tre-nho), nên cân nhắc đi ban ngày và nghỉ dọc đường.',
        ],
      },
      {
        heading: 'Chốt giờ đón và chọn xe',
        paragraphs: [
          'Đi biển sáng thứ Bảy, bạn có thể cân nhắc xuất phát trước 6 giờ. Nếu muốn đi từ tối thứ Sáu, khung giờ sau 20 giờ thường tránh được một phần dòng xe tan sở. Chiều Chủ nhật, nên chừa thời gian dự phòng khi về TP.HCM.',
          'Nhóm tối đa 6 khách có thể chọn [Kia Carnival](/doi-xe/kia-carnival) nếu hành lý vừa cốp. Nếu đi từ 7 người hoặc cần ghế ngả trên đường dài, hãy xem [các dòng limousine D’Car và xe đoàn](/doi-xe).',
        ],
      },
      {
        heading: 'Đi hai ngày thì xe có ở lại cùng đoàn không?',
        level: 3,
        paragraphs: [
          'Có, nếu bạn chọn gói nhiều ngày có xe phục vụ tại điểm đến. Nếu chỉ cần đưa đi và đón về, hãy so sánh thêm giá hai lượt một chiều. Bạn có thể xem [các tuyến HTH phục vụ](/tuyen-duong) rồi [gửi lịch trình để nhận báo giá](/dat-xe).',
        ],
      },
    ],
    related: [
      'di-vung-tau-trong-ngay-lich-trinh-mau',
      'di-da-lat-cung-ong-ba-va-tre-nho',
      'the-bluffs-ho-tram-tinh-gio-don-theo-gio-tee-off',
    ],
    routes: [
      'sai-gon-di-vung-tau',
      'sai-gon-di-ho-tram',
      'sai-gon-di-can-tho',
      'sai-gon-di-phan-thiet',
      'sai-gon-di-da-lat',
    ],
    vehicles: [],
  },
];
