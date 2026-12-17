# Riferimento impostazioni

Riferimento dell’interfaccia della **versione di prova 1.14.0**.

## Controllo principale

<div class="ol-doc-pair" markdown="1">

<div class="ol-doc-pair__copy" markdown="1">

| Voce | Funzione |
|---|---|
| **Orbit Light ON/OFF** | Decide se Orbit Light intercetta Shift + trascinamento destro e applica i controlli interattivi. |
| **Versione** | Mostra la versione installata in alto a destra. |

</div>

<div class="ol-doc-pair__figures" markdown="1">

[![Pannello principale con Orbit Light ON, modalità di luce, rotazione HDRI, confronto A/B e Quick Output](img/orbit-light-pannello-dettaglio.webp?v=2)](img/orbit-light-pannello-dettaglio.webp?v=2)

</div>

</div>

## HDRI Settings

<div class="ol-doc-pair" markdown="1">

<div class="ol-doc-pair__copy" markdown="1">

**HDRI Rotation** resta sempre in alto; gli altri controlli HDRI sono nella sezione richiudibile.

| Voce | Valori / funzione |
|---|---|
| **HDRI picker** | Apre la libreria Studio Light di Blender e aggiorna la scena alla selezione. |
| **HDRI** | Percorso del file environment. |
| **Import HDRI Folder** | Importa un'intera cartella nella libreria persistente. |
| **Environment Opacity** | 0-100%; controlla solo la visibilità dello sfondo. Default 100%. |
| **Environment Intensity** | 0-10; controlla la forza luminosa. Default 1.0. |
| **Environment Blur** | 0-100%; blur nativo Material Preview. Default 100%. |
| **Environment Rotation** | Da 0° a 360°; rotazione orizzontale dell'HDRI. Lo zero si trova all'inizio dello slider. |
| **Sensitivity** | Da 0,05 a 2 gradi per pixel di drag. Default 0,35. |
| **Drag Target** | HDRI, Light oppure All Lights. |
| **Shadows** | Sincronizza le ombre di scena/viewport senza spegnere le luci. Default attivo. |

</div>

<div class="ol-doc-pair__figures" markdown="1">

[![Sezione HDRI Settings con selezione HDRI e controlli di intensità, rotazione e ombre](img/orbit-light-hdri.webp)](img/orbit-light-hdri.webp)

</div>

</div>

## Viewport Display

<div class="ol-doc-pair" markdown="1">

<div class="ol-doc-pair__copy" markdown="1">

| Voce | Funzione |
|---|---|
| **Wireframe Overlay** | Mostra la topologia degli oggetti. |
| **Wireframe Opacity** | Regola l'opacità del wireframe; default 45%. |
| **UV Checker** | Inserisce e rimuove nodi checker temporanei. Se la mesh non ha materiali, ne assegna automaticamente uno dedicato. |

</div>

<div class="ol-doc-pair__figures" markdown="1">

[![Sezione Viewport Display con Wireframe Overlay e UV Checker](img/orbit-light-viewport.webp)](img/orbit-light-viewport.webp)

</div>

</div>

## Advanced

<div class="ol-doc-pair" markdown="1">

<div class="ol-doc-pair__copy" markdown="1">

| Voce | Funzione |
|---|---|
| **Show HUD** | Mostra la guida Shift + RMB e il valore della rotazione in basso a sinistra. Default attivo. |
| **Ray Tracing** | Passa a EEVEE Rendered e attiva Screen Trace con Ambient Occlusion. Disattivandolo ritorna a Material Preview. Default disattivo. |

</div>

<div class="ol-doc-pair__figures" markdown="1">

[![Pannello Advanced: Show HUD e Ray Tracing](img/orbit-light-advanced.webp)](img/orbit-light-advanced.webp)

</div>

</div>

## Studio Setup

<div class="ol-doc-pair" markdown="1">

<div class="ol-doc-pair__copy" markdown="1">

| Voce | Funzione |
|---|---|
| **Light Rig Preset** | Custom più 14 preset fotografici e stilizzati. |
| **Key / Fill / Rim Intensity** | Intensità relativa scalata alle dimensioni del modello. |
| **Key / Fill / Rim Color** | Colore delle tre luci. |
| **Reset to Preset** | Ripristina il preset da cui deriva il rig Custom. |
| **View Lights** | Mostra luci e guide nel viewport; default disattivo. |
| **Studio Backdrop** | Abilita il fondale generato. |
| **Backdrop Shape** | Cyclorama o 360 Dome. |
| **Backdrop** | Sceglie uno dei 12 materiali/colore di fondale. |
| **Backdrop Size** | Scala complessiva del fondale, da 0,5 a 3. |
| **Keep Camera Inside** | Nel Dome limita la camera all'interno della parete. |
| **Backdrop Curve Width** | Ampiezza del raccordo curvo. |
| **Backdrop Curve Sections** | Segmenti della curva, da 2 a 64. |
| **Auto Camera** | Crea una camera frontale inquadrata sul modello. |
| **Keep Camera Aimed at Center** | Mantiene la camera puntata verso un target centrale nascosto. |
| **Camera to View** | Permette di regolare l’inquadratura navigando nella vista camera. |
| **Depth of Field** | Attiva la profondità di campo; scegli l’apertura con **F-Stop** e la messa a fuoco tramite oggetto o distanza. |
| **Create Studio Setup** | Crea o aggiorna rig, fondale e camera. |

</div>

<div class="ol-doc-pair__figures" markdown="1">

[![Studio Setup: preset e luci Key, Fill e Rim, fondale e camera](img/orbit-light-studio.webp)](img/orbit-light-studio.webp)

</div>

</div>

## Light Compare A/B e Quick Output

<div class="ol-doc-pair" markdown="1">

<div class="ol-doc-pair__copy" markdown="1">

| Controllo | Funzione |
| --- | --- |
| **Save A / Save B** | Salva il setup di luce nello slot della scena. |
| **View A / View B** | Richiama il setup senza cambiare camera o materiali. |
| **Titles & Output** | Titoli facoltativi e cartella della tavola PNG. |
| **Export A/B Comparison** | Con camera attiva, salva i due PNG e la tavola. |
| **Capture & Render Settings** | Cartella, formato e risoluzione dello still, trasparenza e qualità di rendering. |
| **Bake Settings** | Cartella, risoluzione e margine delle texture calibrate. |
| **Review & Bake Textures** | Mostra il riepilogo e segnala eventuali blocchi prima di generare i PNG. |

</div>

<div class="ol-doc-pair__figures" markdown="1">

[![Save, View ed Export A/B, con i titoli personalizzati](img/orbit-light-titoli-ab.webp?v=2)](img/orbit-light-titoli-ab.webp?v=2)

</div>

</div>

## Anteprima e cattura

<div class="ol-doc-pair" markdown="1">

<div class="ol-doc-pair__copy" markdown="1">

| Voce | Valori / funzione |
|---|---|
| **Turntable Speed** | 6-360 gradi al secondo; default 36. |
| **Start/Stop Preview** | Avvia o ferma la rotazione interattiva e poi ripristina l'orientamento. |
| **Output Folder** | Cartella condivisa da screenshot, confronto A/B e turntable; default `//orbit_light_captures`. |
| **Screenshot Preset** | 2K, 4K, 1080p oppure UHD. |
| **Screenshot Format** | Square oppure 16:9. |
| **Transparent PNG** | Salva in RGBA ed esclude il fondale generato. |
| **Capture View** | Usa la camera attiva quando presente, altrimenti il viewport. |
| **Render Mode** | Eevee oppure Cycles. Con Cycles puoi regolare campioni, denoise, GPU e soglia del campionamento adattivo. |

</div>

<div class="ol-doc-pair__figures" markdown="1">

[![Capture & Render Settings con formato, risoluzione e trasparenza](img/orbit-light-cattura.webp)](img/orbit-light-cattura.webp)

[![Capture & Render Settings con i parametri Cycles](img/orbit-light-cycles.webp)](img/orbit-light-cycles.webp)

</div>

</div>

## Turntable: MP4 e GIF

<div class="ol-doc-pair" markdown="1">

<div class="ol-doc-pair__copy" markdown="1">

| Voce | Valori / funzione |
|---|---|
| **Output Format** | MP4 H.264 oppure GIF in loop. |
| **Video Preset** | Preview 512, 1080p, 2K, 4K. |
| **GIF Resolution** | 512, 768 o 1024 px. |
| **Video Format** | Square oppure 16:9; aggiorna camera e output. |
| **Render Quality** | Fast 16 sample, Balanced 32 sample, High 64 sample Eevee. |
| **Video Duration** | 1-60 secondi per un giro di 360°. |
| **Video FPS** | Valore libero da 1 a 120; preset 24, 30, 60 o Custom. Default 30. |
| **GIF FPS** | 5-24; default 12. |
| **GIF Colors** | 32, 64, 128 o 256. Il formato GIF non può superare 256 colori per fotogramma. |
| **GIF Palette** | Shared (Fast) oppure Per Frame (Best). |
| **GIF Total Frames** | Con un valore maggiore di zero imposti il numero di fotogrammi invece degli FPS. |
| **Create Turntable MP4/GIF** | Avvia rendering JPEG con Eevee e successiva codifica. |
| **Step Progress** | Mostra percentuale, fase, dettagli e tempo. |

</div>

<div class="ol-doc-pair__figures" markdown="1">

[![Turntable Settings con opzioni MP4](img/orbit-light-mp4.webp)](img/orbit-light-mp4.webp)

[![Turntable Settings con opzioni GIF](img/orbit-light-gif.webp)](img/orbit-light-gif.webp)

</div>

</div>

## Calibration

<div class="ol-doc-pair" markdown="1">

<div class="ol-doc-pair__copy" markdown="1">

| Voce | Valori / funzione |
|---|---|
| **Normal Format** | OpenGL o DirectX per Substance Painter Match. |
| **Display Transform** | PBR Neutral, ACES 2.0 o Standard sRGB. |
| **Diffuse Saturation** | 0-200%; default 100%. |
| **Diffuse Brightness** | Da -100% a 100%; default 0%. |
| **Diffuse Contrast** | Da -100% a 100%; default 0%. |
| **Diffuse Sharpness** | 0-200%; default 0%. Richiede Base Color basato su immagine. |
| **Invert Roughness** | Converte glossiness/smoothness in roughness. |
| **Roughness Brightness/Contrast** | Da -100% a 100%; default 0%. |
| **Metallic Strength** | 0-200%; default 100%. |
| **Metallic Contrast** | Da -100% a 100%; default 0%. |
| **Invert Metallic** | Inverte il canale prima di strength e contrast. |
| **Occlusion Strength** | 0-200%; default 100%. |
| **AO Bake** | 512 px, 1K, 2K o 4K; default 2K. |
| **Bake Folder** | Default `//orbit_light_bakes`. |
| **Normal Strength** | 0-200%; default 100%. |
| **Emission Strength** | 0-500%; default 100%. |
| **Reset Material Calibration** | Ripristina i valori e aggiorna i materiali Working. |

</div>

<div class="ol-doc-pair__figures" markdown="1">

[![Calibration: Substance Painter Match, canali dei materiali e Bake Missing AO](img/orbit-light-calibration.webp)](img/orbit-light-calibration.webp)

</div>

</div>

## Bake Settings e verifica del bake

<div class="ol-doc-pair" markdown="1">

<div class="ol-doc-pair__copy" markdown="1">

In **Quick Output → Bake Settings** scegli la cartella, la risoluzione (512 px, 1K, 2K o 4K) e il margine fra le isole UV. Premi **Review & Bake Textures** per controllare oggetti Working, materiali, UV e destinazione. L’esempio mostra un materiale e quindi **2 PNG**: Base Color e Roughness. Conferma con **Bake PNGs**.

</div>

<div class="ol-doc-pair__figures" markdown="1">

[![Bake Settings: cartella, risoluzione e margine](img/orbit-light-bake-settings.webp)](img/orbit-light-bake-settings.webp)

[![Riepilogo reale del bake a 512 con due PNG, materiale e UV](img/orbit-light-verifica-bake.webp)](img/orbit-light-verifica-bake.webp)

</div>

</div>

## Funzioni in sviluppo

<div class="ol-doc-pair" markdown="1">

<div class="ol-doc-pair__copy" markdown="1">

Il bake di **Base Color + Roughness** e **Bake Missing AO** sono operativi. Il bake degli altri canali e l’export automatico **FBX / OBJ / GLB** non sono inclusi nella versione di prova.

</div>

<div class="ol-doc-pair__figures" markdown="1">

[![Export e controlli avanzati](img/orbit-light-advanced.webp)](img/orbit-light-advanced.webp)

</div>

</div>

## Reset Default

Ripristina Studio Softbox, White Studio, Cyclorama, Auto Camera, Keep Camera Aimed at Center, Shadows attive e gli altri valori iniziali dello studio.
