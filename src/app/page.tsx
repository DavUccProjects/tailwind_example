export default function Home() {
  return (
    <main className="bg-gray-200 min-h-screen flex items-center justify-center p-4">
      <section className="bg-white rounded-lg p-6 w-full max-w-md shadow">
        <header className="flex justify-between items-center mb-4">
          <span className="text-indigo-400 text-sm">Tue Feb 18 2025</span>
          <time className="text-indigo-400 text-sm">9:31:25 p.m.</time>
        </header>

        <h1 className="text-indigo-900 text-xl font-bold mb-4">List Tailwind</h1>

        <article className="grid grid-cols-7 gap-2 mb-4 text-center text-sm">
          {['s','m','t','w','t','f','s'].map((d, index) => (
            <span key={index} className="text-black font-medium">{d}</span>
          ))}
          {[24,25,26,27,28,29,30].map((n) => (
            <span key={n} className="text-black">{n}</span>
          ))}
        </article>

        <hr className="border-indigo-200 my-4" />

        <ul className="space-y-3">
          <li className="flex gap-2">
            <div className="bg-indigo-100 rounded-lg p-3 flex items-center flex-1">
              <div className="w-6 h-6 rounded-full bg-green-500 text-white text-sm flex items-center justify-center mr-3">✓</div>
              <p className="text-indigo-400 line-through">take out the trash</p>
            </div>
            <div className="bg-indigo-100 rounded-lg px-3 py-3 flex items-center justify-center w-24">
              <time className="text-indigo-400 text-sm">9:00 AM</time>
            </div>
          </li>

          <li className="flex gap-2">
            <div className="bg-indigo-100 rounded-lg p-3 flex items-center flex-1">
              <div className="w-6 h-6 rounded-full bg-green-500 text-white text-sm flex items-center justify-center mr-3">✓</div>
              <p className="text-indigo-400 line-through">do homework</p>
            </div>
            <div className="bg-indigo-100 rounded-lg px-3 py-3 flex items-center justify-center w-24">
              <time className="text-indigo-400 text-sm">12:00 PM</time>
            </div>
          </li>

          <li className="flex gap-2">
            <div className="bg-indigo-100 rounded-lg p-3 flex items-center flex-1">
              <div className="w-6 h-6 rounded-full border-2 border-indigo-200 mr-3" />
              <p className="text-indigo-400">go to grocery store</p>
            </div>
            <div className="bg-indigo-100 rounded-lg px-3 py-3 flex items-center justify-center w-24">
              <time className="text-indigo-400 text-sm">1:00 PM</time>
            </div>
          </li>

          <li className="flex gap-2">
            <div className="bg-indigo-100 rounded-lg p-3 flex items-center flex-1">
              <div className="w-6 h-6 rounded-full border-2 border-indigo-200 mr-3" />
              <p className="text-indigo-400">run 5 kilometers</p>
            </div>
            <div className="bg-indigo-100 rounded-lg px-3 py-3 flex items-center justify-center w-24">
              <time className="text-indigo-400 text-sm">4:20 PM</time>
            </div>
          </li>

          <li className="flex gap-2">
            <div className="bg-indigo-100 rounded-lg p-3 flex items-center flex-1">
              <div className="w-6 h-6 rounded-full border-2 border-indigo-200 mr-3" />
              <p className="text-indigo-400">load the dishwasher</p>
            </div>
            <div className="bg-indigo-100 rounded-lg px-3 py-3 flex items-center justify-center w-24">
              <time className="text-indigo-400 text-sm">9:00 PM</time>
            </div>
          </li>

          <li className="flex gap-2">
            <div className="bg-indigo-100 rounded-lg p-3 flex items-center flex-1">
              <div className="w-6 h-6 rounded-full border-2 border-indigo-200 mr-3" />
              <p className="text-indigo-400">Take out the trash</p>
            </div>
            <div className="bg-indigo-100 rounded-lg px-3 py-3 flex items-center justify-center w-24">
              <time className="text-indigo-400 text-sm">9:00 AM</time>
            </div>
          </li>
        </ul>
      </section>
    </main>
  );
}

/*
Explicación:
- Textos de las tareas, horas y header → `text-indigo-400` para un azul más marcado que el 300.
- Fondos de las tareas → `bg-indigo-100`.
- Bordes de los círculos vacíos → `border-indigo-200`.
- Días de la semana y números del calendario → `text-black`.
- Todo el card mantiene `bg-white`.
*/
