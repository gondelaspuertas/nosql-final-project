# nosql-final-project
Limpieza y análisis de 28.795 películas con MongoDB: consultas, actualizaciones y pipelines de agregación (aggregation framework).

# Análisis de películas con MongoDB

Trabajo final del módulo de Bases de Datos NoSQL del Máster en Big Data, Data Science e IA (Universidad Complutense de Madrid).

Limpieza y análisis de un dataset de **28.795 películas** (título, año, reparto y géneros) con MongoDB, usando consultas CRUD y el **aggregation framework**.

## Herramientas
- MongoDB + MongoDB Compass
- Mongo Shell (JavaScript)

## Contenido
| Archivo | Descripción |
|---|---|
| `movies_queries.js` | Todas las consultas, numeradas por ejercicio |
| `informe.pdf` | Informe con capturas de resultados y explicación de cada consulta |

## 1. Limpieza de datos
- Eliminé `"and"`, que aparecía como actor en el reparto de 93 películas (`$pull`).
- Rellené con `["Undefined"]` los repartos vacíos (986) y los géneros vacíos (901), manteniendo el formato de lista.

## 2. Transformación
- Con `$unwind` + `$out` creé dos colecciones auxiliares: `actors` (una fila por película y actor, 83.224 docs) y `genres` (una fila por película, actor y género, 104.950 docs).

## 3. Análisis: resultados destacados
- **Año con más películas:** 1919 (634). Con menos: 1902, 1906 y 1907 (7 cada uno).
- **Actor con más películas:** Harold Lloyd (190).
- **Película con más actores:** *Breaking Dawn – Part 2* (35).
- **Actor con más géneros distintos:** Dennis Quaid (20).
- **Película con más géneros:** *American Made* (2017), con 7.
- **Por décadas:** el pico de producción está en los años 30. El drama domina casi todas las décadas, salvo los 50, donde gana el western.
- **Repartos más grandes:** las películas de superhéroes (media de actores por película, géneros con ≥50 películas).

## Técnicas utilizadas
`find`, `countDocuments`, `insertOne`, `deleteOne`, `updateMany` con `$pull` / `$set`, y pipelines con `$match`, `$group`, `$unwind`, `$project`, `$sort`, `$limit`, `$out`, `$addToSet`, `$size`, `$min` / `$max`, `$avg`, `$mod` y `$first`.

## Detalles a tener en cuenta
- Agrupo por **título + año** para no mezclar películas con el mismo nombre.
- En `genres` cuento **títulos distintos** (`$addToSet`), porque cada película aparece repetida una vez por actor.
- Excluyo `"Undefined"` en los análisis para no contar valores de relleno.
- Detecté que el "Harrison Ford" con 98 años de carrera son en realidad dos actores con el mismo nombre.
