const directions = [
  {
    label: 'Доступно сейчас',
    items: [
      ['Производительность', 'Скорость загрузки и стабильность страницы.'],
      ['Доступность', 'Базовые условия для людей с разными потребностями.'],
      ['SEO', 'Техническая готовность к поисковому продвижению.'],
      ['Техническое качество', 'Соблюдение базовых веб-рекомендаций.'],
    ],
  },
  {
    label: 'В планах',
    items: [
      ['Функциональность', 'Работа форм, кнопок, навигации и основных сценариев.'],
      ['Бизнес-требования', 'Соответствие задачам заказчика и техническому заданию.'],
      ['Юридические требования', 'Наличие документов и согласий на обработку данных.'],
      ['Маркетинг и конверсия', 'Предложение, призывы к действию и путь до заявки.'],
    ],
  },
]

export default function Directions() {
  return <section className="directions" aria-labelledby="directions-title">
    <h2 id="directions-title">Направления проверки</h2>
    <div className="directions-columns">
      {directions.map(({ label, items }) => <section key={label} className="direction-group">
        <h3>{label}</h3>
        <dl>{items.map(([name, description]) => <div key={name}>
          <dt>{name}</dt><dd>{description}</dd>
        </div>)}</dl>
      </section>)}
    </div>
  </section>
}
