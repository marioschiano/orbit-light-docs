# Orbit Light

**Orbit Light** è un toolkit di lookdev, controllo materiali e presentazione per Blender, creato da **Mario Schiano**. La guida descrive l’interfaccia della **versione di prova 1.14.0**, verificata con Blender **4.3.2**. La versione precedente **1.13.94** ha un pannello diverso.

<div class="ol-doc-pair" markdown="1">

<div class="ol-doc-pair__copy" markdown="1">

Apri **N → Orbit Light**. In alto trovi la rotazione HDRI, il confronto luci **A/B** e i comandi **Quick Output**. Le impostazioni di cattura e bake si aprono quando servono.

Consulta il [riferimento illustrato delle impostazioni](settings-reference.md) per riconoscere ogni sezione. Clicca o tocca un’immagine per ingrandirla.

[Apri la schermata completa del pannello](img/orbit-light-pannello.webp?v=2).

</div>

<div class="ol-doc-pair__figures" markdown="1">

[![Pannello Orbit Light nella barra laterale di Blender, con rotazione HDRI, confronto A/B e Quick Output](img/orbit-light-pannello-dettaglio.webp?v=2)](img/orbit-light-pannello-dettaglio.webp?v=2)

</div>

</div>

Orbit Light riunisce in un solo pannello il controllo dell'HDRI, un set fotografico con luci e fondale, screenshot, turntable MP4/GIF e una calibrazione PBR non distruttiva.

## Funzioni principali

- **HDRI Settings**: scegli o importa HDRI, quindi regola in tempo reale opacità dello sfondo, intensità, blur e rotazione.
- **Drag interattivo e HUD**: con **Shift + trascinamento destro** controlli HDRI, una Orbit Light oppure tutte le luci dello studio, con indicazione della rotazione nel viewport.
- **Ray Tracing opzionale**: da Advanced attiva EEVEE Rendered, Screen Trace e Ambient Occlusion per una preview di qualità superiore.
- **Viewport Display**: Wireframe Overlay e UV Checker temporaneo, con assegnazione automatica se la mesh non ha materiali.
- **Studio Setup**: 14 preset luce più Custom, controlli Key/Fill/Rim, cyclorama o Dome 360, fondali, camera automatica e target centrale.
- **Turntable**: anteprima 360, screenshot, video MP4 H.264 e GIF con avanzamento in due fasi.
- **Calibration**: correzioni per diffuse, roughness, metallic, AO, normal ed emission su una copia di lavoro automatica.
- **Substance Painter Match**: normal OpenGL/DirectX e trasformazioni colore PBR Neutral, ACES 2.0 o Standard sRGB.
- **Bake Missing AO**: genera una mappa di occlusione dal modello corrente, senza richiedere un high poly.

### Novità della versione di prova

- **Quick Output** raccoglie screenshot, turntable e bake. I parametri restano nelle sezioni richiudibili.
- **Light Compare A/B** salva due setup di luce nella scena e li esporta con la stessa camera e lo stesso fotogramma. I titoli personalizzati compaiono sulla tavola PNG.
- **Review & Bake Textures** controlla oggetti, materiali e UV prima di esportare **Base Color** e **Roughness** in PNG. **Bake Missing AO** resta separato.

L’esportazione diretta FBX/OBJ/GLB e il bake degli altri canali non fanno parte di questa versione.

## Inizia qui

1. [Installa Orbit Light](installation.md).
2. Segui la [Guida rapida](quick-start.md).
3. Consulta il [Workflow operativo](workflow.md) e il [Riferimento impostazioni](settings-reference.md).
