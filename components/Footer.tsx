import Container from "./Container";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200 py-10 dark:border-zinc-800">
      <Container>
        <div className="flex flex-col items-center gap-2 text-sm text-zinc-500 sm:flex-row sm:justify-between dark:text-zinc-500">
          <p>© {year} Karen Sixto. Todos los derechos reservados.</p>
          <a href="#top" className="hover:text-zinc-950 dark:hover:text-zinc-50">
            Volver arriba ↑
          </a>
        </div>
      </Container>
    </footer>
  );
}
