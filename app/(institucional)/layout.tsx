export default function LayoutInstitucional({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className="mx-auto w-[min(calc(100%_-_2rem),72rem)] sm:w-[min(calc(100%_-_4rem),72rem)]">{children}</div>;
}
