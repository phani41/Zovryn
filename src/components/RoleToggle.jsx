function RoleToggle({ role, setRole }) {
  return (
    <div className="grid w-full grid-cols-2 rounded-xl border border-slate-200 bg-slate-50 p-1 text-sm dark:border-slate-700 dark:bg-slate-800 sm:inline-flex sm:w-auto">
      {['viewer', 'admin'].map((item) => (
        <button
          key={item}
          onClick={() => setRole(item)}
          className={`rounded-lg px-4 py-1.5 font-medium capitalize transition ${
            role === item
              ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
              : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  )
}

export default RoleToggle
