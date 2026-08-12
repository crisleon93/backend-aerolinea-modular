# ✈️ Backend Aerolínea - Arquitectura Modular

Proyecto del Taller Práctico de la Guía de Aprendizaje SENA (ADSO).
Implementación de un CRUD completo con separación estricta en 4 capas:
**Routes → Controllers → Services → Models**

---

## 📁 Estructura del Proyecto

```
backend-aerolinea/
├── data/
│   ├── pilots.json
│   ├── airplanes.json
│   └── assignments.json
├── src/
│   ├── app.js
│   ├── routes/
│   │   ├── pilotRoutes.js
│   │   ├── airplaneRoutes.js
│   │   └── assignmentRoutes.js
│   ├── controllers/
│   │   ├── pilotController.js
│   │   ├── airplaneController.js
│   │   └── assignmentController.js
│   ├── services/
│   │   ├── pilotService.js
│   │   ├── airplaneService.js
│   │   └── assignmentService.js
│   └── models/
│       ├── BaseModel.js
│       ├── pilotModel.js
│       ├── airplaneModel.js
│       └── assignmentModel.js
└── package.json
```

---

## 🚀 Instalación y Ejecución

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar el servidor
npm start
# o en modo desarrollo (Node.js 18+)
npm run dev
```

El servidor se levanta en: `http://localhost:3000`

---

## 📡 Endpoints Disponibles

### Pilotos
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/pilotos` | Listar todos |
| GET | `/api/pilotos/:id` | Obtener por ID |
| POST | `/api/pilotos` | Crear piloto |
| PUT | `/api/pilotos/:id` | Actualizar piloto |
| DELETE | `/api/pilotos/:id` | Eliminar piloto |

**Body POST/PUT Pilotos:**
```json
{
  "nombre": "Juan López",
  "licencia": "ATPL-COL-004",
  "horasVuelo": 1200,
  "estado": "activo"
}
```

### Aviones
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/aviones` | Listar todos |
| GET | `/api/aviones/:id` | Obtener por ID |
| POST | `/api/aviones` | Crear avión |
| PUT | `/api/aviones/:id` | Actualizar avión |
| DELETE | `/api/aviones/:id` | Eliminar avión |

**Body POST/PUT Aviones:**
```json
{
  "modelo": "Boeing 787",
  "matricula": "HK-9999",
  "capacidadMaxima": 250,
  "fabricante": "Boeing"
}
```

### Asignaciones
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/asignaciones` | Listar todas |
| GET | `/api/asignaciones/:id` | Obtener por ID |
| POST | `/api/asignaciones` | Crear asignación |
| PUT | `/api/asignaciones/:id` | Actualizar asignación |
| DELETE | `/api/asignaciones/:id` | Eliminar asignación |

**Body POST/PUT Asignaciones:**
```json
{
  "idPiloto": 1,
  "idAvion": 2,
  "fechaVuelo": "2026-09-01",
  "rutaAsignada": "BOG-CTG"
}
```

---

## ✅ Validaciones Implementadas

### Capa de Services (Lógica de Negocio)
- **Pilotos:** nombre y licencia obligatorios, horasVuelo numéricas, estado activo/inactivo.
- **Aviones:** modelo, matrícula y fabricante obligatorios, capacidad numérica.
- **Asignaciones:** todos los campos obligatorios + **validación relacional**:
  - Verifica que el `idPiloto` exista en `pilots.json`.
  - Verifica que el `idAvion` exista en `airplanes.json`.
  - Verifica que el piloto esté en estado **activo**.

### Capa de Controllers (HTTP)
- Manejo de errores con `try/catch`.
- Códigos de respuesta apropiados: `200`, `201`, `400`, `404`, `500`.

---

## 🏗️ Flujo de Datos

```
Cliente HTTP
    ↓
Routes (solo define el endpoint)
    ↓
Controllers (extrae req.body/params, maneja res.status)
    ↓
Services (valida reglas de negocio, lanza errores)
    ↓
Models (lee/escribe archivos JSON con fs)
    ↓
pilots.json / airplanes.json / assignments.json
```

**Regla de oro:** Ni controllers ni services usan `fs` directamente. Solo los models acceden al sistema de archivos.

---

## 🧪 Pruebas con cURL

```bash
# Listar pilotos
curl http://localhost:3000/api/pilotos

# Crear un piloto
curl -X POST http://localhost:3000/api/pilotos   -H "Content-Type: application/json"   -d '{"nombre":"Pedro Gómez","licencia":"CPL-COL-005","horasVuelo":800,"estado":"activo"}'

# Crear asignación válida
curl -X POST http://localhost:3000/api/asignaciones   -H "Content-Type: application/json"   -d '{"idPiloto":1,"idAvion":2,"fechaVuelo":"2026-10-01","rutaAsignada":"BOG-SMR"}'

# Intentar asignación con piloto inexistente (debe fallar con 400)
curl -X POST http://localhost:3000/api/asignaciones   -H "Content-Type: application/json"   -d '{"idPiloto":99,"idAvion":2,"fechaVuelo":"2026-10-01","rutaAsignada":"BOG-SMR"}'
```
