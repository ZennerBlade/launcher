package com.obsidian.launcher.feature.home

import androidx.activity.compose.BackHandler
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.obsidian.launcher.ui.components.ObsidianPillChip
import com.obsidian.launcher.ui.glass.GlassColors
import com.obsidian.launcher.ui.glass.GlassPopupCard

/**
 * Concise glassy modal explaining how to enable the zero-CPU Accessibility Screen Lock service
 * when the user double-taps empty space before granting permission.
 */
@Composable
fun AccessibilityLockGuideDialog(
    onOpenAccessibilitySettings: () -> Unit,
    onDismiss: () -> Unit,
    modifier: Modifier = Modifier
) {
    BackHandler { onDismiss() }

    Box(
        modifier = modifier
            .fillMaxSize()
            .background(GlassColors.ScrimBackdrop)
            .clickable(
                interactionSource = remember { MutableInteractionSource() },
                indication = null,
                onClick = onDismiss
            ),
        contentAlignment = Alignment.Center
    ) {
        GlassPopupCard(
            radius = 24.dp,
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 24.dp)
                .clickable(
                    interactionSource = remember { MutableInteractionSource() },
                    indication = null,
                    onClick = {}
                )
        ) {
            Column(
                modifier = Modifier.padding(20.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                Text(
                    text = "Enable Double-Tap to Lock",
                    color = GlassColors.TextPrimary,
                    fontSize = 18.sp,
                    fontWeight = FontWeight.SemiBold
                )
                Text(
                    text = "To lock the display without disabling fingerprint or face unlock on ColorOS 17, enable Obsidian Screen Lock in Accessibility Settings. On ColorOS, if restricted, open App Info > Allow Restricted Settings first.",
                    color = GlassColors.TextSecondary,
                    fontSize = 13.5.sp,
                    lineHeight = 19.sp
                )
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.End,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    ObsidianPillChip(label = "Later", onClick = onDismiss)
                    Spacer(modifier = Modifier.width(10.dp))
                    ObsidianPillChip(
                        label = "Open Accessibility",
                        accent = true,
                        onClick = {
                            onOpenAccessibilitySettings()
                            onDismiss()
                        }
                    )
                }
            }
        }
    }
}
