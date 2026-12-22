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

export const ListProducts = () => {
  return (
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
  );
};
