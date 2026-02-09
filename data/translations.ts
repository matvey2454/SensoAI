export const locales = ["en", "pl", "ru"] as const;
export const prefixedLocales = ["pl", "ru"] as const;

export type Locale = (typeof locales)[number];
export type PrefixedLocale = (typeof prefixedLocales)[number];

export const defaultLocale: Locale = "en";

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
  en: {
    metadata: {
      title: "sensoAI — AI-powered professional photos",
      description:
        "AI-powered professional photos for restaurants, brands, and creators. Create and edit editorial-grade visuals on iPhone."
    },
    header: {
      homeAriaLabel: "sensoAI home",
      navGallery: "Gallery",
      navVideo: "Video",
      navDownload: "Download",
      languageSwitcherAriaLabel: "Language switcher"
    },
    hero: {
      eyebrow: "iOS APP",
      title: "AI-powered professional photos",
      description:
        "Create editorial-grade visuals with precise prompt control. Designed for restaurants, brands, and creators.",
      primaryCta: "Download",
      secondaryCta: "Watch demo",
      previewLabel: "Preview • Editorial",
      promptInputAria: "Prompt",
      promptPlaceholder: "Describe your photo...",
      stylePills: ["Editorial", "Food", "Brand"],
      generateButton: "Generate"
    },
    create: {
      eyebrow: "Create",
      title: "What you can create",
      description:
        "From food photography to campaign lookbooks, produce consistent, premium visuals with one creative system.",
      cards: [
        {
          title: "Restaurant & food photos",
          description:
            "Craft menu heroes, tabletop scenes, and social content with cinematic lighting."
        },
        {
          title: "Brand visuals & lookbooks",
          description:
            "Build cohesive campaign sets for fashion, retail, and product storytelling."
        },
        {
          title: "Editorial portraits",
          description:
            "Direct mood, tone, and composition for magazine-style portrait work."
        },
        {
          title: "AI-enhanced product shots",
          description:
            "Generate clean product images with precise texture and color consistency."
        }
      ]
    },
    editing: {
      eyebrow: "AI Editing",
      title: "Precision editing, built for teams",
      description:
        "Enhance, retouch, and standardize every output without losing brand identity.",
      features: [
        {
          title: "Enhancement",
          description: "Improve sharpness, lighting, and depth while preserving natural texture."
        },
        {
          title: "Retouching",
          description: "Refine details with clean, controlled edits ready for publishing."
        },
        {
          title: "Consistency",
          description: "Keep your visual language aligned across shoots, menus, and campaigns."
        },
        {
          title: "Styles",
          description: "Switch aesthetics without losing the brand's character."
        }
      ]
    },
    promptGallery: {
      eyebrow: "Prompt Gallery",
      title: "Reusable prompts for consistent results",
      description:
        "Keep your best directions ready. Copy, adapt, and expand your prompt library as your visual system grows.",
      copyPrompt: "Copy prompt",
      copied: "Copied"
    },
    video: {
      eyebrow: "Demo",
      title: "See the workflow in motion",
      description:
        "Show how your team moves from prompt to final image in minutes.",
      iframeTitle: "sensoAI product demo"
    },
    download: {
      eyebrow: "iOS APP",
      title: "Download sensoAI for iPhone",
      description:
        "Start creating professional visuals with AI-powered generation and editing.",
      appStoreAriaLabel: "Download sensoAI on the App Store",
      appStoreBadgeAlt: "App Store badge"
    },
    social: {
      sectionAriaLabel: "Social links"
    },
    footer: {
      tagline: "AI-powered professional photos for restaurants, brands, and creators."
    }
  },
  pl: {
    metadata: {
      title: "sensoAI — Profesjonalne zdjęcia wspierane AI",
      description:
        "Profesjonalne zdjęcia wspierane AI dla restauracji, marek i twórców. Twórz i edytuj wizuale klasy editorial na iPhonie."
    },
    header: {
      homeAriaLabel: "sensoAI strona główna",
      navGallery: "Galeria",
      navVideo: "Wideo",
      navDownload: "Pobierz",
      languageSwitcherAriaLabel: "Przełącznik języka"
    },
    hero: {
      eyebrow: "APLIKACJA iOS",
      title: "Profesjonalne zdjęcia zasilane AI",
      description:
        "Twórz wizuale klasy editorial z precyzyjną kontrolą promptów. Zaprojektowane dla restauracji, marek i twórców.",
      primaryCta: "Pobierz",
      secondaryCta: "Obejrzyj demo",
      previewLabel: "Podgląd • Editorial",
      promptInputAria: "Prompt",
      promptPlaceholder: "Opisz zdjęcie...",
      stylePills: ["Editorial", "Jedzenie", "Marka"],
      generateButton: "Generuj"
    },
    create: {
      eyebrow: "Tworzenie",
      title: "Co możesz stworzyć",
      description:
        "Od zdjęć dań po kampanie editorialowe, twórz spójne wizuale w jednym procesie.",
      cards: [
        {
          title: "Zdjęcia restauracyjne i kulinarne",
          description:
            "Twórz kadry menu, ujęcia stołu i treści socialowe z kinowym światłem."
        },
        {
          title: "Wizuale marki i lookbooki",
          description:
            "Buduj spójne zestawy kampanijne dla mody, retailu i storytellingu produktu."
        },
        {
          title: "Portrety editorialowe",
          description:
            "Kontroluj nastrój, ton i kompozycję w portretach o magazynowym charakterze."
        },
        {
          title: "Ujęcia produktów wzmacniane AI",
          description:
            "Generuj czyste zdjęcia produktu z precyzyjną kontrolą tekstury i koloru."
        }
      ]
    },
    editing: {
      eyebrow: "Edycja AI",
      title: "Precyzyjna edycja dla zespołów",
      description:
        "Ulepszaj, retuszuj i standaryzuj każdy kadr bez utraty charakteru marki.",
      features: [
        {
          title: "Ulepszanie",
          description:
            "Zwiększaj ostrość, światło i głębię, zachowując naturalną teksturę."
        },
        {
          title: "Retusz",
          description:
            "Dopracowuj detale czystą, kontrolowaną obróbką gotową do publikacji."
        },
        {
          title: "Spójność",
          description:
            "Utrzymuj jednolity styl między sesjami, menu, kampaniami i lookbookami."
        },
        {
          title: "Style",
          description: "Przełączaj estetyki bez utraty tożsamości wizualnej marki."
        }
      ]
    },
    promptGallery: {
      eyebrow: "Galeria promptów",
      title: "Powtarzalne wyniki dzięki gotowym promptom",
      description:
        "Zachowaj najlepsze kierunki. Kopiuj, dopasowuj i rozwijaj bibliotekę promptów wraz z projektem.",
      copyPrompt: "Kopiuj prompt",
      copied: "Skopiowano"
    },
    video: {
      eyebrow: "Demo",
      title: "Zobacz workflow w praktyce",
      description:
        "Pokaż, jak zespół przechodzi od promptu do finalnego obrazu w kilka minut.",
      iframeTitle: "Demo produktu sensoAI"
    },
    download: {
      eyebrow: "APLIKACJA iOS",
      title: "Pobierz sensoAI na iPhone'a",
      description:
        "Twórz profesjonalne wizuale dzięki generowaniu i edycji wspieranym przez AI.",
      appStoreAriaLabel: "Pobierz sensoAI z App Store",
      appStoreBadgeAlt: "Znaczek App Store"
    },
    social: {
      sectionAriaLabel: "Linki społecznościowe"
    },
    footer: {
      tagline: "Profesjonalne zdjęcia wspierane AI dla restauracji, marek i twórców."
    }
  },
  ru: {
    metadata: {
      title: "sensoAI — Профессиональные фото на базе AI",
      description:
        "Профессиональные AI-фото для ресторанов, брендов и креаторов. Создавайте и редактируйте визуалы editorial-уровня на iPhone."
    },
    header: {
      homeAriaLabel: "sensoAI главная",
      navGallery: "Галерея",
      navVideo: "Видео",
      navDownload: "Скачать",
      languageSwitcherAriaLabel: "Переключатель языка"
    },
    hero: {
      eyebrow: "ПРИЛОЖЕНИЕ iOS",
      title: "Профессиональные фото на базе AI",
      description:
        "Создавайте визуалы уровня editorial с точным контролем промптов. Решение для ресторанов, брендов и креаторов.",
      primaryCta: "Скачать",
      secondaryCta: "Смотреть демо",
      previewLabel: "Превью • Editorial",
      promptInputAria: "Промпт",
      promptPlaceholder: "Опишите фотографию...",
      stylePills: ["Editorial", "Еда", "Бренд"],
      generateButton: "Сгенерировать"
    },
    create: {
      eyebrow: "Создание",
      title: "Что можно создать",
      description:
        "От фуд-съемки до брендовых кампаний — создавайте стабильные визуалы в единой системе.",
      cards: [
        {
          title: "Фото ресторанов и еды",
          description:
            "Собирайте кадры для меню, съемки стола и соцсетей с кинематографичным светом."
        },
        {
          title: "Визуалы бренда и лукбуки",
          description:
            "Выстраивайте цельные кампании для моды, ритейла и продуктового storytelling."
        },
        {
          title: "Editorial-портреты",
          description:
            "Точно управляйте настроением, тоном и композицией портретной съемки."
        },
        {
          title: "Продуктовые кадры с AI-улучшением",
          description:
            "Генерируйте чистые продуктовые снимки с контролем текстуры и цветовой точности."
        }
      ]
    },
    editing: {
      eyebrow: "AI-редактирование",
      title: "Точная редактура для команд",
      description:
        "Улучшайте, ретушируйте и стандартизируйте каждый кадр без потери фирменного стиля.",
      features: [
        {
          title: "Улучшение",
          description:
            "Повышайте резкость, свет и глубину, сохраняя естественную текстуру."
        },
        {
          title: "Ретушь",
          description:
            "Дорабатывайте детали аккуратной, контролируемой обработкой перед публикацией."
        },
        {
          title: "Консистентность",
          description:
            "Сохраняйте единый визуальный язык в съемках, меню и кампаниях."
        },
        {
          title: "Стили",
          description: "Переключайте эстетики без потери характера бренда."
        }
      ]
    },
    promptGallery: {
      eyebrow: "Галерея промптов",
      title: "Готовые промпты для стабильного результата",
      description:
        "Сохраняйте лучшие направления. Копируйте, адаптируйте и расширяйте библиотеку промптов по мере роста проекта.",
      copyPrompt: "Копировать промпт",
      copied: "Скопировано"
    },
    video: {
      eyebrow: "Демо",
      title: "Посмотрите процесс в действии",
      description:
        "Покажите, как команда проходит путь от промпта до финального изображения за минуты.",
      iframeTitle: "Демо продукта sensoAI"
    },
    download: {
      eyebrow: "ПРИЛОЖЕНИЕ iOS",
      title: "Скачайте sensoAI для iPhone",
      description:
        "Создавайте профессиональные визуалы с AI-генерацией и AI-редактированием.",
      appStoreAriaLabel: "Скачать sensoAI в App Store",
      appStoreBadgeAlt: "Бейдж App Store"
    },
    social: {
      sectionAriaLabel: "Социальные ссылки"
    },
    footer: {
      tagline: "Профессиональные AI-фото для ресторанов, брендов и креаторов."
    }
  }
};

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function isPrefixedLocale(value: string): value is PrefixedLocale {
  return prefixedLocales.includes(value as PrefixedLocale);
}
