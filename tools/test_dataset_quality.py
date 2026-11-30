#!/usr/bin/env python3
"""Mutation tests run only on temporary copies. SPDX-License-Identifier: MIT."""
import csv
import json
import shutil
import tempfile
import unittest
from pathlib import Path
from check_dataset_quality import check

ROOT = Path(__file__).resolve().parent.parent


class QualityChecks(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.root = Path(self.temp.name)
        shutil.copytree(ROOT / 'data', self.root / 'data')
        self.json_path = self.root / 'data/scam_patterns_non_pii.json'
        self.data = json.loads(self.json_path.read_text(encoding='utf-8'))

    def tearDown(self):
        self.temp.cleanup()

    def save(self):
        self.json_path.write_text(json.dumps(self.data, ensure_ascii=False), encoding='utf-8')

    def test_current_dataset_passes(self):
        self.assertEqual(check(self.root), [])

    def test_repeated_category_identifier_fails(self):
        self.data['categories'].append(self.data['categories'][0].copy())
        self.save()
        self.assertTrue(any('[DUPLICATE_CATEGORY]' in e for e in check(self.root)))

    def test_category_without_examples_fails(self):
        new_category = self.data['categories'][0].copy()
        new_category['id'] = 'test_category_without_examples'
        self.data['categories'].append(new_category)
        self.save()
        self.assertTrue(any('[UNCOVERED_CATEGORY]' in e for e in check(self.root)))

    def test_case_and_whitespace_duplicate_phrase_fails(self):
        phrase = self.data['patterns'][0]['phrase']['en']
        self.data['patterns'][1]['phrase']['en'] = '  ' + phrase.upper() + '  '
        self.save()
        self.assertTrue(any('[DUPLICATE_PHRASE]' in e for e in check(self.root)))

    def test_csv_metadata_drift_fails(self):
        path = self.root / 'data/scam_patterns_non_pii.csv'
        with path.open(encoding='utf-8-sig', newline='') as fh:
            reader = csv.DictReader(fh)
            fields, rows = reader.fieldnames, list(reader)
        rows[0]['safe_response_en'] = 'Deliberately incorrect test value'
        with path.open('w', encoding='utf-8-sig', newline='') as fh:
            writer = csv.DictWriter(fh, fieldnames=fields)
            writer.writeheader()
            writer.writerows(rows)
        self.assertTrue(any('[CSV_VALUE]' in e for e in check(self.root)))


if __name__ == '__main__':
    unittest.main(verbosity=2)
