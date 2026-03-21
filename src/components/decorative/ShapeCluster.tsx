interface ShapeClusterProps {
  variant?: "hero" | "about" | "contact";
}

export default function ShapeCluster({ variant = "hero" }: ShapeClusterProps) {
  if (variant === "hero") {
    return (
      <>
        <div
          className="absolute -top-10 -right-10 w-56 h-56 rounded-full bg-primary-500 opacity-90"
          aria-hidden="true"
        />
        <div
          className="absolute top-20 -right-16 w-40 h-40 rounded-full bg-primary-200 opacity-70"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-6 -left-8 w-36 h-36 rounded-2xl bg-primary-100 rotate-12 opacity-80"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-4 right-10 w-20 h-20 rounded-full bg-primary-300 opacity-60"
          aria-hidden="true"
        />
      </>
    );
  }

  if (variant === "contact") {
    return (
      <>
        <div
          className="absolute -top-6 -left-6 w-32 h-32 rounded-full bg-primary-100 opacity-60"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-10 -right-4 w-24 h-24 rounded-2xl bg-primary-200 rotate-6 opacity-50"
          aria-hidden="true"
        />
      </>
    );
  }

  return null;
}
