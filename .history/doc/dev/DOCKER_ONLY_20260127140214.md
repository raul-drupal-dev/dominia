# Política de Desarrollo: Solo Docker

## Regla de Oro

🚨 **TODO SE EJECUTA EN CONTENEDORES DOCKER. NUNCA EN LOCAL.** 🚨

Este documento establece el principio fundamental del proyecto DominiA.

---

## Rationale

1. **Consistencia**: Todos los desarrolladores usan el mismo entorno exacto
2. **Reproducibilidad**: Los bugs se reproducen igual en todos los entornos
3. **Aislamiento**: No contaminar el sistema host con dependencias
4. **Deployment**: Producción usa contenedores, desarrollo debe coincidir
5. **Onboarding**: Nuevo desarrollador solo necesita Docker instalado

---

## Qué NO Hacer ❌

### Backend/Python

```bash
# ❌ NO HACER ESTO
python app/main.py
pip install paquete
pytest tests/
alembic upgrade head
python -c "import x"
```

### Base de datos

```bash
# ❌ NO HACER ESTO
psql -U postgres
createdb dominia_db
pg_dump dominia_db
```

---

## Qué SÍ Hacer ✅

### Backend/Python

```bash
# ✅ HACER ESTO
docker-compose run --rm backend python app/main.py
docker-compose run --rm backend pip install paquete
docker-compose run --rm backend pytest tests/
docker-compose run --rm backend alembic upgrade head
docker-compose run --rm backend python -c "import x"
```

### Base de datos

```bash
# ✅ HACER ESTO
docker-compose exec db psql -U dominia_user -d dominia_db
docker-compose exec db createdb -U dominia_user nueva_db
docker-compose exec db pg_dump -U dominia_user dominia_db
```

---

## Excepciones

Las únicas operaciones permitidas en local:

1. **Editar archivos** (obvio)
2. **Git operations**: `git commit`, `git push`, etc.
3. **Docker commands**: `docker-compose`, `docker ps`, etc.
4. **Makefile targets**: `make dev`, `make logs`, etc. (que internamente usan docker-compose)

Todo lo demás → Docker.

---

## Comandos Comunes Traducidos

| Tarea            | ❌ Local               | ✅ Docker                                                                     |
| ---------------- | ---------------------- | ----------------------------------------------------------------------------- |
| Arrancar backend | `uvicorn app.main:app` | `make dev` o `docker-compose up backend`                                      |
| Instalar paquete | `pip install requests` | `docker-compose run --rm backend pip install requests`                        |
| Tests            | `pytest`               | `docker-compose run --rm backend pytest`                                      |
| Shell Python     | `python`               | `docker-compose run --rm backend python`                                      |
| Migración        | `alembic upgrade head` | `make migrate` o `docker-compose run --rm backend alembic upgrade head`       |
| Shell de BD      | `psql postgres`        | `make db-shell` o `docker-compose exec db psql -U dominia_user -d dominia_db` |
| Ver tablas       | `psql -c "\\dt"`       | `docker-compose exec db psql -U dominia_user -d dominia_db -c "\\dt"`         |

---

## Flujo Típico de Desarrollo

### Sesión de trabajo

```bash
# 1. Arrancar servicios
make dev

# 2. En otra terminal, ver logs
make logs

# 3. Hacer cambios en código (en editor local)

# 4. Probar endpoint (hot reload automático)
curl http://localhost:8000/api/v1/health

# 5. Si agregaste dependencia, rebuild
docker-compose down
# agregar a requirements.txt
docker-compose up --build

# 6. Ejecutar tests
docker-compose run --rm backend pytest tests/ -v

# 7. Crear migración (si cambios en modelos)
docker-compose run --rm backend alembic revision --autogenerate -m "descripcion"

# 8. Aplicar migración
make migrate

# 9. Al terminar
docker-compose down
```

---

## Debugging

### Ver qué está corriendo

```bash
docker ps
```

### Logs de un servicio específico

```bash
docker-compose logs -f backend
docker-compose logs -f db
```

### Shell interactivo dentro del contenedor

```bash
# Backend
docker-compose exec backend bash

# Base de datos
docker-compose exec db bash
```

### Verificar variables de entorno

```bash
docker-compose exec backend env
```

---

## Integración con IDEs

### VS Code

Usar extensión "Remote - Containers" para desarrollar dentro del contenedor:

1. Instalar extensión
2. `Cmd+Shift+P` → "Remote-Containers: Attach to Running Container"
3. Seleccionar `dominia-backend-1`
4. El editor ahora ejecuta dentro del contenedor

### PyCharm

Configurar Python Interpreter como Docker Compose:

1. Settings → Project → Python Interpreter
2. Add Interpreter → Docker Compose
3. Seleccionar `docker-compose.yml` y servicio `backend`

---

## Beneficios en Producción

Al usar Docker en desarrollo:

- Mismo Dockerfile se usa en staging/producción
- Dependencias idénticas (mismo requirements.txt)
- Variables de entorno funcionan igual
- Debugging de issues de producción es más fácil

---

## Enforcement

Para asegurar que se sigue esta política:

1. **README.md** tiene advertencia clara al inicio
2. **Makefile** provee todos los comandos necesarios
3. **No commitear** `venv/`, `.python-version`, etc.
4. **Code reviews** rechazan instrucciones con comandos locales
5. **Documentación** solo muestra comandos Docker

---

## Preguntas Frecuentes

### ¿Y si necesito debugger interactivo?

```bash
# Agregar breakpoint en código con pdb
import pdb; pdb.set_trace()

# Arrancar con stdin/stdout conectados
docker-compose run --rm --service-ports backend python -m pdb app/main.py
```

O usar VS Code Remote Containers para debugging gráfico.

### ¿Cómo instalo un paquete nuevo?

```bash
# 1. Instalarlo en contenedor para probar
docker-compose run --rm backend pip install nuevo-paquete

# 2. Si funciona, agregarlo a requirements.txt
echo "nuevo-paquete==1.2.3" >> backend/requirements.txt

# 3. Rebuild
docker-compose up --build backend
```

### ¿Y si el contenedor está roto?

```bash
make clean    # Elimina todo
make rebuild  # Reconstruye desde cero
```

### ¿Puedo usar otro sistema operativo?

Sí, Docker funciona igual en Mac, Linux y Windows (con WSL2).

---

## Violaciones Comunes

Si encuentras esto en PRs o documentación, **rechazar**:

```bash
# ❌ PROHIBIDO
pip install -r requirements.txt
python app/main.py
pytest
alembic upgrade head
psql dominia_db
source venv/bin/activate
python3 -m venv venv
```

Siempre debe ser:

```bash
# ✅ CORRECTO
docker-compose run --rm backend pip install -r requirements.txt
make dev
docker-compose run --rm backend pytest
make migrate
make db-shell
# (no hay venv en este proyecto)
```

---

**Última actualización**: 27 de enero de 2026  
**Política válida para**: Todas las fases del proyecto (desarrollo, testing, staging, producción)
