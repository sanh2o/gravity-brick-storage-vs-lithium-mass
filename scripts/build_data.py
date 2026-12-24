#!/usr/bin/env python3
"""Generate web/data/study.json for gravity-brick-storage-vs-lithium-mass."""
import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "data" / "study.json"
PAYLOAD = {
  "schema": "gravity-brick-v1",
  "media": [
    {
      "id": "grav_100",
      "label": "Gravity block @ 100 m lift",
      "wh_kg": 0.272
    },
    {
      "id": "pumped_500",
      "label": "Pumped hydro @ 500 m head",
      "wh_kg": 1.36
    },
    {
      "id": "lead_acid",
      "label": "Lead-acid car battery",
      "wh_kg": 38
    },
    {
      "id": "lfp_pack",
      "label": "LFP EV battery pack",
      "wh_kg": 165
    },
    {
      "id": "diesel",
      "label": "Diesel fuel (chemical)",
      "wh_kg": 12700
    }
  ]
}


def main() -> None:
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(PAYLOAD, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"Wrote {OUT.name} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
