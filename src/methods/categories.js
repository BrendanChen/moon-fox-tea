// 商品分類：API 存的是英文代碼，畫面上顯示中文
export const categories = [
  { value: 'black', label: '紅茶', icon: 'bi-cup-hot-fill' },
  { value: 'oolong', label: '烏龍茶', icon: 'bi-cup-hot' },
  { value: 'green', label: '綠茶', icon: 'bi-cup-straw' },
  { value: 'white', label: '白茶', icon: 'bi-snow' },
  { value: 'puer', label: '普洱茶', icon: 'bi-disc' },
  { value: 'herbal', label: '花草茶', icon: 'bi-flower1' },
  { value: 'gift', label: '禮盒', icon: 'bi-gift' },
]

export function categoryLabel(value) {
  const found = categories.find((c) => c.value === value)
  return found ? found.label : value
}
