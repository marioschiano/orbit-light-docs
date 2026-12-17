# HDRI Environment

La sezione **HDRI Settings** controlla illuminazione e sfondo panoramico. Orbit Light usa una texture HDRI nel World, non una lampada, per l'illuminazione ambientale.

## Scegliere una HDRI

<div class="ol-doc-pair" markdown="1">

<div class="ol-doc-pair__copy" markdown="1">

L'anteprima usa il picker Studio Light nativo di Blender. Un clic apre l'elenco delle HDRI disponibili e la scena si aggiorna alla selezione.

Il campo **HDRI** accetta un file environment. **Import HDRI Folder** importa una cartella nella libreria Studio Light di Blender, così le immagini rimangono disponibili anche nelle sessioni successive.

Formati gestiti: `.hdr`, `.exr`, `.tx`, `.jpg`, `.jpeg` e `.png`.

## Controlli

| Controllo | Funzione |
|---|---|
| **Environment Opacity** | Cambia la visibilità dello sfondo senza ridurre la luce sul modello. |
| **Environment Intensity** | Moltiplica la forza luminosa dell'HDRI da 0 a 10. |
| **Environment Blur** | Usa il blur nativo di Material Preview. Non modifica il file HDRI. |
| **HDRI Rotation** | Ruota l'ambiente da 0° a 360° sull'asse orizzontale. |
| **Sensitivity** | Imposta i gradi applicati per ogni pixel trascinato. |
| **Drag Target** | Sceglie cosa controllare con Shift + trascinamento destro. |
| **Shadows** | Attiva o disattiva le ombre mantenendo invariati HDRI e preset luce. |

I valori iniziali sono: Opacity **100%**, Intensity **1.0**, Blur **100%**, Rotation **0°** e Shadows **attive**.

</div>

<div class="ol-doc-pair__figures" markdown="1">

[![Pannello HDRI Settings di Orbit Light in Blender](img/orbit-light-hdri-full.webp)](img/orbit-light-hdri-full.webp)

</div>

</div>

## Opacità e illuminazione

**Environment Opacity** separa lo sfondo dall'illuminazione. A `0%` lo sfondo non è visibile, ma riflessi e luce HDRI restano attivi. Per ridurre davvero la luce usa **Environment Intensity**.

## Blur

Il blur è pensato per il lookdev veloce in Material Preview. Ammorbidisce soltanto la rappresentazione dell'ambiente; non sfoca le texture del modello e non riscrive l'HDRI.

## Ray Tracing

In **Advanced**, **Ray Tracing** attiva EEVEE Rendered, Screen Trace e Ambient Occlusion. Orbit Light continua a usare l'HDRI selezionata come ambiente di anteprima, quindi opacity, intensity, blur e rotation restano disponibili. Disattivando Ray Tracing la viewport ritorna a Material Preview.

Ray Tracing migliora riflessi, contatto e illuminazione indiretta, ma richiede più risorse alla GPU. Per il lookdev rapido conviene lasciarlo disattivato; abilitalo quando vuoi valutare una preview di qualità superiore.

## Ombre

La spunta **Shadows** sincronizza il controllo ombre della scena e del viewport. Disattivandola, le luci del rig restano accese e mantengono colori, intensità e preset; cambia soltanto la produzione delle ombre.
