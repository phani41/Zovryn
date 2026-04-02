import { Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const CURRENCY = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
const PIE_COLORS = ['#ca8a04', '#0f766e', '#c2410c', '#1d4ed8', '#be185d', '#7c3aed']

function Charts({ trendData, categoryExpenseData, dark }) {
  const axisColor = dark ? '#64748b' : '#94a3b8'
  const tooltipStyle = dark
    ? { backgroundColor: '#1e293b', border: '1px solid #334155', color: '#f1f5f9', borderRadius: '10px', fontSize: '13px' }
    : { backgroundColor: '#ffffff', border: '1px solid #e2e8f0', color: '#0f172a', borderRadius: '10px', fontSize: '13px', boxShadow: '0 4px 16px rgba(0,0,0,0.08)' }

  return (
    <section className="mb-8 grid gap-4 lg:grid-cols-2">
      <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:p-5">
        <h2 className="mb-4 text-base font-semibold text-slate-800 dark:text-white">Balance Trend</h2>
        {trendData.length === 0 ? (
          <div className="flex h-64 items-center justify-center text-sm text-slate-400">No data to display.</div>
        ) : (
          <div className="h-56 sm:h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <XAxis dataKey="date" fontSize={11} tickLine={false} axisLine={false} tick={{ fill: axisColor }} />
                <YAxis fontSize={11} tickLine={false} axisLine={false} tick={{ fill: axisColor }} />
                <Tooltip formatter={(v) => CURRENCY.format(v)} contentStyle={tooltipStyle} />
                <Line type="monotone" dataKey="balance" stroke="#0f766e" strokeWidth={2.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </article>

      <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:p-5">
        <h2 className="mb-4 text-base font-semibold text-slate-800 dark:text-white">Category Spending</h2>
        {categoryExpenseData.length === 0 ? (
          <div className="flex h-64 items-center justify-center text-sm text-slate-400">No expense data to display.</div>
        ) : (
          <>
            <div className="h-52 sm:h-56">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Tooltip formatter={(v) => CURRENCY.format(v)} contentStyle={tooltipStyle} />
                  <Pie data={categoryExpenseData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} innerRadius={42}>
                    {categoryExpenseData.map((entry, i) => (
                      <Cell key={entry.name} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {categoryExpenseData.map((item, i) => (
                <span key={item.name} className="inline-flex items-center gap-1.5 rounded-full border border-slate-100 bg-slate-50 px-3 py-1 text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
                  <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: PIE_COLORS[i % PIE_COLORS.length] }} />
                  {item.name}
                </span>
              ))}
            </div>
          </>
        )}
      </article>
    </section>
  )
}

export default Charts
