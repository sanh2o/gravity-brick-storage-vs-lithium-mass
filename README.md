# Gravity Bricks vs. Lithium Mass

**Question:** How many tonnes of concrete lifted 100 metres does it take to match a single Tesla Model 3 battery (75 kWh)?

> Exact potential energy E = m·g·h·η proving why 75 kWh requires ~312 tonnes lifted 100 m (vs. ~0.45 t for LFP lithium!).

Part of the open-calculation Tier 3 series (`#354`, `Energy exotics & grid underbelly`). Parent scaffold: `ManufacturingEnergy`.

## Live site (once published)
- GitHub Pages: `https://sanh2o.github.io/gravity-brick-storage-vs-lithium-mass/`
- Interactive calculator: `calculator.html`
- Equations, sources & limits: `methods.html`
- Deterministic outputs: `results/RESULTS.md` and `results/results.csv`

## Reproduce locally
```bash
python3 scripts/build_data.py
node --test tests/*.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

## What This Calculation Cannot Say
- Ignores crane/hoist steel structure mass and land footprint around the tower.

## License
MIT License — see `LICENSE`. Zero LLM calls in the calculation pipeline.
