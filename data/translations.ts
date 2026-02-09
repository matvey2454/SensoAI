export const locales = ["pl", "ru"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "pl";

export type TranslationDictionary = {
  metadata: {
    title: string;
    description: string;
  };
  header: {
    homeAriaLabel: string;
    navGallery: string;
    navVideo: string;
    navDownload: string;
    languageSwitcherAriaLabel: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    previewLabel: string;
    promptInputAria: string;
    promptPlaceholder: string;
    stylePills: string[];
    generateButton: string;
  };
  create: {
    eyebrow: string;
    title: string;
    description: string;
    cards: Array<{
      title: string;
      description: string;
    }>;
  };
  editing: {
    eyebrow: string;
    title: string;
    description: string;
    features: Array<{
      title: string;
      description: string;
    }>;
  };
  promptGallery: {
    eyebrow: string;
    title: string;
    description: string;
    copyPrompt: string;
    copied: string;
  };
  video: {
    eyebrow: string;
    title: string;
    description: string;
    iframeTitle: string;
  };
  download: {
    eyebrow: string;
    title: string;
    description: string;
    appStoreAriaLabel: string;
    appStoreBadgeAlt: string;
  };
  social: {
    sectionAriaLabel: string;
  };
  footer: {
    tagline: string;
  };
};

export const translations: Record<Locale, TranslationDictionary> = {
  pl: {
    metadata: {
      title: "sensoAI | Profesjonalne zdjęcia z AI",
      description:
        "sensoAI to aplikacja iOS do tworzenia i edycji zdjęć AI dla restauracji, marek, twórców i projektantów."
    },
    header: {
      homeAriaLabel: "sensoAI strona główna",
      navGallery: "Galeria",
      navVideo: "Wideo",
      navDownload: "Pobierz",
      languageSwitcherAriaLabel: "Przełącznik języka"
    },
    hero: {
      eyebrow: "Aplikacja iOS",
      title: "Profesjonalne zdjęcia zasilane AI",
      description:
        "Twórz wizuale klasy editorial z precyzyjną kontrolą kreatywną. Buduj dopracowane sesje dla restauracji, marek i twórców bezpośrednio na iPhonie.",
      primaryCta: "Pobierz z App Store",
      secondaryCta: "Zobacz demo",
      previewLabel: "Podgląd • Oświetlenie editorial",
      promptInputAria: "Prompt",
      promptPlaceholder: "Opisz swoje zdjęcie...",
      stylePills: ["Editorial", "Food", "Brand"],
      generateButton: "Generuj"
    },
    create: {
      eyebrow: "Twórz",
      title: "Co możesz stworzyć",
      description:
        "Od fotografii kulinarnej po kampanie editorialowe, sensoAI pomaga zespołom tworzyć premium wizuale z pełną spójnością.",
      cards: [
        {
          title: "Zdjęcia restauracyjne i kulinarne",
          description:
            "Twórz dopracowane kadry dań, scen stołowych i zdjęć menu z filmowym charakterem."
        },
        {
          title: "Wizuale marek i lookbooki",
          description:
            "Buduj spójną estetykę kampanii dla mody, retailu i sezonowych kolekcji."
        },
        {
          title: "Portrety editorialowe",
          description:
            "Kieruj klimatem portretu dzięki premium oświetleniu, tonowi i nastrojowi."
        },
        {
          title: "Ujęcia produktów ulepszane AI",
          description:
            "Generuj czyste packshoty z kontrolą detalu i konsekwentnym stylem."
        }
      ]
    },
    editing: {
      eyebrow: "Edycja",
      title: "Edycja AI z profesjonalną kontrolą",
      description:
        "Szybkie workflow zaprojektowane dla zespołów wizualnych premium. Osiągaj powtarzalne, precyzyjne i gotowe do publikacji efekty.",
      features: [
        {
          title: "Ulepszanie",
          description:
            "Podbij ostrość, światło i głębię, zachowując naturalną strukturę obrazu."
        },
        {
          title: "Retusz",
          description:
            "Dopracowuj detale czystą, kontrolowaną edycją gotową do kampanii."
        },
        {
          title: "Spójność",
          description:
            "Utrzymuj jednolity język wizualny między sesjami, menu i lookbookami."
        },
        {
          title: "Style",
          description:
            "Przełączaj estetyki premium bez utraty charakteru marki."
        }
      ]
    },
    promptGallery: {
      eyebrow: "Galeria Promptów",
      title: "Gotowe kierunki promptów",
      description:
        "Zachowaj spójność rezultatów dzięki gotowym receptom promptów. Rozszerzaj bibliotekę i skaluj workflow.",
      copyPrompt: "Kopiuj prompt",
      copied: "Skopiowano"
    },
    video: {
      eyebrow: "Wideo",
      title: "Zobacz sensoAI w akcji",
      description:
        "Podmień placeholder na demo produktu, aby pokazać przepływ od promptu do finalnego obrazu.",
      iframeTitle: "Placeholder demo produktu sensoAI"
    },
    download: {
      eyebrow: "Aplikacja na iPhone",
      title: "Pobierz sensoAI i twórz premium wizuale na iOS",
      description:
        "Stworzone mobile-first dla twórców, restauracji i zespołów marek, które wymagają najwyższej jakości obrazu.",
      appStoreAriaLabel: "Pobierz sensoAI z App Store",
      appStoreBadgeAlt: "Znaczek App Store (placeholder)"
    },
    social: {
      sectionAriaLabel: "Linki społecznościowe"
    },
    footer: {
      tagline: "Profesjonalne zdjęcia AI i edycja na iOS."
    }
  },
  ru: {
    metadata: {
      title: "sensoAI | Профессиональные фото на базе AI",
      description:
        "sensoAI — iOS-приложение для создания и редактирования AI-фото для ресторанов, брендов, креаторов и дизайнеров."
    },
    header: {
      homeAriaLabel: "sensoAI главная",
      navGallery: "Галерея",
      navVideo: "Видео",
      navDownload: "Скачать",
      languageSwitcherAriaLabel: "Переключатель языка"
    },
    hero: {
      eyebrow: "iOS-приложение",
      title: "Профессиональные фото на базе AI",
      description:
        "Создавайте визуалы уровня editorial с точным креативным контролем. Делайте выверенные съёмки для ресторанов, брендов и креаторов прямо на iPhone.",
      primaryCta: "Скачать в App Store",
      secondaryCta: "Смотреть демо",
      previewLabel: "Превью • Editorial-свет",
      promptInputAria: "Промпт",
      promptPlaceholder: "Опишите ваше фото...",
      stylePills: ["Editorial", "Food", "Brand"],
      generateButton: "Сгенерировать"
    },
    create: {
      eyebrow: "Создание",
      title: "Что можно создать",
      description:
        "От фуд-фотографии до editorial-кампаний — sensoAI помогает командам делать премиальные визуалы с полной консистентностью.",
      cards: [
        {
          title: "Фото ресторанов и еды",
          description:
            "Создавайте выразительные кадры блюд, столов и меню с кинематографичной подачей."
        },
        {
          title: "Визуалы бренда и лукбуки",
          description:
            "Стройте целостный стиль кампаний для моды, ритейла и сезонных дропов."
        },
        {
          title: "Editorial-портреты",
          description:
            "Точно управляйте светом, тоном и настроением портретной съёмки."
        },
        {
          title: "Продуктовые кадры с AI-улучшением",
          description:
            "Генерируйте чистые продуктовые визуалы с контролем деталей и единого стиля."
        }
      ]
    },
    editing: {
      eyebrow: "Редактирование",
      title: "AI-редактирование с профессиональным контролем",
      description:
        "Быстрый workflow для команд, работающих с премиальным визуалом. Получайте точные, повторяемые и готовые к публикации результаты.",
      features: [
        {
          title: "Улучшение",
          description:
            "Повышайте резкость, свет и глубину, сохраняя натуральную текстуру."
        },
        {
          title: "Ретушь",
          description:
            "Дорабатывайте детали аккуратной и контролируемой обработкой под кампании."
        },
        {
          title: "Консистентность",
          description:
            "Сохраняйте единый визуальный язык во всех съёмках, меню и лукбуках."
        },
        {
          title: "Стили",
          description:
            "Переключайте премиальные стили без потери характера бренда."
        }
      ]
    },
    promptGallery: {
      eyebrow: "Галерея промптов",
      title: "Готовые направления промптов",
      description:
        "Сохраняйте стабильные результаты с помощью переиспользуемых рецептов промптов. Расширяйте библиотеку и масштабируйте процесс.",
      copyPrompt: "Копировать промпт",
      copied: "Скопировано"
    },
    video: {
      eyebrow: "Видео",
      title: "Посмотрите sensoAI в действии",
      description:
        "Замените placeholder на демо, чтобы показать путь от промпта до финального изображения.",
      iframeTitle: "Демо sensoAI (placeholder)"
    },
    download: {
      eyebrow: "Приложение для iPhone",
      title: "Скачайте sensoAI и создавайте премиальные визуалы на iOS",
      description:
        "Сделано mobile-first для креаторов, ресторанов и бренд-команд, которым важно безупречное визуальное качество.",
      appStoreAriaLabel: "Скачать sensoAI в App Store",
      appStoreBadgeAlt: "Бейдж App Store (placeholder)"
    },
    social: {
      sectionAriaLabel: "Социальные ссылки"
    },
    footer: {
      tagline: "Профессиональные AI-фото и редактирование на iOS."
    }
  }
};

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

