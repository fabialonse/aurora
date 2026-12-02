# AURORA UP — Sacred Codes Activator
V0.1.0 · Eleva tu interior.

Aplicación web local-first en español. El contador, audio, favoritos, listas e historial se ejecutan en el navegador. No necesita cuentas ni base de datos externa. El entorno de vista previa Cloudflare tiene una compuerta de acceso separada de la aplicación.

## Desarrollo local
```sh
npm test
npm run build
python3 -m http.server 8080
```
Abrir http://localhost:8080. El proyecto no necesita dependencias npm externas. El comando build genera assets.mjs para worker.mjs. El manifiesto y el service worker se incluyen; su instalación real depende del navegador y requiere validación.

## Catálogo
El repositorio es público; no contiene el PDF ni su catálogo extraído completo. Incluye cinco entradas de ejemplo y permite importar JSON localmente mediante Configuración → Importar catálogo. Formato: `{"codes":[{"id":"p1-1","code":"028","title":"...","category":"...","page":1,"status":"review"}]}`. Mantener códigos como texto, IDs únicos y páginas de fuente. Revisar derechos de reproducción y validar el material antes de distribuirlo. Las asociaciones de la tradición espiritual no son tratamientos médicos.

## Funcionalidad
Explorar categorías, búsqueda, favoritos, listas ordenables con flechas, colas, contador automático/manual de 45 repeticiones, seis velocidades, cierre de tres segundos, pulsos sintetizados, configuración, historial y respaldo JSON. Los datos se conservan en localStorage del navegador; pueden perderse si el usuario elimina los datos del sitio.

## Vista privada Cloudflare
Worker: aurora-up. El código requiere una variable secreta AURORA_PREVIEW_PASSWORD. Sin ella responde 403. Configurar desde Cloudflare → Workers & Pages → aurora-up → Settings → Variables and Secrets → Add → Secret. Elegir un código largo y privado; no escribirlo en el repositorio. Luego habilitar la ruta workers.dev si se desea acceder a la pantalla de inicio protegida. No habilitar URL de preview adicionales. La contraseña es una compuerta temporal, no una solución de autenticación comercial.
 
## QA
La sintaxis del JavaScript se verificó y se ejecutaron 13 comprobaciones del motor mediante un reloj simulado: las seis velocidades, pausa y reanudación, cambio de velocidad, modo manual, cierre de 3 s, cola y cancelación. El sonido se prueba como evento lógico, no como reproducción acústica. Pendiente: pruebas visuales y de audio en Safari iOS y Android reales, instalación PWA, accesibilidad, almacenamiento y revisión documental integral. No se garantiza ausencia absoluta de errores.
