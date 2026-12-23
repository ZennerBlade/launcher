package com.obsidian.launcher.feature.home

import android.view.HapticFeedbackConstants
import androidx.activity.compose.BackHandler
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.gestures.detectDragGestures
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.wrapContentWidth
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberUpdatedState
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalView
import androidx.compose.ui.unit.dp
import com.obsidian.launcher.core.model.GridItem
import com.obsidian.launcher.ui.components.ObsidianPillChip
import com.obsidian.launcher.ui.glass.GlassColors
import com.obsidian.launcher.ui.glass.LauncherIcons

private enum class CornerHandle {
    TOP_START,
    TOP_END,
    BOTTOM_START,
    BOTTOM_END
}

/**
 * Tactile glowing platinum resize frame featuring 4 curved corner-arc diagonal drag handles,
 * 4 subtle cardinal edge pills, collision-safe live grid snapping with haptic ticks, Back
 * dismissal, and a clean floating toolbar (Configure / Remove / Done).
 */
@Composable
fun WidgetResizeFrame(
    widget: GridItem.WidgetItem,
    cols: Int,
    rows: Int,
    cellWidthPx: Float,
    cellHeightPx: Float,
    hasConfigureActivity: Boolean,
    occupiedByOthers: Array<BooleanArray> = Array(rows.coerceAtLeast(1)) { BooleanArray(cols.coerceAtLeast(1)) },
    onUpdateBounds: (col: Int, row: Int, colSpan: Int, rowSpan: Int) -> Unit,
    onConfigure: () -> Unit,
    onRemove: () -> Unit,
    onDone: () -> Unit,
    modifier: Modifier = Modifier
) {
    val view = LocalView.current
    val widgetShape = RoundedCornerShape(24.dp)
    var dragAccumX by remember(widget.id) { mutableFloatStateOf(0f) }
    var dragAccumY by remember(widget.id) { mutableFloatStateOf(0f) }

    val currentWidget by rememberUpdatedState(widget)
    val currentCols by rememberUpdatedState(cols)
    val currentRows by rememberUpdatedState(rows)
    val currentCellW by rememberUpdatedState(cellWidthPx)
    val currentCellH by rememberUpdatedState(cellHeightPx)
    val currentOccupied by rememberUpdatedState(occupiedByOthers)
    val currentOnUpdateBounds by rememberUpdatedState(onUpdateBounds)

    BackHandler(enabled = true) { onDone() }

    fun applyResizeDelta(dx: Float, dy: Float, allowLeft: Boolean, allowRight: Boolean, allowTop: Boolean, allowBottom: Boolean) {
        dragAccumX += dx
        dragAccumY += dy
        val cw = currentCellW
        val ch = currentCellH
        var w = currentWidget
        var nextCol = w.col
        var nextRow = w.row
        var nextColSpan = w.colSpan
        var nextRowSpan = w.rowSpan
        var changed = false

        if (cw > 1f) {
            val stepsX = (dragAccumX / cw).toInt()
            if (stepsX != 0) {
                if (allowLeft) {
                    val candCol = (nextCol + stepsX).coerceIn(0, nextCol + nextColSpan - 1)
                    val candSpan = (nextCol + nextColSpan) - candCol
                    if (canFitSpan(currentOccupied, candCol, nextRow, candSpan, nextRowSpan)) {
                        nextCol = candCol
                        nextColSpan = candSpan
                        dragAccumX -= stepsX * cw
                        changed = true
                    }
                } else if (allowRight) {
                    val maxSpan = (currentCols - nextCol).coerceAtLeast(1)
                    val candSpan = (nextColSpan + stepsX).coerceIn(1, maxSpan)
                    if (canFitSpan(currentOccupied, nextCol, nextRow, candSpan, nextRowSpan)) {
                        nextColSpan = candSpan
                        dragAccumX -= stepsX * cw
                        changed = true
                    }
                }
            }
        }

        if (ch > 1f) {
            val stepsY = (dragAccumY / ch).toInt()
            if (stepsY != 0) {
                if (allowTop) {
                    val candRow = (nextRow + stepsY).coerceIn(0, nextRow + nextRowSpan - 1)
                    val candSpan = (nextRow + nextRowSpan) - candRow
                    if (canFitSpan(currentOccupied, nextCol, candRow, nextColSpan, candSpan)) {
                        nextRow = candRow
                        nextRowSpan = candSpan
                        dragAccumY -= stepsY * ch
                        changed = true
                    }
                } else if (allowBottom) {
                    val maxSpan = (currentRows - nextRow).coerceAtLeast(1)
                    val candSpan = (nextRowSpan + stepsY).coerceIn(1, maxSpan)
                    if (canFitSpan(currentOccupied, nextCol, nextRow, nextColSpan, candSpan)) {
                        nextRowSpan = candSpan
                        dragAccumY -= stepsY * ch
                        changed = true
                    }
                }
            }
        }

        if (changed && (nextCol != w.col || nextRow != w.row || nextColSpan != w.colSpan || nextRowSpan != w.rowSpan)) {
            view.performHapticFeedback(HapticFeedbackConstants.CLOCK_TICK)
            currentOnUpdateBounds(nextCol, nextRow, nextColSpan, nextRowSpan)
        }
    }

    Box(modifier = modifier) {
        // Subtle platinum outline frame
        Box(
            modifier = Modifier
                .fillMaxSize()
                .clip(widgetShape)
                .background(Color(0x16FFFFFF))
                .border(1.5.dp, Color(0x88FFFFFF), widgetShape)
        )

        // 4 Curved Corner-Arc Handles (simultaneous X+Y diagonal resizing)
        CornerArcHandle(
            corner = CornerHandle.TOP_START,
            modifier = Modifier
                .align(Alignment.TopStart)
                .offset(x = (-10).dp, y = (-10).dp)
                .pointerInput(widget.id) {
                    detectDragGestures(
                        onDragStart = { dragAccumX = 0f; dragAccumY = 0f },
                        onDragEnd = { dragAccumX = 0f; dragAccumY = 0f },
                        onDragCancel = { dragAccumX = 0f; dragAccumY = 0f }
                    ) { change, dragAmount ->
                        change.consume()
                        applyResizeDelta(dragAmount.x, dragAmount.y, allowLeft = true, allowRight = false, allowTop = true, allowBottom = false)
                    }
                }
        )
        CornerArcHandle(
            corner = CornerHandle.TOP_END,
            modifier = Modifier
                .align(Alignment.TopEnd)
                .offset(x = 10.dp, y = (-10).dp)
                .pointerInput(widget.id) {
                    detectDragGestures(
                        onDragStart = { dragAccumX = 0f; dragAccumY = 0f },
                        onDragEnd = { dragAccumX = 0f; dragAccumY = 0f },
                        onDragCancel = { dragAccumX = 0f; dragAccumY = 0f }
                    ) { change, dragAmount ->
                        change.consume()
                        applyResizeDelta(dragAmount.x, dragAmount.y, allowLeft = false, allowRight = true, allowTop = true, allowBottom = false)
                    }
                }
        )
        CornerArcHandle(
            corner = CornerHandle.BOTTOM_START,
            modifier = Modifier
                .align(Alignment.BottomStart)
                .offset(x = (-10).dp, y = 10.dp)
                .pointerInput(widget.id) {
                    detectDragGestures(
                        onDragStart = { dragAccumX = 0f; dragAccumY = 0f },
                        onDragEnd = { dragAccumX = 0f; dragAccumY = 0f },
                        onDragCancel = { dragAccumX = 0f; dragAccumY = 0f }
                    ) { change, dragAmount ->
                        change.consume()
                        applyResizeDelta(dragAmount.x, dragAmount.y, allowLeft = true, allowRight = false, allowTop = false, allowBottom = true)
                    }
                }
        )
        CornerArcHandle(
            corner = CornerHandle.BOTTOM_END,
            modifier = Modifier
                .align(Alignment.BottomEnd)
                .offset(x = 10.dp, y = 10.dp)
                .pointerInput(widget.id) {
                    detectDragGestures(
                        onDragStart = { dragAccumX = 0f; dragAccumY = 0f },
                        onDragEnd = { dragAccumX = 0f; dragAccumY = 0f },
                        onDragCancel = { dragAccumX = 0f; dragAccumY = 0f }
                    ) { change, dragAmount ->
                        change.consume()
                        applyResizeDelta(dragAmount.x, dragAmount.y, allowLeft = false, allowRight = true, allowTop = false, allowBottom = true)
                    }
                }
        )

        // 4 Subtle Cardinal Edge Pill Handles (single-axis precision resizing)
        ResizeCardinalHandle(
            modifier = Modifier
                .align(Alignment.CenterStart)
                .offset(x = (-18).dp)
                .pointerInput(widget.id) {
                    detectDragGestures(
                        onDragStart = { dragAccumX = 0f; dragAccumY = 0f },
                        onDragEnd = { dragAccumX = 0f; dragAccumY = 0f },
                        onDragCancel = { dragAccumX = 0f; dragAccumY = 0f }
                    ) { change, dragAmount ->
                        change.consume()
                        applyResizeDelta(dragAmount.x, 0f, allowLeft = true, allowRight = false, allowTop = false, allowBottom = false)
                    }
                }
        )
        ResizeCardinalHandle(
            modifier = Modifier
                .align(Alignment.CenterEnd)
                .offset(x = 18.dp)
                .pointerInput(widget.id) {
                    detectDragGestures(
                        onDragStart = { dragAccumX = 0f; dragAccumY = 0f },
                        onDragEnd = { dragAccumX = 0f; dragAccumY = 0f },
                        onDragCancel = { dragAccumX = 0f; dragAccumY = 0f }
                    ) { change, dragAmount ->
                        change.consume()
                        applyResizeDelta(dragAmount.x, 0f, allowLeft = false, allowRight = true, allowTop = false, allowBottom = false)
                    }
                }
        )
        ResizeCardinalHandle(
            modifier = Modifier
                .align(Alignment.TopCenter)
                .offset(y = (-18).dp)
                .pointerInput(widget.id) {
                    detectDragGestures(
                        onDragStart = { dragAccumX = 0f; dragAccumY = 0f },
                        onDragEnd = { dragAccumX = 0f; dragAccumY = 0f },
                        onDragCancel = { dragAccumX = 0f; dragAccumY = 0f }
                    ) { change, dragAmount ->
                        change.consume()
                        applyResizeDelta(0f, dragAmount.y, allowLeft = false, allowRight = false, allowTop = true, allowBottom = false)
                    }
                }
        )
        ResizeCardinalHandle(
            modifier = Modifier
                .align(Alignment.BottomCenter)
                .offset(y = 18.dp)
                .pointerInput(widget.id) {
                    detectDragGestures(
                        onDragStart = { dragAccumX = 0f; dragAccumY = 0f },
                        onDragEnd = { dragAccumX = 0f; dragAccumY = 0f },
                        onDragCancel = { dragAccumX = 0f; dragAccumY = 0f }
                    ) { change, dragAmount ->
                        change.consume()
                        applyResizeDelta(0f, dragAmount.y, allowLeft = false, allowRight = false, allowTop = false, allowBottom = true)
                    }
                }
        )

        // Clean high-contrast smoked-obsidian floating toolbar
        val placeAbove = widget.row > 0
        val pillShape = RoundedCornerShape(999.dp)
        Box(
            modifier = Modifier
                .align(if (placeAbove) Alignment.TopCenter else Alignment.BottomCenter)
                .wrapContentWidth(unbounded = true)
                .offset(y = if (placeAbove) (-52).dp else 52.dp)
                .shadow(12.dp, pillShape, clip = false)
                .clip(pillShape)
                .background(Color(0xEB16161C))
                .border(1.dp, Color(0x48FFFFFF), pillShape)
        ) {
            Row(
                modifier = Modifier.padding(horizontal = 10.dp, vertical = 6.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                if (hasConfigureActivity) {
                    ObsidianPillChip(label = "Configure", onClick = onConfigure)
                }
                ObsidianPillChip(label = "Remove", danger = true, onClick = onRemove)
                ObsidianPillChip(label = "Done", accent = true, onClick = onDone)
            }
        }
    }
}

@Composable
private fun CornerArcHandle(corner: CornerHandle, modifier: Modifier = Modifier) {
    Box(
        modifier = modifier.size(48.dp),
        contentAlignment = Alignment.Center
    ) {
        Canvas(modifier = Modifier.size(30.dp)) {
            val strokePx = 3.2.dp.toPx()
            val inset = 2.dp.toPx()
            val r = 16.dp.toPx()
            val leg = 10.dp.toPx()
            val path = Path()
            when (corner) {
                CornerHandle.TOP_START -> {
                    path.moveTo(inset, inset + r + leg * 0.4f)
                    path.lineTo(inset, inset + r)
                    path.quadraticTo(inset, inset, inset + r, inset)
                    path.lineTo(inset + r + leg * 0.4f, inset)
                }
                CornerHandle.TOP_END -> {
                    path.moveTo(size.width - inset - r - leg * 0.4f, inset)
                    path.lineTo(size.width - inset - r, inset)
                    path.quadraticTo(size.width - inset, inset, size.width - inset, inset + r)
                    path.lineTo(size.width - inset, inset + r + leg * 0.4f)
                }
                CornerHandle.BOTTOM_START -> {
                    path.moveTo(inset, size.height - inset - r - leg * 0.4f)
                    path.lineTo(inset, size.height - inset - r)
                    path.quadraticTo(inset, size.height - inset, inset + r, size.height - inset)
                    path.lineTo(inset + r + leg * 0.4f, size.height - inset)
                }
                CornerHandle.BOTTOM_END -> {
                    path.moveTo(size.width - inset - r - leg * 0.4f, size.height - inset)
                    path.lineTo(size.width - inset - r, size.height - inset)
                    path.quadraticTo(size.width - inset, size.height - inset, size.width - inset, size.height - inset - r)
                    path.lineTo(size.width - inset, size.height - inset - r - leg * 0.4f)
                }
            }
            drawPath(
                path = path,
                color = Color(0xFFF5F5F7),
                style = Stroke(width = strokePx, cap = StrokeCap.Round, join = StrokeJoin.Round)
            )
            // Soft outer glow halo
            drawPath(
                path = path,
                color = Color(0x38FFFFFF),
                style = Stroke(width = strokePx + 3.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)
            )
        }
    }
}

@Composable
private fun ResizeCardinalHandle(modifier: Modifier = Modifier) {
    Box(
        modifier = modifier.size(48.dp),
        contentAlignment = Alignment.Center
    ) {
        Box(
            modifier = Modifier
                .size(12.dp)
                .clip(CircleShape)
                .background(Color(0xE8F5F5F7))
                .border(1.5.dp, Color(0xFF0B0B0F), CircleShape)
        )
    }
}
