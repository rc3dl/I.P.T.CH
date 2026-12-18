# Biblioteca de imágenes · IPTCH Promoción 2027

Esta carpeta reúne en un solo nivel los recursos de la galería: **134 imágenes originales y 134 miniaturas**.

- Original: `nombre-del-archivo.webp`
- Miniatura emparejada: `nombre-del-archivo-thumb.webp`

Las miniaturas se generaron para la galería y no sustituyen a los originales. Ambas versiones se mantienen juntas para facilitar su revisión, sustitución y limpieza local.

## Limpieza local

Para apartar temporalmente todo este lote de tu copia local, la carpeta completa que debes mover o retirar es `assets/galeria/`.

**Importante:** la web actual referencia estos archivos desde `galerias.html`, algunos heroes y tarjetas. Si retiras la carpeta, esas imágenes dejarán de estar disponibles y el build puede seguir compilando pero la página tendrá recursos faltantes. No subas/commitees la eliminación de la carpeta a GitHub salvo que también quieras retirar la galería del repositorio o reemplazar sus recursos.
