package com.obsidian.launcher.ui.glass

import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.graphics.vector.path
import androidx.compose.ui.unit.dp
import kotlin.math.cos
import kotlin.math.sin

object LauncherIcons {
    val Search: ImageVector by lazy {
        ImageVector.Builder("Search", 24.dp, 24.dp, 24f, 24f).apply {
            path(stroke = SolidColor(Color.White), strokeLineWidth = 2f, strokeLineCap = StrokeCap.Round) {
                moveTo(11f, 4f)
                arcTo(7f, 7f, 0f, true, true, 10.99f, 4f)
                moveTo(20f, 20f)
                lineTo(16.2f, 16.2f)
            }
        }.build()
    }

    val Close: ImageVector by lazy {
        ImageVector.Builder("Close", 24.dp, 24.dp, 24f, 24f).apply {
            path(stroke = SolidColor(Color.White), strokeLineWidth = 2.2f, strokeLineCap = StrokeCap.Round) {
                moveTo(6f, 6f)
                lineTo(18f, 18f)
                moveTo(18f, 6f)
                lineTo(6f, 18f)
            }
        }.build()
    }

    val Settings: ImageVector by lazy {
        ImageVector.Builder("Settings", 24.dp, 24.dp, 24f, 24f).apply {
            // Clean 8-tooth machined cog contour + concentric axle circle
            path(
                stroke = SolidColor(Color.White),
                strokeLineWidth = 1.85f,
                strokeLineCap = StrokeCap.Round,
                strokeLineJoin = StrokeJoin.Round
            ) {
                val cx = 12f
                val cy = 12f
                val rIn = 7.3f
                val rOut = 9.8f
                fun px(r: Float, deg: Float): Float =
                    cx + r * cos(Math.toRadians(deg.toDouble())).toFloat()
                fun py(r: Float, deg: Float): Float =
                    cy + r * sin(Math.toRadians(deg.toDouble())).toFloat()

                for (k in 0 until 8) {
                    val base = -90f + k * 45f
                    val rootStartDeg = base - 13.5f
                    val tipStartDeg = base - 8.5f
                    val tipEndDeg = base + 8.5f
                    val rootEndDeg = base + 13.5f
                    val nextRootDeg = base + 31.5f

                    if (k == 0) {
                        moveTo(px(rIn, rootStartDeg), py(rIn, rootStartDeg))
                    }
                    lineTo(px(rOut, tipStartDeg), py(rOut, tipStartDeg))
                    arcTo(
                        horizontalEllipseRadius = rOut,
                        verticalEllipseRadius = rOut,
                        theta = 0f,
                        isMoreThanHalf = false,
                        isPositiveArc = true,
                        x1 = px(rOut, tipEndDeg),
                        y1 = py(rOut, tipEndDeg)
                    )
                    lineTo(px(rIn, rootEndDeg), py(rIn, rootEndDeg))
                    arcTo(
                        horizontalEllipseRadius = rIn,
                        verticalEllipseRadius = rIn,
                        theta = 0f,
                        isMoreThanHalf = false,
                        isPositiveArc = true,
                        x1 = px(rIn, nextRootDeg),
                        y1 = py(rIn, nextRootDeg)
                    )
                }
                close()
                // Inner concentric axle ring (r = 3.0f)
                moveTo(15f, 12f)
                arcTo(3f, 3f, 0f, true, true, 9f, 12f)
                arcTo(3f, 3f, 0f, true, true, 15f, 12f)
                close()
            }
        }.build()
    }

    val AppsGrid: ImageVector by lazy {
        ImageVector.Builder("AppsGrid", 24.dp, 24.dp, 24f, 24f).apply {
            val coords = listOf(5f, 11f, 17f)
            for (y in coords) {
                for (x in coords) {
                    path(fill = SolidColor(Color.White)) {
                        moveTo(x, y); lineTo(x + 2.6f, y); lineTo(x + 2.6f, y + 2.6f); lineTo(x, y + 2.6f); close()
                    }
                }
            }
        }.build()
    }

    val HomeGlyph: ImageVector by lazy {
        ImageVector.Builder("HomeGlyph", 24.dp, 24.dp, 24f, 24f).apply {
            path(
                stroke = SolidColor(Color.White),
                strokeLineWidth = 1.75f,
                strokeLineCap = StrokeCap.Round,
                strokeLineJoin = StrokeJoin.Round
            ) {
                moveTo(4f, 11f); lineTo(12f, 4f); lineTo(20f, 11f)
                moveTo(6.5f, 9.5f); lineTo(6.5f, 19.5f); lineTo(17.5f, 19.5f); lineTo(17.5f, 9.5f)
            }
        }.build()
    }

    val InfoCircle: ImageVector by lazy {
        ImageVector.Builder("InfoCircle", 24.dp, 24.dp, 24f, 24f).apply {
            path(
                stroke = SolidColor(Color.White),
                strokeLineWidth = 1.75f,
                strokeLineCap = StrokeCap.Round,
                strokeLineJoin = StrokeJoin.Round
            ) {
                moveTo(20.5f, 12f)
                arcTo(8.5f, 8.5f, 0f, true, true, 3.5f, 12f)
                arcTo(8.5f, 8.5f, 0f, true, true, 20.5f, 12f)
                moveTo(12f, 11.2f)
                lineTo(12f, 16f)
                moveTo(12f, 8.1f)
                lineTo(12f, 8.25f)
            }
        }.build()
    }

    val LayersStack: ImageVector by lazy {
        ImageVector.Builder("LayersStack", 24.dp, 24.dp, 24f, 24f).apply {
            path(
                stroke = SolidColor(Color.White),
                strokeLineWidth = 1.75f,
                strokeLineCap = StrokeCap.Round,
                strokeLineJoin = StrokeJoin.Round
            ) {
                moveTo(12f, 4.5f)
                lineTo(20f, 9f)
                lineTo(12f, 13.5f)
                lineTo(4f, 9f)
                close()
                moveTo(4f, 14f)
                lineTo(12f, 18.5f)
                lineTo(20f, 14f)
            }
        }.build()
    }

    val FolderOpen: ImageVector by lazy {
        ImageVector.Builder("FolderOpen", 24.dp, 24.dp, 24f, 24f).apply {
            path(
                stroke = SolidColor(Color.White),
                strokeLineWidth = 1.75f,
                strokeLineCap = StrokeCap.Round,
                strokeLineJoin = StrokeJoin.Round
            ) {
                moveTo(3.5f, 18.5f)
                lineTo(3.5f, 6.8f)
                curveTo(3.5f, 6.0f, 4.1f, 5.4f, 4.9f, 5.4f)
                lineTo(9.4f, 5.4f)
                lineTo(11.3f, 7.6f)
                lineTo(18.6f, 7.6f)
                curveTo(19.4f, 7.6f, 20f, 8.2f, 20f, 9f)
                lineTo(20f, 11f)
                moveTo(3.5f, 18.5f)
                lineTo(6.2f, 11.4f)
                lineTo(20.6f, 11.4f)
                lineTo(18.3f, 18.5f)
                close()
            }
        }.build()
    }

    val MoveArrows: ImageVector by lazy {
        ImageVector.Builder("MoveArrows", 24.dp, 24.dp, 24f, 24f).apply {
            path(
                stroke = SolidColor(Color.White),
                strokeLineWidth = 1.75f,
                strokeLineCap = StrokeCap.Round,
                strokeLineJoin = StrokeJoin.Round
            ) {
                moveTo(12f, 4f); lineTo(12f, 20f)
                moveTo(9.5f, 6.5f); lineTo(12f, 4f); lineTo(14.5f, 6.5f)
                moveTo(9.5f, 17.5f); lineTo(12f, 20f); lineTo(14.5f, 17.5f)
                moveTo(4f, 12f); lineTo(20f, 12f)
                moveTo(6.5f, 9.5f); lineTo(4f, 12f); lineTo(6.5f, 14.5f)
                moveTo(17.5f, 9.5f); lineTo(20f, 12f); lineTo(17.5f, 14.5f)
            }
        }.build()
    }

    val SlidersTune: ImageVector by lazy {
        ImageVector.Builder("SlidersTune", 24.dp, 24.dp, 24f, 24f).apply {
            path(
                stroke = SolidColor(Color.White),
                strokeLineWidth = 1.75f,
                strokeLineCap = StrokeCap.Round,
                strokeLineJoin = StrokeJoin.Round
            ) {
                // Upper slider
                moveTo(4f, 8.5f); lineTo(12.5f, 8.5f)
                moveTo(16.5f, 8.5f); lineTo(20f, 8.5f)
                moveTo(16.5f, 8.5f)
                arcTo(2f, 2f, 0f, true, true, 12.5f, 8.5f)
                arcTo(2f, 2f, 0f, true, true, 16.5f, 8.5f)
                // Lower slider
                moveTo(4f, 15.5f); lineTo(7.5f, 15.5f)
                moveTo(11.5f, 15.5f); lineTo(20f, 15.5f)
                moveTo(11.5f, 15.5f)
                arcTo(2f, 2f, 0f, true, true, 7.5f, 15.5f)
                arcTo(2f, 2f, 0f, true, true, 11.5f, 15.5f)
            }
        }.build()
    }

    val MinusCircle: ImageVector by lazy {
        ImageVector.Builder("MinusCircle", 24.dp, 24.dp, 24f, 24f).apply {
            path(
                stroke = SolidColor(Color.White),
                strokeLineWidth = 1.75f,
                strokeLineCap = StrokeCap.Round,
                strokeLineJoin = StrokeJoin.Round
            ) {
                moveTo(20.5f, 12f)
                arcTo(8.5f, 8.5f, 0f, true, true, 3.5f, 12f)
                arcTo(8.5f, 8.5f, 0f, true, true, 20.5f, 12f)
                moveTo(8.5f, 12f); lineTo(15.5f, 12f)
            }
        }.build()
    }

    val TrashBin: ImageVector by lazy {
        ImageVector.Builder("TrashBin", 24.dp, 24.dp, 24f, 24f).apply {
            path(
                stroke = SolidColor(Color.White),
                strokeLineWidth = 1.75f,
                strokeLineCap = StrokeCap.Round,
                strokeLineJoin = StrokeJoin.Round
            ) {
                moveTo(9.2f, 4.5f); lineTo(14.8f, 4.5f)
                moveTo(4.8f, 7f); lineTo(19.2f, 7f)
                moveTo(6.6f, 7.2f)
                lineTo(7.7f, 18.6f)
                curveTo(7.8f, 19.4f, 8.4f, 20f, 9.2f, 20f)
                lineTo(14.8f, 20f)
                curveTo(15.6f, 20f, 16.2f, 19.4f, 16.3f, 18.6f)
                lineTo(17.4f, 7.2f)
                moveTo(10.3f, 10.5f); lineTo(10.6f, 16.5f)
                moveTo(13.7f, 10.5f); lineTo(13.4f, 16.5f)
            }
        }.build()
    }

    val Check: ImageVector by lazy {
        ImageVector.Builder("Check", 24.dp, 24.dp, 24f, 24f).apply {
            path(
                stroke = SolidColor(Color.White),
                strokeLineWidth = 1.9f,
                strokeLineCap = StrokeCap.Round,
                strokeLineJoin = StrokeJoin.Round
            ) {
                moveTo(5.2f, 12.6f)
                lineTo(9.8f, 17.2f)
                lineTo(19f, 7.6f)
            }
        }.build()
    }

    val WidgetsGrid: ImageVector by lazy {
        ImageVector.Builder("WidgetsGrid", 24.dp, 24.dp, 24f, 24f).apply {
            path(
                stroke = SolidColor(Color.White),
                strokeLineWidth = 1.75f,
                strokeLineCap = StrokeCap.Round,
                strokeLineJoin = StrokeJoin.Round
            ) {
                // Top-left square (4.5..10.5, 4.5..10.5, r=1.8)
                moveTo(6.3f, 4.5f); lineTo(8.7f, 4.5f)
                curveTo(9.7f, 4.5f, 10.5f, 5.3f, 10.5f, 6.3f)
                lineTo(10.5f, 8.7f)
                curveTo(10.5f, 9.7f, 9.7f, 10.5f, 8.7f, 10.5f)
                lineTo(6.3f, 10.5f)
                curveTo(5.3f, 10.5f, 4.5f, 9.7f, 4.5f, 8.7f)
                lineTo(4.5f, 6.3f)
                curveTo(4.5f, 5.3f, 5.3f, 4.5f, 6.3f, 4.5f)
                close()

                // Bottom-left square (4.5..10.5, 13.5..19.5, r=1.8)
                moveTo(6.3f, 13.5f); lineTo(8.7f, 13.5f)
                curveTo(9.7f, 13.5f, 10.5f, 14.3f, 10.5f, 15.3f)
                lineTo(10.5f, 17.7f)
                curveTo(10.5f, 18.7f, 9.7f, 19.5f, 8.7f, 19.5f)
                lineTo(6.3f, 19.5f)
                curveTo(5.3f, 19.5f, 4.5f, 18.7f, 4.5f, 17.7f)
                lineTo(4.5f, 15.3f)
                curveTo(4.5f, 14.3f, 5.3f, 13.5f, 6.3f, 13.5f)
                close()

                // Right tall widget card (13.5..19.5, 4.5..19.5, r=2.2)
                moveTo(15.7f, 4.5f); lineTo(17.3f, 4.5f)
                curveTo(18.5f, 4.5f, 19.5f, 5.5f, 19.5f, 6.7f)
                lineTo(19.5f, 17.3f)
                curveTo(19.5f, 18.5f, 18.5f, 19.5f, 17.3f, 19.5f)
                lineTo(15.7f, 19.5f)
                curveTo(14.5f, 19.5f, 13.5f, 18.5f, 13.5f, 17.3f)
                lineTo(13.5f, 6.7f)
                curveTo(13.5f, 5.5f, 14.5f, 4.5f, 15.7f, 4.5f)
                close()
            }
        }.build()
    }

    val Add: ImageVector by lazy {
        ImageVector.Builder("Add", 24.dp, 24.dp, 24f, 24f).apply {
            path(stroke = SolidColor(Color.White), strokeLineWidth = 2.2f, strokeLineCap = StrokeCap.Round) {
                moveTo(12f, 5f); lineTo(12f, 19f)
                moveTo(5f, 12f); lineTo(19f, 12f)
            }
        }.build()
    }

    val ChevronDown: ImageVector by lazy {
        ImageVector.Builder("ChevronDown", 24.dp, 24.dp, 24f, 24f).apply {
            path(
                stroke = SolidColor(Color.White),
                strokeLineWidth = 1.85f,
                strokeLineCap = StrokeCap.Round,
                strokeLineJoin = StrokeJoin.Round
            ) {
                moveTo(6.5f, 9.5f)
                lineTo(12f, 15f)
                lineTo(17.5f, 9.5f)
            }
        }.build()
    }

    val ChevronLeft: ImageVector by lazy {
        ImageVector.Builder("ChevronLeft", 24.dp, 24.dp, 24f, 24f).apply {
            path(
                stroke = SolidColor(Color.White),
                strokeLineWidth = 1.85f,
                strokeLineCap = StrokeCap.Round,
                strokeLineJoin = StrokeJoin.Round
            ) {
                moveTo(14.5f, 6.5f)
                lineTo(9f, 12f)
                lineTo(14.5f, 17.5f)
            }
        }.build()
    }

    val CheckSmall: ImageVector by lazy {
        ImageVector.Builder("CheckSmall", 24.dp, 24.dp, 24f, 24f).apply {
            path(
                stroke = SolidColor(Color.White),
                strokeLineWidth = 2.6f,
                strokeLineCap = StrokeCap.Round,
                strokeLineJoin = StrokeJoin.Round
            ) {
                moveTo(5.5f, 12.5f)
                lineTo(10f, 17f)
                lineTo(18.5f, 7.5f)
            }
        }.build()
    }

    val PowerGlyph: ImageVector by lazy {
        ImageVector.Builder("PowerGlyph", 24.dp, 24.dp, 24f, 24f).apply {
            path(
                stroke = SolidColor(Color.White),
                strokeLineWidth = 1.9f,
                strokeLineCap = StrokeCap.Round,
                strokeLineJoin = StrokeJoin.Round
            ) {
                moveTo(12f, 3.8f)
                lineTo(12f, 11.2f)
                moveTo(7.4f, 6.5f)
                curveTo(5.0f, 8.2f, 4.0f, 11.4f, 4.9f, 14.3f)
                curveTo(5.8f, 17.3f, 8.7f, 19.6f, 12f, 19.6f)
                curveTo(15.3f, 19.6f, 18.2f, 17.3f, 19.1f, 14.3f)
                curveTo(20.0f, 11.4f, 19.0f, 8.2f, 16.6f, 6.5f)
            }
        }.build()
    }

    val LightBulb: ImageVector by lazy {
        ImageVector.Builder("LightBulb", 24.dp, 24.dp, 24f, 24f).apply {
            path(
                stroke = SolidColor(Color.White),
                strokeLineWidth = 1.75f,
                strokeLineCap = StrokeCap.Round,
                strokeLineJoin = StrokeJoin.Round
            ) {
                moveTo(9.2f, 17.5f)
                lineTo(14.8f, 17.5f)
                moveTo(10f, 20.2f)
                lineTo(14f, 20.2f)
                moveTo(12f, 3.5f)
                curveTo(8.4f, 3.5f, 5.8f, 6.2f, 5.8f, 9.6f)
                curveTo(5.8f, 11.9f, 7.1f, 13.7f, 8.6f, 15.0f)
                curveTo(9.1f, 15.4f, 9.4f, 16.1f, 9.4f, 16.8f)
                lineTo(9.4f, 17.5f)
                moveTo(12f, 3.5f)
                curveTo(15.6f, 3.5f, 18.2f, 6.2f, 18.2f, 9.6f)
                curveTo(18.2f, 11.9f, 16.9f, 13.7f, 15.4f, 15.0f)
                curveTo(14.9f, 15.4f, 14.6f, 16.1f, 14.6f, 16.8f)
                lineTo(14.6f, 17.5f)
            }
        }.build()
    }
}
