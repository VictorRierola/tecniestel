import { scenes, type Scene } from "./images";

export type Solution = {
  slug: string;
  title: string;
  summary: string;
  intro: string;
  scene: Scene;
  /** Situaciones en las que se utiliza. */
  uses: string[];
  /** Aspectos que se definen con el cliente. */
  adaptable: string[];
  audience: "profesional" | "particular";
};

// Textos provisionales. No incluir normativa, certificaciones ni prestaciones sin verificar.
export const solutions: Solution[] = [
  {
    slug: "planos-de-evacuacion",
    title: "Planos de evacuación",
    summary: "El recorrido hasta la salida, legible también cuando se va la luz.",
    intro: "Planos de cada planta que muestran dónde está la persona, qué recorrido debe seguir y dónde encontrar los equipos de emergencia. El soporte luminiscente permite consultarlos a oscuras.",
    scene: scenes.plano,
    uses: ["Pasillos y distribuidores", "Habitaciones de hotel", "Salas de reuniones y aulas", "Zonas de espera"],
    adaptable: ["Dibujo de la planta y recorridos", "Punto «Usted está aquí» de cada ubicación", "Formato, marco y sistema de fijación", "Idiomas e identidad gráfica"],
    audience: "profesional",
  },
  {
    slug: "mapas-luminiscentes",
    title: "Mapas luminiscentes de edificios",
    summary: "Una visión completa del edificio para orientarse planta a planta.",
    intro: "Mapas de gran formato para accesos y vestíbulos. Ayudan a entender el edificio de un vistazo en el día a día y siguen siendo una referencia si falla la iluminación.",
    scene: scenes.mapa,
    uses: ["Vestíbulos y recepciones", "Núcleos de escaleras y ascensores", "Recintos con varios edificios", "Accesos de visitantes"],
    adaptable: ["Representación en planta o en volumen", "Nivel de detalle y directorio", "Dimensiones y soporte", "Integración con la imagen del edificio"],
    audience: "profesional",
  },
  {
    slug: "senalizacion-de-emergencia",
    title: "Señalización de emergencia",
    summary: "Salidas, recorridos, escaleras y equipos que se identifican a oscuras.",
    intro: "Señales y elementos de guiado que marcan salidas, cambios de dirección, escaleras, puertas y equipos contra incendios a lo largo de todo el recorrido de evacuación.",
    scene: scenes.emergencia,
    uses: ["Salidas y puertas de emergencia", "Cambios de dirección", "Escaleras y rellanos", "Extintores y equipos de emergencia"],
    adaptable: ["Conjunto de señales de cada recorrido", "Tamaño según la distancia de lectura", "Placa mural, banderola o elemento de suelo", "Bandas guía y marcado de peldaños"],
    audience: "profesional",
  },
  {
    slug: "senalizacion-industrial",
    title: "Señalización industrial",
    summary: "Calles, zonas y pasos marcados en naves, almacenes y plantas.",
    intro: "Elementos para ordenar y hacer visibles los espacios de trabajo: identificación de calles, límites de paso, zonas de carga y salidas en instalaciones de gran superficie.",
    scene: scenes.industria,
    uses: ["Calles de almacén y estanterías", "Zonas de carga y descarga", "Pasos peatonales", "Salas técnicas"],
    adaptable: ["Codificación de calles y zonas", "Formatos de gran visibilidad", "Elementos de suelo, pared y suspendidos", "Textos y pictogramas propios"],
    audience: "profesional",
  },
  {
    slug: "senalizacion-personalizada",
    title: "Señalización personalizada",
    summary: "Placas, directorios y carteles con los textos y formatos de tu espacio.",
    intro: "Piezas diseñadas desde cero para lo que una señal estándar no resuelve: nombres de sala, directorios, numeración, carteles informativos o elementos con la identidad de la empresa.",
    scene: scenes.medida,
    uses: ["Rotulación de salas y plantas", "Directorios", "Carteles informativos", "Identidad corporativa en el espacio"],
    adaptable: ["Textos, pictogramas e idiomas", "Forma y dimensiones", "Colores y zonas luminiscentes", "Sistema de colocación"],
    audience: "profesional",
  },
  {
    slug: "productos-para-particulares",
    title: "Luminiscentes para el hogar",
    summary: "Carteles decorativos y señalización para casa, hechos a medida.",
    intro: "Una línea pensada para particulares: decoración para dormitorios, números de puerta, carteles personalizados y pequeñas ayudas para moverse por casa de noche.",
    scene: scenes.hogar,
    uses: ["Dormitorios infantiles", "Número o nombre de la vivienda", "Escaleras y pasillos de casa", "Regalos y piezas decorativas"],
    adaptable: ["Dibujo, texto o ilustración", "Tamaño y forma", "Combinación de zonas luminiscentes y color", "Una sola pieza o un conjunto"],
    audience: "particular",
  },
];

export const getSolution = (slug: string) => solutions.find((s) => s.slug === slug);
