import type { CaseStudy } from "../types";

/**
 * Imágenes: guárdalas en /public/proyectos/banca-en-linea y agrega su ruta en
 * `src`, por ejemplo: src: "/proyectos/banca-en-linea/portada.png".
 * Mientras un bloque no tenga `src`, se muestra un espacio reservado.
 */
const caseStudy: CaseStudy = {
  slug: "banca-en-linea",
  order: 1,
  title: "Banca en Línea",
  summary:
    "Un design system accesible para banca digital: llevó una nueva identidad de marca a productos digitales y sentó una base ordenada y escalable para un banco mexicano.",
  role: "Product Designer y líder de Design Systems",
  client: "Banco mexicano",
  year: "2024 – 2026",
  tags: ["Design Systems", "Accesibilidad", "Figma"],
  coverImage: "/proyectos/banca-en-linea/portada.webp",
  mockupImage: "/proyectos/banca-en-linea/mockup-banca-en-linea.webp",
  sections: [
    {
      id: "resumen",
      label: "Resumen",
      blocks: [
        {
          type: "text",
          text: "Una banca en línea difícil de usar y un nuevo centro de negocios coincidieron en el mismo momento. Lideré la creación del design system que llevó una nueva identidad de marca a productos digitales y que sentó una base accesible, ordenada y escalable para toda la operación digital de un banco mexicano.",
        },
      ],
    },
    {
      id: "contexto",
      label: "Contexto",
      blocks: [
        { type: "text", text: "El proyecto nació de dos necesidades que llegaron al mismo tiempo." },
        {
          type: "text",
          text: "La primera venía de los usuarios. Las versiones anteriores de la banca en línea eran difíciles de usar: la interfaz no guiaba, no era accesible y realizar tareas cotidianas resultaba complicado. Había que cambiar la experiencia desde la base, no solo la apariencia.",
        },
        {
          type: "text",
          text: "La segunda venía de Marketing. El equipo definió una nueva identidad para lanzar un Business Center, un centro de negocios pensado para empresas. Sus usuarios son administradores, tesoreros y operadores con experiencia en banca empresarial, que esperan un producto serio, formal y eficiente, muy distinto a una app de consumo.",
        },
        {
          type: "text",
          text: "Marketing creó el branding. Nuestro trabajo fue traducirlo a productos digitales: convertir una paleta y una dirección visual en un sistema usable, accesible y listo para desarrollo, siempre dentro de los lineamientos de la Comisión Nacional Bancaria y de Valores (CNBV).",
        },
      ],
    },
    {
      id: "reto",
      label: "El reto",
      blocks: [
        {
          type: "text",
          text: "La banca en línea anterior había crecido pantalla por pantalla. No existía un design system conectado a una librería, no había tokens ni criterios de accesibilidad, y cada flujo se resolvía por separado. El resultado era una interfaz monocromática, con texto pequeño y estados difíciles de distinguir.",
        },
        { type: "text", text: "Al revisar los archivos de diseño de esa versión encontré esto:" },
        {
          type: "table",
          head: ["Aspecto", "Versión anterior"],
          rows: [
            ["Variables", "8, en una sola colección y sin modos"],
            ["Estilos de color", "6, tomados de un kit de wireframes; ninguno de marca"],
            ["Tipografía", "Una sola familia, con texto de cuerpo de 11 a 12 px en pesos ligeros"],
            ["Color semántico", "Inexistente: éxito, error y advertencia no tenían color propio"],
            ["Estados", "Inactivo y deshabilitado con gris claro sobre blanco"],
            ["Acceso", "Placeholder en gris muy claro y botón deshabilitado casi invisible"],
          ],
        },
        {
          type: "text",
          text: "El reto no era solo darle una nueva cara a la banca. Había que construir la base que permitiera diseñar productos claros, consistentes y accesibles, y que el nuevo Business Center naciera sobre esa base.",
        },
        {
          type: "image",
          caption: "Pantalla de cuentas y pantalla de acceso de la versión anterior.",
          src: "/proyectos/banca-en-linea/version-anterior.webp",
        },
      ],
    },
    {
      id: "mi-rol",
      label: "Mi rol",
      blocks: [
        {
          type: "text",
          text: "Tuve un rol doble. Fui líder de los design systems y, al mismo tiempo, Product Designer de flujos clave de la banca en línea y del Business Center. Esa combinación me permitió probar el sistema en casos reales antes de documentarlo, y detectar sus huecos desde el uso.",
        },
        {
          type: "text",
          text: "Trabajé de cerca con desarrolladores, Product Managers, Product Owners y otros líderes, y fui el punto de encuentro con Marketing para equilibrar marca y accesibilidad.",
        },
        {
          type: "list",
          items: [
            "Definí la arquitectura de tokens y las foundations.",
            "Construí y migré componentes del sistema anterior al nuevo.",
            "Diseñé flujos de acceso, dashboard, transferencias, pagos, roles y permisos.",
            "Preparé handoffs y presenté el sistema a Product Owners y equipos de desarrollo.",
            "Creé el proceso de solicitudes de cambio y el changelog del sistema.",
          ],
        },
      ],
    },
    {
      id: "objetivos",
      label: "Objetivos",
      title: "Objetivos y principios",
      blocks: [
        { type: "text", text: "Nos propusimos cuatro objetivos:" },
        {
          type: "list",
          ordered: true,
          items: [
            "Traducir la nueva identidad de marca a un sistema usable en todos los productos digitales.",
            "Integrar la accesibilidad desde los tokens, con WCAG AA como referencia.",
            "Tener una sola fuente de verdad: librería conectada, tokens y documentación.",
            "Escalar a varios idiomas y a modo claro y oscuro sin duplicar componentes.",
          ],
        },
        { type: "text", text: "Tres principios guiaron cada decisión:" },
        {
          type: "list",
          items: [
            { lead: "Serio, no frío.", text: "Formal para personas de negocios, sin perder cercanía." },
            { lead: "Funcional antes que decorativo.", text: "Si algo se ve bien pero no se entiende, no entra." },
            { lead: "Claridad en cada estado.", text: "El usuario siempre sabe qué pasó y qué sigue." },
          ],
        },
      ],
    },
    {
      id: "metodologia",
      label: "Metodología",
      blocks: [
        {
          type: "text",
          text: "Seguimos el modelo de Doble Diamante: dos ciclos de abrir y cerrar, primero para entender bien el problema y después para diseñar y validar la solución. No fue un proceso lineal; regresamos a etapas anteriores cada vez que una prueba o una revisión nos mostraba algo nuevo.",
        },
        {
          type: "table",
          head: ["Fase", "Qué hicimos", "Resultado"],
          rows: [
            [
              "1.\u00a0Descubrir",
              "Auditoría de la banca en línea anterior; revisión de los problemas de uso que reportaban los clientes; benchmark de bancas y productos empresariales; análisis del nuevo branding con Marketing",
              "Inventario de problemas de accesibilidad, consistencia y usabilidad",
            ],
            [
              "2.\u00a0Definir",
              "Priorización de hallazgos; definición de usuarios por rol (administrador, tesorero, operador); objetivos y principios del sistema; criterios de accesibilidad con WCAG AA como referencia",
              "Un reto claro y criterios para evaluar cada decisión",
            ],
            [
              "3.\u00a0Desarrollar",
              "Foundations, tokens y componentes; exploraciones de flujos clave; prototipos con Claude que simulaban el entorno real del Business Center para cada rol",
              "Un sistema y flujos listos para probar",
            ],
            [
              "4.\u00a0Entregar",
              "Pruebas de accesibilidad; pruebas con usuarios reales sobre los prototipos; iteración; documentación, handoff a desarrollo y proceso de gobernanza",
              "Un sistema validado y adoptado por los equipos",
            ],
          ],
        },
        { type: "subtitle", text: "Prototipos con IA para probar con usuarios reales" },
        {
          type: "text",
          text: "Una parte importante de la validación fueron los prototipos construidos con Claude. En lugar de mostrar pantallas estáticas, generamos prototipos funcionales que simulaban el entorno real del Business Center, con datos y navegación coherentes para cada rol. Esto nos permitió:",
        },
        {
          type: "list",
          items: [
            "Probar flujos completos con usuarios reales antes de llegar a desarrollo.",
            "Comparar la experiencia de distintos roles sin construir cada variante a mano.",
            "Iterar rápido: un cambio en el diseño se reflejaba en el prototipo en poco tiempo.",
          ],
        },
        {
          type: "text",
          text: "Las pruebas mostraron si los usuarios entendían la nueva propuesta y dónde se atoraban, y esos hallazgos regresaron al sistema como ajustes en componentes y flujos.",
        },
        {
          type: "image",
          caption:
            "Diagrama del Doble Diamante con las actividades de cada fase, y una captura del prototipo funcional por rol.",
        },
      ],
    },
    {
      id: "proceso",
      label: "Proceso",
      title: "Cómo construimos el sistema",
      blocks: [
        { type: "text", text: "Trabajamos por capas, de lo más abstracto a lo más concreto." },
        {
          type: "list",
          ordered: true,
          items: [
            { lead: "Auditoría.", text: "Inventariamos pantallas, estilos sueltos y problemas de contraste de la versión anterior." },
            { lead: "Foundations.", text: "A partir del branding definimos color, tipografía, espaciado, grids y elevación." },
            {
              lead: "Tokens en tres colecciones.",
              text: "",
              items: [
                "Primitives: 111 variables con las paletas base, de marca, neutrales y una escala de espaciado.",
                "Semánticos: 60 variables de fondo, texto, bordes e íconos, cada una con valor para modo claro y oscuro.",
                "Script: 16 variables tipográficas con modos para escritura latina y china.",
              ],
            },
            { lead: "Componentes", text: "conectados a tokens, con variantes, estados y propiedades." },
            { lead: "Patrones", text: "de negocio, como notificaciones y pago de servicios." },
            { lead: "Documentación", text: "en cada página, con versión, fecha y estatus." },
          ],
        },
        {
          type: "table",
          head: ["Capa", "Qué incluye"],
          rows: [
            ["Tipografía", "Neulis Alt para títulos y Figtree para contenido; 43 estilos; cuerpo con 150% de interlineado"],
            ["Color", "Marca, neutrales y cinco familias semánticas: éxito, advertencia, información, error y pendiente"],
            ["Elevación", "Sombras naturales y de elevación, más un efecto Liquid Glass"],
            ["Layout", "Cinco grids: tres de escritorio, tableta y móvil"],
            ["Componentes", "Botones (27 variantes), botones de ícono (36), inputs, dropdowns, buscador, tablas, toasts, tooltips, modales, banners, badges y avatares"],
            ["Patrones", "Notificaciones, pago de servicios y módulos web (hero, navegación, stepper, footer)"],
          ],
        },
        {
          type: "image",
          caption:
            "Diagrama primitives → semánticos → componentes → pantallas, la página de color y el componente de botón con sus estados.",
        },
      ],
    },
    {
      id: "decisiones",
      label: "Decisiones",
      title: "Decisiones clave",
      blocks: [
        { type: "subtitle", text: "Accesibilidad por encima de lo puramente visual" },
        {
          type: "text",
          text: "Marketing buscaba una interfaz más vistosa, cercana a sus piezas de campaña. Nuestra postura fue clara: el producto tiene que verse bien, pero sobre todo tiene que ser funcional, usable e intuitivo. No aceptamos combinaciones de color ni tamaños de texto que comprometieran la legibilidad, aunque fueran atractivos. Fue la principal fuente de tensión del proyecto, y también lo que hizo que el resultado funcionara.",
        },
        { type: "subtitle", text: "Liquid Glass, llevado a la web" },
        {
          type: "text",
          text: "Con el nuevo branding quisimos que el producto se sintiera moderno y en tendencia, así que adoptamos un estilo Liquid Glass. Tomamos como referencia las pautas que Apple publicó para iOS y la documentación de otras marcas que ya lo aplican en productos web.",
        },
        {
          type: "text",
          text: "El reto fue llevarlo a la web, donde cada navegador renderiza los efectos de transparencia y desenfoque de forma distinta: lo que se ve bien en Chrome puede verse diferente en Opera u otros navegadores. Definimos pautas para usarlo sin sacrificar la legibilidad, cuidando el contraste del texto sobre el vidrio y con alternativas para navegadores que no lo muestran igual. El estilo quedó integrado al sistema como un efecto y un token de superficie, no como una decoración aislada.",
        },
        {
          type: "text",
          text: "El resultado es una interfaz con identidad propia y actual, que sigue siendo clara y accesible.",
        },
        {
          type: "image",
          caption:
            "Componente con efecto Liquid Glass sobre fondo oscuro, y el mismo componente en dos navegadores.",
        },
        { type: "subtitle", text: "Tipografía preparada para chino" },
        {
          type: "text",
          text: "El Business Center iba a atender también a personas de origen chino que viven en México. Los caracteres chinos tienen más trazos y necesitan otro tamaño y peso para leerse bien. En lugar de duplicar componentes, creamos una colección de tokens tipográficos con dos modos, latino y chino, que cambia familia, peso y tamaño desde un solo lugar. El acceso ya se diseñó en español, inglés y chino.",
        },
        { type: "subtitle", text: "Dark mode primero, light mode para todos" },
        {
          type: "text",
          text: "El modo oscuro es el que mejor expresa la nueva marca, así que fue nuestro punto de partida. Pero no a todas las personas les gusta o les resulta cómodo, por eso diseñamos también un modo claro completo, al mismo nivel.",
        },
        {
          type: "text",
          text: "Para lograrlo sin duplicar trabajo separamos los valores de marca de su uso. Un componente nunca pide “azul 500”, pide “fondo de botón primario”. Cada token semántico tiene un valor para modo oscuro y otro para modo claro, y cualquier ajuste se resuelve en un solo lugar y llega a todos los productos.",
        },
        {
          type: "image",
          caption: "Una misma pantalla del Business Center en modo oscuro y en modo claro.",
        },
        { type: "subtitle", text: "Una tipografía para títulos y otra para leer" },
        {
          type: "text",
          text: "La versión anterior usaba una sola familia para todo. Elegimos Neulis Alt para dar personalidad a los títulos y Figtree para el contenido, porque se lee mejor en textos largos y en tablas densas, que son el día a día de un usuario empresarial.",
        },
      ],
    },
    {
      id: "business-center",
      label: "Business Center",
      title: "Del sistema al producto: Business Center",
      blocks: [
        {
          type: "text",
          text: "El Business Center fue el primer producto construido sobre el nuevo design system. El plan era por fases: empezar con un centro de negocios sencillo y, a partir de ahí, evolucionar los flujos que ya existían en la banca en línea.",
        },
        { type: "text", text: "Diseñamos los flujos principales de un usuario empresarial:" },
        {
          type: "list",
          items: [
            { lead: "Acceso:", text: "ingreso con contraseña e identidad digital, recuperación por SMS, WhatsApp o correo, geolocalización y cambio de idioma." },
            { lead: "Dashboard por rol:", text: "vistas distintas para administrador, tesorero y operador, incluyendo grupos empresariales." },
            { lead: "Operación diaria:", text: "transferencias internas, SPEI y múltiples, historial, pago de servicios y pagos al gobierno." },
            { lead: "Control:", text: "autorización de segundo nivel, roles y permisos, y administración de beneficiarios." },
            { lead: "Productos:", text: "tarjetas físicas y virtuales, e inversiones." },
          ],
        },
        {
          type: "text",
          text: "El sistema se usó de verdad, no solo se documentó. En una pantalla representativa del flujo de pagos, el 85% de los colores está conectado a tokens y todos los componentes vienen de la librería.",
        },
        {
          type: "image",
          caption:
            "Acceso en español, inglés y chino; dashboard por rol; flujo de pago de servicios. Una misma pantalla en modo claro y oscuro.",
        },
      ],
    },
    {
      id: "propuesta-externa",
      label: "Propuesta externa",
      title: "Una propuesta externa, y por qué el sistema importaba",
      blocks: [
        {
          type: "text",
          text: "Durante el proyecto, un equipo externo presentó una versión alternativa del Business Center. Visualmente era atractiva, pero traía patrones de otro mercado que no consideraban a los usuarios mexicanos ni los lineamientos de la CNBV. También estaba construida casi sin tokens ni componentes de la librería, lo que la hacía difícil de mantener y de llevar a desarrollo.",
        },
        {
          type: "table",
          head: ["Criterio", "Propuesta externa", "Versión con el design system"],
          rows: [
            ["Colores conectados a tokens", "2%", "85%"],
            ["Componentes de la librería", "Minoría; la mayoría locales", "Todos"],
            ["Familias tipográficas", "4", "2, las del sistema"],
            ["Tamaños de texto", "Valores sueltos, hasta 6.8 px", "Escala definida por tokens"],
            ["Paleta", "Colores fuera de la marca", "Marca y semánticos del sistema"],
            ["Contexto", "Patrones de otro mercado", "Flujos para usuarios mexicanos y la regulación local"],
          ],
        },
        {
          type: "text",
          text: "La comparación confirmó el valor del trabajo. Un design system no solo da consistencia visual: protege la experiencia, el cumplimiento y la capacidad de un equipo para construir rápido y bien.",
        },
        {
          type: "image",
          caption: "El mismo dashboard en ambas versiones, lado a lado, con tres anotaciones.",
        },
      ],
    },
    {
      id: "gobernanza",
      label: "Gobernanza",
      title: "Gobernanza y adopción",
      blocks: [
        {
          type: "text",
          text: "Un design system solo funciona si la gente lo usa y confía en él. Por eso, además de los componentes, construí la forma de mantenerlo vivo.",
        },
        {
          type: "list",
          items: [
            { lead: "Solicitudes de cambio:", text: "un formulario y un tablero de seguimiento para que cualquier equipo pidiera ajustes o nuevos componentes." },
            { lead: "Sandbox y changelog:", text: "un espacio de pruebas donde se validaban los cambios antes de publicarlos, y que a la vez registraba la historia del sistema." },
            { lead: "Documentación visible:", text: "cada página de la librería muestra versión, fecha y estatus." },
            { lead: "Migración:", text: "pasamos los componentes del sistema anterior al nuevo estilo de forma ordenada." },
          ],
        },
        {
          type: "text",
          text: "Con esto, los equipos de desarrollo empezaron a construir con la librería, y los handoffs y presentaciones con Product Owners se hicieron sobre una base común.",
        },
        {
          type: "image",
          caption:
            "Flujo de una solicitud (necesidad → formulario → revisión → sandbox → publicación) y el encabezado de documentación de un componente.",
        },
      ],
    },
    {
      id: "resultados",
      label: "Resultados",
      blocks: [
        {
          type: "text",
          text: "Por el plan de fases, el nuevo Business Center no llegó a producción durante mi participación, así que no hay métricas de uso. Sí hubo señales claras de valor:",
        },
        {
          type: "list",
          items: [
            "Pruebas de accesibilidad y sesiones con usuarios para validar que respondían mejor a la nueva propuesta.",
            "Adopción de la librería por parte de los equipos de desarrollo.",
            "Handoffs y presentaciones con Product Owners sobre una base común.",
            "Una recepción muy positiva del Business Center, por ser una propuesta distinta a lo que existe en la banca mexicana.",
          ],
        },
        {
          type: "table",
          head: ["Aspecto", "Antes", "Después"],
          rows: [
            ["Variables", "8", "187, en tres colecciones"],
            ["Modos", "Ninguno", "Claro y oscuro; latino y chino"],
            ["Color semántico", "No existía", "Cinco familias documentadas"],
            ["Librería conectada", "No", "Sí, con versión y estatus"],
            ["Productos cubiertos", "1", "5"],
          ],
        },
      ],
    },
    {
      id: "aprendizajes",
      label: "Aprendizajes",
      title: "Aprendizajes y lo que sigue",
      blocks: [
        { type: "subtitle", text: "Lo que me llevo" },
        {
          type: "list",
          items: [
            "La accesibilidad se defiende mejor con datos, como ratios de contraste y pruebas con usuarios, que con opiniones.",
            "Involucrar a Marketing desde los tokens evita negociar pantalla por pantalla.",
            "Diseñar flujos con el propio sistema revela huecos que la documentación sola no muestra.",
          ],
        },
        { type: "subtitle", text: "Lo que seguía en la hoja de ruta" },
        {
          type: "list",
          items: [
            "Ajustar los tokens de texto secundario y de estado que todavía no alcanzaban un contraste de 4.5:1.",
            "Agregar estados de foco, presionado y carga a botones e inputs, clave para la navegación con teclado.",
            "Completar los componentes de tabs y cards.",
            "Llevar los flujos existentes de la banca en línea al nuevo sistema, fase por fase.",
          ],
        },
      ],
    },
  ],
};

export default caseStudy;
