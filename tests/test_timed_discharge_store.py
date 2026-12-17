"""REQ-TIMED-SOC-CHARGE: persistence of confirmed timed-charge protection."""

from datetime import UTC, datetime
from unittest.mock import AsyncMock
from zoneinfo import ZoneInfo

import pytest
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError

from custom_components.sax_power.application.timed_discharge import (
    DYNAMIC_SOURCE,
    TimedDischargeState,
)
from custom_components.sax_power.infrastructure.timed_discharge_store import (
    TimedDischargeStateStore,
)


async def test_store_round_trip_normalizes_utc_and_isolates_entries(
    hass: HomeAssistant,
) -> None:
    state = TimedDischargeState(
        expires_at=datetime(2026, 9, 5, 4, tzinfo=ZoneInfo("Europe/Berlin"))
    )

    await TimedDischargeStateStore(hass, "first").async_save(state)

    assert await TimedDischargeStateStore(hass, "first").async_load() == (
        TimedDischargeState(expires_at=datetime(2026, 9, 5, 2, tzinfo=UTC))
    )
    assert await TimedDischargeStateStore(hass, "second").async_load() is None


async def test_released_protection_is_removed_from_storage(hass: HomeAssistant) -> None:
    store = TimedDischargeStateStore(hass, "released")
    await store.async_save(
        TimedDischargeState(expires_at=datetime(2026, 9, 5, 2, tzinfo=UTC))
    )

    await store.async_save(None)

    assert await TimedDischargeStateStore(hass, "released").async_load() is None


@pytest.mark.parametrize(
    "raw",
    [
        {},
        [],
        "invalid",
        1,
        True,
        {"expires_at": None},
        {"expires_at": True},
        {"expires_at": 123},
        {"expires_at": []},
        {"expires_at": "2026-09-05T02:00:00"},
        {"expires_at": "2026-09-05"},
        {"expires_at": "not a timestamp"},
        {"expires_at": "0001-01-01T00:00:00+01:00"},
    ],
)
async def test_corrupt_state_never_invents_or_rewrites_protection(
    hass: HomeAssistant, raw: object
) -> None:
    store = TimedDischargeStateStore(hass, "corrupt")
    store._store.async_load = AsyncMock(return_value=raw)
    store._store.async_save = AsyncMock()
    store._store.async_remove = AsyncMock()

    assert await store.async_load() is None
    store._store.async_save.assert_not_called()
    store._store.async_remove.assert_not_called()


@pytest.mark.parametrize(
    "error", [HomeAssistantError(), NotImplementedError(), OSError(), ValueError()]
)
async def test_unreadable_state_does_not_create_protection_or_write_back(
    hass: HomeAssistant, error: Exception
) -> None:
    store = TimedDischargeStateStore(hass, "unreadable")
    store._store.async_load = AsyncMock(side_effect=error)
    store._store.async_save = AsyncMock()
    store._store.async_remove = AsyncMock()

    assert await store.async_load() is None
    store._store.async_save.assert_not_called()
    store._store.async_remove.assert_not_called()


@pytest.mark.parametrize("timestamp", [datetime(2026, 9, 5, 2), "invalid", None])
async def test_save_rejects_invalid_expiry_without_mutating_storage(
    hass: HomeAssistant, timestamp: object
) -> None:
    store = TimedDischargeStateStore(hass, "invalid_expiry")
    store._store.async_save = AsyncMock()
    store._store.async_remove = AsyncMock()

    with pytest.raises(ValueError):
        await store.async_save(TimedDischargeState(expires_at=timestamp))

    store._store.async_save.assert_not_called()
    store._store.async_remove.assert_not_called()


async def test_loading_keeps_absolute_expiry_for_coordinator_validation(
    hass: HomeAssistant,
) -> None:
    """Restoring must never recalculate or extend an already elapsed window."""
    expired = TimedDischargeState(expires_at=datetime(2020, 1, 1, tzinfo=UTC))
    store = TimedDischargeStateStore(hass, "expired")
    await store.async_save(expired)

    assert await TimedDischargeStateStore(hass, "expired").async_load() == expired


async def test_tariff_source_survives_round_trip_without_extending_expiry(
    hass: HomeAssistant,
) -> None:
    """REQ-TIME-OF-USE-CHARGE-SOURCE: Schutz bleibt an die bestätigte Phase gebunden."""
    source = "0123456789abcdef" * 4
    expiry = datetime(2026, 10, 25, 6, tzinfo=ZoneInfo("Europe/Berlin"))
    store = TimedDischargeStateStore(hass, "tariff")

    await store.async_save(TimedDischargeState(expiry, source))

    assert await TimedDischargeStateStore(hass, "tariff").async_load() == (
        TimedDischargeState(expiry.astimezone(UTC), source)
    )
    assert (await store._store.async_load())["source"] == source


@pytest.mark.parametrize("explicit_null", [False, True])
async def test_legacy_protection_without_source_remains_restorable(
    hass: HomeAssistant, explicit_null: bool
) -> None:
    raw = {"expires_at": "2026-09-15T06:00:00+02:00"}
    if explicit_null:
        raw["source"] = None
    store = TimedDischargeStateStore(hass, "legacy")
    store._store.async_load = AsyncMock(return_value=raw)

    assert await store.async_load() == TimedDischargeState(
        datetime(2026, 9, 15, 4, tzinfo=UTC), None
    )


@pytest.mark.parametrize(
    ("source", "target"),
    [
        (None, 90),
        ("a" * 64, 90),
        (DYNAMIC_SOURCE, -1),
        (DYNAMIC_SOURCE, 101),
        (DYNAMIC_SOURCE, True),
        (DYNAMIC_SOURCE, "90"),
    ],
)
async def test_invalid_price_target_cannot_be_saved_or_restored(
    hass: HomeAssistant, source: str | None, target: object
) -> None:
    store = TimedDischargeStateStore(hass, "invalid_target")
    expiry = datetime(2026, 9, 15, 4, tzinfo=UTC)
    store._store.async_load = AsyncMock(
        return_value={
            "expires_at": expiry.isoformat(),
            "source": source,
            "completed_target_soc": target,
        }
    )
    store._store.async_save = AsyncMock()
    assert await store.async_load() is None
    with pytest.raises(ValueError, match="Preis-Ladeziel"):
        await store.async_save(TimedDischargeState(expiry, source, target))
    store._store.async_save.assert_not_called()


@pytest.mark.parametrize(
    "source", ["", "a" * 63, "a" * 65, "A" * 64, "g" * 64, True, 1, []]
)
async def test_invalid_tariff_source_neither_restores_nor_writes_protection(
    hass: HomeAssistant, source: object
) -> None:
    store = TimedDischargeStateStore(hass, "invalid_source")
    store._store.async_load = AsyncMock(
        return_value={
            "expires_at": "2026-09-15T06:00:00+02:00",
            "source": source,
        }
    )
    store._store.async_save = AsyncMock()
    store._store.async_remove = AsyncMock()

    assert await store.async_load() is None
    with pytest.raises(ValueError, match="Tarifidentität"):
        await store.async_save(
            TimedDischargeState(datetime(2026, 9, 15, 4, tzinfo=UTC), source)
        )
    store._store.async_save.assert_not_called()
    store._store.async_remove.assert_not_called()
