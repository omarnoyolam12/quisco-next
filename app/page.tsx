import { Header } from "@/src/catalog/presentation/components/Header";
import { Categories } from "@/src/catalog/presentation/components/Categories";

const PRODUCTS = [
  {
    id: "nachos-con-queso",
    name: "Nachos con queso",
    description: "Totopos con queso tibio y jalapeños",
    price: 45,
    image: "/images/prod_nachos.jpg",
    imageAlt: "Nachos con queso cheddar y jalapeños",
    available: true,
  },
  {
    id: "esquites-preparados",
    name: "Esquites preparados",
    description: "Con crema, cotija, limón y chile",
    price: 35,
    image: "/images/prod_elote.jpg",
    imageAlt: "Esquites preparados con queso cotija y limón",
    available: true,
  },
  {
    id: "agua-de-horchata",
    name: "Agua de horchata",
    description: "Fresca del día con toque de canela",
    price: 25,
    image: "/images/prod_horchata.jpg",
    imageAlt: "Vaso frío de agua de horchata con canela",
    available: true,
  },
  {
    id: "papas-preparadas",
    name: "Papas preparadas",
    description: "Crujientes con chamoy y limón",
    price: 15,
    image: "/images/prod_papas.jpg",
    imageAlt: "Papas preparadas con chamoy y limón",
    available: true,
  },
  {
    id: "hot-dog-clasico",
    name: "Hot dog clásico",
    description: "Pan tostado, jitomate y jalapeño",
    price: 38,
    image: "/images/prod_hotdog.jpg",
    imageAlt: "Hot dog clásico con jitomate y jalapeño",
    available: true,
  },
  {
    id: "churros-rellenos",
    name: "Churros rellenos",
    description: "Con azúcar, canela y cajeta",
    price: 30,
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrBEndGn-pF1XR5iF6ZillipEtsrO2Ne2sbqp4LogoJXtNmO01WDDgAxn4ZcwPj23-Wpws3_rjcoLaHNBcQSCEsU9sPrXvCTj-L8oOwvRugL-9GOBLhZ5h69_v5faHsj93BQL7IYbOmD6eYVgOYNkiS1-ICKVrWYXz2xy5TuFyeKYjEyFRJJSMNfuncovlY6eZ9d9Apqnmpwb141Plc9m42kB1eFoIjPokQnaFViQbIBxyeO8uc",
    imageAlt: "Churros rellenos con cajeta",
    available: false,
  },
];

export default function Home() {
  return (
    <div className="w-full min-h-screen bg-light-surface flex flex-col lg:flex-row relative pb-24 lg:pb-0">
      {/* Left Area: Top Bar + Catalog */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Shared Desktop Top Bar */}
        <Header />

        <main className="flex-1 w-full max-w-5xl mx-auto px-6 py-6 flex flex-col gap-5">
          {/* Search & Category Toolbar */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            {/* Horizontal Category Chips */}
            <Categories />
          </div>

          {/* Section Header */}
          <div className="flex items-center justify-between">
            <h1 className="font-headline text-headline-lg text-light-on-surface">
              Nuestro menú
            </h1>
            <span className="font-body text-body-md text-light-on-surface-variant tabular-nums">
              {PRODUCTS.length} productos
            </span>
          </div>

          {/* Product Grid */}
          <section
            aria-label="Catálogo de productos"
            className="grid grid-cols-2 md:grid-cols-3 gap-4 items-stretch">
            {PRODUCTS.map((product) =>
              product.available ? (
                <article
                  key={product.id}
                  className="h-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm p-3 flex flex-col justify-between gap-3">
                  <div className="flex flex-col gap-2.5 group">
                    <div className="aspect-square w-full rounded-md bg-light-surface-container-low overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.imageAlt}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                      />
                    </div>
                    <header className="flex flex-col gap-1">
                      <h2 className="font-title text-title-md text-light-on-surface leading-snug">
                        {product.name}
                      </h2>
                      <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                        {product.description}
                      </p>
                    </header>
                  </div>
                  <footer className="flex items-center justify-between gap-2 pt-1">
                    <span className="font-title text-title-md text-light-on-surface tabular-nums">
                      ${product.price.toFixed(2)}
                    </span>
                    <button
                      type="button"
                      aria-label={`Agregar ${product.name}`}
                      className="inline-flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-light-primary-container text-light-on-primary-container border border-light-outline-variant shadow-sm hover:opacity-90 active:scale-95 transition-transform duration-state-change">
                      <span
                        className="material-symbols-outlined text-[20px]"
                        aria-hidden="true">
                        add
                      </span>
                    </button>
                  </footer>
                </article>
              ) : (
                <article
                  key={product.id}
                  className="h-full rounded-lg bg-light-surface-container-low border border-light-outline-variant p-3 flex flex-col justify-between gap-3">
                  <div className="flex flex-col gap-2.5">
                    <div className="relative aspect-square w-full rounded-md bg-light-surface-container overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.imageAlt}
                        className="w-full h-full object-cover grayscale opacity-60"
                      />
                      <span className="absolute top-2 left-2 px-2.5 py-1 rounded-full bg-light-error-container text-light-on-error-container font-label text-label-sm shadow-sm">
                        Agotado
                      </span>
                    </div>
                    <header className="flex flex-col gap-1">
                      <h2 className="font-title text-title-md text-light-on-surface leading-snug">
                        {product.name}
                      </h2>
                      <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                        {product.description}
                      </p>
                    </header>
                  </div>
                  <footer className="flex items-center justify-between gap-2 pt-1">
                    <span className="font-title text-title-md text-light-on-surface-variant tabular-nums">
                      ${product.price.toFixed(2)}
                    </span>
                    <button
                      type="button"
                      disabled
                      aria-label={`${product.name} agotado`}
                      className="inline-flex items-center justify-center w-11 h-11 min-w-11 min-h-11 rounded-full bg-light-surface-container-high text-light-on-surface-variant cursor-not-allowed">
                      <span
                        className="material-symbols-outlined text-[20px]"
                        aria-hidden="true">
                        block
                      </span>
                    </button>
                  </footer>
                </article>
              ),
            )}
          </section>
        </main>
      </div>

      {/* Right: Full-Height Flush-Right Order Details Sidebar */}
      <aside
        id="detalles-pedido"
        aria-label="Detalles del pedido"
        className="w-full lg:w-96 shrink-0 bg-light-surface-container-lowest border-t lg:border-t-0 lg:border-l border-light-outline-variant p-6 flex flex-col justify-between gap-5 lg:h-screen lg:max-h-screen lg:sticky lg:top-0 lg:overflow-hidden">
        <div className="flex flex-col gap-5 lg:flex-1 lg:min-h-0">
          {/* Pickup Info Banner */}
          <div className="rounded-md bg-light-surface-container-low p-3.5 flex items-center justify-between gap-3">
            <div className="flex flex-col gap-0.5">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Recoger en mostrador
              </span>
              <span className="font-title text-title-md text-light-on-surface">
                Kiosko El Sol
              </span>
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm tabular-nums">
              <span
                className="material-symbols-outlined text-[15px]"
                aria-hidden="true">
                schedule
              </span>
              ~10 min
            </span>
          </div>

          {/* Sidebar Header */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                className="material-symbols-outlined text-[20px] text-light-primary"
                aria-hidden="true">
                shopping_bag
              </span>
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Tu pedido
              </h2>
            </div>
          </div>

          {/* Customer Name Input */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="customer-name-input"
              className="font-label text-label-md text-light-on-surface">
              ¿A nombre de quién?
            </label>
            <input
              id="customer-name-input"
              type="text"
              placeholder="Ej. Sofía Ramírez"
              aria-label="Nombre del cliente"
              className="w-full min-h-11 rounded-md bg-light-surface-container-low border border-light-outline-variant px-3.5 py-2 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
            />
          </div>

          {/* Sidebar Empty State */}
          <div className="flex flex-col gap-3 divide-y divide-light-outline-variant lg:flex-1 lg:min-h-0 lg:overflow-y-auto lg:pr-1">
            <div className="flex flex-col items-center text-center gap-3 py-8 px-2">
              <div className="w-28 h-28 rounded-lg bg-light-surface-container-low border border-light-outline-variant overflow-hidden">
                <img
                  src="/images/empty_bag.jpg"
                  alt="Pedido vacío"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-title text-title-md text-light-on-surface">
                  Tu pedido está vacío
                </span>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  Aún no has elegido nada. Toca + en cualquier producto del menú
                  para comenzar.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-4">
          {/* Dashed Receipt Divider */}
          <div className="border-t border-dashed border-light-outline-variant pt-4 flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="font-body text-body-md text-light-on-surface-variant">
                Subtotal
              </span>
              <span className="font-body text-body-md text-light-on-surface tabular-nums">
                $0.00
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-body text-body-md text-light-on-surface-variant">
                Impuestos (IVA 16%)
              </span>
              <span className="font-body text-body-md text-light-on-surface tabular-nums">
                $0.00
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 pt-1">
              <span className="font-headline text-title-lg text-light-on-surface">
                Total
              </span>
              <span className="font-headline text-headline-md text-light-on-surface-variant tabular-nums">
                $0.00
              </span>
            </div>
          </div>

          {/* Sidebar Actions */}
          <div className="flex flex-col gap-2.5">
            <button
              type="button"
              disabled
              className="w-full inline-flex items-center justify-center gap-2 min-h-12 px-5 py-3 rounded-full bg-light-surface-container-high text-light-on-surface-variant cursor-not-allowed transition-colors duration-state-change">
              <span className="font-label text-label-lg">Confirmar pedido</span>
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
