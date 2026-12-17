# Riferimento impostazioni

Riferimento del pannello **N → Orbit Light** e delle preferenze della **versione di prova 1.14.5**. Le schermate sono state catturate in Blender 4.3.2 con interfaccia inglese. Alcune immagini dei controlli invariati provengono da una build precedente. Fai clic o tocca un’immagine per ingrandirla.

## Controllo principale

<div class="ol-doc-pair" markdown="1">

<div class="ol-doc-pair__copy" markdown="1">

| Voce | Funzione |
|---|---|
| **Orbit Light ON/OFF** | Decide se Orbit Light intercetta Shift + trascinamento destro e applica i controlli interattivi. |
| **Switch to HDRI** | Appare quando Studio è attivo. Nasconde luci e fondale generati, nel viewport e nel render, senza cancellarli. Tornando a **Studio** o **HDRI + Studio** ritrovi lo stesso set. |
| **Versione** | Mostra la versione installata in alto a destra. |
| **HDRI / Studio / HDRI + Studio** | Sceglie fra la luce ambientale, le luci Key/Fill/Rim e la combinazione delle due. In modalità Studio, il cursore HDRI è disattivato. |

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
| **HDRI Rotation** | Da 0° a 360°; rotazione orizzontale dell'HDRI. Lo zero si trova all'inizio dello slider. |
| **Sensitivity** | Da 0,05 a 2 gradi per pixel di drag. Default 0,35. |
| **Drag Target** | HDRI, Light oppure All Lights. |
| **Shadows** | Sincronizza le ombre di scena/viewport senza spegnere le luci. Default attivo. |

</div>

<div class="ol-doc-pair__figures" markdown="1">

[![Sezione HDRI Settings con selezione HDRI e controlli di intensità, rotazione e ombre](img/orbit-light-hdri-full.webp)](img/orbit-light-hdri-full.webp)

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

[![Viewport Display con Wireframe Overlay attivo, Wireframe Opacity e UV Checker](img/orbit-light-viewport-open.webp)](img/orbit-light-viewport-open.webp)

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
| **Depth of Field** | Attiva la profondità di campo; scegli l’apertura con **F-Stop** e la messa a fuoco sul centro del soggetto (**Subject Center**) o a distanza impostata a mano (**Manual Distance**). |
| **Create Studio Setup** | Crea o aggiorna rig, fondale e camera. |
| **Cestino** | Rimuove lo Studio Setup generato da Orbit Light. |

</div>

<div class="ol-doc-pair__figures" markdown="1">

[![Studio Setup con luci Key, Fill e Rim, Cyclorama e messa a fuoco su oggetto](img/orbit-light-studio-cyclorama.webp)](img/orbit-light-studio-cyclorama.webp)

[![Dettaglio 360 Dome con Keep Camera Inside e Manual Distance](img/orbit-light-studio-dome.webp)](img/orbit-light-studio-dome.webp)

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
| **A Title / B Title** | Imposta le etichette dei due risultati. Vengono salvate nella scena e usate nella tavola comparativa. |
| **Export A/B Comparison** | Con entrambi gli slot salvati e una camera attiva, salva i due PNG e la tavola dalla stessa inquadratura. |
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
| **Output Folder** | Cartella condivisa da screenshot, confronto A/B e turntable; default `//orbit_light_captures`. |
| **Screenshot Preset** | 2K, 4K, 1080p oppure UHD. |
| **Screenshot Format** | Square oppure 16:9. |
| **Transparent PNG** | Salva in RGBA ed esclude il fondale generato. |
| **Capture View** | Usa la camera attiva quando presente, altrimenti il viewport. |
| **Render Mode** | **Eevee Fast**, **Cycles Quality** o **Cycles Ultra**. In Cycles puoi regolare **Cycles GPU**, **Denoise**, **Samples**, **Adaptive Sampling** e **Noise Threshold**. |
| **Cycles Advanced** | Imposta il limite totale dei rimbalzi e i limiti separati per diffuse, glossy, transmission, transparent e volume. Qui trovi anche **Light Tree**, **Reflective Caustics**, **Refractive Caustics** e **Clamp Indirect** (utile per attenuare i puntini luminosi). |

</div>

<div class="ol-doc-pair__figures" markdown="1">

[![Capture & Render Settings con formato, risoluzione e trasparenza](img/orbit-light-cattura.webp)](img/orbit-light-cattura.webp)

[![Capture & Render Settings con opzioni Cycles e Cycles Advanced aperto](img/orbit-light-cycles-advanced.webp)](img/orbit-light-cycles-advanced.webp)

</div>

</div>

## Saved Views

<div class="ol-doc-pair" markdown="1">

<div class="ol-doc-pair__copy" markdown="1">

Salva più inquadrature della stessa scena senza duplicare la camera. Serve una camera attiva.

| Voce | Funzione |
|---|---|
| **+ / −** | Salva l’inquadratura corrente o rimuove quella selezionata. |
| **Elenco** | Seleziona un’inquadratura. Fai doppio clic sul nome per rinominarla. |
| **Recall** | Richiama l’inquadratura selezionata e passa alla vista camera. |
| **Update** | Sostituisce l’inquadratura selezionata con quella corrente. |
| **Batch Render All Views** | Esporta una still per ogni inquadratura con le stesse impostazioni di cattura. Puoi interrompere la coda da **Quick Output → Stop Saved Views Capture**. |

</div>

<div class="ol-doc-pair__figures" markdown="1">

[![Saved Views con tre inquadrature, i pulsanti più e meno, Recall, Update e Batch Render All Views](img/orbit-light-saved-views.webp)](img/orbit-light-saved-views.webp)

</div>

</div>

## Turntable: MP4 e GIF

<div class="ol-doc-pair" markdown="1">

<div class="ol-doc-pair__copy" markdown="1">

| Voce | Valori / funzione |
|---|---|
| **Output Format** | MP4 H.264 oppure GIF in loop. |
| **Turntable Speed / Rotation Direction** | Velocità (da 6 a 360°/s, predefinita 36°/s) e verso orario o antiorario. |
| **Start Preview / Stop Preview** | Avvia o ferma l’anteprima nel viewport. Quando la fermi, Orbit Light ripristina l’orientamento di partenza. |
| **Show Diagnostic Timing Report** | Mostra i tempi di ogni fase dopo un export. Il report si può copiare con **Copy Timing Report**. |
| **Open Folder When Finished** | Apre la cartella di destinazione al termine di un export riuscito. |
| **Video Preset** | Preview 512, 1080p, 2K, 4K. Nei nuovi progetti il default è **1080p in 16:9 (1920 × 1080)**. |
| **MP4 Quality** | **Standard** (predefinita) offre un file più leggero. **High** comprime meno e genera un file più grande. Non cambia risoluzione, FPS o campioni di render. Visibile solo per MP4. |
| **GIF Resolution** | 512, 768 o 1024 px. |
| **Video Format** | Square oppure 16:9; aggiorna camera e output. |
| **Render Quality** | Campioni Eevee: Fast 16, Balanced 32, High 64. Regola il render, non la compressione. Preview 512 limita i campioni per le prove. |
| **Video Duration** | 1-60 secondi per un giro di 360°. |
| **Video FPS** | Valore libero da 1 a 120; preset 24, 30, 60 o Custom. Default **24 fps**. |
| **GIF FPS** | 5-24; default 12. |
| **GIF Colors** | 32, 64, 128 o 256. Il formato GIF non può superare 256 colori per fotogramma. |
| **GIF Palette** | Shared (Fast) oppure Per Frame (Best). |
| **GIF Total Frames** | Con un valore maggiore di zero imposti il numero di fotogrammi invece degli FPS. |
| **Create Turntable MP4/GIF** | Renderizza con Eevee in JPEG qualità 100 e poi codifica. Se trova fotogrammi compatibili li riutilizza. |
| **Progress / Stop Turntable Export** | In **Quick Output** vedi percentuale, fase, dettaglio e tempo. Usa il pulsante Stop per interrompere l’export in corso. |

</div>

<div class="ol-doc-pair__figures" markdown="1">

[![Turntable Settings con opzioni MP4](img/orbit-light-mp4-v1145.webp)](img/orbit-light-mp4-v1145.webp)

[![Turntable Settings con opzioni GIF](img/orbit-light-gif-v1145.webp)](img/orbit-light-gif-v1145.webp)

[![Turntable durante l’anteprima reale, con Stop Preview](img/orbit-light-preview-running.webp)](img/orbit-light-preview-running.webp)

</div>

</div>

## Calibration

<div class="ol-doc-pair" markdown="1">

<div class="ol-doc-pair__copy" markdown="1">

| Voce | Valori / funzione |
|---|---|
| **Normal Format** | OpenGL o DirectX per Substance Painter Match. |
| **Active Material** | Indica quale materiale riceverà le modifiche. |
| **Apply Substance Painter Match** | Applica l’allineamento PBR e di gestione colore. Il pulsante **Disable Substance Match** ripristina le impostazioni precedenti. |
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
| **Bake Missing AO** | Crea una mappa di occlusione dalla mesh corrente se il materiale ne è privo. La destinazione si imposta in **Quick Output → Bake Settings**. |
| **Normal Strength** | 0-200%; default 100%. |
| **Emission Strength** | 0-500%; default 100%. |
| **Icone Reset / Reset Defaults** | Le icone ripristinano solo il gruppo Diffuse, Roughness o Metallic; **Reset Defaults** ripristina i controlli del materiale Working attivo. |

</div>

<div class="ol-doc-pair__figures" markdown="1">

[![Calibration: Substance Painter Match, canali dei materiali e Bake Missing AO](img/orbit-light-calibration-full.webp)](img/orbit-light-calibration-full.webp)

</div>

</div>

## Bake Settings e verifica del bake

<div class="ol-doc-pair" markdown="1">

<div class="ol-doc-pair__copy" markdown="1">

In **Quick Output → Bake Settings** scegli la cartella, la risoluzione (512 px, 1K, 2K o 4K) e il margine fra le isole UV. Premi **Review & Bake Textures** per controllare oggetti Working, materiali, UV e destinazione. L’esempio mostra un materiale e quindi **2 PNG**: Base Color e Roughness. Conferma con **Bake PNGs**. Se il riepilogo segnala problemi, correggi gli oggetti indicati prima di riprovare. Con elenchi lunghi usa il campo **Page** per leggere le altre righe.

</div>

<div class="ol-doc-pair__figures" markdown="1">

[![Bake Settings: cartella, risoluzione e margine](img/orbit-light-bake-settings.webp)](img/orbit-light-bake-settings.webp)

[![Riepilogo reale del bake a 512 con due PNG, materiale e UV](img/orbit-light-verifica-bake.webp)](img/orbit-light-verifica-bake.webp)

</div>

</div>

## Export, Reset Default e Advanced

<div class="ol-doc-pair" markdown="1">

<div class="ol-doc-pair__copy" markdown="1">

| Voce | Funzione |
|---|---|
| **Prepare Export Model** | Crea una copia separata dagli oggetti Working. Non genera un file FBX, OBJ o GLB e non assegna automaticamente le nuove texture alla copia. |
| **Reset Default** | Ripristina le impostazioni dello studio, tra cui preset Studio Softbox, fondale White Studio/Cyclorama, Auto Camera e Shadows. |
| **Show HUD** | Mostra nel viewport il comando Shift + RMB e il valore di rotazione. |
| **Ray Tracing** | Passa a EEVEE Rendered con Screen Trace. Disattivandolo si torna a Material Preview. |

</div>

<div class="ol-doc-pair__figures" markdown="1">

[![Export con Prepare Export Model, Reset Default e Advanced con Show HUD e Ray Tracing](img/orbit-light-export-advanced.webp)](img/orbit-light-export-advanced.webp)

</div>

</div>

## Preferenze dell’add-on

<div class="ol-doc-pair" markdown="1">

<div class="ol-doc-pair__copy" markdown="1">

In **Edit → Preferences → Add-ons**, cerca **Orbit Light** ed espandi la scheda.

| Voce | Funzione |
|---|---|
| **Installed version** | Mostra la versione realmente installata. |
| **Check for Updates** | Controlla se è disponibile una versione più recente. L’installazione degli aggiornamenti passa da Blender Extensions o Superhive. |
| **Open Documentation / Release Notes / Video Tutorials** | Apre la guida, le note di rilascio o la pagina dei tutorial. |

</div>

<div class="ol-doc-pair__figures" markdown="1">

[![Preferenze di Orbit Light con versione, aggiornamenti, guida, note di rilascio e tutorial](img/orbit-light-preferences.webp)](img/orbit-light-preferences.webp)

</div>

</div>
