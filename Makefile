DEV_COMPOSE=docker-compose

# ⚠️ IMPORTANTE: TODO se ejecuta en Docker. NUNCA ejecutar comandos Python/pip/alembic directamente en local.
# Ver doc/dev/DOCKER_ONLY.md para más detalles.

.PHONY: dev backend frontend logs migrate clean rebuild db-shell list-modules test test-unit test-integration test-modules

dev:
	find . -name "._*" -exec rm {} \;
	$(DEV_COMPOSE) up

dev-build:
	find . -name "._*" -exec rm {} \;
	$(DEV_COMPOSE) up --build

backend:
	$(DEV_COMPOSE) up --build backend

frontend:
	$(DEV_COMPOSE) up --build frontend

logs:
	$(DEV_COMPOSE) logs -f

migrate:
	$(DEV_COMPOSE) run --rm backend alembic upgrade head

clean:
	$(DEV_COMPOSE) down -v

rebuild:
	$(DEV_COMPOSE) down -v
	$(DEV_COMPOSE) up --build

db-shell:
	$(DEV_COMPOSE) exec db psql -U dominia_user -d dominia_db

list-modules:
	@$(DEV_COMPOSE) exec backend python -c "from app.core.module_loader import discover_modules; print(discover_modules())"

test:
	find . -name "._*" -exec rm {} \;
	$(DEV_COMPOSE) run --rm backend pytest tests/ -v

test-unit:
	find . -name "._*" -exec rm {} \;
	$(DEV_COMPOSE) run --rm backend pytest tests/core/ -v

test-integration:
	find . -name "._*" -exec rm {} \;
	$(DEV_COMPOSE) run --rm backend pytest tests/integration/ -v

test-coverage:
	find . -name "._*" -exec rm {} \;
	$(DEV_COMPOSE) run --rm backend pytest tests/ --cov=app --cov-report=html --cov-report=term

test-modules:
	find . -name "._*" -exec rm {} \;
	$(DEV_COMPOSE) run --rm backend python -c "from app.db.session import SessionLocal; from app.core.module_loader import list_modules_status; db=SessionLocal(); mods=[m['name'] for m in list_modules_status(db=db) if m.get('status')=='active']; db.close(); paths=' '.join([f'tests/modules/{m}' for m in mods]); print(paths); import os, subprocess; os.execvp('pytest', ['pytest'] + (paths.split() if paths else []))"

down:
	$(DEV_COMPOSE) down
