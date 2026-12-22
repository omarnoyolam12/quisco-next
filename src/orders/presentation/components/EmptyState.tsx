import Image from "next/image";

export const EmptyState = () => {
  return (
    <div className="flex flex-col gap-3 divide-y divide-light-outline-variant lg:flex-1 lg:min-h-0 lg:overflow-y-auto lg:pr-1">
      <div className="flex flex-col items-center text-center gap-3 py-8 px-2">
        <div className="w-28 h-28 rounded-lg bg-light-surface-container-low border border-light-outline-variant overflow-hidden">
          <Image
            src="/images/empty_bag.jpg"
            width={200}
            height={200}
            loading="eager"
            alt="Pedido vacío"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex flex-col gap-1">
          <span className="font-title text-title-md text-light-on-surface">
            Tu pedido está vacío
          </span>
          <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
            Aún no has elegido nada. Toca + en cualquier producto del menú para
            comenzar.
          </p>
        </div>
      </div>
    </div>
  );
};
