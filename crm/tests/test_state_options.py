# Copyright (c) 2026, Frappe Technologies Pvt. Ltd. and contributors
# For license information, please see license.txt

from unittest.mock import patch

from frappe.tests.utils import FrappeTestCase

from crm.www.crm import US_STATES, get_boot, get_state_options


class TestStateOptions(FrappeTestCase):
	def test_us_states(self):
		states = get_state_options()["United States"]
		self.assertEqual(len(states), 51)  # 50 states + District of Columbia
		self.assertIn("New York", states)
		self.assertEqual(states, list(US_STATES))

	def test_boot_includes_state_options(self):
		self.assertIn("United States", get_boot()["state_options"])

	def test_boot_reports_no_insights_when_app_lookup_fails(self):
		with patch("crm.www.crm.get_installed_apps", side_effect=Exception("boot context")):
			boot = get_boot()
		self.assertFalse(boot["is_insights_installed"])
