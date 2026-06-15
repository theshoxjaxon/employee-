import { useState } from "react";
import CustomerCard from "./CustomerCard";

// ── Data ──────────────────────────────────────────────────────────────────────
const CUSTOMERS = [
  { id:  1, code: "ALFKI", name: "Alfreds Futterkiste",            contact: "Maria Anders",      role: "Sales Representative", city: "Berlin",       country: "Germany"     },
  { id:  2, code: "ANATR", name: "Ana Trujillo Emparedados",       contact: "Ana Trujillo",       role: "Owner",                city: "México D.F.",  country: "Mexico"      },
  { id:  3, code: "ANTON", name: "Antonio Moreno Taquería",        contact: "Antonio Moreno",     role: "Owner",                city: "México D.F.",  country: "Mexico"      },
  { id:  4, code: "AROUT", name: "Around the Horn",                contact: "Thomas Hardy",       role: "Sales Representative", city: "London",       country: "UK"          },
  { id:  5, code: "BERGS", name: "Berglunds snabbköp",             contact: "Christina Berglund", role: "Order Administrator",  city: "Luleå",        country: "Sweden"      },
  { id:  6, code: "BLAUS", name: "Blauer See Delikatessen",        contact: "Hanna Moos",         role: "Sales Representative", city: "Mannheim",     country: "Germany"     },
  { id:  7, code: "BLONP", name: "Blondesddsl père et fils",       contact: "Frédérique Citeaux", role: "Marketing Manager",    city: "Strasbourg",   country: "France"      },
  { id:  8, code: "BOLID", name: "Bólido Comidas preparadas",      contact: "Martín Sommer",      role: "Owner",                city: "Madrid",       country: "Spain"       },
  { id:  9, code: "BONAP", name: "Bon app'",                       contact: "Laurence Lebihan",   role: "Owner",                city: "Marseille",    country: "France"      },
  { id: 10, code: "BOTTM", name: "Bottom-Dollar Markets",          contact: "Elizabeth Lincoln",  role: "Accounting Manager",   city: "Tsawassen",    country: "Canada"      },
  { id: 11, code: "BSBEV", name: "B's Beverages",                  contact: "Victoria Ashworth",  role: "Sales Representative", city: "London",       country: "UK"          },
  { id: 12, code: "CACTU", name: "Cactus Comidas para llevar",     contact: "Patricio Simpson",   role: "Sales Agent",          city: "Buenos Aires", country: "Argentina"   },
  { id: 13, code: "CENTC", name: "Centro comercial Moctezuma",     contact: "Francisco Chang",    role: "Marketing Manager",    city: "México D.F.",  country: "Mexico"      },
  { id: 14, code: "CHOPS", name: "Chop-suey Chinese",              contact: "Yang Wang",          role: "Owner",                city: "Bern",         country: "Switzerland" },
  { id: 15, code: "COMMI", name: "Comércio Mineiro",               contact: "Pedro Afonso",       role: "Sales Associate",      city: "São Paulo",    country: "Brazil"      },
  { id: 16, code: "CONSH", name: "Consolidated Holdings",          contact: "Elizabeth Brown",    role: "Sales Representative", city: "London",       country: "UK"          },
  { id: 17, code: "DRACD", name: "Drachenblut Delikatessen",       contact: "Sven Ottlieb",       role: "Order Administrator",  city: "Aachen",       country: "Germany"     },
  { id: 18, code: "DUMON", name: "Du monde entier",                contact: "Janine Labrune",     role: "Owner",                city: "Nantes",       country: "France"      },
];

const SIDEBAR_ICONS = ["⚙", "⚓", "⌕", "✦", "★", "◈", "✉", "⊞", "▣"];

// ── Component ─────────────────────────────────────────────────────────────────
function CustomerList() {
  // useState — all the interactive state for this page
  const [search,  setSearch]  = useState("");
  const [country, setCountry] = useState("");
  const [city,    setCity]    = useState("");
  const [view,    setView]    = useState("grid"); // "grid" | "list"

  // Derived state — no extra useState needed
  const filtered  = CUSTOMERS.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) &&
    (country === "" || c.country === country) &&
    (city    === "" || c.city    === city)
  );
  const countries = [...new Set(CUSTOMERS.map((c) => c.country))].sort();
  const cities    = [...new Set(CUSTOMERS.map((c) => c.city))].sort();

  return (
    <div className="flex flex-col h-screen overflow-hidden text-sm">

      {/* ── Top Bar ────────────────────────────────────────────────────────── */}
      <header className="flex items-center justify-between bg-[#4C8CBF] px-3 py-1.5 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 bg-white rounded-full flex items-center justify-center">
            <span className="text-[#4C8CBF] text-xs font-black">S</span>
          </div>
          <button className="text-white/80 hover:text-white text-xl">☰</button>
        </div>
        <div className="flex items-center gap-3 text-white">
          <div className="flex items-center gap-1.5 text-sm">
            <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs">A</div>
            <span>admin</span>
          </div>
          <button className="text-white/70 hover:text-white">⎘</button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">

        {/* ── Sidebar ──────────────────────────────────────────────────────── */}
        <aside className="w-9 bg-[#2B3855] flex flex-col items-center pt-1 gap-0.5 shrink-0">
          {SIDEBAR_ICONS.map((icon, i) => (
            <button
              key={i}
              className="w-9 h-8 flex items-center justify-center text-gray-500 hover:text-white hover:bg-white/10 transition-colors"
            >
              {icon}
            </button>
          ))}
        </aside>

        {/* ── Main ─────────────────────────────────────────────────────────── */}
        <main className="flex-1 flex flex-col overflow-hidden bg-white">

          {/* Page title + view toggle */}
          <div className="flex items-center justify-between px-4 py-2 border-b border-gray-200">
            <h1 className="text-xl font-normal text-gray-700">Customers</h1>
            <div className="flex items-center gap-1.5">
              <button className="flex items-center gap-1 text-xs border border-gray-300 px-2.5 py-1 rounded hover:bg-gray-50 text-gray-600">
                ★ Favorite Views ▾
              </button>
              <button
                onClick={() => setView("list")}
                className={`border px-2 py-1 rounded text-base transition-colors
                  ${view === "list" ? "border-blue-400 text-blue-500 bg-blue-50" : "border-gray-300 text-gray-400 hover:bg-gray-50"}`}
              >
                ≡
              </button>
              <button
                onClick={() => setView("grid")}
                className={`border px-2 py-1 rounded text-base transition-colors
                  ${view === "grid" ? "border-blue-400 text-blue-500 bg-blue-50" : "border-gray-300 text-gray-400 hover:bg-gray-50"}`}
              >
                ⊞
              </button>
            </div>
          </div>

          {/* Toolbar — search + actions */}
          <div className="flex items-center gap-1.5 px-4 py-2 border-b border-gray-200">
            <div className="flex items-center border border-gray-300 rounded overflow-hidden">
              <button className="bg-[#4C8CBF] text-white px-2 py-1 text-xs">🔍</button>
              <input
                type="text"
                placeholder="search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="text-xs px-2 py-1 outline-none w-28"
              />
            </div>
            <button className="flex items-center gap-1 text-xs border border-gray-300 px-2.5 py-1 rounded hover:bg-gray-50 text-gray-600 whitespace-nowrap">
              <span className="text-green-500 font-bold">+</span> New Customer
            </button>
            {["📋", "✏️", "📄", "🗑️"].map((icon, i) => (
              <button key={i} className="border border-gray-300 px-1.5 py-1 rounded text-xs hover:bg-gray-50">
                {icon}
              </button>
            ))}
          </div>

          {/* Filters */}
          <div className="flex items-end gap-4 px-4 py-2 bg-gray-50 border-b border-gray-200">
            <div className="flex flex-col gap-0.5">
              <label className="text-xs text-gray-500">Country</label>
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="border border-gray-300 text-xs px-2 py-1 rounded bg-white min-w-28"
              >
                <option value=""></option>
                {countries.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="flex flex-col gap-0.5">
              <label className="text-xs text-gray-500">City</label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="border border-gray-300 text-xs px-2 py-1 rounded bg-white min-w-28"
              >
                <option value=""></option>
                {cities.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="flex flex-col gap-0.5">
              <label className="text-xs text-gray-500">Representatives</label>
              <input type="text" className="border border-gray-300 text-xs px-2 py-1 rounded w-40" />
            </div>
          </div>

          {/* Grid / List view */}
          <div className="flex-1 overflow-auto">
            {filtered.length === 0 ? (
              <p className="text-center text-gray-400 py-16">No customers found.</p>
            ) : view === "grid" ? (
              /* GRID — reusable CustomerCard rendered for each customer via .map() */
              <div className="grid grid-cols-3 border-l border-t border-gray-200">
                {filtered.map((c, i) => (
                  <CustomerCard key={c.id} {...c} index={i} />
                ))}
              </div>
            ) : (
              /* LIST — simple table view */
              <table className="w-full text-xs">
                <thead className="bg-gray-50 border-b border-gray-200 sticky top-0">
                  <tr>
                    {["Code", "Company", "Contact", "Role", "City", "Country"].map((h) => (
                      <th key={h} className="px-4 py-2 text-left font-semibold text-gray-600">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((c) => (
                    <tr key={c.id} className="border-b border-gray-100 hover:bg-blue-50/50 cursor-pointer">
                      <td className="px-4 py-2 text-blue-500 font-medium">{c.code}</td>
                      <td className="px-4 py-2 text-blue-500">{c.name}</td>
                      <td className="px-4 py-2 text-gray-600">{c.contact}</td>
                      <td className="px-4 py-2 text-gray-500">{c.role}</td>
                      <td className="px-4 py-2 text-gray-500">{c.city}</td>
                      <td className="px-4 py-2 text-gray-500">{c.country}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {/* Pagination footer */}
          <div className="flex items-center justify-between px-4 py-1.5 border-t border-gray-200 bg-white shrink-0">
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <select className="border border-gray-300 px-1 py-0.5 rounded bg-white">
                <option>100</option>
                <option>50</option>
                <option>25</option>
              </select>
              {["|◀", "◀", "▶", "▶|", "↻"].map((btn, i) => (
                <button key={i} className="border border-gray-300 px-1.5 py-0.5 rounded hover:bg-gray-50">
                  {btn}
                </button>
              ))}
              <span>Page</span>
              <span className="border border-gray-300 px-2 py-0.5">1</span>
              <span>/ 1</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-gray-500">
              <span>Showing 1 to {filtered.length} of {filtered.length} total records</span>
              <button className="text-blue-400 hover:underline">▼ edit filter</button>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}

export default CustomerList;
