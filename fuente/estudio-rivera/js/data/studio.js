// Datos editoriales, metodología, servicios, preguntas frecuentes, contacto y textos legales
// de Estudio Rivera (sitio de demostración de calidad comercial con datos ilustrativos).

export const studioInfo = {
  name: 'Estudio Rivera',
  architect: 'Alejandro Rivera',
  city: 'Cuernavaca, Morelos, México',
  address: 'Calle de Ejemplo 412, Cuernavaca, Morelos (dirección ficticia)',
  email: 'estudio@rivera-arquitectura.example',
  privacyEmail: 'privacidad@rivera-arquitectura.example',
  phone: '777 000 0000 (número ficticio)',
  hours: 'Lunes a viernes · 9:00 a 18:00 h (centro de México)',
  atelierImage: 'assets/images/estudio-taller.webp',
  metrics: [
    { value: '14+', label: 'Años de práctica en clima cálido' },
    { value: '28', label: 'Obras y anteproyectos desarrollados' },
    { value: '4', label: 'Estados de la República Mexicana' },
    { value: '100 %', label: 'Modelado solar y topográfico 3D' },
  ],
  pillars: [
    {
      title: 'Topografía sin imposiciones',
      desc: 'Leemos las curvas de nivel, escurrimientos y arbolado existente antes de trazar el primer muro para reducir excavaciones y preservar el paisaje.',
      accent: 'blue',
    },
    {
      title: 'Confort climático pasivo',
      desc: 'Cada volumen se orienta con cálculos reales de asoleamiento y ventilación cruzada, usando aleros, celosías y masa térmica para disminuir el consumo energético.',
      accent: 'green',
    },
    {
      title: 'Claridad estructural y material',
      desc: 'Trabajamos con concreto aparente, piedra volcánica regional, estuco a la cal y maderas certificadas que envejecen con dignidad y requieren mínimo mantenimiento.',
      accent: 'yellow',
    },
    {
      title: 'Transparencia digital para el cliente',
      desc: 'Cada cliente recorre su anteproyecto en plano interactivo, maqueta 3D por capas y simulador de sombras reales antes de autorizar la etapa ejecutiva.',
      accent: 'red',
    },
  ],
  process: [
    {
      step: '01',
      title: 'Levantamiento y diagnóstico',
      duration: '2 a 3 semanas',
      summary: 'Estudio topográfico, carta solar, vientos dominantes, mecánica de suelos preliminar y revisión de normativa municipal.',
      deliverables: ['Plano topográfico y curvas de nivel', 'Estudio de soleamiento y vistas', 'Programa arquitectónico y viabilidad'],
    },
    {
      step: '02',
      title: 'Anteproyecto y visor 3D',
      duration: '4 a 6 semanas',
      summary: 'Desarrollo volumétrico, distribución espacial, paleta de materiales y entrega de un visor interactivo con sombras reales y corte en planta.',
      deliverables: ['Plantas, cortes y fachadas conceptuales', 'Modelo 3D interactivo navegable', 'Renders fotorrealistas y estimado de obra'],
    },
    {
      step: '03',
      title: 'Proyecto ejecutivo integral',
      duration: '6 a 10 semanas',
      summary: 'Planos constructivos al detalle coordinados con ingeniería estructural, hidráulica, sanitaria, eléctrica y paisaje.',
      deliverables: ['Carpeta ejecutiva para licencia de obra', 'Catálogo de conceptos y especificaciones', 'Presupuesto paramétrico y ruta crítica'],
    },
    {
      step: '04',
      title: 'Dirección y obra',
      duration: 'Según alcance',
      summary: 'Supervisión arquitectónica periódica, control de calidad en acabados y acompañamiento técnico hasta la entrega final.',
      deliverables: ['Bitácora semanal con avance fotográfico', 'Revisión de estimaciones y muestras', 'Manual de mantenimiento y planos as-built'],
    },
  ],
  services: [
    {
      id: 'residencial',
      icon: 'building',
      tag: 'Obra nueva',
      title: 'Vivienda unifamiliar y residencias en pendiente',
      desc: 'Diseño integral desde el levantamiento del terreno hasta la dirección arquitectónica para casas de descanso o residencia permanente.',
      bullets: ['Resolución en terrenos irregulares y barrancas', 'Integración de terrazas, pérgolas y jardines nativos', 'Acompañamiento completo ante trámites locales'],
    },
    {
      id: 'rehabilitacion',
      icon: 'ruler',
      tag: 'Intervención',
      title: 'Rehabilitación, ampliaciones y casas patio',
      desc: 'Recuperación de inmuebles existentes para mejorar su iluminación natural, eficiencia térmica y secuencia espacial sin perder carácter.',
      bullets: ['Diagnóstico estructural y bioclimático', 'Apertura de patios y ventilación cruzada', 'Actualización de instalaciones y acabados minerales'],
    },
    {
      id: 'pabellones',
      icon: 'leaf',
      tag: 'Escala cultural y hospitalidad',
      title: 'Pabellones, estudios-taller y hospitalidad boutique',
      desc: 'Espacios serenos para cultura, trabajo creativo o alojamiento de baja densidad con fuerte vínculo hacia el paisaje.',
      bullets: ['Arquitectura modular o de baja huella en suelo', 'Captación pluvial y tratamiento natural de aguas', 'Diseño de mobiliario fijo e iluminación arquitectónica'],
    },
    {
      id: 'bim',
      icon: 'isoView',
      tag: 'Visualización',
      title: 'Modelado 3D interactivo y consultoría solar',
      desc: 'Visualización arquitectónica precisa para clientes e inversionistas que desean comprender cada decisión espacial antes de construir.',
      bullets: ['Visores web 3D sin instalación de software', 'Simulación de sombras para solsticios y equinoccios', 'Renders fotorrealistas exteriores e interiores'],
    },
  ],
  recognitions: [
    { year: '2025', award: 'Selección Regional · Arquitectura Residencial en Clima Cálido', project: 'Casa Patio Laurel' },
    { year: '2024', award: 'Mención en Diseño Bioclimático y Paisaje', project: 'Pabellón Tepozteco' },
    { year: '2023', award: 'Publicación Editorial · Vivienda Contemporánea en Pendiente', project: 'Mirador Acapantzingo' },
  ],
  faqs: [
    {
      q: '¿Cómo se inicia un proyecto con Estudio Rivera?',
      a: 'Comenzamos con una reunión diagnóstica sin costo (presencial en Cuernavaca o por videollamada) para conocer tu terreno, programa de necesidades, presupuesto objetivo y tiempos. Con esa información entregamos una propuesta detallada de honorarios y calendario por etapas.',
    },
    {
      q: '¿Trabajan únicamente en Morelos o también en otros estados?',
      a: 'Nuestra sede está en Cuernavaca, Morelos, y desarrollamos proyectos habitualmente en Jiutepec, Tepoztlán, Valle de Bravo, Ciudad de México, Puebla y Querétaro. Para proyectos en otras regiones combinamos visitas clave al sitio con seguimiento digital y gemelo 3D.',
    },
    {
      q: '¿Cuánto tiempo toma diseñar una casa completa?',
      a: 'Una vivienda unifamiliar de entre 180 y 350 m² suele requerir de 3 a 5 meses desde el levantamiento topográfico hasta la entrega de la carpeta de proyecto ejecutivo lista para licencia y cotización de obra.',
    },
    {
      q: '¿Qué incluye el visor 3D interactivo que entregan durante el anteproyecto?',
      a: 'Al igual que en la demostración de Casa Umbral en este sitio, el cliente recibe un enlace privado donde puede recorrer su proyecto en plano a escala, girar la maqueta 3D, separar niveles por capas, hacer cortes en planta y probar la incidencia real del sol en cualquier hora y época del año.',
    },
    {
      q: '¿Los proyectos y datos mostrados en esta web son reales?',
      a: 'Este sitio ha sido elaborado como una web de ejemplo de nivel comercial para demostrar capacidades de diseño editorial, visualización interactiva 3D y cumplimiento informativo. Los proyectos, cifras y datos de contacto son ilustrativos.',
    },
  ],
  privacyUpdated: '19 de diciembre de 2026',
};
