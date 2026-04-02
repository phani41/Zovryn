const CURRENCY = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

const cards = [
  {
    key: 'balance',
    label: 'Total Balance',
    icon: '💰',
    border: 'border-emerald-100 dark:border-emerald-900/40',
    bg: 'bg-white dark:bg-emerald-900/20',
    text: 'text-slate-900 dark:text-emerald-300',
    sub: 'text-slate-500 dark:text-emerald-400/70',
  },
  {
    key: 'income',
    label: 'Income',
    icon: '📈',
    border: 'border-sky-100 dark:border-sky-900/40',
    bg: 'bg-white dark:bg-sky-900/20',
    text: 'text-slate-900 dark:text-sky-300',
    sub: 'text-slate-500 dark:text-sky-400/70',
  },
  {
    key: 'expenses',
    label: 'Expenses',
    icon: '📉',
    border: 'border-rose-100 dark:border-rose-900/40',
    bg: 'bg-white dark:bg-rose-900/20',
    text: 'text-slate-900 dark:text-rose-300',
    sub: 'text-slate-500 dark:text-rose-400/70',
  },
]

function DashboardCards({ totals }) {
  return (
    <section className="mb-8 grid gap-4 md:grid-cols-3">
      {cards.map(({ key, label, icon, border, bg, text, sub }) => (
        <article key={key} className={`rounded-2xl border p-4 shadow-sm shadow-slate-200/40 transition-colors duration-200 dark:shadow-black/20 ${border} ${bg}`}>
          <div className="flex items-center justify-between">
            <p className={`text-sm font-medium ${sub}`}>{label}</p>
            <span className="text-xl">{icon}</span>
          </div>
          <p className={`mt-2 text-3xl font-semibold ${text}`}>{CURRENCY.format(totals[key])}</p>
        </article>
      ))}
    </section>
  )
}

export default DashboardCards
