const GRID = 8;
const DESKTOP_WIDTH = 1440;
const CONTENT_WIDTH = 1248;

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function hexToRgb(hex) {
  const normalized = hex.replace('#', '');
  const full = normalized.length === 3
    ? normalized.split('').map((c) => c + c).join('')
    : normalized;
  const num = parseInt(full, 16);
  return {
    r: ((num >> 16) & 255) / 255,
    g: ((num >> 8) & 255) / 255,
    b: (num & 255) / 255,
  };
}

function solidPaint(hex, opacity = 1) {
  return {
    type: 'SOLID',
    color: hexToRgb(hex),
    opacity,
  };
}

function linearGradientPaint(startHex, endHex, opacity = 1) {
  return {
    type: 'GRADIENT_LINEAR',
    gradientStops: [
      {
        color: {
          ...hexToRgb(startHex),
          a: opacity,
        },
        position: 0,
      },
      {
        color: {
          ...hexToRgb(endHex),
          a: opacity,
        },
        position: 1,
      },
    ],
    gradientTransform: [
      [0.7071067811865476, 0.7071067811865476, -0.20710678118654757],
      [-0.7071067811865476, 0.7071067811865476, 0.5],
    ],
  };
}

function upsertPaintStyle(name, paints) {
  let style = figma.getLocalPaintStyles().find((s) => s.name === name);
  if (!style) {
    style = figma.createPaintStyle();
  }
  style.name = name;
  style.paints = clone(paints);
  return style;
}

function upsertTextStyle(name, config) {
  let style = figma.getLocalTextStyles().find((s) => s.name === name);
  if (!style) {
    style = figma.createTextStyle();
  }
  style.name = name;
  style.fontName = config.fontName;
  style.fontSize = config.fontSize;
  style.lineHeight = {
    unit: 'PIXELS',
    value: config.lineHeight,
  };
  style.letterSpacing = {
    unit: 'PIXELS',
    value: config.letterSpacing || 0,
  };
  style.fills = clone(config.fills);
  style.paragraphSpacing = 0;
  return style;
}

function upsertEffectStyle(name, effects) {
  let style = figma.getLocalEffectStyles().find((s) => s.name === name);
  if (!style) {
    style = figma.createEffectStyle();
  }
  style.name = name;
  style.effects = clone(effects);
  return style;
}

function initAutoLayoutNode(node, name, direction) {
  node.name = name;
  node.layoutMode = direction;
  node.primaryAxisSizingMode = 'AUTO';
  node.counterAxisSizingMode = 'AUTO';
  node.primaryAxisAlignItems = 'MIN';
  node.counterAxisAlignItems = 'MIN';
  node.itemSpacing = GRID * 2;
  node.fills = [];
  return node;
}

function createAutoLayoutFrame(name, direction = 'VERTICAL') {
  return initAutoLayoutNode(figma.createFrame(), name, direction);
}

function createAutoLayoutComponent(name, direction = 'VERTICAL') {
  return initAutoLayoutNode(figma.createComponent(), name, direction);
}

function setFixedSize(node, width, height) {
  if ('primaryAxisSizingMode' in node) {
    node.primaryAxisSizingMode = 'FIXED';
  }
  if ('counterAxisSizingMode' in node) {
    node.counterAxisSizingMode = 'FIXED';
  }
  node.resize(width, height);
}

function setFixedWidthAutoHeight(node, width) {
  if ('layoutMode' in node) {
    if (node.layoutMode === 'VERTICAL') {
      node.counterAxisSizingMode = 'FIXED';
      node.primaryAxisSizingMode = 'AUTO';
    } else {
      node.primaryAxisSizingMode = 'FIXED';
      node.counterAxisSizingMode = 'AUTO';
    }
  }
  node.resize(width, Math.max(node.height, 1));
}

function setTextWidth(node, width) {
  node.textAutoResize = 'HEIGHT';
  node.resize(width, Math.max(node.height, 1));
}

function createTextNode(content, textStyle, typography, name = 'Text') {
  const node = figma.createText();
  node.name = name;
  node.fontName = typography.fonts.regular;
  node.characters = content;
  node.textStyleId = textStyle.id;
  return node;
}

function setNamedText(container, layerName, nextText) {
  const target = container.findOne(
    (node) => node.type === 'TEXT' && node.name === layerName,
  );
  if (target) {
    target.characters = nextText;
  }
}

async function resolveTypography() {
  if (typeof figma.listAvailableFontsAsync !== 'function') {
    const packs = [
      {
        family: 'SF Pro Display',
        regular: { family: 'SF Pro Display', style: 'Regular' },
        medium: { family: 'SF Pro Display', style: 'Medium' },
        semibold: { family: 'SF Pro Display', style: 'Semibold' },
        bold: { family: 'SF Pro Display', style: 'Bold' },
      },
      {
        family: 'Inter',
        regular: { family: 'Inter', style: 'Regular' },
        medium: { family: 'Inter', style: 'Medium' },
        semibold: { family: 'Inter', style: 'Semi Bold' },
        bold: { family: 'Inter', style: 'Bold' },
      },
      {
        family: 'Roboto',
        regular: { family: 'Roboto', style: 'Regular' },
        medium: { family: 'Roboto', style: 'Medium' },
        semibold: { family: 'Roboto', style: 'Bold' },
        bold: { family: 'Roboto', style: 'Bold' },
      },
    ];

    for (const pack of packs) {
      try {
        await Promise.all([
          figma.loadFontAsync(pack.regular),
          figma.loadFontAsync(pack.medium),
          figma.loadFontAsync(pack.semibold),
          figma.loadFontAsync(pack.bold),
        ]);
        return {
          family: pack.family,
          fonts: {
            regular: pack.regular,
            medium: pack.medium,
            semibold: pack.semibold,
            bold: pack.bold,
          },
        };
      } catch (_error) {
        // Try next pack.
      }
    }

    throw new Error('Unable to load any compatible font family.');
  }

  const availableFonts = await figma.listAvailableFontsAsync();
  if (!availableFonts.length) {
    throw new Error('No fonts available in this Figma file.');
  }

  const preferredFamilies = [
    'SF Pro Display',
    'SF Pro Text',
    'Inter',
    'Helvetica Neue',
    'Arial',
  ];

  let family = preferredFamilies.find((candidate) =>
    availableFonts.some((font) => font.fontName.family === candidate),
  );

  if (!family) {
    family = availableFonts[0].fontName.family;
  }

  const familyStyles = [
    ...new Set(
      availableFonts
        .filter((font) => font.fontName.family === family)
        .map((font) => font.fontName.style),
    ),
  ];

  const pickStyle = (preferred, fallback) => {
    const normalized = familyStyles.map((style) => style.toLowerCase());

    for (const candidate of preferred) {
      const directIndex = normalized.indexOf(candidate.toLowerCase());
      if (directIndex >= 0) {
        return familyStyles[directIndex];
      }
    }

    for (const candidate of preferred) {
      const fuzzyIndex = normalized.findIndex((style) =>
        style.includes(candidate.toLowerCase()),
      );
      if (fuzzyIndex >= 0) {
        return familyStyles[fuzzyIndex];
      }
    }

    return fallback || familyStyles[0];
  };

  const regular = {
    family,
    style: pickStyle(['Regular', 'Book', 'Normal', 'Roman']),
  };
  const medium = {
    family,
    style: pickStyle(['Medium'], regular.style),
  };
  const semibold = {
    family,
    style: pickStyle(['Semibold', 'Semi Bold', 'Demi Bold', 'Demi'], medium.style),
  };
  const bold = {
    family,
    style: pickStyle(['Bold'], semibold.style),
  };

  const uniqueFonts = [];
  for (const font of [regular, medium, semibold, bold]) {
    if (!uniqueFonts.some((existing) => existing.family === font.family && existing.style === font.style)) {
      uniqueFonts.push(font);
    }
  }

  await Promise.all(uniqueFonts.map((font) => figma.loadFontAsync(font)));

  return {
    family,
    fonts: {
      regular,
      medium,
      semibold,
      bold,
    },
  };
}

function createStyles(typography) {
  const paint = {
    darkBgBase: upsertPaintStyle('Color/Dark/BG/Base', [solidPaint('#05080D')]),
    darkBgCanvas: upsertPaintStyle('Color/Dark/BG/Canvas Gradient', [
      linearGradientPaint('#060A10', '#0B1724', 1),
    ]),
    darkSurfaceBase: upsertPaintStyle('Color/Dark/Surface/Base', [solidPaint('#0E1622')]),
    darkSurfaceElevated: upsertPaintStyle('Color/Dark/Surface/Elevated', [solidPaint('#121D2B')]),
    darkSurfaceGlass: upsertPaintStyle('Color/Dark/Surface/Glass', [solidPaint('#9EDFF2', 0.08)]),
    darkTextPrimary: upsertPaintStyle('Color/Dark/Text/Primary', [solidPaint('#EEF5FF')]),
    darkTextSecondary: upsertPaintStyle('Color/Dark/Text/Secondary', [solidPaint('#B4C4D6')]),
    darkTextMuted: upsertPaintStyle('Color/Dark/Text/Muted', [solidPaint('#8798AD')]),
    accentMint: upsertPaintStyle('Color/Accent/Mint', [solidPaint('#A6FFE9')]),
    accentCyan: upsertPaintStyle('Color/Accent/Cyan', [solidPaint('#7EEAF8')]),
    accentGradient: upsertPaintStyle('Color/Accent/Mint Cyan Gradient', [
      linearGradientPaint('#A6FFE9', '#7EEAF8', 1),
    ]),
    darkStrokeSubtle: upsertPaintStyle('Color/Dark/Stroke/Subtle', [solidPaint('#223548')]),
    darkStrokeStrong: upsertPaintStyle('Color/Dark/Stroke/Strong', [solidPaint('#31516B')]),
    lightBgBase: upsertPaintStyle('Color/Light/BG/Base', [solidPaint('#F5F9FC')]),
    lightSurfaceBase: upsertPaintStyle('Color/Light/Surface/Base', [solidPaint('#FFFFFF')]),
    lightTextPrimary: upsertPaintStyle('Color/Light/Text/Primary', [solidPaint('#0A1626')]),
  };

  const effect = {
    depthSoft: upsertEffectStyle('Effect/Depth/Soft', [
      {
        type: 'DROP_SHADOW',
        color: {
          ...hexToRgb('#000000'),
          a: 0.35,
        },
        offset: {
          x: 0,
          y: 12,
        },
        radius: 32,
        spread: 0,
        visible: true,
        blendMode: 'NORMAL',
      },
    ]),
    depthCard: upsertEffectStyle('Effect/Depth/Card', [
      {
        type: 'DROP_SHADOW',
        color: {
          ...hexToRgb('#000000'),
          a: 0.42,
        },
        offset: {
          x: 0,
          y: 20,
        },
        radius: 54,
        spread: 0,
        visible: true,
        blendMode: 'NORMAL',
      },
    ]),
    glassBlur: upsertEffectStyle('Effect/Blur/Glass', [
      {
        type: 'BACKGROUND_BLUR',
        radius: 24,
        visible: true,
      },
    ]),
  };

  const text = {
    displayXL: upsertTextStyle('Type/Display/XL', {
      fontName: typography.fonts.semibold,
      fontSize: 72,
      lineHeight: 80,
      letterSpacing: -1.2,
      fills: paint.darkTextPrimary.paints,
    }),
    displayL: upsertTextStyle('Type/Display/L', {
      fontName: typography.fonts.semibold,
      fontSize: 56,
      lineHeight: 64,
      letterSpacing: -0.8,
      fills: paint.darkTextPrimary.paints,
    }),
    headingH1: upsertTextStyle('Type/Heading/H1', {
      fontName: typography.fonts.semibold,
      fontSize: 48,
      lineHeight: 56,
      letterSpacing: -0.4,
      fills: paint.darkTextPrimary.paints,
    }),
    headingH2: upsertTextStyle('Type/Heading/H2', {
      fontName: typography.fonts.semibold,
      fontSize: 40,
      lineHeight: 48,
      letterSpacing: -0.2,
      fills: paint.darkTextPrimary.paints,
    }),
    headingH3: upsertTextStyle('Type/Heading/H3', {
      fontName: typography.fonts.semibold,
      fontSize: 28,
      lineHeight: 36,
      letterSpacing: 0,
      fills: paint.darkTextPrimary.paints,
    }),
    bodyL: upsertTextStyle('Type/Body/L', {
      fontName: typography.fonts.regular,
      fontSize: 20,
      lineHeight: 32,
      letterSpacing: 0,
      fills: paint.darkTextPrimary.paints,
    }),
    bodyLSecondary: upsertTextStyle('Type/Body/L Secondary', {
      fontName: typography.fonts.regular,
      fontSize: 20,
      lineHeight: 32,
      letterSpacing: 0,
      fills: paint.darkTextSecondary.paints,
    }),
    bodyM: upsertTextStyle('Type/Body/M', {
      fontName: typography.fonts.regular,
      fontSize: 16,
      lineHeight: 24,
      letterSpacing: 0,
      fills: paint.darkTextPrimary.paints,
    }),
    bodyMSecondary: upsertTextStyle('Type/Body/M Secondary', {
      fontName: typography.fonts.regular,
      fontSize: 16,
      lineHeight: 24,
      letterSpacing: 0,
      fills: paint.darkTextSecondary.paints,
    }),
    bodyS: upsertTextStyle('Type/Body/S', {
      fontName: typography.fonts.regular,
      fontSize: 14,
      lineHeight: 20,
      letterSpacing: 0,
      fills: paint.darkTextPrimary.paints,
    }),
    bodySSecondary: upsertTextStyle('Type/Body/S Secondary', {
      fontName: typography.fonts.regular,
      fontSize: 14,
      lineHeight: 20,
      letterSpacing: 0,
      fills: paint.darkTextSecondary.paints,
    }),
    labelL: upsertTextStyle('Type/Label/L', {
      fontName: typography.fonts.medium,
      fontSize: 18,
      lineHeight: 24,
      letterSpacing: 0,
      fills: paint.darkTextPrimary.paints,
    }),
    labelM: upsertTextStyle('Type/Label/M', {
      fontName: typography.fonts.medium,
      fontSize: 16,
      lineHeight: 22,
      letterSpacing: 0,
      fills: paint.darkTextPrimary.paints,
    }),
    labelS: upsertTextStyle('Type/Label/S', {
      fontName: typography.fonts.medium,
      fontSize: 14,
      lineHeight: 20,
      letterSpacing: 0,
      fills: paint.darkTextPrimary.paints,
    }),
    labelSSecondary: upsertTextStyle('Type/Label/S Secondary', {
      fontName: typography.fonts.medium,
      fontSize: 14,
      lineHeight: 20,
      letterSpacing: 0,
      fills: paint.darkTextSecondary.paints,
    }),
    labelMOnAccent: upsertTextStyle('Type/Label/M On Accent', {
      fontName: typography.fonts.semibold,
      fontSize: 16,
      lineHeight: 22,
      letterSpacing: 0,
      fills: [solidPaint('#04232B')],
    }),
    labelSOnAccent: upsertTextStyle('Type/Label/S On Accent', {
      fontName: typography.fonts.semibold,
      fontSize: 14,
      lineHeight: 20,
      letterSpacing: 0,
      fills: [solidPaint('#04232B')],
    }),
    caption: upsertTextStyle('Type/Caption', {
      fontName: typography.fonts.medium,
      fontSize: 12,
      lineHeight: 16,
      letterSpacing: 0,
      fills: paint.darkTextMuted.paints,
    }),
  };

  return {
    paint,
    effect,
    text,
  };
}

function createUniquePage(baseName) {
  const existingNames = new Set(
    figma.root.children
      .filter((node) => node.type === 'PAGE')
      .map((node) => node.name),
  );

  if (!existingNames.has(baseName)) {
    const page = figma.createPage();
    page.name = baseName;
    return page;
  }

  let index = 2;
  let candidate = `${baseName} ${index}`;
  while (existingNames.has(candidate)) {
    index += 1;
    candidate = `${baseName} ${index}`;
  }

  const page = figma.createPage();
  page.name = candidate;
  return page;
}

function createChip(textValue, styles, typography, name = 'Chip') {
  const chip = createAutoLayoutFrame(name, 'HORIZONTAL');
  chip.primaryAxisAlignItems = 'CENTER';
  chip.counterAxisAlignItems = 'CENTER';
  chip.paddingLeft = GRID * 1.5;
  chip.paddingRight = GRID * 1.5;
  chip.paddingTop = GRID;
  chip.paddingBottom = GRID;
  chip.itemSpacing = GRID;
  chip.cornerRadius = 999;
  chip.fillStyleId = styles.paint.darkSurfaceGlass.id;
  chip.strokeStyleId = styles.paint.darkStrokeSubtle.id;
  chip.strokeWeight = 1;
  chip.effects = clone(styles.effect.glassBlur.effects);

  const label = createTextNode(textValue, styles.text.labelSSecondary, typography, 'Chip Label');
  chip.appendChild(label);

  return chip;
}

function createIconPlaceholder(name, label, size, styles, typography) {
  const icon = createAutoLayoutFrame(name, 'HORIZONTAL');
  icon.primaryAxisAlignItems = 'CENTER';
  icon.counterAxisAlignItems = 'CENTER';
  icon.cornerRadius = Math.round(size * 0.28);
  setFixedSize(icon, size, size);
  icon.fillStyleId = styles.paint.darkSurfaceGlass.id;
  icon.strokeStyleId = styles.paint.darkStrokeStrong.id;
  icon.strokeWeight = 1;
  icon.effects = clone(styles.effect.glassBlur.effects);

  const symbol = createTextNode(label, styles.text.labelS, typography, 'Icon Label');
  icon.appendChild(symbol);

  return icon;
}

function createLogoComponent(styles, typography) {
  const logo = createAutoLayoutComponent('Component/Brand/Logo', 'HORIZONTAL');
  logo.primaryAxisAlignItems = 'CENTER';
  logo.counterAxisAlignItems = 'CENTER';
  logo.itemSpacing = GRID * 1.5;
  logo.paddingLeft = GRID;
  logo.paddingRight = GRID;
  logo.paddingTop = GRID;
  logo.paddingBottom = GRID;

  const mark = createAutoLayoutFrame('Mark', 'HORIZONTAL');
  mark.primaryAxisAlignItems = 'CENTER';
  mark.counterAxisAlignItems = 'CENTER';
  mark.cornerRadius = 12;
  setFixedSize(mark, 40, 40);
  mark.fillStyleId = styles.paint.accentGradient.id;
  mark.effects = clone(styles.effect.depthSoft.effects);

  const markSymbol = createTextNode('AI', styles.text.labelMOnAccent, typography, 'Mark Symbol');
  mark.appendChild(markSymbol);

  const wordmark = createTextNode('Your Logo', styles.text.labelL, typography, 'Wordmark');

  logo.appendChild(mark);
  logo.appendChild(wordmark);

  return logo;
}

function createButtonComponent(componentName, label, variant, styles, typography) {
  const button = createAutoLayoutComponent(`Component/Button/${componentName}`, 'HORIZONTAL');
  button.primaryAxisAlignItems = 'CENTER';
  button.counterAxisAlignItems = 'CENTER';
  button.itemSpacing = GRID;
  button.cornerRadius = variant === 'small' ? 12 : 16;

  if (variant === 'small') {
    button.paddingLeft = GRID * 1.5;
    button.paddingRight = GRID * 1.5;
    button.paddingTop = GRID * 1.25;
    button.paddingBottom = GRID * 1.25;
  } else {
    button.paddingLeft = GRID * 3;
    button.paddingRight = GRID * 3;
    button.paddingTop = GRID * 2;
    button.paddingBottom = GRID * 2;
  }

  if (variant === 'primary') {
    button.fillStyleId = styles.paint.accentGradient.id;
    button.effects = clone(styles.effect.depthSoft.effects);
  } else {
    button.fillStyleId = styles.paint.darkSurfaceGlass.id;
    button.strokeStyleId = styles.paint.darkStrokeSubtle.id;
    button.strokeWeight = 1;
    button.effects = clone(styles.effect.glassBlur.effects);
  }

  const labelStyle = variant === 'primary'
    ? (variant === 'small' ? styles.text.labelSOnAccent : styles.text.labelMOnAccent)
    : (variant === 'small' ? styles.text.labelS : styles.text.labelM);

  const labelNode = createTextNode(label, labelStyle, typography, 'Label');
  button.appendChild(labelNode);

  return button;
}

function createSectionHeaderComponent(styles, typography) {
  const header = createAutoLayoutComponent('Component/Section/Header', 'VERTICAL');
  setFixedWidthAutoHeight(header, 760);
  header.itemSpacing = GRID * 2;

  const eyebrowChip = createChip('Section label', styles, typography, 'Eyebrow Chip');
  const eyebrowText = eyebrowChip.findOne(
    (node) => node.type === 'TEXT' && node.name === 'Chip Label',
  );
  if (eyebrowText) {
    eyebrowText.name = 'Eyebrow';
  }

  const title = createTextNode('Section heading', styles.text.headingH2, typography, 'Title');
  setTextWidth(title, 760);

  const description = createTextNode(
    'Section description that explains what this block is about.',
    styles.text.bodyMSecondary,
    typography,
    'Description',
  );
  setTextWidth(description, 760);

  header.appendChild(eyebrowChip);
  header.appendChild(title);
  header.appendChild(description);

  return header;
}

function createFeatureCardComponent(styles, typography) {
  const card = createAutoLayoutComponent('Component/Card/Feature', 'VERTICAL');
  setFixedWidthAutoHeight(card, 612);
  card.paddingLeft = GRID * 3;
  card.paddingRight = GRID * 3;
  card.paddingTop = GRID * 3;
  card.paddingBottom = GRID * 3;
  card.itemSpacing = GRID * 2;
  card.cornerRadius = 24;
  card.fillStyleId = styles.paint.darkSurfaceBase.id;
  card.strokeStyleId = styles.paint.darkStrokeSubtle.id;
  card.strokeWeight = 1;
  card.effects = clone(styles.effect.depthCard.effects);

  const icon = createIconPlaceholder('Icon', 'AI', 56, styles, typography);

  const title = createTextNode('AI Photoshoots', styles.text.headingH3, typography, 'Title');
  setTextWidth(title, 564);

  const description = createTextNode(
    'Generate studio-quality portraits and scenes with controlled direction in minutes.',
    styles.text.bodyMSecondary,
    typography,
    'Description',
  );
  setTextWidth(description, 564);

  card.appendChild(icon);
  card.appendChild(title);
  card.appendChild(description);

  return card;
}

function createPromptCardComponent(styles, typography, copyPromptButton) {
  const card = createAutoLayoutComponent('Component/Card/Prompt', 'VERTICAL');
  setFixedWidthAutoHeight(card, 400);
  card.paddingLeft = GRID * 3;
  card.paddingRight = GRID * 3;
  card.paddingTop = GRID * 3;
  card.paddingBottom = GRID * 3;
  card.itemSpacing = GRID * 2;
  card.cornerRadius = 20;
  card.fillStyleId = styles.paint.darkSurfaceElevated.id;
  card.strokeStyleId = styles.paint.darkStrokeSubtle.id;
  card.strokeWeight = 1;
  card.effects = clone(styles.effect.depthCard.effects);

  const title = createTextNode('Prompt title', styles.text.labelL, typography, 'Title');
  setTextWidth(title, 352);

  const description = createTextNode(
    'Short guidance about what this prompt creates and why it is useful.',
    styles.text.bodyMSecondary,
    typography,
    'Description',
  );
  setTextWidth(description, 352);

  const actions = createAutoLayoutFrame('Actions', 'HORIZONTAL');
  actions.itemSpacing = GRID * 1.5;
  actions.primaryAxisAlignItems = 'MIN';
  actions.counterAxisAlignItems = 'CENTER';

  const copyButtonInstance = copyPromptButton.createInstance();
  copyButtonInstance.name = 'Copy Button';

  actions.appendChild(copyButtonInstance);

  card.appendChild(title);
  card.appendChild(description);
  card.appendChild(actions);

  return card;
}

function createSocialIconComponent(styles, typography) {
  const social = createAutoLayoutComponent('Component/Button/Social Icon', 'HORIZONTAL');
  social.primaryAxisAlignItems = 'CENTER';
  social.counterAxisAlignItems = 'CENTER';
  social.cornerRadius = 16;
  social.fillStyleId = styles.paint.darkSurfaceGlass.id;
  social.strokeStyleId = styles.paint.darkStrokeSubtle.id;
  social.strokeWeight = 1;
  social.effects = clone(styles.effect.glassBlur.effects);
  setFixedSize(social, 56, 56);

  const label = createTextNode('IG', styles.text.labelS, typography, 'Icon Label');
  social.appendChild(label);

  return social;
}

function createAppStoreBadgeComponent(styles, typography) {
  const badge = createAutoLayoutComponent('Component/Badge/App Store', 'HORIZONTAL');
  badge.primaryAxisAlignItems = 'CENTER';
  badge.counterAxisAlignItems = 'CENTER';
  badge.itemSpacing = GRID * 2;
  badge.paddingLeft = GRID * 3;
  badge.paddingRight = GRID * 3;
  badge.paddingTop = GRID * 2;
  badge.paddingBottom = GRID * 2;
  badge.cornerRadius = 20;
  badge.fillStyleId = styles.paint.darkSurfaceElevated.id;
  badge.strokeStyleId = styles.paint.darkStrokeStrong.id;
  badge.strokeWeight = 1;
  badge.effects = clone(styles.effect.depthSoft.effects);
  setFixedSize(badge, 360, 104);

  const icon = createIconPlaceholder('Apple Icon', 'IOS', 40, styles, typography);

  const textStack = createAutoLayoutFrame('Text Stack', 'VERTICAL');
  textStack.itemSpacing = 0;

  const topLine = createTextNode('Download on the', styles.text.bodySSecondary, typography, 'Top Label');
  const bottomLine = createTextNode('App Store', styles.text.labelL, typography, 'Bottom Label');

  textStack.appendChild(topLine);
  textStack.appendChild(bottomLine);

  badge.appendChild(icon);
  badge.appendChild(textStack);

  return badge;
}

function createColorSwatch(label, paintStyle, styles, typography) {
  const swatch = createAutoLayoutFrame(`Swatch/${label}`, 'VERTICAL');
  swatch.itemSpacing = GRID;

  const tile = createAutoLayoutFrame('Tile', 'HORIZONTAL');
  tile.primaryAxisAlignItems = 'CENTER';
  tile.counterAxisAlignItems = 'CENTER';
  setFixedSize(tile, 176, 96);
  tile.cornerRadius = 16;
  tile.fillStyleId = paintStyle.id;
  tile.strokeStyleId = styles.paint.darkStrokeSubtle.id;
  tile.strokeWeight = 1;

  const name = createTextNode(label, styles.text.bodyS, typography, 'Name');
  const token = createTextNode(paintStyle.name, styles.text.caption, typography, 'Token');

  swatch.appendChild(tile);
  swatch.appendChild(name);
  swatch.appendChild(token);

  return swatch;
}

function createTypographySample(styleName, sampleText, sampleStyle, styles, typography) {
  const sample = createAutoLayoutFrame(`Type/${styleName}`, 'VERTICAL');
  sample.itemSpacing = GRID;

  const token = createTextNode(styleName, styles.text.caption, typography, 'Token');
  const line = createTextNode(sampleText, sampleStyle, typography, 'Sample');

  sample.appendChild(token);
  sample.appendChild(line);

  return sample;
}

function createWrapGrid(name, width, spacing) {
  const grid = createAutoLayoutFrame(name, 'HORIZONTAL');
  grid.itemSpacing = spacing;
  grid.primaryAxisSizingMode = 'FIXED';
  grid.counterAxisSizingMode = 'AUTO';
  grid.resize(width, Math.max(grid.height, 1));
  if ('layoutWrap' in grid) {
    grid.layoutWrap = 'WRAP';
    grid.counterAxisSpacing = spacing;
  }
  return grid;
}

function buildComponentsPage(page, styles, typography) {
  const canvas = createAutoLayoutFrame('Components / Dark', 'VERTICAL');
  canvas.itemSpacing = GRID * 8;
  canvas.paddingLeft = GRID * 10;
  canvas.paddingRight = GRID * 10;
  canvas.paddingTop = GRID * 10;
  canvas.paddingBottom = GRID * 10;
  canvas.counterAxisSizingMode = 'FIXED';
  canvas.primaryAxisSizingMode = 'AUTO';
  canvas.resize(1600, 10);
  canvas.fillStyleId = styles.paint.darkBgCanvas.id;

  const intro = createAutoLayoutFrame('Intro', 'VERTICAL');
  intro.itemSpacing = GRID * 2;
  intro.layoutAlign = 'STRETCH';

  const introTitle = createTextNode('Landing Design System', styles.text.headingH1, typography, 'Title');
  const introBody = createTextNode(
    'Dark-mode-first style system for a premium iOS AI photo product. Replace logo placeholder with your final mark.',
    styles.text.bodyMSecondary,
    typography,
    'Description',
  );
  setTextWidth(introBody, 980);

  intro.appendChild(introTitle);
  intro.appendChild(introBody);

  const styleSection = createAutoLayoutFrame('Styles', 'VERTICAL');
  styleSection.itemSpacing = GRID * 4;
  styleSection.layoutAlign = 'STRETCH';

  const colorSection = createAutoLayoutFrame('Styles/Color', 'VERTICAL');
  colorSection.itemSpacing = GRID * 2;

  const colorTitle = createTextNode('Color Styles', styles.text.headingH3, typography, 'Title');
  colorSection.appendChild(colorTitle);

  const colorGrid = createWrapGrid('Styles/Color Swatches', 1280, GRID * 2);
  const colorList = [
    ['Dark BG Base', styles.paint.darkBgBase],
    ['Dark BG Canvas', styles.paint.darkBgCanvas],
    ['Dark Surface Base', styles.paint.darkSurfaceBase],
    ['Dark Surface Elevated', styles.paint.darkSurfaceElevated],
    ['Dark Surface Glass', styles.paint.darkSurfaceGlass],
    ['Text Primary', styles.paint.darkTextPrimary],
    ['Text Secondary', styles.paint.darkTextSecondary],
    ['Accent Mint', styles.paint.accentMint],
    ['Accent Cyan', styles.paint.accentCyan],
    ['Accent Gradient', styles.paint.accentGradient],
    ['Stroke Subtle', styles.paint.darkStrokeSubtle],
    ['Light BG (Optional)', styles.paint.lightBgBase],
  ];

  for (const [label, paintStyle] of colorList) {
    colorGrid.appendChild(createColorSwatch(label, paintStyle, styles, typography));
  }

  colorSection.appendChild(colorGrid);

  const typeSection = createAutoLayoutFrame('Styles/Typography', 'VERTICAL');
  typeSection.itemSpacing = GRID * 2;
  const typeTitle = createTextNode('Text Styles', styles.text.headingH3, typography, 'Title');
  typeSection.appendChild(typeTitle);

  const typeSamples = createAutoLayoutFrame('Styles/Typography Samples', 'VERTICAL');
  typeSamples.itemSpacing = GRID * 2;
  typeSamples.layoutAlign = 'STRETCH';

  const typographySamples = [
    ['Type/Display/XL', 'Professional AI photo creation', styles.text.displayXL],
    ['Type/Heading/H2', 'Built for brands, restaurants, and creators', styles.text.headingH2],
    ['Type/Heading/H3', 'Prompt Gallery', styles.text.headingH3],
    ['Type/Body/L Secondary', 'Premium quality, speed, and creative control.', styles.text.bodyLSecondary],
    ['Type/Body/M', 'Short paragraph sample for product messaging.', styles.text.bodyM],
    ['Type/Label/M', 'Download on the App Store', styles.text.labelM],
  ];

  for (const [styleName, sampleText, sampleStyle] of typographySamples) {
    typeSamples.appendChild(createTypographySample(styleName, sampleText, sampleStyle, styles, typography));
  }

  typeSection.appendChild(typeSamples);

  styleSection.appendChild(colorSection);
  styleSection.appendChild(typeSection);

  const componentSection = createAutoLayoutFrame('Components', 'VERTICAL');
  componentSection.itemSpacing = GRID * 3;
  componentSection.layoutAlign = 'STRETCH';

  const componentTitle = createTextNode('Reusable Components', styles.text.headingH3, typography, 'Title');
  componentSection.appendChild(componentTitle);

  const logoComponent = createLogoComponent(styles, typography);
  const primaryButton = createButtonComponent('Primary', 'Download on the App Store', 'primary', styles, typography);
  const secondaryButton = createButtonComponent('Secondary', 'Watch demo', 'secondary', styles, typography);
  const copyPromptButton = createButtonComponent('Copy Prompt', 'Copy prompt', 'small', styles, typography);
  const sectionHeader = createSectionHeaderComponent(styles, typography);
  const featureCard = createFeatureCardComponent(styles, typography);
  const promptCard = createPromptCardComponent(styles, typography, copyPromptButton);
  const socialIcon = createSocialIconComponent(styles, typography);
  const appStoreBadge = createAppStoreBadgeComponent(styles, typography);

  const brandRow = createAutoLayoutFrame('Components/Brand', 'HORIZONTAL');
  brandRow.itemSpacing = GRID * 3;
  brandRow.appendChild(logoComponent);

  const buttonRow = createAutoLayoutFrame('Components/Buttons', 'HORIZONTAL');
  buttonRow.itemSpacing = GRID * 2;
  buttonRow.appendChild(primaryButton);
  buttonRow.appendChild(secondaryButton);
  buttonRow.appendChild(copyPromptButton);

  const cardsRow = createAutoLayoutFrame('Components/Cards', 'HORIZONTAL');
  cardsRow.itemSpacing = GRID * 3;
  cardsRow.appendChild(featureCard);
  cardsRow.appendChild(promptCard);

  const utilRow = createAutoLayoutFrame('Components/Utilities', 'HORIZONTAL');
  utilRow.itemSpacing = GRID * 3;
  utilRow.primaryAxisAlignItems = 'MIN';
  utilRow.counterAxisAlignItems = 'MIN';
  utilRow.appendChild(sectionHeader);

  const socialAndStore = createAutoLayoutFrame('Components/Social and Store', 'HORIZONTAL');
  socialAndStore.itemSpacing = GRID * 3;
  socialAndStore.primaryAxisAlignItems = 'CENTER';
  socialAndStore.counterAxisAlignItems = 'CENTER';
  socialAndStore.appendChild(socialIcon);
  socialAndStore.appendChild(appStoreBadge);

  componentSection.appendChild(brandRow);
  componentSection.appendChild(buttonRow);
  componentSection.appendChild(cardsRow);
  componentSection.appendChild(utilRow);
  componentSection.appendChild(socialAndStore);

  canvas.appendChild(intro);
  canvas.appendChild(styleSection);
  canvas.appendChild(componentSection);

  page.appendChild(canvas);

  return {
    logoComponent,
    primaryButton,
    secondaryButton,
    copyPromptButton,
    sectionHeader,
    featureCard,
    promptCard,
    socialIcon,
    appStoreBadge,
  };
}

function createSectionHeaderInstance(sectionHeaderComponent, eyebrow, title, description) {
  const instance = sectionHeaderComponent.createInstance();
  setNamedText(instance, 'Eyebrow', eyebrow);
  setNamedText(instance, 'Title', title);
  setNamedText(instance, 'Description', description);
  return instance;
}

function buildHeroSection(styles, typography, components) {
  const hero = createAutoLayoutFrame('Section/Hero', 'VERTICAL');
  hero.itemSpacing = GRID * 7;
  hero.layoutAlign = 'STRETCH';

  const nav = createAutoLayoutFrame('Hero/Nav', 'HORIZONTAL');
  nav.layoutAlign = 'STRETCH';
  nav.primaryAxisAlignItems = 'SPACE_BETWEEN';
  nav.counterAxisAlignItems = 'CENTER';

  const logoInstance = components.logoComponent.createInstance();

  const navRight = createAutoLayoutFrame('Nav/Right', 'HORIZONTAL');
  navRight.primaryAxisAlignItems = 'CENTER';
  navRight.counterAxisAlignItems = 'CENTER';
  navRight.itemSpacing = GRID * 2;

  const iosLabel = createChip('iOS-first experience', styles, typography, 'iOS Label');
  const navButton = components.secondaryButton.createInstance();
  setNamedText(navButton, 'Label', 'Watch demo');

  navRight.appendChild(iosLabel);
  navRight.appendChild(navButton);

  nav.appendChild(logoInstance);
  nav.appendChild(navRight);

  const heroBody = createAutoLayoutFrame('Hero/Body', 'HORIZONTAL');
  heroBody.layoutAlign = 'STRETCH';
  heroBody.primaryAxisAlignItems = 'MIN';
  heroBody.counterAxisAlignItems = 'CENTER';
  heroBody.itemSpacing = GRID * 8;

  const left = createAutoLayoutFrame('Hero/Content', 'VERTICAL');
  left.itemSpacing = GRID * 4;
  setFixedWidthAutoHeight(left, 632);

  const eyebrow = createChip('Professional AI Photo Platform', styles, typography, 'Eyebrow');

  const headline = createTextNode(
    'Professional AI photos, directed with precision.',
    styles.text.displayL,
    typography,
    'Headline',
  );
  setTextWidth(headline, 632);

  const subheadline = createTextNode(
    'Create campaign-ready portraits, food photography, lookbooks, and editorial visuals with full creative control and fast delivery.',
    styles.text.bodyLSecondary,
    typography,
    'Subheadline',
  );
  setTextWidth(subheadline, 620);

  const ctaRow = createAutoLayoutFrame('Hero/CTA', 'HORIZONTAL');
  ctaRow.itemSpacing = GRID * 2;
  ctaRow.primaryAxisAlignItems = 'CENTER';
  ctaRow.counterAxisAlignItems = 'CENTER';

  const primaryCta = components.primaryButton.createInstance();
  setNamedText(primaryCta, 'Label', 'Download on the App Store');

  const secondaryCta = components.secondaryButton.createInstance();
  setNamedText(secondaryCta, 'Label', 'Watch demo');

  ctaRow.appendChild(primaryCta);
  ctaRow.appendChild(secondaryCta);

  const trustRow = createAutoLayoutFrame('Hero/Trust Labels', 'HORIZONTAL');
  trustRow.itemSpacing = GRID * 1.5;
  trustRow.appendChild(createChip('Studio-grade output', styles, typography));
  trustRow.appendChild(createChip('Restaurant-ready imagery', styles, typography));
  trustRow.appendChild(createChip('Simplified AI editing', styles, typography));

  left.appendChild(eyebrow);
  left.appendChild(headline);
  left.appendChild(subheadline);
  left.appendChild(ctaRow);
  left.appendChild(trustRow);

  const right = createAutoLayoutFrame('Hero/Visual', 'HORIZONTAL');
  right.layoutGrow = 1;
  right.primaryAxisAlignItems = 'CENTER';
  right.counterAxisAlignItems = 'CENTER';

  const phone = createAutoLayoutFrame('iPhone Mockup Placeholder', 'VERTICAL');
  setFixedSize(phone, 392, 804);
  phone.primaryAxisAlignItems = 'MIN';
  phone.counterAxisAlignItems = 'CENTER';
  phone.itemSpacing = GRID * 1.5;
  phone.paddingLeft = GRID * 1.5;
  phone.paddingRight = GRID * 1.5;
  phone.paddingTop = GRID * 1.5;
  phone.paddingBottom = GRID * 1.5;
  phone.cornerRadius = 56;
  phone.fillStyleId = styles.paint.darkSurfaceElevated.id;
  phone.strokeStyleId = styles.paint.darkStrokeStrong.id;
  phone.strokeWeight = 1;
  phone.effects = clone(styles.effect.depthCard.effects);

  const notch = createAutoLayoutFrame('Notch', 'HORIZONTAL');
  notch.primaryAxisAlignItems = 'CENTER';
  notch.counterAxisAlignItems = 'CENTER';
  setFixedSize(notch, 152, 32);
  notch.cornerRadius = 999;
  notch.fillStyleId = styles.paint.darkBgBase.id;

  const screen = createAutoLayoutFrame('Screen', 'VERTICAL');
  setFixedSize(screen, 364, 736);
  screen.primaryAxisAlignItems = 'CENTER';
  screen.counterAxisAlignItems = 'CENTER';
  screen.itemSpacing = GRID * 2;
  screen.cornerRadius = 44;
  screen.fillStyleId = styles.paint.darkBgCanvas.id;
  screen.strokeStyleId = styles.paint.darkStrokeSubtle.id;
  screen.strokeWeight = 1;

  const screenLabel = createTextNode('iPhone mockup placeholder', styles.text.bodySSecondary, typography, 'Placeholder Label');
  const screenHint = createTextNode('Drop product preview here', styles.text.caption, typography, 'Placeholder Hint');

  screen.appendChild(screenLabel);
  screen.appendChild(screenHint);

  phone.appendChild(notch);
  phone.appendChild(screen);

  right.appendChild(phone);

  heroBody.appendChild(left);
  heroBody.appendChild(right);

  hero.appendChild(nav);
  hero.appendChild(heroBody);

  return hero;
}

function buildFeaturesSection(styles, components) {
  const features = createAutoLayoutFrame('Section/Features', 'VERTICAL');
  features.layoutAlign = 'STRETCH';
  features.itemSpacing = GRID * 4;

  const header = createSectionHeaderInstance(
    components.sectionHeader,
    'Core Features',
    'Everything needed for professional image production',
    'From controlled AI photoshoots to rapid enhancement workflows, the system supports brand, editorial, and restaurant output quality.',
  );

  const grid = createWrapGrid('Features/Grid', CONTENT_WIDTH, GRID * 3);

  const items = [
    {
      icon: 'AI',
      title: 'AI Photoshoots',
      description: 'Direct consistent studio scenes, model poses, and lighting styles with clear creative control.',
    },
    {
      icon: 'FOOD',
      title: 'Restaurant & Food Photography',
      description: 'Produce clean menu visuals, campaign shots, and seasonal food stories without complex setups.',
    },
    {
      icon: 'BRAND',
      title: 'Brand / Lookbook Creation',
      description: 'Generate cohesive lookbooks and product storytelling assets that stay on-brand across channels.',
    },
    {
      icon: 'EDIT',
      title: 'AI Editor',
      description: 'Retouch, enhance, and apply consistent visual styles with a simpler workflow than traditional suites.',
    },
  ];

  for (const item of items) {
    const instance = components.featureCard.createInstance();
    setNamedText(instance, 'Icon Label', item.icon);
    setNamedText(instance, 'Title', item.title);
    setNamedText(instance, 'Description', item.description);
    grid.appendChild(instance);
  }

  features.appendChild(header);
  features.appendChild(grid);

  return features;
}

function buildPromptGallerySection(styles, typography, components) {
  const gallery = createAutoLayoutFrame('Section/Prompt Gallery', 'VERTICAL');
  gallery.layoutAlign = 'STRETCH';
  gallery.itemSpacing = GRID * 4;

  const header = createSectionHeaderInstance(
    components.sectionHeader,
    'Prompt Gallery',
    'Reusable prompt system for scalable creative output',
    'Duplicate cards, edit prompt text, and keep visual consistency. The gallery uses wrap-based Auto Layout for easy expansion.',
  );

  const grid = createWrapGrid('Prompt Gallery/Grid', CONTENT_WIDTH, GRID * 3);

  const prompts = [
    {
      title: 'Minimal Editorial Portrait',
      description: 'Soft side lighting, neutral backdrop, high-detail skin texture, premium editorial tone.',
    },
    {
      title: 'Fine Dining Signature Plate',
      description: 'Top-down hero dish shot with controlled reflections, cinematic contrast, realistic steam.',
    },
    {
      title: 'Brand Lookbook Streetwear',
      description: 'Urban location, balanced ambient light, product-first framing, magazine-ready composition.',
    },
    {
      title: 'Clean E-commerce Product Set',
      description: 'Center-aligned object lighting, subtle shadow, high sharpness, web catalog consistency.',
    },
    {
      title: 'Luxury Beverage Editorial',
      description: 'Dark graphite scene, mint accent highlights, premium materials, polished reflections.',
    },
    {
      title: 'Restaurant Lifestyle Scene',
      description: 'Authentic table setting, warm practical lights, shallow depth, hospitality campaign mood.',
    },
  ];

  for (const item of prompts) {
    const instance = components.promptCard.createInstance();
    setNamedText(instance, 'Title', item.title);
    setNamedText(instance, 'Description', item.description);
    setNamedText(instance, 'Label', 'Copy prompt');
    grid.appendChild(instance);
  }

  const scaleHint = createTextNode(
    'Scalable pattern: duplicate any prompt card instance and update title + description only.',
    styles.text.caption,
    typography,
    'Scalability Note',
  );

  gallery.appendChild(header);
  gallery.appendChild(grid);
  gallery.appendChild(scaleHint);

  return gallery;
}

function buildVideoSection(styles, typography, components) {
  const videoSection = createAutoLayoutFrame('Section/Video', 'VERTICAL');
  videoSection.layoutAlign = 'STRETCH';
  videoSection.itemSpacing = GRID * 4;

  const header = createSectionHeaderInstance(
    components.sectionHeader,
    'Demo Video',
    'See the workflow in practice',
    'Embed a YouTube walkthrough to show how prompts, generation, and AI editing work end-to-end for production teams.',
  );

  const videoFrame = createAutoLayoutFrame('Video/YouTube Placeholder', 'VERTICAL');
  setFixedSize(videoFrame, CONTENT_WIDTH, 704);
  videoFrame.primaryAxisAlignItems = 'CENTER';
  videoFrame.counterAxisAlignItems = 'CENTER';
  videoFrame.itemSpacing = GRID * 2;
  videoFrame.cornerRadius = 32;
  videoFrame.fillStyleId = styles.paint.darkSurfaceElevated.id;
  videoFrame.strokeStyleId = styles.paint.darkStrokeSubtle.id;
  videoFrame.strokeWeight = 1;
  videoFrame.effects = clone(styles.effect.depthCard.effects);

  const playButton = createAutoLayoutFrame('Play Button', 'HORIZONTAL');
  playButton.primaryAxisAlignItems = 'CENTER';
  playButton.counterAxisAlignItems = 'CENTER';
  setFixedSize(playButton, 88, 88);
  playButton.cornerRadius = 999;
  playButton.fillStyleId = styles.paint.accentGradient.id;
  playButton.effects = clone(styles.effect.depthSoft.effects);

  const playIcon = createTextNode('PLAY', styles.text.labelSOnAccent, typography, 'Play Icon');
  playButton.appendChild(playIcon);

  const placeholderTitle = createTextNode('YouTube video placeholder', styles.text.labelL, typography, 'Video Placeholder Title');
  const placeholderCaption = createTextNode('Paste embed or thumbnail preview here', styles.text.bodySSecondary, typography, 'Video Placeholder Caption');

  videoFrame.appendChild(playButton);
  videoFrame.appendChild(placeholderTitle);
  videoFrame.appendChild(placeholderCaption);

  const caption = createTextNode(
    'This section explains real app flow: prompt input, generation, selective retouching, and final export for campaigns.',
    styles.text.bodyMSecondary,
    typography,
    'Caption',
  );
  setTextWidth(caption, 860);

  videoSection.appendChild(header);
  videoSection.appendChild(videoFrame);
  videoSection.appendChild(caption);

  return videoSection;
}

function buildAppSection(styles, typography, components) {
  const appSection = createAutoLayoutFrame('Section/App', 'VERTICAL');
  appSection.layoutAlign = 'STRETCH';
  appSection.itemSpacing = GRID * 4;

  const panel = createAutoLayoutFrame('App/Panel', 'HORIZONTAL');
  panel.layoutAlign = 'STRETCH';
  panel.primaryAxisAlignItems = 'SPACE_BETWEEN';
  panel.counterAxisAlignItems = 'CENTER';
  panel.itemSpacing = GRID * 8;
  panel.paddingLeft = GRID * 7;
  panel.paddingRight = GRID * 7;
  panel.paddingTop = GRID * 7;
  panel.paddingBottom = GRID * 7;
  panel.cornerRadius = 32;
  panel.fillStyleId = styles.paint.darkSurfaceBase.id;
  panel.strokeStyleId = styles.paint.darkStrokeSubtle.id;
  panel.strokeWeight = 1;
  panel.effects = clone(styles.effect.depthCard.effects);

  const left = createAutoLayoutFrame('App/Content', 'VERTICAL');
  left.itemSpacing = GRID * 3;
  setFixedWidthAutoHeight(left, 560);

  const title = createTextNode('Create professional visuals directly on iPhone.', styles.text.headingH2, typography, 'Title');
  setTextWidth(title, 560);

  const description = createTextNode(
    'Fast AI generation and editing for teams that need high-quality images without heavy desktop workflows.',
    styles.text.bodyMSecondary,
    typography,
    'Description',
  );
  setTextWidth(description, 540);

  const badge = components.appStoreBadge.createInstance();

  const iosNote = createTextNode('iOS-focused experience with premium output quality.', styles.text.caption, typography, 'iOS Note');

  left.appendChild(title);
  left.appendChild(description);
  left.appendChild(badge);
  left.appendChild(iosNote);

  const right = createAutoLayoutFrame('App/Visual', 'VERTICAL');
  right.primaryAxisAlignItems = 'CENTER';
  right.counterAxisAlignItems = 'CENTER';
  right.itemSpacing = GRID * 2;
  setFixedSize(right, 440, 312);
  right.cornerRadius = 24;
  right.fillStyleId = styles.paint.darkBgCanvas.id;
  right.strokeStyleId = styles.paint.darkStrokeStrong.id;
  right.strokeWeight = 1;

  const miniPhone = createAutoLayoutFrame('Mini iPhone Placeholder', 'VERTICAL');
  miniPhone.primaryAxisAlignItems = 'CENTER';
  miniPhone.counterAxisAlignItems = 'CENTER';
  miniPhone.itemSpacing = GRID;
  setFixedSize(miniPhone, 192, 272);
  miniPhone.cornerRadius = 28;
  miniPhone.fillStyleId = styles.paint.darkSurfaceElevated.id;
  miniPhone.strokeStyleId = styles.paint.darkStrokeSubtle.id;
  miniPhone.strokeWeight = 1;

  const miniLabel = createTextNode('iOS UI preview', styles.text.caption, typography, 'Mini Label');
  miniPhone.appendChild(miniLabel);

  right.appendChild(miniPhone);

  panel.appendChild(left);
  panel.appendChild(right);

  appSection.appendChild(panel);

  return appSection;
}

function buildSocialSection(styles, typography, components) {
  const socialSection = createAutoLayoutFrame('Section/Social', 'VERTICAL');
  socialSection.layoutAlign = 'STRETCH';
  socialSection.primaryAxisAlignItems = 'CENTER';
  socialSection.counterAxisAlignItems = 'CENTER';
  socialSection.itemSpacing = GRID * 3;

  const title = createTextNode('Follow product updates', styles.text.headingH3, typography, 'Title');
  const subtitle = createTextNode(
    'Instagram, TikTok, YouTube, X, and LinkedIn',
    styles.text.bodyMSecondary,
    typography,
    'Subtitle',
  );

  const row = createAutoLayoutFrame('Social/Icons', 'HORIZONTAL');
  row.itemSpacing = GRID * 2;
  row.primaryAxisAlignItems = 'CENTER';
  row.counterAxisAlignItems = 'CENTER';

  const platforms = ['IG', 'TT', 'YT', 'X', 'IN'];

  for (const platform of platforms) {
    const icon = components.socialIcon.createInstance();
    setNamedText(icon, 'Icon Label', platform);
    row.appendChild(icon);
  }

  socialSection.appendChild(title);
  socialSection.appendChild(subtitle);
  socialSection.appendChild(row);

  return socialSection;
}

function buildFooterSection(styles, typography, components) {
  const footer = createAutoLayoutFrame('Section/Footer', 'VERTICAL');
  footer.layoutAlign = 'STRETCH';
  footer.itemSpacing = GRID * 3;

  const divider = createAutoLayoutFrame('Footer/Divider', 'HORIZONTAL');
  divider.layoutAlign = 'STRETCH';
  setFixedSize(divider, CONTENT_WIDTH, 1);
  divider.fillStyleId = styles.paint.darkStrokeSubtle.id;

  const row = createAutoLayoutFrame('Footer/Content', 'HORIZONTAL');
  row.layoutAlign = 'STRETCH';
  row.primaryAxisAlignItems = 'SPACE_BETWEEN';
  row.counterAxisAlignItems = 'CENTER';

  const left = createAutoLayoutFrame('Footer/Brand', 'HORIZONTAL');
  left.primaryAxisAlignItems = 'CENTER';
  left.counterAxisAlignItems = 'CENTER';
  left.itemSpacing = GRID * 2;

  const logo = components.logoComponent.createInstance();
  const sentence = createTextNode(
    'Premium AI photography for professionals.',
    styles.text.bodySSecondary,
    typography,
    'Brand Sentence',
  );

  left.appendChild(logo);
  left.appendChild(sentence);

  const right = createTextNode('(c) 20XX Your Brand. All rights reserved.', styles.text.bodySSecondary, typography, 'Copyright');

  row.appendChild(left);
  row.appendChild(right);

  footer.appendChild(divider);
  footer.appendChild(row);

  return footer;
}

function buildLandingPage(page, styles, typography, components) {
  const landing = createAutoLayoutFrame('Landing/Desktop/Dark', 'VERTICAL');
  landing.counterAxisSizingMode = 'FIXED';
  landing.primaryAxisSizingMode = 'AUTO';
  landing.resize(DESKTOP_WIDTH, 10);
  landing.paddingLeft = GRID * 12;
  landing.paddingRight = GRID * 12;
  landing.paddingTop = GRID * 8;
  landing.paddingBottom = GRID * 10;
  landing.itemSpacing = GRID * 14;
  landing.fillStyleId = styles.paint.darkBgCanvas.id;

  const glowMint = figma.createEllipse();
  glowMint.name = 'Background Glow/Mint';
  glowMint.resize(760, 760);
  glowMint.fills = [solidPaint('#A6FFE9', 0.16)];
  glowMint.effects = [
    {
      type: 'LAYER_BLUR',
      radius: 220,
      visible: true,
    },
  ];
  glowMint.layoutPositioning = 'ABSOLUTE';
  glowMint.x = 880;
  glowMint.y = -280;

  const glowCyan = figma.createEllipse();
  glowCyan.name = 'Background Glow/Cyan';
  glowCyan.resize(620, 620);
  glowCyan.fills = [solidPaint('#7EEAF8', 0.12)];
  glowCyan.effects = [
    {
      type: 'LAYER_BLUR',
      radius: 190,
      visible: true,
    },
  ];
  glowCyan.layoutPositioning = 'ABSOLUTE';
  glowCyan.x = -220;
  glowCyan.y = 1020;

  const content = createAutoLayoutFrame('Landing/Content', 'VERTICAL');
  content.layoutAlign = 'STRETCH';
  content.itemSpacing = GRID * 14;

  content.appendChild(buildHeroSection(styles, typography, components));
  content.appendChild(buildFeaturesSection(styles, components));
  content.appendChild(buildPromptGallerySection(styles, typography, components));
  content.appendChild(buildVideoSection(styles, typography, components));
  content.appendChild(buildAppSection(styles, typography, components));
  content.appendChild(buildSocialSection(styles, typography, components));
  content.appendChild(buildFooterSection(styles, typography, components));

  landing.appendChild(glowMint);
  landing.appendChild(glowCyan);
  landing.appendChild(content);

  page.appendChild(landing);

  return landing;
}

async function main() {
  if (typeof figma.loadAllPagesAsync === 'function') {
    try {
      await figma.loadAllPagesAsync();
    } catch (_error) {
      // Older plugin runtimes may not support this or may not need it.
    }
  }

  const typography = await resolveTypography();
  const styles = createStyles(typography);

  const componentsPage = createUniquePage('Components');
  figma.currentPage = componentsPage;
  const components = buildComponentsPage(componentsPage, styles, typography);

  const landingPage = createUniquePage('Landing');
  figma.currentPage = landingPage;
  const landingFrame = buildLandingPage(landingPage, styles, typography, components);

  figma.currentPage = landingPage;
  figma.viewport.scrollAndZoomIntoView([landingFrame]);

  figma.notify('Landing + components generated. Replace logo placeholder with your provided logo asset.');
  figma.closePlugin(
    `Generated pages: "${landingPage.name}" and "${componentsPage.name}" with reusable Auto Layout components.`,
  );
}

main().catch((error) => {
  const message = error instanceof Error ? error.message : String(error);
  const stackLine = error instanceof Error && error.stack
    ? error.stack.split('\n')[1] || ''
    : '';
  const suffix = stackLine ? ` (${stackLine.trim()})` : '';
  figma.closePlugin(`Plugin failed: ${message}${suffix}`);
});
