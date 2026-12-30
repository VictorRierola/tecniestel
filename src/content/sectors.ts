/** Planta esquemática de cada sector (viewBox 0 0 240 150). */
export type SectorPlan = { walls: string; detail: string; route: string; start: [number, number] };
export type Sector = { id: string; name: string; need: string; plan: SectorPlan };

export const sectors: Sector[] = [
  {
    id: "industria", name: "Industria y fábricas",
    need: "Superficies amplias, maquinaria y pasos que deben distinguirse a distancia.",
    plan: {
      walls: "M10 10H230V140H176M150 140H10V10M10 96H66V140",
      detail: "M34 28H92V44H34ZM34 58H92V74H34ZM116 28H206V44H116ZM116 58H206V74H116ZM92 98H138V116H92Z",
      route: "M50 51H104V86H163V136", start: [50, 51],
    },
  },
  {
    id: "sanidad", name: "Hospitales y centros sanitarios",
    need: "Pacientes y visitas que no conocen el edificio y necesitan indicaciones claras.",
    plan: {
      walls: "M80 10H160V48H230V102H160V140H80V102H10V84M10 66V48H80V10",
      detail: "M80 48V62M80 88V102M160 48V62M160 88V102M106 10V48M134 10V48M106 102V140M134 102V140M184 48V66M208 48V66M184 102V84M208 102V84M34 48V62M58 48V62",
      route: "M196 75H120V75H14", start: [196, 75],
    },
  },
  {
    id: "hoteles", name: "Hoteles",
    need: "Huéspedes que pasan pocas noches y deben orientarse sin conocer las plantas.",
    plan: {
      walls: "M10 20H230V130H10V84M10 66V20",
      detail: "M10 62H30M42 62H70M82 62H110M122 62H150M162 62H190M202 62H230M50 20V62M90 20V62M130 20V62M170 20V62M10 88H30M42 88H70M82 88H110M122 88H150M162 88H190M202 88H230M50 88V130M90 88V130M130 88V130M170 88V130",
      route: "M156 38V75H14", start: [156, 38],
    },
  },
  {
    id: "residencial", name: "Edificios residenciales",
    need: "Escaleras, portales y garajes comunes que se recorren a cualquier hora.",
    plan: {
      walls: "M40 10H200V140H132M108 140H40V10",
      detail: "M104 10V58M136 10V58M40 76H88M152 76H200M88 76V140M152 76V140M104 18H136M104 26H136M104 34H136M104 42H136M104 50H136M104 58H112M128 58H136",
      route: "M120 24V136", start: [120, 24],
    },
  },
  {
    id: "oficinas", name: "Oficinas y edificios corporativos",
    need: "Plantas diáfanas, salas y núcleos de comunicación con una imagen cuidada.",
    plan: {
      walls: "M10 10H230V140H10V122M10 104V10",
      detail: "M92 48H148V98H92ZM10 40H52V10M188 10V40H230M28 58H64V70H28ZM28 80H64V92H28ZM176 60H212V72H176ZM176 82H212V94H176ZM176 104H212V116H176Z",
      route: "M194 50H162V113H14", start: [194, 50],
    },
  },
  {
    id: "comercial", name: "Centros comerciales",
    need: "Mucha afluencia, recorridos largos y varias salidas que hay que repartir.",
    plan: {
      walls: "M10 30 50 10H190L230 30V120L190 140H132M108 140H50L10 120Z",
      detail: "M10 52H60V96H10M230 52H180V96H230M82 10V42H158V10M120 10V42M82 140V108H100M158 140V108H140M106 66H134V84H106Z",
      route: "M34 108 72 108 72 98H120V136", start: [34, 108],
    },
  },
  {
    id: "educacion", name: "Centros educativos",
    need: "Grupos numerosos que se mueven a la vez y mensajes fáciles de entender.",
    plan: {
      walls: "M10 10H230V140H168V66H72V140H10V48M10 30V10",
      detail: "M10 66H28M44 66H72M10 104H56M56 66V84M56 96V140M72 48V10M120 10V48M168 10V48M72 48H88M104 48H136M152 48H168M168 66H196M212 66H230M184 104H230M184 78V92M184 104V140",
      route: "M204 122V57H14M144 30V57", start: [204, 122],
    },
  },
  {
    id: "publico", name: "Instalaciones públicas",
    need: "Personas de todas las edades en espacios abiertos a cualquiera.",
    plan: {
      walls: "M20 140V54C20 -4 220 -4 220 54V140H134M106 140H20",
      detail: "M52 66C62 26 178 26 188 66M68 74C76 44 164 44 172 74M84 82C90 62 150 62 156 82M20 104H50M190 104H220M84 96H156",
      route: "M60 88V116H120V136M180 88V116H120", start: [60, 88],
    },
  },
];
