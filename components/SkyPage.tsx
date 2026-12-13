import Container from "./Container";
import Sky from "./Sky";

interface SkyPageProps {
  children: React.ReactNode;
  /** "top" deja el contenido a 40px del navbar; "center" lo centra en la pantalla */
  align?: "center" | "top";
}

// Fondo de cielo compartido por las páginas interiores
export default function SkyPage({ children, align = "center" }: SkyPageProps) {
  const top = align === "top";

  return (
    <section
      // overflow-clip (y no hidden) permite que haya elementos fijos al hacer scroll
      className={`sky-page relative flex min-h-screen overflow-clip ${
        // El navbar termina a 68px en móvil y a 80px en pantallas más anchas
        // pb-44 deja el sol/luna (abajo a la derecha) debajo del contenido en pantallas anchas
        top ? "items-start pt-[108px] pb-24 sm:pt-[120px] sm:pb-44" : "items-center pt-48 pb-20 sm:pt-44"
      }`}
    >
      {/* Si el contenido va arriba, el sol y la luna bajan para no quedar tapados */}
      <Sky placement={top ? "bottom" : "top"} />
      <Container>
        <div className="relative z-10">{children}</div>
      </Container>
    </section>
  );
}
