import type { Metadata } from 'next';
import { site } from '@/lib/site';
import { paths, type Locale } from '@/lib/i18n';
import { alternates } from '@/lib/routeMap';
import { pageOpenGraph } from '@/lib/seo';
import JsonLd, { breadcrumbLd } from '@/components/site/JsonLd';
import { Breadcrumbs } from '@/components/site/PageParts';

/**
 * Privacy policy for the booking and contact forms, written to Nghị định
 * 13/2023/NĐ-CP on personal data protection: who processes the data, what is
 * collected and why, who else receives it, how long it is kept, and how to
 * withdraw consent or ask for deletion.
 *
 * Drafted from how the site actually works (December 2026). HTH's legal
 * adviser should review it before it is relied on; update the effective date
 * and the sections below whenever a new tool receives form data.
 */

const EFFECTIVE = '01/12/2026';

type Section = { h: string; p?: string[]; list?: string[] };

const C: Record<Locale, { title: string; description: string; h1: string; lead: string; effective: string; sections: Section[] }> = {
  vi: {
    title: 'Chính sách bảo mật',
    description:
      'HTH Limousine thu thập những thông tin nào khi Quý khách đặt xe, dùng vào việc gì, lưu bao lâu, và cách rút lại sự đồng ý hoặc yêu cầu xóa dữ liệu.',
    h1: 'Chính sách bảo mật',
    lead: 'HTH chỉ dùng thông tin Quý khách gửi qua website để báo giá, xác nhận và thực hiện chuyến đi. Trang này nói rõ thông tin nào được thu thập, ai nhận được, lưu bao lâu và cách Quý khách rút lại sự đồng ý.',
    effective: `Có hiệu lực từ ${EFFECTIVE}`,
    sections: [
      {
        h: '1. Bên xử lý dữ liệu',
        p: [
          `${site.legalName}, ${site.address.line}, ${site.address.ward}, ${site.address.city}. Điện thoại ${site.phone.display}, email ${site.email}.`,
          'Chính sách này áp dụng cho dữ liệu cá nhân thu thập qua website hth-limousine, theo Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân.',
        ],
      },
      {
        h: '2. Thông tin chúng tôi thu thập',
        list: [
          'Họ tên và số điện thoại (hoặc Zalo) Quý khách nhập vào bảng đặt xe.',
          'Thông tin chuyến đi: điểm đón, điểm đến, ngày giờ, ngày về, số khách, dòng xe và ghi chú, ví dụ số hiệu chuyến bay.',
          'Thời điểm Quý khách đánh dấu ô đồng ý, để làm bằng chứng về sự đồng ý.',
          'Nội dung Quý khách tự gửi qua Zalo, WhatsApp hoặc email khi liên hệ trực tiếp.',
        ],
        p: ['Website không yêu cầu số căn cước, thông tin thẻ ngân hàng hay dữ liệu cá nhân nhạy cảm. Website dùng Google Analytics 4 để đếm lượt xem trang và các thao tác như bấm gọi, bấm Zalo hay gửi yêu cầu đặt xe. Công cụ này đặt cookie thống kê, ẩn bớt địa chỉ IP và không gắn với tên hay số điện thoại của Quý khách. Website không dùng cookie quảng cáo.'],
      },
      {
        h: '3. Mục đích sử dụng',
        list: [
          'Báo giá và xác nhận xe, tài xế cho đúng chuyến Quý khách yêu cầu.',
          'Liên hệ Quý khách về chuyến đi đó: gọi lại, nhắn thông tin tài xế, báo khi lịch trình thay đổi.',
          'Lập hóa đơn và đối soát khi Quý khách sử dụng dịch vụ.',
        ],
        p: ['HTH không dùng số điện thoại của Quý khách để gửi quảng cáo, trừ khi Quý khách đồng ý riêng cho việc đó.'],
      },
      {
        h: '4. Ai nhận được thông tin',
        p: [
          'Điều phối viên và tài xế được giao chuyến của HTH. Yêu cầu đặt xe được chuyển tới bộ phận điều phối qua email và ứng dụng nhắn tin nội bộ.',
          'Một số nhà cung cấp dịch vụ kỹ thuật xử lý dữ liệu thay cho HTH: máy chủ lưu website (Vercel), dịch vụ gửi email và nhắn tin, dịch vụ bản đồ (Mapbox, OpenStreetMap) nhận địa chỉ Quý khách gõ vào ô điểm đón, điểm đến để vẽ lộ trình, nhưng không nhận họ tên hay số điện thoại. Một số máy chủ này đặt ở nước ngoài.',
          'HTH không bán, cho thuê hay trao đổi dữ liệu cá nhân của Quý khách với bên thứ ba.',
        ],
      },
      {
        h: '5. Thời gian lưu trữ',
        p: [
          'Thông tin chuyến đi được lưu trong thời gian cần để thực hiện và đối soát chuyến, tối đa 24 tháng kể từ chuyến gần nhất. Chứng từ kế toán được lưu theo thời hạn pháp luật yêu cầu. Yêu cầu không thành chuyến đi được xóa sau 6 tháng.',
        ],
      },
      {
        h: '6. Quyền của Quý khách',
        list: [
          'Biết HTH đang lưu dữ liệu nào về Quý khách và dùng vào việc gì.',
          'Yêu cầu chỉnh sửa thông tin chưa đúng.',
          'Rút lại sự đồng ý bất cứ lúc nào. Việc rút lại không ảnh hưởng đến những gì đã thực hiện trước đó.',
          'Yêu cầu xóa dữ liệu. HTH xóa trong vòng 72 giờ, trừ phần pháp luật buộc phải lưu.',
          'Khiếu nại với HTH hoặc cơ quan nhà nước có thẩm quyền nếu cho rằng dữ liệu bị xử lý sai.',
        ],
        p: [`Để thực hiện các quyền trên, Quý khách gửi email tới ${site.email} hoặc gọi ${site.phone.display}, kèm số điện thoại đã dùng khi đặt xe để chúng tôi tìm đúng yêu cầu.`],
      },
      {
        h: '7. Bảo vệ dữ liệu',
        p: [
          'Website dùng kết nối mã hóa HTTPS. Chỉ những người cần thông tin để thực hiện chuyến đi mới được xem. Nếu xảy ra sự cố lộ lọt dữ liệu, HTH sẽ thông báo theo quy định của Nghị định 13/2023/NĐ-CP.',
        ],
      },
      {
        h: '8. Thay đổi chính sách',
        p: ['Khi chính sách thay đổi, HTH cập nhật trang này và ghi ngày có hiệu lực mới ở đầu trang.'],
      },
    ],
  },
  en: {
    title: 'Privacy policy',
    description:
      'What HTH Limousine collects when you book, what it is used for, how long it is kept, and how to withdraw consent or ask for deletion.',
    h1: 'Privacy policy',
    lead: 'HTH uses what you send through this website only to quote, confirm and run your trip. This page sets out what is collected, who receives it, how long it is kept, and how to withdraw your consent.',
    effective: `Effective from ${EFFECTIVE}`,
    sections: [
      {
        h: '1. Who processes your data',
        p: [
          `HTH Development Investment JSC (${site.legalName}), ${site.address.line}, ${site.address.ward}, ${site.address.city}. Phone ${site.phone.displayIntl}, email ${site.email}.`,
          'This policy covers personal data collected through the HTH Limousine website, under Vietnam’s Decree 13/2023/ND-CP on personal data protection.',
        ],
      },
      {
        h: '2. What we collect',
        list: [
          'Your name and phone (or Zalo) number from the booking form.',
          'Trip details: pickup, destination, date and time, return date, passengers, vehicle and notes such as a flight number.',
          'The time you ticked the consent box, as a record of your consent.',
          'Anything you send us yourself by Zalo, WhatsApp or email.',
        ],
        p: ['The site does not ask for ID numbers, card details or sensitive personal data. The site uses Google Analytics 4 to count page views and actions such as tapping the hotline, opening Zalo or sending a booking request. It sets statistics cookies, shortens your IP address and is not linked to your name or phone number. The site sets no advertising cookies.'],
      },
      {
        h: '3. What we use it for',
        list: [
          'Quoting and confirming the vehicle and chauffeur for the trip you asked about.',
          'Contacting you about that trip: calling back, sending the chauffeur’s details, telling you about changes.',
          'Invoicing and reconciliation when you use the service.',
        ],
        p: ['HTH does not use your number for marketing unless you agree to that separately.'],
      },
      {
        h: '4. Who receives it',
        p: [
          'HTH’s coordinators and the chauffeur assigned to your trip. Booking requests reach the dispatch desk by email and an internal messaging app.',
          'Some technical providers process data on HTH’s behalf: website hosting (Vercel), email and messaging services, and map services (Mapbox, OpenStreetMap), which receive the addresses you type to draw the route but not your name or number. Some of these servers are outside Vietnam.',
          'HTH does not sell, rent or trade your personal data.',
        ],
      },
      {
        h: '5. How long we keep it',
        p: [
          'Trip details are kept as long as needed to run and reconcile the trip, and at most 24 months after your latest trip. Accounting records are kept for as long as the law requires. Requests that did not become a trip are deleted after 6 months.',
        ],
      },
      {
        h: '6. Your rights',
        list: [
          'To know what data HTH holds about you and how it is used.',
          'To have incorrect details corrected.',
          'To withdraw your consent at any time. This does not affect what was done before.',
          'To ask for deletion. HTH deletes within 72 hours, except what the law requires us to keep.',
          'To complain to HTH or to the competent authority if you believe your data was mishandled.',
        ],
        p: [`To use any of these rights, email ${site.email} or call ${site.phone.displayIntl}, giving the phone number you booked with so we can find your request.`],
      },
      {
        h: '7. Keeping it safe',
        p: [
          'The site uses an encrypted HTTPS connection. Only the people who need your details to run the trip can see them. If a data breach occurs, HTH will notify it as Decree 13/2023/ND-CP requires.',
        ],
      },
      {
        h: '8. Changes',
        p: ['When the policy changes, HTH updates this page and the effective date at the top.'],
      },
    ],
  },
};

export function privacyMetadata(locale: Locale): Metadata {
  const c = C[locale];
  return {
    title: c.title,
    description: c.description,
    alternates: { canonical: paths.privacy(locale), languages: alternates('/chinh-sach-bao-mat') },
    openGraph: pageOpenGraph({ locale, title: c.title, description: c.description, path: paths.privacy(locale) }),
  };
}

export function PrivacyPage({ locale = 'vi' }: { locale?: Locale }) {
  const c = C[locale];
  const trail = [{ name: c.title, href: paths.privacy(locale) }];

  return (
    <>
      <JsonLd data={breadcrumbLd(trail)} />
      <Breadcrumbs trail={trail} locale={locale} />
      <section className="section--tight">
        <div className="wrap">
          <article className="stack stack-28" style={{ maxWidth: '46rem' }}>
            <header className="stack stack-20">
              <h1>{c.h1}</h1>
              <p className="u-lead">{c.lead}</p>
              <p className="label">{c.effective}</p>
            </header>
            {c.sections.map((s) => (
              <section key={s.h} className="stack stack-14">
                <h2 style={{ fontSize: 'clamp(1.25rem, 2vw, 1.5rem)' }}>{s.h}</h2>
                {s.list ? (
                  <ul style={{ paddingLeft: '1.2em', display: 'grid', gap: 8 }}>
                    {s.list.map((li) => <li key={li}>{li}</li>)}
                  </ul>
                ) : null}
                {s.p?.map((para) => <p key={para}>{para}</p>)}
              </section>
            ))}
          </article>
        </div>
      </section>
    </>
  );
}
