# ⚡ Neon Swarm

Juego de supervivencia tipo *roguelite* con vista cenital, hecho con **HTML, CSS y JavaScript puro** (sin librerías ni dependencias). Sobrevive a un enjambre de enemigos, recoge cristales, sube de nivel y construye tu propia combinación de mejoras.

## 🚀 Cómo ejecutarlo

1. Descomprime `neon-swarm.zip`.
2. Abre `index.html` en tu navegador (doble clic).

No necesita servidor, instalación ni conexión a internet.

## 🎮 Cómo se juega

- La nave **dispara automáticamente** al enemigo más cercano.
- Tú solo controlas el movimiento: esquiva y mantén la distancia.
- Los enemigos sueltan **cristales**; al recogerlos ganas experiencia.
- Al subir de nivel el juego se pausa y eliges **1 de 3 mejoras** al azar.
- Cuanto más sobrevives, más grande y fuerte se vuelve el enjambre.
- Al morir se muestra tu tiempo, bajas y nivel, y se guarda tu **mejor tiempo**.

## 🕹️ Controles

| Acción | Teclado | Móvil / táctil |
|---|---|---|
| Mover | `W A S D` o flechas | Arrastrar el dedo (joystick flotante) |
| Elegir mejora | `1`, `2`, `3` | Tocar la carta |
| Empezar / reintentar | `Enter` o `Espacio` | Botón en pantalla |
| Silenciar sonido | `M` | — |

## 👾 Enemigos

| Enemigo | Aparece | Característica |
|---|---|---|
| Normal (rosa) | Desde el inicio | Equilibrado |
| Rápido (naranja) | ~20 s | Poca vida, mucha velocidad |
| Tanque (violeta) | ~60 s | Mucha vida y daño, lento, suelta más experiencia |

## 🧩 Mejoras

Más daño · Cadencia · Disparo múltiple · Perforación · Turbo · Imán · Cuchillas orbitales · Reparación · Regeneración

## 📁 Estructura del proyecto

```
neon-swarm/
├── index.html          Estructura de la página y menús
├── css/
│   └── style.css       Estilos: HUD, menús, tarjetas, viñeta
├── js/
│   ├── config.js       Datos de enemigos y lista de mejoras
│   ├── assets.js       Carga de imágenes (sprites)
│   ├── audio.js        Efectos de sonido con WebAudio
│   ├── input.js        Teclado y joystick táctil
│   └── game.js         Lógica, bucle principal y dibujo
└── assets/
    ├── ship.svg        Nave del jugador
    ├── normal.svg      Enemigo normal
    ├── fast.svg        Enemigo rápido
    ├── tank.svg        Enemigo tanque
    ├── gem.svg         Cristal de experiencia
    └── bg.svg          Fondo espacial (mosaico 512×512)
```

Los scripts se cargan en este orden desde `index.html`: `config → assets → audio → input → game`. Respétalo si añades archivos nuevos.

## 🛠️ Personalizar

- **Equilibrar la dificultad:** edita `ENEMY` en `js/config.js` (vida, velocidad, daño, tamaño).
- **Añadir una mejora:** agrega un objeto a la lista `UP` en `js/config.js`. Recibe `(P, S)`: `P` es el jugador y `S` sus estadísticas.
- **Cambiar los gráficos:** reemplaza los archivos de `assets/` manteniendo los mismos nombres. La nave y los enemigos deben mirar hacia la **derecha**, porque el juego los rota desde esa orientación.
- **Cambiar los sonidos:** ajusta los tonos en `js/audio.js`.
- **Cambiar colores:** modifica las variables CSS al inicio de `css/style.css`.

## 🗺️ Ideas para ampliarlo

- Jefes cada pocos minutos
- Dash con la barra espaciadora
- Música de fondo
- Nuevas armas y personajes con habilidades distintas
- Tabla de récords y logros

## 📄 Licencia

Proyecto libre para uso personal y educativo. Los sprites son SVG originales creados para este juego.