export const outletData = [
  {
    id: 'metro',
    label: 'Outlet 01',
    name: 'Metro',
    sub: 'Kota Metro, Lampung',
    address: 'Jl. Tawes, Iringmulyo, Kec. Metro Tim., Kota Metro, Lampung 34112',
    phone: '0881-1197-772',
    wa: '628811197772',
    ig: '@orleelaundry.metro',
    igUrl: 'https://instagram.com/orleelaundry.metro',
    hours: 'Senin–Sabtu, 08.00–18.00',
    mapsUrl: 'https://maps.google.com/?cid=2317839015205591648',
    accent: 'from-brand-500 to-brand-600',
    dark: false,
  },
  {
    id: 'gadingrejo',
    label: 'Outlet 02',
    name: 'Gading Rejo',
    sub: 'Kab. Pringsewu, Lampung',
    address: 'Jl. Lintas Barat Sumatera, Tambakrejo, Wonosari, Kec. Gading Rejo, Kab. Pringsewu, Lampung 35372',
    phone: '0823-2272-9600',
    wa: '6282322729600',
    ig: '@orleelaundry.gadingrejo',
    igUrl: 'https://instagram.com/orleelaundry.gadingrejo',
    hours: 'Senin–Sabtu, 08.00–18.00',
    mapsUrl: 'https://maps.google.com/maps?q=Orlee+Laundry+Gading+Rejo+Pringsewu',
    accent: 'from-gray-800 to-gray-900',
    dark: true,
  },
]

export type KiloanRow = { name: string; r: string; e: string; k: string }

export const kiloanMetro: KiloanRow[] = [
  { name: 'Cuci Lipat',   r: '3.000', e: '5.000', k: '7.000' },
  { name: 'Cuci Setrika', r: '6.000', e: '7.000', k: '10.000' },
  { name: 'Setrika',      r: '5.000', e: '6.000', k: '8.000' },
]

export const kiloanGading: KiloanRow[] = [
  { name: 'Cuci Lipat',   r: '3.000', e: '5.000', k: '7.000' },
  { name: 'Cuci Setrika', r: '5.000', e: '7.000', k: '10.000' },
  { name: 'Setrika',      r: '3.500', e: '4.500', k: '6.000' },
]

export type SatuanRow = { name: string; r: string; e: string; k: string }

export const satuanData: SatuanRow[] = [
  { name: 'Batik',               r: '10.000', e: '12.000', k: '15.000' },
  { name: 'Bed Cover Double',    r: '20.000', e: '25.000', k: '–' },
  { name: 'Bed Cover Jumbo',     r: '30.000', e: '35.000', k: '–' },
  { name: 'Bed Cover Single',    r: '10.000', e: '15.000', k: '–' },
  { name: 'Blazer',              r: '10.000', e: '12.000', k: '15.000' },
  { name: 'Blouse',              r: '10.000', e: '12.000', k: '15.000' },
  { name: 'Boneka Besar',        r: '20.000', e: '–',      k: '–' },
  { name: 'Boneka Sedang',       r: '15.000', e: '–',      k: '–' },
  { name: 'Boneka Kecil',        r: '5.000',  e: '–',      k: '–' },
  { name: 'Celana Panjang',      r: '8.000',  e: '10.000', k: '12.000' },
  { name: 'Celana Pendek',       r: '6.000',  e: '8.000',  k: '10.000' },
  { name: 'Dasi',                r: '5.000',  e: '6.000',  k: '7.000' },
  { name: 'Gorden Tebal',        r: '12.000', e: '15.000', k: '18.000' },
  { name: 'Gorden Tipis',        r: '10.000', e: '12.000', k: '15.000' },
  { name: 'Handuk/Towel',        r: '10.000', e: '12.000', k: '15.000' },
  { name: 'Jaket',               r: '10.000', e: '12.000', k: '15.000' },
  { name: 'Jeans',               r: '10.000', e: '12.000', k: '15.000' },
  { name: 'Jilbab/Hijab',        r: '8.000',  e: '10.000', k: '12.000' },
  { name: 'Kaos Lengan Panjang', r: '8.000',  e: '10.000', k: '12.000' },
  { name: 'Kaos Lengan Pendek',  r: '6.000',  e: '8.000',  k: '10.000' },
  { name: 'Karpet/meter',        r: '15.000', e: '–',      k: '–' },
  { name: 'Kebaya',              r: '10.000', e: '12.000', k: '15.000' },
  { name: 'Kemeja Lengan Panjang', r: '10.000', e: '12.000', k: '15.000' },
  { name: 'Kemeja Lengan Pendek',  r: '8.000',  e: '10.000', k: '12.000' },
  { name: "Long Dress/Sari'i",   r: '10.000', e: '12.000', k: '15.000' },
  { name: 'Mukena',              r: '6.000',  e: '8.000',  k: '10.000' },
  { name: 'Peci',                r: '6.000',  e: '8.000',  k: '10.000' },
  { name: 'Sajadah',             r: '8.000',  e: '10.000', k: '12.000' },
  { name: 'Sarung',              r: '6.000',  e: '8.000',  k: '10.000' },
  { name: 'Sarung Bantal/Guling', r: '5.000', e: '7.000',  k: '10.000' },
  { name: 'Selimut Double',      r: '10.000', e: '12.000', k: '15.000' },
  { name: 'Selimut Single',      r: '5.000',  e: '7.000',  k: '10.000' },
  { name: 'Sprei Double 180',    r: '12.000', e: '14.000', k: '16.000' },
  { name: 'Sprei Jumbo 200',     r: '13.000', e: '15.000', k: '18.000' },
  { name: 'Sprei Single 120',    r: '5.000',  e: '7.000',  k: '10.000' },
  { name: 'Sweater',             r: '8.000',  e: '10.000', k: '12.000' },
  { name: 'Tas Punggung',        r: '15.000', e: '18.000', k: '22.000' },
  { name: 'Tas Jinjing',         r: '10.000', e: '13.000', k: '15.000' },
  { name: 'Topi',                r: '6.000',  e: '8.000',  k: '10.000' },
  { name: 'Underwear/Bra',       r: '3.000',  e: '4.000',  k: '5.000' },
]

export const testimonials = [
  {
    initials: 'MS',
    name: 'M Satrio Pratama',
    source: 'via Google Maps',
    text: 'THE BEST laundry! Sangat bersih, baju kesukaan aku aman terjaga. Wanginya tahan lama banget.',
    highlight: true,
  },
  {
    initials: 'RK',
    name: 'Rina K.',
    source: 'Pelanggan Metro',
    text: 'Mager nyuci, order Orlee aja. Antar jemput, cepet, hasilnya rapi. Udah langganan dari dulu!',
    highlight: false,
  },
  {
    initials: 'DL',
    name: 'Dian L.',
    source: 'Pelanggan Gading Rejo',
    text: 'Bed cover jumbo bisa! Setrika juga rapih banget. Harga bersahabat, pelayanan ramah. Recommended!',
    highlight: false,
  },
]
