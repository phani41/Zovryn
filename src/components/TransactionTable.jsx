const CURRENCY = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })

function SortIcon({ active, dir }) {
  return (
    <span className="ml-1 inline-flex flex-col text-[9px] leading-none">
      <span className={active && dir === 'asc' ? 'text-slate-800 dark:text-white' : 'text-slate-300 dark:text-slate-600'}>▲</span>
      <span className={active && dir === 'desc' ? 'text-slate-800 dark:text-white' : 'text-slate-300 dark:text-slate-600'}>▼</span>
    </span>
  )
}

function TransactionTable({
  role, search, setSearch, typeFilter, setTypeFilter,
  form, setForm, filteredTransactions,
  handleSubmit, handleEdit, handleDelete,
  sortKey, sortDir, onSort,
}) {
  return (
    <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
      {/* Header row */}
      <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <h2 className="text-base font-semibold text-slate-800 dark:text-white">
          Transactions
          <span className="ml-2 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-500 dark:bg-slate-800 dark:text-slate-400">
            {filteredTransactions.length}
          </span>
        </h2>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search category or type…"
            aria-label="Search transactions"
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 placeholder-slate-400 outline-none focus:border-slate-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder-slate-500 dark:focus:border-slate-500"
          />
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 outline-none focus:border-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>
      </div>

      {/* Admin form */}
      {role === 'admin' && (
        <form onSubmit={handleSubmit} className="mb-5 grid gap-2 rounded-xl border border-slate-100 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800 sm:grid-cols-2 lg:grid-cols-6">
          <input
            type="date"
            required
            value={form.date}
            onChange={(e) => setForm((c) => ({ ...c, date: e.target.value }))}
            className="rounded-lg border border-slate-200 bg-white px-2 py-2 text-sm text-slate-800 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
          />
          <input
            type="number"
            required
            min="1"
            value={form.amount}
            onChange={(e) => setForm((c) => ({ ...c, amount: e.target.value }))}
            placeholder="Amount"
            className="rounded-lg border border-slate-200 bg-white px-2 py-2 text-sm text-slate-800 placeholder-slate-400 dark:border-slate-600 dark:bg-slate-700 dark:text-white dark:placeholder-slate-500"
          />
          <input
            required
            value={form.category}
            onChange={(e) => setForm((c) => ({ ...c, category: e.target.value }))}
            placeholder="Category"
            className="rounded-lg border border-slate-200 bg-white px-2 py-2 text-sm text-slate-800 placeholder-slate-400 dark:border-slate-600 dark:bg-slate-700 dark:text-white dark:placeholder-slate-500"
          />
          <select
            value={form.type}
            onChange={(e) => setForm((c) => ({ ...c, type: e.target.value }))}
            className="rounded-lg border border-slate-200 bg-white px-2 py-2 text-sm text-slate-800 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
          >
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <button type="submit" className="rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200 sm:col-span-1 lg:col-span-1">
            {form.id ? 'Update' : 'Add'}
          </button>
          {form.id && (
            <button
              type="button"
              onClick={() => setForm({ id: null, date: '', amount: '', category: '', type: 'expense' })}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700 sm:col-span-1 lg:col-span-1"
            >
              Cancel
            </button>
          )}
        </form>
      )}

      {/* Mobile cards */}
      <div className="space-y-2 md:hidden">
        {filteredTransactions.length === 0 ? (
          <div className="rounded-xl border border-slate-100 bg-slate-50 px-3 py-8 text-center text-sm text-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-500">
            No transactions match your filters.
          </div>
        ) : (
          filteredTransactions.map((t) => (
            <article key={t.id} className="rounded-xl border border-slate-100 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{t.category}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{t.date}</p>
                </div>
                <p className={`text-sm font-semibold ${t.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                  {t.type === 'income' ? '+' : '-'}{CURRENCY.format(t.amount)}
                </p>
              </div>
              <div className="mt-2 flex items-center justify-between">
                <span className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
                  t.type === 'income'
                    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                    : 'bg-rose-50 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400'
                }`}>
                  {t.type}
                </span>
                {role === 'admin' && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(t)}
                      className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(t.id)}
                      className="rounded-lg border border-rose-100 bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-600 transition hover:bg-rose-100 dark:border-rose-900/40 dark:bg-rose-900/20 dark:text-rose-400 dark:hover:bg-rose-900/30"
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>
            </article>
          ))
        )}
      </div>

      {/* Table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-800">
              <th className="px-3 py-2.5 text-xs font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
                <button onClick={() => onSort('date')} className="inline-flex items-center gap-0.5 hover:text-slate-700 dark:hover:text-slate-300">
                  Date <SortIcon active={sortKey === 'date'} dir={sortDir} />
                </button>
              </th>
              <th className="px-3 py-2.5 text-xs font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
                <button onClick={() => onSort('amount')} className="inline-flex items-center gap-0.5 hover:text-slate-700 dark:hover:text-slate-300">
                  Amount <SortIcon active={sortKey === 'amount'} dir={sortDir} />
                </button>
              </th>
              <th className="px-3 py-2.5 text-xs font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">Category</th>
              <th className="px-3 py-2.5 text-xs font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">Type</th>
              {role === 'admin' && <th className="px-3 py-2.5 text-xs font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.length === 0 ? (
              <tr>
                <td colSpan={role === 'admin' ? 5 : 4} className="px-3 py-12 text-center text-sm text-slate-400 dark:text-slate-500">
                  No transactions match your filters.
                </td>
              </tr>
            ) : (
              filteredTransactions.map((t) => (
                <tr key={t.id} className="border-b border-slate-50 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/50">
                  <td className="px-3 py-3 text-slate-600 dark:text-slate-400">{t.date}</td>
                  <td className={`px-3 py-3 font-semibold ${t.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                    {t.type === 'income' ? '+' : '-'}{CURRENCY.format(t.amount)}
                  </td>
                  <td className="px-3 py-3 text-slate-700 dark:text-slate-300">{t.category}</td>
                  <td className="px-3 py-3">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
                      t.type === 'income'
                        ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                        : 'bg-rose-50 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400'
                    }`}>
                      {t.type}
                    </span>
                  </td>
                  {role === 'admin' && (
                    <td className="px-3 py-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(t)}
                          className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(t.id)}
                          className="rounded-lg border border-rose-100 bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-600 transition hover:bg-rose-100 dark:border-rose-900/40 dark:bg-rose-900/20 dark:text-rose-400 dark:hover:bg-rose-900/30"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default TransactionTable
