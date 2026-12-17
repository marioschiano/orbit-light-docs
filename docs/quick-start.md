# Guida rapida

I nomi dei comandi qui sotto si riferiscono alla **versione di prova 1.14.5**.

## 1. Attiva il lookdev HDRI

1. Apri il modello in Blender.
2. Nel 3D View premi **N** e apri **Orbit Light**.
3. Attiva **Orbit Light ON**.
4. Apri **HDRI Settings** e scegli una HDRI dall’anteprima oppure indica un file nel campo **HDRI**.
5. Lavora in **Material Preview** per vedere materiali PBR, HDRI e blur in tempo reale.

<div class="ol-doc-pair" markdown="1">

<div class="ol-doc-pair__copy" markdown="1">

Apri **HDRI Settings** per scegliere una mappa HDRI, importare una cartella e controllare opacità, intensità e sfocatura. La rotazione resta accessibile in alto nel pannello.

</div>

<div class="ol-doc-pair__figures" markdown="1">

[![Sezione HDRI Settings di Orbit Light, con selettore e regolazioni](img/orbit-light-hdri-full.webp)](img/orbit-light-hdri-full.webp)

</div>

</div>

Usa **Environment Intensity** per la luce e **Environment Opacity** solo per la visibilità dello sfondo. Portare l'opacità a zero non spegne l'illuminazione HDRI. Gli slider di opacity, intensity, blur e rotation aggiornano direttamente la viewport durante il trascinamento.

## 2. Ruota la luce

Usa **HDRI Rotation** in alto, oppure apri **HDRI Settings**, scegli **Drag Target: HDRI**, poi tieni premuto **Shift** e trascina con il **tasto destro** nel 3D View. **Sensitivity** regola la velocità del drag. L'HUD in basso a sinistra mostra la scorciatoia e, durante la rotazione, il valore in gradi.

Il comando funziona soltanto quando **Orbit Light ON** è attivo.

Per una preview più accurata apri **Advanced** e attiva **Ray Tracing**. Orbit Light passa a EEVEE Rendered con Screen Trace e Ambient Occlusion; disattivando l'opzione torna a Material Preview. **Show HUD** permette di nascondere l'indicatore nel viewport.

## 3. Crea uno studio

Apri **Studio Setup**:

1. scegli un **Light Rig Preset**;
2. lascia attivo **Studio Backdrop** e scegli Cyclorama o 360 Dome;
3. lascia attivo **Auto Camera**;
4. premi **Create Studio Setup**.

Puoi modificare intensità e colore di Key, Fill e Rim. **Reset to Preset** ripristina il preset selezionato.

Quando crei lo studio, Orbit Light usa le luci del set. **Switch to HDRI** nasconde luci e fondale senza eliminarli; **Studio** o **HDRI + Studio** li riattivano. Usa il cestino solo per rimuovere il set generato.

## 4. Salva un'immagine o un turntable

In **Quick Output**, premi **Capture View** per salvare un PNG. Imposta cartella, risoluzione e formato in **Capture & Render Settings**.

Apri **Turntable Settings** per scegliere il formato e la durata. Per un video da condividere, parti da **MP4 · 1080p · 16:9 · 24 fps · Standard**. **Start Preview** mostra il movimento e **Stop Preview** ripristina la rotazione iniziale.

In **Quick Output**, premi **Create Turntable MP4** o **Create Turntable GIF**. Se vuoi confrontare due compressioni MP4, cambia solo **MP4 Quality** da **Standard** a **High** e premi di nuovo lo stesso pulsante. Se i JPEG compatibili sono ancora disponibili, Orbit Light li riutilizza senza renderizzarli di nuovo. Vedi il [riferimento MP4 e GIF](settings-reference.md#turntable-mp4-e-gif).

## 5. Calibra un materiale

Apri **Calibration** e modifica un parametro. Alla prima modifica Orbit Light crea automaticamente una copia di lavoro e mantiene intatti modello e materiali originali.

Puoi quindi regolare diffuse, roughness, metallic, occlusion, normal ed emission. Per tornare ai valori iniziali usa **Reset Material Calibration**.

## 6. Confronta due luci

1. Imposta il primo look e premi **Save A**. Cambia la luce e premi **Save B**.
2. Usa **View A** e **View B** per alternarli. In **Titles & Output** puoi aggiungere titoli come «Neutral light» e «Raking light».
3. Con una camera attiva, premi **Export A/B Comparison**. Orbit Light salva due PNG singoli e una tavola affiancata nella cartella di output.

## 7. Prova il bake a 512

Con la copia **Working** visibile e dotata di UV nel riquadro 0–1, apri **Quick Output → Bake Settings** e seleziona **512 px**. Premi **Review & Bake Textures**: verifica oggetti, materiali, risoluzione e cartella. Se le UV sono mancanti o non utilizzabili, correggi l’oggetto indicato. Se il riepilogo è valido, conferma con **Bake PNGs**.
