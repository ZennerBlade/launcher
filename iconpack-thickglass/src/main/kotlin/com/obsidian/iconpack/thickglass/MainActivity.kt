package com.obsidian.iconpack.thickglass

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
 * Exposes all 128 vivid Encased Thick Glass icons via `res/xml/appfilter.xml`
 * and `assets/appfilter.xml` so ColorOS Settings -> Wallpapers & Style -> Icons -> Custom
 * can apply them system-wide (including Recents app headers).
 */
class MainActivity : Activity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        val root = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER
            setBackgroundColor(Color.parseColor("#0A0908"))
            setPadding(dp(28), dp(28), dp(28), dp(28))
        }

        val card = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER_HORIZONTAL
            setPadding(dp(26), dp(30), dp(26), dp(28))
            background = GradientDrawable(
                GradientDrawable.Orientation.TOP_BOTTOM,
                intArrayOf(Color.parseColor("#24FFFFFF"), Color.parseColor("#0EFFFFFF"))
            ).apply {
                cornerRadius = dp(28).toFloat()
                setStroke(dp(1), Color.parseColor("#66FFFFFF"))
            }
        }

        val title = TextView(this).apply {
            text = "Obsidian Thick Glass"
            setTextColor(Color.parseColor("#F6F4EF"))
            setTextSize(TypedValue.COMPLEX_UNIT_SP, 22f)
            typeface = Typeface.create(Typeface.DEFAULT, Typeface.BOLD)
            gravity = Gravity.CENTER
        }

        val subtitle = TextView(this).apply {
            text = "128 vivid crystal icons ready for ColorOS Recents.\n\nOpen Wallpapers & Style → Icons → Custom and choose Obsidian Thick Glass."
            setTextColor(Color.parseColor("#C4C4CC"))
            setTextSize(TypedValue.COMPLEX_UNIT_SP, 14f)
            setLineSpacing(dp(4).toFloat(), 1f)
            gravity = Gravity.CENTER
            setPadding(0, dp(14), 0, dp(24))
        }

        val openBtn = Button(this).apply {
            text = "Open Icon Settings"
            isAllCaps = false
            setTextColor(Color.parseColor("#06131E"))
            setTextSize(TypedValue.COMPLEX_UNIT_SP, 15f)
            typeface = Typeface.create(Typeface.DEFAULT, Typeface.BOLD)
            setPadding(dp(24), dp(12), dp(24), dp(12))
            background = GradientDrawable(
                GradientDrawable.Orientation.TOP_BOTTOM,
                intArrayOf(Color.parseColor("#38BDF8"), Color.parseColor("#0284C7"))
            ).apply {
                cornerRadius = dp(999).toFloat()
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
