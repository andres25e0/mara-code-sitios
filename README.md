# Sitios de ejemplo de Mara Code

Siete sitios web completos que puedes abrir, usar y desarmar. Están hechos con HTML, CSS y JavaScript, sin frameworks, y cada uno tiene su propia marca, tipografía y herramientas.

> **Las siete marcas son ficticias.** Los precios, nombres, direcciones y datos son de muestra; no representan clientes. Nada de lo que escribas se envía: las reservas y pedidos se guardan solo en tu navegador.

<p>
  <a href="sitios/pulso-gym.html"><img src="assets/images/sitios/pulso-gym.webp" width="200" alt="Portada de Pulso Gym"></a>
  <a href="sitios/cafe-aurora.html"><img src="assets/images/sitios/cafe-aurora.webp" width="200" alt="Portada de Café Aurora"></a>
  <a href="sitios/casa-navaja.html"><img src="assets/images/sitios/casa-navaja.webp" width="200" alt="Portada de Casa Navaja"></a>
  <a href="sitios/bodega-central.html"><img src="assets/images/sitios/bodega-central.webp" width="200" alt="Portada de Bodega Central"></a>
  <a href="sitios/mercado-alba.html"><img src="assets/images/sitios/mercado-alba.webp" width="200" alt="Portada de Mercado Alba"></a>
  <a href="sitios/clinica-nacar.html"><img src="assets/images/sitios/clinica-nacar.webp" width="200" alt="Portada de Clínica Nácar"></a>
  <a href="sitios/estudio-rivera/index.html"><img src="assets/images/sitios/estudio-rivera.webp" width="200" alt="Portada de Estudio Rivera"></a>
</p>

## Los sitios

### Pulso Gym · Gimnasio

- Acelerar el pulso de la portada con el mouse
- Entrenar cuatro minutos con el cronómetro de intervalos
- Armar tu semana y pasarla a tu calendario
- Inscribirte y sacar tu credencial con código QR

Código: [`sitios/pulso-gym.html`](sitios/pulso-gym.html), [`sitios/css/pulso-gym.css`](sitios/css/pulso-gym.css) y [`sitios/js/pulso-gym.js`](sitios/js/pulso-gym.js)

### Café Aurora · Cafetería

- Armar tu café y ver cómo se llena la taza
- Pedir del menú con opciones y notas
- Elegir tu mesa en el plano del local
- Calcular tu receta en casa y prepararla con el cronómetro

Código: [`sitios/cafe-aurora.html`](sitios/cafe-aurora.html), [`sitios/css/cafe-aurora.css`](sitios/css/cafe-aurora.css) y [`sitios/js/cafe-aurora.js`](sitios/js/cafe-aurora.js)

### Casa Navaja · Barbería

- Probarte un corte en el retrato dibujado
- Reservar con barbero, día y hora
- Recorrer los diez estilos de la casa
- Diseñar una tarjeta de regalo y descargarla

Código: [`sitios/casa-navaja.html`](sitios/casa-navaja.html), [`sitios/css/casa-navaja.css`](sitios/css/casa-navaja.css) y [`sitios/js/casa-navaja.js`](sitios/js/casa-navaja.js)

### Bodega Central · Distribuidora

- Rastrear un pedido sobre el mapa
- Calcular cuánto ganas por producto
- Llenar la hoja de pedido y bajarla para Excel
- Revisar la cuenta de un cliente y repetir un pedido

Código: [`sitios/bodega-central.html`](sitios/bodega-central.html), [`sitios/css/bodega-central.css`](sitios/css/bodega-central.css) y [`sitios/js/bodega-central.js`](sitios/js/bodega-central.js)

### Mercado Alba · Tienda de alimentos

- Echar a la bolsa todos los ingredientes de una receta
- Llenar una canasta a tu gusto
- Filtrar la tienda y usar el cupón ALBA10
- Planear la semana y sacar la lista del mercado

Código: [`sitios/mercado-alba.html`](sitios/mercado-alba.html), [`sitios/css/mercado-alba.css`](sitios/css/mercado-alba.css) y [`sitios/js/mercado-alba.js`](sitios/js/mercado-alba.js)

### Clínica Nácar · Clínica dental

- Tocar el diente que duele y ver qué tan pronto ir
- Comparar tu sonrisa antes y después del blanqueamiento
- Seguir la guía de urgencias si se cae un diente
- Armar un presupuesto a meses con el detalle de cada tratamiento

Código: [`sitios/clinica-nacar.html`](sitios/clinica-nacar.html), [`sitios/css/clinica-nacar.css`](sitios/css/clinica-nacar.css) y [`sitios/js/clinica-nacar.js`](sitios/js/clinica-nacar.js)

### Estudio Rivera · Despacho de arquitectura

- Abrir el plano de Casa Umbral y prender o apagar capas
- Girar el terreno en 3D con sus curvas de nivel
- Separar la casa por capas y ver el sol a cualquier hora
- Recorrerla por dentro en primera persona

Código: [`sitios/estudio-rivera/index.html`](sitios/estudio-rivera/index.html) (compilado) y [`fuente/estudio-rivera/`](fuente/estudio-rivera) (editable)

## Verlos en tu computadora

Descarga el repositorio y levanta un servidor local en la carpeta. Con Node.js:

```
npx serve .
```

O con Python:

```
python -m http.server 8000
```

Abre la dirección que te indique y elige un sitio. Seis de los siete también funcionan con doble clic en `index.html`; Estudio Rivera necesita el servidor porque carga su visor 3D por módulos.

## Cómo está organizado

```
index.html          portada con los siete sitios
sitios/             las páginas; css/, js/ e img/ de cada marca
sitios/estudio-rivera/   versión compilada
fuente/estudio-rivera/   su código editable, con instrucciones para compilar
assets/css/sitios.css    base común: ventanas, avisos, menú del teléfono
assets/js/sitios.js      utilidades comunes: calendario, descargas, revelado
assets/images, fonts     fotografías y tipografías
```

Para cambiar una marca, edita sus archivos en `sitios/`. Lo que está en `assets/` lo usan varias.

## Licencia

El código tiene licencia [MIT](LICENSE): puedes usarlo, cambiarlo y publicarlo, también con fines comerciales, si conservas el aviso de copyright. Las fotografías, tipografías y Three.js tienen sus propias licencias libres; están en [CREDITOS.md](CREDITOS.md). El nombre Mara Code no se incluye en la licencia.
