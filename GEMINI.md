# Contexto y Arquitectura del Proyecto — ConscientiamStudios 3D Web

Este archivo define la arquitectura oficial Frontend y las convenciones técnicas de **ConscientiamStudios 3D Web** (Vite + TypeScript + Three.js + SCSS + Bootstrap 5, preparado para backend Laravel).

## 1. Arquitectura Frontend en Capas (`src/`)

Todo nuevo desarrollo debe respetar estrictamente la separación entre **Modelos**, **Componentes**, **UI (Vistas)**, **Escena 3D** y **Servicios/Contexto**:

```text
src/
├── main.ts                  # Punto de entrada: inicializa Scene3DManager, UIManager y AppContext
├── models/                  # CAPA DE MODELOS (Interfaces TypeScript y catálogos de datos puros)
│   ├── Member.model.ts      # Integrantes del estudio (Member, STUDIO_MEMBERS)
│   ├── SocialLink.model.ts  # Redes sociales HUD (SocialLink, STUDIO_SOCIAL_LINKS — incluye Twitch)
│   ├── Project3D.model.ts   # Configuración de modelos 3D, juegos, herramientas y galería
│   ├── Visitor.model.ts     # Información de visitante / idioma
│   └── index.ts
├── components/              # CAPA DE COMPONENTES (Piezas reutilizables, atómicas y sin estado global)
│   ├── BaseComponent.ts     # Clase base abstracta tipada (render, mount, afterMount, destroy)
│   ├── HudFrameButton/      # Botón sci-fi con marco `/resources/imgs/components/button_img_marco.png`
│   ├── HudInfoCard/         # Tarjeta HUD informativa (`/resources/imgs/components/gui_consc_cuadro-04.png`)
│   ├── SocialHudBar/        # Barra de iconos sociales estilo HUD
│   ├── MemberCard/          # Tarjeta de integrante con acordeón Bootstrap 5
│   ├── Navbar/              # Barra de navegación superior de secciones
│   └── index.ts
├── ui/                      # CAPA DE UI / VISTAS (Orquestación de pantallas, layouts y navegación)
│   ├── UIManager.ts         # Coordinador de vistas y scroll hacia secciones (#membersid, #homeid, etc.)
│   ├── views/
│   │   ├── HeroOverlayView.ts     # HUD inicial sobre el canvas 3D (#scene-main)
│   │   ├── HomeContentView.ts     # Secciones principales (About, Games, Members, Gallery, Contact)
│   │   └── MembersSectionView.ts  # Renderizado de la lista de integrantes usando MemberCard
│   └── index.ts
├── three/                   # CAPA 3D (Lógica de Three.js desacoplada del DOM de negocio)
│   ├── Scene3DManager.ts    # Escena, cámara, luces, OrbitControls, FBXLoader/GLTFLoader y bucle animate
│   └── index.ts
├── app/                     # CONTEXTO Y SERVICIOS TRANSVERSALES
│   ├── AppContext.ts        # Inicialización de servicios globales
│   └── services/
│       └── visitorinfoservice.ts
└── styles/                  # ESTILOS GLOBALES SCSS Y BOOTSTRAP 5
    ├── mybootssaas.scss     # Entrada principal SCSS
    ├── guiconsc.scss
    ├── cards.scss
    └── carrusel.scss
```

## 2. Reglas por Capa

1. **`src/models/`**:
   - Solo contiene tipos, interfaces y constantes de datos tipadas (listas para ser reemplazadas o hidratadas por endpoints REST de Laravel).
   - Prohibido manipular el DOM o importar `three` o `bootstrap` aquí.

2. **`src/components/`**:
   - Todos los componentes heredan de `BaseComponent<TProps>`.
   - Deben recibir sus datos y callbacks por `props` (nunca consultar variables globales ni acoplarse a IDs externos de la página).
   - Usar HTML semántico y accesible (`<button type="button">` para acciones, `aria-label` en enlaces de solo icono, `alt=""` + `aria-hidden="true"` en marcos decorativos como `button_img_marco.png`, e indicadores `:focus-visible`).

3. **`src/ui/`**:
   - Compone múltiples componentes de `src/components/` alimentándolos con datos de `src/models/`.
   - Gestiona el flujo de navegación entre el Hero HUD (`#scene-main`) y las secciones desplegables (`#seccionmain`).
   - El contenedor `#vizual` mantiene `pointer-events: none` en zonas vacías para permitir rotar/hacer zoom en `OrbitControls` sobre `#back3d`, habilitando `pointer-events: auto` únicamente en paneles interactivos (`.hero-hud-panel`, `.social-footer-nav`, `#seccionmain`).

4. **`src/three/`**:
   - Encapsula toda instancia de `THREE.*` en TypeScript estricto usando el paquete npm `three` (no usar las copias legadas en `src/js/three.js` ni `src/js/three/`).
   - Los modelos y texturas estáticas se sirven desde `public/models3d/` referenciados con rutas absolutas desde raíz (`/models3d/...`) y recursos gráficos desde `/resources/...` (nunca usar `../../../public/...`).

5. **Compatibilidad Bootstrap 5**:
   - Utilizar siempre atributos `data-bs-*` (`data-bs-toggle="collapse"`, `data-bs-target`, `data-bs-ride`, `data-bs-slide`), nunca los antiguos `data-toggle` de Bootstrap 4.
