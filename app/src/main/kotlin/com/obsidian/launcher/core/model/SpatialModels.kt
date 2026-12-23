package com.obsidian.launcher.core.model

import androidx.compose.runtime.Immutable

@Immutable
data class ShelfGroup(
    val id: Long,
    val title: String,
    val sortOrder: Int,
    val itemIds: List<Long>,
    val pageId: Int = 1
)

@Immutable
enum class WizScenePreset(val sceneId: Int, val label: String) {
    COZY(6, "Cozy"),
    DAYLIGHT(12, "Daylight")
}

@Immutable
data class WizZoneOption(
    val id: String,
    val label: String
)

@Immutable
data class WizRoomState(
    val roomId: Int,
    val name: String,
    val bulbIps: List<String>,
    val isOn: Boolean,
    val dimming: Int,
    val activeSceneId: Int? = null,
    val bulbMacByIp: Map<String, String> = emptyMap(),
    val onBulbIps: Set<String> = emptySet(),
    val zones: List<WizZoneOption> = emptyList(),
    val activeZoneId: String? = null
) {
    val hasZones: Boolean get() = zones.isNotEmpty()
    val activeZoneLabel: String? get() = zones.firstOrNull { it.id == activeZoneId }?.label
}

@Immutable
data class WizHubState(
    val isOnHomeWifi: Boolean = false,
    val isScanning: Boolean = false,
    val hasSyncedLive: Boolean = false,
    val hasAttemptedSync: Boolean = false,
    val rooms: List<WizRoomState> = emptyList()
)
