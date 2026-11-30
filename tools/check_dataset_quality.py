#!/usr/bin/env python3
"""Additional taxonomy checks. SPDX-License-Identifier: MIT

Run from the repository: python3 tools/check_dataset_quality.py
No third-party packages and no writes to project data.
"""
import argparse
import csv
import json
import sys
import unicodedata
from pathlib import Path

COLUMNS = ['id', 'category', 'category_en', 'channel', 'asks_for', 'red_flags',
           'phrase_kk', 'phrase_ru', 'phrase_en', 'safe_response_en']


def check(root):
    errors = []
    try:
        data = json.loads((root / 'data/scam_patterns_non_pii.json').read_text(encoding='utf-8'))
        categories = data['categories']
        patterns = data['patterns']
        ids = [c['id'] for c in categories]
        if len(ids) != len(set(ids)):
            errors.append('[DUPLICATE_CATEGORY] Category identifiers must be unique.')
        cats = {c['id']: c for c in categories}
        used = {p['category'] for p in patterns}
        for category in sorted(set(ids) - used):
            errors.append('[UNCOVERED_CATEGORY] No illustrative pattern for ' + category)
        for lang in ('kk', 'ru', 'en'):
            seen = {}
            for pattern in patterns:
                phrase = unicodedata.normalize('NFC', pattern['phrase'][lang])
                normalized = ' '.join(phrase.casefold().split())
                if normalized in seen:
                    errors.append('[DUPLICATE_PHRASE] ' + lang + ': ' + seen[normalized] + ' / ' + pattern['id'])
                seen[normalized] = pattern['id']
        expected = []
        for p in patterns:
            c = cats[p['category']]
            values = [p['id'], p['category'], c['name']['en'], '|'.join(p['channel']),
                      '|'.join(p['asks_for']), '|'.join(p['red_flags']),
                      p['phrase']['kk'], p['phrase']['ru'], p['phrase']['en'], c['safe_response']['en']]
            expected.append(dict(zip(COLUMNS, values)))
        with (root / 'data/scam_patterns_non_pii.csv').open(encoding='utf-8-sig', newline='') as fh:
            reader = csv.DictReader(fh)
            if reader.fieldnames != COLUMNS:
                errors.append('[CSV_HEADER] Unexpected column names/order.')
            actual = list(reader)
        if len(actual) != len(expected):
            errors.append('[CSV_ROWS] CSV row count differs from JSON.')
        for row_index, (a, b) in enumerate(zip(actual, expected), start=2):
            for column in COLUMNS:
                if a.get(column) != b[column]:
                    errors.append(f'[CSV_VALUE] Row {row_index}, {column}: CSV differs from JSON.')
    except (OSError, ValueError, KeyError, TypeError) as exc:
        errors.append('[INPUT] ' + str(exc))
    return errors


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--root', type=Path, default=Path(__file__).resolve().parent.parent)
    args = parser.parse_args()
    errors = check(args.root)
    if errors:
        print('\n'.join(errors))
        return 1
    print('OK: category coverage, normalized phrase uniqueness and every CSV column match.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
