# Checklist de entrega

> **Ojo:** la sección "Requerimientos para la entrega" de la guía menciona subir un "archivo HTML" con el nombre `nombre_Alumno_SiglaCurso_HTML_Semana1`. Parece texto copiado de otra semana, porque la descripción de la actividad pide un **archivo comprimido con el código fuente** y un **video**. Confirma con tu docente qué debes subir exactamente. Mientras tanto, esta lista cubre ambas cosas.

## Antes de entregar
- [ ] `npm run install:all` sin errores
- [ ] `npm run dev` y la aplicación funciona en <http://localhost:5173>
- [ ] `npm run test:unit` aprueba y la cobertura es **> 70 %** (anota el número)
- [ ] `npm run test:e2e` aprueba y la cobertura es **> 50 %** (anota el número)
- [ ] Personalizar el diseño si quieres (colores, logo, nombre) — es parte de lo que define el alumno

## Archivos a entregar
- [ ] **ZIP con el código fuente** (sin `node_modules`, `coverage` ni `dist`). Nombre sugerido: `Nombre_Apellido_PFY2202_Semana9.zip`
- [ ] **Video en Kaltura** siguiendo `docs/GUION_VIDEO.md` (instructivo de Kaltura en la guía de la semana)
- [ ] **Documento con capturas de pantalla** de la aplicación funcionando:
  - [ ] Pestaña "Usuarios y préstamos"
  - [ ] Pestaña "Libros por género" (género con 10 libros, p. ej. Novela)
  - [ ] Detalle de una tarjeta de libro (copias y usuarios)
  - [ ] Resultado de `npm run test:unit` con cobertura
  - [ ] Resultado de `npm run test:e2e` con cobertura
- [ ] **Repositorio público en GitHub** con todo el proyecto:

```bash
git init
git add .
git commit -m "Evaluación final transversal - Lecturas para Todos"
git branch -M main
git remote add origin https://github.com/<tu-usuario>/lecturas-para-todos.git
git push -u origin main
```
