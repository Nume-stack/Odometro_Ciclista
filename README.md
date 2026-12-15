# Odómetro Ciclista
## Descripción del reto

Desarrollar un programa en JavaScript utilizando Node.js que permita calcular información básica de un recorrido en bicicleta a partir de la distancia recorrida en kilómetros y el tiempo empleado en minutos.

El programa calcula la distancia equivalente en millas, la duración del recorrido en horas y minutos, y la velocidad promedio en kilómetros por hora.

## Entradas, salidas y restricciones
Entradas

El programa solicita dos valores al usuario:

|Variable|	Descripción	|Tipo de dato|
|:--------|:-------------|:-------------|
|km	|Distancia recorrida en kilómetros|	Number|
|minutos|	Tiempo empleado en el recorrido, expresado en minutos|	Number|

### Salidas

El programa muestra los siguientes resultados:

Recorrido: distancia en kilómetros y su equivalente en millas.
Duración: tiempo transcurrido expresado en horas y minutos.
Velocidad: velocidad promedio en kilómetros por hora (km/h).
Restricciones y consideraciones
La distancia recorrida debe ser un número mayor o igual a cero.
El tiempo empleado debe ser un número mayor que cero para calcular la velocidad.
La conversión de kilómetros a millas utiliza el factor 0.621371.
La distancia en millas se redondea a dos decimales.
La duración se expresa mediante horas completas y minutos restantes.
La velocidad promedio se calcula dividiendo la distancia entre el tiempo expresado en horas.

## Solución propuesta

La solución se implementa utilizando JavaScript y el entorno de ejecución Node.js.

Se utiliza el módulo readline/promises para recibir los datos ingresados por el usuario desde la terminal mediante preguntas asíncronas.


## Explicación paso a paso

### Paso 1. Importación del módulo readline

Se importa node:readline/promises, que permite interactuar con el usuario desde la terminal utilizando promesas y async/await.

### Paso 2. Creación de la interfaz

Se crea la interfaz rl mediante readline.createInterface(), configurando la entrada estándar (process.stdin) y la salida estándar (process.stdout).

### Paso 3. Captura de datos

Se solicitan dos valores al usuario:

Kilómetros recorridos.
Minutos empleados en completar el recorrido.

Se utiliza await para esperar la respuesta del usuario antes de continuar.

### Paso 4. Conversión de kilómetros a millas

Se establece el factor de conversión:

km_a_m = 0.621371

Se multiplica la distancia recorrida en kilómetros por este factor y se redondea el resultado a dos decimales mediante Math.round().

### Paso 5. Cálculo de la velocidad promedio

Se calcula la velocidad promedio convirtiendo primero los minutos a horas y dividiendo la distancia entre el tiempo:

km_h = km / (minutos / 60)

### Paso 6. Conversión de minutos a horas y minutos

Se utilizan dos operaciones:

Math.floor(minutos / 60): obtiene las horas completas.
minutos % 60: obtiene los minutos restantes.

### Paso 7. Presentación de resultados

Se utiliza console.log() con una plantilla de texto (template literal) para mostrar toda la información del recorrido en una sola línea.

Finalmente, se ejecuta rl.close() para cerrar la interfaz de lectura.

## Traza de ejecución

Se toma como referencia el siguiente ejemplo:

Entrada:

text
Kilómetros recorridos: 42.5
Minutos empleados: 125


Desarrollo de los cálculos:

Operación	Cálculo	Resultado
Conversión a millas	42.5 × 0.621371	26.41 mi
Horas completas	Math.floor(125 / 60)	2 h
Minutos restantes	125 % 60	5 min
Conversión a horas	125 / 60	2.0833 h
Velocidad promedio	42.5 / 2.0833	20.4 km/h

Salida esperada:

text
Recorrido: 42.5 km (26.41 mi) | Duración: 2 h 5 min | Velocidad: 20.4 km/h.

## Tabla de pruebas

Se presentan los tres ejemplos proporcionados en el enunciado y dos casos adicionales para verificar el comportamiento del programa.

Caso	Entrada (km, minutos)	Resultado esperado	Resultado obtenido
1. Ejemplo 1	42.5, 125	42.5 km (26.41 mi) | 2 h 5 min | 20.4 km/h	Coincide
2. Ejemplo 2	10, 60	10 km (6.21 mi) | 1 h 0 min | 10 km/h	Coincide
3. Caso borde	0, 45	0 km (0 mi) | 0 h 45 min | 0 km/h	Coincide
4. Caso propio	15, 90	15 km (9.32 mi) | 1 h 30 min | 10 km/h	Coincide
5. Caso propio	100, 240	100 km (62.14 mi) | 4 h 0 min | 25 km/h	Coincide

Observación: Los resultados obtenidos corresponden a los cálculos realizados con las operaciones implementadas en el código fuente.

## Análisis de complejidad

Para analizar la complejidad se considera que el programa recibe una cantidad fija de datos y realiza un número constante de operaciones aritméticas.

Complejidad temporal: O(1)

La complejidad temporal es constante porque el programa ejecuta una cantidad fija de operaciones:

Dos solicitudes de entrada.
Una conversión de kilómetros a millas.
Un cálculo de velocidad promedio.
Dos operaciones para determinar horas y minutos.
Una impresión de resultados.

No existen ciclos ni estructuras repetitivas que dependan del tamaño de los datos de entrada.

Por lo tanto, el tiempo de ejecución computacional no aumenta en función de la magnitud de los valores ingresados.

Complejidad espacial: O(1)

La complejidad espacial también es constante porque el programa utiliza una cantidad fija