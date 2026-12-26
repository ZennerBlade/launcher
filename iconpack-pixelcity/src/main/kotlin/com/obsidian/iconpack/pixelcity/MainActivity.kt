package com.obsidian.iconpack.pixelcity

import android.app.Activity
import android.content.Intent
import android.graphics.Color
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.os.Bundle
import android.provider.Settings
import android.util.TypedValue
import android.view.Gravity
import android.widget.Button
import android.widget.LinearLayout
import android.widget.TextView

/**
 * Lightweight zero-Compose companion icon pack activity for ColorOS Recents.
 * Exposes all 199 handcrafted Nocturne 8-Bit pixel-art icons via `res/xml/appfilter.xml`
 * and `assets/appfilter.xml` so ColorOS Settings -> Wallpapers & Style -> Icons -> Custom
 * can apply them system-wide (including Recents app headers).
 */
class MainActivity : Activity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        val root = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER
            setBackgroundColor(Color.parseColor("#080B16"))
            setPadding(dp(28), dp(28), dp(28), dp(28))
        }

        val card = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER_HORIZONTAL
            setPadding(dp(26), dp(30), dp(26), dp(28))
            background = GradientDrawable().apply {
                setColor(Color.parseColor("#111830"))
                cornerRadius = dp(8).toFloat()
                setStroke(dp(2), Color.parseColor("#F2BA5A"))
            }
        }

        val title = TextView(this).apply {
            text = "Nocturne 8-Bit Icons"
            setTextColor(Color.parseColor("#FFD98A"))
            setTextSize(TypedValue.COMPLEX_UNIT_SP, 20f)
            typeface = Typeface.create(Typeface.MONOSPACE, Typeface.BOLD)
            gravity = Gravity.CENTER
        }

        val subtitle = TextView(this).apply {
            text = "199 handcrafted 16-bit pixel icons ready for ColorOS Recents.\n\nOpen Wallpapers & Style \u2192 Icons \u2192 Custom and choose Nocturne 8-Bit Icons."
            setTextColor(Color.parseColor("#C9D4F0"))
            setTextSize(TypedValue.COMPLEX_UNIT_SP, 13.5f)
            typeface = Typeface.MONOSPACE
            setLineSpacing(dp(4).toFloat(), 1f)
            gravity = Gravity.CENTER
            setPadding(0, dp(16), 0, dp(24))
        }

        val openBtn = Button(this).apply {
            text = "Open Icon Settings"
            isAllCaps = false
            setTextColor(Color.parseColor("#080B16"))
            setTextSize(TypedValue.COMPLEX_UNIT_SP, 14f)
            typeface = Typeface.create(Typeface.MONOSPACE, Typeface.BOLD)
            setPadding(dp(24), dp(12), dp(24), dp(12))
            background = GradientDrawable(
                GradientDrawable.Orientation.TOP_BOTTOM,
                intArrayOf(Color.parseColor("#FFD98A"), Color.parseColor("#E5A945"))
            ).apply {
                cornerRadius = dp(6).toFloat()
                setStroke(dp(1), Color.parseColor("#070A14"))
            }
            setOnClickListener {
                val intent = Intent(Settings.ACTION_DISPLAY_SETTINGS)
                runCatching { startActivity(intent) }.onFailure {
                    runCatching { startActivity(Intent(Settings.ACTION_SETTINGS)) }
                }
            }
        }

        card.addView(title)
        card.addView(subtitle)
        card.addView(
            openBtn,
            LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT,
                LinearLayout.LayoutParams.WRAP_CONTENT
            )
        )
        root.addView(
            card,
            LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT,
                LinearLayout.LayoutParams.WRAP_CONTENT
            )
        )
        setContentView(root)
    }

    private fun dp(value: Int): Int =
        TypedValue.applyDimension(
            TypedValue.COMPLEX_UNIT_DIP,
            value.toFloat(),
            resources.displayMetrics
        ).toInt()
}
