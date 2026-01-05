include .env
export

APP_NAME = city-directory-test
APP_NETWORK = city-directory-test-default

COMPOSE = docker compose -p $(APP_NAME) -f docker/docker-compose.yaml

setup:
	-docker network create $(APP_NETWORK);
	make build
	make up
teardown:
	-$(COMPOSE) down --volumes
	-docker network rm $(APP_NETWORK);
build:
	$(COMPOSE) build
up:
	$(COMPOSE) up -d
down:
	$(COMPOSE) down
shell-postgre:
	$(COMPOSE) exec -it postgres bash