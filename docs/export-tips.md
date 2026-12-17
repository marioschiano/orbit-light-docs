# Consigli export

Nella 1.14.5 di prova, **Prepare Export Model** crea una copia separata. Per scrivere un file FBX, OBJ o GLB usa gli strumenti nativi di Blender.

## Prima di esportare

1. Conserva il modello originale come riferimento.
2. Verifica scala, trasformazioni, normali e UV.
3. Controlla il materiale con **Substance Painter Match** e l'environment desiderato.
4. Genera i PNG di **Base Color** e **Roughness** con **Review & Bake Textures** e assegnali al materiale da esportare. Gli altri canali non sono inclusi in questo bake.
5. Usa **Bake Missing AO** soltanto quando ti serve una mappa AO ricavata dalla mesh corrente.

## Unity e Unreal

La corrispondenza visiva dipende anche da shader, color management, normal format e packing del motore di destinazione.

- Unity usa spesso smoothness/glossiness nell'alpha di una texture packed.
- Unreal usa comunemente ORM: Occlusion, Roughness e Metallic nei canali RGB.
- Imposta le texture dati come Non-Color e il Base Color come sRGB.
- Verifica sempre normal OpenGL/DirectX e l'eventuale inversione del canale verde.
