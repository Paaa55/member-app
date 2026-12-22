export interface HomeBannerSlide {
  id: string;
  image: string;
  imageAlt: string;
  href: string;
  title: string;
  isDemo: boolean;
}

export interface SpecialForYouData {
  leftPoster: {
    id: string;
    title: string;
    subtitle: string;
    image: string;
    imageAlt: string;
    href: string;
    isDemo: boolean;
  };
  rightTopBanner: {
    id: string;
    title: string;
    subtitle: string;
    image: string;
    imageAlt: string;
    href: string;
    isDemo: boolean;
  };
  rightMiniDeals: {
    id: string;
    title: string;
    subtitle: string;
    priceNote: string;
    image: string;
    imageAlt: string;
    href: string;
    isDemo: boolean;
  }[];
}

export interface MemberBentoData {
  leftMain: {
    title: string;
    subtitle: string;
    image: string;
    imageAlt: string;
    href: string;
  };
  rightTop: {
    title: string;
    subtitle: string;
    image: string;
    imageAlt: string;
    href: string;
  };
  rightBottom: {
    title: string;
    subtitle: string;
    image: string;
    imageAlt: string;
    href: string;
  };
}

export interface ActivityBannerSlide {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
  href: string;
  isDemo: boolean;
}
