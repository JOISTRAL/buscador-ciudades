# Comentario privado (análisis)

**¿Qué se logró?**
- Monté un sitio estático (Buscador de Ciudades) y lo empaqueté en Docker usando `nginx:alpine`.
- Configuré la imagen para escuchar en **8080** y verifiqué su ejecución con `docker run`.
- Publiqué la imagen en Docker Hub (`joistral/react-template`) con tags `latest` y `v1`.

**Nivel percibido de dominio:** Intermedio.
- **Fortalezas:** Entiendo el flujo de construcción y publicación de imágenes (build → tag → push), manejo de puertos, y uso de `.dockerignore`.
- **Retos encontrados:** Autorización de push por namespace/usuario y corte de red durante el push (proxy/broken pipe); ambos resueltos.
- **Siguientes pasos:** Automatizar con GitHub Actions (workflow listo), agregar escaneo de seguridad (Trivy) y versionado semántico de imágenes.
