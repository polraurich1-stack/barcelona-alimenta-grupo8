# Guion de la presentación · Barcelona Alimenta (Grupo 8)

Presentación final del 17/12/2026 · máximo 15 minutos · unas 1.750 palabras habladas (≈ 13 min), demo incluida.
Diapositivas: [`presentacion/Barcelona Alimenta - Grupo 8.pptx`](presentacion/) (el guion también está en las notas del orador).

| Bloque | Quién | Tiempo |
|---|---|---|
| 1. Reto e idea | Hèctor | 3:00 |
| 2. Diseño y plan de gestión | Oriol | 2:50 |
| 3. Costes, riesgos e impacto | Xavier | 3:00 |
| 4. Stakeholders, gobernanza y comunicación | Pol | 2:35 |
| 5. Prototipo, implementación y cierre | Hèctor y Oriol | 3:20 |

Lo que va entre corchetes [ ] son indicaciones de lo que hay que hacer mientras se habla.

## 1. Reto e idea de proyecto

### Diapositiva 1 · Portada — Hèctor (0:20)

Buenos días. Somos el Grupo 8: Oriol, Xavier, Pol y yo, Hèctor. Os presentamos Barcelona Alimenta, un proyecto para hacer visible qué barrios de Barcelona tienen menos acceso a alimentación fresca y de proximidad, y para ayudar a decidir dónde actuar. Lo explicaremos en cinco bloques: el reto, el plan de gestión, los costes, riesgos e impacto, los actores implicados y, al final, el prototipo.

### Diapositiva 2 · El reto — Hèctor (1:00)

Empecemos por el reto. En Barcelona hay mercados municipales, huertos urbanos y mercados al aire libre, pero no están repartidos por igual entre los 73 barrios. Hay barrios con varios puntos de venta de producto fresco a pocos minutos a pie, y otros donde casi no hay ninguno.

Esta desigualdad no va sola: se cruza con la renta y con la densidad de población. Es posible que los barrios con menos renta y más gente sean también los peor servidos, y eso convierte un problema de comercio en un problema de justicia urbana.

Además, no hemos encontrado ninguna herramienta pública y sencilla que permita comparar los barrios entre sí. Por eso nos hacemos esta pregunta guía: ¿qué barrios tienen menos acceso a alimentación de proximidad, y qué proyectos urbanos podrían reducir esa brecha?

### Diapositiva 3 · La idea y los beneficiarios — Hèctor (1:00)

Nuestra idea es medir ese acceso barrio a barrio con datos abiertos del Ajuntament y usar el resultado para priorizar intervenciones.

El indicador principal es sencillo: cuántos puntos de alimentación de proximidad hay por cada 10.000 habitantes. Queremos dejar claro qué entendemos por «sostenible»: hablamos de proximidad y circuitos cortos, no de certificación ecológica, porque los datos abiertos no la recogen.

¿A quién beneficia? Primero a los vecinos de los barrios peor atendidos. Segundo, al Ajuntament, que gana una herramienta para decidir dónde invertir. Y tercero, a las entidades de huertos, mercados y comercio de proximidad, que ganan visibilidad. Así contribuimos a una ciudad más justa, más circular e inteligente.

### Diapositiva 4 · Objetivos — Hèctor (0:40)

Lo concretamos en cinco objetivos. Uno: mapear los puntos de alimentación de proximidad de los 73 barrios. Dos: cruzarlos con población y renta para obtener al menos tres indicadores por barrio. Tres: identificar los barrios prioritarios y proponer dos o tres intervenciones, como huertos comunitarios con compostaje o mercados itinerantes. Cuatro: publicarlo en un dashboard online. Y cinco: gestionar todo el proyecto. De esto último os habla Oriol.

## 2. Diseño y plan de gestión

### Diapositiva 5 · Project charter y WBS — Oriol (0:50)

Gracias, Hèctor. Para organizar el trabajo empezamos con un project charter: el alcance incluye la propuesta escrita, el dashboard y esta presentación. Lo que queda fuera es ejecutar las intervenciones en la calle, que sería una segunda fase.

A partir de ahí hicimos la WBS: seis paquetes de trabajo que coinciden con los bloques del proyecto, y quince actividades, de la A a la O. Cada actividad es una issue en nuestro tablero de GitHub, con su responsable y sus fechas.

### Diapositiva 6 · Gantt y PERT — Oriol (1:10)

Con esas actividades calculamos el PERT. Para cada una estimamos una duración optimista, una más probable y una pesimista, y de ahí sale la duración esperada.

El resultado es una ruta crítica de unas 10,7 semanas: A, C, D, K, L, M y O, en naranja en el Gantt. La actividad más incierta es la L, desarrollar el dashboard, y además está en la ruta crítica, así que es la que más vigilamos.

La línea discontinua marca hoy, 17 de diciembre. Nuestro plan inicial suponía la entrega final en enero; al adelantarse la presentación, priorizamos tener una versión mínima del dashboard antes de las vacaciones. De hecho, el dashboard está publicado desde el 9 de diciembre, antes del fin previsto de la tarea L, y la propuesta escrita ya está en el repositorio.

### Diapositiva 7 · RACI y Kanban — Oriol (0:50)

Para repartir responsabilidades usamos una matriz RACI. Yo coordino y apruebo los entregables; Xavier lleva costes, riesgos e impacto y la propuesta escrita; Hèctor, los datos y el prototipo; y Pol, los stakeholders, la gobernanza y la comunicación. La presentación la hacemos entre todos.

El seguimiento lo hacemos con un Kanban en GitHub Projects, con una reunión semanal de quince minutos para mover tarjetas y revisar la ruta crítica. Ahora Xavier os explica los costes y riesgos.

## 3. Costes, riesgos e impacto

### Diapositiva 8 · Costes y financiación — Xavier (1:00)

Gracias, Oriol. Hemos separado los costes en dos fases. La primera es este proyecto: diseño y prototipo. Aquí el coste es casi solo trabajo del equipo: unas 175 horas, es decir, cuatro personas durante unas once semanas a unas cuatro horas por semana. Si las valoramos a 15 euros la hora, son unos 2.600 euros de coste imputado, porque los datos de Open Data BCN, el hosting en GitHub Pages y la gestión en GitHub Projects son gratuitos.

La segunda fase serían los pilotos en los barrios prioritarios: mercados itinerantes, un huerto comunitario con compostaje y el mantenimiento del dashboard, que solo pide unas horas al año para actualizar los datos. El presupuesto de los pilotos lo cerraríamos con el Ajuntament y las entidades. Encaja con la Estrategia de Alimentación Saludable y Sostenible Barcelona 2030, con convocatorias de subvenciones y con la colaboración de entidades y voluntariado.

### Diapositiva 9 · Matriz de riesgos — Xavier (1:00)

Estos son los principales riesgos. Los tres de impacto alto afectan directamente al dashboard. Primero, que un dataset no exista o no se pueda cruzar por barrio: lo mitigamos validando los datos al principio y teniendo alternativas. Segundo, que el código generado con ayuda de IA tenga errores: comprobamos a mano una muestra de cifras frente a los datos originales. Tercero, que la fecha de entrega fuera anterior a la prevista, y este riesgo se ha cumplido, porque la presentación es hoy. Respondimos priorizando una versión mínima del prototipo.

Los demás, como el reparto desigual del trabajo o las otras entregas del cuatrimestre, los controlamos con la RACI, las holguras del Gantt y la revisión semanal.

### Diapositiva 10 · Teoría del Cambio — Xavier (1:00)

Por último, la Teoría del Cambio explica cómo pasamos de los datos al impacto. Con recursos sencillos, datos abiertos y cuatro personas, mapeamos la oferta y la cruzamos con población y renta. Eso produce un dashboard y unas propuestas de intervención. Si el Ajuntament y las entidades lo usan para priorizar, el resultado a largo plazo es reducir la brecha de acceso a alimentación fresca.

Distinguimos tres tipos de impacto. El directo es que la brecha se hace visible. El indirecto, una mejor priorización de la inversión municipal. Y el inducido, más circuitos cortos y compostaje que cierran el ciclo de los residuos orgánicos. Cada uno tiene su indicador. Ahora Pol os habla de los actores.

## 4. Stakeholders, gobernanza y comunicación

### Diapositiva 11 · Mapa de stakeholders — Pol (1:20)

Gracias, Xavier. Un proyecto así solo funciona si implica a las personas y organizaciones adecuadas, así que hemos clasificado a los stakeholders según su poder y su interés.

Arriba a la derecha están los que tenemos que gestionar de cerca: el Ajuntament, en concreto el Institut Municipal de Mercats, la Agència de Salut Pública y el área de Agenda 2030, además del Acuerdo de Ciudad de la Estrategia de Alimentación 2030. Son quienes deciden e invierten, y su interés es priorizar con datos. También incluimos al profesor como sponsor académico.

Abajo a la derecha, con mucho interés pero poco poder, están los vecinos de los barrios prioritarios, las asociaciones vecinales, los huertos comunitarios y los comerciantes de los mercados. Son los beneficiarios y quienes ejecutarían los pilotos, así que hay que mantenerlos informados.

Arriba a la izquierda, los distritos y Open Data BCN, de quien dependen todos nuestros datos: hay que mantenerlos satisfechos. Y abajo a la izquierda, la ciudadanía en general y los medios, que monitorizamos.

### Diapositiva 12 · Gobernanza y comunicación — Pol (1:15)

En cuanto a la gobernanza, tenemos tres niveles. La dirección, con la coordinación de Oriol y el profesor como sponsor, aprueba el alcance y los cambios. El equipo de proyecto trabaja según la RACI, se reúne cada semana y deja las decisiones registradas en las issues del repositorio, lo que hace el proceso transparente. Y a largo plazo proponemos una mesa de seguimiento con el Ajuntament y las entidades, con datos y código abiertos bajo licencia CC BY.

La estrategia de comunicación adapta el mensaje a cada público. Al Ajuntament le decimos dónde priorizar la inversión, mediante un informe breve y una reunión técnica. A las entidades les damos visibilidad y argumentos. A los vecinos, qué tienen cerca y qué les falta, a través del dashboard, las asociaciones vecinales y las redes sociales. Y a vosotros, la coherencia de toda la propuesta. Hèctor os enseña ahora el prototipo.

## 5. Prototipo, implementación y cierre

### Diapositiva 13 · Prototipo (demo) — Hèctor (2:10)

Este es el demostrador, ya publicado en GitHub Pages con datos reales de Open Data BCN. [Abrir la web.]

Hemos localizado 60 puntos de alimentación de proximidad: 39 mercados municipales, 15 huertos urbanos y 6 ferias alimentarias. Y el resultado más importante: 27 de los 73 barrios no tienen ninguno dentro de sus límites, y en ellos vive el 27 % de la población, más de 460.000 personas.

[Cambiar el indicador del mapa.] El mapa se puede ver por puntos por cada 10.000 habitantes, por distancia al mercado más cercano, por renta o por nuestro índice de prioridad, que combina los tres. [Pulsar Baró de Viver.] El barrio más prioritario es Baró de Viver: no tiene ningún punto, su mercado más cercano está a 1,25 km y su renta está por debajo de la mediana. Le siguen la Marina del Prat Vermell, Torre Baró, Vallbona y Montbau.

Para cada barrio el dashboard propone una intervención: mercado itinerante si el mercado queda a un kilómetro o más, huerto comunitario con compostaje si es un barrio grande sin huerto, o un punto de venta de circuito corto. Y la página «Sobre» explica fuentes, método y limitaciones; por ejemplo, que no contamos supermercados.

[Si la demo falla, enseñar la captura de la diapositiva.]

### Diapositiva 14 · Implementación y visión de futuro — Oriol (0:40)

¿Y después de la asignatura? Proponemos implementarlo en cuatro fases. En enero entregamos la propuesta y dejamos el dashboard abierto. Entre febrero y abril lo validaríamos con el Ajuntament, el Institut Municipal de Mercats y las entidades del Acuerdo de Ciudad de la Estrategia de Alimentación 2030, y con los vecinos de los barrios prioritarios. De mayo a diciembre de 2027 haríamos tres pilotos: un mercado itinerante en Baró de Viver y otro en la Marina del Prat Vermell, y un huerto comunitario con compostaje en Porta. En 2028 evaluaríamos los pilotos con los mismos indicadores y escalaríamos a los diez barrios prioritarios.

Nuestra visión para 2030: que ningún barrio de Barcelona quede a más de un kilómetro de un punto de alimentación fresca y de proximidad.

### Diapositiva 15 · Cierre — Oriol (0:30)

Para cerrar: hemos partido de un reto concreto, el acceso desigual a la alimentación de proximidad; lo hemos planificado con WBS, PERT y RACI; hemos estimado costes, riesgos e impacto; hemos identificado a los actores clave; y lo hemos materializado en un dashboard con datos abiertos. Hemos usado IA como apoyo, pero el análisis y las decisiones son nuestros. Muchas gracias. ¿Alguna pregunta?
