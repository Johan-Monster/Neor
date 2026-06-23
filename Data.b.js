// ===== BRAIN REGIONS DATA =====
const BRAIN_REGIONS = {
  frontal: {
    name: "Lóbulo Frontal",
    subtitle: "Corteza Prefrontal y Motora",
    color: "#818cf8",
    location: "Situado en la parte anterior del cerebro, detrás de la frente. Es el lóbulo más grande del cerebro humano y representa aproximadamente el 41% de la corteza cerebral total.",
    functions: [
      "Toma de decisiones y planificación",
      "Control del comportamiento y personalidad",
      "Producción del lenguaje hablado (área de Broca)",
      "Movimiento voluntario del cuerpo",
      "Memoria de trabajo y atención",
      "Regulación emocional e impulsos",
      "Resolución de problemas y razonamiento",
    ],
    facts: [
      "El lóbulo frontal es el que más tarda en madurar — no completa su desarrollo hasta los 25 años.",
      "Contiene la corteza prefrontal, considerada el 'centro ejecutivo' del cerebro.",
      "El área de Broca (frontal inferior izquierdo) es esencial para articular el habla.",
    ],
    damage: "Las lesiones pueden causar cambios drásticos de personalidad, dificultad para planificar, impulsividad, agresividad y problemas en el lenguaje expresivo (afasia de Broca). El famoso caso de Phineas Gage ilustró estos efectos.",
    tags: ["Personalidad", "Movimiento", "Lenguaje", "Cognición"],
  },
  parietal: {
    name: "Lóbulo Parietal",
    subtitle: "Procesamiento Sensorial y Espacial",
    color: "#34d399",
    location: "Ubicado en la parte superior del cerebro, detrás del lóbulo frontal y delimitado por la cisura central. Se divide en cortezas somatosensorial primaria y asociativa.",
    functions: [
      "Procesamiento de sensaciones del cuerpo (tacto, temperatura, dolor)",
      "Integración sensorial y percepción espacial",
      "Orientación y navegación espacial",
      "Comprensión del lenguaje (área de Wernicke, parcialmente)",
      "Coordinación ojo-mano",
      "Cálculo matemático y escritura",
      "Reconocimiento de objetos por tacto",
    ],
    facts: [
      "El mapa sensorial del cuerpo en el parietal (homúnculo de Penfield) asigna más área a labios y manos por su alta sensibilidad.",
      "El lóbulo parietal derecho es clave para la atención espacial y la percepción del propio cuerpo.",
      "Lesiones en el parietal pueden causar el síndrome de negligencia espacial unilateral.",
    ],
    damage: "Las lesiones pueden provocar agnosia táctil (incapacidad para reconocer objetos por tacto), negligencia espacial, alexia (incapacidad de leer), acalculia (incapacidad de calcular) y apraxia.",
    tags: ["Sensación", "Espacio", "Tacto", "Matemáticas"],
  },
  temporal: {
    name: "Lóbulo Temporal",
    subtitle: "Audición, Memoria y Lenguaje",
    color: "#fbbf24",
    location: "Localizado en los lados del cerebro, debajo de los lóbulos frontal y parietal, y delimitado por la cisura de Silvio. Contiene estructuras clave como la amígdala y el hipocampo.",
    functions: [
      "Procesamiento del sonido y comprensión del lenguaje oral",
      "Reconocimiento de caras y objetos complejos",
      "Memoria declarativa a largo plazo",
      "Procesamiento emocional (junto a la amígdala)",
      "Interpretación del significado del lenguaje (área de Wernicke)",
      "Procesamiento musical y melódico",
      "Sentido del tiempo y la autobiografía",
    ],
    facts: [
      "El área de Wernicke (temporal superior izquierdo) permite la comprensión del lenguaje.",
      "El hipocampo, dentro del lóbulo temporal, transforma memorias a corto plazo en recuerdos duraderos.",
      "El lóbulo temporal derecho tiene mayor especialización en música y emociones.",
    ],
    damage: "Las lesiones pueden causar afasia de Wernicke (habla fluida pero sin sentido), prosopagnosia (incapacidad de reconocer caras), amnesia severa y alucinaciones auditivas.",
    tags: ["Audición", "Memoria", "Lenguaje", "Emociones"],
  },
  occipital: {
    name: "Lóbulo Occipital",
    subtitle: "Centro de Procesamiento Visual",
    color: "#f87171",
    location: "Situado en la parte posterior del cerebro. Es el más pequeño de los cuatro lóbulos principales y está completamente dedicado al procesamiento visual.",
    functions: [
      "Procesamiento primario de la información visual",
      "Percepción de colores y formas",
      "Reconocimiento de movimientos visuales",
      "Interpretación de patrones y profundidad",
      "Integración con otras áreas para el reconocimiento de objetos",
      "Procesamiento de texto e imágenes escritas",
    ],
    facts: [
      "El 30% de toda la corteza cerebral humana está dedicada al procesamiento visual.",
      "Contiene la corteza visual primaria (V1), donde comienza toda percepción visual consciente.",
      "La corteza visual tiene un mapa topográfico del campo visual: el área central de la visión ocupa más espacio cortical.",
    ],
    damage: "Las lesiones pueden causar ceguera cortical (sin daño en los ojos), alucinaciones visuales, incapacidad para reconocer colores (acromatopsia) o prosopagnosia visual.",
    tags: ["Visión", "Color", "Formas", "Reconocimiento"],
  },
  cerebellum: {
    name: "Cerebelo",
    subtitle: "Coordinación y Equilibrio",
    color: "#22d3ee",
    location: "Localizado en la parte posterior e inferior del cerebro, debajo de los lóbulos occipital y temporal. Representa el 10% del peso del cerebro pero contiene más de la mitad de todas las neuronas.",
    functions: [
      "Coordinación fina del movimiento voluntario",
      "Mantenimiento del equilibrio y postura corporal",
      "Aprendizaje de habilidades motoras",
      "Regulación del tono muscular",
      "Sincronización temporal de movimientos",
      "Ajuste en tiempo real de los movimientos",
      "Participación en funciones cognitivas y emocionales",
    ],
    facts: [
      "Aunque es el 10% del cerebro, contiene más del 50% de las neuronas totales.",
      "Tiene más de 60 billones de sinapsis, más que cualquier otra estructura cerebral.",
      "El cerebelo puede guardar memorias procedimentales, como andar en bicicleta.",
    ],
    damage: "Las lesiones causan ataxia (movimientos descoordinados e inestables), disartria (dificultad para articular el habla), nistagmo (movimientos involuntarios de los ojos) y disdiadococinesia (incapacidad de realizar movimientos alternos rápidos).",
    tags: ["Equilibrio", "Coordinación", "Movimiento", "Motor"],
  },
  brainstem: {
    name: "Tallo Cerebral",
    subtitle: "Centro de Control Vital",
    color: "#fb923c",
    location: "Estructura que conecta el cerebro con la médula espinal, compuesta por el mesencéfalo, la protuberancia (pons) y el bulbo raquídeo. Es evolutivamente la parte más antigua del cerebro.",
    functions: [
      "Control de funciones vitales automáticas (respiración, frecuencia cardíaca)",
      "Regulación de la presión arterial y temperatura",
      "Control de reflejos básicos (deglución, tos, estornudo)",
      "Transmisión de señales entre cerebro y cuerpo",
      "Regulación del ciclo sueño-vigilia (formación reticular)",
      "Control del nivel de conciencia y alerta",
      "Origen de 10 de los 12 pares craneales",
    ],
    facts: [
      "El bulbo raquídeo controla la respiración y el latido cardíaco sin necesidad de pensamiento consciente.",
      "Daños severos en el tallo cerebral pueden causar muerte cerebral aunque el corazón siga latiendo.",
      "Contiene la formación reticular, que es esencial para mantenernos conscientes y alerta.",
    ],
    damage: "Las lesiones son frecuentemente fatales. Pueden causar parálisis, problemas respiratorios, coma, síndrome de cautiverio (locked-in syndrome) o muerte cerebral si el daño es severo.",
    tags: ["Vital", "Reflejos", "Sueño", "Conciencia"],
  },
  corpus: {
    name: "Cuerpo Calloso",
    subtitle: "Puente entre Hemisferios",
    color: "#c084fc",
    location: "Estructura de fibras nerviosas blancas que conecta los dos hemisferios cerebrales. Es la comisura más grande del cerebro humano, compuesta por más de 200 millones de axones.",
    functions: [
      "Comunicación e integración entre hemisferio izquierdo y derecho",
      "Coordinación de actividades que requieren ambos hemisferios",
      "Transferencia de información sensorial y motora",
      "Integración de funciones cognitivas superiores",
      "Sincronización del procesamiento emocional bilateral",
    ],
    facts: [
      "El cuerpo calloso contiene más de 200 millones de fibras nerviosas (axones).",
      "Las mujeres tienen en promedio un cuerpo calloso proporcionalmente más grande que los hombres.",
      "Su sección quirúrgica (callosotomía) puede reducir convulsiones severas en epilepsia.",
    ],
    damage: "La sección del cuerpo calloso produce el 'síndrome de cerebro dividido' donde los dos hemisferios funcionan independientemente. Los pacientes pueden mostrar comportamientos contradictorios controlados por hemisferios diferentes.",
    tags: ["Conexión", "Hemisferios", "Integración", "Comunicación"],
  },
  thalamus: {
    name: "Tálamo",
    subtitle: "Estación Central de Relevo Sensorial",
    color: "#f472b6",
    location: "Estructura par ubicada en el diencéfalo, en el centro del cerebro. Cada mitad (dorsal y ventral) tiene múltiples núcleos con funciones específicas. Es la puerta principal de entrada sensorial a la corteza cerebral.",
    functions: [
      "Retransmisión de información sensorial a la corteza cerebral",
      "Regulación de la conciencia y el estado de alerta",
      "Filtrado de información irrelevante",
      "Sincronización de ritmos cerebrales (ondas theta y delta)",
      "Participación en la memoria y el aprendizaje",
      "Regulación del sueño (junto al hipotálamo)",
      "Modulación del dolor",
    ],
    facts: [
      "Toda la información sensorial (excepto el olfato) pasa por el tálamo antes de llegar a la corteza.",
      "Se le llama 'la puerta de la conciencia' porque regula qué información llega al nivel consciente.",
      "El tálamo tiene más de 50 núcleos, cada uno con funciones específicas.",
    ],
    damage: "Las lesiones tálamicas pueden causar el síndrome de dolor talámico, pérdida de sensaciones, amnesia, alteraciones de la conciencia y cambios en el comportamiento emocional.",
    tags: ["Relevo", "Sensación", "Conciencia", "Filtrado"],
  },
  hypothalamus: {
    name: "Hipotálamo",
    subtitle: "Regulador Maestro del Cuerpo",
    color: "#a78bfa",
    location: "Pequeña estructura ubicada debajo del tálamo, en la base del cerebro, sobre la hipófisis (glándula pituitaria). Pesa solo 4 gramos pero controla funciones vitales fundamentales.",
    functions: [
      "Control de hambre, sed y saciedad",
      "Regulación de la temperatura corporal",
      "Control del ciclo sueño-vigilia",
      "Regulación hormonal via hipófisis (glándula pituitaria)",
      "Respuesta al estrés (eje HPA)",
      "Control de la conducta sexual y reproductiva",
      "Regulación de emociones básicas",
    ],
    facts: [
      "Pesa solo 4 gramos pero controla la mayor parte del sistema hormonal del cuerpo.",
      "Activa la respuesta de 'lucha o huida' liberando hormonas de estrés al torrente sanguíneo.",
      "Contiene el 'reloj biológico' (núcleo supraquiasmático) que regula los ritmos circadianos.",
    ],
    damage: "Las lesiones pueden causar diabetes insípida, obesidad severa, trastornos del sueño, infertilidad, problemas de termorregulación y alteraciones profundas de personalidad.",
    tags: ["Hormonas", "Hambre", "Temperatura", "Sueño"],
  },
  amygdala: {
    name: "Amígdala",
    subtitle: "Centro del Miedo y las Emociones",
    color: "#fb7185",
    location: "Estructura en forma de almendra ubicada en la profundidad del lóbulo temporal medial, justo delante del hipocampo. Existe una en cada hemisferio cerebral.",
    functions: [
      "Procesamiento del miedo y respuestas de defensa",
      "Modulación de la memoria emocional",
      "Detección de amenazas en el entorno",
      "Regulación de emociones sociales (envidia, culpa, orgullo)",
      "Activación de la respuesta de estrés agudo",
      "Condicionamiento emocional",
      "Procesamiento de expresiones faciales",
    ],
    facts: [
      "La amígdala procesa el miedo tan rápido que reaccionamos antes de saber conscientemente por qué.",
      "Su actividad excesiva está relacionada con los trastornos de ansiedad y PTSD.",
      "Es más activa en hombres ante imágenes violentas y en mujeres ante expresiones faciales negativas.",
    ],
    damage: "Las lesiones bilaterales producen el síndrome de Klüver-Bucy: falta total de miedo, hipersexualidad y tranquilidad extrema incluso ante amenazas mortales. Fue descrito en monos con amígdalas extirpadas.",
    tags: ["Miedo", "Emociones", "Amenaza", "Estrés"],
  },
  hippocampus: {
    name: "Hipocampo",
    subtitle: "Almacén de la Memoria",
    color: "#4ade80",
    location: "Estructura curva en forma de caballito de mar (de ahí su nombre) ubicada en el lóbulo temporal medial. Existe uno en cada hemisferio y forma parte del sistema límbico.",
    functions: [
      "Formación y consolidación de nuevas memorias",
      "Memoria espacial y navegación",
      "Aprendizaje declarativo (hechos y eventos)",
      "Vinculación de recuerdos con contextos emocionales",
      "Memoria episódica autobiográfica",
      "Regulación del estrés (inhibición del eje HPA)",
      "Procesamiento del contexto en el aprendizaje",
    ],
    facts: [
      "Los taxistas de Londres tienen hipocampos más grandes que el promedio, por memorizar miles de calles.",
      "Es una de las pocas regiones del cerebro adulto donde nacen nuevas neuronas (neurogénesis adulta).",
      "El paciente H.M., tras la extirpación de sus hipocampos, nunca pudo formar nuevos recuerdos.",
    ],
    damage: "Las lesiones bilaterales causan amnesia anterógrada severa: la persona puede recordar el pasado pero es incapaz de formar nuevos recuerdos. También se ve gravemente dañado en el Alzheimer desde etapas tempranas.",
    tags: ["Memoria", "Aprendizaje", "Navegación", "Limbico"],
  },
  insula: {
    name: "Ínsula",
    subtitle: "Conciencia Corporal e Interocepción",
    color: "#38bdf8",
    location: "Lóbulo 'oculto' situado en la profundidad de la cisura de Silvio, cubierto por partes del lóbulo frontal, parietal y temporal. Solo visible al separar esos lóbulos.",
    functions: [
      "Interocepción: percepción de sensaciones del interior del cuerpo",
      "Procesamiento del dolor y temperatura",
      "Regulación emocional y empatía",
      "Integración de sensaciones viscerales (náuseas, hambre)",
      "Procesamiento del gusto",
      "Conciencia de sí mismo y del propio cuerpo",
      "Adicción y craving (antojos)",
    ],
    facts: [
      "La ínsula se activa cuando sentimos disgusto, vergüenza y empatía hacia el dolor ajeno.",
      "Es un área clave en las adicciones: desactivarla en ratas hace que dejen de querer nicotina.",
      "La ínsula anterior integra señales corporales con estados emocionales para crear 'sentimientos conscientes'.",
    ],
    damage: "Las lesiones pueden producir anosognosia (falta de conciencia de la propia enfermedad), problemas del gusto, dificultades en el procesamiento del dolor y en algunos casos, reducción drástica de la adicción al tabaco.",
    tags: ["Interocepción", "Empatía", "Gusto", "Consciencia"],
  },
  motor: {
    name: "Corteza Motora",
    subtitle: "Control del Movimiento Voluntario",
    color: "#facc15",
    location: "Banda de corteza ubicada en la parte posterior del lóbulo frontal, justo delante de la cisura central (surco de Rolando). Incluye la corteza motora primaria (M1) y la corteza premotora.",
    functions: [
      "Planificación y ejecución de movimientos voluntarios",
      "Control fino de movimientos de manos, dedos y cara",
      "Integración de información sensorial para el movimiento",
      "Aprendizaje motor y automatización de movimientos",
      "Control de la fuerza y velocidad del movimiento",
    ],
    facts: [
      "El 'homúnculo motor' muestra que manos, cara y lengua tienen la mayor representación en M1.",
      "Las neuronas de la corteza motora primaria envían señales directamente a los músculos a través de la vía piramidal.",
      "La corteza motora derecha controla el lado izquierdo del cuerpo y viceversa.",
    ],
    damage: "Las lesiones causan parálisis o debilidad (paresia) del lado opuesto del cuerpo (hemiparesia contralateral), espasticidad muscular y pérdida de movimientos finos. Es la causa más común de parálisis tras un accidente cerebrovascular.",
    tags: ["Movimiento", "Motor", "Parálisis", "Control"],
  },
  visual: {
    name: "Corteza Visual",
    subtitle: "Procesamiento Visual Primario",
    color: "#f97316",
    location: "Localizada en el lóbulo occipital, principalmente en la corteza visual primaria (V1) alrededor del surco calcarino. Es la primera área de la corteza que procesa la información que viene de los ojos.",
    functions: [
      "Recepción y procesamiento inicial de señales visuales",
      "Detección de bordes, contraste y orientación",
      "Percepción del movimiento visual",
      "Procesamiento de la profundidad y percepción 3D",
      "Organización del campo visual completo",
      "Base para el reconocimiento de objetos y caras",
    ],
    facts: [
      "V1 es la única área cortical donde el daño produce ceguera absoluta en la región correspondiente del campo visual.",
      "Algunas personas con daño en V1 tienen 'visión ciega' (blindsight): reaccionan a estímulos sin verlos conscientemente.",
      "La corteza visual procesa más de 36,000 bits de información por hora desde los ojos.",
    ],
    damage: "Las lesiones en V1 producen escotomas (áreas ciegas) en el campo visual. Si el daño es bilateral completo, resulta en ceguera cortical total aunque los ojos estén intactos. También puede producir alucinaciones visuales complejas.",
    tags: ["Visión", "Color", "Movimiento", "Percepción"],
  },
};

// ===== QUIZ QUESTIONS =====
const QUIZ_QUESTIONS = [
  {
    question: "¿Qué estructura cerebral es conocida como 'el centro del miedo'?",
    correct: "Amígdala",
    options: ["Hipocampo", "Amígdala", "Tálamo", "Hipotálamo"],
    explanation: "La amígdala procesa el miedo y las respuestas emocionales de defensa. Sus lesiones bilaterales eliminan completamente la respuesta al miedo.",
  },
  {
    question: "¿Cuál es la función principal del hipocampo?",
    correct: "Formación de nuevos recuerdos",
    options: ["Control del movimiento", "Regulación hormonal", "Formación de nuevos recuerdos", "Procesamiento visual"],
    explanation: "El hipocampo es esencial para convertir memorias a corto plazo en recuerdos duraderos. Sin él, como demostró el paciente H.M., es imposible formar nuevas memorias.",
  },
  {
    question: "¿Qué lóbulo cerebral se especializaprincipalmente en el procesamiento visual?",
    correct: "Lóbulo Occipital",
    options: ["Lóbulo Frontal", "Lóbulo Temporal", "Lóbulo Parietal", "Lóbulo Occipital"],
    explanation: "El lóbulo occipital contiene la corteza visual primaria y está completamente dedicado al procesamiento de la información visual.",
  },
  {
    question: "¿Qué estructura conecta los dos hemisferios del cerebro?",
    correct: "Cuerpo Calloso",
    options: ["Tálamo", "Cuerpo Calloso", "Hipotálamo", "Cerebelo"],
    explanation: "El cuerpo calloso es un puente de más de 200 millones de fibras nerviosas que conecta y permite la comunicación entre los hemisferios izquierdo y derecho.",
  },
  {
    question: "¿Cuál es la función principal del cerebelo?",
    correct: "Coordinación del movimiento y equilibrio",
    options: ["Procesar emociones", "Coordinar el movimiento y el equilibrio", "Regular el sueño", "Producir hormonas"],
    explanation: "El cerebelo coordina el movimiento voluntario fino y mantiene el equilibrio. Aunque es el 10% del cerebro, contiene más del 50% de las neuronas.",
  },
  {
    question: "¿Qué lóbulo cerebral contiene el área de Broca, importante para producir el lenguaje?",
    correct: "Lóbulo Frontal",
    options: ["Lóbulo Occipital", "Lóbulo Parietal", "Lóbulo Temporal", "Lóbulo Frontal"],
    explanation: "El área de Broca se encuentra en la parte inferior izquierda del lóbulo frontal. Las lesiones aquí causan afasia de Broca: dificultad para producir habla.",
  },
  {
    question: "¿Qué estructura actúa como 'estación de relevo' para casi toda la información sensorial hacia la corteza cerebral?",
    correct: "Tálamo",
    options: ["Hipocampo", "Cerebelo", "Tálamo", "Amígdala"],
    explanation: "El tálamo recibe información de casi todos los sentidos (excepto el olfato) y la retransmite a las áreas correspondientes de la corteza cerebral.",
  },
  {
    question: "¿Qué estructura regula el hambre, la sed y la temperatura corporal?",
    correct: "Hipotálamo",
    options: ["Tálamo", "Hipotálamo", "Lóbulo Frontal", "Ínsula"],
    explanation: "El hipotálamo es el regulador maestro de funciones homeostáticas del cuerpo: controla hambre, sed, temperatura, sueño y el sistema hormonal a través de la hipófisis.",
  },
  {
    question: "¿Cuál es la principal función de la ínsula cerebral?",
    correct: "Interocepción y conciencia corporal",
    options: ["Control del movimiento fino", "Interocepción y conciencia corporal", "Procesamiento del color", "Producción hormonal"],
    explanation: "La ínsula procesa las sensaciones internas del cuerpo (interocepción), integra estados emocionales y corporales, y es clave para la empatía y la conciencia de uno mismo.",
  },
  {
    question: "¿Qué lóbulo cerebral contiene el área de Wernicke, esencial para comprender el lenguaje?",
    correct: "Lóbulo Temporal",
    options: ["Lóbulo Frontal", "Lóbulo Parietal", "Lóbulo Temporal", "Lóbulo Occipital"],
    explanation: "El área de Wernicke se encuentra en el lóbulo temporal superior izquierdo. Las lesiones aquí producen afasia de Wernicke: habla fluida pero sin comprensión ni sentido.",
  },
];

// ===== APP STATE =====
let selectedRegion = null;
let currentView = "explorer";
let quizState = { current: 0, score: 0, answered: false, shuffledQuestions: [] };

// ===== INIT =====
document.addEventListener("DOMContentLoaded", () => {
  createParticles();
  setupNavigation();
  setupBrainInteractions();
  buildRegionsGrid();
  setupClosePanel();
  initQuiz();
});

// ===== PARTICLES =====
function createParticles() {
  const container = document.getElementById("particles-container");
  const colors = ["#818cf8", "#c084fc", "#f472b6", "#38bdf8", "#34d399"];
  for (let i = 0; i < 40; i++) {
    const p = document.createElement("div");
    p.className = "particle";
    const color = colors[Math.floor(Math.random() * colors.length)];
    const duration = 8 + Math.random() * 15;
    const delay = Math.random() * 12;
    const left = Math.random() * 100;
    const drift = (Math.random() - 0.5) * 200;
    p.style.cssText = `
      left: ${left}%;
      background: ${color};
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
      --drift: ${drift}px;
      width: ${1 + Math.random() * 3}px;
      height: ${1 + Math.random() * 3}px;
    `;
    container.appendChild(p);
  }
}

// ===== NAVIGATION =====
function setupNavigation() {
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const view = link.dataset.view;
      switchView(view);
    });
  });
}

function switchView(view) {
  currentView = view;
  document.querySelectorAll(".nav-link").forEach((l) => {
    l.classList.toggle("active", l.dataset.view === view);
  });
  document.getElementById("view-explorer").style.display = view === "explorer" ? "" : "none";
  document.getElementById("info-panel").style.display = view === "explorer" ? "" : "none";
  document.getElementById("view-regions").style.display = view === "regions" ? "" : "none";
  document.getElementById("view-quiz").style.display = view === "quiz" ? "" : "none";
}

// ===== BRAIN INTERACTIONS =====
function setupBrainInteractions() {
  const regions = document.querySelectorAll(".brain-region");
  const labels = document.querySelectorAll(".svg-label");
  const tooltip = document.getElementById("brain-tooltip");
  const tooltipName = document.getElementById("tooltip-name");
  const tooltipColor = document.getElementById("tooltip-color");

  const handleRegionClick = (regionKey) => {
    if (!BRAIN_REGIONS[regionKey]) return;
    selectedRegion = regionKey;
    document.querySelectorAll(".brain-region").forEach((r) => r.classList.remove("active"));
    document.querySelectorAll(`[data-region="${regionKey}"]`).forEach((el) => {
      if (el.classList.contains("brain-region")) el.classList.add("active");
    });
    showInfoPanel(regionKey);
  };

  regions.forEach((region) => {
    const key = region.dataset.region;
    const data = BRAIN_REGIONS[key];
    if (!data) return;

    region.addEventListener("mouseenter", () => {
      tooltipName.textContent = data.name;
      tooltipColor.style.background = data.color;
    });

    region.addEventListener("mouseleave", () => {
      tooltipName.textContent = selectedRegion ? BRAIN_REGIONS[selectedRegion]?.name : "Haz clic en una región";
      tooltipColor.style.background = selectedRegion ? BRAIN_REGIONS[selectedRegion]?.color : "#818cf8";
    });

    region.addEventListener("click", () => handleRegionClick(key));
  });

  labels.forEach((label) => {
    const key = label.dataset.region;
    label.addEventListener("click", () => handleRegionClick(key));
  });
}

// ===== INFO PANEL =====
function showInfoPanel(regionKey) {
  const data = BRAIN_REGIONS[regionKey];
  if (!data) return;

  document.getElementById("panel-placeholder").style.display = "none";
  const content = document.getElementById("panel-content");
  content.style.display = "block";

  document.getElementById("panel-color-bar").style.background = data.color;
  document.getElementById("panel-title").textContent = data.name;
  document.getElementById("panel-subtitle").textContent = data.subtitle;
  document.getElementById("panel-location").textContent = data.location;
  document.getElementById("panel-damage").textContent = data.damage;

  const funcList = document.getElementById("panel-functions");
  funcList.innerHTML = data.functions.map((f) => `<li>${f}</li>`).join("");

  const factsGrid = document.getElementById("panel-facts");
  factsGrid.innerHTML = data.facts.map((f) => `<div class="fact-item">${f}</div>`).join("");
}

function setupClosePanel() {
  document.getElementById("close-panel-btn").addEventListener("click", () => {
    document.getElementById("panel-content").style.display = "none";
    document.getElementById("panel-placeholder").style.display = "flex";
    document.querySelectorAll(".brain-region").forEach((r) => r.classList.remove("active"));
    selectedRegion = null;
  });
}

// ===== REGIONS GRID =====
function buildRegionsGrid() {
  const grid = document.getElementById("regions-grid");
  Object.entries(BRAIN_REGIONS).forEach(([key, data]) => {
    const card = document.createElement("div");
    card.className = "region-card";
    card.style.setProperty("--card-color", data.color);
    card.innerHTML = `
      <div class="region-card-header">
        <div class="region-card-dot" style="background:${data.color}; box-shadow: 0 0 8px ${data.color}55"></div>
        <span class="region-card-name">${data.name}</span>
      </div>
      <div class="region-card-subtitle">${data.subtitle}</div>
      <p class="region-card-desc">${data.location}</p>
      <div class="region-card-tags">
        ${data.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
      </div>
    `;
    card.addEventListener("click", () => {
      switchView("explorer");
      setTimeout(() => {
        showInfoPanel(key);
        const svgRegion = document.getElementById(`region-${key}`);
        if (svgRegion) {
          document.querySelectorAll(".brain-region").forEach((r) => r.classList.remove("active"));
          svgRegion.classList.add("active");
          svgRegion.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }, 100);
    });
    grid.appendChild(card);
  });
}

// ===== QUIZ =====
function initQuiz() {
  quizState.shuffledQuestions = [...QUIZ_QUESTIONS].sort(() => Math.random() - 0.5).slice(0, 10);
  quizState.current = 0;
  quizState.score = 0;
  quizState.answered = false;
  document.getElementById("quiz-score").textContent = "0";
  document.getElementById("quiz-result").style.display = "none";
  document.getElementById("quiz-card").style.display = "block";
  renderQuestion();

  document.getElementById("restart-quiz-btn").addEventListener("click", () => {
    quizState.shuffledQuestions = [...QUIZ_QUESTIONS].sort(() => Math.random() - 0.5).slice(0, 10);
    quizState.current = 0;
    quizState.score = 0;
    document.getElementById("quiz-score").textContent = "0";
    document.getElementById("quiz-result").style.display = "none";
    document.getElementById("quiz-card").style.display = "block";
    renderQuestion();
  });
}

function renderQuestion() {
  const q = quizState.shuffledQuestions[quizState.current];
  const total = quizState.shuffledQuestions.length;

  document.getElementById("quiz-progress-fill").style.width = `${((quizState.current + 1) / total) * 100}%`;
  document.getElementById("quiz-progress-text").textContent = `Pregunta ${quizState.current + 1} / ${total}`;
  document.getElementById("quiz-question").textContent = q.question;
  document.getElementById("quiz-feedback").style.display = "none";
  quizState.answered = false;

  const letters = ["A", "B", "C", "D"];
  const shuffledOptions = [...q.options].sort(() => Math.random() - 0.5);
  const optContainer = document.getElementById("quiz-options");
  optContainer.innerHTML = shuffledOptions
    .map(
      (opt, i) => `
    <button class="quiz-option" id="opt-${i}" onclick="selectOption(this, '${opt}', '${q.correct}', '${q.explanation.replace(/'/g, "\\'")}')">
      <span class="option-letter">${letters[i]}</span>
      ${opt}
    </button>
  `
    )
    .join("");
}

function selectOption(btn, selected, correct, explanation) {
  if (quizState.answered) return;
  quizState.answered = true;

  const allOpts = document.querySelectorAll(".quiz-option");
  allOpts.forEach((opt) => {
    opt.disabled = true;
    if (opt.textContent.trim().endsWith(correct)) {
      opt.classList.add("correct");
    }
  });

  const isCorrect = selected === correct;
  if (isCorrect) {
    btn.classList.add("correct");
    quizState.score++;
    document.getElementById("quiz-score").textContent = quizState.score;
  } else {
    btn.classList.add("wrong");
  }

  const feedback = document.getElementById("quiz-feedback");
  feedback.style.display = "block";
  feedback.className = `quiz-feedback ${isCorrect ? "correct-fb" : "wrong-fb"}`;
  feedback.innerHTML = `<strong>${isCorrect ? "✓ ¡Correcto!" : "✗ Incorrecto"}</strong> — ${explanation}`;

  setTimeout(() => nextQuestion(), 2800);
}

function nextQuestion() {
  quizState.current++;
  if (quizState.current >= quizState.shuffledQuestions.length) {
    showQuizResult();
  } else {
    renderQuestion();
  }
}

function showQuizResult() {
  document.getElementById("quiz-card").style.display = "none";
  const result = document.getElementById("quiz-result");
  result.style.display = "block";
  document.getElementById("quiz-progress-fill").style.width = "100%";

  const score = quizState.score;
  let emoji, title, text;
  if (score >= 9) {
    emoji = "🧠"; title = "¡Neurocientifico!"; text = "¡Increíble! Dominas la neuroanatomía. Tu cerebro conoce muy bien... el cerebro.";
  } else if (score >= 7) {
    emoji = "🎓"; title = "¡Excelente!"; text = "Muy buen conocimiento sobre el cerebro humano. Sigue aprendiendo.";
  } else if (score >= 5) {
    emoji = "👍"; title = "¡Bien hecho!"; text = "Tienes una buena base. Sigue explorando las regiones del NeuroAtlas.";
  } else {
    emoji = "📚"; title = "¡Sigue aprendiendo!"; text = "El cerebro es fascinante. Vuelve al explorador para aprender más sobre cada región.";
  }

  document.getElementById("result-emoji").textContent = emoji;
  document.getElementById("result-title").textContent = title;
  document.getElementById("result-text").textContent = text;
  document.getElementById("final-score").textContent = score;
}
