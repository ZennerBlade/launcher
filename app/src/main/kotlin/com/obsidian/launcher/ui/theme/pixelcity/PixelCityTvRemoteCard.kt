package com.obsidian.launcher.ui.theme.pixelcity

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.lerp
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.obsidian.launcher.core.smarthome.SamsungTvKey
import com.obsidian.launcher.core.smarthome.SamsungTvState
import com.obsidian.launcher.ui.components.ObsidianSpatialCard

private val RemoteInk = Color(0xFF060912)
private val RemoteDeckBg = Color(0xFF0A0F1F)
private val RemoteKeyTop = Color(0xFF1D2847)
private val RemoteKeyBottom = Color(0xFF12192E)
private val RemoteKeyPressedTop = Color(0xFF3E3522)
private val RemoteKeyPressedBottom = Color(0xFF261F12)
private val RemoteBorder = Color(0xFF4F6496)
private val RemoteGold = Color(0xFFF2BA5A)
private val RemoteGoldHi = Color(0xFFFFE293)
private val RemoteCream = Color(0xFFF4ECD8)
private val RemoteMuted = Color(0xFF9AA8CC)
private val RemoteEmerald = Color(0xFF5FD196)
private val RemoteEmeraldSoft = Color(0xFFA8F0C4)
private val RemoteCrimson = Color(0xFFE84B59)
private val RemoteCrimsonSoft = Color(0xFFFF9EA6)
private val RemoteCyan = Color(0xFF8CE2FF)
private val RemoteCyanSoft = Color(0xFFC7F2FF)

/**
 * Nocturne 8-Bit Pixel-Art Hardware TV Remote Deck for Samsung Smart TVs (`65" OLED`).
 * Replaces the unstyled hosted SmartThings widget ONLY inside Nocturne 8-Bit with a crisp
 * retro hardware remote featuring a GameBoy D-Pad, vertical VOL/CH rockers, power switchplate,
 * and live pairing/status LED.
 */
@Composable
fun PixelCitySamsungTvCard(
    state: SamsungTvState,
    onSendKey: (SamsungTvKey) -> Unit,
    onRefresh: () -> Unit,
    onOpenSmartThings: () -> Unit,
    headerModifier: Modifier = Modifier,
    modifier: Modifier = Modifier
) {
    val haptic = LocalHapticFeedback.current
    val isTvOn = state.isOnline && state.powerState.equals("on", ignoreCase = true)

    fun fire(key: SamsungTvKey, strong: Boolean = false) {
        haptic.performHapticFeedback(
            if (strong) HapticFeedbackType.LongPress else HapticFeedbackType.TextHandleMove
        )
        onSendKey(key)
    }

    val statusText: String
    val statusColor: Color
    val statusSoft: Color
    when {
        state.lastFeedback != null -> {
            statusText = state.lastFeedback
            statusColor = RemoteGold
            statusSoft = RemoteGoldHi
        }
        state.isDiscovering -> {
            statusText = "SCAN"
            statusColor = RemoteCyan
            statusSoft = RemoteCyanSoft
        }
        !state.isOnHomeWifi -> {
            statusText = "NO WI-FI"
            statusColor = RemoteMuted
            statusSoft = RemoteCream
        }
        state.pairingRequired -> {
            statusText = "ALLOW ON TV"
            statusColor = RemoteGold
            statusSoft = RemoteGoldHi
        }
        isTvOn -> {
            statusText = "ON"
            statusColor = RemoteEmerald
            statusSoft = RemoteEmeraldSoft
        }
        state.isOnline || state.powerState.equals("standby", ignoreCase = true) -> {
            statusText = "STANDBY"
            statusColor = RemoteMuted
            statusSoft = RemoteCream
        }
        else -> {
            statusText = "OFFLINE"
            statusColor = RemoteCrimson
            statusSoft = RemoteCrimsonSoft
        }
    }

    ObsidianSpatialCard(
        modifier = modifier.fillMaxWidth(),
        cornerRadius = 8.dp,
        stackedOnGlass = true
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 14.dp, vertical = 12.dp),
            verticalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            // Card Header (drag-reorderable via headerModifier)
            Row(
                modifier = headerModifier.fillMaxWidth(),
                verticalAlignment = Alignment.CenterVertically
            ) {
                PixelTvIcon(isOn = isTvOn, modifier = Modifier.size(20.dp))
                Spacer(modifier = Modifier.width(8.dp))
                Text(
                    text = state.name.uppercase(),
                    color = RemoteGold,
                    fontSize = 11.sp,
                    fontFamily = PixelCityFontFamily,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis,
                    modifier = Modifier.weight(1f)
                )
                Spacer(modifier = Modifier.width(6.dp))
                // Square LED status chip (tap to force LAN refresh)
                Row(
                    modifier = Modifier
                        .clip(RoundedCornerShape(4.dp))
                        .background(lerp(RemoteInk, statusColor, 0.18f))
                        .border(0.9.dp, statusColor.copy(alpha = 0.58f), RoundedCornerShape(4.dp))
                        .clickable(
                            interactionSource = remember { MutableInteractionSource() },
                            indication = null,
                            role = Role.Button,
                            onClickLabel = "Refresh TV status"
                        ) {
                            haptic.performHapticFeedback(HapticFeedbackType.TextHandleMove)
                            onRefresh()
                        }
                        .padding(horizontal = 6.dp, vertical = 3.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(4.dp)
                ) {
                    Box(
                        modifier = Modifier
                            .size(5.dp)
                            .background(statusColor)
                            .border(0.6.dp, RemoteInk)
                    )
                    Text(
                        text = statusText,
                        color = statusSoft,
                        fontSize = 7.sp,
                        fontFamily = PixelCityFontFamily
                    )
                }
                Spacer(modifier = Modifier.width(8.dp))
                // Beveled Power Switchplate
                val pwrInteraction = remember { MutableInteractionSource() }
                val pwrPressed by pwrInteraction.collectIsPressedAsState()
                val pwrBorder = when {
                    pwrPressed -> RemoteGoldHi
                    isTvOn -> RemoteCrimson
                    else -> RemoteEmerald
                }
                Box(
                    modifier = Modifier
                        .size(width = 36.dp, height = 28.dp)
                        .clip(RoundedCornerShape(5.dp))
                        .background(
                            lerp(RemoteInk, pwrBorder, if (pwrPressed) 0.34f else 0.22f)
                        )
                        .border(1.2.dp, pwrBorder.copy(alpha = 0.85f), RoundedCornerShape(5.dp))
                        .clickable(
                            interactionSource = pwrInteraction,
                            indication = null,
                            role = Role.Button,
                            onClickLabel = "Toggle TV power"
                        ) { fire(SamsungTvKey.POWER, strong = true) },
                    contentAlignment = Alignment.Center
                ) {
                    PixelPowerGlyph(
                        color = if (isTvOn) RemoteCrimsonSoft else RemoteEmeraldSoft,
                        modifier = Modifier.size(13.dp)
                    )
                }
            }

            // 3-Column Retro Hardware Remote Deck
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(6.dp))
                    .background(Color(0xEB060914))
                    .border(1.dp, RemoteBorder.copy(alpha = 0.36f), RoundedCornerShape(6.dp))
                    .padding(horizontal = 10.dp, vertical = 10.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                // LEFT: VOL Vertical Rocker + MUTE
                Column(
                    modifier = Modifier.width(66.dp),
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    PixelRocker(
                        topLabel = "+",
                        centerLabel = "VOL",
                        bottomLabel = "−",
                        onTop = { fire(SamsungTvKey.VOL_UP) },
                        onBottom = { fire(SamsungTvKey.VOL_DOWN) }
                    )
                    PixelKeycap(
                        label = "MUTE",
                        width = 62.dp,
                        height = 28.dp,
                        labelSize = 7.5f,
                        onClick = { fire(SamsungTvKey.MUTE) }
                    )
                }

                // CENTER: GameBoy 3x3 Pixel D-Pad
                PixelDPadCluster(
                    onUp = { fire(SamsungTvKey.UP) },
                    onDown = { fire(SamsungTvKey.DOWN) },
                    onLeft = { fire(SamsungTvKey.LEFT) },
                    onRight = { fire(SamsungTvKey.RIGHT) },
                    onEnter = { fire(SamsungTvKey.ENTER, strong = true) }
                )

                // RIGHT: CH Vertical Rocker + SRC
                Column(
                    modifier = Modifier.width(66.dp),
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    PixelRocker(
                        topLabel = "▲",
                        centerLabel = "CH",
                        bottomLabel = "▼",
                        onTop = { fire(SamsungTvKey.CH_UP) },
                        onBottom = { fire(SamsungTvKey.CH_DOWN) }
                    )
                    PixelKeycap(
                        label = "SRC",
                        width = 62.dp,
                        height = 28.dp,
                        labelSize = 7.5f,
                        accent = RemoteCyan,
                        onClick = { fire(SamsungTvKey.SOURCE) }
                    )
                }
            }

            // Bottom 4-Keycap Hardware Strip
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(6.dp)
            ) {
                PixelKeycap(
                    label = "BACK",
                    height = 34.dp,
                    labelSize = 7.5f,
                    modifier = Modifier.weight(1f),
                    onClick = { fire(SamsungTvKey.RETURN) }
                )
                PixelKeycap(
                    label = "HOME",
                    height = 34.dp,
                    labelSize = 7.5f,
                    accent = RemoteGold,
                    modifier = Modifier.weight(1f),
                    onClick = { fire(SamsungTvKey.HOME) }
                )
                PixelKeycap(
                    label = "▶❚❚",
                    height = 34.dp,
                    labelSize = 9.5f,
                    accent = RemoteCyan,
                    modifier = Modifier.weight(1f),
                    onClick = { fire(SamsungTvKey.PLAY_PAUSE) }
                )
                PixelKeycap(
                    label = "MENU",
                    height = 34.dp,
                    labelSize = 7.5f,
                    modifier = Modifier.weight(1f),
                    onClick = { fire(SamsungTvKey.MENU) }
                )
            }

            // Optional Pairing / Offline Guidance Banner
            val bannerText: String?
            val bannerAction: (() -> Unit)?
            val bannerAccent: Color
            when {
                state.pairingRequired -> {
                    bannerText = "TAP ALLOW ON YOUR ${state.name.uppercase()} TV"
                    bannerAction = onRefresh
                    bannerAccent = RemoteGold
                }
                !state.isOnHomeWifi -> {
                    bannerText = "CONNECT TO HOME WI-FI · SMARTTHINGS ↗"
                    bannerAction = onOpenSmartThings
                    bannerAccent = RemoteCyan
                }
                else -> {
                    bannerText = null
                    bannerAction = null
                    bannerAccent = RemoteMuted
                }
            }
            if (bannerText != null && bannerAction != null) {
                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clip(RoundedCornerShape(5.dp))
                        .background(bannerAccent.copy(alpha = 0.12f))
                        .border(0.9.dp, bannerAccent.copy(alpha = 0.48f), RoundedCornerShape(5.dp))
                        .clickable(
                            interactionSource = remember { MutableInteractionSource() },
                            indication = null,
                            role = Role.Button,
                            onClick = bannerAction
                        )
                        .padding(horizontal = 10.dp, vertical = 6.dp),
                    contentAlignment = Alignment.Center
                ) {
                    Text(
                        text = bannerText,
                        color = if (bannerAccent == RemoteGold) RemoteGoldHi else RemoteCyanSoft,
                        fontSize = 7.5.sp,
                        fontFamily = PixelCityFontFamily,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                }
            }
        }
    }
}

@Composable
private fun PixelRocker(
    topLabel: String,
    centerLabel: String,
    bottomLabel: String,
    onTop: () -> Unit,
    onBottom: () -> Unit
) {
    val shape = RoundedCornerShape(6.dp)
    val topInt = remember { MutableInteractionSource() }
    val botInt = remember { MutableInteractionSource() }
    val topPressed by topInt.collectIsPressedAsState()
    val botPressed by botInt.collectIsPressedAsState()

    Column(
        modifier = Modifier
            .width(62.dp)
            .clip(shape)
            .background(Brush.verticalGradient(listOf(RemoteKeyTop, RemoteKeyBottom)))
            .border(1.1.dp, RemoteBorder.copy(alpha = 0.65f), shape)
    ) {
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(34.dp)
                .background(if (topPressed) RemoteGold.copy(alpha = 0.24f) else Color.Transparent)
                .clickable(
                    interactionSource = topInt,
                    indication = null,
                    role = Role.Button,
                    onClick = onTop
                ),
            contentAlignment = Alignment.Center
        ) {
            Text(
                text = topLabel,
                color = if (topPressed) RemoteGoldHi else RemoteCream,
                fontSize = 11.sp,
                fontFamily = PixelCityFontFamily
            )
        }
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(18.dp)
                .background(RemoteInk.copy(alpha = 0.45f)),
            contentAlignment = Alignment.Center
        ) {
            Text(
                text = centerLabel,
                color = RemoteMuted,
                fontSize = 7.sp,
                fontFamily = PixelCityFontFamily
            )
        }
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(34.dp)
                .background(if (botPressed) RemoteGold.copy(alpha = 0.24f) else Color.Transparent)
                .clickable(
                    interactionSource = botInt,
                    indication = null,
                    role = Role.Button,
                    onClick = onBottom
                ),
            contentAlignment = Alignment.Center
        ) {
            Text(
                text = bottomLabel,
                color = if (botPressed) RemoteGoldHi else RemoteCream,
                fontSize = 11.sp,
                fontFamily = PixelCityFontFamily
            )
        }
    }
}

@Composable
private fun PixelDPadCluster(
    onUp: () -> Unit,
    onDown: () -> Unit,
    onLeft: () -> Unit,
    onRight: () -> Unit,
    onEnter: () -> Unit
) {
    val cell = 38.dp
    val gap = 4.dp
    Column(
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(gap)
    ) {
        // Top: ▲
        PixelKeycap(label = "▲", width = cell, height = cell, labelSize = 10f, onClick = onUp)
        // Middle: ◀ OK ▶
        Row(
            horizontalArrangement = Arrangement.spacedBy(gap),
            verticalAlignment = Alignment.CenterVertically
        ) {
            PixelKeycap(label = "◀", width = cell, height = cell, labelSize = 10f, onClick = onLeft)
            PixelKeycap(
                label = "OK",
                width = cell,
                height = cell,
                labelSize = 8.5f,
                accent = RemoteGold,
                isPrimary = true,
                onClick = onEnter
            )
            PixelKeycap(label = "▶", width = cell, height = cell, labelSize = 10f, onClick = onRight)
        }
        // Bottom: ▼
        PixelKeycap(label = "▼", width = cell, height = cell, labelSize = 10f, onClick = onDown)
    }
}

@Composable
private fun PixelKeycap(
    label: String,
    width: Dp? = null,
    height: Dp = 32.dp,
    labelSize: Float = 8f,
    accent: Color = RemoteBorder,
    isPrimary: Boolean = false,
    onClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    val interaction = remember { MutableInteractionSource() }
    val pressed by interaction.collectIsPressedAsState()
    val shape = RoundedCornerShape(5.dp)
    val bgTop = when {
        pressed -> RemoteKeyPressedTop
        isPrimary -> Color(0xFF2D2719)
        else -> RemoteKeyTop
    }
    val bgBot = when {
        pressed -> RemoteKeyPressedBottom
        isPrimary -> Color(0xFF1A160E)
        else -> RemoteKeyBottom
    }
    val borderColor = when {
        pressed -> RemoteGoldHi
        isPrimary -> RemoteGold.copy(alpha = 0.85f)
        else -> accent.copy(alpha = 0.62f)
    }

    Box(
        modifier = modifier
            .then(if (width != null) Modifier.width(width) else Modifier)
            .height(height)
            .clip(shape)
            .background(Brush.verticalGradient(listOf(bgTop, bgBot)))
            .border(1.1.dp, borderColor, shape)
            .clickable(
                interactionSource = interaction,
                indication = null,
                role = Role.Button,
                onClick = onClick
            ),
        contentAlignment = Alignment.Center
    ) {
        Text(
            text = label,
            color = when {
                pressed -> RemoteGoldHi
                isPrimary -> RemoteGoldHi
                else -> RemoteCream
            },
            fontSize = labelSize.sp,
            fontFamily = PixelCityFontFamily,
            maxLines = 1
        )
    }
}

@Composable
private fun PixelTvIcon(isOn: Boolean, modifier: Modifier = Modifier) {
    Canvas(modifier = modifier) {
        val px = size.minDimension / 10f
        // Outer dark CRT/OLED bezel
        drawRect(RemoteInk, Offset(0f, 1.5f * px), Size(10f * px, 6.8f * px))
        // Rim frame
        drawRect(Color(0xFF6B81B3), Offset(0.5f * px, 2f * px), Size(9f * px, 5.8f * px))
        // Screen area
        drawRect(
            color = if (isOn) Color(0xFF3E94B8) else Color(0xFF161E34),
            topLeft = Offset(1.3f * px, 2.8f * px),
            size = Size(7.4f * px, 4.2f * px)
        )
        if (isOn) {
            drawRect(RemoteCyanSoft, Offset(1.8f * px, 3.2f * px), Size(2.2f * px, 1f * px))
            drawRect(RemoteGoldHi, Offset(5.6f * px, 5.4f * px), Size(2.2f * px, 0.8f * px))
        }
        // Center stand stem + wide base
        drawRect(Color(0xFF6B81B3), Offset(4.2f * px, 7.8f * px), Size(1.6f * px, 1.1f * px))
        drawRect(RemoteBorder, Offset(2.6f * px, 8.7f * px), Size(4.8f * px, 1f * px))
    }
}

@Composable
private fun PixelPowerGlyph(color: Color, modifier: Modifier = Modifier) {
    Canvas(modifier = modifier) {
        val px = size.minDimension / 7f
        // Top vertical stem
        drawRect(color, Offset(3f * px, 0f), Size(1f * px, 3.2f * px))
        // Broken pixel ring around stem
        drawRect(color, Offset(1f * px, 1.5f * px), Size(1f * px, 1f * px))
        drawRect(color, Offset(5f * px, 1.5f * px), Size(1f * px, 1f * px))
        drawRect(color, Offset(0.5f * px, 2.5f * px), Size(1f * px, 2.5f * px))
        drawRect(color, Offset(5.5f * px, 2.5f * px), Size(1f * px, 2.5f * px))
        drawRect(color, Offset(1.2f * px, 5f * px), Size(1f * px, 1f * px))
        drawRect(color, Offset(4.8f * px, 5f * px), Size(1f * px, 1f * px))
        drawRect(color, Offset(2f * px, 5.6f * px), Size(3f * px, 1f * px))
    }
}
