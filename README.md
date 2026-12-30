# Web de Tecniestel

Next.js 16, React 19, TypeScript, Tailwind CSS 4 y Motion.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Qué editar

| Quiero cambiar… | Archivo |
| --- | --- |
| Correo, teléfono, dirección, datos legales y redes | `src/content/site.ts` (cada `null` se ve en la web como «pendiente») |
| Textos de las soluciones | `src/content/solutions.ts` |
| Sectores | `src/content/sectors.ts` |
| Productos | `src/content/products.ts` |
| Colores, tamaños de texto y tipografía | `src/app/globals.css` (bloque `@theme`) |
| Fotos reales de la empresa | `src/components/home/About.tsx`: importar la imagen y pasarla a `PhotoSlot` en `image` |
| Logotipo | `src/components/layout/Logo.tsx` y `src/app/icon.svg` |
| Textos legales | `src/app/aviso-legal`, `privacidad`, `cookies` |

## Añadir un producto

Añade un objeto al array `products` de `src/content/products.ts`; el tipo `Product` indica los campos.
Aparecen solos el catálogo con filtros, la ficha en `/productos/<slug>`, el bloque de productos de su
solución, la solicitud de presupuesto con la referencia y la entrada en el sitemap. Las fotos y los PDF van en
`public/`. El diseño de la ficha se puede revisar en `/productos/plantilla`.

## Conectar el formulario

Las solicitudes llegan por correo. Copia `.env.example` a `.env.local`, rellena `LEADS_EMAIL_TO` y los datos `SMTP_*`
y reinicia el servidor. En el alojamiento se definen las mismas variables en su panel. La contraseña solo va en esos
dos sitios, nunca en el código. Al responder al correo, la respuesta va directamente al cliente.

Si falta la configuración o el envío falla, la web avisa de que la solicitud **no** se ha enviado y permite copiarla o
descargarla; el motivo queda en el registro del servidor. `LEADS_WEBHOOK_URL` es opcional y la envía además a un CRM.
La lógica está en `src/lib/leads/`. Antes de publicar conviene limitar la frecuencia de envíos en el alojamiento.

## Demostración en GitHub Pages

`npm run demo` genera en `out/` una versión estática para enseñar la web, y `npm run demo -- --publicar` la sube a la rama
`gh-pages`. GitHub Pages no tiene servidor: el formulario valida los datos, pero avisa de que no se envían. La web
definitiva necesita un alojamiento con Node.js. Los archivos `*.server.ts` quedan fuera de la demostración.

## Antes de publicar

1. Definir en el alojamiento las variables de `.env.example`: el dominio y el destino del formulario.
2. Completar `src/content/site.ts` y revisar los textos legales con un profesional.
3. Poner `NEXT_PUBLIC_INDEXABLE=true`; hasta entonces los buscadores no indexan la web.

## Imágenes

Son recreaciones 3D propias. Cada escena se renderiza dos veces con la misma cámara, con luz y a oscuras.
`bash render/render.sh [escena]` las regenera con Blender 4.3 (`render/scenes.py`, señales en `render/signs.mjs`).
