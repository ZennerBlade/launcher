package com.obsidian.launcher.ui.todo.icons

import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.graphics.vector.path
import androidx.compose.ui.unit.dp

/**
 * Uniform 1.75dp-stroke geometric icon set matching the Architectural Pocket Ledger world.
 * Zero emoji, zero material-icons-extended APK bloat.
 */
object TodoIcons {

    private fun strokeIcon(
        name: String,
        strokeWidth: Float = 1.75f,
        block: ImageVector.Builder.() -> Unit
    ): ImageVector = ImageVector.Builder(
        name = name,
        defaultWidth = 24.dp,
        defaultHeight = 24.dp,
        viewportWidth = 24f,
        viewportHeight = 24f
    ).apply(block).build()

    private fun ImageVector.Builder.sp(d: String, strokeWidth: Float = 1.75f) {
        addPath(
            pathData = androidx.compose.ui.graphics.vector.PathParser().parsePathString(d).toNodes(),
            fill = null,
            stroke = SolidColor(Color.Black),
            strokeLineWidth = strokeWidth,
            strokeLineCap = StrokeCap.Round,
            strokeLineJoin = StrokeJoin.Round
        )
    }

    val Today: ImageVector by lazy {
        strokeIcon("Today") {
            sp("M12,3 A9,9 0 1,1 11.99,3 Z")
            sp("M8.8,12.2 L11.1,14.5 L15.5,9.8")
        }
    }

    val Upcoming: ImageVector by lazy {
        strokeIcon("Upcoming") {
            sp("M5.5,5 L18.5,5 A2.5,2.5 0 0,1 21,7.5 L21,18.5 A2.5,2.5 0 0,1 18.5,21 L5.5,21 A2.5,2.5 0 0,1 3,18.5 L3,7.5 A2.5,2.5 0 0,1 5.5,5 Z")
            sp("M16,3 L16,7 M8,3 L8,7 M3,10 L21,10")
        }
    }

    val Routines: ImageVector by lazy {
        strokeIcon("Routines") {
            sp("M4,6 L20,6 M4,12 L14,12 M4,18 L18,18")
            sp("M19,12 A1,1 0 1,1 18.99,12 Z", strokeWidth = 2.2f)
        }
    }

    val Done: ImageVector by lazy {
        strokeIcon("Done") {
            sp("M5.5,4 L18.5,4 A2.5,2.5 0 0,1 21,6.5 L21,17.5 A2.5,2.5 0 0,1 18.5,20 L5.5,20 A2.5,2.5 0 0,1 3,17.5 L3,6.5 A2.5,2.5 0 0,1 5.5,4 Z")
            sp("M8.5,12.3 L11,14.8 L15.7,9.6")
        }
    }

    val Plus: ImageVector by lazy {
        strokeIcon("Plus") {
            sp("M12,5 L12,19 M5,12 L19,12", strokeWidth = 2f)
        }
    }

    val Close: ImageVector by lazy {
        strokeIcon("Close") {
            sp("M18,6 L6,18 M6,6 L18,18")
        }
    }

    val Check: ImageVector by lazy {
        strokeIcon("Check") {
            sp("M5,12.5 L9.5,17 L19,7.5", strokeWidth = 2.3f)
        }
    }

    val ChevronDown: ImageVector by lazy {
        strokeIcon("ChevronDown") {
            sp("M6,9 L12,15 L18,9")
        }
    }

    val ArrowLeft: ImageVector by lazy {
        strokeIcon("ArrowLeft") {
            sp("M15,18 L9,12 L15,6")
        }
    }

    val Settings: ImageVector by lazy {
        strokeIcon("Settings") {
            sp("M12,9 A3,3 0 1,1 11.99,9 Z")
            sp("M19.4,15 L20.8,17.4 L17.4,20.8 L15,19.4 L12,21 L9,19.4 L6.6,20.8 L3.2,17.4 L4.6,15 L3,12 L4.6,9 L3.2,6.6 L6.6,3.2 L9,4.6 L12,3 L15,4.6 L17.4,3.2 L20.8,6.6 L19.4,9 L21,12 Z")
        }
    }

    val Bell: ImageVector by lazy {
        strokeIcon("Bell") {
            sp("M18,8 A6,6 0 0,0 6,8 C6,15 3,17 3,17 L21,17 C21,17 18,15 18,8 Z")
            sp("M13.7,21 A2,2 0 0,1 10.3,21")
        }
    }

    val Timer: ImageVector by lazy {
        strokeIcon("Timer") {
            sp("M12,5 A8,8 0 1,1 11.99,5 Z")
            sp("M12,9 L12,13 L14.5,15.5 M9,2 L15,2")
        }
    }

    val Repeat: ImageVector by lazy {
        strokeIcon("Repeat") {
            sp("M17,2 L21,6 L17,10")
            sp("M3,11 L3,10 A4,4 0 0,1 7,6 L21,6")
            sp("M7,22 L3,18 L7,14")
            sp("M21,13 L21,14 A4,4 0 0,1 17,18 L3,18")
        }
    }

    val Clock: ImageVector by lazy {
        strokeIcon("Clock") {
            sp("M12,3 A9,9 0 1,1 11.99,3 Z")
            sp("M12,7 L12,12 L15,14")
        }
    }

    val EyeOff: ImageVector by lazy {
        strokeIcon("EyeOff") {
            sp("M3,3 L21,21")
            sp("M10.6,10.6 A2,2 0 0,0 13.4,13.4")
            sp("M9.9,4.2 A9.1,9.1 0 0,1 12,4 C19,4 22,12 22,12 A15,15 0 0,1 19.2,15.9")
            sp("M6.6,6.6 A15,15 0 0,0 2,12 C2,12 5,20 12,20 A9.5,9.5 0 0,0 17.4,18.2")
        }
    }

    val Edit: ImageVector by lazy {
        strokeIcon("Edit") {
            sp("M12,20 L21,20")
            sp("M16.5,3.5 A2.1,2.1 0 0,1 19.5,6.5 L7,19 L3,20 L4,16 Z")
        }
    }

    val Trash: ImageVector by lazy {
        strokeIcon("Trash") {
            sp("M3,6 L21,6 M8,6 L8,4 L16,4 L16,6 M19,6 L18,20 L6,20 L5,6")
        }
    }

    val Subtask: ImageVector by lazy {
        strokeIcon("Subtask") {
            sp("M9,6 L20,6 M9,12 L20,12 M9,18 L20,18")
            sp("M4.5,6 A0.7,0.7 0 1,1 4.49,6 Z", strokeWidth = 2f)
            sp("M4.5,12 A0.7,0.7 0 1,1 4.49,12 Z", strokeWidth = 2f)
            sp("M4.5,18 A0.7,0.7 0 1,1 4.49,18 Z", strokeWidth = 2f)
        }
    }

    val Sun: ImageVector by lazy {
        strokeIcon("Sun") {
            sp("M12,8 A4,4 0 1,1 11.99,8 Z")
            sp("M12,2 L12,4 M12,20 L12,22 M4.9,4.9 L6.3,6.3 M17.7,17.7 L19.1,19.1 M2,12 L4,12 M20,12 L22,12 M4.9,19.1 L6.3,17.7 M17.7,6.3 L19.1,4.9")
        }
    }

    val Moon: ImageVector by lazy {
        strokeIcon("Moon") {
            sp("M21,12.8 A9,9 0 1,1 11.2,3 A7,7 0 0,0 21,12.8 Z")
        }
    }

    val Activity: ImageVector by lazy {
        strokeIcon("Activity") {
            sp("M22,12 L18,12 L15,21 L9,3 L6,12 L2,12")
        }
    }

    val Download: ImageVector by lazy {
        strokeIcon("Download") {
            sp("M21,15 L21,19 A2,2 0 0,1 19,21 L5,21 A2,2 0 0,1 3,19 L3,15")
            sp("M7,10 L12,15 L17,10 M12,15 L12,3")
        }
    }

    val Upload: ImageVector by lazy {
        strokeIcon("Upload") {
            sp("M21,15 L21,19 A2,2 0 0,1 19,21 L5,21 A2,2 0 0,1 3,19 L3,15")
            sp("M17,8 L12,3 L7,8 M12,3 L12,15")
        }
    }
}
