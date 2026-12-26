import type { Article } from './journal';

/**
 * Five long travel guides, rewritten by the owner on 25 Dec 2026. Vietnamese only.
 * Prices match data/rates.ts and exclude VAT.
 */
export const guidesDec2026c: Article[] = [
  {
    slug: 'du-lich-vung-tau',
    title: 'Du lịch Vũng Tàu từ TP.HCM: Đi đâu, ăn gì và xếp lịch mấy ngày cho vừa?',
    metaTitle: 'Du lịch Vũng Tàu: Đi đâu, ăn gì, lịch trình 1-3 ngày',
    description: 'Cẩm nang du lịch Vũng Tàu từ TP.HCM: mùa ít mưa, chọn bãi biển, món ngon, lịch trình 1-3 ngày, giá vé Hồ Mây, Bạch Dinh và chi phí xe riêng HTH.',
    category: 'Đi đâu',
    minutes: 12,
    published: '2026-12-25',
    lead: 'Vũng Tàu cách trung tâm TP.HCM khoảng 125 km, mất chừng 2 giờ 15 phút chạy ô tô khi đường thoáng. Bạn có thể đi về trong ngày nếu chỉ tắm biển và ăn hải sản, nhưng để leo Núi Nhỏ, thăm Bạch Dinh và ngồi ngắm hoàng hôn ở Bãi Trước mà không phải vội vã nhìn đồng hồ, lịch 2 ngày 1 đêm là hợp lý nhất.',
    image: '/img/photos/v1/pages/vung-tau.webp',
    imageAlt: 'Hyundai Solati D’Car của HTH chạy trên đường ven biển Vũng Tàu',
    sections: [
      {
        paragraphs: [
          'Thời tiết khu vực Vũng Tàu khô ráo nhất từ tháng 11 đến tháng 4. Bài viết này sắp xếp gọn những việc bạn cần chốt trước khi đi: chọn mùa, chọn bãi tắm theo thành viên đoàn, điểm tham quan gom theo cụm đường đi, lịch trình 1 đến 3 ngày và bảng chi phí thuê xe riêng nếu đi theo nhóm.',
        ],
      },
      {
        heading: 'Nên đi du lịch Vũng Tàu vào tháng mấy để ít mưa?',
        paragraphs: [
          'Vũng Tàu duy trì nền nhiệt ấm quanh năm khoảng 27 độ C nên bạn có thể xuống biển vào bất kỳ tháng nào, chỉ khác nhau ở lượng mưa và độ đông của khách cuối tuần. Khoảng thời gian nắng ráo ổn định nhất rơi vào từ tháng 11 đến tháng 4 năm sau.',
        ],
        table: {
          head: [
            'Thời điểm',
            'Đặc điểm thời tiết',
            'Phù hợp nhất với',
          ],
          rows: [
            [
              'Tháng 11 đến tháng 4',
              'Ít mưa, nắng đều, trời trong',
              'Gia đình có trẻ nhỏ, người lớn tuổi, nhóm muốn leo núi chụp ảnh',
            ],
            [
              'Tháng 5 đến tháng 10',
              'Có mưa rào nhưng thường mưa theo cơn chiều',
              'Khách đi ngày thường muốn yên tĩnh, giá phòng mềm hơn',
            ],
            [
              'Quanh Tết Nguyên đán',
              'Khô ráo, gió biển mát',
              'Khách ngắm hoa anh đào nở dọc đèo Nước Ngọt và Long Hải',
            ],
            [
              'Cuối tuần và dịp lễ',
              'Tùy mùa nhưng lưu lượng xe rất đông',
              'Đoàn đã chốt phòng khách sạn và đặt bàn ăn từ sớm',
            ],
          ],
        },
      },
      {
        paragraphs: [
          'Nếu công việc cho phép, bạn hãy đi từ thứ Hai đến thứ Năm để tránh cảnh ùn xe trên Quốc lộ 51 và bãi đậu xe gần biển kín chỗ sớm. Vào những kỳ nghỉ dài ngày, khu vực phường Vũng Tàu từng áp dụng hạn chế xe từ 45 chỗ đi vào tuyến Hoàng Hoa Thám và bố trí bãi giữ xe tạm quanh Bãi Sau, Bãi Trước, nên đoàn đi xe khách lớn cần hỏi trước chỗ đậu của khách sạn ngay hôm trước ngày khởi hành.',
          'Khách thích không khí lễ hội địa phương có thể canh lễ hội Dinh Cô ở Long Hải (10-12 tháng 2 âm lịch) hoặc lễ Nghinh Ông tại Vũng Tàu (16-18 tháng 8 âm lịch).',
        ],
      },
      {
        heading: 'Vũng Tàu có những bãi biển nào, chọn bãi nào hợp với đoàn?',
        paragraphs: [
          'Nhiều người nhắc tới Vũng Tàu thường chỉ nghĩ đến Bãi Sau, nhưng thực tế bốn bãi biển chính nằm rất gần nhau và phục vụ từng kiểu nghỉ ngơi riêng. Chỉ trong một ngày bạn vẫn có thể tắm sáng ở Bãi Sau rồi chạy sang Bãi Trước uống cà phê chiều.',
        ],
        table: {
          head: [
            'Bãi biển',
            'Đặc điểm địa hình và không gian',
            'Hợp nhất với',
          ],
          rows: [
            [
              'Bãi Sau (Thùy Vân)',
              'Bãi cát dài gần 10 km, nhiều khách sạn, quán ăn sát biển',
              'Nhóm đông, gia đình có trẻ em cần tắm biển và ăn uống tiện',
            ],
            [
              'Bãi Trước',
              'Hướng về phía Tây, nằm sát khu trung tâm',
              'Đi dạo công viên biển, uống cà phê ngắm hoàng hôn',
            ],
            [
              'Bãi Dâu, Bãi Dứa',
              'Bãi nhỏ hơn, kề đường ven núi yên tĩnh',
              'Nhóm nhỏ thích chụp ảnh, ngồi quán cà phê ven biển',
            ],
            [
              'Bãi Vọng Nguyệt',
              'Nhiều ghềnh đá tự nhiên, nằm dưới chân Mũi Nghinh Phong',
              'Ngắm bình minh, chụp ảnh ngoại cảnh buổi sớm',
            ],
          ],
        },
      },
      {
        paragraphs: [
          'Khi tắm ở Bãi Sau, hãy chọn đoạn bãi có lực lượng cứu hộ túc trực và để ý màu cờ báo sóng. Trẻ nhỏ luôn cần người lớn đứng cạnh ngay cả ở vùng nước nông ngang đầu gối, còn nếu đi qua các bãi đá như Vọng Nguyệt hay Bãi Dứa bạn nên mang dép có quai vì đá rêu rất trơn trượt.',
        ],
      },
      {
        heading: 'Đi đâu ở Vũng Tàu ngoài tắm biển? (Chia theo 3 cụm đường)',
        paragraphs: [
          'Gom các điểm tham quan theo cụm Núi Nhỏ, Núi Lớn và Trung tâm phố giúp cả đoàn không bị chạy ngược đường qua lại nhiều lần trong cái nắng trưa:',
        ],
      },
      {
        heading: 'Cụm Núi Nhỏ',
        level: 3,
        list: [
          'Tượng Chúa Kitô Vua: Đứng trên đỉnh Núi Nhỏ, cao 32 m, sải tay rộng hơn 18 m (khánh thành năm 1994). Từ chân núi lên tới tượng đi qua khoảng 800 bậc thang; nếu mở cửa bên trong lòng tượng, khách leo thêm 133 bậc nữa để lên vai tượng ngắm toàn cảnh biển. Điểm này không bán vé, chỉ yêu cầu trang phục kín qua gối, có tay áo và giữ trật tự. Nếu đi cùng người lớn tuổi hoặc người đau khớp gối, nên chia đôi lịch: một nhóm leo tượng, nhóm còn lại ngồi quán cà phê dưới chân núi hoặc khu vực Mũi Nghinh Phong chờ nhau.',
          'Hải đăng Vũng Tàu và Đồi Con Heo: Hải đăng nằm trên đỉnh Núi Nhỏ là điểm nhìn bao quát cả Bãi Trước lẫn Bãi Sau, nhưng đường dốc quanh co và hẹp nên xe khách lớn không lên được. Đồi Con Heo nằm gần đó trên hướng đường Phan Chu Trinh cũng phải đi bộ hoặc thuê xe máy khoảng 500 m vào trong, hợp với nhóm bạn trẻ dậy sớm đón bình minh.',
        ],
      },
      {
        heading: 'Cụm Núi Lớn',
        level: 3,
        list: [
          'Bạch Dinh (số 10 Trần Phú): Dinh thự kiến trúc Pháp cuối thế kỷ 19 nhìn thẳng ra biển Bãi Trước, đường lên thoai thoải dễ đi và nhiều bóng cây cổ thụ. Vé tham quan tham khảo khoảng 15.000đ/người.',
          'Khu du lịch Hồ Mây Park: Nằm trên đỉnh Núi Lớn, đi lên bằng cáp treo nên rất hợp cho gia đình có ông bà và trẻ nhỏ. Vé trọn gói ban ngày tham khảo khoảng 500.000đ cho người cao trên 1,3 m và 250.000đ cho trẻ từ 1 đến 1,3 m. Nếu mua vé trọn gói, bạn nên dành ít nhất nửa ngày vui chơi trên núi thay vì chỉ ghé 1 tiếng rồi xuống.',
        ],
      },
      {
        heading: 'Cụm trong phố',
        level: 3,
        list: [
          'Đình Thắng Tam và Bảo tàng Vũ khí cổ (98 Trần Hưng Đạo): Hai điểm trong nhà mát mẻ, rất hợp để lấp vào khung giờ nắng gắt 11h-14h hoặc hôm trời mưa, đặc biệt hợp với các bé thích xem mô hình giáp sắt và vũ khí cổ.',
        ],
      },
      {
        image: {
          src: '/img/photos/v1/solati/05-1600.webp',
          alt: 'Hyundai Solati D’Car đỗ cạnh bờ biển',
        },
      },
      {
        heading: 'Đến Vũng Tàu ăn món gì ngon và mua hải sản thế nào cho chuẩn?',
        paragraphs: [
          'Món đặc trưng dễ ăn nhất cho cả nhà là bánh khọt đổ khuôn giòn với tôm tươi, ăn kèm rau sống và nước mắm chua ngọt. Các quán lâu năm tập trung đông trên đường Nguyễn Trường Tộ và Bà Triệu; vào sáng thứ Bảy, Chủ Nhật thường phải xếp hàng nên bạn hãy đi ăn sớm từ 7h30 hoặc chuyển sang ăn xế chiều.',
          'Buổi tối, nhóm từ 4 người trở lên nên gọi một nồi lẩu cá đuối măng chua ăn kèm bún và rau. Nếu muốn tự tay chọn ghẹ, mực, ốc tươi, bạn ghé chợ hải sản Xóm Lưới rồi mang sang các quán nhận chế biến ngay sát bên cạnh; nhớ hỏi rõ giá theo kg và tiền công hấp, nướng trước khi đưa vào bếp, đồng thời chụp lại bảng giá nếu mua nhiều.',
          'Lúc quay về TP.HCM, bánh mì chả cá nóng khoảng 10.000đ - 15.000đ/ổ ăn lót dạ trên xe rất tiện. Nhà nào mua khô cá, mắm hoặc hải sản ướp đá hãy đóng kỹ vào thùng xốp dán kín băng keo và báo trước cho tài xế chừa góc cốp sau.',
        ],
      },
      {
        heading: 'Ở khu vực nào tại Vũng Tàu thì tiện đi lại?',
        paragraphs: [
          'Chọn đúng khu vực lưu trú giúp bạn giảm hẳn việc bắt taxi nhiều chặng trong thành phố:',
        ],
        list: [
          'Gia đình có trẻ em hoặc thích tắm biển liên tục: Chọn khách sạn dọc khu vực Bãi Sau (Thùy Vân, Hoàng Hoa Thám, Phan Văn Trị) để sáng chiều đi bộ thẳng ra bãi cát, dù cuối tuần hơi ồn và đông người.',
          'Cặp đôi hoặc nhóm bạn thích ăn đêm, dạo phố: Khu Bãi Trước (Trần Phú, Quang Trung, Hạ Long) gần hàng quán, bến tàu và cảnh hoàng hôn đẹp hơn.',
          'Nhóm tìm sự yên tĩnh: Chọn các villa hoặc khách sạn nhỏ khu Bãi Dâu, nhưng nhớ tính sẵn việc gọi xe mỗi khi di chuyển vào trung tâm ăn tối.',
        ],
      },
      {
        paragraphs: [
          'Trước khi chuyển tiền giữ phòng, hãy hỏi lễ tân đủ ba câu: chỗ đậu có nhận vừa cỡ xe của đoàn mình không, giờ nhận phòng linh động thế nào và từ sảnh ra biển có phải băng qua đường lớn đông xe không.',
        ],
      },
      {
        heading: 'Gợi ý lịch trình du lịch Vũng Tàu 1, 2 và 3 ngày',
      },
      {
        heading: 'Lịch trình đi về trong ngày (hợp nhóm trẻ, ít đồ)',
        level: 3,
        table: {
          head: [
            'Giờ',
            'Hoạt động gợi ý',
          ],
          rows: [
            [
              '06:00',
              'Xuất phát từ TP.HCM (ăn sáng nhẹ hoặc dừng trên cao tốc)',
            ],
            [
              '08:30',
              'Ăn sáng bánh khọt Vũng Tàu',
            ],
            [
              '09:30',
              'Thăm Bạch Dinh hoặc leo Tượng Chúa Kitô',
            ],
            [
              '11:30',
              'Ăn trưa hải sản / lẩu cá đuối, nghỉ ngơi trong quán có máy lạnh',
            ],
            [
              '14:30',
              'Tắm biển Bãi Sau (hoặc dạo cà phê đường ven biển Hạ Long)',
            ],
            [
              '16:30',
              'Tắm nước ngọt thay đồ, mua đặc sản lên xe',
            ],
            [
              '19:00',
              'Về tới TP.HCM nếu giao thông thông thoáng',
            ],
          ],
        },
      },
      {
        paragraphs: [
          '(Nếu đi cùng trẻ nhỏ hoặc ông bà, bạn nên bỏ phần leo núi và kéo dài giờ nghỉ trưa. Xem chi tiết lịch theo giờ tại bài [lịch trình Vũng Tàu trong ngày](/cam-nang/di-vung-tau-trong-ngay-lich-trinh-mau)).',
        ],
      },
      {
        heading: 'Lịch trình 2 ngày 1 đêm (hợp phần lớn gia đình)',
        level: 3,
        table: {
          head: [
            'Buổi',
            'Ngày 1',
            'Ngày 2',
          ],
          rows: [
            [
              'Sáng',
              'Rời TP.HCM, ăn sáng bánh khọt, tham quan Bạch Dinh',
              'Dậy sớm ngắm bình minh Mũi Nghinh Phong, leo Núi Nhỏ lúc trời còn mát',
            ],
            [
              'Trưa',
              'Ăn trưa, nhận phòng khách sạn nghỉ ngơi',
              'Trả phòng, ăn trưa hải sản',
            ],
            [
              'Chiều',
              'Tắm biển Bãi Sau',
              'Ghé Xóm Lưới mua quà hoặc cà phê ven biển, lên xe về trước giờ cao điểm',
            ],
            [
              'Tối',
              'Ăn lẩu cá đuối, dạo công viên Bãi Trước',
              'Có mặt tại TP.HCM',
            ],
          ],
        },
      },
      {
        heading: 'Lịch trình 3 ngày 2 đêm (mở rộng Hồ Mây hoặc nối sang Hồ Tràm)',
        level: 3,
        paragraphs: [
          'Hai ngày đầu đi đúng nhịp như lịch 2 ngày 1 đêm nhưng giãn thời gian nghỉ trưa. Ngày thứ ba bạn có hai lựa chọn: một là dành trọn buổi sáng đi cáp treo lên Hồ Mây Park chơi rồi ăn trưa về thẳng TP.HCM; hai là chạy ven biển qua Long Hải - đèo Nước Ngọt lên Hồ Tràm, ăn trưa hải sản rồi về thành phố theo trục vắng xe hơn (nhớ báo trước lộ trình nối sang Hồ Tràm để nhà xe báo đúng giá tuyến).',
        ],
      },
      {
        heading: 'Đi từ TP.HCM xuống Vũng Tàu bằng cách nào? Bảng giá xe riêng HTH',
        paragraphs: [
          'Tùy vào số người đi cùng mà bạn chọn xe khách, phà biển hay thuê xe hợp đồng có tài xế:',
        ],
        list: [
          '1-2 người: Xe limousine tuyến cố định (vé lẻ), xe máy tự lái hoặc đi phà biển Cần Giờ - Vũng Tàu mất khoảng 30 phút vượt biển, giá vé hành khách tham khảo 70.000đ/lượt (ô tô tính vé riêng theo loại xe, bạn nên hỏi bến phà trước).',
          'Từ 4 người, gia đình có trẻ nhỏ hoặc đoàn công ty: Thuê nguyên xe có tài xế giúp đón tận cửa nhà, giữ vali cố định trên xe và ghé được cả Long Hải, Hồ Tràm mà không phải đổi xe nhiều lần. Tuyến chính chạy theo cao tốc TP.HCM - Long Thành - Dầu Giây rẽ Quốc lộ 51. Ngoài ra trong năm 2026, tuyến cao tốc Bến Lức - Long Thành đã thông xe toàn tuyến từ 01/10/2026 giúp khách từ khu Nam TP.HCM ra Quốc lộ 51 thuận tiện hơn, còn cao tốc Biên Hòa - Vũng Tàu đã thông xe toàn tuyến từ tháng 5/2026 nhưng giai đoạn đầu chỉ nhận ô tô dưới 9 chỗ; xe từ 9 chỗ trở lên vẫn bám trục Quốc lộ 51.',
        ],
      },
      {
        paragraphs: [
          'Để tránh kẹt xe cửa ngõ, hãy rời TP.HCM trước 6:00 sáng hoặc sau 20:00 tối vào ngày thứ Sáu/thứ Bảy, và chiều Chủ Nhật nên quay về trước 15:00.',
        ],
        table: {
          head: [
            'Tuyến đường',
            'Thời lượng',
            'Kia Carnival (6 khách)',
            'Transit D’Car (9-11 khách)',
            'Solati D’Car (9-12 khách)',
            'Thaco 29 chỗ',
            'Universe 45 chỗ',
          ],
          rows: [
            [
              'TP.HCM - Vũng Tàu',
              '1 chiều',
              '3.000.000đ',
              '2.600.000đ',
              '3.000.000đ',
              '4.000.000đ',
              '5.000.000đ',
            ],
            [
              'TP.HCM - Vũng Tàu',
              '1 ngày',
              '3.200.000đ',
              '3.000.000đ',
              '3.500.000đ',
              '4.200.000đ',
              '5.500.000đ',
            ],
            [
              'TP.HCM - Vũng Tàu',
              '2 ngày 1 đêm',
              '5.500.000đ',
              '5.500.000đ',
              '6.000.000đ',
              '7.000.000đ',
              '8.000.000đ',
            ],
          ],
        },
      },
      {
        paragraphs: [
          'Giá trên áp dụng trọn cho cả xe kèm tài xế, nhiên liệu, phí cầu đường cao tốc và bảo hiểm hành khách (chưa gồm VAT; gói 2 ngày 1 đêm tách riêng phần ăn nghỉ tài xế trong báo giá). Chia thử chi phí: nhóm 10 người đi [Hyundai Solati D’Car](/doi-xe/hyundai-solati-dcar-limousine) trong ngày hết 3.500.000đ, tức chỉ 350.000đ/người cả đi lẫn về; gia đình 6 người đi [Kia Carnival](/doi-xe/kia-carnival) hết 3.200.000đ (khoảng 533.000đ/người). Nếu ở lại nhiều ngày trong resort không cần xe di chuyển tại chỗ, bạn xem thêm bài [so sánh thuê xe đi Vũng Tàu một chiều hay khứ hồi](/cam-nang/thue-xe-di-vung-tau-1-chieu-hay-khu-hoi).',
        ],
      },
      {
        heading: 'Checklist đồ cần chuẩn bị trước giờ khởi hành',
        list: [
          'Giấy tờ tùy thân bản chính (CCCD/hộ chiếu) cho toàn bộ người lớn và giấy khai sinh/bản sao cho trẻ nhỏ để làm thủ tục nhận phòng.',
          'Quần áo kín vai và qua đầu gối nếu có kế hoạch lên Tượng Chúa Kitô hoặc vào đình chùa.',
          'Kem chống nắng, nón rộng vành, dép có quai chắc để đi ghềnh đá.',
          'Túi chống thấm đựng đồ bơi ướt cùng khăn lau khô dự phòng khi lên lại xe.',
          'Thuốc chống say xe (uống trước 30 phút theo hướng dẫn) và danh sách số điện thoại trưởng đoàn gửi sẵn cho tài xế.',
        ],
      },
      {
        heading: 'Câu hỏi thường gặp khi đi du lịch Vũng Tàu',
      },
      {
        heading: 'Đi du lịch Vũng Tàu 2 ngày 1 đêm có đủ thời gian không?',
        level: 3,
        paragraphs: [
          'Đủ cho một chuyến tắm biển Bãi Sau, tham quan một điểm núi (Núi Nhỏ hoặc Bạch Dinh) và thưởng thức đủ bánh khọt, lẩu cá đuối. Nếu muốn chơi trọn khu Hồ Mây hoặc chạy nối sang Hồ Tràm, bạn nên xếp lịch 3 ngày 2 đêm.',
        ],
      },
      {
        heading: 'Gia đình có trẻ nhỏ nên chọn tắm ở bãi biển nào tại Vũng Tàu?',
        level: 3,
        paragraphs: [
          'Bãi Sau là lựa chọn thuận tiện nhất vì bờ cát thoải dài, nhiều cụm tắm nước ngọt và sát dãy khách sạn lớn. Hãy chọn đoạn bãi có cờ hiệu vùng bơi an toàn và nhân viên cứu hộ trực.',
        ],
      },
      {
        heading: 'Có nên đi du lịch Vũng Tàu vào mùa mưa (tháng 5 - tháng 10) không?',
        level: 3,
        paragraphs: [
          'Có thể đi tốt nếu bạn đi vào ngày thường và linh hoạt đảo thứ tự lịch trình theo cơn mưa. Thường buổi sáng trời hay nắng ráo để tắm biển, còn buổi chiều chuyển sang các điểm có mái che như Bảo tàng Vũ khí cổ, Bạch Dinh hoặc ngồi quán cà phê.',
        ],
      },
      {
        heading: 'Đi Vũng Tàu hay Hồ Tràm vui hơn cho gia đình?',
        level: 3,
        paragraphs: [
          'Vũng Tàu hợp với nhóm thích phố xá sầm uất, nhiều quán ăn bình dân, chợ hải sản và điểm leo núi tham quan. Hồ Tràm yên tĩnh hơn hẳn, phù hợp với gia đình muốn nằm nghỉ dưỡng trọn ngày bên trong resort hoặc biệt thự biển. Bạn có thể đọc tiếp [cẩm nang du lịch Hồ Tràm](/cam-nang/du-lich-ho-tram) để so sánh.',
          'Khi đã chốt được ngày đi và quân số đoàn, bạn xem chi tiết tại trang [thuê xe Sài Gòn đi Vũng Tàu](/tuyen-duong/sai-gon-di-vung-tau) hoặc [gửi lịch trình nhận báo giá](/dat-xe) qua hotline 0903 760 187.',
          'Giá vé trong bài được tham khảo vào tháng 12/2026 và có thể thay đổi. Nguồn đối chiếu: [VnExpress](https://vnexpress.net/cam-nang-du-lich-vung-tau-4476318.html), [Sài Gòn Giải Phóng](https://www.sggp.org.vn/vung-tau-bo-tri-11-bai-giu-xe-va-nhieu-nha-ve-sinh-mien-phi-phuc-vu-du-khach-dip-le-30-4-post849881.html).',
        ],
      },
    ],
    related: [
      'thue-xe-du-xuan-tet-2027-tu-tphcm',
      'di-vung-tau-trong-ngay-lich-trinh-mau',
      'thue-xe-di-vung-tau-1-chieu-hay-khu-hoi',
    ],
    routes: [
      'sai-gon-di-vung-tau',
      'sai-gon-di-ho-tram',
    ],
    vehicles: [
      'kia-carnival',
      'ford-transit-dcar-limousine',
      'hyundai-solati-dcar-limousine',
    ],
  },
  {
    slug: 'du-lich-phan-thiet-mui-ne',
    title: 'Du lịch Phan Thiết, Mũi Né: Chơi gì, ở khu nào và nên đi mấy ngày?',
    metaTitle: 'Du lịch Phan Thiết Mũi Né: Chơi gì, ở đâu, đi mấy ngày',
    description: 'Kinh nghiệm du lịch Phan Thiết Mũi Né: mùa biển êm, phân biệt khu Hàm Tiến - Bàu Trắng, món ngon, lịch 1-3 ngày và bảng giá xe riêng từ TP.HCM.',
    category: 'Đi đâu',
    minutes: 11,
    published: '2026-12-25',
    lead: 'Phan Thiết cách trung tâm TP.HCM khoảng 205 km, ô tô chạy theo cao tốc Dầu Giây - Phan Thiết mất chừng 4 giờ; từ trung tâm Phan Thiết đi tiếp khoảng 20 phút là tới khu resort Hàm Tiến, Mũi Né. Để đi đủ đồi cát, Suối Tiên và vẫn có thời gian nghỉ biển, bạn nên dành ít nhất 2 ngày 1 đêm; nếu muốn đi thêm Bàu Trắng mà không mệt, lịch 3 ngày 2 đêm là vừa vặn nhất.',
    image: '/img/photos/v1/pages/phan-thiet.webp',
    imageAlt: 'Hyundai Solati của HTH chạy qua đồi cát đỏ Mũi Né',
    sections: [
      {
        paragraphs: [
          'Sai lầm phổ biến nhất khi tự xếp lịch Mũi Né là tưởng các điểm tham quan nằm sát cạnh nhau. Thực tế dải biển kéo dài hàng chục km: di tích nằm ở đầu phía Phan Thiết, chuỗi resort nằm ở giữa (Hàm Tiến), còn Bàu Trắng lại cách xa về phía đông bắc khoảng 60 km.',
        ],
      },
      {
        heading: 'Đi du lịch Phan Thiết, Mũi Né vào mùa nào đẹp nhất?',
        paragraphs: [
          'Phan Thiết nắng nhiều quanh năm nhưng có sự phân hóa rõ giữa mùa gió lặng sóng êm và mùa gió chướng thổi mạnh từ biển vào. Khoảng thời gian khô ráo dễ chụp ảnh đồi cát nhất là từ tháng 11 đến tháng 4, còn biển lặng nhất cho gia đình có trẻ em lại rơi vào tháng 4 đến tháng 8.',
        ],
        table: {
          head: [
            'Mục tiêu chuyến đi',
            'Khoảng thời gian đẹp',
            'Lưu ý thực tế tại điểm đến',
          ],
          rows: [
            [
              'Tắm biển êm, sóng nhẹ',
              'Tháng 4 đến tháng 8',
              'Nắng trưa khá gắt, nên tắm biển trước 8h30 hoặc sau 16h',
            ],
            [
              'Đi đồi cát, ít gặp mưa',
              'Tháng 11 đến tháng 4',
              'Gió chiều thổi mạnh, cát bay dễ lọt mắt và máy ảnh',
            ],
            [
              'Chơi lướt ván diều, dù lượn',
              'Tháng 12 đến tháng 3',
              'Gió đều và mạnh nhất trong năm ở khu Hàm Tiến',
            ],
            [
              'Ngắm hồ sen nở tại Bàu Trắng',
              'Khoảng tháng 4 đến tháng 5',
              'Nên hỏi người dân địa phương trước vì mùa sen nở sớm muộn tùy năm',
            ],
          ],
        },
      },
      {
        paragraphs: [
          'Nếu đi vào mùa gió từ cuối năm tới tháng 3, gia đình có trẻ nhỏ và người lớn tuổi nên ưu tiên tắm biển vào buổi sáng lúc gió còn nhẹ, sau đó dành buổi chiều cho hồ bơi resort hoặc tham quan các điểm trong phố.',
        ],
      },
      {
        heading: 'Nên đặt phòng ở trung tâm Phan Thiết, Hàm Tiến hay Mũi Né?',
        paragraphs: [
          'Phần lớn resort được khách tìm kiếm với tên “Mũi Né” thực chất nằm dọc trục đường Nguyễn Đình Chiểu thuộc khu Hàm Tiến. Ngoài ra, sau khi Bình Thuận sáp nhập vào tỉnh Lâm Đồng từ tháng 7/2025, tên phường/xã trên các nền tảng đặt phòng có thể hiển thị tên đơn vị hành chính mới, nên khi gửi địa chỉ cho tài xế bạn luôn gửi kèm tọa độ Google Maps thay vì chỉ gửi tên đường.',
        ],
        table: {
          head: [
            'Khu vực lưu trú',
            'Lợi thế lớn nhất',
            'Điểm cần cân nhắc',
          ],
          rows: [
            [
              'Trung tâm Phan Thiết',
              'Gần chợ, quán ăn địa phương giá mềm, rút ngắn giờ về TP.HCM',
              'Cách xa đồi cát bay và Bàu Trắng',
            ],
            [
              'Phía tây Hàm Tiến',
              'Bãi cát thoai thoải rộng, tập trung nhiều resort sát biển',
              'Giá phòng cao hơn khu nhà nghỉ bên phía đồi',
            ],
            [
              'Trung tâm Hàm Tiến',
              'Hàng quán, cà phê dày đặc, đi bộ buổi tối vui',
              'Đường Nguyễn Đình Chiểu đông xe, một số đoạn vỉa hè hẹp',
            ],
            [
              'Gần làng chài Mũi Né',
              'Sát chợ hải sản buổi sáng và gần đồi cát đỏ',
              'Nhiều đoạn ven biển có kè đá, ít bãi tắm đẹp',
            ],
          ],
        },
      },
      {
        paragraphs: [
          'Giá phòng tại các resort tầm trung sát biển khu Hàm Tiến dao động khoảng 1.500.000đ - 3.000.000đ/đêm, còn khách sạn hoặc homestay phía bên kia đường khoảng 500.000đ - 1.000.000đ/đêm (thay đổi nhiều vào cuối tuần và dịp lễ). Trước khi đặt các phòng quảng cáo “sát biển”, hãy kiểm tra ảnh chụp thực tế gần nhất của khách xem phía trước là bãi cát tắm được hay chỉ là bờ kè chắn sóng.',
        ],
      },
      {
        heading: 'Những điểm nên ghé tại Phan Thiết, Mũi Né (Gom theo 4 cụm đường đi)',
        paragraphs: [
          'Xếp lịch đúng theo trục địa lý từ Tây sang Đông giúp xe chạy một mạch không quay đầu:',
        ],
      },
      {
        heading: '1. Cụm trong phố Phan Thiết',
        level: 3,
        list: [
          'Trường Dục Thanh và Dinh Vạn Thủy Tú: Hai điểm di tích nằm rất gần nhau, đi trọn vẹn mất khoảng 2 giờ. Dinh Vạn Thủy Tú là nơi ngư dân thờ cá Ông và lưu giữ bộ xương cá voi khổng lồ có niên đại hàng trăm năm, thường là điểm mà trẻ nhỏ nhớ nhất chuyến đi.',
          'Chợ Phan Thiết: Chợ đầu mối mua nước mắm, mực một nắng và cá khô. Nên ghé vào buổi sáng ngày cuối cùng ngay trước giờ xe chạy lên cao tốc về TP.HCM để đồ tươi không bị ủ nóng lâu trên xe.',
        ],
      },
      {
        heading: '2. Cụm giữa Phan Thiết và Mũi Né',
        level: 3,
        list: [
          'Tháp Po Sah Inư: Quần thể tháp Chăm xây dựng từ thế kỷ thứ 8 nằm trên đồi Bà Nài cao ráo lộng gió, thích hợp ghé vào cuối chiều để tránh nắng. Dưới chân đồi là khu vực Lầu Ông Hoàng.',
          'Bãi đá Ông Địa: Điểm dừng ngắn dọc cung đường biển; khi thủy triều xuống thấp, các tảng đá phủ rêu xanh lộ ra khá đẹp nhưng bề mặt rất trơn nên cần cẩn thận khi bước xuống chụp ảnh.',
        ],
      },
      {
        heading: '3. Cụm Hàm Tiến - Mũi Né',
        level: 3,
        list: [
          'Suối Tiên: Dòng suối cạn nước chỉ ngang mắt cá chân chảy len giữa hai vách cát đỏ cam và trắng tự nhiên, đoạn đi bộ dài khoảng 2 km. Trẻ em thích đoạn này vì được lội suối nghịch nước mát; cả nhà nên để giày dép ngay trên xe và mang sẵn khăn lau chân khô.',
          'Đồi cát Mũi Né (Đồi cát bay / Đồi cát đỏ): Nằm ngay sát đường lớn dễ tiếp cận, không thu vé vào cổng (chỉ trả tiền gửi xe và thuê ván trượt nếu chơi, giá thuê ván tham khảo khoảng 20.000đ/tấm). Nhớ hỏi giá trước lúc cầm ván, thỏa thuận rõ thời gian chơi và cất điện thoại vào túi có khóa kéo tránh rơi xuống cát.',
          'Làng chài Mũi Né (đường Huỳnh Thúc Kháng): Nhộn nhịp nhất vào sáng sớm khi thuyền thúng cập bờ bán hải sản tươi ngay trên bãi cát.',
        ],
      },
      {
        heading: '4. Cụm Bàu Trắng (cách Phan Thiết ~60 km về hướng Đông Bắc)',
        level: 3,
        list: [
          'Bàu Trắng (Đồi cát trắng): Nổi bật với những triền cát trắng muốt ôm lấy hồ nước ngọt lớn. Từ khu Hàm Tiến đi thẳng lên hết khoảng 1 tiếng chạy xe, nên cần bố trí hẳn một buổi sáng hoặc buổi chiều riêng.',
          'Xe hợp đồng sẽ đưa đoàn đến bãi gửi xe dưới chân khu du lịch. Từ đây, để lên đồi cát bạn đi bộ hoặc thuê xe jeep/xe địa hình tại chỗ (giá tham khảo khoảng 300.000đ - 800.000đ/xe cho 20-30 phút tùy loại xe và thời điểm). Trước khi lên xe địa hình hãy hỏi đủ 4 điểm: tính giá theo người hay nguyên xe, thời lượng chạy bao nhiêu phút, ai là người cầm lái và có dây đai an toàn đầy đủ không. Người lớn tuổi hoặc người có tiền sử đau lưng không nên ngồi xe địa hình chạy tốc độ cao trên sống cát mà chỉ nên ngắm cảnh quanh bờ hồ.',
        ],
      },
      {
        image: {
          src: '/img/photos/v1/transitdcar/02-1600.webp',
          alt: 'Ford Transit D’Car mở cửa đón khách ở sân bay, vali để cạnh xe',
        },
      },
      {
        heading: 'Ăn gì ở Phan Thiết, Mũi Né cho đúng vị địa phương?',
        list: [
          'Bữa sáng nhanh gọn: Bánh căn Phan Thiết đổ khuôn đất ăn nóng kèm nước cá kho hoặc nước mắm cà chua; bánh quai vạc nhân tôm thịt trong suốt hợp ăn xế chiều; hoặc mì Quảng Phan Thiết vị hơi ngọt đậm nấu với thịt vịt hay giò heo khác hẳn mì Quảng miền Trung.',
          'Bữa tối cho nhóm đông: Lẩu thả Mũi Né là món đặc trưng bày cá mai tươi, trứng, thịt luộc, rau và bún tách riêng quanh đĩa lớn, thực khách tự gắp vào chén rồi chan nước dùng sệt. Ngoài ra có gỏi cá mai (tuy nhiên trẻ nhỏ, phụ nữ mang thai hoặc người bụng yếu nên ưu tiên các món cá nướng, lẩu nấu chín).',
          'Kinh nghiệm ăn hải sản: Khu vực bờ kè Nguyễn Đình Chiểu (Hàm Tiến) có nhiều quán sát biển thoáng mát, còn các quán ăn trong trung tâm Phan Thiết lại rộng chỗ đậu xe hơn cho đoàn đi xe 29-45 chỗ. Dù ăn khu nào, luôn hỏi rõ giá tính theo kg sống, tiền công chế biến và phụ thu trước khi gọi món.',
        ],
      },
      {
        heading: 'Gợi ý lịch trình du lịch Phan Thiết, Mũi Né 1, 2 và 3 ngày',
      },
      {
        heading: 'Lịch trình 1 ngày (chỉ hợp đi công tác kết hợp hoặc ít ngày nghỉ)',
        level: 3,
        paragraphs: [
          'Quãng đường khứ hồi đã mất gần 8 tiếng ngồi xe, nên lịch 1 ngày khá vội và không hợp với trẻ nhỏ hoặc ông bà lớn tuổi. Bạn rời TP.HCM lúc 05:00, khoảng 09:00 tới Phan Thiết và ghé Dinh Vạn Thủy Tú, ăn trưa sớm, chiều ra Đồi cát bay hoặc tắm biển ngắn, rồi 15:00 lên xe quay về TP.HCM.',
        ],
      },
      {
        heading: 'Lịch trình 2 ngày 1 đêm (phù hợp đại đa số gia đình)',
        level: 3,
        table: {
          head: [
            'Buổi',
            'Ngày 1',
            'Ngày 2',
          ],
          rows: [
            [
              'Sáng',
              'Rời TP.HCM lúc 06:00, tới Phan Thiết khoảng 10:00',
              'Dậy sớm ngắm bình minh tại Đồi cát đỏ hoặc Bàu Trắng (chọn 1 nơi), về ăn sáng',
            ],
            [
              'Trưa',
              'Ăn trưa đặc sản, nhận phòng resort nghỉ ngơi',
              'Trả phòng, ghé chợ Phan Thiết mua nước mắm/hải sản khô, ăn trưa',
            ],
            [
              'Chiều',
              'Lội Suối Tiên, sau đó về tắm biển / hồ bơi resort',
              '13:00 lên xe quay về TP.HCM',
            ],
            [
              'Tối',
              'Ăn hải sản bờ kè hoặc lẩu thả, dạo phố Hàm Tiến',
              'Khoảng 17:00 về tới TP.HCM nếu cao tốc thông thoáng',
            ],
          ],
        },
      },
      {
        paragraphs: [
          '(Lưu ý quan trọng: Trong gói 2 ngày 1 đêm, bạn chỉ nên chọn hoặc Đồi cát đỏ gần resort hoặc Bàu Trắng, đừng cố chạy cả hai cộng thêm nhiều di tích khiến cả đoàn kiệt sức trước lúc ngồi xe 4 tiếng về lại thành phố.)',
        ],
      },
      {
        heading: 'Lịch trình 3 ngày 2 đêm (lịch thoải mái nhất để đi đủ Bàu Trắng)',
        level: 3,
        table: {
          head: [
            'Ngày',
            'Lịch trình tham quan gợi ý',
          ],
          rows: [
            [
              'Ngày 1',
              'Từ TP.HCM tới Phan Thiết, tham quan Trường Dục Thanh / Tháp Po Sah Inư, nhận phòng, tắm biển chiều',
            ],
            [
              'Ngày 2',
              'Sáng sớm xuất phát đi Bàu Trắng lúc trời mát; trưa về nghỉ ngơi tại resort; chiều dạo Suối Tiên và ngắm làng chài Mũi Né',
            ],
            [
              'Ngày 3',
              'Tắm biển sáng tự do, trả phòng, mua quà tại chợ Phan Thiết rồi lên cao tốc về TP.HCM',
            ],
          ],
        },
      },
      {
        heading: 'Đi từ TP.HCM ra Phan Thiết bằng gì? Bảng giá xe riêng HTH',
        paragraphs: [
          'Nếu đi 1-2 người, bạn có thể chọn tàu hỏa SPT2/SPT1 tới ga Phan Thiết (khoảng 4 giờ, sau đó bắt taxi ra Hàm Tiến) hoặc đi xe khách giường nằm/limousine tuyến. Với nhóm từ 4 người trở lên, gia đình có em bé và nhiều vali, thuê xe riêng có tài xế giúp chủ động dừng nghỉ trên cao tốc và dùng chính chiếc xe đó chạy ra Đồi cát, Suối Tiên hoặc Bàu Trắng mà không phải gọi taxi nhiều chặng.',
        ],
        table: {
          head: [
            'Tuyến đường',
            'Thời lượng',
            'Kia Carnival (6 khách)',
            'Transit D’Car (9-11 khách)',
            'Solati D’Car (9-12 khách)',
            'Thaco 29 chỗ',
            'Universe 45 chỗ',
          ],
          rows: [
            [
              'TP.HCM - Phan Thiết / Mũi Né',
              '1 ngày',
              '4.500.000đ',
              '4.500.000đ',
              '5.000.000đ',
              '7.500.000đ',
              '8.500.000đ',
            ],
            [
              'TP.HCM - Phan Thiết / Mũi Né',
              '2 ngày 1 đêm',
              '7.000.000đ',
              '6.800.000đ',
              '7.500.000đ',
              '9.500.000đ',
              '11.000.000đ',
            ],
          ],
        },
      },
      {
        paragraphs: [
          'Giá trên tính trọn xe, đã gồm tài xế riêng, nhiên liệu theo lộ trình, phí cầu đường cao tốc và bảo hiểm hành khách (chưa gồm VAT; chuyến từ 2 ngày trở lên tách riêng ăn nghỉ tài xế). Hiện bảng giá công khai chưa niêm yết sẵn gói 3 ngày 2 đêm, bạn chỉ cần gửi ngày đi/về để HTH báo mức trọn gói chính xác.',
          'Tính thử trên đầu người với gói 2 ngày 1 đêm: gia đình 6 người đi [Kia Carnival](/doi-xe/kia-carnival) hết 7.000.000đ, chia ra khoảng 1.167.000đ/người; nhóm 9 người đi [Ford Transit D’Car](/doi-xe/ford-transit-dcar-limousine) hết 6.800.000đ (khoảng 756.000đ/người). Lưu ý: Bàu Trắng nằm cách khu Mũi Né - Phan Thiết khoảng 60 km (tổng phát sinh hơn 120 km cả đi về), vì vậy nếu dự kiến đưa Bàu Trắng vào lịch trình hoặc xuất phát đón lúc 5 giờ sáng, hãy báo rõ ngay khi hỏi giá để điều phối viên tính đúng quãng đường và giờ nghỉ của tài xế.',
        ],
      },
      {
        heading: 'Checklist đồ cần mang khi đi Phan Thiết, Mũi Né',
        list: [
          'Kính mát chống tia UV, nón có quai dây và khăn mỏng che mặt khi gió cát thổi mạnh trên đồi cát.',
          'Túi zip kín hoặc túi đeo có khóa kéo bảo vệ điện thoại, máy ảnh khỏi cát mịn.',
          'Dép xỏ ngón dễ rửa cát khi lội Suối Tiên, kèm 1 đôi giày khô để sẵn trên xe.',
          'Áo khoác gió mỏng cho buổi sáng sớm ra đồi cát hoặc làng chài.',
          'Nước suối, đồ ăn nhẹ lót dạ nếu đi lúc 5 giờ sáng trước giờ ăn sáng resort.',
          'Thùng xốp/túi dày lót kín nếu mua nước mắm Phan Thiết hoặc hải sản mang về TP.HCM.',
        ],
      },
      {
        heading: 'Câu hỏi thường gặp khi đi du lịch Phan Thiết, Mũi Né',
      },
      {
        heading: 'Phan Thiết và Mũi Né khác nhau thế nào?',
        level: 3,
        paragraphs: [
          'Phan Thiết là khu vực trung tâm đô thị sầm uất với chợ, di tích lịch sử (Trường Dục Thanh, Dinh Vạn Thủy Tú) và quán ăn địa phương. Mũi Né (và dải Hàm Tiến kế bên) là khu vực bờ biển kéo dài về phía đông tập trung các resort, đồi cát bay và làng chài, cách trung tâm Phan Thiết khoảng 20 phút chạy xe.',
        ],
      },
      {
        heading: 'Nên ra đồi cát Mũi Né và Bàu Trắng vào lúc mấy giờ?',
        level: 3,
        paragraphs: [
          'Khung giờ đẹp nhất là 05:00 - 08:00 sáng (đón bình minh, cát còn mát chân) hoặc 16:00 - 17:30 chiều. Tránh đi vào khoảng 10:00 - 15:00 vì cát hấp thụ nhiệt rất nóng dễ bỏng chân và ảnh bị nắng gắt.',
        ],
      },
      {
        heading: 'Người lớn tuổi có đi Bàu Trắng được không?',
        level: 3,
        paragraphs: [
          'Được, miễn là chọn lịch di chuyển vào sáng sớm và chỉ dừng ngắm cảnh, chụp ảnh quanh khu vực hồ nước ngọt gần bãi đỗ xe, không nên để người lớn tuổi ngồi xe địa hình chạy dốc đứng trên cồn cát vì độ xóc rất mạnh.',
        ],
      },
      {
        heading: 'Có thể đi tiếp từ Mũi Né lên Đà Lạt trong cùng chuyến đi không?',
        level: 3,
        paragraphs: [
          'Có. Tuyến liên kết TP.HCM - Phan Thiết - Đà Lạt - TP.HCM phù hợp nhất cho chuyến đi từ 4 ngày 3 đêm trở lên (qua đèo Gia Bắc hoặc đèo Đại Ninh tùy tình trạng thời tiết đường đèo). Bạn nên đọc thêm [cẩm nang du lịch Đà Lạt](/cam-nang/du-lich-da-lat) để nối lịch trình.',
          'Xem chi tiết cung đường và báo giá tại trang [thuê xe Sài Gòn đi Phan Thiết, Mũi Né](/tuyen-duong/sai-gon-di-phan-thiet), chọn dòng xe tại [đội xe HTH](/doi-xe) hoặc [gửi lịch trình nhận báo giá](/dat-xe).',
          'Giá vé và dịch vụ trong bài được tham khảo vào tháng 12/2026, có thể thay đổi. Nguồn đối chiếu: [VnExpress](https://vnexpress.net/cam-nang-du-lich-mui-ne-3838646.html), [VinWonders](https://vinwonders.com/vi/wonderpedia/news/bau-trang-mui-ne/), [Vietnam Tourism](https://www.vietnamtourism.com/vi/nen-o-dau-tai-mui-ne-ham-tien-dai-resort-hay-phan-thiet).',
        ],
      },
    ],
    related: [
      'thue-xe-du-xuan-tet-2027-tu-tphcm',
      'du-lich-da-lat',
      'cuoi-tuan-tu-tphcm-di-dau-bang-xe-rieng',
    ],
    routes: [
      'sai-gon-di-phan-thiet',
      'sai-gon-di-da-lat',
    ],
    vehicles: [
      'kia-carnival',
      'ford-transit-dcar-limousine',
      'thaco-29-cho',
    ],
  },
  {
    slug: 'du-lich-da-lat',
    title: 'Du lịch Đà Lạt từ TP.HCM: Đi tháng mấy đẹp, chơi gì và cần bao nhiêu ngày?',
    metaTitle: 'Du lịch Đà Lạt từ TP.HCM: Mùa đẹp, lịch 2-4 ngày',
    description: 'Cẩm nang du lịch Đà Lạt từ TP.HCM: mùa hoa đẹp, chia điểm theo 4 hướng, đường cấm xe trên 29 chỗ, lịch trình 2-4 ngày và bảng giá thuê xe riêng HTH.',
    category: 'Đi đâu',
    minutes: 12,
    published: '2026-12-25',
    lead: 'Đà Lạt cách trung tâm TP.HCM khoảng 305 km, ô tô chạy một lượt mất chừng 7 giờ kể cả hai lần dừng nghỉ, qua cao tốc Long Thành - Dầu Giây và Quốc lộ 20. Vì riêng việc di chuyển hai chiều đã mất gần một ngày, lịch trình 3 ngày 2 đêm là vừa vặn nhất cho gia đình; nếu chỉ có 2 ngày 1 đêm, bạn nên giữ tối đa 2-3 điểm tham quan quanh khu trung tâm để không bị mệt.',
    image: '/img/photos/v1/pages/da-lat.webp',
    imageAlt: 'Ford Transit D’Car của HTH dừng ở điểm ngắm cảnh trên đèo',
    sections: [
      {
        paragraphs: [
          'Nằm ở độ cao khoảng 1.500 m, Đà Lạt mát mẻ quanh năm nhưng ban đêm lạnh sâu hơn nhiều người tưởng, đặc biệt từ tháng 12 đến tháng 2 nhiệt độ thường hạ xuống khoảng 8 đến 22 độ C. Dưới đây là kinh nghiệm chọn mùa, gom điểm theo 4 hướng, cập nhật quy định đường cấm xe lớn mới nhất và chi phí xe riêng để bạn lên kế hoạch trọn vẹn.',
        ],
      },
      {
        heading: 'Du lịch Đà Lạt tháng nào đẹp nhất trong năm?',
        paragraphs: [
          'Mỗi mùa ở Đà Lạt gắn với một sắc hoa và nhịp thời tiết khác nhau; giai đoạn khô ráo, trời trong xanh và ít mưa nhất kéo dài từ tháng 11 đến tháng 4 năm sau. Mùa mưa từ tháng 5 đến tháng 10 ít khách hơn, giá phòng mềm hơn nhưng cần canh giờ tham quan buổi sáng.',
        ],
        table: {
          head: [
            'Thời gian',
            'Điểm nổi bật và mùa hoa',
            'Điều cần lưu ý khi xếp lịch',
          ],
          rows: [
            [
              'Tháng 1 đến tháng 4',
              'Mai anh đào, ban trắng, phượng tím nở nối tiếp',
              'Hoa nở sớm hay muộn tùy đợt lạnh từng năm',
            ],
            [
              'Tháng 5 đến tháng 9',
              'Rừng thông xanh mướt, thác nhiều nước, vắng khách',
              'Hay có mưa rào buổi chiều, đường đèo Bảo Lộc dễ trơn',
            ],
            [
              'Tháng 10 đến tháng 12',
              'Mưa bớt dần rồi khô, se lạnh, mùa hoa dã quỳ, cỏ hồng, săn mây',
              'Cuối tuần và dịp lễ phòng dễ hết và tăng giá sớm',
            ],
          ],
        },
      },
      {
        paragraphs: [
          'Riêng dịp cuối năm 2026, Festival Hoa Đà Lạt lần thứ XI khai mạc tối 20/12/2026 tại Quảng trường Lâm Viên và bế mạc tối 31/12/2026, với các không gian hoa quanh hồ Xuân Hương và Vườn hoa Đà Lạt tiếp tục trưng bày phục vụ khách đến hết ngày 3/1/2027. Nếu đi đúng tuần lễ bế mạc giao thừa, khu vực trung tâm cực kỳ đông xe, bạn nên chọn khách sạn đi bộ được ra quảng trường và chốt trước điểm đón trả rõ ràng với tài xế.',
          'Vào mùa mưa (tháng 5-9), không nhất thiết phải hủy chuyến mà chỉ cần đảo lịch hợp lý: dồn các điểm ngoài trời như thác, đồi chè sang buổi sáng; còn buổi chiều chuyển vào dinh thự, quán cà phê kính hoặc nhà thờ. Trước ngày xuất phát qua đèo Bảo Lộc, nhớ theo dõi dự báo mưa lớn để chủ động giờ đi sớm hơn.',
        ],
      },
      {
        heading: 'Đi đâu ở Đà Lạt? Xếp cụm điểm tham quan theo 4 hướng để đỡ chạy vòng',
        paragraphs: [
          'Các điểm du lịch nổi tiếng của Đà Lạt trải tỏa ra 4 hướng hoàn toàn ngược nhau. Nếu sáng đi hướng Nam, trưa lại chạy lên hướng Bắc rồi chiều vòng ra hướng Đông, cả nhà sẽ tốn nửa ngày ngồi trên xe. Mỗi buổi bạn chỉ nên khóa gọn 1 hướng:',
        ],
      },
      {
        heading: '1. Hướng Trung tâm (đi bộ và tham quan nhẹ)',
        level: 3,
        list: [
          'Hồ Xuân Hương, Quảng trường Lâm Viên, Nhà thờ Con Gà, Chợ Đà Lạt: Cụm điểm dễ đi nhất ngay buổi chiều đầu tiên khi cả đoàn vừa trải qua chặng đường dài 7 tiếng từ TP.HCM.',
          'Ga Đà Lạt - Trại Mát: Tuyến tàu hỏa cổ chạy chặng ngắn ra Trại Mát; giờ tàu và giá vé có thể thay đổi theo mùa nên bạn hãy kiểm tra trực tiếp tại ga trước khi xếp lịch.',
          'Dinh III, Nhà thờ Domaine de Marie hoặc Biệt thự Hằng Nga: Hợp cho người thích kiến trúc; lưu ý lối cầu thang trong Biệt thự Hằng Nga khá hẹp và nhiều bậc uốn lượn, không phù hợp với xe đẩy em bé hay ông bà đau khớp gối.',
        ],
      },
      {
        heading: '2. Hướng Nam (hồ, rừng thông và thác)',
        level: 3,
        list: [
          'Hồ Tuyền Lâm và Khu du lịch Thác Datanla: Hồ Tuyền Lâm yên tĩnh rất hợp đi dạo hoặc đi thuyền ngắm rừng thông buổi sáng. Sát đó là Thác Datanla với hệ thống máng trượt dài khoảng 2.400 m (lưu ý những ngày mưa to hệ thống máng trượt có thể tạm ngưng để đảm bảo an toàn, nên gọi kiểm tra trước).',
          'Thác Prenn và Thác Pongour: Thác Prenn nằm ngay dưới chân đèo Prenn, tiện ghé lúc vừa lên hoặc lúc xuống đèo; còn Thác Pongour nằm ở Đức Trọng cách Đà Lạt khoảng 50 km về phía Nam nên hãy ghé luôn trên trục đường đi hoặc về TP.HCM để khỏi phải chạy quay lại.',
        ],
      },
      {
        heading: '3. Hướng Bắc (Langbiang và thảo nguyên)',
        level: 3,
        list: [
          'Khu du lịch Langbiang: Đỉnh Radar cao 1.929 m ngắm toàn cảnh thành phố và thung lũng. Giá vé vào cổng tham khảo khoảng 50.000đ/người lớn, 25.000đ/trẻ em, xe jeep lên đỉnh Radar khoảng 120.000đ/lượt. Trên đỉnh gió thổi rất mạnh, nhớ mang áo khoác cản gió dù dưới phố đang nắng.',
          'Vườn thú Zoodoo và Vườn quốc gia Bidoup - Núi Bà: Gia đình có con nhỏ đi hướng này có thể ghép ghé Zoodoo cho bé làm quen thú hiền; còn nhóm thích trekking rừng thông nên đặt tour tuyến chính thống có kiểm lâm/hướng dẫn viên của Vườn quốc gia Bidoup - Núi Bà.',
        ],
      },
      {
        heading: '4. Hướng Đông (Trại Mát và Cầu Đất)',
        level: 3,
        list: [
          'Chùa Linh Phước (Chùa Ve Chai) và Đồi chè Cầu Đất: Chùa Linh Phước nổi tiếng với kiến trúc khảm sành sứ tinh xảo, từ đó chạy thẳng tiếp ra vùng Cầu Đất để chụp ảnh đồi chè xanh mướt và đón bình minh săn mây sáng sớm. Tuy nhiên săn mây phụ thuộc hoàn toàn vào thời tiết sáng hôm đó, nên hãy coi việc ngắm bình minh đồi chè là trải nghiệm chính để cả nhà vui vẻ ngay cả khi trời ít mây.',
        ],
      },
      {
        heading: 'Ăn gì ở Đà Lạt khi trời se lạnh?',
        list: [
          'Bữa sáng: Bánh mì xíu mại chấm nước dùng nóng hoặc bánh căn xíu mại chén.',
          'Bữa trưa: Bánh ướt lòng gà ăn nhanh gọn, dễ tiêu hóa để kịp chạy điểm buổi chiều.',
          'Bữa tối: Lẩu gà lá é nước thanh nhẹ không cay gắt (hợp cả người lớn tuổi và trẻ nhỏ nếu để ớt xiêm xanh riêng ngoài chén). Chợ đêm Đà Lạt có bánh tráng nướng, kem bơ, sữa đậu nành nóng rất vui nhưng cực kỳ đông đúc vào tối thứ Bảy; nhà có ông bà và em bé nên đi ăn dạo trước 18h rồi về nghỉ sớm.',
          'Kinh nghiệm mua quà mang về: Khi mua dâu tây, atisô, mứt hoặc hồng treo gió, nên hỏi rõ nguồn trồng và ngày sản xuất; đặc biệt hộp dâu tây tươi rất dễ dập nên phải đặt lên hàng trên cùng, tuyệt đối không đè dưới vali nặng suốt 7 tiếng xe chạy đèo.',
        ],
      },
      {
        heading: 'Nên chọn ở trung tâm Đà Lạt hay ra vùng ven ngoại ô?',
        table: {
          head: [
            'Khu vực lưu trú',
            'Phù hợp với',
            'Điểm bất tiện thực tế',
          ],
          rows: [
            [
              'Quanh chợ Đà Lạt, Hồ Xuân Hương',
              'Người đi lần đầu, thích đi bộ chợ đêm và quán ăn tối',
              'Đông đúc, nhiều khách sạn mặt phố không có bãi đậu ô tô riêng',
            ],
            [
              'Khu đồi dốc gần trung tâm',
              'Nhóm bạn, cặp đôi thích phòng có view thung lũng',
              'Hẻm dốc cao và hẹp, xe từ 16 chỗ trở lên khó vào tận sảnh',
            ],
            [
              'Quanh Hồ Tuyền Lâm',
              'Gia đình muốn yên tĩnh tuyệt đối, nghỉ trong rừng thông',
              'Mỗi lần ra phố ăn uống buổi tối phải gọi xe chạy 15-20 phút',
            ],
            [
              'Khu vực Trại Mát, Cầu Đất',
              'Nhóm mê săn mây, chụp ảnh đồi chè sáng sớm',
              'Cách xa hàng quán trung tâm, buổi tối rất vắng',
            ],
          ],
        },
      },
      {
        paragraphs: [
          'Giá phòng Đà Lạt trải rộng từ khoảng 200.000đ đến 6.000.000đ/đêm tùy hạng phòng và mùa cao điểm. Riêng nhóm đông người thuê homestay hoặc biệt thự đồi, hãy hỏi thẳng chủ nhà 3 câu thực tế quan trọng hơn ảnh đẹp: xe 16 chỗ có vào tận cổng không, từ chỗ đỗ xe đi bộ vào nhà bao nhiêu mét và nhà có nhiều bậc thang dốc đứng cho người lớn tuổi leo không.',
        ],
      },
      {
        image: {
          src: '/img/photos/v1/carnival/06-1600.webp',
          alt: 'Kia Carnival trên đường đèo rừng thông Đà Lạt trong sương',
        },
      },
      {
        heading: 'Lịch trình du lịch Đà Lạt gợi ý cho 2, 3 và 4 ngày',
      },
      {
        heading: 'Lịch trình 2 ngày 1 đêm (chỉ hợp nhóm trẻ ít hành lý)',
        level: 3,
        paragraphs: [
          'Khởi hành từ TP.HCM lúc 22h tối hôm trước (hoặc 4h sáng hôm sau). Ngày đầu ăn trưa nhận phòng, chiều đi nhẹ nhàng trong trung tâm (Dinh III hoặc Ga Đà Lạt), tối dạo hồ Xuân Hương. Sáng hôm sau chỉ chọn 1 hướng gần như Hồ Tuyền Lâm + Thác Datanla, ăn trưa rồi quay về TP.HCM. Không nên chọn lịch 2N1Đ nếu đoàn có trẻ dưới 5 tuổi hoặc người lớn tuổi.',
        ],
      },
      {
        heading: 'Lịch trình 3 ngày 2 đêm (lịch cân bằng nhất cho gia đình)',
        level: 3,
        table: {
          head: [
            'Buổi',
            'Ngày 1',
            'Ngày 2',
            'Ngày 3',
          ],
          rows: [
            [
              'Sáng',
              'Rời TP.HCM lúc 05:00, dừng nghỉ 2 chặng trên đường',
              'Đi hướng Bắc: Langbiang (hoặc Zoodoo nếu có bé nhỏ)',
              'Ăn sáng, mua đặc sản mứt/dâu ở cơ sở uy tín',
            ],
            [
              'Trưa',
              'Đến Đà Lạt ăn trưa, nhận phòng nghỉ ngơi',
              'Ăn trưa, về khách sạn ngủ trưa giữ sức',
              'Lên xe về TP.HCM, có thể ghé Thác Pongour dọc đường',
            ],
            [
              'Chiều',
              'Đi nhẹ: Hồ Xuân Hương, Nhà thờ Con Gà, Quảng trường',
              'Đi hướng Nam: Hồ Tuyền Lâm, Thác Datanla',
              'Di chuyển qua đèo Bảo Lộc - cao tốc Dầu Giây',
            ],
            [
              'Tối',
              'Ăn lẩu gà lá é, ngủ sớm',
              'Dạo chợ đêm Đà Lạt hoặc ăn đồ nướng',
              'Có mặt tại TP.HCM buổi tối',
            ],
          ],
        },
      },
      {
        paragraphs: [
          'Nếu đi cùng ông bà lớn tuổi và con nhỏ, ngày thứ hai chỉ nên giữ đúng 1 điểm buổi sáng và 1 điểm buổi chiều. Xem thêm mẹo sắp xếp chỗ ngồi và điểm dừng nghỉ qua đèo trong bài [đi Đà Lạt cùng ông bà và trẻ nhỏ](/cam-nang/di-da-lat-cung-ong-ba-va-tre-nho).',
        ],
      },
      {
        heading: 'Lịch trình 4 ngày 3 đêm (dư dả để đi thêm Cầu Đất)',
        level: 3,
        paragraphs: [
          'Giữ nguyên khung 3 ngày trên nhưng đẩy thêm 1 ngày trọn vẹn cho hướng Đông: sáng sớm dậy đi Cầu Đất ngắm bình minh đồi chè, ăn sáng rồi ghé Chùa Linh Phước trước khi về nghỉ trưa. Buổi chiều để trống hoàn toàn cho cả nhà ngồi quán cà phê sườn đồi ngắm mưa hoặc đọc sách thư giãn.',
        ],
      },
      {
        heading: 'Đi Đà Lạt từ TP.HCM bằng xe gì? Cập nhật quy định cấm xe trên 29 chỗ',
        paragraphs: [
          'Với 1-2 người đi tiết kiệm, xe giường nằm là lựa chọn phổ biến, còn máy bay xuống Liên Khương giúp rút ngắn giờ ngồi xe nhưng vẫn phải cộng thêm thời gian ra sân bay Tân Sơn Nhất, làm thủ tục và chặng trung chuyển ~30 km từ sân bay Liên Khương về trung tâm Đà Lạt. Với gia đình từ 5-6 người, có trẻ nhỏ hoặc người lớn tuổi, thuê xe riêng có tài xế giúp chủ động dừng nghỉ lúc lên đèo Bảo Lộc (gia đình có người dễ say xe nên ăn nhẹ trước khi vào đèo, ngồi hàng ghế phía trước và báo tài xế giảm tốc ngay khi thấy khó chịu). Tham khảo thêm bài [so sánh xe riêng với xe giường nằm đi Đà Lạt](/cam-nang/sai-gon-da-lat-xe-rieng-hay-xe-giuong-nam).',
          'Quy định giao thông cần biết cho đoàn lớn từ 1/8/2026: Theo Thông báo số 934/TB-SXD của Sở Xây dựng Lâm Đồng, khu vực trung tâm Đà Lạt cấm đỗ xe khách trên 29 chỗ (trừ xe buýt) trên các đường Phạm Ngũ Lão, Bà Triệu, Nguyễn Chí Thanh, Nguyễn Văn Cừ; hạn chế xe này trên đường Bùi Thị Xuân hướng Ngã 5 Đại học từ 19h đến 21h và trên một số đoạn Hai Bà Trưng, Phan Đình Phùng; xe được phân luồng qua Ngô Quyền, Đinh Tiên Hoàng. Đoàn đi xe 45 chỗ nên chọn khách sạn nằm ngoài vùng hạn chế hoặc chuẩn bị xe nhỏ trung chuyển vào sảnh.',
        ],
        table: {
          head: [
            'Tuyến đường',
            'Thời lượng',
            'Kia Carnival (6 khách)',
            'Transit D’Car (9-11 khách)',
            'Solati D’Car (9-12 khách)',
            'Thaco 29 chỗ',
            'Universe 45 chỗ',
          ],
          rows: [
            [
              'TP.HCM - Đà Lạt',
              '1 chiều',
              '5.500.000đ',
              '6.000.000đ',
              '6.800.000đ',
              '10.000.000đ',
              '11.500.000đ',
            ],
            [
              'TP.HCM - Đà Lạt',
              '2 ngày 1 đêm',
              '9.000.000đ',
              '9.200.000đ',
              '10.500.000đ',
              '13.000.000đ',
              '15.000.000đ',
            ],
            [
              'TP.HCM - Đà Lạt',
              '3 ngày 2 đêm',
              '12.000.000đ',
              '11.000.000đ',
              '12.000.000đ',
              '15.000.000đ',
              '17.000.000đ',
            ],
          ],
        },
      },
      {
        paragraphs: [
          'Giá tính cho cả xe, đã gồm tài xế riêng, nhiên liệu theo lộ trình, phí cầu đường cao tốc và bảo hiểm hành khách (chưa gồm VAT; chuyến từ 2 ngày tách riêng phần ăn nghỉ tài xế). Ví dụ đoàn 10 người đi [Hyundai Solati D’Car](/doi-xe/hyundai-solati-dcar-limousine) trọn gói 3 ngày 2 đêm hết 12.000.000đ, chia ra 1.200.000đ/người, gồm cả xe chạy các điểm tham quan theo lịch đã thống nhất; nhóm 6 người đi [Kia Carnival](/doi-xe/kia-carnival) cũng chỉ 2.000.000đ/người. Nếu lên ở dài ngày và thuê xe máy tự đi lại tại chỗ, bạn có thể đặt gói 1 chiều để tiết kiệm chi phí.',
        ],
      },
      {
        heading: 'Chuẩn bị gì cho chuyến đi Đà Lạt?',
        list: [
          'Áo khoác ấm cản gió (đặc biệt cho sáng sớm và sau 18h) kết hợp áo thun mỏng bên trong vì buổi trưa nắng ấm.',
          'Giày thể thao đế bám tốt để đi đường dốc, cầu thang thác và đồi thông.',
          'Ô gấp hoặc áo mưa gọn (đặc biệt từ tháng 5 đến tháng 10).',
          'Thuốc cá nhân, thuốc say xe khi qua đèo Bảo Lộc và túi giấy dự phòng đặt ở hàng ghế.',
          'Kem dưỡng ẩm môi và da cho những tháng mùa khô lạnh cuối năm.',
          'Địa chỉ khách sạn kèm ảnh chụp mặt tiền/độ dốc lối vào để tài xế kiểm tra trước khi xe lăn bánh.',
        ],
      },
      {
        heading: 'Câu hỏi thường gặp khi đi du lịch Đà Lạt',
      },
      {
        heading: 'Đi Đà Lạt 3 ngày 2 đêm hết khoảng bao nhiêu tiền?',
        level: 3,
        paragraphs: [
          'Tổng chi phí phụ thuộc nhiều nhất vào hạng khách sạn và phương tiện bạn chọn. Riêng tiền thuê xe riêng từ TP.HCM đi cùng đoàn, nhóm 10 người đi Solati D’Car chỉ hết khoảng 1.200.000đ/người (đã gồm xe chạy các điểm tham quan theo lịch); bạn cộng thêm tiền phòng, ăn uống và vé tham quan tùy nhu cầu đoàn.',
        ],
      },
      {
        heading: 'Nên xuất phát từ TP.HCM đi Đà Lạt lúc mấy giờ?',
        level: 3,
        paragraphs: [
          'Khởi hành lúc 04:00 - 05:00 sáng giúp bạn thoát khỏi cửa ngõ TP.HCM trước giờ cao điểm và lên tới Đà Lạt kịp ăn trưa, nhận phòng. Nếu chọn chạy đêm từ 22h để tiết kiệm thời gian, người lớn tuổi và trẻ em dễ bị thiếu ngủ mất sức ngay ngày đầu.',
        ],
      },
      {
        heading: 'Thuê xe riêng đi Đà Lạt có đưa đi săn mây lúc 4 giờ sáng không?',
        level: 3,
        paragraphs: [
          'Có thể sắp xếp được miễn là bạn báo trước ngay trong lịch trình để tài xế phân bổ thời gian nghỉ ngơi hợp lý tối hôm trước (tránh xếp lịch tối hôm trước quá khuya nếu sáng hôm sau phải chạy Cầu Đất lúc 4 giờ).',
        ],
      },
      {
        heading: 'Người bị huyết áp cao hoặc tim mạch có nên đi Đà Lạt không?',
        level: 3,
        paragraphs: [
          'Đa số người lớn tuổi vẫn thích nghi tốt với khí hậu mát của Đà Lạt. Tuy nhiên người đang điều trị bệnh tim mạch hoặc huyết áp nên hỏi bác sĩ trước chuyến đi, mang đủ thuốc uống hằng ngày, giữ ấm cổ ngực vào sáng sớm và tránh leo bộ dốc cao ngay ngày đầu mới lên độ cao 1.500 m.',
          'Xem thêm thông tin cung đường tại trang [thuê xe Sài Gòn đi Đà Lạt](/tuyen-duong/sai-gon-di-da-lat) hoặc [gửi ngày đi và địa chỉ khách sạn](/dat-xe) để HTH kiểm tra lộ trình cho xe.',
          'Giá vé và quy định giao thông được tham khảo vào tháng 12/2026, có thể thay đổi. Nguồn đối chiếu: [VnExpress](https://vnexpress.net/cam-nang-du-lich-da-lat-4455699.html), [Báo Lâm Đồng](https://baolamdong.vn/festival-hoa-da-lat-lan-thu-xi-42-chuong-trinh-hoat-dong-cho-don-du-khach-476046.html), [VietnamPlus](https://www.vietnamplus.vn/tu-18-da-lat-han-che-xe-khach-tren-29-cho-vao-khu-vuc-trung-tam-post1126742.vnp).',
        ],
      },
    ],
    related: [
      'di-da-lat-cung-ong-ba-va-tre-nho',
      'sai-gon-da-lat-xe-rieng-hay-xe-giuong-nam',
      'du-lich-phan-thiet-mui-ne',
    ],
    routes: [
      'sai-gon-di-da-lat',
      'sai-gon-di-phan-thiet',
    ],
    vehicles: [
      'kia-carnival',
      'hyundai-solati-dcar-limousine',
      'thaco-29-cho',
    ],
  },
  {
    slug: 'du-lich-ho-tram',
    title: 'Du lịch Hồ Tràm: Chơi gì, ở đâu và nên đi mấy ngày?',
    metaTitle: 'Du lịch Hồ Tràm từ TP.HCM: Chơi gì, ở resort nào?',
    description: 'Cẩm nang du lịch Hồ Tràm từ TP.HCM: tắm biển, suối khoáng nóng Bình Châu, rừng Phước Bửu, cách chọn resort - biệt thự, lịch 1-3 ngày và giá xe.',
    category: 'Đi đâu',
    minutes: 12,
    published: '2026-12-25',
    lead: 'Hồ Tràm cách trung tâm TP.HCM khoảng 130 km, ô tô chạy mất chừng 2 giờ 30 phút. Khác với Vũng Tàu nhộn nhịp hàng quán, Hồ Tràm có dải biển dài yên tĩnh với các khu resort nằm tách biệt nhau: lịch 2 ngày 1 đêm vừa đủ cho tắm biển, nghỉ resort và ghé suối khoáng nóng Bình Châu, còn nếu muốn kết hợp đi rừng Phước Bửu, cảng cá Bình Châu hoặc đánh một vòng golf, bạn nên ở 3 ngày 2 đêm.',
    image: '/img/photos/v1/bus29/04-1600.webp',
    imageAlt: 'Xe Thaco 29 chỗ đỗ cạnh bãi biển',
    sections: [
      {
        paragraphs: [
          'Vì nhà hàng và cửa hàng tiện lợi không san sát nhau, trải nghiệm đi Hồ Tràm thoải mái hay bất tiện phụ thuộc gần như hoàn toàn vào cách chọn khu lưu trú và phương tiện di chuyển tại chỗ.',
        ],
      },
      {
        heading: 'Hồ Tràm hợp với nhóm khách nào?',
        paragraphs: [
          'Biết rõ ưu nhược điểm của điểm đến giúp bạn không bị hụt hẫng nếu kỳ vọng sai không khí buổi tối:',
        ],
        table: {
          head: [
            'Nhóm khách',
            'Mức độ phù hợp',
            'Lý do thực tế tại Hồ Tràm',
          ],
          rows: [
            [
              'Gia đình có trẻ em và ông bà',
              'Rất phù hợp',
              'Vừa có hồ bơi resort, bãi biển riêng, vừa có suối khoáng nóng không phải leo dốc',
            ],
            [
              'Cặp đôi cần không gian yên tĩnh',
              'Phù hợp',
              'Nhiều đoạn biển vắng người, buổi tối yên ả',
            ],
            [
              'Nhóm bạn đi đánh golf',
              'Phù hợp',
              'Có sân The Bluffs Grand Hồ Tràm nằm ngay sát dải resort biển',
            ],
            [
              'Nhóm thích ăn vặt, chợ đêm khuya',
              'Ít phù hợp',
              'Phố xá buôn bán thưa, buổi tối vắng hơn nhiều so với Bãi Trước Vũng Tàu',
            ],
            [
              'Đoàn công ty teambuilding',
              'Phù hợp nếu ở qua đêm',
              'Có bãi cỏ, phòng họp trong resort lớn và bãi cát rộng tổ chức trò chơi',
            ],
          ],
        },
      },
      {
        heading: 'Đi du lịch Hồ Tràm vào mùa nào đẹp?',
        paragraphs: [
          'Hồ Tràm có nền nhiệt ấm quanh năm khoảng 25 đến 30 độ C. Thời tiết khô ráo ổn định nhất rơi vào tháng 11 đến tháng 4, rất thuận lợi cho lịch đi bộ trong rừng bảo tồn và ăn hải sản ngoài trời buổi tối. Khoảng tháng 5 đến tháng 10 hay xuất hiện mưa rào chiều, nhưng bù lại không khí mát dịu vào ban ngày và giá phòng cuối tuần dễ chịu hơn.',
          'Biển Hồ Tràm đôi khi xuất hiện dòng chảy xa bờ và sóng khá mạnh. Dù đi vào tháng nào, gia đình cũng nên hỏi nhân viên cứu hộ resort về khu vực nước an toàn trước khi xuống tắm, không cho trẻ em chơi sát mép sóng một mình và ưu tiên chuyển sang hồ bơi nếu biển động cờ đỏ.',
        ],
      },
      {
        heading: 'Chơi gì ở Hồ Tràm ngoài nằm nghỉ trong resort?',
      },
      {
        heading: '1. Tắm biển và đi dạo cầu Hamptons Pier',
        level: 3,
        paragraphs: [
          'Dải biển Hồ Tràm kéo dài hơn 10 km, đẹp và mát nhất vào buổi sáng sớm hoặc sau 16h chiều. Tại khu vực Hamptons Plaza Hồ Tràm có cầu đi bộ Hamptons Pier dài khoảng 270 m vươn thẳng ra biển, rất tiện cho gia đình dạo mát và chụp ảnh hoàng hôn (lưu ý chính sách mở cửa hoặc vé tham quan cầu đối với khách không lưu trú tại đây có thể thay đổi theo từng đợt quản lý, nên kiểm tra trước khi đến).',
        ],
      },
      {
        heading: '2. Suối khoáng nóng Bình Châu (Minera Hot Springs)',
        level: 3,
        paragraphs: [
          'Cách trung tâm Hồ Tràm khoảng 15 km là khu suối khoáng tự nhiên với hơn 70 điểm phun nước nóng. Khách tới đây chủ yếu để ngâm chân khoáng ấm, tắm khoáng, tắm bùn và trải nghiệm luộc trứng gà ngay tại giếng nước nóng 82 độ C.',
        ],
        table: {
          head: [
            'Mức vé vào cổng tham khảo (2026)',
            'Ngày thường (Thứ 2 - Thứ 6)',
            'Cuối tuần và Ngày lễ',
          ],
          rows: [
            [
              'Người lớn (trên 1,3 m)',
              'Khoảng 165.000đ',
              'Khoảng 200.000đ',
            ],
            [
              'Trẻ em (1 m - 1,3 m)',
              'Khoảng 125.000đ',
              'Khoảng 150.000đ',
            ],
          ],
        },
      },
      {
        paragraphs: [
          '(Ghi chú: Giá vé trên tham khảo cho vé vào cổng cơ bản gồm khu rừng Minera, luộc trứng và ngâm chân khoáng vào tháng 12/2026; các gói có thêm tắm bùn, onsen hoặc hồ bơi khoáng bắt đầu từ khoảng 260.000đ trở lên. Nên đi vào buổi sáng cho mát, ngâm khoáng chia từng lượt ngắn và uống đủ nước; phụ nữ mang thai, người mắc bệnh tim mạch hoặc huyết áp cao cần tham khảo ý kiến bác sĩ trước khi ngâm nước nóng.)',
        ],
      },
      {
        heading: '3. Khu bảo tồn thiên nhiên Bình Châu - Phước Bửu',
        level: 3,
        paragraphs: [
          'Rừng nguyên sinh ven biển rộng gần 11.000 ha nằm đối diện trục đường biển Hồ Tràm - Bình Châu. Tuyến đi bộ tham quan ngắn khoảng 3 km đã có biển chỉ dẫn rõ ràng; nếu muốn đi sâu lên khu vực đỉnh Tầm Bồ khoảng 10 km bắt buộc phải liên hệ ban quản lý rừng trước để bố trí kiểm lâm hoặc người dẫn đường. Gia đình đi rừng cần chuẩn bị giày kín mũi và chai xịt chống muỗi, vắt.',
        ],
      },
      {
        heading: '4. Cảng cá Bình Châu và Điểm ghé dọc đường qua Long Hải',
        level: 3,
        paragraphs: [
          'Sáng sớm và cuối giờ chiều là lúc cảng cá Bình Châu nhộn nhịp ghe thuyền về bến phân loại mực, ghẹ, cá tươi ngay sát mép nước (nền cảng ẩm ướt nên tránh mang giày vải trắng). Trên đường quay về lại TP.HCM qua trục ven biển Long Hải, bạn có thể chọn ghé thêm 1 điểm nhẹ như khu căn cứ Minh Đạm, Dinh Cô hoặc Đồng cừu Suối Nghệ cho trẻ em chụp ảnh, nhưng đừng nhồi quá nhiều điểm khiến ngày cuối bị mệt.',
        ],
      },
      {
        image: {
          src: '/img/photos/v1/pages/ho-tram.webp',
          alt: 'Ba túi gậy golf đứng trong cốp sau Ford Transit D’Car của HTH',
        },
      },
      {
        heading: 'Chọn ở resort, khách sạn hay thuê biệt thự ở Hồ Tràm?',
        paragraphs: [
          'Giá lưu trú ở Hồ Tràm thường dao động từ 2.000.000đ đến 5.000.000đ/đêm tùy hạng phòng resort hay biệt thự nguyên căn:',
        ],
        list: [
          'Từ 2 gia đình trở lên (6-12 người): Thuê biệt thự có 3-4 phòng ngủ và bếp riêng giúp chia đầu người rẻ hơn nhiều so với đặt 3-4 phòng khách sạn lẻ, lại có sân vườn và hồ bơi riêng để buổi tối cả nhà tự mua hải sản về nướng BBQ. Tuy nhiên, hãy hỏi rõ chủ biệt thự trước khoản phụ thu dọn bếp, phí tính thêm đầu người và giờ giới hạn giữ trật tự hồ bơi.',
          'Gia đình ít người hoặc muốn nhàn tuyệt đối: Ở phòng resort hoặc khách sạn lớn thường đã bao gồm buffet sáng, bãi biển riêng sạch sẽ và hồ bơi có nhân viên cứu hộ, đỡ phải đi chợ nấu nướng.',
        ],
      },
      {
        paragraphs: [
          'Trước khi chuyển tiền đặt phòng ở khu vực này, hãy kiểm tra kỹ 5 thông tin sau:',
        ],
        list: [
          'Cơ sở nằm chính xác ở đoạn Phước Hải, Hồ Tràm, Hồ Cốc hay Bình Châu (nhiều căn ghi tên Hồ Tràm nhưng thực tế cách xa 15-20 km).',
          'Từ phòng đi bộ ra tới bãi tắm có phải băng qua trục đường ven biển xe chạy nhanh không.',
          'Trong khuôn viên tối có nhà hàng phục vụ muộn không, hay phải gọi xe chạy ra ngoài ăn tối.',
          'Sân hoặc bãi ngoài của khu biệt thự có đủ chỗ cho xe 16 chỗ hay 29 chỗ đậu qua đêm không.',
          'Chính sách dời ngày miễn phí nếu gặp thời tiết mưa bão.',
        ],
        ordered: true,
      },
      {
        heading: 'Ăn uống ở đâu tại Hồ Tràm?',
        paragraphs: [
          'Hải sản là món ăn chính dọc tuyến Hồ Tràm - Bình Châu, mặt bằng giá trung bình thường nhỉnh hơn một chút so với các khu dân cư ở Vũng Tàu. Khi vào quán hải sản, luôn hỏi giá theo kg sống và tiền công chế biến trước lúc cân; các món dễ ăn và chắc vị nhất là lẩu cá đuối, gỏi cá mai, mực nướng mọi và lẩu súng (nấu với bông súng dân dã địa phương).',
          'Một số quán quen như Kim Hương, Duy Sương hay Mỹ Lệ thường rất đông khách vào trưa thứ Bảy và Chủ Nhật; nhóm từ 8 người trở lên nên gọi điện đặt bàn trước từ buổi sáng. Nếu thuê biệt thự tự nấu, chạy ra cảng cá Bình Châu buổi sáng mua mực, tôm, ghẹ tươi mang về chế biến sẽ tiết kiệm và tươi ngon hơn hẳn.',
        ],
      },
      {
        heading: 'Lịch trình du lịch Hồ Tràm 1, 2 và 3 ngày từ TP.HCM',
      },
      {
        heading: 'Lịch trình đi về trong ngày',
        level: 3,
        paragraphs: [
          'Rời TP.HCM lúc 06:00, khoảng 08:30 tới khu suối khoáng nóng Bình Châu ngâm chân, luộc trứng và dạo rừng, ăn trưa hải sản tại Hồ Tràm, chiều tắm biển (nhớ hỏi trước điểm thuê chỗ tắm nước ngọt thay đồ nếu không thuê phòng), 16:00 lên xe về lại TP.HCM. Lịch này hợp đi ngày thường vì đường vắng xe.',
        ],
      },
      {
        heading: 'Lịch trình 2 ngày 1 đêm (phù hợp nhất cho gia đình)',
        level: 3,
        table: {
          head: [
            'Buổi',
            'Ngày 1',
            'Ngày 2',
          ],
          rows: [
            [
              'Sáng',
              'Khởi hành từ TP.HCM, ăn sáng trên đường',
              'Dậy sớm dạo biển, ăn sáng chậm trong resort',
            ],
            [
              'Trưa',
              'Ăn trưa hải sản, gửi hành lý, nhận phòng',
              'Trả phòng lúc 11h, di chuyển qua suối khoáng Bình Châu',
            ],
            [
              'Chiều',
              'Tắm biển và hồ bơi resort, dạo cầu Hamptons Pier',
              'Ngâm khoáng ấm, ăn nhẹ lúc 15h30 rồi lên xe về',
            ],
            [
              'Tối',
              'Ăn hải sản hoặc tổ chức BBQ tại biệt thự',
              'Có mặt tại TP.HCM buổi tối',
            ],
          ],
        },
      },
      {
        paragraphs: [
          'Mẹo nhỏ xếp lịch thông minh: Đẩy lịch đi suối khoáng nóng Bình Châu sang trưa hoặc đầu giờ chiều ngày thứ hai (sau khi đã trả phòng khách sạn) giúp cả nhà không phải mang đùm đề đồ bơi ướt về phòng, chỉ cần chuẩn bị sẵn một túi quần áo khô riêng để ngay trên cốp xe thay xong là lên xe ngủ một giấc về thẳng Sài Gòn.',
        ],
      },
      {
        heading: 'Lịch trình 3 ngày 2 đêm (cho đoàn đi rừng hoặc đánh golf)',
        level: 3,
        paragraphs: [
          'Ngày 1 chỉ di chuyển, nhận phòng và tắm biển nghỉ ngơi. Sáng ngày 2 chia hai nhóm hoặc đi chung: đi bộ tuyến 3 km rừng Bình Châu - Phước Bửu và ghé cảng cá, buổi chiều sang suối khoáng nóng Bình Châu (hoặc nhóm chơi golf đi đánh một vòng tại sân The Bluffs). Ngày 3 dậy muộn, ăn sáng thư giãn rồi chạy cung ven biển qua Long Hải về lại TP.HCM.',
        ],
      },
      {
        heading: 'Đi từ TP.HCM đến Hồ Tràm bằng cách nào? Bảng giá xe riêng HTH',
        paragraphs: [
          'Xe xuất phát từ TP.HCM theo hướng cao tốc Long Thành - Quốc lộ 51 đến Bà Rịa rồi rẽ đường ven biển qua Long Hải lên Hồ Tràm. Thời điểm đông xe nhất vẫn là chiều tối thứ Sáu và sáng thứ Bảy, nên đi sớm trước 6:00 sáng hoặc sau 20:00 tối sẽ thoáng hơn hẳn.',
          'Một điểm đặc thù của Hồ Tràm là taxi truyền thống và xe công nghệ rất thưa thớt, trong khi các điểm chơi như khu biệt thự, Hamptons Pier, cảng cá và suối khoáng nóng nằm cách nhau vài km đến mười mấy km. Do đó bạn cần chốt rõ từ đầu: nếu chỉ nằm nghỉ yên bên trong một resort trọn gói, đặt hai lượt đưa đón riêng là đủ (hãy gửi lịch cụ thể ngày đi và ngày về để HTH báo giá riêng cho 2 lượt cách ngày); còn nếu muốn chạy đi ăn hải sản bên ngoài, đi Bình Châu và dạo Long Hải, thuê trọn gói xe có tài xế đi theo đoàn sẽ chủ động hơn rất nhiều.',
        ],
        table: {
          head: [
            'Tuyến đường',
            'Thời lượng',
            'Kia Carnival (6 khách)',
            'Transit D’Car (9-11 khách)',
            'Solati D’Car (9-12 khách)',
            'Thaco 29 chỗ',
            'Universe 45 chỗ',
          ],
          rows: [
            [
              'TP.HCM - Hồ Tràm',
              '1 ngày',
              '4.000.000đ',
              '3.000.000đ',
              '4.000.000đ',
              '4.500.000đ',
              '6.000.000đ',
            ],
            [
              'TP.HCM - Hồ Tràm',
              '2 ngày 1 đêm',
              '6.000.000đ',
              '5.700.000đ',
              '6.500.000đ',
              '7.500.000đ',
              '8.500.000đ',
            ],
            [
              'TP.HCM - Hồ Tràm, sân golf The Bluffs',
              '1 ngày (chơi golf)',
              '3.800.000đ',
              '3.200.000đ',
              '3.500.000đ',
              '4.500.000đ',
              '6.000.000đ',
            ],
          ],
        },
      },
      {
        paragraphs: [
          'Giá tính trọn xe kèm tài xế riêng, nhiên liệu theo lộ trình, phí cầu đường và bảo hiểm hành khách (chưa gồm VAT; chuyến 2 ngày tách riêng chi phí ăn nghỉ tài xế). Chia bình quân: nhóm 9 người đi [Ford Transit D’Car](/doi-xe/ford-transit-dcar-limousine) trong ngày hết 3.000.000đ, chỉ khoảng 333.000đ/người; gia đình 6 người đi [Kia Carnival](/doi-xe/kia-carnival) 2 ngày 1 đêm hết 6.000.000đ (1.000.000đ/người). Nhóm đánh golf đi cùng nhau nhớ báo rõ số lượng túi gậy (Transit D’Car xếp vừa gọn 4 bộ gậy golf trong cốp sau mà không làm chật khoang ghế). Xem thêm cách tính giờ đón sáng tại bài [tính giờ đón đi sân The Bluffs Hồ Tràm theo giờ tee-off](/cam-nang/the-bluffs-ho-tram-tinh-gio-don-theo-gio-tee-off).',
        ],
      },
      {
        heading: 'Cần chuẩn bị gì trước chuyến đi Hồ Tràm?',
        list: [
          'Mang ít nhất 2 bộ đồ bơi mỗi người để tách riêng đồ tắm biển và đồ ngâm suối khoáng nóng.',
          'Đem cả dép đi biển lẫn một đôi giày kín mũi nếu dự định vào rừng Phước Bửu.',
          'Chuẩn bị sẵn sữa, đồ ăn vặt và thuốc hạ sốt/tiêu hóa cho trẻ nhỏ vì cửa hàng tiện lợi không nằm ngay trước cổng mọi resort.',
          'Thuốc xịt chống côn trùng, kem chống nắng và áo khoác gió mỏng cho buổi tối ngoài bãi biển.',
          'Trứng gà sống để luộc tại giếng khoáng (nhớ hỏi trước khu du lịch quy định mang đồ bên ngoài nếu cần).',
          'Gửi tên resort/biệt thự kèm định vị GPS chính xác cho tài xế trước ngày đi.',
        ],
      },
      {
        heading: 'Câu hỏi thường gặp khi đi du lịch Hồ Tràm',
      },
      {
        heading: 'Hồ Tràm, Hồ Cốc và Bình Châu khác nhau chỗ nào?',
        level: 3,
        paragraphs: [
          'Ba khu vực này nối liền mạch nhau trên cùng trục đường ven biển. Hồ Tràm tập trung mật độ resort nghỉ dưỡng, biệt thự và sân golf dày nhất; Hồ Cốc giáp bìa rừng nên vắng và hoang sơ hơn; còn Bình Châu nằm ở đầu phía đông có cảng cá và suối khoáng nóng. Ở khu nào bạn cũng chạy xe qua hai khu còn lại được, riêng từ Hồ Tràm tới suối khoáng Bình Châu khoảng 15 km.',
        ],
      },
      {
        heading: 'Không đặt phòng resort thì xuống Hồ Tràm có tắm biển được không?',
        level: 3,
        paragraphs: [
          'Có. Bạn có thể chọn các đoạn bãi tắm công cộng hoặc các điểm dịch vụ mở cho khách đi trong ngày có thu phí gửi xe và tắm nước ngọt. Hãy kiểm tra trước điểm gửi xe gần bãi công cộng vì phần lớn mặt biển ở đây nằm sau khuôn viên các resort kín cổng.',
        ],
      },
      {
        heading: 'Buổi tối ở Hồ Tràm có gì chơi không?',
        level: 3,
        paragraphs: [
          'Khá yên tĩnh. Hoạt động chủ yếu diễn ra trong khuôn viên resort (nhà hàng, bar biển, hồ bơi), ăn BBQ tại biệt thự hoặc ngồi quán hải sản ven đường. Nếu nhóm thích dạo chợ đêm hay phố xá sôi động hơn, bạn có thể tham khảo [cẩm nang du lịch Vũng Tàu](/cam-nang/du-lich-vung-tau).',
        ],
      },
      {
        heading: 'HTH Limousine có nhận đón thẳng từ sân bay Tân Sơn Nhất đi Hồ Tràm không?',
        level: 3,
        paragraphs: [
          'Có. Bạn chỉ cần cung cấp số hiệu chuyến bay hạ cánh tại Tân Sơn Nhất và tên khu nghỉ dưỡng, tài xế sẽ đón tại ga đến rồi chạy thẳng đi Hồ Tràm, cả gia đình không phải ghé qua trung tâm TP.HCM.',
          'Xem chi tiết tuyến đường tại [thuê xe Sài Gòn đi Hồ Tràm](/tuyen-duong/sai-gon-di-ho-tram) hoặc [gửi tên resort và số khách](/dat-xe) để nhận báo giá chính xác.',
          'Giá vé và giá phòng được tham khảo vào tháng 12/2026, có thể thay đổi. Nguồn đối chiếu: [VnExpress](https://vnexpress.net/cam-nang-du-lich-ho-tram-5082140.html), [MIA.vn](https://mia.vn/cam-nang-du-lich/tham-khao-gia-ve-vao-cua-suoi-nuoc-nong-binh-chau-cuc-chi-tiet-8980).',
        ],
      },
    ],
    related: [
      'the-bluffs-ho-tram-tinh-gio-don-theo-gio-tee-off',
      'du-lich-vung-tau',
      'cuoi-tuan-tu-tphcm-di-dau-bang-xe-rieng',
    ],
    routes: [
      'sai-gon-di-ho-tram',
      'sai-gon-di-vung-tau',
    ],
    vehicles: [
      'kia-carnival',
      'ford-transit-dcar-limousine',
    ],
  },
  {
    slug: 'du-lich-can-tho-mien-tay',
    title: 'Du lịch Cần Thơ và miền Tây từ TP.HCM: Đi chợ nổi thế nào, thêm điểm nào cho đáng chuyến?',
    metaTitle: 'Du lịch Cần Thơ và miền Tây: Chợ nổi, lịch 1-4 ngày',
    description: 'Cẩm nang du lịch Cần Thơ, miền Tây từ TP.HCM: giờ đi chợ nổi Cái Răng, giá tàu 2026, điểm ghé Sóc Trăng - Cà Mau - An Giang và bảng giá xe riêng.',
    category: 'Đi đâu',
    minutes: 12,
    published: '2026-12-25',
    lead: 'Cần Thơ cách trung tâm TP.HCM khoảng 170 km, ô tô chạy qua cao tốc Trung Lương - Mỹ Thuận mất chừng 3 giờ 15 phút. Vì chợ nổi Cái Răng họp nhộn nhịp nhất từ 5 giờ 30 đến 7 giờ 30 sáng, bạn nên sắp xếp ngủ lại Cần Thơ ít nhất 2 ngày 1 đêm để kịp đi tàu buổi sớm cùng Nhà cổ Bình Thủy và một khu vườn sinh thái; còn nếu muốn đi tiếp xuống Sóc Trăng, Cà Mau hay An Giang, hãy dành từ 3 ngày 2 đêm trở lên.',
    image: '/img/photos/v1/pages/can-tho.webp',
    imageAlt: 'Kia Carnival của HTH trên con đường ven kênh ở miền Tây',
    sections: [
      {
        paragraphs: [
          'Một điều cần nói thật trước khi xuất phát để không bị hụt hẫng: chợ nổi Cái Răng ngày nay ít ghe buôn sỉ hơn hai mươi năm trước nhiều vì hàng hóa đã chuyển dần lên vận tải đường bộ. Tuy nhiên, ngồi thuyền ăn tô hủ tiếu nóng trên sông sớm, uống cà phê ghe hàng và ngắm mặt trời lên giữa sông Hậu vẫn là trải nghiệm đáng tiền nếu bạn đi đúng khung giờ và mua vé đúng bến.',
        ],
      },
      {
        heading: 'Nên đi du lịch Cần Thơ và miền Tây vào mùa nào?',
        paragraphs: [
          'Khí hậu đồng bằng sông Cửu Long chia rõ mùa khô, mùa trái cây và mùa nước nổi; bạn chọn thời điểm dựa vào mục tiêu trải nghiệm chính của cả nhà:',
        ],
        table: {
          head: [
            'Thời gian',
            'Mùa đặc trưng miền Tây',
            'Lưu ý đường đi và trải nghiệm',
          ],
          rows: [
            [
              'Tháng 12 đến tháng 4',
              'Mùa khô nắng đẹp, dễ đi thuyền và chụp ảnh',
              'Đường từ TP.HCM về miền Tây rất đông vào hai tuần cận Tết',
            ],
            [
              'Tháng 5 đến tháng 8',
              'Mùa trái cây rộ (chôm chôm, măng cụt, sầu riêng, dâu Hạ Châu)',
              'Hay có mưa rào bất chợt, đường đất vào nhà vườn dễ trơn',
            ],
            [
              'Tháng 9 đến tháng 11',
              'Mùa nước nổi với bông điên điển, cá linh, sen nở',
              'Cảnh quan mùa nước nổi rõ nét nhất ở An Giang, Đồng Tháp',
            ],
          ],
        },
      },
      {
        paragraphs: [
          'Nếu chỉ muốn đi chơi thư thả mà không kẹt xe, hãy tránh cao điểm từ ngày 20 tháng Chạp đến hết mùng 6 Tết vì lưu lượng xe về quê trên tuyến cao tốc Trung Lương - Quốc lộ 1 tăng gấp nhiều lần ngày thường.',
        ],
      },
      {
        heading: 'Đi chợ nổi Cái Răng sao cho đúng giờ và đúng giá?',
      },
      {
        heading: 'Xuống thuyền ở đâu và đi lúc mấy giờ?',
        level: 3,
        paragraphs: [
          'Khách thường xuống tàu từ bến Ninh Kiều, từ bến chạy thuyền ra tới chợ nổi Cái Răng mất khoảng 30 phút. Giờ rời bến hợp lý nhất là 05:30 sáng (kịp lúc chợ họp đông nhất trước khi mặt trời lên cao sau 8h làm ghe hàng thưa dần).',
          'Nhằm chấn chỉnh tình trạng chèo kéo và thu phí mập mờ trong năm 2026, ngành du lịch Cần Thơ yêu cầu toàn bộ các bến tàu du lịch phải niêm yết giá công khai và bán đúng giá quy định. Vì vậy, khi đến bến Ninh Kiều bạn hãy vào thẳng quầy bán vé chính thức tại bến, từ chối lời mời đi tàu dù ngoài đường:',
        ],
        table: {
          head: [
            'Hình thức đi tàu chợ nổi',
            'Giá tham khảo (2026)',
            'Phù hợp với',
          ],
          rows: [
            [
              'Vé tour ghép tàu buổi sáng',
              'Khoảng 100.000đ/khách',
              'Nhóm nhỏ 1-4 người tiết kiệm chi phí',
            ],
            [
              'Bao tàu hai thân riêng (tối đa 12 khách)',
              'Khoảng 2.250.000đ/chuyến',
              'Gia đình, nhóm bạn 7-12 người muốn chủ động giờ',
            ],
            [
              'Bao tàu đi chợ nổi + vườn trái cây',
              'Khoảng 3.000.000đ/chuyến',
              'Nhóm có lịch trình kết hợp ghé vườn Phong Điền',
            ],
            [
              'Bao tàu đi chợ nổi + Cồn Sơn',
              'Khoảng 5.000.000đ/chuyến',
              'Nhóm muốn đi trọn tuyến sông nước cả buổi sáng',
            ],
          ],
        },
      },
      {
        paragraphs: [
          'Với đoàn đúng 12 người, thuê nguyên chiếc tàu 2.250.000đ chia ra chỉ 187.500đ/người, đắt hơn vé ghép chưa tới 90.000đ nhưng cả gia đình được chủ động giờ xuất phát, chọn điểm dừng và không phải chờ đợi khách lạ.',
        ],
      },
      {
        heading: 'Lưu ý an toàn khi ngồi thuyền trên sông',
        level: 3,
        paragraphs: [
          'Toàn bộ người trên thuyền (kể cả người biết bơi và trẻ em) bắt buộc phải mặc áo phao suốt hành trình. Bạn hãy chuẩn bị sẵn tiền lẻ mệnh giá nhỏ để mua cà phê, nước dừa hay hủ tiếu từ ghe hàng cập mạn, luôn hỏi giá trước khi nhận đồ và nói một câu xin phép lịch sự nếu muốn đưa máy lên chụp ảnh cận mặt người bán hàng trên ghe.',
        ],
      },
      {
        heading: 'Ở Cần Thơ còn những điểm nào đáng đi ngoài chợ nổi?',
        list: [
          'Nhà cổ Bình Thủy: Ngôi nhà gỗ hơn 150 năm tuổi pha trộn kiến trúc Pháp bên ngoài và nếp nhà truyền thống Nam Bộ bên trong (nơi từng quay phim Người tình). Vé vào cổng tham khảo chỉ khoảng 15.000đ - 20.000đ/người.',
          'Cồn Sơn: Cù lao du lịch cộng đồng giữ nét miệt vườn mộc mạc: nhà bè nuôi cá lóc bay, vườn chôm chôm/bưởi, trải nghiệm tự làm bánh dân gian và ăn cơm gia đình. Vì mỗi hộ dân làm một món riêng và đón theo lượt khách, bạn cần đặt lịch trước với đầu mối trên cồn để họ chuẩn bị phần ăn.',
          'Vườn trái cây Phong Điền và Làng du lịch Mỹ Khánh: Phong Điền có nhiều vườn cây ăn trái sai quả nhất vào mùa hè (tháng 5-8). Nếu đi nhóm có nhiều trẻ em muốn chỗ rộng rãi sạch sẽ chơi nguyên buổi, Làng du lịch Mỹ Khánh là lựa chọn tiện nhất với giá vé vào cổng tham khảo khoảng 99.000đ/người lớn.',
          'Thiền viện Trúc Lâm Phương Nam và Bến Ninh Kiều: Thiền viện nằm cách trung tâm khoảng 15 km có khuôn viên gỗ lim rộng rãi rất yên tĩnh. Buổi tối cả nhà dạo bộ bến Ninh Kiều và cầu đi bộ hóng gió sông Hậu (cuối tuần khá đông, nhớ trông trẻ sát bên khi đứng gần mép lan can sông).',
        ],
      },
      {
        image: {
          src: '/img/photos/v1/solati/08-1600.webp',
          alt: 'Hyundai Solati D’Car ở bến phà miền Tây',
        },
      },
      {
        heading: 'Ăn món gì đặc trưng ở Cần Thơ?',
        list: [
          'Trên sông buổi sớm: Hủ tiếu gõ nóng hổi hoặc bún riêu bán trực tiếp trên ghe ở chợ nổi Cái Răng.',
          'Bữa trưa tại nhà vườn: Cá lóc nướng trui cuốn bánh tráng rau sống, kèm lẩu mắm đậm đà nhiều loại bông điên điển, kèo nèo, rau đắng (lưu ý nếu đi cùng khách nước ngoài hoặc trẻ nhỏ chưa quen mùi mắm cá linh, nên gọi kèm thêm một nồi canh chua cá lóc để ai cũng ăn ngon miệng).',
          'Buổi chiều tối trong trung tâm: Nem nướng Cái Răng, bánh cống giòn rụm, bánh xèo nhân củ hủ dừa và món pizza hủ tiếu tại các lò hủ tiếu truyền thống (trẻ con rất thích xem tận mắt quy trình tráng bánh và phơi sợi hủ tiếu). Nếu ghé vườn Phong Điền buổi xế, thử món bánh hỏi mặt võng ăn cùng thịt nướng.',
        ],
      },
      {
        heading: 'Lịch trình du lịch Cần Thơ và miền Tây 1, 2, 3 và 4 ngày từ TP.HCM',
      },
      {
        heading: 'Lịch trình 1 ngày (chọn Mỹ Tho - Bến Tre thay vì Cần Thơ)',
        level: 3,
        paragraphs: [
          'Đi về trong ngày từ TP.HCM xuống Cần Thơ mất khoảng 6 tiếng rưỡi ngồi xe cả hai chiều nên gần như không kịp đi chợ nổi buổi sáng. Nếu quỹ thời gian chỉ có đúng 1 ngày, bạn nên đổi sang tuyến Mỹ Tho hoặc Bến Tre (~2 giờ xe chạy từ TP.HCM) để vẫn có đủ trải nghiệm đi thuyền qua cồn, ngồi xuồng ba lá trong rạch dừa nước, ăn trưa nhà vườn và tối về lại nhà sớm.',
        ],
      },
      {
        heading: 'Lịch trình 2 ngày 1 đêm tại Cần Thơ (lịch chuẩn cho gia đình)',
        level: 3,
        table: {
          head: [
            'Buổi',
            'Ngày 1',
            'Ngày 2',
          ],
          rows: [
            [
              'Sáng',
              'Rời TP.HCM lúc 07:00 qua cao tốc Trung Lương - Mỹ Thuận',
              '05:30 xuống thuyền bến Ninh Kiều đi chợ nổi Cái Răng',
            ],
            [
              'Trưa',
              'Tới Cần Thơ ăn trưa, nhận phòng nghỉ ngơi',
              'Ghé lò hủ tiếu truyền thống, trả phòng, ăn trưa',
            ],
            [
              'Chiều',
              'Tham quan Nhà cổ Bình Thủy và Cồn Sơn (hoặc vườn Phong Điền)',
              'Lên xe quay về lại TP.HCM',
            ],
            [
              'Tối',
              'Ăn tối đặc sản, dạo bến Ninh Kiều và cầu đi bộ, ngủ sớm',
              'Có mặt tại TP.HCM khoảng 17:30',
            ],
          ],
        },
      },
      {
        heading: 'Lịch trình 3 ngày 2 đêm (nối thêm 1 hướng Sóc Trăng, Cà Mau hoặc An Giang)',
        level: 3,
        paragraphs: [
          'Từ cuối tháng 4/2026, việc di chuyển sâu xuống bán đảo Cà Mau đã nhanh hơn trước rất nhiều nhờ toàn tuyến cao tốc Cần Thơ - Cà Mau dài khoảng 111 km khai thác toàn tuyến, rút ngắn chặng Cần Thơ đi Cà Mau xuống chỉ còn khoảng 90 phút. Dù đường nhanh hơn, trong lịch 3 ngày 2 đêm bạn vẫn chỉ nên chọn 1 trong 3 hướng nối tiếp sau Cần Thơ:',
        ],
        table: {
          head: [
            'Hướng nối tiếp từ Cần Thơ',
            'Hợp nhất với',
            'Điểm chính của ngày thứ 3',
          ],
          rows: [
            [
              'Hướng Sóc Trăng',
              'Nhóm thích kiến trúc chùa Khmer, mua bánh pía',
              'Chùa Dơi, Chùa Chén Kiểu',
            ],
            [
              'Hướng Cà Mau',
              'Gia đình muốn đi về vùng cực Nam Tổ quốc',
              'Chạy cao tốc Cần Thơ - Cà Mau (~90 phút), đi tiếp ra Đất Mũi',
            ],
            [
              'Hướng An Giang',
              'Người thích cảnh sông nước mùa nổi, đi lễ chùa',
              'Rừng tràm Trà Sư, Miếu Bà Chúa Xứ Châu Đốc',
            ],
          ],
        },
      },
      {
        paragraphs: [
          '(Mẹo thực tế: Nếu chọn đi Đất Mũi Cà Mau, cả nhà nên ngủ đêm thứ hai ngay tại trung tâm Cà Mau thay vì quay lại Cần Thơ, vì từ trung tâm Cà Mau chạy tiếp ra mũi Cà Mau vẫn còn một chặng đường dài).',
        ],
      },
      {
        heading: 'Lịch trình 4 ngày 3 đêm (kết hợp hai tỉnh sâu)',
        level: 3,
        paragraphs: [
          'Với 4 ngày bạn mới nên nối hai hướng liên hoàn, chẳng hạn từ TP.HCM xuống Cần Thơ, sang Châu Đốc rồi vòng về TP.HCM qua Đồng Tháp. Nên chọn ngủ cố định 2 đêm ở một thành phố rồi sáng chạy đi điểm lân cận sẽ đỡ mệt hơn nhiều so với cảnh ngày nào cũng thu dọn vali trả phòng đổi khách sạn.',
        ],
      },
      {
        heading: 'Nên ở khu vực nào tại Cần Thơ?',
        paragraphs: [
          'Nhóm khách đặt mục tiêu chính là đi chợ nổi Cái Răng nên ưu tiên khách sạn quanh khu vực bến Ninh Kiều (phường Ninh Kiều) để sáng 5 giờ sáng chỉ cần đi bộ vài phút hoặc đi xe một đoạn ngắn ra thẳng cầu tàu. Nếu thích nghỉ dưỡng biệt lập giữa cây xanh, bạn có thể chọn các khu nghỉ sinh thái ven sông hoặc homestay nhà vườn, nhưng nhớ kiểm tra trước giờ gọi xe ra bến tàu lúc 5 giờ sáng và hỏi chủ nhà xem có thể chuẩn bị phần ăn sáng mang đi từ tối hôm trước cho trẻ nhỏ không.',
        ],
      },
      {
        heading: 'Đi từ TP.HCM xuống Cần Thơ bằng xe gì? Bảng giá xe riêng HTH',
        paragraphs: [
          'Xe xuất phát từ TP.HCM qua cao tốc TP.HCM - Trung Lương - Mỹ Thuận rồi qua cầu Mỹ Thuận và cầu Cần Thơ; ngày thường nên rời thành phố trước 7:00 sáng để tránh kẹt đoạn nút giao Bình Chánh và cửa ngõ Tây.',
        ],
        table: {
          head: [
            'Tuyến đường',
            'Thời lượng',
            'Kia Carnival (6 khách)',
            'Transit D’Car (9-11 khách)',
            'Solati D’Car (9-12 khách)',
            'Thaco 29 chỗ',
            'Universe 45 chỗ',
          ],
          rows: [
            [
              'TP.HCM - Mỹ Tho / Bến Tre',
              '1 ngày',
              '3.200.000đ',
              '2.800.000đ',
              '3.200.000đ',
              '4.000.000đ',
              '5.000.000đ',
            ],
            [
              'TP.HCM - Cần Thơ',
              '1 ngày',
              '4.500.000đ',
              '4.200.000đ',
              '4.800.000đ',
              '6.000.000đ',
              '7.500.000đ',
            ],
            [
              'TP.HCM - Cần Thơ',
              '2 ngày 1 đêm',
              '6.500.000đ',
              '6.500.000đ',
              '7.000.000đ',
              '8.000.000đ',
              '9.500.000đ',
            ],
          ],
        },
      },
      {
        paragraphs: [
          'Giá trên tính cho cả chiếc xe kèm tài xế riêng, nhiên liệu theo lộ trình, phí cầu đường cao tốc và bảo hiểm hành khách (chưa gồm VAT; chuyến đi 2 ngày trở lên tách riêng tiền ăn nghỉ tài xế; vé thuyền, vé tham quan và phí qua phà địa phương nếu có sẽ ghi rõ theo lịch trình). Với các tuyến đi tiếp Sóc Trăng, Cà Mau hay An Giang chưa có giá cứng trong bảng, bạn gửi danh sách các điểm muốn ghé để HTH tính báo giá trọn cả hành trình.',
          'Chia thử đầu người cho gói Cần Thơ 2 ngày 1 đêm: đoàn 10 người đi [Hyundai Solati D’Car](/doi-xe/hyundai-solati-dcar-limousine) hết 7.000.000đ, tức 700.000đ/người; gia đình 6 người đi [Kia Carnival](/doi-xe/kia-carnival) hết 6.500.000đ (khoảng 1.083.000đ/người). Nếu đi đoàn trên 20 người xuống các nhà vườn có đường hẹp hoặc cầu tải trọng nhỏ, bạn đọc thêm bài [nên chọn xe 29 chỗ hay 45 chỗ](/cam-nang/thue-xe-29-cho-hay-45-cho-tphcm) để chọn cỡ xe vừa lọt đường vào điểm.',
        ],
      },
      {
        heading: 'Chuẩn bị gì cho chuyến đi Cần Thơ, miền Tây?',
        list: [
          'Quần áo mỏng nhẹ, thấm mồ hôi tốt kèm một chiếc áo khoác mỏng cản gió khi ngồi thuyền lúc 5h30 sáng trên sông Hậu.',
          'Dép có quai hậu chống trượt vì bến lên xuống tàu và đường đất trong vườn trái cây thường ẩm ướt.',
          'Nón, kem chống nắng và thuốc xịt chống muỗi, côn trùng khi đi Cồn Sơn hoặc vào rừng tràm.',
          'Túi chống nước bọc điện thoại khi cầm chụp ảnh sát mép nước.',
          'Tiền mặt mệnh giá nhỏ (10.000đ - 50.000đ) để mua đồ ăn sáng và trái cây từ ghe hàng.',
          'Thùng giấy cứng hoặc túi vải chắc chắn chứa trái cây mang về; riêng sầu riêng và mắm phải bọc kín nhiều lớp màng bọc/hộp kín và hỏi ý kiến tài xế trước khi cho vào khoang xe đóng kín hơn 3 tiếng về TP.HCM.',
        ],
      },
      {
        heading: 'Câu hỏi thường gặp khi đi du lịch Cần Thơ và miền Tây',
      },
      {
        heading: 'Chợ nổi Cái Răng bây giờ có còn đáng đi không?',
        level: 3,
        paragraphs: [
          'Còn, nếu bạn đi với tâm thế ngắm cảnh bình minh trên sông, ăn tô hủ tiếu ghe hàng và cảm nhận nhịp sinh hoạt thương hồ buổi sớm. Nếu bạn hình dung cảnh hàng trăm chiếc ghe bán buôn chen kín mặt sông như hai thập kỷ trước thì quy mô hiện nay đã thu gọn hơn nhiều.',
        ],
      },
      {
        heading: 'Có cần đặt vé thuyền đi chợ nổi trước khi tới Cần Thơ không?',
        level: 3,
        paragraphs: [
          'Vào ngày cuối tuần và dịp lễ Tết, bạn nên đặt giữ tàu từ chiều hôm trước qua quầy vé chính thức tại bến Ninh Kiều. Luôn hỏi rõ giá trọn chuyến, giờ tàu chạy, số khách, các điểm dừng kèm theo và số lượng áo phao trẻ em trên tàu.',
        ],
      },
      {
        heading: 'Người lớn tuổi đi thuyền thăm chợ nổi có khó khăn không?',
        level: 3,
        paragraphs: [
          'Khúc bước từ bậc cầu bến xuống mũi thuyền là đoạn cần chú ý nhất vì mặt sông chòng chành nhẹ. Hãy chọn loại tàu lớn có mái che, ghế tựa lưng đàng hoàng (tránh xuồng nhỏ lắc mạnh) và nhờ nhân viên bến tàu đỡ tay lúc bước lên xuống; người ngại đi lại có thể chọn ngắm sông và ăn sáng ngay dải quán ven công viên bến Ninh Kiều.',
        ],
      },
      {
        heading: 'Nhóm gia đình hoặc công ty đi miền Tây nên chọn dòng xe nào?',
        level: 3,
        paragraphs: [
          'Gia đình 4-6 người nên chọn [Kia Carnival](/doi-xe/kia-carnival) vì thân xe gọn dễ len vào đường nhà vườn nhỏ và homestay; nhóm 7-12 người nhiều đồ mua trái cây về nên đi [Ford Transit D’Car](/doi-xe/ford-transit-dcar-limousine) hoặc Solati D’Car; còn đoàn trên 20 người đi [Thaco 29 chỗ](/doi-xe/thaco-29-cho) nhớ xác nhận trước với nhà hàng/vườn sinh thái chỗ đỗ cho xe lớn.',
          'Xem chi tiết tuyến đường tại [thuê xe Sài Gòn đi Cần Thơ, miền Tây](/tuyen-duong/sai-gon-di-can-tho) hoặc [gửi lịch trình từng ngày](/dat-xe) qua hotline 0903 760 187 để HTH báo giá trọn gói.',
          'Giá vé trong bài được tham khảo vào tháng 12/2026, có thể thay đổi. Nguồn đối chiếu: [Tuổi Trẻ News](https://news.tuoitre.vn/southern-vietnams-iconic-floating-market-posts-public-prices-to-give-tourists-peace-of-mind-103260830123537121.htm), [Finhay](https://www.finhay.com.vn/cam-nang-du-lich-can-tho), [PLO](https://plo.vn/post-906305.html).',
        ],
      },
    ],
    related: [
      'thue-xe-di-mien-tay-tu-tphcm',
      'thue-xe-29-cho-hay-45-cho-tphcm',
      'cuoi-tuan-tu-tphcm-di-dau-bang-xe-rieng',
    ],
    routes: [
      'sai-gon-di-can-tho',
    ],
    vehicles: [
      'kia-carnival',
      'hyundai-solati-dcar-limousine',
      'thaco-29-cho',
    ],
  },
];
