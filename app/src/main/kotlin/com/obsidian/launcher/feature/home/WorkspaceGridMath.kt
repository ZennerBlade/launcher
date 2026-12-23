package com.obsidian.launcher.feature.home

import com.obsidian.launcher.core.model.GridItem
import com.obsidian.launcher.core.model.WorkspacePage

internal data class HomeGridMetrics(
    val cellW: Float,
    val cellH: Float,
    val gapH: Float,
    val gapV: Float
)

internal fun buildOccupiedMatrix(
    items: List<GridItem>,
    cols: Int,
    rows: Int,
    ignoreItemId: Long? = null,
    reservedBottomRows: Int = 0
): Array<BooleanArray> {
    val safeCols = cols.coerceAtLeast(1)
    val safeRows = rows.coerceAtLeast(1)
    val grid = Array(safeRows) { BooleanArray(safeCols) }
    val reserveStart = (safeRows - reservedBottomRows.coerceAtLeast(0)).coerceIn(0, safeRows)
    for (r in reserveStart until safeRows) {
        for (c in 0 until safeCols) {
            grid[r][c] = true
        }
    }
    items.forEach { item ->
        if (item.id == ignoreItemId) return@forEach
        when (item) {
            is GridItem.WidgetItem -> {
                val cStart = item.col.coerceIn(0, safeCols - 1)
                val rStart = item.row.coerceIn(0, safeRows - 1)
                val cEnd = (cStart + item.colSpan).coerceAtMost(safeCols)
                val rEnd = (rStart + item.rowSpan).coerceAtMost(safeRows)
                for (r in rStart until rEnd) {
                    for (c in cStart until cEnd) {
                        grid[r][c] = true
                    }
                }
            }
            else -> {
                val c = item.col.coerceIn(0, safeCols - 1)
                val r = item.row.coerceIn(0, safeRows - 1)
                grid[r][c] = true
            }
        }
    }
    return grid
}

internal fun canFitSpan(
    occupied: Array<BooleanArray>,
    col: Int,
    row: Int,
    colSpan: Int,
    rowSpan: Int
): Boolean {
    val rows = occupied.size
    val cols = occupied.firstOrNull()?.size ?: 0
    if (colSpan < 1 || rowSpan < 1 || col < 0 || row < 0 || col + colSpan > cols || row + rowSpan > rows) {
        return false
    }
    for (r in row until row + rowSpan) {
        for (c in col until col + colSpan) {
            if (occupied[r][c]) return false
        }
    }
    return true
}

internal fun findFirstFreeCell(
    pages: List<WorkspacePage>,
    items: List<GridItem>,
    preferredPageId: Int,
    cols: Int,
    rows: Int
): Triple<Int, Int, Int>? = findFirstFreeSpan(pages, items, preferredPageId, cols, rows, 1, 1)

internal fun findFirstFreeSpan(
    pages: List<WorkspacePage>,
    items: List<GridItem>,
    preferredPageId: Int,
    cols: Int,
    rows: Int,
    spanCols: Int,
    spanRows: Int
): Triple<Int, Int, Int>? {
    val ordered = buildList {
        pages.firstOrNull { it.pageId == preferredPageId }?.let { add(it) }
        pages.filter { it.pageId != preferredPageId }.forEach { add(it) }
    }
    for (page in ordered) {
        val pageItems = items.filter { it.pageId == page.pageId }
        val occupied = buildOccupiedMatrix(pageItems, cols, rows)
        for (r in 0 until rows) {
            for (c in 0 until cols) {
                if (canFitSpan(occupied, c, r, spanCols, spanRows)) {
                    return Triple(page.pageId, c, r)
                }
            }
        }
    }
    return null
}
