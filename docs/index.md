# Orbit Light

**Orbit Light** è un toolkit di lookdev, controllo materiali e presentazione per Blender, creato da **Mario Schiano**. La versione documentata è la **1.13.94** e richiede Blender **4.0 o successivo**.

<p align="center">
  <img src="img/placeholder-image.svg" alt="Panoramica di Orbit Light in Blender" style="max-width:900px;width:100%;">
</p>

Orbit Light riunisce in un solo pannello il controllo dell'HDRI, un set fotografico con luci e fondale, screenshot, turntable MP4/GIF e una calibrazione PBR non distruttiva.

## Funzioni principali

- **HDRI Environment**: scegli o importa HDRI, quindi regola in tempo reale opacità dello sfondo, intensità, blur e rotazione.
- **Drag interattivo e HUD**: con **Shift + trascinamento destro** controlli HDRI, una Orbit Light oppure tutte le luci dello studio, con indicazione della rotazione nel viewport.
- **Ray Tracing opzionale**: da Advanced attiva EEVEE Rendered, Screen Trace e Ambient Occlusion per una preview di qualità superiore.
- **Viewport Display**: Wireframe Overlay e UV Checker temporaneo, con assegnazione automatica se la mesh non ha materiali.
- **Studio Setup**: 14 preset luce più Custom, controlli Key/Fill/Rim, cyclorama o Dome 360, fondali, camera automatica e target centrale.
- **Turntable**: anteprima 360, screenshot, video MP4 H.264 e GIF con avanzamento in due fasi.
- **Calibration**: correzioni per diffuse, roughness, metallic, AO, normal ed emission su una copia di lavoro automatica.
- **Substance Painter Match**: normal OpenGL/DirectX e trasformazioni colore PBR Neutral, ACES 2.0 o Standard sRGB.
- **Bake Missing AO**: genera una mappa di occlusione dal modello corrente, senza richiedere un high poly.

!!! info "Sviluppo in corso"
    Il bake completo delle texture calibrate e l'export diretto FBX/OBJ/GLB sono visibili nel pannello ma non sono ancora operativi nella versione 1.13.94.

## Inizia qui

1. [Installa Orbit Light](installation.md).
2. Segui la [Guida rapida](quick-start.md).
3. Consulta il [Workflow operativo](workflow.md) e il [Riferimento impostazioni](settings-reference.md).
