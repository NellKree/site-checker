import Minimal from './Minimal/index.jsx'
import Laboratory from './Laboratory/index.jsx'
import Desktop from './Desktop/index.jsx'
import Editorial from './Editorial/index.jsx'
import Experimental from './Experimental/index.jsx'
import Premium from './Premium/index.jsx'

export const designs = [
  { id: 'minimal', number: '01', name: 'Minimal', type: 'Product First', description: 'Чистая типографика и одна задача в центре внимания.', Component: Minimal },
  { id: 'laboratory', number: '02', name: 'Laboratory', type: 'Digital Lab', description: 'Измерения в формате лабораторного протокола.', Component: Laboratory },
  { id: 'desktop', number: '03', name: 'Desktop', type: 'Desktop OS', description: 'Проверка в окне, услуги на рабочем столе.', Component: Desktop },
  { id: 'editorial', number: '04', name: 'Editorial', type: 'Swiss Design', description: 'Крупный набор и строгая редакционная сетка.', Component: Editorial },
  { id: 'experimental', number: '05', name: 'Experimental', type: 'Creative Tech', description: 'Сайт проходит через графическое поле сканирования.', Component: Experimental },
  { id: 'premium', number: '06', name: 'Premium', type: 'Independent Audit', description: 'Спокойная подача в духе бюро экспертизы.', Component: Premium },
]
