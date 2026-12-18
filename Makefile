.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1761 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1761 demo
grafico:
	./bin/ara1761 grafico > assets/grafico.svg
serve:
	./bin/ara1761 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1761 grafico > /tmp/ara1761-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1761-grafico-check.svg
	./bin/ara1761 demo > /dev/null
	./bin/ara1761 plan exemplo/rounds.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
