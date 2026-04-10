export type ColorSpace = "p3" | "srgb";
export type ContrastModel = "apca" | "wcag";
export type SearchDirection = "auto" | "darker" | "lighter";
export type CssFormat = "figma-p3" | "hex" | "oklch" | "p3" | "rgb";

export type ApcachColor = {
  alpha: number;
  chroma: number;
  colorSpace: ColorSpace;
  contrastConfig: ContrastConfig;
  hue: number;
  lightness: number;
};

export type ContrastConfig = {
  bgColor: "apcach" | string;
  contrastModel: ContrastModel;
  cr: number;
  fgColor: "apcach" | string;
  searchDirection: SearchDirection;
};

export type MaxChromaFn = (
  contrastConfig: ContrastConfig,
  hue: number,
  alpha: number,
  colorSpace: ColorSpace,
) => ApcachColor;

export function apcach(
  contrast: ContrastConfig | number,
  chroma: MaxChromaFn | number,
  hue: number,
  alpha?: number,
  colorSpace?: ColorSpace,
): ApcachColor;

export function apcachToCss(color: ApcachColor, format: CssFormat): string;

export function calcContrast(
  fgColor: string,
  bgColor: string,
  contrastModel?: ContrastModel,
  colorSpace?: ColorSpace,
): number;

export function crTo(
  bgColor: string,
  cr: number,
  contrastModel?: ContrastModel,
  searchDirection?: SearchDirection,
): ContrastConfig;

export function crToBg(
  bgColor: string,
  cr: number,
  contrastModel?: ContrastModel,
  searchDirection?: SearchDirection,
): ContrastConfig;

export function crToBgBlack(
  cr: number,
  contrastModel?: ContrastModel,
  searchDirection?: SearchDirection,
): ContrastConfig;

export function crToBgWhite(
  cr: number,
  contrastModel?: ContrastModel,
  searchDirection?: SearchDirection,
): ContrastConfig;

export function crToFg(
  fgColor: string,
  cr: number,
  contrastModel?: ContrastModel,
  searchDirection?: SearchDirection,
): ContrastConfig;

export function crToFgBlack(
  cr: number,
  contrastModel?: ContrastModel,
  searchDirection?: SearchDirection,
): ContrastConfig;

export function crToFgWhite(
  cr: number,
  contrastModel?: ContrastModel,
  searchDirection?: SearchDirection,
): ContrastConfig;

export function cssToApcach(
  color: string,
  antagonist: { bg: string } | { fg: string },
  colorSpace?: ColorSpace,
  contrastModel?: ContrastModel,
): ApcachColor;

export function inColorSpace(
  color: ApcachColor | string,
  colorSpace?: ColorSpace,
): boolean;

export function maxChroma(chromaCap?: number): MaxChromaFn;

export function setChroma(
  color: ApcachColor,
  chroma: ((c: number) => number) | number,
): ApcachColor;

export function setContrast(
  color: ApcachColor,
  contrast: ((cr: number) => number) | number,
): ApcachColor;

export function setHue(
  color: ApcachColor,
  hue: ((h: number) => number) | number,
): ApcachColor;
