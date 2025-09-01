# Makefile

# Usage

# make dev         # for development with hot reload
# make prod        # for production build
# make logs        # tail logs
# make dev-stop    # stop all dev services

# === Dev Commands ===
dev:
	docker-compose up --build

dev-stop:
	docker-compose down

dev-restart:
	docker-compose down && docker-compose up --build

# === Production Commands ===
prod:
	docker-compose -f docker-compose.yml -f docker-compose.prod.yml up --build

prod-stop:
	docker-compose -f docker-compose.yml -f docker-compose.prod.yml down

# === Utilities ===
logs:
	docker-compose logs -f --tail=100

rebuild:
	docker-compose build --no-cache