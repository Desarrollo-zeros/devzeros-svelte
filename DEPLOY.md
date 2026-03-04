# 🚀 Guía de Deploy a Hostinger

## Paso 1: Generar Build

```bash
# En la carpeta del proyecto
cd devzeros-svelte

# Generar archivos estáticos
npm run build
```

Esto creará una carpeta `build/` con todos los archivos listos para subir.

## Paso 2: Subir a Hostinger

### Opción A: File Manager (Más fácil)

1. Ve a tu panel de Hostinger (hPanel)
2. Entra a **Websites** → Tu dominio → **File Manager**
3. Ve a la carpeta `public_html`
4. **Elimina** todo el contenido actual (o muévelo a una carpeta backup)
5. **Sube** todo el contenido de la carpeta `build/` (arrastra y suelta o usa Upload)

### Opción B: FTP (Más rápido para archivos grandes)

1. Descarga FileZilla o usa cualquier cliente FTP
2. Conecta con tus credenciales FTP de Hostinger:
   - Host: ftp.tudominio.com
   - Usuario: tu_usuario_ftp
   - Contraseña: tu_contraseña_ftp
   - Puerto: 21
3. Ve a `public_html` en el servidor
4. Sube todo el contenido de `build/`

## Paso 3: Verificar

1. Abre tu dominio en el navegador
2. Si todo está correcto, verás la página de DevZeros

## ⚠️ Importante

- La carpeta `build/` contiene `index.html` - este es tu archivo principal
- Si ves error 404, asegúrate de que `index.html` esté en la raíz de `public_html`
- Para actualizar: repite el proceso (borra archivos antiguos y sube los nuevos)

## 📦 Estructura de archivos a subir

```
public_html/
├── index.html          ← Principal
├── _app/
│   ├── immutable/      ← JS/CSS compilados
│   └── entry/          
├── images/             ← Logos y dinosaurio
└── favicon.png
```

## 🔄 Actualizaciones futuras

Cada vez que hagas cambios:

```bash
npm run build
# Subir contenido de build/ reemplazando el anterior
```

---

¿Necesitas ayuda? Revisa que:
1. El archivo `index.html` existe en `build/`
2. Todos los archivos se subieron correctamente
3. La carpeta `images/` está incluida
