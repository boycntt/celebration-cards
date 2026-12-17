export type OrnamentStyle =
  | 'envelope'      // Phong bì thiệp kem-hồng treo ruy-băng nhung đỏ
  | 'polaroid'      // Khung ảnh kỷ niệm mini
  | 'star-tag'      // Thẻ ngôi sao vàng champagne
  | 'bauble-card'   // Quả châu Giáng sinh kèm thẻ chúc
  | 'gift-tag';     // Thẻ quà tặng giấy thủ công

export type CardCategory =
  | 'birthday-wish' // Lời chúc sinh nhật 24/12 (ưu tiên #1)
  | 'christmas-eve' // Lời chúc đêm Giáng sinh ấm áp
  | 'memory-photo'  // Khoảnh khắc / ảnh kỷ niệm
  | 'mini-note'     // Lời nhắn dịu dàng
  | 'secret-wish';  // Điều ước tuổi mới

export type AssetStatus = 'ready' | 'pending-intake' | 'sample';

export interface MemoryMediaAsset {
  status: AssetStatus;
  /** Đường dẫn runtime trong public/assets/kim-ngan-2412/photos/ (bản Modal sắc nét) */
  src: string | null;
  /** Đường dẫn texture nhẹ (512px) dùng cho mặt thiệp 3D trên cây */
  textureSrc?: string | null;
  /** Tên file gốc trong c:\Users\CNTT-TUANNT3\Downloads\pkn_files\ */
  sourceFilename: string;
  alt: string;
  caption?: string;
  aspectRatio?: '1:1' | '4:5' | '4:3' | '3:4';
  /** Tọa độ giữ nét khi crop dọc (mặc định '50% 32%') */
  focalPoint?: string;
}

export interface HangingCardItem {
  id: string;
  order: number;
  category: CardCategory;
  ornamentStyle: OrnamentStyle;
  /** Tọa độ 3D trên tán cây thông [x, y, z] */
  position3D: [number, number, number];
  /** Góc xoay hướng mặt thiệp ra ngoài tán cây (radian) */
  rotationY: number;
  /** Màu dây ruy-băng & điểm nhấn */
  accentColor: string;
  /** Nhãn ngắn hiển thị khi hover/tooltip */
  badgeLabel: string;
  /** Tiêu đề bên trong thiệp */
  title: string;
  /** Dòng mở đầu ngắn */
  intro?: string;
  /** Nội dung lời chúc chính */
  message: string;
  /** Chữ ký hoặc tên người gửi cho tấm thiệp này */
  signature: string;
  /** Ảnh kỷ niệm của Kim Ngân đính kèm trên thiệp */
  media: MemoryMediaAsset;
  /** Hiệu ứng cảm xúc khi mở thiệp */
  microInteraction: 'sparkle' | 'heart-pop' | 'confetti' | 'snow-burst';
}

export interface StarClimaxConfig {
  starTitle: string;
  recommendedCardsBeforeClimax: number;
  allowDirectTrigger: boolean;
  headline: string;
  finalLetter: string[];
  closingWish: string;
  signature: string;
  climaxMedia: MemoryMediaAsset;
}

export interface KimNganTreeConfig {
  id: string;
  locale: 'vi-VN';
  persona: {
    name: 'Phan Kim Ngân';
    shortName: 'Kim Ngân';
    handle: '@pkngn.25';
    eventDate: '24/12';
    occasionTitle: string;
    treeTagline: string;
    heroAvatar: MemoryMediaAsset;
  };
  theme: {
    skyBackground: string;
    pineColor: string;
    snowFlockedColor: string;
    crimsonBowColor: string;
    warmGoldColor: string;
    blushPinkColor: string;
    snowEnabled: boolean;
    fairyLightsCount: number;
  };
  audio: {
    bgmSrc: string | null;
    bgmTitle: string;
    sfxEnabled: boolean;
    defaultMuted: boolean;
  };
  cards: HangingCardItem[];
  climax: StarClimaxConfig;
  sharing: {
    allowCopyLink: boolean;
    noindex: boolean;
  };
}

export const kimNgan2412Config: KimNganTreeConfig = {
  id: 'kim-ngan-24-12-tree',
  locale: 'vi-VN',
  persona: {
    name: 'Phan Kim Ngân',
    shortName: 'Kim Ngân',
    handle: '@pkngn.25',
    eventDate: '24/12',
    occasionTitle: 'Happy Birthday Kim Ngân · 24/12',
    treeTagline:
      'Cây thông phủ tuyết nhỏ mang theo những lời chúc sinh nhật dịu dàng nhất dành riêng cho Kim Ngân.',
    heroAvatar: {
      status: 'ready',
      // A full-resolution portrait keeps the welcome screen crisp on modern displays.
      src: '/assets/kim-ngan-2412/photos/kn-card-01-blush-golden-glow.webp',
      sourceFilename: '674566054_18179985448389933_429598707316489471_n.jpg',
      alt: 'Chân dung dịu dàng của Phan Kim Ngân (@pkngn.25)',
      caption: 'Phan Kim Ngân · 24/12',
      aspectRatio: '3:4',
      focalPoint: '50% 24%',
    },
  },
  theme: {
    skyBackground: '#0f172a',
    pineColor: '#1e4d3b',
    snowFlockedColor: '#f8fafc',
    crimsonBowColor: '#be123c',
    warmGoldColor: '#f3d078',
    blushPinkColor: '#fbcfe8',
    snowEnabled: true,
    fairyLightsCount: 96,
  },
  audio: {
    bgmSrc: '/assets/audio/winter-musicbox-warm.mp3',
    bgmTitle: 'Giai điệu Sinh nhật 24/12',
    sfxEnabled: true,
    defaultMuted: false,
  },
  cards: [
    {
      id: 'card-01-blush-golden-glow',
      order: 1,
      category: 'birthday-wish',
      ornamentStyle: 'envelope',
      position3D: [0.95, 1.35, 1.15],
      rotationY: 0.65,
      accentColor: '#be123c',
      badgeLabel: '01 · Sinh Nhật 24/12',
      title: 'Chúc mừng sinh nhật Kim Ngân!',
      intro: 'Ngày 24/12 luôn rạng rỡ hơn vì có Kim Ngân.',
      message:
        'Chúc Kim Ngân bước sang tuổi mới thật nhiều sức khỏe, bình an và luôn tỏa sáng dịu dàng theo cách riêng của mình. Mong mọi điều ngọt ngào nhất sẽ luôn tìm đến bên Ngân.',
      signature: 'Gửi Kim Ngân với thật nhiều thương mến',
      media: {
        status: 'ready',
        src: '/assets/kim-ngan-2412/photos/kn-card-01-blush-golden-glow.webp',
        textureSrc: '/assets/kim-ngan-2412/photos/kn-card-01-blush-golden-glow-tex.webp',
        sourceFilename: '674566054_18179985448389933_429598707316489471_n.jpg',
        alt: 'Kim Ngân trong ánh đèn vàng ấm áp và trang phục hồng phấn',
        caption: 'Blush & Golden Glow — Rạng rỡ ngày sinh nhật',
        aspectRatio: '4:5',
        focalPoint: '50% 32%',
      },
      microInteraction: 'confetti',
    },
    {
      id: 'card-02-warm-cafe',
      order: 2,
      category: 'mini-note',
      ornamentStyle: 'polaroid',
      position3D: [-1.05, 1.65, 0.95],
      rotationY: -0.78,
      accentColor: '#f3d078',
      badgeLabel: '02 · Góc Nhỏ Ấm Áp',
      title: 'Những buổi chiều thật yên',
      intro: 'Giữa nhịp sống vội, mong Ngân luôn giữ được khoảng trời bình yên cho riêng mình.',
      message:
        'Chúc Kim Ngân luôn có những buổi chiều thảnh thơi bên tách trà ấm, ánh nắng dịu và những câu chuyện nhỏ khiến lòng mình nhẹ bẫng.',
      signature: 'Dành cho những ngày thật chill của Ngân',
      media: {
        status: 'ready',
        src: '/assets/kim-ngan-2412/photos/kn-card-02-warm-cafe-afternoon.webp',
        textureSrc: '/assets/kim-ngan-2412/photos/kn-card-02-warm-cafe-afternoon-tex.webp',
        sourceFilename: '858088663_18199329370389933_5798875791374018547_n.jpg',
        alt: 'Kim Ngân ngồi bên khung cửa sổ quán café ấm áp',
        caption: 'Warm Café Afternoon — Dịu dàng và an nhiên',
        aspectRatio: '4:5',
        focalPoint: '50% 32%',
      },
      microInteraction: 'sparkle',
    },
    {
      id: 'card-03-sunlit-wreath',
      order: 3,
      category: 'christmas-eve',
      ornamentStyle: 'bauble-card',
      position3D: [1.25, 2.05, -0.45],
      rotationY: 1.85,
      accentColor: '#be123c',
      badgeLabel: '03 · Nắng Ấm 24/12',
      title: 'Sinh nhật trùng đêm Giáng sinh',
      intro: 'Một sự trùng hợp thật dễ thương của tháng 12.',
      message:
        'Ngoài trời có thể se lạnh, nhưng nụ cười của Kim Ngân luôn mang lại cảm giác ấm áp như nắng sớm mùa đông. Chúc Ngân một đêm 24/12 thật trọn vẹn niềm vui.',
      signature: 'Từ một góc nắng 24/12',
      media: {
        status: 'ready',
        src: '/assets/kim-ngan-2412/photos/kn-card-03-sunlit-2412-wreath.webp',
        textureSrc: '/assets/kim-ngan-2412/photos/kn-card-03-sunlit-2412-wreath-tex.webp',
        sourceFilename: '651724168_18003858983887784_8827701861742599097_n.jpg',
        alt: 'Kim Ngân mỉm cười dưới nắng đông bên vòng nguyệt quế Giáng sinh',
        caption: 'Sunlit 24/12 Wreath — Nụ cười mùa đông',
        aspectRatio: '4:5',
        focalPoint: '50% 32%',
      },
      microInteraction: 'snow-burst',
    },
    {
      id: 'card-04-grand-winter-eve',
      order: 4,
      category: 'memory-photo',
      ornamentStyle: 'polaroid',
      position3D: [-1.15, 2.25, -0.65],
      rotationY: -2.15,
      accentColor: '#fbcfe8',
      badgeLabel: '04 · Đêm Đông Lộng Lẫy',
      title: 'Nhân vật chính của đêm 24/12',
      intro: 'Hôm nay là ngày dành riêng cho Kim Ngân.',
      message:
        'Dù ở bất kỳ đâu, mong Ngân luôn tự tin, kiêu hãnh và được yêu thương hết mực như nhân vật chính trong câu chuyện đẹp nhất của riêng mình.',
      signature: 'Chúc mừng ngày đặc biệt của Ngân',
      media: {
        status: 'ready',
        src: '/assets/kim-ngan-2412/photos/kn-card-04-grand-winter-eve.webp',
        textureSrc: '/assets/kim-ngan-2412/photos/kn-card-04-grand-winter-eve-tex.webp',
        sourceFilename: '656227909_18095880305074441_9094351197113051020_n.jpg',
        alt: 'Kim Ngân trong chiếc đầm đen cổ điển bên cây thông phủ tuyết',
        caption: 'Grand Winter Eve — Thanh lịch và tỏa sáng',
        aspectRatio: '4:5',
        focalPoint: '50% 32%',
      },
      microInteraction: 'sparkle',
    },
    {
      id: 'card-05-pastel-blooms',
      order: 5,
      category: 'secret-wish',
      ornamentStyle: 'gift-tag',
      position3D: [0.15, 2.65, -1.05],
      rotationY: 3.05,
      accentColor: '#f472b6',
      badgeLabel: '05 · Hoa & Tuổi Mới',
      title: 'Những mùa hoa rực rỡ phía trước',
      intro: 'Gửi tặng Ngân thật nhiều sắc hoa tươi tắn cho tuổi mới.',
      message:
        'Chúc Kim Ngân một năm mới công việc hanh thông, tâm hồn luôn tươi trẻ như những đóa hoa pastel, đi đến đâu cũng gặp người tử tế và chuyện lành.',
      signature: 'Mong mọi điều tốt đẹp nhất đến với Ngân',
      media: {
        status: 'ready',
        src: '/assets/kim-ngan-2412/photos/kn-card-05-pastel-blooms-heritage.webp',
        textureSrc: '/assets/kim-ngan-2412/photos/kn-card-05-pastel-blooms-heritage-tex.webp',
        sourceFilename: '663276148_18188415862371079_5496716240964746835_n.jpg',
        alt: 'Kim Ngân mặc áo dài hồng phấn bên xe hoa rực rỡ',
        caption: 'Pastel Blooms & Heritage — Dịu dàng sắc xuân',
        aspectRatio: '4:5',
        focalPoint: '50% 32%',
      },
      microInteraction: 'heart-pop',
    },
    {
      id: 'card-06-floral-dreamscape',
      order: 6,
      category: 'mini-note',
      ornamentStyle: 'star-tag',
      position3D: [-0.25, 2.85, 0.85],
      rotationY: -0.25,
      accentColor: '#f3d078',
      badgeLabel: '06 · Mảnh Ghép Cuối',
      title: 'Trước khi thắp sáng ngôi sao...',
      intro: 'Cảm ơn Kim Ngân đã mở từng tấm thiệp nhỏ trên cây thông này.',
      message:
        'Mỗi khoảnh khắc của Ngân đều rất đáng quý. Hãy chạm vào Ngôi sao vàng trên đỉnh cây để mở lời chúc sinh nhật đặc biệt nhất đêm 24/12 nhé!',
      signature: 'Hẹn Ngân ở đỉnh cây thông',
      media: {
        status: 'ready',
        src: '/assets/kim-ngan-2412/photos/kn-card-06-floral-dreamscape.webp',
        textureSrc: '/assets/kim-ngan-2412/photos/kn-card-06-floral-dreamscape-tex.webp',
        sourceFilename: '651892772_18096182504512713_4868898724784786529_n.jpg',
        alt: 'Kim Ngân giữa không gian hoa khô và hoa hồng pastel thơ mộng',
        caption: 'Floral Dreamscape — Chất thơ của Kim Ngân',
        aspectRatio: '4:5',
        focalPoint: '50% 32%',
      },
      microInteraction: 'heart-pop',
    },
  ],
  climax: {
    starTitle: 'Ngôi sao Sinh nhật 24/12 của Kim Ngân',
    recommendedCardsBeforeClimax: 3,
    allowDirectTrigger: true,
    headline: 'Chúc mừng sinh nhật Phan Kim Ngân — Đêm 24/12 rực rỡ nhất!',
    finalLetter: [
      'Kim Ngân thân mến,',
      'Ngày 24/12 là ngày thật đặc biệt — không chỉ vì ánh đèn Giáng sinh ấm áp khắp phố, mà trước hết vì đây là ngày sinh nhật của Kim Ngân.',
      'Chúc Ngân bước sang tuổi mới luôn giữ được nét dịu dàng, an nhiên và trái tim ấm áp. Mong rằng mọi ước mơ của Ngân dưới ánh sao 24/12 đêm nay đều sẽ nhẹ nhàng nở hoa.',
    ],
    closingWish: 'Happy Birthday Phan Kim Ngân · 24/12!',
    signature: 'Với tất cả sự trân trọng và yêu mến',
    climaxMedia: {
      status: 'ready',
      src: '/assets/kim-ngan-2412/photos/kn-climax-star-wish-tree.webp',
      sourceFilename: '655065231_18112300498707432_2309257905924735571_n.jpg',
      alt: 'Kim Ngân đứng trước cây thông Noel phủ tuyết gắn nơ nhung đỏ rực rỡ',
      caption: 'Under the 24/12 Wish Tree — Khoảnh khắc ước nguyện sinh nhật',
      aspectRatio: '4:5',
      focalPoint: '50% 30%',
    },
  },
  sharing: {
    allowCopyLink: true,
    noindex: true,
  },
};

export default kimNgan2412Config;
