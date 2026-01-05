# Palo Blanco - Prueba Técnica

Aplicación full-stack con React y Node.js.

## Stack

- **Frontend**: React + TaildwindCSS
- **Backend**: Node.js + Express
- **Database**: MySQL

## Instalación Rápida

```bash
# Clonar
git clone https://github.com/mmogueg/pruebatecnica-paloblanco.git
cd pruebatecnica-paloblanco

# Backend
cd pl-api
npm install
cp .env.example .env  # Editar con tus credenciales

# Frontend
cd ../pl-public
npm install
```

## Configuración Base de Datos

### Cambiar contraseña de en archivo database.js (MySQL)

### Crear la base de datos

```bash
Archivo llamado database.sql
```

## Ejecutar

### Backend
```bash
cd pl-api
npm start
# Corre en http://localhost:3000
```

### Frontend
```bash
cd pl-public
npm start
# Abrir  en http://localhost:3001
```

## Comandos Útiles

```bash
# Ver logs del backend
cd pl-api && npm run dev

# Build de producción frontend
cd pl-public && npm run build

# Tests
npm test
```

## Estructura

```
├── pl-api/          # Backend
└── pl-public/       # Frontend
```

## Licencia

MIT
