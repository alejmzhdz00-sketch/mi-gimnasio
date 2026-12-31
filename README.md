# Mi gimnasio

App para iPhone (iOS 15.4 o posterior): rutinas, entrenos, comidas con macros, código de barras, pasos, sueño, diario y avances.

Los datos se guardan solo en el teléfono de quien la usa. Al escanear un producto se envía su código de barras a Open Food Facts; nada más sale del teléfono.

Al cambiar cualquier archivo, sube el número de versión `V` en `sw.js` para que la app se actualice.

## Créditos

- Alimentos: USDA FoodData Central, SR Legacy (dominio público), a través de `tempo-food-db` 1.0.0: "Food nutrition data from TempoLife (tempolife.app), CC-BY-4.0." Selección de 115 alimentos con el nombre traducido.
- Productos: [Open Food Facts](https://world.openfoodfacts.org) (ODbL).
- Lector de códigos: `@zxing/library` 0.21.3 (MIT / Apache-2.0).
- Letra: Outfit (OFL, `letra/LICENSE.txt`).
- Imágenes (`img/`): renders 3D propios hechos con Blender.
