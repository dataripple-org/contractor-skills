#!/usr/bin/env python3
"""Generate examples/inputs/huge-pricebook.csv (30,005 rows, ~1.9 MB) for the huge-pricebook break-it case.

Not committed, so the installed plugin stays small. Deterministic (fixed seed).
Run: python3 scripts/make-huge-pricebook.py
"""
import random
from pathlib import Path


class PricebookGenerator:
    ITEMS = {
        "architectural shingles bundle": ("Roofing", "bundle", 34, 48), "3-tab shingles bundle": ("Roofing", "bundle", 27, 36),
        "synthetic underlayment roll": ("Roofing", "roll", 95, 160), "drip edge 10 ft": ("Roofing", "each", 9, 16),
        "ridge vent 4 ft": ("Roofing", "each", 14, 26), "pipe boot": ("Roofing", "each", 12, 28),
        "toilet two-piece": ("Plumbing", "each", 180, 420), "toilet install labor": ("Plumbing", "each", 160, 260),
        "wax ring kit": ("Plumbing", "each", 6, 14), "vanity faucet": ("Plumbing", "each", 70, 320),
        "supply line 12 in": ("Plumbing", "each", 7, 15), "vanity 36 in with top": ("Carpentry", "each", 380, 1200),
        "vanity 48 in with top": ("Carpentry", "each", 520, 1600), "vanity install labor": ("Carpentry", "each", 220, 380),
        "LVP plank": ("Flooring", "sq ft", 2.5, 6.5), "LVP install labor": ("Flooring", "sq ft", 2.0, 4.0),
        "floor tile demo": ("Flooring", "sq ft", 2.0, 4.5), "underlayment pad": ("Flooring", "sq ft", 0.4, 1.1),
        "bath exhaust fan": ("Electrical", "each", 60, 320), "exhaust fan replace labor": ("Electrical", "each", 150, 260),
        "interior paint gallon": ("Paint", "gallon", 32, 78), "primer gallon": ("Paint", "gallon", 22, 45),
        "paint labor": ("Paint", "sq ft", 1.2, 2.6), "dumpster 10 yd": ("Site", "each", 380, 520), "haul-off load": ("Site", "load", 180, 380),
    }
    BRANDS = ["Acme", "Bayline", "Crestco", "Dunmore", "Everpro", "Fairway", "Granite", "Harbor", "Ironwood", "Juniper", "Keystone", "Lakeside"]
    GRADE_POSITION = {"economy": 0.15, "standard": 0.5, "premium": 0.9}
    HOUSE_ROWS = [
        "HOUSE-001,Carpentry,vanity 36 in with top (HOUSE STANDARD),House,house,each,612.00",
        "HOUSE-002,Plumbing,toilet two-piece (HOUSE STANDARD),House,house,each,265.00",
        "HOUSE-003,Flooring,LVP plank (HOUSE STANDARD),House,house,sq ft,3.95",
        "HOUSE-004,Electrical,bath exhaust fan (HOUSE STANDARD),House,house,each,148.00",
        "HOUSE-005,Plumbing,vanity faucet (HOUSE STANDARD),House,house,each,129.00",
    ]

    def __init__(self, rows: int = 30000, seed: int = 11):
        self.rows = rows
        self.random = random.Random(seed)

    def write(self, path: Path):
        with open(path, "w") as f:
            f.write("sku,trade,item,brand,grade,unit,unit_cost\n")
            for i in range(self.rows):
                name = self.random.choice(list(self.ITEMS))
                trade, unit, low, high = self.ITEMS[name]
                grade = self.random.choice(list(self.GRADE_POSITION))
                brand = self.random.choice(self.BRANDS)
                price = (low + (high - low) * self.GRADE_POSITION[grade]) * self.random.uniform(0.92, 1.08)
                f.write(f"SKU{i:06d},{trade},{name},{brand},{grade},{unit},{price:.2f}\n")
            for row in self.HOUSE_ROWS:
                f.write(row + "\n")


if __name__ == "__main__":
    out = Path(__file__).resolve().parent.parent / "examples" / "inputs" / "huge-pricebook.csv"
    PricebookGenerator().write(out)
    print(f"wrote {out}")
