# Barcelona Alimenta — Propuesta de proyecto

**Dashboard de acceso a alimentación sostenible y de proximidad en los barrios de Barcelona**

Gestión de Proyectos · Grado en Ciudades Inteligentes y Sostenibles · Universitat Autònoma de Barcelona · Curso 2026/27
Profesor: Dario Cottafava

**Grupo 8**: Oriol Carbó Molera (1795282) · Xavier Vara Anido (1795681) · Hèctor Villanueva Azuara (1790820) · Pol Raurich Barba (1795396)

Prototipo: <https://polraurich1-stack.github.io/barcelona-alimenta-grupo8/> · Repositorio: <https://github.com/polraurich1-stack/barcelona-alimenta-grupo8>

---

## Resumen

Barcelona tiene una red pública de alimentación de proximidad (mercados municipales, huertos urbanos y ferias de alimentación), pero esa red no llega por igual a todos los barrios. **Barcelona Alimenta** mide ese acceso barrio a barrio con datos abiertos del Ajuntament, lo cruza con población y renta, identifica los barrios prioritarios y propone intervenciones para reducir la brecha.

El prototipo es un dashboard público con datos reales. Sus resultados principales son:

- Hay **60 puntos de alimentación de proximidad**: 39 mercados municipales de alimentación, 15 huertos urbanos municipales y 6 ferias alimentarias al aire libre.
- **27 de los 73 barrios** no tienen ninguno dentro de sus límites. En ellos vive el **27 % de la población** (463.614 personas, padrón de 2026).
- **10 barrios** están a 1 km o más, en línea recta, del mercado municipal más cercano.
- Los cinco barrios más prioritarios según nuestro índice son **Baró de Viver, la Marina del Prat Vermell, Torre Baró, Vallbona y Montbau**.

Proponemos validar los resultados con el Ajuntament y las entidades en 2027, hacer tres pilotos (dos mercados itinerantes y un huerto comunitario con compostaje) y escalar a los diez barrios prioritarios en 2028. Nuestra visión para 2030 es que **ningún barrio de Barcelona quede a más de 1 km de un punto de alimentación fresca y de proximidad**.

---

## 1. Reto e idea de proyecto

### 1.1 Reto urbano

El acceso a alimentos frescos depende en buena parte de lo que hay cerca de casa. En Barcelona, los mercados municipales, los huertos urbanos y las ferias de productores son la columna vertebral de la alimentación de proximidad, pero se concentran en algunos barrios y faltan en otros. Esta desigualdad puede sumarse a otras: si los barrios peor servidos son también los de menos renta, el problema deja de ser solo comercial y pasa a ser de justicia urbana.

Antes de este proyecto no habíamos encontrado ninguna herramienta pública y sencilla que permitiera comparar los 73 barrios en este aspecto.

**Pregunta guía:** ¿qué barrios tienen menos acceso a alimentación de proximidad, y qué proyectos urbanos podrían reducir esa brecha dentro de un modelo de ciudad justa, circular y regenerativa?

### 1.2 Contexto territorial y enfoque sectorial

- **Escala:** Barcelona ciudad (opción 2 del enunciado), 10 distritos y 73 barrios.
- **Sector:** sistemas alimentarios urbanos.
- **Marco municipal:** la Estrategia de Alimentación Saludable y Sostenible Barcelona 2030 (EASSB2030), aprobada en 2022 y con un Acuerdo de Ciudad que reúne a más de cien entidades. Nuestro proyecto encaja en ella como herramienta de diagnóstico y priorización.
- **Definición de «sostenible»:** proximidad y circuitos cortos. No medimos la certificación ecológica de los productos porque los datos abiertos no la recogen.

### 1.3 Idea de proyecto

Medir el acceso a alimentación de proximidad en cada barrio con datos abiertos, publicarlo en un dashboard y usarlo para priorizar intervenciones concretas.

### 1.4 Beneficiarios

| Beneficiario | Qué gana |
|---|---|
| Vecinas y vecinos de los barrios con menos acceso (directos) | Visibilidad de su situación e intervenciones pensadas para su barrio |
| Ajuntament de Barcelona (comercio y mercados, salud, Agenda 2030) | Una herramienta abierta para decidir dónde invertir |
| Entidades de huertos, mercados y comercio de proximidad | Visibilidad y argumentos basados en datos para su actividad |

### 1.5 Contribución a la transformación urbana

- **Justa:** pone el foco en los barrios peor servidos y lo cruza con la renta.
- **Circular:** propone huertos comunitarios con compostaje de residuos orgánicos y circuitos cortos que reducen transporte y envases.
- **Inteligente:** se basa en datos abiertos y en una herramienta pública, reproducible y actualizable.
- **Sostenible:** acerca la alimentación fresca y reduce desplazamientos.

### 1.6 Objetivos

**Objetivo general:** diseñar y planificar un proyecto que haga visible y ayude a reducir las desigualdades de acceso a alimentación de proximidad en Barcelona, apoyado en datos abiertos.

| # | Objetivo específico | Estado |
|---|---|---|
| 1 | Mapear mercados municipales, huertos urbanos y ferias alimentarias en los 73 barrios | Hecho: 60 puntos geolocalizados |
| 2 | Cruzar la oferta con población y renta: al menos 3 indicadores por barrio | Hecho: 4 indicadores |
| 3 | Identificar barrios prioritarios y proponer 2 o 3 intervenciones | Hecho: ranking y 3 tipos de intervención |
| 4 | Publicar un dashboard online como prototipo | Hecho: GitHub Pages |
| 5 | Completar el diseño de gestión: plan, costes, riesgos, impacto, stakeholders y gobernanza | Este documento |

---

## 2. Diseño y plan de gestión

### 2.1 Project charter

| Elemento | Contenido |
|---|---|
| **Nombre** | Barcelona Alimenta |
| **Sponsor** | Prof. Dario Cottafava (sponsor académico) |
| **Director del proyecto** | Oriol Carbó Molera (coordinación) |
| **Equipo** | Oriol Carbó, Xavier Vara, Hèctor Villanueva y Pol Raurich |
| **Objetivo** | Hacer visible la brecha de acceso a alimentación de proximidad por barrio y proponer cómo reducirla |
| **Alcance (dentro)** | Diagnóstico con datos abiertos; dashboard público con mapa, indicadores y página «Sobre»; propuesta de intervenciones; plan de gestión completo; presentación oral |
| **Fuera de alcance** | Ejecutar las intervenciones en la calle (fase 2, sección 5.2); trabajo de campo con encuestas; datos de comercio privado (supermercados, fruterías) |
| **Entregables** | Propuesta escrita (este documento); dashboard en GitHub Pages; presentación oral; repositorio con datos, código y plan |
| **Calendario** | Inicio 22/10/2026 · presentación oral 17/12/2026 · cierre previsto 18/01/2027 |
| **Presupuesto** | ≈ 175 h de trabajo del equipo (≈ 2.600 € de coste imputado); 0 € de desembolso |
| **Criterios de éxito** | Los criterios mínimos del README (sección 3) y la nota de la asignatura |
| **Supuestos** | Los datasets de Open Data BCN existen, están actualizados y se pueden cruzar por barrio |
| **Restricciones** | Cuatrimestre con otras asignaturas; sin presupuesto; sin acceso directo garantizado a stakeholders |

### 2.2 Estructura de desglose del trabajo (WBS)

| Paquete | Actividades |
|---|---|
| 1. Reto e idea | A · Primera entrega (repo, README, plan inicial) · B · Análisis del reto, datos y beneficiarios |
| 2. Diseño y plan de gestión | C · Charter, objetivos y alcance · D · WBS, PERT y Gantt · E · Matriz RACI |
| 3. Costes, riesgos e impacto | F · Costes y financiación · G · Matriz de riesgos · H · Teoría del Cambio e indicadores |
| 4. Stakeholders | I · Mapa de stakeholders · J · Gobernanza y comunicación |
| 5. Prototipo | K · Diseño del prototipo · L · Desarrollo del dashboard · M · Publicación en GitHub Pages |
| 6. Cierre | N · Propuesta escrita · O · Presentación oral |

### 2.3 PERT y ruta crítica

Para cada actividad se estimaron una duración optimista (a), una más probable (m) y una pesimista (b), en semanas. La duración esperada es te = (a + 4m + b) / 6. El cálculo completo está en [`docs/pert.xlsx`](pert.xlsx) y en [`docs/plan.md`](plan.md).

- **Ruta crítica:** A → C → D → K → L → M → O.
- **Duración esperada:** 10,67 semanas, con σ ≈ 1,08 semanas.
- **Actividad más incierta:** L, el desarrollo del dashboard (a = 2, m = 3, b = 8), que además es crítica.
- **Holguras:** B, I, J y N ≈ 0,7 semanas; F y H ≈ 1,7; E ≈ 1,8; G ≈ 2,5.

### 2.4 Gantt y seguimiento real

El Gantt vivo está en el Roadmap del [tablero de GitHub Projects](https://github.com/users/polraurich1-stack/projects/1/views/3) y la versión de referencia en [`docs/plan.md`](plan.md).

El plan inicial suponía la entrega final a finales de enero. Al fijarse la presentación oral el **17/12/2026**, el riesgo «fecha de entrega anterior a la supuesta» se materializó. La respuesta fue la prevista en la matriz de riesgos: adelantar una versión publicable del dashboard. La tarea L se terminó el **09/12/2026**, antes de su fin previsto (18/12).

### 2.5 Organización y matriz RACI

R = hace el trabajo · A = aprueba y responde · C = consultado · I = informado

| Actividad | Oriol | Xavier | Hèctor | Pol |
|---|---|---|---|---|
| A, C–E · Plan, charter, RACI | A/R | C | C | C |
| B · Reto y datos | A | C | R | C |
| F–H · Costes, riesgos, impacto | A | R | C | C |
| I–J · Stakeholders y gobernanza | A | C | I | R |
| K–M · Prototipo | A | C | R | C |
| N · Propuesta escrita | A | R | C | C |
| O · Presentación oral | A/R | R | R | R |

El seguimiento se hace en un Kanban de GitHub Projects (Por hacer → En curso → En revisión → Hecho), con una issue por actividad, etiquetas de área, responsable y ruta crítica, y una reunión semanal de 15 minutos.

### 2.6 Plan de implementación del prototipo

1. **Datos (tarea B):** localizar y validar los datasets en Open Data BCN.
2. **Diseño (K):** definir indicadores, fórmula de prioridad y wireframe.
3. **Desarrollo (L):** script reproducible ([`scripts/preparar_datos.py`](../scripts/preparar_datos.py)) y web estática con Leaflet.
4. **Publicación (M):** GitHub Pages y página «Sobre» con fuentes, método y limitaciones.

El plan de implementación de las intervenciones en los barrios está en la sección 5.2.

---

## 3. Costes, riesgos e impacto

### 3.1 Costes y recursos

**Fase 1 · Diseño y prototipo (este proyecto)**

| Partida | Cálculo | Coste |
|---|---|---|
| Trabajo del equipo | 4 personas × ≈ 11 semanas × ≈ 4 h/semana ≈ 175 h, valoradas a 15 €/h | ≈ 2.600 € (imputado) |
| Datos | Open Data BCN, licencia CC BY 4.0 | 0 € |
| Alojamiento y gestión | GitHub Pages y GitHub Projects | 0 € |
| **Total** | | **≈ 2.600 € de coste imputado, 0 € de desembolso** |

El coste de 15 €/h es un valor de referencia que hemos elegido para un perfil junior, para poder expresar el esfuerzo en euros. Coincide con el orden de magnitud de la suma de duraciones del PERT (≈ 25 semanas-persona).

**Fase 2 · Pilotos en barrios prioritarios (propuesta)**

| Partida | Coste |
|---|---|
| Dos mercados itinerantes semanales (Baró de Viver y la Marina del Prat Vermell) | A presupuestar con el Ajuntament y los mercados |
| Huerto comunitario con compostaje (Porta) | A presupuestar con el Ajuntament y las entidades |
| Mantenimiento del dashboard | ≈ 10 h/año para actualizar datos; alojamiento gratuito |

No damos cifras para los pilotos porque dependen de decisiones que no nos corresponden (espacio, frecuencia, operador) y no queremos inventarlas. Las cerraríamos en la fase de validación (sección 5.2).

### 3.2 Modelo de financiación

- **Ajuntament de Barcelona:** línea natural dentro de la EASSB2030 y su Acuerdo de Ciudad, y de los servicios de comercio y mercados.
- **Convocatorias públicas** de subvenciones a proyectos de alimentación sostenible y economía social y solidaria.
- **Entidades y voluntariado:** huertos comunitarios y asociaciones vecinales aportan trabajo y conocimiento del barrio.
- **Bajo coste de mantenimiento:** datos abiertos y alojamiento gratuito hacen viable mantener el dashboard sin presupuesto propio.

### 3.3 Matriz de riesgos

| Riesgo | Probabilidad | Impacto | Respuesta | Estado |
|---|---|---|---|---|
| Un dataset no existe, está desactualizado o no se cruza por barrio | Media | Alto | Validar datasets en la tarea B; tener alternativa | Mitigado: se asignan los puntos al barrio por coordenadas, no por el campo de texto |
| El dashboard generado con ayuda de IA contiene errores | Media | Alto | Comprobar cifras frente a los datos originales | Mitigado: el script reproduce exactamente los ficheros publicados y se contrastaron totales (población 1.729.963) y asignaciones de barrio |
| Fecha de entrega anterior a la supuesta | Media | Alto | Versión mínima del dashboard antes de vacaciones | Ocurrido (presentación el 17/12) y resuelto |
| Reparto desigual del trabajo | Media | Medio | RACI, responsable en cada tarjeta, revisión semanal | En seguimiento |
| Retrasos por otras entregas | Alta | Medio | Holguras visibles; priorizar la ruta crítica | En seguimiento |
| Dificultad para contactar con stakeholders reales | Media | Bajo | Fuentes públicas y documentar intereses | Aceptado para la fase 1 |
| Datos de ferias desactualizados (último cambio en 2021) | Media | Medio | Señalarlo en «Sobre»; validar con el Ajuntament en la fase 2 | Aceptado |

### 3.4 Teoría del Cambio

| Recursos | Actividades | Productos | Resultados | Impacto |
|---|---|---|---|---|
| Open Data BCN, equipo de 4 personas, GitHub Pages, IA como apoyo | Mapear la oferta, cruzarla con población y renta, priorizar barrios | Dashboard con 4 indicadores y mapa; ranking; propuesta de intervenciones | Ajuntament y entidades priorizan con datos; vecinos conocen la oferta cercana | Menos brecha de acceso a alimentación fresca de proximidad |

**Supuestos clave:** que el Ajuntament y las entidades usen la herramienta; que los datos se sigan publicando; que las intervenciones propuestas sean aceptadas por los vecinos.

### 3.5 Impactos e indicadores

| Tipo de impacto | Qué cambia | Indicador | Valor actual |
|---|---|---|---|
| **Directo** | La brecha se hace visible barrio a barrio | Barrios sin ningún punto; puntos por 10.000 hab. | 27 de 73 barrios; mediana 0,27 |
| **Indirecto** | Mejor priorización de la inversión municipal | Intervenciones en barrios prioritarios; usos del dashboard | 0 (línea base) |
| **Inducido** | Más circuitos cortos y compostaje que cierra el ciclo de los residuos orgánicos | Nuevos huertos y mercados; residuos orgánicos compostados | 15 huertos municipales (línea base) |

**Indicadores de sostenibilidad del dashboard**

| Indicador | Definición | Mediana de Barcelona |
|---|---|---|
| Puntos por 10.000 hab. (proximidad) | (mercados + huertos + ferias en el barrio) ÷ población × 10.000 | 0,27 |
| Distancia al mercado más cercano (proximidad) | km en línea recta del centro del barrio al mercado municipal más próximo | 0,47 km |
| Renta disponible por persona (equidad) | Media de las secciones censales del barrio, 2023 | 23.517 € |
| Índice de prioridad (0–100) | Media de: percentil de distancia, 100 − percentil de puntos por hab., 100 − percentil de renta | 50,9 |

### 3.6 Resultados del diagnóstico

Los diez barrios con mayor índice de prioridad:

| # | Barrio | Distrito | Población | Mercado más cercano | Renta / persona | Intervención propuesta |
|---|---|---|---|---|---|---|
| 1 | Baró de Viver | Sant Andreu | 2.668 | 1,25 km | 15.242 € | Mercado itinerante |
| 2 | la Marina del Prat Vermell | Sants-Montjuïc | 3.174 | 2,38 km | 19.074 € | Mercado itinerante |
| 3 | Torre Baró | Nou Barris | 3.236 | 0,59 km | 14.872 € | Circuito corto |
| 4 | Vallbona | Nou Barris | 1.440 | 0,56 km | 15.483 € | Circuito corto |
| 5 | Montbau | Horta-Guinardó | 5.353 | 1,31 km | 22.919 € | Mercado itinerante |
| 6 | Verdun | Nou Barris | 13.507 | 0,59 km | 16.925 € | Huerto comunitario |
| 7 | Porta | Nou Barris | 31.199 | 0,65 km | 20.201 € | Huerto comunitario |
| 8 | Provençals del Poblenou | Sant Martí | 22.076 | 0,86 km | 23.093 € | Huerto comunitario |
| 9 | la Prosperitat | Nou Barris | 28.174 | 0,53 km | 18.709 € | Huerto comunitario |
| 10 | el Coll | Gràcia | 8.056 | 0,78 km | 23.822 € | Circuito corto |

Ninguno de los diez tiene un punto de alimentación de proximidad dentro de sus límites. Cinco son de **Nou Barris**.

**Lectura crítica.** La falta de puntos *por sí sola* no se concentra en los barrios de menos renta: de los 36 barrios por debajo de la renta mediana, 13 no tienen ningún punto, y de los 37 por encima, 14. La desigualdad aparece al **combinar** los tres factores: los barrios del ranking suman ausencia de oferta, distancia y renta baja, y por eso son los prioritarios. También hay barrios de renta alta lejos de un mercado (Pedralbes, Vallvidrera), donde la distancia pesa menos porque el acceso en coche y a otros comercios es mayor. El índice lo recoge al incluir la renta.

**Regla de intervención** (definida por el grupo): mercado itinerante semanal si el mercado más cercano está a 1 km o más; huerto comunitario con compostaje si no tiene huerto y supera los 10.000 habitantes; punto de venta de circuito corto (tipo mercado de payés) en el resto.

---

## 4. Stakeholders, gobernanza y comunicación

### 4.1 Mapa de stakeholders (poder e interés)

| | Interés bajo | Interés alto |
|---|---|---|
| **Poder alto** | *Mantener satisfechos:* distritos municipales; Open Data BCN (proveedor de datos); Àrea Metropolitana | *Gestionar de cerca:* Ajuntament (Institut Municipal de Mercats, Agència de Salut Pública, Agenda 2030); Acuerdo de Ciudad de la EASSB2030; profesor (sponsor) |
| **Poder bajo** | *Monitorizar:* ciudadanía en general; medios locales; otras universidades | *Mantener informados:* vecinos de barrios prioritarios; asociaciones vecinales; huertos comunitarios; comerciantes de mercados |

### 4.2 Intereses y roles

| Stakeholder | Interés | Rol en el proyecto |
|---|---|---|
| Ajuntament (mercados, salud, Agenda 2030) | Priorizar la inversión con datos y cumplir la EASSB2030 | Decide y financia los pilotos |
| Acuerdo de Ciudad EASSB2030 | Avanzar los objetivos de la estrategia | Espacio de validación y difusión |
| Open Data BCN | Que sus datos se usen | Proveedor de los datos; todo el prototipo depende de él |
| Distritos | Mejoras visibles en su territorio | Facilitan espacio y permisos para los pilotos |
| Vecinos de barrios prioritarios | Acceso cercano a alimentos frescos | Beneficiarios y validadores de las propuestas |
| Asociaciones vecinales y huertos comunitarios | Visibilidad y recursos | Co-ejecutores de los pilotos |
| Comerciantes de mercados | Más clientela; nuevos puntos de venta | Posibles operadores del mercado itinerante |
| Profesor | Aprendizaje y calidad de la propuesta | Sponsor académico; aprueba el alcance |

### 4.3 Modelo de gobernanza

1. **Dirección:** coordinación (Oriol) y profesor como sponsor. Aprueban el alcance y los cambios.
2. **Equipo de proyecto:** cuatro roles según la RACI. Reunión semanal y decisiones registradas en las issues del repositorio, que es público: el proceso es transparente y trazable.
3. **A largo plazo:** una mesa de seguimiento con el Ajuntament y las entidades, en el marco del Acuerdo de Ciudad de la EASSB2030. Datos y código abiertos (CC BY 4.0) para que cualquiera pueda reutilizar y actualizar la herramienta.

### 4.4 Estrategia de comunicación

| Público | Mensaje | Canal | Momento |
|---|---|---|---|
| Ajuntament y técnicos | Dónde priorizar la inversión | Informe breve, reunión técnica, dashboard | Fase de validación (feb–abr 2027) |
| Entidades y comercio | Visibilidad y argumentos para su actividad | Redes de entidades, sesión de presentación | Validación y pilotos |
| Vecinos | Qué tienen cerca y qué les falta | Dashboard público, asociaciones vecinales, redes sociales | Durante los pilotos |
| Clase y profesor | Coherencia de toda la propuesta | Presentación, repositorio y este documento | 17/12/2026 y entrega final |

---

## 5. Prototipo, implementación y visión de futuro

### 5.1 Prototipo: dashboard público

<https://polraurich1-stack.github.io/barcelona-alimenta-grupo8/>

- **Mapa** de los 73 barrios coloreado por cualquiera de los cuatro indicadores, con mercados, huertos y ferias como capas que se pueden activar.
- **Ficha de cada barrio**, comparada con la mediana de Barcelona, con su mercado más cercano y la intervención propuesta.
- **Ranking** de los 10 barrios prioritarios.
- **Gráfico** de renta frente a distancia al mercado, que muestra la doble brecha.
- **Tabla** de los 73 barrios, ordenable y descargable en CSV.
- **Página «Sobre»** con fuentes, método, limitaciones, uso de IA y licencia.

Tecnología: web estática (HTML, CSS y JavaScript con Leaflet) publicada con GitHub Pages. Los datos se generan con un script en Python que descarga los datasets de la API de Open Data BCN, de modo que el resultado es reproducible y actualizable.

**Limitaciones:** no incluye supermercados ni comercio privado; la distancia es en línea recta desde el centro del barrio (por eso Horta, que sí tiene mercado, aparece a más de 1 km); la renta por barrio es una media simple de secciones censales; el dataset de ferias no se actualiza desde 2021; los huertos son solo los de la red municipal.

### 5.2 Plan de implementación (después de la asignatura)

| Fase | Fechas | Qué se hace |
|---|---|---|
| 1. Entrega | Enero 2027 | Propuesta escrita y dashboard abierto |
| 2. Validación | Febrero – abril 2027 | Presentar resultados al Ajuntament, al Institut Municipal de Mercats y al Acuerdo de Ciudad de la EASSB2030; contrastar el ranking con vecinos y entidades de los barrios prioritarios; cerrar presupuesto de los pilotos |
| 3. Pilotos | Mayo – diciembre 2027 | Mercado itinerante semanal en Baró de Viver y en la Marina del Prat Vermell; huerto comunitario con compostaje en Porta |
| 4. Evaluación y escalado | 2028 | Medir los pilotos con los mismos indicadores; ampliar a los diez barrios prioritarios; actualizar los datos cada año |

### 5.3 Visión de futuro

**En 2030, ningún barrio de Barcelona estará a más de 1 km de un punto de alimentación fresca y de proximidad.** Hoy hay 10 barrios en esa situación. El horizonte coincide con el de la EASSB2030 y el dashboard sirve para seguir el avance año a año.

---

## 6. Uso de inteligencia artificial

Hemos usado herramientas de IA como apoyo para explorar y descargar los datos, generar el código del dashboard, redactar borradores (por ejemplo, de la Teoría del Cambio y el mapa de stakeholders) y preparar la presentación. La pregunta de investigación, la definición del indicador, la fórmula de prioridad, la regla de intervenciones, la interpretación de los resultados y las decisiones de gestión son del grupo. Las cifras se han revisado frente a los datos originales: el script reproduce exactamente los ficheros publicados y los totales coinciden con las fuentes.

---

## 7. Fuentes

- Open Data BCN, Ajuntament de Barcelona (CC BY 4.0): [Mercats municipals](https://opendata-ajuntament.barcelona.cat/data/es/dataset/mercats-municipals) · [Horts urbans](https://opendata-ajuntament.barcelona.cat/data/es/dataset/horts-urbans) · [Equipaments de mercats i centres comercials](https://opendata-ajuntament.barcelona.cat/data/es/dataset/equipament-mercats-i-centres-comercials) · [Població per sexe (padró 2026)](https://opendata-ajuntament.barcelona.cat/data/es/dataset/pad_mdbas_sexe) · [Renda disponible de les llars per persona (2023)](https://opendata-ajuntament.barcelona.cat/data/es/dataset/renda-disponible-llars-bcn).
- Límites de barrio: [bcn-geodata](https://github.com/martgnz/bcn-geodata), derivados de la cartografía del Ajuntament.
- Ajuntament de Barcelona (2022). [Estratègia d'Alimentació Saludable i Sostenible Barcelona 2030](https://www.barcelona.cat/alimentaciosostenible/en/strategies-and-plans/barcelona-healthy-and-sustainable-food-strategy-2030).
- Cottafava, D. (2026). *Gestión de Proyectos — 1. Group Work Description*. UAB.
