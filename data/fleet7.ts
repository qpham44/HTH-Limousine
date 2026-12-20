/**
 * The 7-seat class: SUVs and MPVs HTH supplies by model on request.
 * Stills are composites (studio side view on a Vietnamese landscape), built
 * with the same framing as the fleet films. Price is quoted per trip.
 */
export interface SevenSeater {
  key: string;
  name: string;
}

export const SEVEN_DIR = '/img/fleet7/v2';

export const sevenSeaters: SevenSeater[] = [
  { key: 'innova', name: 'Toyota Innova Cross' },
  { key: 'fortuner', name: 'Toyota Fortuner' },
  { key: 'xpander', name: 'Mitsubishi Xpander' },
  { key: 'limogreen', name: 'VinFast Limo Green' },
];

export const sevenCopy = {
  vi: {
    label: 'Xe 7 chỗ',
    category: 'SUV & MPV · 7 chỗ',
    seats: '6 khách',
    luggage: 'Tùy mẫu xe. Quý khách báo số vali khi đặt để điều phối chọn xe phù hợp',
    modelLabel: 'Chọn mẫu xe 7 chỗ',
    alt: (name: string) => `${name} nhìn ngang, nền phong cảnh Việt Nam`,
  },
  en: {
    label: '7-seaters',
    category: 'SUV & MPV · 7 seats',
    seats: '6 passengers',
    luggage: 'Depends on the model. Tell us your case count when booking and we match the car',
    modelLabel: 'Choose a 7-seat model',
    alt: (name: string) => `${name} side view against a Vietnamese landscape`,
  },
} as const;
