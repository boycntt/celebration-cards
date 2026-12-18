export const photos = [
  [
    1,
    'Bloom',
    'Ngân trong áo hồng dưới ánh đèn vàng',
    'Mong Ngân luôn rạng rỡ như thế này.',
    48,
    35,
  ],
  [
    2,
    'Slow days',
    'Ngân bên cửa quán cà phê',
    'Mong Ngân có thật nhiều ngày chẳng cần vội vàng.',
    50,
    41,
  ],
  [
    5,
    'Little joys',
    'Ngân bên xe hoa',
    'Mong cuộc sống luôn dành tặng Ngân những điều xinh đẹp.',
    35,
    61,
  ],
  [
    6,
    'Be yourself',
    'Ngân trong chiếc váy đen giữa vườn hoa',
    'Và mong Ngân luôn được là chính mình, thật vui và thật tự do.',
    50,
    50,
  ],
] as const;
export const src = (i: number) => '/assets/hpbd_pkn/' + photos[i][0] + '.webp';
export const letter = [
  'Hôm nay là ngày mà Ngân có thể cho phép mình được đặc biệt hơn một chút.',
  'Được ăn món mình thích, mặc bộ đồ mình thấy xinh nhất, nhận thật nhiều lời chúc và chẳng cần phải bận tâm quá nhiều về những chuyện còn dang dở.',
  'Chúc Ngân tuổi mới có thật nhiều niềm vui. Có những chuyến đi mà Ngân đã mong từ lâu, những cuộc gặp gỡ khiến Ngân mỉm cười và những ngày bình thường nhưng lại thật đáng nhớ.',
  'Mong những điều Ngân đang cố gắng sẽ dần có kết quả. Những điều khiến Ngân phải suy nghĩ nhiều rồi cũng sẽ nhẹ nhàng hơn.',
  'Và trong những ngày không được như ý, mong Ngân vẫn luôn dịu dàng với chính mình.',
  'Không cần lúc nào cũng phải thật giỏi, thật mạnh mẽ hay thật hoàn hảo đâu.',
  'Cứ vui vẻ, cứ xinh đẹp, cứ làm những điều mình thích và sống một cuộc đời mà Ngân cảm thấy hạnh phúc.',
  'Mong rằng khi nhìn lại tuổi mới này, Ngân sẽ có thật nhiều lý do để mỉm cười.',
];
export const reduced = () =>
  matchMedia('(prefers-reduced-motion: reduce)').matches;
export function preference(key: string, value?: boolean) {
  try {
    if (value !== undefined)
      localStorage.setItem('hpbd_pkn.' + key, String(value));
    return localStorage.getItem('hpbd_pkn.' + key) === 'true';
  } catch {
    return false;
  }
}
