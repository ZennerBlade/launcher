# Obsidian Launcher v1.0 ProGuard / R8 Rules
# Note: Manifest components (Activities, Services, Receivers) and Compose internals are kept automatically.

# Android framework API guard (StatusBarManager reflection/hidden API warning suppression)
-dontwarn android.app.StatusBarManager

# Preserve line numbers and source filenames for readable crash stack traces
-keepattributes SourceFile,LineNumberTable
-renamesourcefileattribute SourceFile

# Strip verbose, debug, and info logs from release APK
-assumenosideeffects class android.util.Log {
    public static int v(...);
    public static int d(...);
    public static int i(...);
}
