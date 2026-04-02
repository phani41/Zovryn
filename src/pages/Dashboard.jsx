import { useEffect, useMemo, useState } from 'react'
import Charts from '../components/Charts'
import DashboardCards from '../components/DashboardCards'
import RoleToggle from '../components/RoleToggle'
import TransactionTable from '../components/TransactionTable'
import transactionsSeed from '../data/transactions'

const CURRENCY = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
const STORAGE_KEY = 'finance_transactions'

function loadTransactions() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : transactionsSeed
  } catch {
    return transactionsSeed
  }
}

function exportCSV(transactions) {
  const header = 'Date,Amount,Category,Type'
  const rows = transactions.map((t) => `${t.date},${t.amount},${t.category},${t.type}`)
  const blob = new Blob([[header, ...rows].join('\n')], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'transactions.csv'
  a.click()
  URL.revokeObjectURL(url)
}

function Dashboard() {
  const [role, setRole] = useState('viewer')
  const [transactions, setTransactions] = useState(loadTransactions)
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [sortKey, setSortKey] = useState('date')
  const [sortDir, setSortDir] = useState('desc')
  const [form, setForm] = useState({ id: null, date: '', amount: '', category: '', type: 'expense' })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions))
  }, [transactions])

  useEffect(() => {
    document.documentElement.classList.add('dark')
  }, [])

  const totals = useMemo(() => {
    const income = transactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0)
    const expenses = transactions.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0)
    return { income, expenses, balance: income - expenses }
  }, [transactions])

  const trendData = useMemo(() => {
    const sorted = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date))
    return sorted.reduce(
      (acc, t) => {
        const next = acc.balance + (t.type === 'income' ? t.amount : -t.amount)
        return {
          balance: next,
          points: [...acc.points, { date: new Date(t.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }), balance: next }],
        }
      },
      { balance: 0, points: [] },
    ).points
  }, [transactions])

  const categoryExpenseData = useMemo(() => {
    const grouped = transactions
      .filter((t) => t.type === 'expense')
      .reduce((acc, t) => { acc[t.category] = (acc[t.category] ?? 0) + t.amount; return acc }, {})
    return Object.entries(grouped).map(([name, value]) => ({ name, value }))
  }, [transactions])

  const filteredTransactions = useMemo(() => {
    const term = search.trim().toLowerCase()
    const list = transactions.filter((t) => {
      const matchesSearch = !term || t.category.toLowerCase().includes(term) || t.type.toLowerCase().includes(term)
      const matchesType = typeFilter === 'all' || t.type === typeFilter
      return matchesSearch && matchesType
    })
    return [...list].sort((a, b) => {
      const av = sortKey === 'amount' ? a.amount : a.date
      const bv = sortKey === 'amount' ? b.amount : b.date
      return sortDir === 'asc' ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1)
    })
  }, [transactions, search, typeFilter, sortKey, sortDir])

  const insights = useMemo(() => {
    const topCategory = [...categoryExpenseData].sort((a, b) => b.value - a.value)[0]
    const monthlyExpenses = transactions
      .filter((t) => t.type === 'expense')
      .reduce((acc, t) => { const m = t.date.slice(0, 7); acc[m] = (acc[m] ?? 0) + t.amount; return acc }, {})
    const months = Object.keys(monthlyExpenses).sort()
    const latest = months.at(-1)
    const previous = months.at(-2)
    const latestVal = latest ? monthlyExpenses[latest] : 0
    const prevVal = previous ? monthlyExpenses[previous] : 0
    const savingsRate = totals.income > 0 ? ((totals.income - totals.expenses) / totals.income) * 100 : 0
    return { topCategory, latest, previous, delta: latestVal - prevVal, latestVal, prevVal, savingsRate }
  }, [transactions, categoryExpenseData, totals])

  const handleSort = (key) => {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    else { setSortKey(key); setSortDir('asc') }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (role !== 'admin') return
    const next = { id: form.id ?? crypto.randomUUID(), date: form.date, amount: Number(form.amount), category: form.category.trim(), type: form.type }
    if (!next.date || !next.amount || !next.category) return
    setTransactions((cur) => form.id ? cur.map((t) => (t.id === form.id ? next : t)) : [next, ...cur])
    setForm({ id: null, date: '', amount: '', category: '', type: 'expense' })
  }

  const handleEdit = (t) => setForm({ id: t.id, date: t.date, amount: t.amount, category: t.category, type: t.type })
  const handleDelete = (id) => setTransactions((cur) => cur.filter((t) => t.id !== id))
  const monthLabel = (ym) => ym ? new Date(ym + '-02').toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : ''

  return (
    <main className="mx-auto min-h-screen w-full max-w-7xl px-3 py-4 sm:px-4 sm:py-6 md:px-8 md:py-10">
      {/* Header */}
      <header className="mb-6 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:mb-8 sm:p-5 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl md:text-3xl">Personal Finance Dashboard</h1>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">Track your income, expenses and savings</p>
        </div>
        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
          <button
            onClick={() => exportCSV(transactions)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 sm:w-auto"
          >
            Export CSV
          </button>
          <RoleToggle role={role} setRole={setRole} />
        </div>
      </header>

      <DashboardCards totals={totals} />

      <Charts trendData={trendData} categoryExpenseData={categoryExpenseData} dark />

      <TransactionTable
        role={role}
        search={search}
        setSearch={setSearch}
        typeFilter={typeFilter}
        setTypeFilter={setTypeFilter}
        form={form}
        setForm={setForm}
        filteredTransactions={filteredTransactions}
        handleSubmit={handleSubmit}
        handleEdit={handleEdit}
        handleDelete={handleDelete}
        sortKey={sortKey}
        sortDir={sortDir}
        onSort={handleSort}
      />

      {/* Insights */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:p-5">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-rose-50 text-sm dark:bg-rose-900/30">🏷️</span>
            Highest Spending Category
          </div>
          {insights.topCategory ? (
            <>
              <p className="mt-3 text-xl font-bold text-slate-900 dark:text-white sm:mt-4 sm:text-2xl">{insights.topCategory.name}</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{CURRENCY.format(insights.topCategory.value)} total spent</p>
            </>
          ) : (
            <p className="mt-4 text-sm text-slate-400">No expense data yet.</p>
          )}
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:p-5">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-50 text-sm dark:bg-amber-900/30">📊</span>
            Monthly Comparison
          </div>
          {insights.previous ? (
            <>
              <p className={`mt-3 text-xl font-bold sm:mt-4 sm:text-2xl ${insights.delta > 0 ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
                {insights.delta >= 0 ? '+' : ''}{CURRENCY.format(insights.delta)}
              </p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {monthLabel(insights.latest)}: {CURRENCY.format(insights.latestVal)} vs {monthLabel(insights.previous)}: {CURRENCY.format(insights.prevVal)}
              </p>
              <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
                {insights.delta > 0 ? '↑ Spending up from last month' : insights.delta < 0 ? '↓ Spending down from last month' : 'No change from last month'}
              </p>
            </>
          ) : (
            <p className="mt-4 text-sm text-slate-400">Need 2+ months of data to compare.</p>
          )}
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:p-5 sm:col-span-2 xl:col-span-1">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 text-sm dark:bg-emerald-900/30">💹</span>
            Savings Rate
          </div>
          {totals.income > 0 ? (
            <>
              <p className={`mt-3 text-xl font-bold sm:mt-4 sm:text-2xl ${insights.savingsRate >= 20 ? 'text-emerald-600 dark:text-emerald-400' : insights.savingsRate >= 0 ? 'text-amber-600 dark:text-amber-400' : 'text-rose-600 dark:text-rose-400'}`}>
                {insights.savingsRate.toFixed(1)}%
              </p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {CURRENCY.format(totals.income - totals.expenses)} saved of {CURRENCY.format(totals.income)}
              </p>
              <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
                {insights.savingsRate >= 20 ? '✅ On track' : insights.savingsRate >= 0 ? '⚠️ Below 20% target' : '🔴 Spending exceeds income'}
              </p>
            </>
          ) : (
            <p className="mt-4 text-sm text-slate-400">No income data yet.</p>
          )}
        </article>
      </section>
    </main>
  )
}

export default Dashboard
