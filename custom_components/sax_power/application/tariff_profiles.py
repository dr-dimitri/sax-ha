"""Preserve inactive dashboard tariff profiles without changing stored price units."""

from __future__ import annotations

from collections.abc import Mapping
from copy import deepcopy
from typing import Any

from ..const import (
    CONF_ALL_LOW_TARIFFS_CHARGE_ENABLED,
    CONF_BRIDGE_CHARGE_ENABLED,
    CONF_DASHBOARD_TARIFF_PROFILES,
    CONF_ECONOMICS_FEED_IN_PRICE,
    CONF_ECONOMICS_TARIFF_TYPE,
    CONF_ECONOMICS_TOU_BASE_PRICE,
    CONF_FIXED_TIME_CHARGE_ENABLED,
    CONF_INTERNAL_PV_FORECAST,
    CONF_PRICE_ATTRIBUTE,
    CONF_PRICE_SENSOR,
    CONF_PRICE_UNIT,
    CONF_PV_FORECAST_FACTOR,
    CONF_PV_FORECAST_SENSOR,
    CONF_TOU_STORAGE_CHARGING,
    ECONOMICS_OPTION_KEYS,
    ECONOMICS_TOU_WINDOW_KEYS,
)
from ..domain.tariff import TariffType

TARIFF_PROFILE_KEYS: dict[str, tuple[str, ...]] = {
    TariffType.TIME_OF_USE.value: (
        CONF_ECONOMICS_FEED_IN_PRICE,
        CONF_ECONOMICS_TOU_BASE_PRICE,
        *ECONOMICS_TOU_WINDOW_KEYS,
        CONF_PV_FORECAST_SENSOR,
        CONF_BRIDGE_CHARGE_ENABLED,
        CONF_ALL_LOW_TARIFFS_CHARGE_ENABLED,
        CONF_TOU_STORAGE_CHARGING,
    ),
    TariffType.DYNAMIC.value: (
        CONF_ECONOMICS_FEED_IN_PRICE,
        CONF_PRICE_SENSOR,
        CONF_PRICE_ATTRIBUTE,
        CONF_PRICE_UNIT,
        CONF_PV_FORECAST_SENSOR,
        CONF_PV_FORECAST_FACTOR,
    ),
}


def bridge_charge_selected(options: Mapping[str, Any]) -> bool:
    """An inactive TOU preset can coexist with the global fixed start time."""
    return (
        options.get(CONF_BRIDGE_CHARGE_ENABLED) is True
        and options.get(CONF_FIXED_TIME_CHARGE_ENABLED) is not True
        and options.get(CONF_ALL_LOW_TARIFFS_CHARGE_ENABLED) is not True
    )


def charge_start_threshold_applies(options: Mapping[str, Any]) -> bool:
    """REQ-TIMED-SOC-CHARGE: only threshold-based charging uses the saved pair."""
    return not (
        options.get(CONF_FIXED_TIME_CHARGE_ENABLED) is True
        or bridge_charge_selected(options)
        or (
            options.get(CONF_ECONOMICS_TARIFF_TYPE) == TariffType.TIME_OF_USE
            and options.get(CONF_ALL_LOW_TARIFFS_CHARGE_ENABLED) is True
        )
    )


def bridge_configuration_error(options: Mapping[str, Any]) -> str | None:
    """REQ-BRIDGE-CHARGE: an enabled bridge must retain its configured source."""
    if not bridge_charge_selected(options):
        return None
    if options.get(CONF_INTERNAL_PV_FORECAST) is not True and not options.get(
        CONF_PV_FORECAST_SENSOR
    ):
        return "bridge_pv_start_required"
    if options.get(CONF_ECONOMICS_TARIFF_TYPE) != TariffType.TIME_OF_USE:
        return "bridge_tariff_required"
    return None


def tariff_profiles_from_options(
    options: Mapping[str, Any],
) -> dict[str, dict[str, Any]]:
    """Active flat options always supersede their saved inactive snapshot."""
    stored = options.get(CONF_DASHBOARD_TARIFF_PROFILES)
    profiles: dict[str, dict[str, Any]] = {}
    for tariff_type, keys in TARIFF_PROFILE_KEYS.items():
        source = stored.get(tariff_type, {}) if isinstance(stored, Mapping) else {}
        profiles[tariff_type] = {
            key: deepcopy(source[key])
            for key in keys
            if isinstance(source, Mapping) and key in source
        }
    active = options.get(CONF_ECONOMICS_TARIFF_TYPE)
    if active in TARIFF_PROFILE_KEYS:
        profiles[active] = {
            key: deepcopy(options[key])
            for key in TARIFF_PROFILE_KEYS[active]
            if key in options
        }
    if not profiles[TariffType.DYNAMIC.value]:
        # Legacy price sources can exist alongside any economics tariff type.
        profiles[TariffType.DYNAMIC.value] = {
            key: deepcopy(options[key])
            for key in TARIFF_PROFILE_KEYS[TariffType.DYNAMIC.value]
            if key != CONF_ECONOMICS_FEED_IN_PRICE and key in options
            # REQ-PV-FORECAST: the PV start source need not predict tomorrow.
            and not (
                key == CONF_PV_FORECAST_SENSOR and active == TariffType.TIME_OF_USE
            )
        }
    return profiles


def options_for_tariff(
    options: Mapping[str, Any],
    tariff_type: str,
    profile: Mapping[str, Any] | None = None,
) -> dict[str, Any]:
    """Activate one preserved profile while retaining unrelated integration options."""
    profiles = tariff_profiles_from_options(options)
    if tariff_type not in TARIFF_PROFILE_KEYS:
        raise ValueError("Unsupported dashboard tariff")
    if profile is not None:
        profiles[tariff_type] = {
            key: deepcopy(profile[key])
            for key in TARIFF_PROFILE_KEYS[tariff_type]
            if key in profile
        }
    managed = {
        *ECONOMICS_OPTION_KEYS,
        *(key for keys in TARIFF_PROFILE_KEYS.values() for key in keys),
    }
    result = {key: value for key, value in options.items() if key not in managed}
    result.update(profiles[tariff_type])
    result[CONF_ECONOMICS_TARIFF_TYPE] = tariff_type
    result[CONF_DASHBOARD_TARIFF_PROFILES] = profiles
    if tariff_type != TariffType.TIME_OF_USE:
        result[CONF_BRIDGE_CHARGE_ENABLED] = False
    return result
