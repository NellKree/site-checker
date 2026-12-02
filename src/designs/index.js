import Minimal from './Minimal/index.jsx'
import Desktop from './Desktop/index.jsx'

export const designs = [
  { id: 'minimal', number: '01', name: 'Minimal', type: 'Product First', description: 'Форма проверки и компактный сравнительный отчёт.', Component: Minimal },
  { id: 'desktop', number: '03', name: 'Desktop OS', type: 'Desktop OS', description: 'Рабочее окно с ярлыками проверки, отчёта и аудита.', Component: Desktop },
]
