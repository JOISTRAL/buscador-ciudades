FROM nginx:alpine

# Elimina los archivos por defecto
RUN rm -rf /usr/share/nginx/html/*

# Copia tu sitio (index.html, style.css, etc.)
COPY . /usr/share/nginx/html

# Cambia el puerto del default.conf a 8080
RUN sed -i 's/listen       80;/listen 8080;/' /etc/nginx/conf.d/default.conf

# Expón el puerto que Cloud Run espera
EXPOSE 8080

# Inicia nginx en modo foreground
CMD ["nginx", "-g", "daemon off;"]
