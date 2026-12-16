# Bitácora M5 · Feria Andina se verifica sola

## README
- Qué falló al seguirlo en limpio: Funciono todo correctamente.
- Qué corregí: Cree .env.example para guardar la estructura que debe tener un archivo de entorno.

## OpenAPI
- Diferencias que encontró la comparación: Ninguna

## PR y versión
- PR: [link](https://github.com/Luc4sRamos/feria-andina-modulo-5/pull/1)
- Versión nueva y por qué (SemVer): v1.0.0 | Porque se inicializa el registro de changelogs y versiones en esta version.

## Pipeline
- Corrida en rojo: [link](https://github.com/Luc4sRamos/feria-andina-modulo-5/actions/runs/49749939157) · qué test rompí: Rompi el test de recurso no encontrado en api/src/app.ts devolviendo un mensaje erroneo
- Corrida en verde: [link](https://github.com/Luc4sRamos/feria-andina-modulo-5/actions/runs/49750510053)

## Automatizaciones
| Tarea | Script o IA | Por qué |
|---|---|---|
| describir-pr | Skill para IA | Porque describir los PR se convierte en una tarea repetitiva y se encuentra en todas las actualizaciones del proyecto |
| npm run check | Script | Ejecuta npm run lint & npm test para verificar que las modificaciones esten bien linteadas y no rompa ningun test |
| Pipeline de CI | Script | Verifica que las actualizaciones de un PR no rompan el sistema antes de intentar hacer un merge a la rama main |
- Lo que decidí no automatizar: `db:reset`: Porque por el momento no se establecio una conexion a una base de datos en el sistema.
