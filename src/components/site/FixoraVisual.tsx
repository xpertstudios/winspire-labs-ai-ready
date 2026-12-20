export const fixoraScreens = {
  home: {
    src: "/media/fixora/home.jpg",
    alt: "Fixora home screen with search, first-booking offer and service categories",
  },
  detail: {
    src: "/media/fixora/detail.jpg",
    alt: "Fixora Deep Home Cleaning service detail with provider and Book Service button",
  },
  book: {
    src: "/media/fixora/book.jpg",
    alt: "Fixora date and time selection screen with calendar and time slots",
  },
  bookings: {
    src: "/media/fixora/bookings.jpg",
    alt: "Fixora My Bookings screen showing an upcoming cleaning appointment",
  },
};

export function Phone({
  src,
  alt,
  label,
  className = "",
  eager = false,
}: {
  src: string;
  alt: string;
  label?: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <figure className={`relative ${className}`}>
      <div className="overflow-hidden rounded-[1.6rem] border border-ink-border bg-black p-1.5 shadow-2xl">
        <img
          src={src}
          alt={alt}
          width={780}
          height={1688}
          loading={eager ? "eager" : "lazy"}
          className="block aspect-[390/844] w-full rounded-[1.25rem] object-cover object-top"
        />
      </div>
      {label ? (
        <figcaption className="mt-3 text-center font-mono text-[0.55rem] uppercase tracking-[0.14em] text-ink-muted">
          {label}
        </figcaption>
      ) : null}
    </figure>
  );
}

/** Layered three-phone composition of real Fixora screenshots. */
export function FixoraPhones({ eager = false }: { eager?: boolean }) {
  return (
    <div className="mx-auto flex w-full max-w-md items-center justify-center pt-4">
      <Phone {...fixoraScreens.book} eager={eager} className="w-[30%] translate-x-4 opacity-80" />
      <Phone
        {...fixoraScreens.home}
        eager={eager}
        className="z-10 w-[36%] -translate-y-3 transition-transform duration-700 group-hover:-translate-y-5"
      />
      <Phone
        {...fixoraScreens.bookings}
        eager={eager}
        className="w-[30%] -translate-x-4 opacity-80"
      />
    </div>
  );
}
