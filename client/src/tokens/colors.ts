/** Figma 提取的颜色 Design Tokens — 禁止修改 */

// 中性色
export const NeutralColors = {
  ExtraLightFill: '#FAFAFC',
  White: '#FFFFFF',
  LighterFill: '#F5F6FA',
  IMClicHover: '#D7D7D9',
  BaseBorder: '#E3E3E4',
  LightFill: '#EDEDF0',
  BasicBlack: '#000311',
} as const;

// 文字颜色
export const FontColors = {
  BasicBlack: '#000311',
  PrimaryText: '#272933',
  SecondaryText: '#848691',
  RegularText: '#50525C',
  PlaceholderText: '#B7B9C1',
  BlankFill: '#FFFFFF',
} as const;

// 品牌蓝色
export const BrandBlue = {
  Normal: '#1677FF',
  Hover: '#69B1FF',
  Disabled: '#9ED0FF',
  Background: '#CCE8FF',
} as const;

// 辅助色
export const AccentColors = {
  Yellow: '#FFD45E',
  YellowLight: '#FFE387',
  PurpleHover: '#C3ABFF',
  PurpleBg: '#EBE0FF',
  Magenta: '#FF266F',
  Green: '#32C95A',
  GreenBg: '#E1FCE4',
  OrangeDisabled: '#FFC88C',
  Violet: '#FEADFF',
  CyanDisabled: '#A8F7EF',
  DangerRed: '#FF264A',
} as const;

// 卡片背景（键名与数据库 cardColor 值一致，小写开头）
export const CardColors = {
  purple: '#EBE0FF',
  green: '#E1FCE4',
  blue: '#CCE8FF',
  pinkGradient:
    'linear-gradient(90deg, rgba(255,201,212,0.6) 0%, rgba(255,201,212,0.6) 100%), linear-gradient(90deg, #FFFFFF 0%, #FFFFFF 100%)',
  yellowGradient:
    'linear-gradient(90deg, rgba(255,241,184,0.6) 0%, rgba(255,241,184,0.6) 100%), linear-gradient(90deg, #FFFFFF 0%, #FFFFFF 100%)',
  orangeGradient:
    'linear-gradient(90deg, rgba(255,222,184,0.6) 0%, rgba(255,222,184,0.6) 100%), linear-gradient(90deg, #FFFFFF 0%, #FFFFFF 100%)',
} as const;

// 卡片后色条
export const BackBarColors = {
  Orange: '#FFC88C',
  Blue: '#9ED0FF',
  Yellow: '#FFE387',
  Violet: '#FEADFF',
  Cyan: '#A8F7EF',
} as const;
