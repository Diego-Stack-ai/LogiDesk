import sys
import unittest
from pathlib import Path


TOOLS_DIR = Path(__file__).resolve().parents[2] / "tools"
sys.path.insert(0, str(TOOLS_DIR))

from local_ingestion_lab_server import apply_delivery_point_identity_policy, build_onboarding_assessment, normalize_ingestion_context, safe_source_filename  # noqa: E402


class LocalIngestionLabContextTests(unittest.TestCase):
    def test_new_tenant_stays_local_draft_and_cannot_activate(self):
        assessment = build_onboarding_assessment(
            {"new_tenant": True}, "NUOVO", None, b"sample", {"P1": {}}, [], [], None, []
        )
        self.assertEqual(assessment["tenant_state"], "DRAFT_LOCAL")
        self.assertEqual(assessment["recommended_path"], "REUSE_PARSER_WITH_NEW_PROFILE")
        self.assertFalse(assessment["certified"])
        self.assertFalse(assessment["activation_allowed"])
        self.assertEqual(assessment["writes_performed"], 0)

    def test_source_filename_cannot_escape_local_session(self):
        self.assertEqual(safe_source_filename("../../Green Logistic.pdf"), "Green Logistic.pdf")

    def test_short_source_code_never_authorizes_master_save_or_geocoding(self):
        rows = apply_delivery_point_identity_policy(
            [{"document_code": "26VR0043328", "source_short_code": "bkn"}], "GREEN_LOGISTIC"
        )
        self.assertEqual(rows[0]["identity_status"], "MISSING_CONFIRMED_DELIVERY_POINT_CODE")
        self.assertFalse(rows[0]["master_save_allowed"])
        self.assertFalse(rows[0]["geocoding_allowed"])

    def test_confirmed_delivery_point_code_enables_next_review_stage(self):
        rows = apply_delivery_point_identity_policy(
            [{"confirmed_delivery_point_code": "GL-00042"}], "GREEN_LOGISTIC"
        )
        self.assertEqual(rows[0]["identity_status"], "CONFIRMED")
        self.assertTrue(rows[0]["master_save_allowed"])
        self.assertTrue(rows[0]["geocoding_allowed"])

    def test_requires_explicit_tenant_without_dnr_fallback(self):
        with self.assertRaisesRegex(ValueError, "Committente obbligatorio"):
            normalize_ingestion_context({})

    def test_keeps_source_channel_optional(self):
        self.assertEqual(
            normalize_ingestion_context({"tenant_id": "CATTEL"}),
            ("CATTEL", None),
        )

    def test_accepts_tenant_specific_source_channel(self):
        self.assertEqual(
            normalize_ingestion_context(
                {"tenant_id": "CATTEL", "source_channel": "excel_cattel"}
            ),
            ("CATTEL", "EXCEL_CATTEL"),
        )

    def test_reads_legacy_channel_without_inventing_one(self):
        self.assertEqual(
            normalize_ingestion_context({"tenant_id": "DNR", "channel": "latte"}),
            ("DNR", "LATTE"),
        )


if __name__ == "__main__":
    unittest.main()
