import { server, seoOverride } from '@/lib/translations.server';
import type { Metadata } from 'next';
import { site } from '@/lib/site';
import { calendarLocale, paths, type Locale } from '@/lib/i18n';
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

const C = (locale: Locale): Record<'vi' | 'en', { title: string; description: string; h1: string; lead: string; effective: string; sections: Section[] }> => ({
  vi: {
    title: 'Chính sách bảo mật',
    description:
      'Tìm hiểu cách HTH tiếp nhận, sử dụng và lưu thông tin đặt xe, cùng cách yêu cầu chỉnh sửa hoặc xóa dữ liệu.',
    h1: 'Chính sách bảo mật',
    lead: 'HTH sử dụng thông tin Quý khách gửi qua website để báo giá, xác nhận và phục vụ chuyến đi. Chính sách này giải thích ai có thể tiếp nhận thông tin, thời gian lưu trữ và cách Quý khách rút lại sự đồng ý.',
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
          'Họ tên và số điện thoại hoặc số Zalo Quý khách dùng để đặt xe.',
          'Thông tin chuyến đi gồm điểm đón, điểm đến, ngày giờ đi, ngày về, số khách, dòng xe và ghi chú như số hiệu chuyến bay.',
          'Thời điểm Quý khách chọn ô đồng ý trên biểu mẫu để HTH ghi nhận việc đồng ý.',
          'Nội dung Quý khách tự gửi qua Zalo, WhatsApp hoặc email khi liên hệ trực tiếp.',
        ],
        p: ['Website không yêu cầu Quý khách cung cấp số căn cước, thông tin thẻ ngân hàng hoặc dữ liệu cá nhân nhạy cảm. HTH dùng Google Analytics 4 để thống kê lượt xem trang và các thao tác như nhấn nút gọi điện, liên hệ qua Zalo hoặc gửi yêu cầu đặt xe. Công cụ này sử dụng cookie thống kê, ẩn một phần địa chỉ IP và không liên kết dữ liệu với họ tên hay số điện thoại của Quý khách. Website không sử dụng cookie quảng cáo.'],
      },
      {
        h: '3. Mục đích sử dụng',
        list: [
          'Báo giá và xác nhận xe cùng tài xế phụ trách chuyến đi.',
          'Gọi lại cho Quý khách, gửi thông tin tài xế và thông báo khi lịch trình thay đổi.',
          'Lập hóa đơn và đối soát khi Quý khách sử dụng dịch vụ.',
        ],
        p: ['HTH chỉ gửi quảng cáo qua số điện thoại khi Quý khách đồng ý riêng cho mục đích này.'],
      },
      {
        h: '4. Ai nhận được thông tin',
        p: [
          'HTH chuyển yêu cầu đặt xe đến bộ phận điều phối qua email và ứng dụng nhắn tin nội bộ. Điều phối viên và tài xế được phân công tiếp nhận thông tin chuyến đi.',
          'Các đơn vị hỗ trợ HTH xử lý dữ liệu gồm Vercel (lưu trữ website), nhà cung cấp dịch vụ email, tin nhắn và bản đồ. Mapbox và OpenStreetMap nhận địa chỉ Quý khách nhập để xác định lộ trình. HTH không gửi họ tên hay số điện thoại cho hai dịch vụ bản đồ này. Một số máy chủ đặt ngoài Việt Nam.',
          'HTH không bán, cho thuê hoặc trao đổi dữ liệu cá nhân của Quý khách.',
        ],
      },
      {
        h: '5. Thời gian lưu trữ',
        p: [
          'HTH lưu thông tin để phục vụ và đối soát chuyến đi, tối đa 24 tháng kể từ chuyến gần nhất. Nếu yêu cầu đặt xe không dẫn đến chuyến đi, HTH xóa yêu cầu sau 6 tháng. Chứng từ kế toán được lưu theo thời hạn pháp luật quy định.',
        ],
      },
      {
        h: '6. Quyền của Quý khách',
        list: [
          'Biết HTH đang lưu dữ liệu nào về Quý khách và dùng vào việc gì.',
          'Yêu cầu chỉnh sửa thông tin chưa đúng.',
          'Quý khách có thể rút lại sự đồng ý bất cứ lúc nào. Việc này không ảnh hưởng đến hoạt động xử lý dữ liệu đã thực hiện trước đó.',
          'Quý khách có quyền yêu cầu xóa dữ liệu. HTH sẽ xóa trong vòng 72 giờ, trừ những thông tin pháp luật yêu cầu lưu giữ.',
          'Khiếu nại với HTH hoặc cơ quan nhà nước có thẩm quyền nếu cho rằng dữ liệu bị xử lý sai.',
        ],
        p: [`Để thực hiện các quyền này, Quý khách vui lòng gửi email đến ${site.email} hoặc gọi ${site.phone.display}. Xin cung cấp số điện thoại đã dùng khi đặt xe để HTH tra cứu đúng yêu cầu.`],
      },
      {
        h: '7. Bảo vệ dữ liệu',
        p: [
          'Website dùng kết nối mã hóa HTTPS. Chỉ những người cần thông tin để thực hiện chuyến đi mới được xem. Nếu xảy ra sự cố lộ lọt dữ liệu, HTH sẽ thông báo theo quy định của Nghị định 13/2023/NĐ-CP.',
        ],
      },
      {
        h: '8. Thay đổi chính sách',
        p: ['Mỗi khi sửa đổi chính sách, HTH sẽ đăng nội dung mới tại đây và cập nhật ngày có hiệu lực ở đầu trang.'],
      },
    ],
  },
  en: {
    title: 'Privacy policy',
    description:
      'What HTH Limousine collects when you book, what it is used for, how long it is kept, and how to withdraw consent or ask for deletion.',
    h1: 'Privacy policy',
    lead: 'HTH uses what you send through this website only to quote, confirm and run your trip. This page sets out what is collected, who receives it, how long it is kept, and how to withdraw your consent.',
    effective: server(locale).text('Effective from {date}', { date: locale === 'en' ? EFFECTIVE : new Date('2026-12-01T00:00Z').toLocaleDateString(calendarLocale(locale), { timeZone: 'UTC' }) }),
    sections: [
      {
        h: '1. Who processes your data',
        p: [
          server(locale).text('HTH Development Investment JSC ({legalName}), {line}, {ward}, {city}. Phone {displayIntl}, email {email}.', { legalName: site.legalName, ...site.address, displayIntl: site.phone.displayIntl, email: site.email }),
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
        p: [server(locale).text('To use any of these rights, email {email} or call {displayIntl}, giving the phone number you booked with so we can find your request.', { legalName: site.legalName, ...site.address, displayIntl: site.phone.displayIntl, email: site.email })],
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
});

export function privacyMetadata(locale: Locale): Metadata {
  const c = server(locale).data(C(locale)[locale === 'vi' ? 'vi' : 'en']);
  return {
    title: c.title,
    description: c.description,
    alternates: { canonical: paths.privacy(locale), languages: alternates('/chinh-sach-bao-mat') },
    openGraph: pageOpenGraph({ locale, title: c.title, description: c.description, path: paths.privacy(locale) }),
  };
}

export function PrivacyPage({ locale = 'vi' }: { locale?: Locale }) {
  const c = server(locale).data(C(locale)[locale === 'vi' ? 'vi' : 'en']);
  const trail = [{ name: c.title, href: paths.privacy(locale) }];

  return (
    <>
      <JsonLd locale={locale} data={breadcrumbLd(trail)} />
      <Breadcrumbs trail={trail} locale={locale} />
      <section className="section--tight">
        <div className="wrap">
          <article className="stack stack-28" style={{ maxWidth: '46rem' }}>
            <header className="stack stack-20">
              <h1>{seoOverride(locale, trail[0].href).h1 ?? c.h1}</h1>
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
