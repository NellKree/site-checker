import { Component } from 'react'

export default class ReportBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error) {
    console.error('Ошибка отображения отчёта', error?.name)
  }

  render() {
    if (this.state.failed) {
      return <section className="report-fallback" id={this.props.id} tabIndex={-1} role="alert">
        <h2>Не удалось отобразить отчёт</h2>
        <p>Запустите проверку ещё раз с помощью формы выше.</p>
      </section>
    }
    return this.props.children
  }
}
