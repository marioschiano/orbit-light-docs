# Workflow operativo

Le sezioni principali sono indipendenti: puoi usare soltanto l'HDRI, creare uno studio, produrre un turntable oppure calibrare i materiali. Non è necessario completarle in sequenza.

## HDRI e viewport

Attiva **Orbit Light ON** e usa **HDRI Rotation** in alto. Apri **HDRI Settings** per scegliere l’HDRI e regolare visibilità, luce e blur. Gli slider aggiornano direttamente la viewport per mantenere fluida l'interazione. In **Viewport Display** puoi sovrapporre il wireframe o attivare un checker UV temporaneo; se la mesh non ha materiali, Orbit Light ne assegna uno automaticamente.

L'HUD in basso a sinistra ricorda lo shortcut e mostra la rotazione durante il drag. In **Advanced** puoi nasconderlo oppure attivare **Ray Tracing**, che passa a EEVEE Rendered con Screen Trace e Ambient Occlusion.

## Studio Setup

Apri la tendina **Studio Setup** per creare un set coerente con le dimensioni del modello.

### Light Rig

I preset disponibili sono:

**Studio Softbox, Product, High Key, Beauty, Rembrandt, Split, Hard Surface, Top Light, Rim Focus, Sunset, Night, Neon, Comic e Horror**, oltre a **Custom**.

Per ogni preset puoi modificare intensità e colore di **Key**, **Fill** e **Rim**. La prima modifica passa a Custom senza alterare il preset di origine. **Reset to Preset** ripristina i suoi valori originali.

**View Lights** mostra o nasconde nel viewport luci e guide, senza cambiare l'illuminazione.

### Fondale

**Studio Backdrop** crea uno dei due fondali:

- **Cyclorama**: fondale fotografico frontale, largo e profondo, con raccordo regolabile.
- **360 Dome**: fondale circolare per muovere la camera attorno all'oggetto senza scoprire il vuoto.

I preset includono White Studio, Warm White, Light Grey, Grey Clay, Warm Grey, Cool Grey, Dark Studio, Infinite Black, Midnight Blue, Burgundy, Chroma Green e Chroma Blue.

Con il Dome, **Keep Camera Inside** limita la distanza della camera in base alle dimensioni del fondale. Se cambi **Backdrop Size**, il limite si aggiorna insieme al Dome.

### Camera

**Auto Camera** crea e inquadra la camera sul modello. **Keep Camera Aimed at Center** usa un target nascosto e un vincolo per mantenere la camera orientata verso il centro. Dopo la creazione, Camera to View è attivo per consentire di rifinire l'inquadratura navigando nel riquadro camera.

Premi **Create Studio Setup** per creare o aggiornare il set. Il pulsante cestino rimuove gli elementi generati.

In modalità **Studio** sono attive Key, Fill e Rim. **Switch to HDRI** nasconde luci e fondale generati senza cancellarli e mantiene camera e impostazioni. Seleziona **Studio** o **HDRI + Studio** per riattivare lo stesso set.

## Confronto luci A/B

<div class="ol-doc-pair" markdown="1">

<div class="ol-doc-pair__copy" markdown="1">

**Save A** e **Save B** registrano due setup; **View A** e **View B** li richiamano senza cambiare inquadratura o materiali. Per salvare un look Studio o Hybrid, crea prima lo **Studio Setup**. I setup e i titoli facoltativi di **Titles & Output** restano nel file `.blend`.

Con una camera attiva, **Export A/B Comparison** salva `Look_A.png`, `Look_B.png` e `Comparison_AB.png` in una sottocartella dedicata. I due render usano lo stesso fotogramma e la stessa camera. La tavola mostra i titoli impostati, oppure **Look A** e **Look B** se li lasci vuoti. I due PNG singoli rimangono senza scritte.

</div>

<div class="ol-doc-pair__figures" markdown="1">

[![Controlli Save, View ed Export A/B e titoli personalizzati](img/orbit-light-titoli-ab.webp?v=2)](img/orbit-light-titoli-ab.webp?v=2)

</div>

</div>

<div class="ol-it-zoom" markdown="1">

[![Tavola esportata con Suzanne: Neutral light a sinistra e Raking light a destra](img/orbit-light-esempio-ab.webp?v=2)](img/orbit-light-esempio-ab.webp?v=2)

*Tavola A/B esportata da Orbit Light: stesso modello, stessa inquadratura, due setup di luce.*

</div>

## Turntable

### Preview

In **Turntable Settings**, **Start Preview** ruota il modello nel viewport alla velocità indicata in gradi al secondo. **Stop Preview** ferma il movimento e ripristina la rotazione iniziale.

### Still Capture

In **Quick Output**, **Capture View** salva un PNG. Con una camera attiva usa il motore scelto in **Capture & Render Settings**; senza camera cattura il viewport corrente. Il formato Square/16:9 aggiorna subito l'aspect ratio della camera.

Con **Transparent PNG** il fondale generato viene escluso dalla cattura, senza cancellarlo dalla scena.

### MP4 e GIF

La creazione del turntable avviene in due fasi:

1. **Rendering Frames**: Eevee renderizza dalla camera. Orbit Light salva una sequenza di JPEG intermedi a qualità 100, che resta un formato con perdita. **Render Quality** controlla i campioni Eevee.
2. **Encoding**: i fotogrammi diventano un MP4 H.264 o una GIF. Per MP4, **Standard** è il default per condividere; **High** conserva più dettaglio a fronte di un file più grande. La GIF usa una palette fino a 256 colori per fotogramma.

Modificare soltanto **MP4 Quality** non richiede un altro render se i JPEG sono ancora disponibili e scena e impostazioni di render sono compatibili. Il messaggio **Frames Reused** indica che viene eseguita solo la codifica.

Ogni fase ha una percentuale da 0 a 100, dettaglio del fotogramma corrente e tempo trascorso. Il rendering non apre a tutto schermo la finestra Render Result e può essere annullato con **Stop Turntable Export** in **Quick Output**, anche quando le impostazioni sono chiuse.

Velocità e durata sono collegate: un giro completo è sempre 360°, quindi aumentando **Turntable Speed** diminuisce automaticamente **Video Duration**, e viceversa.

## Calibration

Alla prima regolazione Orbit Light crea automaticamente una copia di lavoro. L'utente continua a lavorare sul modello visibile, mentre l'originale rimane intatto.

Usa **Substance Painter Match** per allineare normal map, color space e display transform, poi calibra i canali. **Bake Missing AO** resta in **Calibration** ed è indipendente dal bake delle texture calibrate.

### Verifica ed esporta Base Color e Roughness

<div class="ol-doc-pair" markdown="1">

<div class="ol-doc-pair__copy" markdown="1">

1. Apri **Quick Output → Bake Settings**. Scegli la risoluzione (512 px, 1K, 2K o 4K), il margine e la cartella.
2. Premi **Review & Bake Textures**. L’anteprima elenca nome degli oggetti, materiali usati, mappa UV, risoluzione, cartella e numero di PNG. Se selezioni delle copie Working visibili, vengono considerate solo quelle; altrimenti vengono considerate tutte le Working visibili.
3. Il bake si blocca se le UV mancano, sono collassate o escono dal riquadro 0–1, oppure se manca un materiale Principled BSDF compatibile. Le UV devono essere già presenti; non vengono create automaticamente. L’anteprima non verifica le sovrapposizioni fra isole e non supporta UDIM.
4. Conferma con **Bake PNGs**. Per ogni materiale usato da ciascun oggetto vengono scritte due mappe: **Base Color** in sRGB e **Roughness** in Non-Color. Il bake non incorpora le luci della scena. Un nuovo sottopercorso `OrbitLight_Bake_…` evita di sovrascrivere i risultati precedenti; materiali originali e Working non vengono sostituiti.

</div>

<div class="ol-doc-pair__figures" markdown="1">

[![Finestra Review Texture Bake a 512 con due PNG, materiale e UV](img/orbit-light-verifica-bake.webp)](img/orbit-light-verifica-bake.webp)

</div>

</div>

## Export

La sezione Export rappresenta il modello finale previsto per FBX, OBJ e GLB. Nella versione di prova 1.14.5 l'esportazione automatica non è ancora implementata; usa gli exporter nativi di Blender seguendo i [consigli export](export-tips.md).

## Reset Default

Il pulsante in fondo al pannello ripristina i valori di studio predefiniti, compresa la spunta **Shadows** attiva.
