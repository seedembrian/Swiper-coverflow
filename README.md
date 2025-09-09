# Timeline Coverflow con Swiper.js

Este proyecto implementa un timeline interactivo con efecto Coverflow utilizando Swiper.js, HTML, CSS y JavaScript.

## Características

✅ **Efecto Coverflow 3D**: Implementado con Swiper.js para crear el efecto de perspectiva 3D
✅ **Totalmente Responsivo**: Adaptado para dispositivos móviles, tablets y desktop
✅ **Navegación Múltiple**: Botones, teclado, mouse wheel y gestos táctiles
✅ **Contenido Dinámico**: Información que cambia según el slide activo
✅ **Diseño Moderno**: Gradientes, sombras y animaciones suaves
✅ **Accesibilidad**: Navegación por teclado y optimizaciones para lectores de pantalla

## Estructura de Archivos

```
Techivant-Coverflow/
├── index.html      # Estructura HTML principal
├── styles.css      # Estilos CSS y responsive design
├── script.js       # Lógica JavaScript y configuración de Swiper
└── README.md       # Este archivo
```

## Contenido Incluido

El timeline incluye información sobre diferentes artistas residentes:

1. **Maria Gonzalez** (1988)
2. **Carlos Rivera** (1989) 
3. **Robert Whitman** (1990) - *Slide principal destacado*
4. **Anna Thompson** (1991)
5. **David Chen** (1992)

## Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Estilos modernos con Flexbox, Grid y animaciones
- **JavaScript ES6+**: Lógica interactiva moderna
- **Swiper.js v11**: Biblioteca para el slider con efecto Coverflow

## Características Responsivas

### Desktop (1024px+)
- 3 slides visibles simultáneamente
- Efecto Coverflow completo con rotación de 50°
- Navegación completa habilitada

### Tablet (768px - 1023px)
- 2.5 slides visibles
- Efecto Coverflow moderado (40° rotación)
- Botones de navegación adaptados

### Mobile (480px - 767px)
- 1.5 slides visibles
- Efecto Coverflow suave (30° rotación)
- Navegación optimizada para táctil

### Mobile Small (<480px)
- 1 slide principal visible
- Controles minimalistas
- Texto optimizado para pantallas pequeñas

## Navegación Disponible

1. **Botones Prev/Next**: Navegación visual
2. **Teclado**:
   - ← Flecha izquierda: Slide anterior
   - → Flecha derecha: Slide siguiente
   - Espacio: Siguiente slide
3. **Mouse Wheel**: Desplazamiento con rueda del ratón
4. **Gestos Táctiles**: Swipe izquierda/derecha en móviles

## Personalización

### Cambiar Imágenes
Reemplaza las URLs de Picsum en `index.html` con tus propias imágenes:
```html
<img src="tu-imagen.jpg" alt="Descripción">
```

### Modificar Contenido
Edita los elementos `.content-item` en `index.html` para cambiar:
- Años y títulos
- Nombres de artistas
- Descripciones

### Ajustar Efecto Coverflow
En `script.js`, modifica los parámetros del `coverflowEffect`:
```javascript
coverflowEffect: {
    rotate: 50,        // Rotación en grados
    stretch: 0,        // Estiramiento
    depth: 100,        // Profundidad del efecto 3D
    modifier: 1,       // Multiplicador del efecto
    slideShadows: true // Sombras en slides
}
```

## Optimizaciones Incluidas

- **Lazy Loading**: Carga diferida de imágenes
- **Performance**: Throttling en eventos de scroll y resize
- **Accesibilidad**: ARIA labels y navegación por teclado
- **SEO**: Estructura HTML semántica

## Compatibilidad

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ iOS Safari 12+
- ✅ Android Chrome 60+

## Instalación y Uso

1. **Descarga o clona** el proyecto
2. **Abre** `index.html` en tu navegador
3. **Personaliza** el contenido según tus necesidades
4. **Despliega** en tu servidor web preferido

## CDN Utilizados

- Swiper.js CSS: `https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css`
- Swiper.js JS: `https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js`

## Licencia

Este proyecto está bajo licencia MIT. Puedes usarlo libremente para proyectos personales y comerciales.

---

**Creado con ❤️ para Techivant**
