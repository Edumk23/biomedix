export const SUBJECTS = [
  {
    id: 'electronica',
    title: 'Electrónica Médica',
    icon: 'Cpu',
    color: 'bg-blue-400',
    description: 'Circuitos y componentes.',
    levels: [
      { id: 'e1', title: 'Fundamentos de Electricidad', xp: 100, questions: [
          { type: 'choice', q: '¿Qué es la corriente eléctrica?', options: ['Flujo de electrones', 'Presión de electrones', 'Oposición al flujo'], correct: 0 },
          { type: 'choice', q: '¿Qué sucede si sube el voltaje en una resistencia fija?', options: ['Sube corriente', 'Baja corriente', 'Nada'], correct: 0 },
          { type: 'choice', q: 'Unidad de medida de la potencia eléctrica:', options: ['Vatios (W)', 'Voltios (V)', 'Amperios (A)'], correct: 0 },
          { type: 'choice', q: '¿Qué mide un voltímetro?', options: ['Diferencia de potencial', 'Intensidad', 'Resistencia'], correct: 0 },
          { type: 'choice', q: 'La Ley de Ohm relaciona:', options: ['V, I, R', 'P, V, T', 'F, m, a'], correct: 0 },
          { type: 'choice', q: 'Si R=10Ω y V=100V, la corriente es:', options: ['10A', '1000A', '1A'], correct: 0 },
          { type: 'choice', q: '¿Cuál es el símbolo de la corriente?', options: ['I', 'V', 'R'], correct: 0 }
      ] },
      { id: 'e2', title: 'Resistencias y Código de Colores', xp: 110, questions: [
          { type: 'choice', q: '¿Para qué sirve una resistencia?', options: ['Limitar corriente', 'Almacenar carga', 'Amplificar'], correct: 0 },
          { type: 'choice', q: '¿Qué color representa el número 0?', options: ['Negro', 'Marrón', 'Rojo'], correct: 0 },
          { type: 'choice', q: 'Resistencias en serie:', options: ['Se suman', 'Se restan', 'Se promedian'], correct: 0 },
          { type: 'choice', q: '¿Qué indica la cuarta banda?', options: ['Tolerancia', 'Voltaje', 'Temperatura'], correct: 0 },
          { type: 'choice', q: '¿Cuál es la unidad de resistencia?', options: ['Ohmio', 'Faradio', 'Henrio'], correct: 0 },
          { type: 'choice', q: 'Resistencias en paralelo de igual valor:', options: ['Se dividen entre N', 'Se multiplican', 'Se cancelan'], correct: 0 },
          { type: 'choice', q: 'Color de tolerancia 5%:', options: ['Dorado', 'Plateado', 'Marrón'], correct: 0 }
      ] },
      { id: 'e3', title: 'Componentes Pasivos: Capacitores', xp: 120, questions: [
          { type: 'choice', q: '¿Qué mide la capacitancia?', options: ['Faradios', 'Ohmios', 'Voltios'], correct: 0 },
          { type: 'choice', q: '¿Qué almacena un capacitor?', options: ['Campo Eléctrico', 'Campo Magnético', 'Calor'], correct: 0 },
          { type: 'choice', q: 'Capacitores en paralelo:', options: ['Se suman', 'Se restan', 'Se dividen'], correct: 0 },
          { type: 'choice', q: '¿Qué bloquea un capacitor?', options: ['Corriente Continua', 'Corriente Alterna', 'Ambas'], correct: 0 },
          { type: 'choice', q: 'Dieléctrico es un material:', options: ['Aislante', 'Conductor', 'Semiconductor'], correct: 0 },
          { type: 'choice', q: 'Capacitancia equivalente en serie:', options: ['Menor que la menor', 'Suma directa', 'Infinita'], correct: 0 },
          { type: 'choice', q: 'Función en filtrado de fuentes:', options: ['Reducir rizado', 'Aumentar carga', 'Enfriar'], correct: 0 }
      ] },
      { id: 'e4', title: 'Inductores y Magnetismo', xp: 130, questions: [
          { type: 'choice', q: '¿Qué almacenan los inductores?', options: ['Campo Magnético', 'Campo Eléctrico', 'Calor'], correct: 0 },
          { type: 'choice', q: 'Unidad de inductancia:', options: ['Henrios', 'Faradios', 'Hercios'], correct: 0 },
          { type: 'choice', q: '¿Qué componente se opone a cambios de corriente?', options: ['Inductor', 'Capacitor', 'Resistor'], correct: 0 },
          { type: 'choice', q: 'Efecto de autoinducción:', options: ['Ley de Lenz', 'Ley de Ohm', 'Ley de Newton'], correct: 0 },
          { type: 'choice', q: 'Inductores en serie se comportan como:', options: ['Resistencias en serie', 'Capacitores en serie', 'Diodos'], correct: 0 },
          { type: 'choice', q: 'El núcleo de un inductor suele ser:', options: ['Ferrita/Hierro', 'Plástico', 'Madera'], correct: 0 },
          { type: 'choice', q: '¿Cómo varía la reactancia con la frecuencia?', options: ['Aumenta', 'Disminuye', 'Es lineal'], correct: 0 }
      ] },
      { id: 'e5', title: 'Diodos y Rectificación', xp: 140, questions: [
          { type: 'choice', q: '¿Qué hace un diodo?', options: ['Paso en un sentido', 'Paso en ambos', 'Bloquea todo'], correct: 0 },
          { type: 'choice', q: 'Caída de voltaje en diodo de Silicio:', options: ['0.7V', '0.3V', '5V'], correct: 0 },
          { type: 'choice', q: '¿Qué es un puente de Graetz?', options: ['Rectificador onda completa', 'Un filtro', 'Un puente colgante'], correct: 0 },
          { type: 'choice', q: 'Diodo Zener se usa para:', options: ['Regulación de voltaje', 'Amplificación', 'Corte'], correct: 0 },
          { type: 'choice', q: 'Ánodo es el terminal:', options: ['Positivo', 'Negativo', 'Neutro'], correct: 0 },
          { type: 'choice', q: '¿Qué emite un LED?', options: ['Luz', 'Calor excesivo', 'Ondas de radio'], correct: 0 },
          { type: 'choice', q: 'Fotodiodo es sensible a:', options: ['Luz', 'Presión', 'Sonido'], correct: 0 }
      ] },
      { id: 'e6', title: 'Transistores BJT', xp: 150, questions: [
          { type: 'choice', q: '¿Qué significa BJT?', options: ['Bipolar Junction Transistor', 'Base Joint Term', 'Binary Junction Top'], correct: 0 },
          { type: 'choice', q: 'Terminales del BJT:', options: ['Base, Colector, Emisor', 'Ánodo, Cátodo, Puerta', 'Drenaje, Fuente, Puerta'], correct: 0 },
          { type: 'choice', q: 'Región para amplificación:', options: ['Activa', 'Corte', 'Saturación'], correct: 0 },
          { type: 'choice', q: 'Transistor como interruptor usa:', options: ['Corte y Saturación', 'Solo Activa', 'Solo Corte'], correct: 0 },
          { type: 'choice', q: '¿Qué controla la corriente de colector?', options: ['Corriente de base', 'Voltaje de fuente', 'Resistencia de carga'], correct: 0 },
          { type: 'choice', q: 'Ganancia de corriente se denomina:', options: ['Beta (β) o hFE', 'Alfa (α)', 'Gamma (γ)'], correct: 0 },
          { type: 'choice', q: 'Configuración más común:', options: ['Emisor Común', 'Base Común', 'Colector Común'], correct: 0 }
      ] },
      { id: 'e7', title: 'Amplificadores Operacionales', xp: 160, questions: [
          { type: 'choice', q: '¿Qué es un Op-Amp?', options: ['Amplificador de alta ganancia', 'Un tipo de diodo', 'Un filtro pasivo'], correct: 0 },
          { type: 'choice', q: 'Impedancia de entrada ideal:', options: ['Infinita', 'Cero', '100 Ohmios'], correct: 0 },
          { type: 'choice', q: 'Ganancia de lazo abierto ideal:', options: ['Infinita', '100', '1'], correct: 0 },
          { type: 'choice', q: 'Terminales principales:', options: ['V+, V-, Out', 'A, K, G', 'B, C, E'], correct: 0 },
          { type: 'choice', q: 'Configuración seguidora de voltaje:', options: ['Ganancia unitaria', 'Ganancia infinita', 'Inversión de fase'], correct: 0 },
          { type: 'choice', q: 'Tierra virtual ocurre en:', options: ['Entrada inversora (retroalimentada)', 'Salida', 'Fuente'], correct: 0 },
          { type: 'choice', q: 'CMRR mide capacidad de:', options: ['Rechazar ruido común', 'Amplificar todo', 'Filtrar bajos'], correct: 0 }
      ] },
    ]
  },
  {
    id: 'morfofisiologia',
    title: 'Anatomía y Fisiología',
    icon: 'Heart',
    color: 'bg-rose-400',
    description: 'El cuerpo humano y sus señales.',
    levels: [
      { id: 'm1', title: 'Bioelectricidad Celular', xp: 150, questions: [
          { type: 'choice', q: '¿Qué genera el potencial de acción?', options: ['Bomba Na/K', 'Glucosa', 'Agua'], correct: 0 },
          { type: 'choice', q: 'Ión principal extracelular:', options: ['Sodio (Na)', 'Potasio (K)', 'Hierro (Fe)'], correct: 0 },
          { type: 'choice', q: 'Estado de reposo de la neurona:', options: ['Negativo adentro', 'Positivo adentro', 'Neutro'], correct: 0 },
          { type: 'choice', q: 'Sinapsis es comunicación entre:', options: ['Neuronas', 'Huesos', 'Músculos'], correct: 0 },
          { type: 'choice', q: 'Umbral de excitación:', options: ['Nivel crítico de disparo', 'Punto de descanso', 'Final del pulso'], correct: 0 },
          { type: 'choice', q: 'Fase de subida rápida del potencial:', options: ['Despolarización', 'Repolarización', 'Hiperpolarización'], correct: 0 },
          { type: 'choice', q: 'La mielina sirve para:', options: ['Aumentar velocidad', 'Frenar impulso', 'Dar color'], correct: 0 }
      ] },
      { id: 'm2', title: 'El Corazón como Bomba', xp: 160, questions: [
          { type: 'choice', q: '¿Qué bombea sangre oxigenada?', options: ['Ventrículo Izquierdo', 'Ventrículo Derecho', 'Aurícula Derecha'], correct: 0 },
          { type: 'choice', q: 'Válvula entre aurícula y ventrículo izq:', options: ['Mitral', 'Tricúspide', 'Aórtica'], correct: 0 },
          { type: 'choice', q: 'Llevan sangre hacia el corazón:', options: ['Venas', 'Arterias', 'Capilares'], correct: 0 },
          { type: 'choice', q: 'Capa muscular del corazón:', options: ['Miocardio', 'Endocardio', 'Pericardio'], correct: 0 },
          { type: 'choice', q: 'Circulación mayor termina en:', options: ['Aurícula Derecha', 'Ventrículo Izquierdo', 'Pulmones'], correct: 0 },
          { type: 'choice', q: 'Nodo Sinusal genera:', options: ['Ritmo cardíaco', 'Presión', 'Cierre de válvulas'], correct: 0 },
          { type: 'choice', q: 'Volumen sistólico es:', options: ['Sangre por latido', 'Sangre por minuto', 'Sangre total'], correct: 0 }
      ] },
      { id: 'm3', title: 'Sistema Nervioso Central', xp: 170, questions: [
          { type: 'choice', q: 'Unidad funcional del cerebro:', options: ['Neurona', 'Glía', 'Nefrona'], correct: 0 },
          { type: 'choice', q: 'Capa protectora del cerebro:', options: ['Meninges', 'Pleura', 'Pericardio'], correct: 0 },
          { type: 'choice', q: '¿Qué mide un EEG?', options: ['Actividad eléctrica cerebral', 'Presión craneal', 'Flujo sanguíneo'], correct: 0 },
          { type: 'choice', q: 'Lóbulo encargado de la visión:', options: ['Occipital', 'Frontal', 'Temporal'], correct: 0 },
          { type: 'choice', q: 'Controla el equilibrio:', options: ['Cerebelo', 'Hipotálamo', 'Tallo cerebral'], correct: 0 },
          { type: 'choice', q: 'Líquido que baña el cerebro:', options: ['Cefalorraquídeo', 'Linfático', 'Sinovial'], correct: 0 },
          { type: 'choice', q: 'Neuronas motoras controlan:', options: ['Músculos', 'Sensaciones', 'Sueño'], correct: 0 }
      ] },
      { id: 'm4', title: 'Sistema Respiratorio', xp: 180, questions: [
          { type: 'choice', q: '¿Dónde ocurre el intercambio gaseoso?', options: ['Alvéolos', 'Bronquios', 'Tráquea'], correct: 0 },
          { type: 'choice', q: 'Músculo principal de la respiración:', options: ['Diafragma', 'Intercostales', 'Bíceps'], correct: 0 },
          { type: 'choice', q: 'Gas que expulsamos principalmente:', options: ['CO2', 'O2', 'Nitrógeno'], correct: 0 },
          { type: 'choice', q: 'Frecuencia respiratoria normal (adulto):', options: ['12-20 rpm', '60-100 rpm', '5 rpm'], correct: 0 },
          { type: 'choice', q: 'Unidad pulmmonar funcional:', options: ['Acino', 'Nefrona', 'Ostión'], correct: 0 },
          { type: 'choice', q: 'Presión negativa necesaria en:', options: ['Cavidad pleural', 'Estómago', 'Corazón'], correct: 0 },
          { type: 'choice', q: 'Hematosis es:', options: ['Intercambio de gases', 'Sangrado', 'Coagulación'], correct: 0 }
      ] },
      { id: 'm5', title: 'Sistema Renal y Filtración', xp: 190, questions: [
          { type: 'choice', q: 'Unidad funcional del riñón:', options: ['Nefrona', 'Neurona', 'Hepatocito'], correct: 0 },
          { type: 'choice', q: '¿Dónde ocurre la filtración inicial?', options: ['Glomérulo', 'Túbulo Colector', 'Vejiga'], correct: 0 },
          { type: 'choice', q: 'Hormona que regula la absorción de agua:', options: ['ADH (Antidiurética)', 'Insulina', 'Adrenalina'], correct: 0 },
          { type: 'choice', q: 'Tasa de filtración glomerular normal:', options: ['~125 mL/min', '10 L/min', '1 mL/día'], correct: 0 },
          { type: 'choice', q: 'Riñón regula el pH eliminando:', options: ['Bicarbonato e Hidrógeno', 'Glucosa', 'Oxígeno'], correct: 0 },
          { type: 'choice', q: 'Eritropoyetina estimula:', options: ['Glóbulos rojos', 'Glóbulos blancos', 'Plaquetas'], correct: 0 },
          { type: 'choice', q: 'Presión arterial depende de:', options: ['Sistema Renina-Angiotensina', 'Sudor', 'Visión'], correct: 0 }
      ] },
      { id: 'm6', title: 'Piel y Termorregulación', xp: 200, questions: [
          { type: 'choice', q: 'Capa externa de la piel:', options: ['Epidermis', 'Dermis', 'Hipo-dermis'], correct: 0 },
          { type: 'choice', q: 'Protuección contra rayos UV:', options: ['Melanina', 'Queratina', 'Colágeno'], correct: 0 },
          { type: 'choice', q: 'Glándulas que eliminan calor:', options: ['Sudoríparas', 'Sebáceas', 'Mamarias'], correct: 0 },
          { type: 'choice', q: 'Respuesta al frío:', options: ['Vasoconstricción', 'Vasodilatación', 'Sudoración'], correct: 0 },
          { type: 'choice', q: 'Receptor de presión profunda:', options: ['Pacinni', 'Meissner', 'Merkel'], correct: 0 },
          { type: 'choice', q: 'Proteína que impermeabiliza:', options: ['Queratina', 'Hemoglobina', 'Miosina'], correct: 0 },
          { type: 'choice', q: 'Vitamina sintetizada en la piel:', options: ['Vitamina D', 'Vitamina C', 'Vitamina B12'], correct: 0 }
      ] },
    ]
  },
  {
    id: 'imageneologia',
    title: 'Imagenología',
    icon: 'Activity',
    color: 'bg-indigo-400',
    description: 'Diagnóstico por imagen.',
    levels: [
      { id: 'im1', title: 'Física de Rayos X', xp: 200, questions: [
          { type: 'choice', q: 'Radiación:', options: ['Ionizante', 'Térmica', 'Sonora'], correct: 0 },
          { type: 'choice', q: '¿Quién descubrió los Rayos X?', options: ['Röntgen', 'Tesla', 'Edison'], correct: 0 },
          { type: 'choice', q: 'Masa de los fotones de Rayos X:', options: ['Cero', 'Infinita', 'Pequeña'], correct: 0 },
          { type: 'choice', q: 'A mayor kVp en el tubo:', options: ['Más penetración', 'Más luz', 'Menos energía'], correct: 0 },
          { type: 'choice', q: 'Efecto principal en diagnóstico:', options: ['Compton/Fotoeléctrico', 'Doppler', 'Joule'], correct: 0 },
          { type: 'choice', q: 'Filtración en el tubo sirve para:', options: ['Quitar rayos blandos', 'Aumentar dosis', 'Dar color'], correct: 0 },
          { type: 'choice', q: 'Rejilla antidifusora mejora:', options: ['Contraste', 'Tamaño', 'Rapidez'], correct: 0 }
      ] },
      { id: 'im2', title: 'Cortes Tomográficos (CT)', xp: 220, questions: [
          { type: 'choice', q: '¿Qué significa TAC?', options: ['Tomografía Axial Computarizada', 'Técnica de Aire Comprimido', 'Tratamiento de Alta Complejidad'], correct: 0 },
          { type: 'choice', q: '¿Quién desarrolló la TC?', options: ['Hounsfield', 'Curie', 'Bohr'], correct: 0 },
          { type: 'choice', q: 'Unidad de medida en CT:', options: ['Hounsfield (HU)', 'Celsius', 'Pascales'], correct: 0 },
          { type: 'choice', q: 'Gantry es:', options: ['La estructura circular', 'El monitor', 'El inyector'], correct: 0 },
          { type: 'choice', q: 'Pitch en TC helicoidal:', options: ['Relación avance/ancho', 'Velocidad de luz', 'Giro de rueda'], correct: 0 },
          { type: 'choice', q: 'Detectores transforman rayos x en:', options: ['Señal eléctrica', 'Luz blanca', 'Calor'], correct: 0 },
          { type: 'choice', q: 'Reconstrucción iterativa sirve para:', options: ['Bajar dosis', 'Subir ruido', 'Más tiempo'], correct: 0 }
      ] },
      { id: 'im3', title: 'Resonancia Magnética (MRI)', xp: 250, questions: [
          { type: 'choice', q: 'MRI utiliza:', options: ['Campos magnéticos y RF', 'Radiación X', 'Sonido'], correct: 0 },
          { type: 'choice', q: 'Ión detectado en MRI clínica:', options: ['Hidrógeno', 'Hierro', 'Calcio'], correct: 0 },
          { type: 'choice', q: 'Unidad de inducción magnética:', options: ['Tesla', 'Guass', 'Henrio'], correct: 0 },
          { type: 'choice', q: 'Cage de Faraday sirve para:', options: ['Bloquear RF externa', 'Enfriar el imán', 'Atrapar al paciente'], correct: 0 },
          { type: 'choice', q: 'Tiempo de relajación longitudinal:', options: ['T1', 'T2', 'TE'], correct: 0 },
          { type: 'choice', q: 'Imán superconductor requiere:', options: ['Helio líquido', 'Agua fría', 'Aire'], correct: 0 },
          { type: 'choice', q: 'Bobinas de gradiente sirven para:', options: ['Localización espacial', 'Enfriar', 'Sujetar'], correct: 0 }
      ] },
      { id: 'im4', title: 'Ultrasonido Médico', xp: 280, questions: [
          { type: 'choice', q: 'Efecto base del ultrasonido:', options: ['Piezoeléctrico', 'Fotoeléctrico', 'Doppler puro'], correct: 0 },
          { type: 'choice', q: 'Frecuencias típicas en medicina:', options: ['2-15 MHz', '1-10 Hz', '100 GHz'], correct: 0 },
          { type: 'choice', q: '¿Qué es impedancia acústica?', options: ['Resistencia al paso del sonido', 'Velocidad de la luz', 'Dureza del cristal'], correct: 0 },
          { type: 'choice', q: 'Gel conductor sirve para:', options: ['Eliminar aire', 'Enfriar', 'Lubricación'], correct: 0 },
          { type: 'choice', q: 'Doppler mide:', options: ['Velocidad de flujo', 'Grosor de hueso', 'Temperatura'], correct: 0 },
          { type: 'choice', q: 'Artefacto de sombra acústica tras:', options: ['Hueso/Cálculo', 'Agua', 'Aire'], correct: 0 },
          { type: 'choice', q: 'Modo M se usa para:', options: ['Corazón/Movimiento', 'Fotos 3D', 'Solo riñón'], correct: 0 }
      ] },
      { id: 'im5', title: 'Medicina Nuclear (PET/SPECT)', xp: 300, questions: [
          { type: 'choice', q: 'Emisión de positrones:', options: ['PET', 'CT', 'MRI'], correct: 0 },
          { type: 'choice', q: 'Radiotrazador inyectado suele ser:', options: ['Radioglucosa (FDG)', 'Yodo estable', 'Agua pura'], correct: 0 },
          { type: 'choice', q: '¿Qué detecta la cámara gamma?', options: ['Rayos Gamma', 'Rayos X', 'Calor'], correct: 0 },
          { type: 'choice', q: 'PET se usa mucho en:', options: ['Oncología', 'Huesos rotos', 'Gripe'], correct: 0 },
          { type: 'choice', q: 'Vida media es el tiempo de:', options: ['Decaimiento radiactivo', 'Uso del equipo', 'Vida del doctor'], correct: 0 },
          { type: 'choice', q: ' SPECT rota alrededor de:', options: ['Paciente', 'Solo cabeza', 'No rota'], correct: 0 },
          { type: 'choice', q: 'Colimador sirve para:', options: ['Quitar rayos oblicuos', 'Amplificar luz', 'Enfriar'], correct: 0 }
      ] },
    ]
  },
  {
    id: 'seguridad',
    title: 'Seguridad Eléctrica',
    icon: 'ShieldCheck',
    color: 'bg-yellow-400',
    description: 'Protección al paciente.',
    levels: [
      { id: 's1', title: 'Corrientes de Fuga', xp: 150, questions: [
          { type: 'choice', q: 'Deben ser:', options: ['Mínimas', 'Máximas', 'Altas'], correct: 0 },
          { type: 'choice', q: 'Corriente peligrosa directa al corazón:', options: ['Microshock', 'Macroshock', 'Static shock'], correct: 0 },
          { type: 'choice', q: 'Fuga de chasis permitida (Clase I):', options: ['500 µA', '10 A', '100 V'], correct: 0 },
          { type: 'choice', q: 'Instrumento para medir fugas:', options: ['Analizador de seguridad', 'Multímetro común', 'Osciloscopio'], correct: 0 },
          { type: 'choice', q: 'Tipo CF es para equipos en contacto con:', options: ['Corazón', 'Piel', 'Tórax'], correct: 0 },
          { type: 'choice', q: 'Unidad de corriente de fuga:', options: ['Microamperios', 'Megaohmio', 'Kilovoltio'], correct: 0 },
          { type: 'choice', q: 'Peligro del microshock es por:', options: ['Baja impedancia al corazón', 'Ropa mojada', 'Cables largos'], correct: 0 }
      ] },
      { id: 's2', title: 'Normativa IEC 60601', xp: 180, questions: [
          { type: 'choice', q: '¿Qué cubre la IEC 60601?', options: ['Seguridad de equipos médicos', 'Uso de ambulancias', 'Limpieza de suelos'], correct: 0 },
          { type: 'choice', q: 'Equipo Clase II se caracteriza por:', options: ['Doble aislamiento', 'Toma de tierra obligatoria', 'Ser de madera'], correct: 0 },
          { type: 'choice', q: 'Parte aplicada tipo BF:', options: ['Cuerpo (Body)', 'Corazón (Cardiac)', 'Cerebro'], correct: 0 },
          { type: 'choice', q: '¿Qué es un sistema PEM?', options: ['Sistemas Eléctricos Médicos', 'Prototipos En Medicina', 'Planes de Mantenimiento'], correct: 0 },
          { type: 'choice', q: 'Condición de primer fallo:', options: ['Falla simple en protección', 'Equipo destruido', 'Paciente muerto'], correct: 0 },
          { type: 'choice', q: 'Símbolo de equipo clase II:', options: ['Cuadrado dentro de cuadrado', 'Un rayo', 'Una tierra'], correct: 0 },
          { type: 'choice', q: 'Tipo B es la protección:', options: ['Mínima', 'Máxima', 'Solo para ojos'], correct: 0 }
      ] },
      { id: 's3', title: 'Transformadores de Aislamiento', xp: 200, questions: [
          { type: 'choice', q: 'Función en quirófanos:', options: ['Separar circuito de tierra', 'Bajar el voltaje', 'Subir la corriente'], correct: 0 },
          { type: 'choice', q: 'Monitor de aislamiento de línea (LIM):', options: ['Vigila fugas a tierra', 'Mide temperatura', 'Cuenta pacientes'], correct: 0 },
          { type: 'choice', q: 'Voltaje de salida típico:', options: ['Igual al de entrada', 'La mitad', 'Diez veces más'], correct: 0 },
          { type: 'choice', q: 'Sistema IT significa:', options: ['Isolée-Terre', 'Information Tech', 'Input Terminal'], correct: 0 },
          { type: 'choice', q: 'Impide que una falla a tierra:', options: ['Cierre el circuito', 'Suene alarma', 'Caliente cables'], correct: 0 },
          { type: 'choice', q: 'Alarma del LIM suena a:', options: ['2 o 5 mA', '10 A', '100 V'], correct: 0 },
          { type: 'choice', q: 'Color de cables en sistema aislado:', options: ['Naranja/Marrón', 'Azul/Blanco', 'Verde/Amarillo'], correct: 0 }
      ] },
      { id: 's4', title: 'Mantenimiento Preventivo', xp: 220, questions: [
          { type: 'choice', q: 'Periodicidad típica de inspecciones:', options: ['Semestral/Anual', 'Cada 10 años', 'Solo si falla'], correct: 0 },
          { type: 'choice', q: 'Etiqueta verde en equipo significa:', options: ['Operativo', 'Dañado', 'Calibración vencida'], correct: 0 },
          { type: 'choice', q: 'Inventario técnico debe incluir:', options: ['Modelo/Serial/Ubicación', 'Nombre del paciente', 'Precio de compra únicamente'], correct: 0 },
          { type: 'choice', q: 'Protocolo de limpieza:', options: ['Según manual fabricante', 'Con agua y jabón común siempre', 'No se limpian'], correct: 0 },
          { type: 'choice', q: 'Prueba de batería implica:', options: ['Tiempo de descarga', 'Peso', 'Cambio de color'], correct: 0 },
          { type: 'choice', q: 'Hoja de vida del equipo:', options: ['Registro de intervenciones', 'Foto del doctor', 'Folio de ventas'], correct: 0 },
          { type: 'choice', q: 'Seguridad biológica requiere:', options: ['Desinfección previa', 'Uso de guantes solo al final', 'Nada especial'], correct: 0 }
      ] },
      { id: 's5', title: 'Equipos de Medición y Calibración', xp: 240, questions: [
          { type: 'choice', q: 'Analizador de desfibriladores simula:', options: ['Carga de 50 Ohmios', 'Un paciente vivo', 'Una batería'], correct: 0 },
          { type: 'choice', q: 'Simulador de paciente genera:', options: ['ECG, Resp, Presión', 'Solo luz', 'Calor'], correct: 0 },
          { type: 'choice', q: 'Trazabilidad es:', options: ['Relación con patrón nacional', 'Escribir rápido', 'Dibujar planos'], correct: 0 },
          { type: 'choice', q: 'Incertidumbre en medida:', options: ['Duda sobre valor real', 'Equipo roto', 'Error humano total'], correct: 0 },
          { type: 'choice', q: 'Patrón de referencia es:', options: ['Equipo de alta exactitud', 'Un modelo a seguir', 'El manual de usuario'], correct: 0 },
          { type: 'choice', q: 'Frecuencia de calibración externa:', options: ['1-2 años', 'Nunca', 'Cada semana'], correct: 0 },
          { type: 'choice', q: 'Etiqueta de calibración indica:', options: ['Próxima fecha/Estado', 'Solo el nombre', 'Precio'], correct: 0 }
      ] },
    ]
  },
  {
    id: 'soportevida',
    title: 'Soporte de Vida',
    icon: 'Activity',
    color: 'bg-emerald-400',
    description: 'Equipos críticos y terapia.',
    levels: [
      { id: 'sv1', title: 'Ventilación Mecánica', xp: 300, questions: [
          { type: 'choice', q: '¿Qué es el PEEP?', options: ['Presión positiva al final de espiración', 'Presión de entrada', 'Pausa espiratoria'], correct: 0 },
          { type: 'choice', q: 'Modo A/C significa:', options: ['Asistido/Controlado', 'Aire Comprimido', 'Alterna/Continua'], correct: 0 },
          { type: 'choice', q: 'Unidad de presión en ventilación:', options: ['cmH2O', 'mmHg', 'PSI'], correct: 0 },
          { type: 'choice', q: 'FiO2 es la fracción inspirada de:', options: ['Oxígeno', 'CO2', 'Nitrógeno'], correct: 0 },
          { type: 'choice', q: 'Volumen Corriente (Tidal) es:', options: ['Aire por ciclo normal', 'Aire total en pulmón', 'Aire que se queda fuera'], correct: 0 },
          { type: 'choice', q: 'Trigger es el mecanismo de:', options: ['Disparo/Sensado', 'Bloqueo', 'Alarma'], correct: 0 },
          { type: 'choice', q: 'Falla SHUTDOWN suele ser:', options: ['Falla crítica total', 'Batería baja', 'Filtro sucio'], correct: 0 }
      ] },
      { id: 'sv2', title: 'Terapia de Infusión', xp: 320, questions: [
          { type: 'choice', q: '¿Qué mide el sensor de gotas?', options: ['Presencia de flujo', 'Temperatura', 'Color del líquido'], correct: 0 },
          { type: 'choice', q: 'Alarma de Oclusión indica:', options: ['Obstrucción en la línea', 'Fin de batería', 'Aire en tubo'], correct: 0 },
          { type: 'choice', q: 'Error de precisión suele medirse en:', options: ['Porcentaje (%)', 'Kilogramos', 'Metros'], correct: 0 },
          { type: 'choice', q: 'Bomba Volumétrica mueve:', options: ['Grandes volúmenes', 'Micro-dosis exactas', 'Solo sangre'], correct: 0 },
          { type: 'choice', q: 'Detección de aire suele ser:', options: ['Ultrasónica', 'Óptica', 'Térmica'], correct: 0 },
          { type: 'choice', q: 'KVO significa:', options: ['Keep Vein Open (Mantener vena abierta)', 'Kill Vital Organs', 'Key Value Object'], correct: 0 },
          { type: 'choice', q: 'Mantenimiento del motor requiere:', options: ['Calibración de torque/velocidad', 'Pintura', 'Cambio de luz'], correct: 0 }
      ] },
      { id: 'sv3', title: 'Hemodiálisis y Riñón Artificial', xp: 350, questions: [
          { type: 'choice', q: 'Dializador actúa como:', options: ['Filtro/Membrana', 'Bomba', 'Calentador'], correct: 0 },
          { type: 'choice', q: 'Conductividad del dializado mide:', options: ['Concentración iónica', 'Velocidad', 'Presión'], correct: 0 },
          { type: 'choice', q: 'Detector de aire en línea venosa es:', options: ['Crítico para seguridad', 'Opcional', 'Solo decorativo'], correct: 0 },
          { type: 'choice', q: 'Ultrafiltración es la remoción de:', options: ['Agua/Líquido excedente', 'Glóbulos rojos', 'Azúcar'], correct: 0 },
          { type: 'choice', q: 'Bomba de heparina sirve para:', options: ['Evitar coagulación', 'Bajar presión', 'Sedación'], correct: 0 },
          { type: 'choice', q: 'Fuga de sangre se detecta vía:', options: ['Sensor Óptico infarrojo', 'Sensor de peso', 'Olfato'], correct: 0 },
          { type: 'choice', q: 'Agua para diálisis requiere:', options: ['Ósmosis inversa', 'Solo cloro', 'Nada especial'], correct: 0 }
      ] },
      { id: 'sv4', title: 'Marcapasos y Desfibriladores', xp: 400, questions: [
          { type: 'choice', q: '¿Qué hace un desfibrilador?', options: ['Detiene el corazón (reseteo)', 'Inyecta aire', 'Da energía infinita'], correct: 0 },
          { type: 'choice', q: 'Forma de onda bifásica es:', options: ['Más eficiente', 'Menos eficiente', 'Igual a la monofásica'], correct: 0 },
          { type: 'choice', q: 'Energía se mide en:', options: ['Joules (Julios)', 'Amperios', 'Watts'], correct: 0 },
          { type: 'choice', q: 'DEA significa:', options: ['Desfibrilador Externo Automático', 'Dispositivo de Emergencia Avanzada', 'Diodo de Entrada Alterna'], correct: 0 },
          { type: 'choice', q: 'Marcapasos externo se usa en:', options: ['Bradicardias extremas', 'Taquicardias', 'Sueño'], correct: 0 },
          { type: 'choice', q: '¿Para qué sirve el gel en paletas?', options: ['Mejorar conductividad (bajar impedancia)', 'Enfriar', 'Sujetar'], correct: 0 },
          { type: 'choice', q: 'Modo sincrónico en cardioversión:', options: ['Dispara en onda R', 'Dispara al azar', 'Dispara en la T'], correct: 0 }
      ] },
    ]
  }
];

export const EQUIPMENT_DATABASE = [
  {
    id: 'eq1',
    title: 'Monitor Multiparámetro BeneVision N17',
    brand: 'Mindray',
    category: 'Soporte de Vida',
    description: 'Monitor de gama alta con pantalla táctil de 17 pulgadas, diseñado para cuidados intensivos y quirófanos.',
    specs: {
      pantalla: '17" LCD TFT Táctil',
      parametros: 'ECG (3/5/12 derivaciones), SpO2, NIBP, IBP, CO2, AG, Bis, PiCCO',
      conectividad: 'Wi-Fi, Ethernet, HL7',
      batería: 'Li-ion recargable, hasta 4 horas de uso continuo'
    },
    longDescription: `El BeneVision N17 es una solución de monitoreo avanzada que ofrece una visión clara de los signos vitales del paciente. 
    
    Características Principales:
    - Análisis de ST y Arritmias avanzado.
    - Medición de Gasto Cardíaco no invasivo e invasivo.
    - Integración de módulos plug-and-play.
    - Visualización de datos históricos y tendencias de hasta 120 horas.
    - Alarmas inteligentes que reducen la fatiga por alarmas en el personal clínico.`,
    maintenance: [
      'Limpieza mensual de sensores y manguitos.',
      'Calibración semestral de NIBP.',
      'Verificación anual de corrientes de fuga según IEC 60601-1.'
    ],
    manualUrl: '#',
    parts: ['Módulo MPM', 'Software de análisis de arritmias', 'Inversor de pantalla', 'Sensor de luz ambiente']
  },
  {
    id: 'eq2',
    title: 'Desfibrilador R Series',
    brand: 'Zoll',
    category: 'Emergencias',
    description: 'Desfibrilador profesional con tecnología Real CPR Help para una reanimación de alta calidad.',
    specs: {
      formaOnda: 'Bifásica Rectilínea (RBW)',
      energia: '1J a 200J (adulto/pediátrico)',
      monitoreo: 'ECG, SpO2, EtCO2, NIBP',
      modos: 'Manual, DEA, Marcapasos'
    },
    longDescription: `La serie R de Zoll está diseñada para ser "Code-Ready", simplificando la preparación para una emergencia.
    
    Puntos Clave:
    - Real CPR Help: Proporciona retroalimentación en tiempo real sobre la profundidad y frecuencia de las compresiones.
    - See-Thru CPR: Filtra el artefacto de compresión en el monitor para ver el ritmo subyacente sin detener las compresiones.
    - Autocomprobación diaria: Asegura que el equipo esté listo para usarse en cualquier momento.`,
    maintenance: [
      'Prueba de descarga mensual con carga de prueba.',
      'Inspección de cables de paletas/parches.',
      'Cambio de batería cada 2 años o según capacidad.'
    ],
    manualUrl: '#',
    parts: ['Módulo de marcapasos', 'Capacitor de descarga', 'Impresora térmica', 'Puerto See-Thru']
  },
  {
    id: 'eq3',
    title: 'Bomba de Infusión Infusomat Space',
    brand: 'B. Braun',
    category: 'Administración de Fluidos',
    description: 'Bomba volumétrica compacta y ligera, ideal para transporte y uso en rack.',
    specs: {
      flujo: '0.1 - 1200 ml/h',
      precision: '± 5%',
      kvo: '0.1 - 2.0 ml/h autom.',
      proteccion: 'IP22 (protección contra goteo)'
    },
    longDescription: `El Infusomat Space es parte de un sistema modular que permite apilar varias bombas en un solo soporte, optimizando el espacio al lado de la cama del paciente.
    
    Funciones Avanzadas:
    - Biblioteca de fármacos integrada con límites de seguridad.
    - Detección de burbujas de aire ultrasónica ajustable.
    - Sensor de presión de oclusión con niveles seleccionables.
    - Interfaz intuitiva para una programación rápida y segura.`,
    maintenance: [
      'Limpieza del sensor de gotas y mecanismo peristáltico.',
      'Prueba de precisión volumétrica cada 6 meses.',
      'Calibración del sensor de presión.'
    ],
    manualUrl: '#',
    parts: ['Motor de precisión', 'Pinza anti-flujo libre', 'Pantalla gráfica retroiluminada']
  },
  {
    id: 'eq4',
    title: 'Ventilador Mecánico Puritan Bennett 980',
    brand: 'Medtronic',
    category: 'Soporte de Vida',
    description: 'Ventilador avanzado para pacientes neonatales, pediátricos y adultos.',
    specs: {
      modos: 'A/C, SIMV, SPONT, BiLevel, PAV+',
      pantalla: 'Táctil de 15" articulada',
      oxigeno: '21% a 100%',
      presionMax: '100 cmH2O'
    },
    longDescription: `El ventilador PB980 está diseñado para que los pacientes respiren más naturalmente gracias a su tecnología de ventilación asistida proporcional.
    
    Destacados:
    - Sistema de filtración espiratoria de alta eficiencia.
    - Monitoreo de mecánica respiratoria en tiempo real.
    - Sincronía paciente-ventilador optimizada.
    - Batería de respaldo intercambiable en caliente.`,
    maintenance: [
      'Cambio de filtros HEPA cada 1,000 horas.',
      'Calibración de sensores de flujo y O2.',
      'Prueba de estanqueidad previa a cada paciente.'
    ],
    manualUrl: '#',
    parts: ['Módulo de exhalación', 'Mezclador de gases (Air/O2)', 'Compresor interno (opcional)']
  },
  {
    id: 'eq5',
    title: 'Electrobisturí Valleylab FT10',
    brand: 'Ligasure / Medtronic',
    category: 'Cirugía',
    description: 'Plataforma de energía de última generación para electrocirugía monopolar y bipolar.',
    specs: {
      potenciaMonopolar: '300W',
      potenciaBipolar: '95W',
      tecnologia: 'TissueFect para sensado de tejido',
      sellado: 'Tecnología LigaSure integrada'
    },
    longDescription: `El Valleylab FT10 mejora el rendimiento de todos los instrumentos de energía, proporcionando una entrega de energía precisa y rápida.
    
    Innovaciones:
    - Tiempos de sellado más rápidos en comparación con modelos anteriores.
    - Interfaz de usuario simplificada con pantallas táctiles.
    - Reconocimiento inteligente de instrumentos.
    - Monitoreo de calidad de contacto de placa de retorno (REM).`,
    maintenance: [
      'Verificación de potencia de salida con analizador de electrocirugía.',
      'Prueba de continuidad de cables de accesorios.',
      'Limpieza de ventiladores de enfriamiento.'
    ],
    manualUrl: '#',
    parts: ['Generador de RF', 'Circuito de retorno REM', 'Pedal de activación']
  },
  {
    id: 'eq6',
    title: 'Máquina de Anestesia Avance CS2',
    brand: 'GE Healthcare',
    category: 'Cirugía',
    description: 'Sistema de anestesia digitalizado para una entrega precisa de gases y agentes anestésicos.',
    specs: {
      mezclador: 'Digital de flujo de gas fresco',
      ventilador: '7900 SmartVent integrado',
      agentes: 'Hasta 2 vaporizadores electrónicos',
      monitoreo: 'Pantalla táctil de 15"'
    },
    longDescription: `El Avance CS2 ofrece una integración perfecta entre el ventilador, el mezclador de gases y la monitorización del paciente.
    
    Características:
    - EcoFLOW: Ayuda a reducir el consumo de agentes y gases frescos de forma visual.
    - Maniobras de reclutamiento alveolar integradas.
    - Compensación de volumen tidal automática.
    - Diseño compacto y ergonómico para quirófanos modernos.`,
    maintenance: [
      'Prueba de fugas del circuito respiratorio.',
      'Calibración anual del vaporizador.',
      'Cambio de cal sodada (absorbente de CO2) según saturación.'
    ],
    manualUrl: '#',
    parts: ['Vaporizador Tec 7', 'Canister de cal sodada', 'Fuelle de ventilación']
  },
  {
    id: 'eq7',
    title: 'Incubadora Neonatal Giraffe OmniBed',
    brand: 'GE Healthcare',
    category: 'Neonatología',
    description: 'Combina una incubadora cerrada y un calentador radiante abierto en un solo dispositivo.',
    specs: {
      controlTemperatura: 'Servo-controlado (Aire/Piel)',
      humedad: 'Servo-controlada activa',
      ruido: 'Nivel ultra bajo (< 45 dBA)',
      balanza: 'Integrada en el colchón'
    },
    longDescription: `La Giraffe OmniBed está diseñada para cuidar a los neonatos más frágiles, minimizando el estrés y el manejo innecesario.
    
    Puntos Destacados:
    - Colchón rotatorio de 360 grados.
    - Acceso desde ambos lados.
    - Panel de control a color con tendencias.
    - Sistema de humidificación que minimiza el crecimiento bacteriano.`,
    maintenance: [
      'Desinfección profunda periódica.',
      'Verificación de sensores de temperatura de piel.',
      'Cambio de sensor de oxígeno si lo incluye.'
    ],
    manualUrl: '#',
    parts: ['Calefactor radiante', 'Ventilador de circulación de aire', 'Sistema de elevación']
  },
  {
    id: 'eq8',
    title: 'Electrocardiógrafo MAC 2000',
    brand: 'GE Healthcare',
    category: 'Diagnóstico',
    description: 'ECG de 12 derivaciones con análisis automático Marquette 12SL.',
    specs: {
      pantalla: '7" a color',
      impresora: 'Térmica de alta resolución integrada',
      batería: 'Hasta 100 estudios por carga',
      análisis: 'Interpretación automática incluida'
    },
    longDescription: `El MAC 2000 es una herramienta potente y fácil de usar para la adquisición rápida de ECGs de alta calidad.
    
    Ventajas:
    - Tecnología Hook-up Advisor que indica la calidad de la señal del electrodo.
    - Almacenamiento interno de hasta 200 ECGs.
    - Exportación a PDF y conectividad XML/HL7.
    - Diseño ligero y portátil.`,
    maintenance: [
      'Limpieza de cabezal térmico de la impresora.',
      'Inspección de cables de paciente por roturas.',
      'Verificación de filtros de señal (60Hz, Muse, etc.).'
    ],
    manualUrl: '#',
    parts: ['Cable de paciente de 10 puntas', 'Módulo de adquisición', 'Placa base']
  },
  {
    id: 'eq9',
    title: 'Máquina de Hemodiálisis 5008S',
    brand: 'Fresenius Medical Care',
    category: 'Soporte de Vida',
    description: 'Sistema terapéutico avanzado para hemodiafiltración en línea.',
    specs: {
      terapias: 'HD, HDF, HF, ISO-UF',
      bombas: 'Sangre, Sustitución, Heparina',
      sensores: 'Presión arterial, venosa, dializado, aire',
      seguridad: 'Detector de fuga de sangre óptico'
    },
    longDescription: `La serie 5008S está diseñada para ofrecer una terapia de alta calidad con un enfoque en la seguridad del paciente y la eficiencia operativa.
    
    Funciones clave:
    - Monitor de temperatura sanguínea (BTM) integrado.
    - AutoSub plus para HDF en línea automática.
    - Interfaz de pantalla táctil amigable.
    - Gestión de fluidos precisa.`,
    maintenance: [
      'Desinfección térmica y química diaria.',
      'Calibración de sensores de conductividad.',
      'Verificación de bombas peristálticas.'
    ],
    manualUrl: '#',
    parts: ['Filtro dializador', 'Líneas de sangre', 'Sistema hidráulico']
  },
  {
    id: 'eq10',
    title: 'Autoclave de Vapor Tuttnauer 3870EL',
    brand: 'Tuttnauer',
    category: 'Esterilización',
    description: 'Esterilizador de mesa de gran capacidad con carga frontal.',
    specs: {
      capacidad: '85 Litros',
      programas: '4 programas estándar + 1 ajustable',
      material: 'Cámara de acero inoxidable 316L',
      voltaje: '230V, 3 Fases'
    },
    longDescription: `Diseñado para laboratorios y clínicas con alta demanda, este autoclave ofrece ciclos rápidos y una construcción robusta para una larga vida útil.
    
    Seguridad:
    - Doble cierre de seguridad en la puerta.
    - Protección contra sobrecalentamiento.
    - Alerta de nivel bajo de agua.
    - Cumple con normativas internacionales de esterilización.`,
    maintenance: [
      'Limpieza semanal de la cámara y sellos de la puerta.',
      'Calibración de sensores de presión y temperatura.',
      'Cambio de filtro de aire biológico.'
    ],
    manualUrl: '#',
    parts: ['Resistencias calefactoras', 'Válvula de seguridad', 'Controlador microprocesado']
  },
  {
    id: 'eq11',
    title: 'Centrífuga de Laboratorio 5424 R',
    brand: 'Eppendorf',
    category: 'Laboratorio',
    description: 'Centrífuga refrigerada estándar para aplicaciones de biología molecular.',
    specs: {
      velocidadMax: '15,000 RPM',
      rcfMax: '21,130 x g',
      temperatura: '-10°C a +40°C',
      ruido: '< 54 dB(A)'
    },
    longDescription: `Diseñada para el procesamiento diario de muestras en tubos de 1.5/2.0 mL, la 5424 R es la centrífuga refrigerada por excelencia.
    
    Características:
    - Tecnología patentada OptiBowl para un funcionamiento silencioso.
    - Cierre de tapa por toque suave para mayor comodidad.
    - Función FastTemp para preenfriamiento rápido.
    - Interfaz de usuario con perillas o teclado de membrana.`,
    maintenance: [
      'Limpieza interna de la cámara y rotores.',
      'Calibración anual de velocidad y temperatura.',
      'Inspección de sellos de la tapa.'
    ],
    manualUrl: '#',
    parts: ['Rotor de 24 posiciones', 'Compresor de refrigeración', 'Sensor de desbalance']
  },
  {
    id: 'eq12',
    title: 'Oxímetro de Pulso Portátil Rad-97',
    brand: 'Masimo',
    category: 'Diagnóstico',
    description: 'Monitor de cabecera con tecnología Signal Extraction Technology (SET).',
    specs: {
      tecnologia: 'Masimo SET / Rainbow',
      pantalla: 'Táctil de alta resolución',
      conectividad: 'Wi-Fi, Bluetooth, HL7',
      bateria: 'Hasta 7 horas'
    },
    longDescription: `El Rad-97 ofrece el monitoreo de SpO2 más confiable del mundo en un factor de forma compacto e independiente.
    
    Puntos Clave:
    - Monitorea a través de movimiento y baja perfusión.
    - Parámetros Rainbow opcionales (tales como SpHb, SpCO, SpMet).
    - Interfaz personalizable para flujo de trabajo eficiente.
    - Conexión directa a sistemas de gestión de datos Masimo.`,
    maintenance: [
      'Actualización periódica de firmware.',
      'Verificación de integridad de cables y sensores.',
      'Limpieza con agentes no corrosivos.'
    ],
    manualUrl: '#',
    parts: ['Chip de procesamiento Masimo', 'Módulo de batería', 'Módulo Wi-Fi']
  },
  {
    id: 'eq13',
    title: 'Tomógrafo Aquilion Prime SP',
    brand: 'Canon Medical Systems',
    category: 'Imagenología',
    description: 'Sistema de TC de 160 cortes para flujo de trabajo rápido y baja dosis.',
    specs: {
      cortes: '160 cortes por rotación',
      gantry: '78 cm de apertura',
      cargaMesa: 'Hasta 315 kg',
      tecnologia: 'AiCE (Deep Learning Reconstruction)'
    },
    longDescription: `El Aquilion Prime SP es una solución versátil diseñada para manejar desde emergencias hasta oncología compleja.
    
    Innovaciones:
    - Reconstrucción por inteligencia artificial para imágenes ultra nítidas con baja dosis.
    - SEMAR: Reducción de artefactos metálicos avanzada.
    - SureCardio: Ajuste automático para pacientes con arritmias.
    - Mesa de desplazamiento lateral única en su clase.`,
    maintenance: [
      'Calibración diaria del detector (Warm-up).',
      'Mantenimiento preventivo trimestral especializado.',
      'Control de calidad de imagen mensual con fantomas.'
    ],
    manualUrl: '#',
    parts: ['Tubo de Rayos X PUREViSION', 'Detectores cuánticos', 'Sistema de enfriamiento por aceite']
  },
  {
    id: 'eq14',
    title: 'Resonador Magnetom Vida 3T',
    brand: 'Siemens Healthineers',
    category: 'Imagenología',
    description: 'Primer escáner de RM de 3 Tesla con tecnología BioMatrix.',
    specs: {
      campo: '3.0 Tesla',
      gradientes: 'Alto rendimiento (Eco / XR)',
      diametro: '70 cm de apertura',
      tecnologia: 'BioMatrix Sensors & Tuners'
    },
    longDescription: `El Magnetom Vida abraza la individualidad del paciente ajustándose automáticamente a la anatomía cambiante.
    
    Capacidades:
    - Sensores BioMatrix que detectan la respiración del paciente automáticamente.
    - Flujo de trabajo dotGo para consistencia en cada examen.
    - Quiet Suite: Reducción masiva del ruido acústico.
    - Turbo Suite: Aceleración drástica del tiempo de escaneo.`,
    maintenance: [
      'Monitoreo remoto de nivel de helio 24/7.',
      'Pruebas de homogeneidad de campo magnético.',
      'Calibración de bobinas de radiofrecuencia.'
    ],
    manualUrl: '#',
    parts: ['Imán superconductor Vida', 'Bobinas BioMatrix', 'Receptor de RF digital']
  },
  {
    id: 'eq15',
    title: 'Bomba de Jeringa Alaris CC Plus',
    brand: 'BD (CareFusion)',
    category: 'Administración de Fluidos',
    description: 'Bomba de jeringa altamente configurable para cuidados críticos.',
    specs: {
      jeringas: '5ml a 50ml (reconocimiento auto)',
      flujo: '0.1 - 1200 ml/h',
      seguridad: 'Guardrails Software compatible',
      presion: 'Nivel ajustable dinámico'
    },
    longDescription: `La Alaris CC Plus es un estándar en UCI por su precisión extrema y facilidad de uso con el software de seguridad Guardrails.
    
    Destacados:
    - Detección precisa de la marca de la jeringa.
    - Alarmas audibles y visuales de alta visibilidad.
    - Registro de eventos detallado.
    - Conectividad a la red hospitalaria para centralización de datos.`,
    maintenance: [
      'Prueba de fuerza del émbolo anual.',
      'Limpieza del sensor de tamaño de jeringa.',
      'Verificación de comunicación de infrarrojos.'
    ],
    manualUrl: '#',
    parts: ['Brazo de empuje', 'Sensor de pinza', 'Línea de comunicación RS232']
  },
  {
    id: 'eq16',
    title: 'Analizador de Gases en Sangre ABL90 FLEX plus',
    brand: 'Radiometer',
    category: 'Laboratorio',
    description: 'Analizador de cuidado crítico rápido para 17 parámetros.',
    specs: {
      tiempo: 'Muestra en 35 segundos',
      volumen: '65 µL de sangre entera',
      parametros: 'pH, pCO2, pO2, sO2, Glu, Lac, K, Na, Ca, Cl, tHb',
      uso: 'Point-of-care (POC)'
    },
    longDescription: `El ABL90 FLEX plus permite tomar decisiones críticas rápidamente en la cama del paciente.
    
    Eficiencia:
    - Calibración y control de calidad automáticos.
    - Operación por cassette "todo en uno".
    - No requiere mantenimiento preventivo por parte del usuario.
    - Integración total con sistemas de información de laboratorio (LIS).`,
    maintenance: [
      'Cambio de cassette de reactivos según contador.',
      'Limpieza de la entrada de muestra.',
      'Verificación remota vía QA Portal.'
    ],
    manualUrl: '#',
    parts: ['Sensor Cassette', 'Solution Pack', 'Módulo de procesamiento']
  }
];

export const FAULT_CASES = [
  {
    id: 'f1',
    title: 'Ruido en ECG',
    equipment: 'Monitor Multiparámetro',
    description: 'Interferencia persistente en el trazo de ECG que impide ver la onda P.',
    difficulty: 'Medio',
    steps: [
      { id: 's1', text: 'Revisar cables de paciente', correct: true, feedback: 'Cables bien conectados pero sin aislamiento.' },
      { id: 's2', text: 'Activar filtro Notch (60Hz)', correct: true, feedback: '¡Éxito! La interferencia de red ha sido eliminada.' },
      { id: 's3', text: 'Calibrar Transductor', correct: false, feedback: 'Esto es para presión invasiva, no para el trazo eléctrico.' },
    ]
  },
  {
    id: 'f2',
    title: 'Fallo de Oclusión',
    equipment: 'Bomba de Infusión',
    description: 'La bomba se detiene continuamente indicando "Oclusión" a pesar de que la vía parece libre. El sensor de presión podría estar descalibrado.',
    difficulty: 'Bajo',
    steps: [
      { id: 's1', text: 'Realizar prueba de presión estática', correct: true, feedback: 'El sensor detecta contrapresión excesiva incluso en vacío.' },
      { id: 's2', text: 'Ajustar umbral de alarma en el modo servicio', correct: true, feedback: '¡Correcto! El umbral era demasiado bajo. Al recalibrarlo a 500mmHg, la bomba opera normal.' },
      { id: 's3', text: 'Sustituir el motor paso a paso', correct: false, feedback: 'El motor gira correctamente, el problema es el lazo de sensado de presión.' },
    ]
  },
  {
    id: 'f3',
    title: 'Intensidad de Haz Inestable',
    equipment: 'Lámpara Cielítica',
    description: 'El cirujano reporta que la luz se ve "amarillenta" y pierde intensidad tras 20 min de uso continuo tras el encendido.',
    difficulty: 'Alto',
    steps: [
      { id: 's1', text: 'Medir voltaje de salida del transformador', correct: true, feedback: 'El voltaje decae de 24V a 18V por fatiga térmica del bobinado.' },
      { id: 's2', text: 'Reemplazar ventilador de la fuente conmutada', correct: true, feedback: '¡Éxito! La refrigeración activa estabiliza la temperatura y el voltaje.' },
      { id: 's3', text: 'Cambiar el bombillo halógeno por uno LED', correct: false, feedback: 'La lámpara no es compatible con LED sin un driver específico; esto causaría un corto.' },
    ]
  },
  {
    id: 'f4',
    title: 'Cámara Gamma - Desbalance de PMT',
    equipment: 'Medicina Nuclear',
    description: 'Las imágenes muestran áreas de menor sensibilidad (agujeros fríos) en el centro del campo de visión.',
    difficulty: 'Experto',
    steps: [
      { id: 's1', text: 'Realizar prueba de uniformidad intrínseca', correct: true, feedback: 'Se confirma desbalance en los tubos fotomultiplicadores 14 y 22.' },
      { id: 's2', text: 'Ajustar ganancia de tubos (PMT Tuning)', correct: true, feedback: '¡Magnífico! Has equilibrado la respuesta de los detectores. La uniformidad volvió al 2%.' },
      { id: 's3', text: 'Cambiar el cristal de centelleo', correct: false, feedback: 'El cristal está intacto; un cambio de cristal costaría $50,000 USD innecesariamente.' },
    ]
  }
];

export const LIBRARY_CONTENT = EQUIPMENT_DATABASE;
