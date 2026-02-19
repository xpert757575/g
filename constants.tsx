
import { Book, Specialty } from './types';

export const BOOKS: Book[] = [
  {
    id: '1',
    title: '작은 씨앗의 여행',
    author: '사라 젠킨스 글/그림',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDaWE4OOOGqt73SR3fAbr93Oookf11gSEUPm_2aHQQpDhWD56dIvJKZCjflkhLBygSnauzHV_ynQI6gS6czj7fJka3c0nrNX2N467rEup40CvqCe25gX38CwDyIufyJvlbGb7Jym1DFwU9GgputJDAHT8THBhu40eJHuKYwjo99Uo_nTlKnMBmBYRAHGlJHH0abOX3LI9Iqe6dfMmkASsRrEC2b1oD3jIe1ohQTk-woiExTQIvZMiS09qMNX_RL3tB8GGcb_5GJ0JDn'
  },
  {
    id: '2',
    title: '달빛 자장가',
    author: '데이비드 무어 글/그림',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDy2Bu1JKtnFC5IZOY8N5s6sbTG0TKhz_7JppYOOcvA0xCoDw1KGejU4Kw-9YHr5OxrecGiux3iIo_Zx8FycNcooOBpCiWG2sguOaFoY4bhJIUJ2mVt8kl8Mb0SpMYVs5CNXfZD6PyjXVoFAIWlXvDvMXZUS-L5zDWr4QX-SZUNx1jwLoYw2T_VF13zER5xBYvjSmkNmedq6ma9mTT0WrVnyI5hx5UQAihmrhpgDK7A9ZyW_Kp0tVa_2ruZcmwLNSbJOPeC4MranbHR'
  },
  {
    id: '3',
    title: '용감한 꼬마 곰',
    author: '엘레나 리베라 글/그림',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBtx6FYwVaeYH-lyuoYTXR1N2jhtpdyYpT79g4UUsHla6dIQG9m4J_OyHAYc2MbO2YH5f4FTst5vyJJXIt--SKI03RoVUZE9P3RGs-wYSW09jaCiKxxWLZbGrkE6ABBWc4dKvxH-yOiQ6oYAwwSt9FMjwc7CUJIyGg7HE26Lm-x8PB4pB77gMe1fjQ4x-drX7TICTYOz2_eezGdMokr_MkTGm6dtOL6Qe5b2FsJlDR8yniPt_ogK-60cjbvYw5okDA5S7DJ3wYoE28O'
  },
  {
    id: '4',
    title: '졸린 숲속 이야기',
    author: '토마스 K. 스미스 글/그림',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDhWZD-QX1c9DufaoR3KOyJ-8RRUe178SxDuT6FI_mw_eDaKXfeUUSORAQRP-e7yS4tueH7IZG-oR3yLILDi84GB9h2LLrSte5oBgkrJHj81Xki_omKL8sLL2SbOFazfMFs7cskVxnjJ7s42oh0MkxMcFt0LD74Gth6_hNomo588M_knA-MnDZALRH4oiVN4hfXt4iEhlYEVjPpAs3_gRhmDx37OM7YM4ZbWx1NopoMFMvbmBbGMyHso_gUc6K7V_wyp9oi94Pdort8'
  }
];

export const SPECIALTIES: Specialty[] = [
  {
    id: 's1',
    tag: '3-8세 도서',
    title: '환상적인 그림책',
    description: '창의성, 회복탄력성, 정서적 성장을 돕는 매력적인 이야기들입니다. 모든 아이들이 마법 같은 모험의 주인공이 될 수 있다고 믿습니다.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAc1BavWEaLCErCJ0Sdwz4fBLH23cm_-vbCT7sGTkZhBwWgCrvvQB2PDIx_VdRpSj1Mo1K9p9g6eOAbTpd6LZlfopQTBzXw3XMJthNvzSIsSTuJh--SRF9FN50ETAO1USGANkvTkXJPwevP5TkWEQF66YRs-Mt0IrURIoFO8kNwf7FVAmXZ53zvAjSPRmig0e7gDfLFeHDxX8jnVYZjc6oUWG-mGFq1oLD8oratmecyQpt2NWTlvx2rbZZHO7lYEzwgPwsAS2T8w4fM',
    tagColor: 'text-primary',
    icon: 'palette'
  },
  {
    id: 's2',
    tag: '전문가 가이드',
    title: '따뜻한 육아 지침서',
    description: '현대 사회에서 아이를 키우며 마주하는 기쁨과 도전을 함께 헤쳐나갈 수 있도록 과학적 근거와 공감을 담은 가이드를 제공합니다.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAaY2rzJvAzSwioqURIjOX7BLqe5lFDkqaNgOpIzLx6WqpW6tXtCUXUpGsRBu64d3lcb1AOh_UpVwBQfiEcw6CQPXnlv2GRDn5wUs6T54NkohHlVIWP_D8rjoo_iLclGFRXqnANoXeCFJK9l-EMs-d5jNgaFx76Y0z-K1C5lIihnyP4iI-2v-fgpC1qZPaPcOzMghFjWuPWwr9TjSeBbTdPFHvxPM5lPIxyyMu3HCzyAYqEclg9jNkhf2smcr8mFTHvOnkRMIUGB7Hy',
    tagColor: 'text-sage',
    icon: 'favorite'
  }
];
