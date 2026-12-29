package com.obsidian.launcher.feature.todo

import android.Manifest
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.content.pm.PackageManager
import android.os.Build
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.SystemBarStyle
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.core.CubicBezierEasing
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInHorizontally
import androidx.compose.animation.slideOutHorizontally
import androidx.compose.animation.togetherWith
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.core.content.ContextCompat
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.LifecycleEventObserver
import androidx.lifecycle.compose.LocalLifecycleOwner
import com.obsidian.launcher.LauncherApplication
import com.obsidian.launcher.core.todo.ObsidianTodoBridge
import com.obsidian.launcher.core.todo.model.AppThemeMode
import com.obsidian.launcher.core.todo.model.MainTab
import com.obsidian.launcher.core.todo.model.TaskItem
import com.obsidian.launcher.feature.todo.detail.TaskDetailSheet
import com.obsidian.launcher.feature.todo.done.DoneScreen
import com.obsidian.launcher.feature.todo.quickadd.QuickAddSheet
import com.obsidian.launcher.feature.todo.routines.AddRoutineDialog
import com.obsidian.launcher.feature.todo.routines.RoutinesScreen
import com.obsidian.launcher.feature.todo.settings.TodoSettingsSheet
import com.obsidian.launcher.feature.todo.today.TodayScreen
import com.obsidian.launcher.feature.todo.upcoming.UpcomingScreen
import com.obsidian.launcher.ui.todo.components.TactileFab
import com.obsidian.launcher.ui.todo.components.TodoBottomNavBar
import com.obsidian.launcher.ui.todo.components.UndoSnackbar
import com.obsidian.launcher.ui.todo.icons.TodoIcons
import com.obsidian.launcher.ui.todo.theme.FigtreeFontFamily
import com.obsidian.launcher.ui.todo.theme.LocalTodoPalette
import com.obsidian.launcher.ui.todo.theme.ObsidianTodoTheme
import java.time.LocalDate
import java.time.format.DateTimeFormatter
import kotlinx.coroutines.delay

private val TabEaseOut = CubicBezierEasing(0.22f, 1f, 0.36f, 1f)
private val HeaderDateFmt = DateTimeFormatter.ofPattern("EEE, MMM d")

class MainTodoActivity : ComponentActivity() {

    private var requestedTabState = mutableStateOf<MainTab?>(null)

    private val notificationPermissionLauncher = registerForActivityResult(
        ActivityResultContracts.RequestPermission()
    ) { /* UI reads live permission state inside SettingsSheet */ }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        handleIncomingIntent(intent)

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU &&
            ContextCompat.checkSelfPermission(this, Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED
        ) {
            notificationPermissionLauncher.launch(Manifest.permission.POST_NOTIFICATIONS)
        }

        val app = application as LauncherApplication
        val repo = app.container.todoRepository
        val settings = app.container.todoSettingsRepository
        val scheduler = app.container.todoReminderScheduler
        val backupManager = app.container.todoBackupManager

        setContent {
            val themeMode by settings.themeMode.collectAsState()
            val useDark = when (themeMode) {
                AppThemeMode.SYSTEM -> isSystemInDarkTheme()
                AppThemeMode.DARK -> true
                AppThemeMode.LIGHT -> false
            }

            LaunchedEffect(useDark) {
                val style = if (useDark) {
                    SystemBarStyle.dark(Color.Transparent.toArgb())
                } else {
                    SystemBarStyle.light(Color.Transparent.toArgb(), Color.Transparent.toArgb())
                }
                enableEdgeToEdge(statusBarStyle = style, navigationBarStyle = style)
            }

            ObsidianTodoTheme(themeMode = themeMode) {
                val palette = LocalTodoPalette.current
                val tasks by repo.tasks.collectAsState()
                val routines by repo.routines.collectAsState()
                var today by remember { mutableStateOf(LocalDate.now()) }
                val lifecycleOwner = LocalLifecycleOwner.current
                DisposableEffect(lifecycleOwner) {
                    val refreshDate = {
                        val now = LocalDate.now()
                        if (now != today) today = now
                    }
                    val observer = LifecycleEventObserver { _, event ->
                        if (event == Lifecycle.Event.ON_RESUME) refreshDate()
                    }
                    val receiver = object : BroadcastReceiver() {
                        override fun onReceive(context: Context?, intent: Intent?) {
                            refreshDate()
                        }
                    }
                    val filter = IntentFilter().apply {
                        addAction(Intent.ACTION_DATE_CHANGED)
                        addAction(Intent.ACTION_TIME_CHANGED)
                        addAction(Intent.ACTION_TIMEZONE_CHANGED)
                    }
                    lifecycleOwner.lifecycle.addObserver(observer)
                    ContextCompat.registerReceiver(
                        this@MainTodoActivity,
                        receiver,
                        filter,
                        ContextCompat.RECEIVER_NOT_EXPORTED
                    )
                    onDispose {
                        lifecycleOwner.lifecycle.removeObserver(observer)
                        runCatching { unregisterReceiver(receiver) }
                    }
                }

                var currentTab by remember { mutableStateOf(requestedTabState.value ?: MainTab.TODAY) }
                var expandedIds by remember { mutableStateOf(setOf<String>()) }
                var selectedRoutineDay by remember { mutableIntStateOf(today.dayOfWeek.value) }
                var editingRoutineId by remember { mutableStateOf<String?>(null) }

                var showQuickAdd by remember { mutableStateOf(false) }
                var showSettings by remember { mutableStateOf(false) }
                var showAddRoutine by remember { mutableStateOf(false) }
                var detailTaskId by remember { mutableStateOf<String?>(null) }

                var snackbarMsg by remember { mutableStateOf<String?>(null) }
                var undoSnapshot by remember { mutableStateOf<TaskItem?>(null) }
                var snackbarNonce by remember { mutableIntStateOf(0) }

                val showToast: (String, TaskItem?) -> Unit = { msg, undo ->
                    snackbarMsg = msg
                    undoSnapshot = undo
                    snackbarNonce++
                }

                LaunchedEffect(requestedTabState.value) {
                    requestedTabState.value?.let {
                        currentTab = it
                        requestedTabState.value = null
                    }
                }

                LaunchedEffect(snackbarNonce) {
                    if (snackbarMsg != null) {
                        delay(4000)
                        snackbarMsg = null
                        undoSnapshot = null
                    }
                }

                Box(
                    modifier = Modifier
                        .fillMaxSize()
                        .background(palette.bgGround)
                ) {
                    Column(
                        modifier = Modifier
                            .fillMaxSize()
                            .statusBarsPadding()
                    ) {
                        // Top Header
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .heightIn(min = 56.dp)
                                .padding(start = 20.dp, end = 10.dp, top = 8.dp, bottom = 6.dp),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Row(
                                verticalAlignment = Alignment.Bottom,
                                horizontalArrangement = Arrangement.spacedBy(10.dp)
                            ) {
                                Text(
                                    text = currentTab.label,
                                    color = palette.inkPrimary,
                                    style = TextStyle(
                                        fontFamily = FigtreeFontFamily,
                                        fontWeight = FontWeight.Bold,
                                        fontSize = 26.sp,
                                        lineHeight = 32.sp,
                                        letterSpacing = (-0.65).sp
                                    )
                                )
                                if (currentTab == MainTab.TODAY) {
                                    Text(
                                        text = today.format(HeaderDateFmt),
                                        color = palette.inkSecondary,
                                        style = TextStyle(
                                            fontFamily = FigtreeFontFamily,
                                            fontWeight = FontWeight.Medium,
                                            fontSize = 14.sp,
                                            fontFeatureSettings = "tnum"
                                        ),
                                        modifier = Modifier.padding(bottom = 4.dp)
                                    )
                                }
                            }

                            when (currentTab) {
                                MainTab.ROUTINES -> {
                                    Row(
                                        modifier = Modifier
                                            .heightIn(min = 44.dp)
                                            .clip(RoundedCornerShape(10.dp))
                                            .clickable { showAddRoutine = true }
                                            .padding(horizontal = 12.dp),
                                        verticalAlignment = Alignment.CenterVertically,
                                        horizontalArrangement = Arrangement.spacedBy(4.dp)
                                    ) {
                                        Icon(TodoIcons.Plus, contentDescription = null, tint = palette.accentInk, modifier = Modifier.size(16.dp))
                                        Text("Routine", color = palette.accentInk, fontSize = 13.5.sp, fontWeight = FontWeight.SemiBold)
                                    }
                                }
                                MainTab.DONE -> {
                                    val hasDone = tasks.any { it.completedAtMs != null }
                                    if (hasDone) {
                                        Box(
                                            modifier = Modifier
                                                .heightIn(min = 44.dp)
                                                .clip(RoundedCornerShape(10.dp))
                                                .clickable {
                                                    repo.clearCompleted()
                                                    showToast("Completed cleared", null)
                                                }
                                                .padding(horizontal = 12.dp),
                                            contentAlignment = Alignment.Center
                                        ) {
                                            Text("Clear all", color = palette.dangerInk, fontSize = 13.5.sp, fontWeight = FontWeight.SemiBold)
                                        }
                                    } else {
                                        SettingsIconButton { showSettings = true }
                                    }
                                }
                                else -> SettingsIconButton { showSettings = true }
                            }
                        }

                        // Directional Animated Tab Content
                        AnimatedContent(
                            targetState = currentTab,
                            transitionSpec = {
                                val forward = targetState.ordinal >= initialState.ordinal
                                val inOff = { w: Int -> if (forward) w / 10 else -w / 10 }
                                val outOff = { w: Int -> if (forward) -w / 14 else w / 14 }
                                (slideInHorizontally(tween(190, easing = TabEaseOut), inOff) + fadeIn(tween(160)))
                                    .togetherWith(slideOutHorizontally(tween(140, easing = TabEaseOut), outOff) + fadeOut(tween(110)))
                            },
                            label = "main_tab_transition",
                            modifier = Modifier.weight(1f)
                        ) { tab ->
                            when (tab) {
                                MainTab.TODAY -> TodayScreen(
                                    tasks = tasks,
                                    expandedIds = expandedIds,
                                    today = today,
                                    onToggleComplete = { id ->
                                        val prev = repo.toggleTask(id, today)
                                        if (prev != null) showToast("Task completed", prev)
                                    },
                                    onToggleExpand = { id ->
                                        expandedIds = if (id in expandedIds) expandedIds - id else expandedIds + id
                                    },
                                    onOpenDetail = { detailTaskId = it },
                                    onToggleSubtask = { repo.toggleSubtask(it) },
                                    onQuickAdd = { showQuickAdd = true }
                                )
                                MainTab.UPCOMING -> UpcomingScreen(
                                    tasks = tasks,
                                    expandedIds = expandedIds,
                                    today = today,
                                    onToggleComplete = { id ->
                                        val prev = repo.toggleTask(id, today)
                                        if (prev != null) showToast("Task completed", prev)
                                    },
                                    onToggleExpand = { id ->
                                        expandedIds = if (id in expandedIds) expandedIds - id else expandedIds + id
                                    },
                                    onOpenDetail = { detailTaskId = it },
                                    onToggleSubtask = { repo.toggleSubtask(it) }
                                )
                                MainTab.ROUTINES -> RoutinesScreen(
                                    routines = routines,
                                    today = today,
                                    selectedDayOfWeek = selectedRoutineDay,
                                    onSelectDay = {
                                        selectedRoutineDay = it
                                        editingRoutineId = null
                                    },
                                    editingRoutineId = editingRoutineId,
                                    onStartEdit = { editingRoutineId = it },
                                    onCancelEdit = { editingRoutineId = null },
                                    onSaveDay = { rid, dow, slots ->
                                        repo.saveRoutineDayEntries(rid, dow, slots)
                                        editingRoutineId = null
                                        showToast("Routine updated", null)
                                    },
                                    onDeleteRoutine = { rid ->
                                        repo.deleteRoutine(rid)
                                        editingRoutineId = null
                                        showToast("Routine deleted", null)
                                    },
                                    onSeedSkincareTemplate = {
                                        repo.seedStarterSkincareTemplate()
                                        showToast("Skincare template added", null)
                                    },
                                    onOpenAddRoutine = { showAddRoutine = true }
                                )
                                MainTab.DONE -> DoneScreen(
                                    tasks = tasks,
                                    today = today,
                                    onRestore = { id ->
                                        repo.restoreCompletedTask(id)
                                        showToast("Task restored", null)
                                    }
                                )
                            }
                        }

                        TodoBottomNavBar(
                            currentTab = currentTab,
                            onSelectTab = {
                                currentTab = it
                                editingRoutineId = null
                            }
                        )
                    }

                    // Thumb-zone Quick Add FAB (hidden on Routines & Done for serene focus)
                    if (currentTab == MainTab.TODAY || currentTab == MainTab.UPCOMING) {
                        TactileFab(
                            onClick = { showQuickAdd = true },
                            modifier = Modifier
                                .align(Alignment.BottomEnd)
                                .padding(end = 20.dp, bottom = 92.dp)
                        )
                    }

                    // Undo Snackbar
                    UndoSnackbar(
                        visible = snackbarMsg != null,
                        message = snackbarMsg.orEmpty(),
                        actionLabel = if (undoSnapshot != null) "Undo" else null,
                        onAction = {
                            undoSnapshot?.let { repo.restoreTaskSnapshot(it) }
                            snackbarMsg = null
                            undoSnapshot = null
                        },
                        modifier = Modifier
                            .align(Alignment.BottomCenter)
                            .padding(start = 16.dp, end = 16.dp, bottom = 84.dp)
                    )
                }

                // Sheets & Dialogs
                if (showQuickAdd) {
                    QuickAddSheet(
                        onDismiss = { showQuickAdd = false },
                        onCreate = { title, dueDay, repeat, mask, remMs, timerMs, subtasks ->
                            repo.createTask(
                                title = title,
                                dueDateEpochDay = dueDay,
                                repeatType = repeat,
                                repeatDaysMask = mask,
                                reminderAtMs = remMs,
                                timerDurationMs = timerMs,
                                subtasks = subtasks
                            )
                            showQuickAdd = false
                            val msg = if (dueDay != null && dueDay > today.toEpochDay()) {
                                "Scheduled · hidden until ${LocalDate.ofEpochDay(dueDay).format(HeaderDateFmt)}"
                            } else "Task added"
                            showToast(msg, null)
                        }
                    )
                }

                detailTaskId?.let { tid ->
                    val task = tasks.firstOrNull { it.id == tid }
                    if (task != null) {
                        TaskDetailSheet(
                            task = task,
                            onDismiss = { detailTaskId = null },
                            onSave = { title, notes, due, rep, mask, rem, tim, prio ->
                                repo.updateTask(task.id, title, notes, due, rep, mask, rem, tim, prio)
                                detailTaskId = null
                                showToast("Task saved", null)
                            },
                            onDelete = {
                                repo.deleteTask(task.id)
                                detailTaskId = null
                                showToast("Task deleted", null)
                            },
                            onAddSubtask = { repo.addSubtask(task.id, it) },
                            onToggleSubtask = { repo.toggleSubtask(it) },
                            onDeleteSubtask = { repo.deleteSubtask(it) }
                        )
                    } else {
                        LaunchedEffect(tid) { detailTaskId = null }
                    }
                }

                if (showSettings) {
                    TodoSettingsSheet(
                        themeMode = themeMode,
                        reminderScheduler = scheduler,
                        backupManager = backupManager,
                        onSelectTheme = { settings.setThemeMode(it) },
                        onToast = { msg -> showToast(msg, null) },
                        onDismiss = { showSettings = false }
                    )
                }

                if (showAddRoutine) {
                    AddRoutineDialog(
                        onDismiss = { showAddRoutine = false },
                        onCreate = { name, tag, slots ->
                            val created = repo.createRoutine(name, tag, slots)
                            editingRoutineId = created.id
                            showAddRoutine = false
                            showToast("Routine created", null)
                        }
                    )
                }
            }
        }
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        handleIncomingIntent(intent)
    }

    private fun handleIncomingIntent(intent: Intent?) {
        val rawTab = intent?.getStringExtra(ObsidianTodoBridge.EXTRA_INITIAL_TAB)
        if (!rawTab.isNullOrBlank()) {
            requestedTabState.value = MainTab.fromRoute(rawTab)
        }
    }
}

@Composable
private fun SettingsIconButton(onClick: () -> Unit) {
    val palette = LocalTodoPalette.current
    Box(
        modifier = Modifier
            .size(44.dp)
            .clip(RoundedCornerShape(12.dp))
            .clickable(onClick = onClick),
        contentAlignment = Alignment.Center
    ) {
        Icon(
            imageVector = TodoIcons.Settings,
            contentDescription = "Settings",
            tint = palette.inkSecondary,
            modifier = Modifier.size(20.dp)
        )
    }
}
