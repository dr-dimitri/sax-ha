"""Fixtures for SAX Power tests."""

from __future__ import annotations

from pathlib import Path

import pytest


def pytest_xdist_auto_num_workers(config: pytest.Config) -> int | None:
    """Avoid starting idle workers for a single file or test with loadfile."""
    if len(config.args) == 1 and config.args[0].partition("::")[0].endswith(".py"):
        return 0
    return None


@pytest.fixture
def hass_config_dir(tmp_path: Path) -> str:
    """Isolate real HA storage writes from other tests and the source tree."""
    return str(tmp_path)


@pytest.fixture(autouse=True)
def auto_enable_custom_integrations(enable_custom_integrations):
    """Enable loading of custom_components in every test."""
    yield
