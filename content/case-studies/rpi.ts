import type { CaseStudy } from "../types";

/**
 * Imágenes: guárdalas en /public/proyectos/rpi y agrega su ruta en `src`,
 * por ejemplo: src: "/proyectos/rpi/progreso.webp".
 * Mientras un bloque no tenga `src`, se muestra un espacio reservado.
 */
const caseStudy: CaseStudy = {
  slug: "rpi",
  order: 2,
  title: "RPI",
  summary:
    "RPI (Refuerzos Positivos Intermitentes) es un sistema de gemas y recompensas que motiva a los clientes de créditos semanales de Banco Azteca a pagar a tiempo, premiando la puntualidad en lugar de castigar el atraso.",
  role: "Product Designer",
  client: "Banco Azteca",
  tags: ["Gamificación", "Economía conductual", "Investigación"],
  coverImage: "/proyectos/rpi/portada.webp",
  mockupImage: "/proyectos/rpi/portada.webp",
  sections: [
    {
      id: "resumen",
      label: "Resumen",
      blocks: [
        {
          type: "text",
          text: "RPI (Refuerzos Positivos Intermitentes) es un sistema de recompensas que diseñamos para que los clientes de créditos semanales de Banco Azteca volvieran a pagar a tiempo. Cada cuatro pagos puntuales el cliente gana gemas que se canjean por un descuento en su siguiente abono, y al llegar a doce recibe una gema especial que le permite pausar un pago.",
        },
        {
          type: "text",
          text: "Con la investigación, el sistema evolucionó hacia un juego completo: gemas de un peso, un track de progreso, animaciones y regalos que guardan las recompensas.",
        },
        {
          type: "image",
          caption: "Pantalla “¡Felicidades! Ganaste 20 gemas”, con el botón para ir a la misión.",
          src: "/proyectos/rpi/resumen-ganaste-gemas.webp",
          small: true,
          hideCaption: true,
        },
      ],
    },
    {
      id: "contexto",
      label: "Contexto",
      blocks: [
        {
          type: "text",
          text: "Banco Azteca, parte de Grupo Salinas, es el brazo financiero de un modelo que Elektra ha usado por décadas: vender a crédito con pagos semanales. Elektra retomó las ventas a crédito en 1987 y desde 2002 ese esquema opera a través de Banco Azteca.",
        },
        {
          type: "text",
          text: "A diferencia de la banca tradicional, con mensualidades altas, aquí el cliente paga “abonos chiquitos”: montos semanales de 50, 80, 100 o 120 pesos. El modelo atiende a sectores con poca capacidad de ahorro a largo plazo, para quienes un pago semanal bajo es la única forma viable de acceder a un celular, una motocicleta o un electrodoméstico.",
        },
        {
          type: "text",
          text: "Los clientes pueden pagar en la app de Banco Azteca o en sucursal. Por eso cualquier solución tenía que funcionar en ambos canales.",
        },
      ],
    },
    {
      id: "problema",
      label: "El problema",
      blocks: [
        {
          type: "text",
          text: "Las métricas del equipo de préstamos mostraron un patrón preocupante: aunque los abonos eran bajos, una gran parte de los clientes dejaba de pagar a tiempo, tanto en la app como en sucursal. Los clientes ya tenían su producto, pero los pagos se retrasaban o se interrumpían, y eso se traducía en pérdidas para el banco.",
        },
        { type: "text", text: "El monto no era la barrera. La pregunta de diseño fue otra:" },
        {
          type: "text",
          text: "¿Cómo motivamos a los clientes a pagar a tiempo semana tras semana, sin recurrir a la presión o al castigo?",
        },
      ],
    },
    {
      id: "investigacion",
      label: "Investigación",
      title: "Investigación: refuerzos positivos intermitentes",
      blocks: [
        { type: "subtitle", text: "Qué son, en pocas palabras" },
        {
          type: "text",
          text: "Un refuerzo positivo es un premio que llega después de una conducta y hace más probable que la persona la repita. Es la idea detrás de una tarjeta de sellos de cafetería: compras, sumas un sello y vuelves para ganar el café gratis.",
        },
        {
          type: "text",
          text: "El refuerzo es intermitente cuando el premio no llega cada vez, sino solo en ciertos momentos. El psicólogo B. F. Skinner observó que las conductas premiadas así duran más y se abandonan menos que las que se premian siempre.",
        },
        { type: "subtitle", text: "Por qué tiene sentido en un banco" },
        {
          type: "text",
          text: "La cobranza suele apoyarse en la parte negativa: recargos, recordatorios y llamadas cuando el cliente ya se atrasó. RPI invierte la lógica: en lugar de castigar el atraso, premia la puntualidad antes de que haya un problema.",
        },
        {
          type: "text",
          text: "Un crédito semanal dura muchas semanas, así que no basta con que el cliente pague a tiempo una vez. Necesitamos un hábito, y para formar hábitos el refuerzo intermitente funciona mejor que el continuo:",
        },
        {
          type: "list",
          items: [
            "Si premiamos cada pago, el premio se vuelve algo esperado, pierde valor y su costo para el banco crece rápido.",
            "Si premiamos cada cierto número de pagos, cada pago es un paso hacia algo, el premio se siente ganado y el costo se mantiene controlado.",
          ],
        },
        { type: "subtitle", text: "Cómo lo aplicamos" },
        {
          type: "text",
          text: "El premio puede llegar tras un número fijo de conductas o tras un número variable que la persona no conoce. Elegimos el fijo: una recompensa cada 4 pagos puntuales.",
        },
        {
          type: "list",
          items: [
            { lead: "Es transparente.", text: "El cliente sabe exactamente qué tiene que hacer y cuándo llega su premio. En un producto financiero, la claridad genera confianza." },
            { lead: "No es un juego de azar.", text: "El programa variable es el que usan las tragamonedas; en un banco sería inadecuado." },
            {
              lead: "Acercarse motiva.",
              text: "Las personas se esfuerzan más conforme se acercan a una meta: en un estudio de Columbia, los clientes de una tarjeta de lealtad compraban más seguido entre más cerca estaban del café gratis. Por eso el bono por acumular y el track de progreso.",
            },
            { lead: "El premio tiene valor real.", text: "Las gemas se convierten en descuento sobre el siguiente abono, algo que el cliente nota directamente en su bolsillo." },
          ],
        },
      ],
    },
    {
      id: "solucion",
      label: "La solución",
      title: "La solución: el sistema de gemas",
      blocks: [
        {
          type: "text",
          text: "La primera versión convirtió la puntualidad en un progreso visible con dos tipos de gema. Más adelante el sistema evolucionó, como se explica en las siguientes secciones.",
        },
        { type: "subtitle", text: "Gema dorada" },
        {
          type: "text",
          text: "Cada cuatro pagos puntuales seguidos, el cliente gana una gema dorada con valor de 20 pesos. Puede canjearla como descuento en su siguiente pago puntual: si su abono es de 100 pesos, paga 80.",
        },
        { type: "subtitle", text: "Bono por acumulación" },
        {
          type: "text",
          text: "El cliente puede canjear cada gema o guardarla. Si junta tres, no recibe 60 pesos sino 80: 20 pesos extra por esperar. Con un abono de 100 pesos, ese pago le cuesta solo 20.",
        },
        {
          type: "table",
          head: ["Gemas canjeadas", "Valor por separado", "Valor al canjear", "Abono de $100 queda en"],
          rows: [
            ["1", "$20", "$20", "$80"],
            ["3", "$60", "$80", "$20"],
          ],
        },
        { type: "subtitle", text: "Gema del tiempo" },
        {
          type: "text",
          text: "Al llegar a doce pagos puntuales, el cliente recibe una gema del tiempo. Le permite “congelar” un pago cuando no puede cubrirlo: elige moverlo una semana o dos. Si su pago era el sábado 14, puede hacerlo el sábado siguiente o quince días después, sin perder su historial de puntualidad.",
        },
        {
          type: "text",
          text: "La gema del tiempo reconoce que un cliente cumplido también puede tener una mala semana. En lugar de castigarlo, el sistema le da una salida y lo mantiene dentro del hábito.",
        },
        {
          type: "image",
          caption: "Pantalla “¡Ganaste la gema del tiempo!”: el cliente puede activarla para recorrer un pago, sin cargos por atraso, 1 o 2 semanas.",
          src: "/proyectos/rpi/ganaste-gema-del-tiempo.webp",
          small: true,
        },
        { type: "subtitle", text: "El recorrido del cliente en la primera versión" },
        {
          type: "text",
          text: "El cliente gana una gema en los pagos 4, 8 y 12. Puede canjear cada una al momento o esperar al pago 12 para juntar tres, que valen más. Ese mismo pago le entrega también la gema del tiempo.",
        },
        {
          type: "image",
          caption: "Recorrido del cliente en la primera versión: 12 pagos puntuales, 3 gemas doradas y una gema del tiempo.",
          src: "/proyectos/rpi/recorrido-primera-version.webp",
        },
        { type: "subtitle", text: "Reglas para evitar abusos" },
        {
          type: "text",
          text: "Un sistema de recompensas mal calibrado puede premiar justo la conducta que quiere evitar. Por eso cada gema tiene límites claros:",
        },
        {
          type: "list",
          items: [
            { lead: "Solo cuentan los pagos puntuales.", text: "Si un pago llega tarde, el cliente pierde el progreso acumulado y vuelve a empezar: con tres pagos puntuales y un cuarto tarde, el conteo regresa a cero." },
            { lead: "El descuento aplica", text: "al siguiente pago puntual." },
            {
              lead: "La gema del tiempo tiene periodo de espera.",
              text: "Si el cliente pausa su pago una semana, puede volver a usar una gema del tiempo dentro de tres meses. Si lo pausa dos semanas, dentro de seis meses.",
            },
          ],
        },
        {
          type: "text",
          text: "La gema del tiempo es una red de seguridad, no un atajo. El periodo de espera, proporcional a la pausa, evita que se convierta en una forma habitual de pagar tarde.",
        },
      ],
    },
    {
      id: "evolucion",
      label: "Evolución",
      title: "Evolución: de una gema de $20 a 20 gemas de $1",
      blocks: [
        {
          type: "text",
          text: "La primera versión funcionaba, pero tenía un problema de comprensión. Los clientes entendían que una gema valía 20 pesos, pero les costaba recordarlo. Cuando veían sus gemas, no sabían de inmediato cuánto dinero tenían.",
        },
        {
          type: "text",
          text: "Para resolverlo hicimos investigación cualitativa y cuantitativa con clientes. Les preguntamos qué recordaban mejor: una gema que vale 20 pesos, o 20 gemas que valen 20 pesos, es decir, una gema igual a un peso.",
        },
        {
          type: "text",
          text: "El resultado fue claro: los clientes retenían mejor la equivalencia de 1 gema = 1 peso. Con ella no hay que hacer cuentas: 20 gemas son 20 pesos. El cambio no afectó el valor de la recompensa, solo la forma de contarla, así que pudimos hacerlo sin un impacto drástico para los clientes.",
        },
        {
          type: "table",
          head: ["", "Primera versión", "Versión evolucionada"],
          rows: [
            ["Recompensa cada 4 pagos puntuales", "1 gema", "Un regalo con 20 gemas"],
            ["Valor de cada gema", "$20", "$1"],
            ["Valor de la recompensa", "$20", "$20"],
            ["Cómo lo entiende el cliente", "Tiene que recordar la conversión", "Lee el monto directo"],
          ],
        },
        {
          type: "text",
          text: "La regla de acumulación se mantuvo con las nuevas cantidades: 20 gemas valen $20, pero si el cliente junta 60, se convierten automáticamente en $80.",
        },
      ],
    },
    {
      id: "gamificacion",
      label: "Gamificación",
      title: "Gamificación: convertir el pago en un juego",
      blocks: [
        {
          type: "text",
          text: "Con la nueva equivalencia, RPI se volvió un juego en toda regla: el cliente juega pagando a tiempo y gana recompensas por hacerlo. Trabajamos tres piezas para que se sintiera así.",
        },
        { type: "subtitle", text: "Un track de progreso" },
        {
          type: "text",
          text: "El cliente ve en la app un track con sus pagos y la distancia a la siguiente recompensa. Siempre sabe cuántos pagos puntuales le faltan, lo que refuerza el efecto de gradiente de meta: entre más cerca está, más motivo tiene para no fallar.",
        },
        { type: "subtitle", text: "Animaciones que celebran cada pago" },
        {
          type: "text",
          text: "Cada pago puntual mueve el progreso con una animación. Al llegar al cuarto pago, la animación entrega la recompensa. Así cada pago se siente como un avance, no solo como un cargo.",
        },
        { type: "subtitle", text: "El regalo como contenedor" },
        {
          type: "text",
          text: "En las investigaciones notamos que una gema sola se sentía plana. Le faltaba un momento de sorpresa, como el que crean otros juegos al entregar premios. Tomamos como referencia juegos como Candy Crush, donde las recompensas salen de un regalo.",
        },
        {
          type: "text",
          text: "Además, con la nueva equivalencia el cliente ya no recibía una gema sino veinte, así que necesitábamos un contenedor. Lo investigamos con entrevistas cualitativas en dos pasos. Primero, antes de mostrar cualquier opción, pedíamos a los clientes imaginar de dónde saldrían sus 20 gemas: muchos pensaron en una caja, un cofre, un regalo o una olla. Después les mostrábamos los contenedores que diseñamos, algunos inspirados en otros juegos, y elegían sus favoritos. Así su primera idea no estaba influida por nuestras propuestas. El cofre y el regalo fueron los más elegidos, y nos quedamos con el regalo por ser el más sencillo de entender.",
        },
        { type: "subtitle", text: "Opciones que exploramos" },
        {
          type: "text",
          text: "Al dejar atrás la gema única, exploramos varias formas de entregar y premiar las gemas. Para la recompensa por acumular 60 gemas planteamos tres modelos:",
        },
        {
          type: "list",
          items: [
            { lead: "Siempre la misma recompensa:", text: "al juntar 60 gemas, el cliente recibe gemas extra. Es predecible y fácil de entender." },
            { lead: "Recompensa sorpresa:", text: "al juntar 60 gemas, el cliente recibe una llave que abre un cofre con un premio sorpresa." },
            { lead: "Recompensa aleatoria:", text: "al juntar 60 gemas, el cliente gira una ruleta para ganar distintos premios." },
          ],
        },
        {
          type: "text",
          text: "También probamos distintas formas de mostrar el avance hacia los 4 pagos seguidos: gemas que se iluminan, llaves que se completan para abrir un cofre, o marcas de verificación con las gemas como premio al final.",
        },
        {
          type: "text",
          text: "Con esto la mecánica cambió: cada cuatro pagos puntuales el cliente ya no gana 20 gemas, gana un regalo con 20 gemas.",
        },
        { type: "subtitle", text: "El regalo morado del pago 12" },
        {
          type: "text",
          text: "El regalo normal es verde, el color de Banco Azteca. Cuando el cliente se acerca al pago 12, el regalo cambia a morado, el color de la gema del tiempo. Al abrirlo encuentra sus 20 gemas y una sorpresa: la gema del tiempo. El cambio de color anticipa que viene algo especial y le da al cliente un motivo más para llegar.",
        },
        {
          type: "table",
          head: ["Momento", "Contenedor", "Contenido"],
          rows: [
            ["Pagos 4 y 8", "Regalo verde", "20 gemas ($20)"],
            ["Pago 12", "Regalo morado", "20 gemas ($20) + gema del tiempo"],
          ],
        },
        { type: "subtitle", text: "Mundo de Plantas: la versión más gamificada" },
        {
          type: "text",
          text: "A petición de negocio diseñamos también Mundo de Plantas, una versión más inmersiva de la misma mecánica. Las reglas no cambiaban: pagos puntuales, gemas y gema del tiempo. Lo que cambiaba era la historia que las envolvía.",
        },
        {
          type: "list",
          items: [
            {
              lead: "Cada crédito es una planta.",
              text: "El cliente empieza con una semilla que crece conforme avanza en sus pagos. Las plantas se agrupan por categoría de crédito, por ejemplo Efectivo, y cada tarjeta muestra cuánto tendría que pagar si liquida hoy y cuánto tiene disponible.",
            },
            {
              lead: "Pagar es regar.",
              text: "Cada pago puntual es un riego, y los riegos son los que dan las gemas. La sección “Información de riego” le confirma al cliente que está al corriente y le muestra su próxima fecha de pago.",
            },
            {
              lead: "La planta es suya.",
              text: "El cliente puede ponerle o cambiarle el nombre y ganar ropa para vestirla. Ese vínculo hace que cuidarla, y pagar a tiempo, se sienta personal.",
            },
          ],
        },
        {
          type: "slider",
          images: [
            {
              src: "/proyectos/rpi/plantas-dashboard.webp",
              width: 1077,
              height: 789,
              caption:
                "Inicio de Mundo de plantas en tres variantes de color: monto para liquidar hoy, plantas por categoría de crédito e “Información de riego”.",
            },
            {
              src: "/proyectos/rpi/plantas-prestamo.webp",
              width: 473,
              height: 884,
              caption:
                "Detalle del préstamo: avance de la misión (4 pagos puntuales), cómo funciona y las gemas acumuladas para canjear, en dos variantes de color.",
            },
            {
              src: "/proyectos/rpi/plantas-notificacion.webp",
              width: 764,
              height: 560,
              caption: "Notificación push que invita a cuidar la planta desde la sección de Préstamos.",
            },
          ],
        },
        {
          type: "text",
          text: "Mundo de Plantas llegó a producción y se probó con clientes, pero como una PWA, una aplicación web aparte, y no dentro de la app de Banco Azteca. La experiencia consumía más recursos de los que la app bancaria permitía y no había una forma aprobada de integrarla al entorno del banco. Por eso quedó como una experiencia complementaria, mientras el sistema de gemas y regalos se mantenía dentro de la app.",
        },
      ],
    },
    {
      id: "rachas",
      label: "Rachas de pago",
      title: "Siguiente etapa: rachas de pago",
      blocks: [
        {
          type: "text",
          text: "Con el sistema ya en producción, notamos que llegaba un punto en que los clientes se aburrían de la dinámica. Ya sabían que cada cuatro pagos ganaban 20 gemas y que a los doce llegaba la gema del tiempo. Para renovar la motivación, poco antes de mi salida empecé a desarrollar una nueva etapa basada en rachas de pago, que hace visibles todos los momentos en que el cliente gana algo.",
        },
        {
          type: "text",
          text: "Esta propuesta todavía estaba por probarse con clientes: queríamos saber si entendían las rachas, si las veían como algo positivo y si podíamos llevarlas al producto bancario. Para eso diseñamos un protocolo de investigación centrado en el tramo que lleva a la gema del tiempo, el beneficio más fácil de malinterpretar. En este estudio participé como UX Researcher y entrevistadora, junto con la Product Owner de negocio.",
        },
        { type: "subtitle", text: "Qué queríamos saber" },
        {
          type: "list",
          ordered: true,
          items: [
            "Si los clientes distinguían la gema del tiempo de las misiones de pago y de las gemas doradas.",
            "Si entendían cómo funciona, en qué momentos usarla y si les parecía un beneficio atractivo.",
            "Qué tan claros, útiles y motivadores resultaban los onboardings que la presentan.",
          ],
        },
        { type: "subtitle", text: "Una nueva narrativa: la racha" },
        {
          type: "text",
          text: "Para este flujo cambiamos el lenguaje. En lugar de mensajes transaccionales como “paga tu abono”, hablamos de una racha: el cliente no recibe instrucciones de pagar, recibe reconocimiento por su constancia. La interfaz lo refuerza con un contador de “9 de 12 pagos”, íconos de fuego que se acumulan con cada pago puntual, un chip de “¡En racha!” y el regalo que cambia a morado desde el pago 9.",
        },
        {
          type: "slider",
          images: [
            {
              src: "/proyectos/rpi/misiones-racha.webp",
              caption: "Misiones de préstamo: racha de 11 pagos puntuales, 25 gemas ($25) y una gema del tiempo.",
            },
            {
              src: "/proyectos/rpi/prestamos-mision.webp",
              caption: "Préstamos: misión de pago con el track (pago puntual 3 de 4) y las gemas acumuladas para canjear.",
            },
            {
              src: "/proyectos/rpi/misiones-lista.webp",
              caption: "Misiones: el track de la misión de pago (pago puntual 1 de 4) junto a una nueva misión.",
            },
          ],
        },
        { type: "subtitle", text: "Quién participó" },
        { type: "text", text: "Definimos una protopersona para reclutar a 8–10 clientes activos con préstamo:" },
        {
          type: "list",
          items: [
            "Con un préstamo personal o semanal, actual o pasado.",
            "Que usan una app de banca al menos una o dos veces por semana.",
            "Que pagan puntualmente al menos algunas veces.",
            "Mayores de 18 años, con smartphone e internet estable, digitalización media y en zona metropolitana.",
          ],
        },
        { type: "subtitle", text: "Cómo fue cada sesión" },
        {
          type: "text",
          text: "Cada sesión duraba unos 20 minutos, en línea o presencial, con una prueba en Maze y una entrevista. Seguíamos un guion fijo para que todas las sesiones fueran comparables:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            { lead: "Bienvenida.", text: "Le pedíamos al cliente navegar las pantallas como lo haría normalmente y le aclarábamos que no había respuestas correctas ni incorrectas." },
            { lead: "Pregunta de línea base.", text: "“¿Conoces el término ‘gema del tiempo’? ¿Qué crees que es?”, para comparar su idea inicial con lo que entendía al final." },
            { lead: "Cinco momentos del flujo.", text: "En cada uno, el cliente veía las pantallas de ese pago y respondía preguntas de opción múltiple, escalas del 1 al 5 y preguntas abiertas." },
            { lead: "Cierre sin pantallas.", text: "El cliente explicaba con sus palabras qué es la gema del tiempo y cuándo la usaría, solo con lo que recordaba." },
          ],
        },
        {
          type: "table",
          head: ["Momento", "Qué veía el cliente", "Qué queríamos comprobar"],
          rows: [
            ["Antes del pago 9", "Aviso y onboarding de la racha", "Que esperara algo distinto a las gemas de siempre y se sintiera reconocido"],
            ["Pago 9", "Onboarding, ticket y dashboard con el regalo morado", "Que entendiera el contador “9 de 12” y que el ícono morado anunciaba una recompensa diferente"],
            ["Pago 10", "Fuegos acumulados en el track", "Que los fuegos comunicaran la racha sin texto extra y supiera cuánto le faltaba"],
            ["Pago 11", "“¡Estás por cumplir tu racha!”", "Que el último paso generara motivación sin sonar a orden"],
            ["Pago 12", "Celebración y onboarding de la gema del tiempo", "Que la distinguiera de las gemas doradas y la viera como red de seguridad, no como beneficio de uso diario"],
          ],
        },
        {
          type: "text",
          text: "Las preguntas buscaban detectar malentendidos concretos. Por ejemplo, para el contador “9 de 12 pagos” ofrecíamos interpretaciones erróneas plausibles, como “debo pagar 12 veces para terminar mi préstamo”. Al final preguntábamos en qué situación usarían la gema; la respuesta esperada era “solo si tengo un imprevisto” y no “cada vez que pueda para ahorrar”.",
        },
        { type: "text", text: "El protocolo quedó listo para aplicarse con clientes cuando dejé el proyecto." },
      ],
    },
    {
      id: "metodologia",
      label: "Metodología",
      blocks: [
        {
          type: "text",
          text: "El proyecto siguió un Doble Diamante, con una fase de investigación larga antes de definir la mecánica.",
        },
        {
          type: "table",
          head: ["Fase", "Qué hicimos"],
          rows: [
            [
              "1. Descubrir",
              "Análisis de las métricas de pago del equipo de préstamos; investigación sobre por qué los clientes dejaban de pagar; revisión de modelos de motivación y economía conductual",
            ],
            [
              "2. Definir",
              "Reto de diseño: motivar la puntualidad sin presión; elección de los refuerzos positivos intermitentes como base",
            ],
            [
              "3. Desarrollar",
              "Diseño de la mecánica de gemas, sus valores y sus reglas; flujos en app para ver el progreso, canjear y activar la gema del tiempo; investigación cualitativa y cuantitativa sobre el valor de la gema y sobre el contenedor de las recompensas; track de progreso y animaciones",
            ],
          ],
        },
        {
          type: "text",
          text: "Combinamos dos tipos de investigación según la pregunta. Cuando necesitábamos datos duros, como el porcentaje de clientes que usaba RPI, recurríamos a estudios cuantitativos. Cuando necesitábamos entender el porqué con detalle, como qué contenedor imaginaban o qué equivalencia recordaban, hacíamos entrevistas cualitativas.",
        },
        {
          type: "slider",
          images: [
            {
              src: "/proyectos/rpi/metodologia-vida-del-prestamo.webp",
              width: 1946,
              height: 1102,
              caption:
                "Cómo se pueden aplicar los distintos conceptos de recompensa a lo largo de la vida del préstamo: de la motivación inmediata a la constancia sostenida.",
            },
          ],
        },
      ],
    },
    {
      id: "resultados",
      label: "Resultados",
      title: "Un ecosistema que creció",
      blocks: [
        {
          type: "text",
          text: "El sistema de gemas no se quedó en los créditos de Banco Azteca. Con las mismas reglas, la gamificación se extendió a otros productos del grupo, como Elektra, Shopping BAZ, Italika y Presta Prenda, y a otros productos financieros del banco.",
        },
        { type: "subtitle", text: "RPI en producción" },
        {
          type: "text",
          text: "Estas capturas son de la versión que está en producción en la app de Banco Azteca.",
        },
        {
          type: "slider",
          showCaptions: false,
          images: [
            {
              src: "/proyectos/rpi/produccion-beneficios.webp",
              width: 2000,
              height: 841,
              caption:
                "Beneficios para ganar gemas, también con otros productos y servicios, como cupones, planes de Totalplay y envío o recepción de dinero.",
            },
            {
              src: "/proyectos/rpi/produccion-inicio.webp",
              width: 900,
              height: 1600,
              caption:
                "Inicio de la app: el préstamo activo y la tarjeta de canje, con 60 gemas equivalentes a $60 de descuento (1 gema = $1).",
            },
            {
              src: "/proyectos/rpi/produccion-mision.webp",
              width: 900,
              height: 1600,
              caption:
                "Misión de pago: avance de los 4 pagos puntuales y el regalo de 20 gemas al completarla, con las gemas listas para canjear.",
            },
            {
              src: "/proyectos/rpi/produccion-activar-gema.webp",
              width: 738,
              height: 1600,
              caption:
                "Activar la gema del tiempo: el cliente elige recorrer su pago 1 o 2 semanas, sin generar intereses moratorios.",
            },
            {
              src: "/proyectos/rpi/produccion-gema-activada.webp",
              width: 738,
              height: 1600,
              caption:
                "Confirmación de la gema del tiempo: el pago se recorrió 1 semana y podrá activar otra dentro de 3 meses.",
            },
            {
              src: "/proyectos/rpi/produccion-canje.webp",
              width: 738,
              height: 1600,
              caption:
                "Canje de gemas: el cliente elige canjearlas por un descuento o seguir acumulándolas.",
            },
          ],
        },
      ],
    },
    {
      id: "aprendizajes",
      label: "Aprendizajes",
      title: "Lo que me llevo",
      blocks: [
        {
          type: "list",
          items: [
            "El monto no siempre es la barrera. A veces lo que falta es una razón para mantener el hábito.",
            "Una recompensa funciona cuando es clara, alcanzable y tiene valor real para la persona.",
            "La flexibilidad también es una recompensa. La gema del tiempo premia la constancia sin castigar una mala semana.",
            "En productos financieros, la gamificación necesita límites. Cada recompensa tuvo reglas para no premiar la conducta que queríamos evitar.",
          ],
        },
      ],
    },
  ],
};

export default caseStudy;
