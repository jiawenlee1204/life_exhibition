export function getColorsForStyle(index: number) {
  const colorPalettes = [
    { bg: '#7c3aed', border: '#a855f7', text: '#e9d5ff' }, // 紫色
    { bg: '#be185d', border: '#ec4899', text: '#fce7f3' }, // 粉色
    { bg: '#0369a1', border: '#0ea5e9', text: '#cffafe' }, // 蓝色
    { bg: '#065f46', border: '#10b981', text: '#d1fae5' }, // 绿色
    { bg: '#7c2d12', border: '#ea580c', text: '#ffedd5' }, // 橙色
    { bg: '#4f46e5', border: '#6366f1', text: '#e0e7ff' }, // 靛色
  ]

  return colorPalettes[index % colorPalettes.length]
}

