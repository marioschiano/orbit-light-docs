# Changelog

## 1.14.5 (versione di prova)

- **MP4 Quality** separa la compressione H.264 dai campioni di render. Default per i nuovi progetti: Standard, Full HD 16:9, 24 fps.
- I fotogrammi intermedi del turntable sono JPEG a qualità 100. Passare da Standard a High può riutilizzare i fotogrammi compatibili già generati.
- La codifica GIF mantiene i toni del render senza schiarire le ombre e rispetta la durata impostata.
- **Switch to HDRI** nasconde luci e fondale dello studio senza cancellarli.

## 1.13.94

### HDRI e viewport

- Gli slider Environment Opacity, Intensity, Blur e Rotation aggiornano direttamente la viewport per una risposta più fluida.
- Environment Rotation usa ora l'intervallo 0-360°, con lo zero all'inizio dello slider.
- Il drag HDRI con Shift + tasto destro è stato velocizzato.
- Aggiunto un HUD persistente in basso a sinistra con guida allo shortcut e valore della rotazione durante il trascinamento.
- Posizione, mirino e testo dell'HUD si adattano alle dimensioni della viewport e alla scala UI di Blender.
- Aggiunta in Advanced la spunta **Show HUD**.

### Ray Tracing

- Aggiunta in Advanced la spunta **Ray Tracing**, disattivata per impostazione predefinita.
- Quando attiva, Orbit Light usa EEVEE Rendered, Screen Trace e Ambient Occlusion.
- Disattivando Ray Tracing, la viewport ritorna a Material Preview.
- HDRI, opacity, intensity, blur e rotation restano operativi anche nella modalità di qualità superiore.
- Spegnendo Orbit Light vengono ripristinate le impostazioni EEVEE e viewport precedenti.

### HDRI e Studio Setup

- Creando uno Studio Setup vengono nascosti HDRI e HUD e diventano attive le luci Key, Fill e Rim.
- Tornando a Orbit Light HDRI, il set generato viene rimosso e HDRI e HUD vengono ripristinati.
- La sezione **Advanced** è stata spostata in fondo al pannello.

### Viewport e materiali

- UV Checker assegna automaticamente un materiale quando la mesh selezionata non ne possiede uno.
- Il controllo di inversione usa il pulsante standard di Blender.
- Allineamento corretto per Emission Strength e Normal Strength.

### Aggiornamenti

- Aggiunto il controllo aggiornamenti nelle preferenze dell'add-on.
- Aggiunti collegamenti diretti a documentazione inglese, note di rilascio e video tutorial.
- Aggiunto l'avviso nel pannello quando il manifest segnala una versione più recente.

## 1.13.63

### HDRI e interazione

- HDRI picker nativo, importazione cartelle persistenti e aggiornamento immediato.
- Controlli separati per opacity, intensity, blur e rotation.
- Drag Target per HDRI, singola Light e All Lights.
- Orbit center protetto e shortcut attivo soltanto con Orbit Light ON.

### Studio Setup

- 14 preset luce più Custom, con controlli modificabili per Key, Fill e Rim.
- Reset to Preset e View Lights.
- Cyclorama ampliato e nuovo 360 Dome con Keep Camera Inside.
- 12 preset backdrop.
- Camera automatica, target centrale nascosto e Camera to View.

### Turntable e Capture

- Screenshot Square/16:9 dalla camera o dal viewport.
- Turntable Eevee GPU in MP4 H.264 o GIF.
- Sequenza JPEG qualità 92 per velocizzare il rendering.
- Qualità Fast, Balanced e High; FPS video libero con preset 24/30/60.
- GIF 512/768/1024, 5-24 FPS, 32-256 colori e palette Shared/Per Frame.
- Workflow Status separato per rendering fotogrammi e codifica finale.
- Rendering senza finestra Render Result a tutto schermo e comando Cancel.

### Calibration

- Copia Working automatica e non distruttiva alla prima modifica.
- Substance Painter Match con normal OpenGL/DirectX e display PBR Neutral, ACES 2.0 o Standard sRGB.
- Diffuse Saturation, Brightness, Contrast e Sharpness.
- Roughness e Metallic con contrasto e inversione.
- Occlusion, Normal ed Emission Strength.
- Bake Missing AO da 512 px a 4K senza high poly.

### Documentazione

- Documentazione italiana riscritta per la 1.13.63.
- Aggiunti Studio Setup, MP4/GIF, Dome 360, Calibration e troubleshooting aggiornato.
- Chiarito lo stato delle funzioni Bake Calibrated Textures ed Export ancora in sviluppo.

## 1.0.0

Prima release pubblica di Orbit Light e prima versione della documentazione.
