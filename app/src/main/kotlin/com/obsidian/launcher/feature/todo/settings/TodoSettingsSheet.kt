package com.obsidian.launcher.feature.todo.settings

import android.os.Build
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.Text
import androidx.compose.material3.rememberModalBottomSheetState
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.obsidian.launcher.core.todo.alarms.ReminderScheduler
import com.obsidian.launcher.core.todo.data.TodoBackupManager
import com.obsidian.launcher.core.todo.model.AppThemeMode
import com.obsidian.launcher.ui.todo.components.MetaChip
import com.obsidian.launcher.ui.todo.icons.TodoIcons
import com.obsidian.launcher.ui.todo.theme.LocalTodoPalette
import java.time.LocalDate

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun TodoSettingsSheet(
    themeMode: AppThemeMode,
    reminderScheduler: ReminderScheduler,
    backupManager: TodoBackupManager,
    onSelectTheme: (AppThemeMode) -> Unit,
    onToast: (String) -> Unit,
    onDismiss: () -> Unit
) {
    val palette = LocalTodoPalette.current
    val sheetState = rememberModalBottomSheetState(skipPartiallyExpanded = true)

    val exportLauncher = rememberLauncherForActivityResult(
        ActivityResultContracts.CreateDocument("application/json")
    ) { uri ->
        if (uri != null) {
            backupManager.exportToUri(uri)
                .onSuccess { onToast("Backup exported") }
                .onFailure { onToast("Export failed: ${it.message}") }
        }
    }

    val importLauncher = rememberLauncherForActivityResult(
        ActivityResultContracts.OpenDocument()
    ) { uri ->
        if (uri != null) {
            backupManager.importFromUri(uri)
                .onSuccess { onToast("Restored ${it.tasks.size} tasks & ${it.routines.size} routines") }
                .onFailure { onToast("Import failed: ${it.message}") }
        }
    }

    val exactReady = reminderScheduler.canScheduleExactAlarms()
    val notifReady = reminderScheduler.hasNotificationPermission()

    ModalBottomSheet(
        onDismissRequest = onDismiss,
        sheetState = sheetState,
        containerColor = palette.bgSurface,
        shape = RoundedCornerShape(topStart = 20.dp, topEnd = 20.dp)
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .navigationBarsPadding()
                .padding(start = 20.dp, end = 20.dp, bottom = 24.dp)
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text("Settings", color = palette.inkPrimary, fontSize = 20.sp, fontWeight = FontWeight.Bold)
                Box(
                    modifier = Modifier
                        .size(44.dp)
                        .clip(RoundedCornerShape(10.dp))
                        .clickable(onClick = onDismiss),
                    contentAlignment = Alignment.Center
                ) {
                    Icon(TodoIcons.Close, contentDescription = "Close", tint = palette.inkSecondary, modifier = Modifier.size(20.dp))
                }
            }

            Spacer(Modifier.height(14.dp))

            // Group 1: Appearance & Alarms
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(14.dp))
                    .background(palette.bgGround)
                    .border(1.dp, palette.borderHairline, RoundedCornerShape(14.dp))
            ) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(14.dp),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Column(modifier = Modifier.weight(1f)) {
                        Text("Appearance", color = palette.inkPrimary, fontSize = 14.5.sp, fontWeight = FontWeight.SemiBold)
                        Text("Independent of launcher theme", color = palette.inkSecondary, fontSize = 12.sp)
                    }
                    Row(
                        modifier = Modifier
                            .clip(RoundedCornerShape(10.dp))
                            .background(palette.bgRecessed)
                            .border(1.dp, palette.borderHairline, RoundedCornerShape(10.dp))
                            .padding(3.dp),
                        horizontalArrangement = Arrangement.spacedBy(2.dp)
                    ) {
                        listOf(
                            AppThemeMode.SYSTEM to "Auto",
                            AppThemeMode.DARK to "Dark",
                            AppThemeMode.LIGHT to "Light"
                        ).forEach { (mode, label) ->
                            val selected = mode == themeMode
                            Box(
                                modifier = Modifier
                                    .clip(RoundedCornerShape(7.dp))
                                    .background(if (selected) palette.bgSurface else palette.bgRecessed)
                                    .then(
                                        if (selected) Modifier.border(1.dp, palette.borderHairline, RoundedCornerShape(7.dp))
                                        else Modifier
                                    )
                                    .clickable { onSelectTheme(mode) }
                                    .padding(horizontal = 10.dp, vertical = 7.dp),
                                contentAlignment = Alignment.Center
                            ) {
                                Text(
                                    label,
                                    color = if (selected) palette.inkPrimary else palette.inkSecondary,
                                    fontSize = 12.sp,
                                    fontWeight = if (selected) FontWeight.SemiBold else FontWeight.Medium
                                )
                            }
                        }
                    }
                }

                HorizontalDivider(thickness = 1.dp, color = palette.borderHairline)

                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clickable { if (!exactReady) reminderScheduler.openExactAlarmSettings() }
                        .padding(14.dp),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Column(modifier = Modifier.weight(1f)) {
                        Text("ColorOS exact alarms", color = palette.inkPrimary, fontSize = 14.5.sp, fontWeight = FontWeight.SemiBold)
                        Text("For opt-in reminders & timers", color = palette.inkSecondary, fontSize = 12.sp)
                    }
                    MetaChip(
                        label = if (exactReady) "Ready" else "Enable",
                        tint = if (exactReady) palette.successInk else palette.overdueInk,
                        background = if (exactReady) palette.successSoft else palette.overdueSoft
                    )
                }

                HorizontalDivider(thickness = 1.dp, color = palette.borderHairline)

                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(14.dp),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Column(modifier = Modifier.weight(1f)) {
                        Text("Notifications", color = palette.inkPrimary, fontSize = 14.5.sp, fontWeight = FontWeight.SemiBold)
                        Text("Only fires when you set a reminder", color = palette.inkSecondary, fontSize = 12.sp)
                    }
                    MetaChip(
                        label = if (notifReady) "Allowed" else "Off",
                        tint = if (notifReady) palette.successInk else palette.overdueInk,
                        background = if (notifReady) palette.successSoft else palette.overdueSoft
                    )
                }
            }

            Spacer(Modifier.height(18.dp))

            Text("Local backup (SAF JSON)", color = palette.inkSecondary, fontSize = 12.5.sp, fontWeight = FontWeight.SemiBold)
            Spacer(Modifier.height(8.dp))
            Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                Row(
                    modifier = Modifier
                        .weight(1f)
                        .heightIn(min = 46.dp)
                        .clip(RoundedCornerShape(12.dp))
                        .background(palette.bgRecessed)
                        .border(1.dp, palette.borderHairline, RoundedCornerShape(12.dp))
                        .clickable {
                            exportLauncher.launch("obsidian_todo_backup_${LocalDate.now()}.json")
                        },
                    horizontalArrangement = Arrangement.Center,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Icon(TodoIcons.Download, contentDescription = null, tint = palette.inkPrimary, modifier = Modifier.size(16.dp))
                    Text("  Export", color = palette.inkPrimary, fontSize = 13.5.sp, fontWeight = FontWeight.Medium)
                }
                Row(
                    modifier = Modifier
                        .weight(1f)
                        .heightIn(min = 46.dp)
                        .clip(RoundedCornerShape(12.dp))
                        .background(palette.bgRecessed)
                        .border(1.dp, palette.borderHairline, RoundedCornerShape(12.dp))
                        .clickable {
                            importLauncher.launch(arrayOf("application/json", "text/*"))
                        },
                    horizontalArrangement = Arrangement.Center,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Icon(TodoIcons.Upload, contentDescription = null, tint = palette.inkPrimary, modifier = Modifier.size(16.dp))
                    Text("  Import", color = palette.inkPrimary, fontSize = 13.5.sp, fontWeight = FontWeight.Medium)
                }
            }

            Spacer(Modifier.height(18.dp))

            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(14.dp))
                    .background(palette.bgGround)
                    .border(1.dp, palette.borderHairline, RoundedCornerShape(14.dp))
            ) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(14.dp),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Column(modifier = Modifier.weight(1f)) {
                        Text("Obsidian Launcher", color = palette.inkPrimary, fontSize = 14.5.sp, fontWeight = FontWeight.SemiBold)
                        Text("Built-in · 0 ms live sync", color = palette.inkSecondary, fontSize = 12.sp)
                    }
                    MetaChip(label = "Active", tint = palette.successInk, background = palette.successSoft)
                }
                HorizontalDivider(thickness = 1.dp, color = palette.borderHairline)
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(14.dp),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Column(modifier = Modifier.weight(1f)) {
                        Text("Android 16 AppFunctions", color = palette.inkPrimary, fontSize = 14.5.sp, fontWeight = FontWeight.SemiBold)
                        Text("4 local tools + Share Sheet parser", color = palette.inkSecondary, fontSize = 12.sp)
                    }
                    MetaChip(
                        label = "API ${Build.VERSION.SDK_INT}",
                        tint = palette.accentInk,
                        background = palette.accentSoft
                    )
                }
            }
        }
    }
}
