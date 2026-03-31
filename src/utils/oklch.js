// OKLCH Color Science Utilities
// Reference: https://www.w3.org/TR/css-color-4/#ok-lab

/**
 * Convert hex to RGB [0-1]
 */
export function hexToRgb(hex) {
  const h = hex.replace('#', '')
  return [
    parseInt(h.substring(0, 2), 16) / 255,
    parseInt(h.substring(2, 4), 16) / 255,
    parseInt(h.substring(4, 6), 16) / 255,
  ]
}

/**
 * Convert RGB [0-1] to hex
 */
export function rgbToHex(r, g, b) {
  const toHex = (c) => {
    const v = Math.round(Math.max(0, Math.min(1, c)) * 255)
    return v.toString(16).padStart(2, '0')
  }
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`
}

/**
 * Linear RGB to sRGB gamma
 */
function linearToSrgb(c) {
  return c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055
}

/**
 * sRGB gamma to linear RGB
 */
function srgbToLinear(c) {
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
}

/**
 * Convert sRGB [0-1] to OKLab
 */
export function srgbToOklab(r, g, b) {
  const lr = srgbToLinear(r)
  const lg = srgbToLinear(g)
  const lb = srgbToLinear(b)

  const l_ = 0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb
  const m_ = 0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb
  const s_ = 0.0883024619 * lr + 0.2220049494 * lg + 0.6396926058 * lb

  const l = Math.cbrt(l_)
  const m = Math.cbrt(m_)
  const s = Math.cbrt(s_)

  return [
    0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s,
  ]
}

/**
 * Convert OKLab to sRGB [0-1]
 */
export function oklabToSrgb(L, a, b) {
  const l = L + 0.3963377774 * a + 0.2158037573 * b
  const m = L - 0.1055613458 * a - 0.0638541728 * b
  const s = L - 0.0894841775 * a - 1.2914855480 * b

  const l3 = l * l * l
  const m3 = m * m * m
  const s3 = s * s * s

  return [
    linearToSrgb(+4.0767416621 * l3 - 3.3077115913 * m3 + 0.2309699292 * s3),
    linearToSrgb(-1.2684380046 * l3 + 2.6097574011 * m3 - 0.3413193965 * s3),
    linearToSrgb(-0.0041960863 * l3 - 0.7034186147 * m3 + 1.7076147010 * s3),
  ]
}

/**
 * Convert OKLab to OKLCH
 */
export function oklabToOklch(L, a, b) {
  const C = Math.sqrt(a * a + b * b)
  let H = (Math.atan2(b, a) * 180) / Math.PI
  if (H < 0) H += 360
  return [L, C, H]
}

/**
 * Convert OKLCH to OKLab
 */
export function oklchToOklab(L, C, H) {
  const hRad = (H * Math.PI) / 180
  return [L, C * Math.cos(hRad), C * Math.sin(hRad)]
}

/**
 * Convert hex color to OKLCH
 */
export function hexToOklch(hex) {
  const [r, g, b] = hexToRgb(hex)
  const [L, a, bVal] = srgbToOklab(r, g, b)
  return oklabToOklch(L, a, bVal)
}

/**
 * Convert OKLCH to hex
 */
export function oklchToHex(L, C, H) {
  const [labL, a, b] = oklchToOklab(L, C, H)
  const [r, g, bVal] = oklabToSrgb(labL, a, b)
  return rgbToHex(r, g, bVal)
}

/**
 * Check if OKLCH values produce a valid sRGB color
 */
export function isInGamut(L, C, H) {
  const [labL, a, b] = oklchToOklab(L, C, H)
  const [r, g, bVal] = oklabToSrgb(labL, a, b)
  return r >= -0.001 && r <= 1.001 && g >= -0.001 && g <= 1.001 && bVal >= -0.001 && bVal <= 1.001
}

/**
 * Clamp chroma to stay within sRGB gamut
 */
export function clampChroma(L, C, H) {
  if (isInGamut(L, C, H)) return C
  let lo = 0, hi = C
  for (let i = 0; i < 32; i++) {
    const mid = (lo + hi) / 2
    if (isInGamut(L, mid, H)) lo = mid
    else hi = mid
  }
  return lo
}

/**
 * Generate a perceptually uniform color scale from a base color
 * Returns 11 steps: 50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950
 */
export function generateScale(baseHex) {
  const [, , H] = hexToOklch(baseHex)
  
  // Lightness targets for each step (perceptually uniform)
  const steps = [
    { name: '50',  L: 0.97 },
    { name: '100', L: 0.93 },
    { name: '200', L: 0.87 },
    { name: '300', L: 0.79 },
    { name: '400', L: 0.70 },
    { name: '500', L: 0.60 },
    { name: '600', L: 0.50 },
    { name: '700', L: 0.42 },
    { name: '800', L: 0.34 },
    { name: '900', L: 0.27 },
    { name: '950', L: 0.20 },
  ]

  return steps.map(({ name, L }) => {
    // Chroma peaks at mid-lightness, drops at extremes
    const chromaCurve = Math.sin(L * Math.PI) * 0.8
    const maxC = clampChroma(L, 0.4 * chromaCurve, H)
    const C = maxC
    const hex = oklchToHex(L, C, H)
    return {
      name,
      L: Math.round(L * 1000) / 1000,
      C: Math.round(C * 1000) / 1000,
      H: Math.round(H * 10) / 10,
      hex,
    }
  })
}

/**
 * WCAG 2.1 relative luminance from sRGB [0-1]
 */
export function relativeLuminance(r, g, b) {
  const lr = srgbToLinear(r)
  const lg = srgbToLinear(g)
  const lb = srgbToLinear(b)
  return 0.2126 * lr + 0.7152 * lg + 0.0722 * lb
}

/**
 * WCAG contrast ratio between two hex colors
 */
export function contrastRatio(hex1, hex2) {
  const [r1, g1, b1] = hexToRgb(hex1)
  const [r2, g2, b2] = hexToRgb(hex2)
  const l1 = relativeLuminance(r1, g1, b1)
  const l2 = relativeLuminance(r2, g2, b2)
  const lighter = Math.max(l1, l2)
  const darker = Math.min(l1, l2)
  return (lighter + 0.05) / (darker + 0.05)
}

/**
 * WCAG level from contrast ratio
 */
export function wcagLevel(ratio) {
  if (ratio >= 7) return 'AAA'
  if (ratio >= 4.5) return 'AA'
  if (ratio >= 3) return 'AA Large'
  return 'Fail'
}

/**
 * Generate CSS custom properties from a scale
 */
export function scaleToCss(name, scale) {
  const lines = scale.map(s => `  --${name}-${s.name}: ${s.hex};`)
  return `:root {\n${lines.join('\n')}\n}`
}

/**
 * Generate Tailwind config from a scale
 */
export function scaleToTailwind(name, scale) {
  const entries = scale.map(s => `        '${s.name}': '${s.hex}',`)
  return `// tailwind.config.js\nmodule.exports = {\n  theme: {\n    extend: {\n      colors: {\n        '${name}': {\n${entries.join('\n')}\n        },\n      },\n    },\n  },\n}`
}

/**
 * Generate OKLCH CSS from a scale
 */
export function scaleToOklchCss(name, scale) {
  const lines = scale.map(s => `  --${name}-${s.name}: oklch(${s.L} ${s.C} ${s.H});`)
  return `:root {\n${lines.join('\n')}\n}`
}
