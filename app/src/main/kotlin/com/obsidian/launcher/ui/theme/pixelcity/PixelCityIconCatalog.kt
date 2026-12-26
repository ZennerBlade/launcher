package com.obsidian.launcher.ui.theme.pixelcity

/**
 * Full catalog of all 206 bespoke 96×96 diegetic Nocturne 8-Bit icon PNGs
 * (14 Page 0 + 114 Page 1 & Page 2 + 71 App Drawer + 5 System/Share + 2 cross-theme icon packs) baked under
 * `assets/themes/pixel_city/icons/<assetId>.png` (192×192 lossless nearest-neighbor).
 */
object PixelCityIconCatalog {
    val byComponent: Map<String, String> = mapOf(
        "com.android.contacts/com.android.contacts.PeopleActivityAlias" to "contacts_coloros",
        "com.android.contacts/.PeopleActivityAlias" to "contacts_coloros",
        "com.truecaller/.messaging.conversation.ConversationActivity" to "truecaller_messages",
        "com.truecaller/com.truecaller.messaging.conversation.ConversationActivity" to "truecaller_messages",
        // GMS Quick Share (component-only so unrelated GMS services are never overridden)
        "com.google.android.gms/com.google.android.gms.nearby.sharing.main.MainActivity" to "quick_share",
        "com.google.android.gms/com.google.android.gms.nearby.sharing.ShareSheetActivity" to "quick_share",
        "com.google.android.gms/com.google.android.gms.nearby.sharing.ShareSheetActivityV2" to "quick_share",
        "com.google.android.gms/com.google.android.gms.nearby.sharing.SendActivity" to "quick_share",
        "com.google.android.gms/com.google.android.gms.nearby.sharing.ReceiveSurfaceActivity" to "quick_share",
        "com.google.android.gms/com.google.android.gms.nearby.sharing.MainActivity" to "quick_share",
        "com.google.android.gms/com.google.android.gms.nearby.sharing.SettingsActivity" to "quick_share",
        "com.google.android.gms/com.google.android.gms.nearby.sharing.InternalShareSheetActivity" to "quick_share",
        "com.google.android.gms/com.google.android.gms.nearby.sharing.ShareSheetProxyActivity" to "quick_share",
        // GMS Google Wallet / Pay aliases
        "com.google.android.gms/com.google.android.gms.pay.deeplink.AliasProcessImageResourceActivity" to "google_wallet",
        "com.google.android.gms/com.google.android.gms.pay.deeplink.AliasProcessAdditionalMimeTypesActivity" to "google_wallet",
        "com.google.android.gms/com.google.android.gms.pay.main.PayActivity" to "google_wallet",
        "com.google.android.gms/com.google.android.gms.pay.pass.PassImportActivity" to "google_wallet",
        "com.google.android.gms/com.google.android.gms.tapandpay.TapAndPayActivity" to "google_wallet",
        // ColorOS Package Installer / stdsp_core
        "com.oplus.stdsp/com.oplus.stdsp.extappdetail.model.entrance.HostCompatibleActivity" to "package_installer"
    )

    val byPackage: Map<String, String> = mapOf(
        // Page 0 + Dock (14)
        "com.whatsapp" to "whatsapp",
        "com.instagram.android" to "instagram",
        "com.google.android.youtube" to "youtube",
        "com.facebook.katana" to "facebook",
        "com.google.android.apps.maps" to "maps",
        "com.apple.android.music" to "apple_music",
        "com.sony.songpal.mdr" to "sound_connect",
        "pl.solidexplorer2" to "solid_explorer",
        "com.android.vending" to "play_store",
        "com.android.contacts" to "phone",
        "com.google.android.dialer" to "phone",
        "com.google.android.apps.messaging" to "google_messages",
        "com.android.mms" to "messages_coloros",
        "com.android.chrome" to "chrome",
        "com.oplus.camera" to "camera",
        "com.android.settings" to "settings",

        // Page 1 — Money (15)
        "com.dreamplug.androidapp" to "cred",
        "com.simpl.android" to "simpl",
        "in.upstox.app" to "upstox",
        "in.stablemoney.app" to "stable_money",
        "com.axis.mobile" to "axis_mobile",
        "com.sbi.SBIFreedomPlus" to "yono_sbi",
        "in.hsbc.hsbcindia" to "hsbc_india",
        "com.idfcfirstbank.optimus" to "idfc_first",
        "com.csam.icici.bank.imobile" to "imobile_pay",
        "com.ge.capital.konysbiapp" to "sbi_card",
        "com.bob.fe" to "bobcard",
        "indwin.c3.shareapp" to "slice",
        "com.phonepe.app" to "phonepe",
        "com.google.android.apps.nbu.paisa.user" to "gpay",
        "money.myhubble" to "hubble",

        // Page 1 — Shopping (17)
        "in.amazon.mShop.android.shopping" to "amazon",
        "com.flipkart.android" to "flipkart",
        "com.ingka.ikea.app" to "ikea",
        "com.myntra.android" to "myntra",
        "com.ril.ajio" to "ajio",
        "com.hm.goe" to "hm",
        "com.inditex.zara" to "zara",
        "com.applications.lifestyle" to "lifestyle",
        "rarerabbit.android.app" to "house_of_rare",
        "com.uniqlo.in.catalogue" to "uniqlo",
        "co.shopney.snitch" to "snitch",
        "com.tul.tatacliq" to "tata_cliq",
        "com.fsn.nds" to "nykaa_fashion",
        "com.fsn.nykaa" to "nykaa",
        "com.manash.purplle" to "purplle",
        "com.ril.tira" to "tira",
        "com.evamall.evacustomer" to "decathlon",

        // Page 1 — Food & Grocery (12)
        "com.easydiner" to "eazydiner",
        "in.swiggy.android" to "swiggy",
        "com.application.zomato" to "zomato",
        "com.Dominos" to "dominos",
        "in.thirdwavecoffee.android" to "third_wave",
        "com.licious" to "licious",
        "com.application.zomato.district" to "district",
        "com.zeptoconsumerapp" to "zepto",
        "com.grofers.customerapp" to "blinkit",
        "in.dmart" to "dmart",
        "com.bigbasket.mobileapp" to "bigbasket",
        "com.thesmartq.compass.foodbook" to "foodbook",

        // Page 1 — Travel & Cabs (13)
        "com.goibibo" to "goibibo",
        "com.cleartrip.android" to "cleartrip",
        "com.makemytrip" to "makemytrip",
        "com.easemytrip.android" to "easemytrip",
        "in.goindigo.android" to "indigo",
        "com.ixigo" to "ixigo",
        "cris.org.in.prs.ima" to "irctc",
        "net.skyscanner.android.main" to "skyscanner",
        "com.airbnb.android" to "airbnb",
        "com.bikephone.companion" to "bikephone",
        "com.ubercab" to "uber",
        "in.juspay.nammayatri" to "namma_yatri",
        "com.rapido.passenger" to "rapido",

        // Page 1 — Home & Smart Devices (10)
        "com.mygate.user" to "mygate",
        "com.belongapp" to "belong",
        "com.eco.global.app" to "ecovacs",
        "com.wizconnected.wiz2" to "wiz",
        "com.samsung.android.oneconnect" to "smartthings",
        "wipro.com" to "wipro_next",
        "com.atomberg.app" to "atomberg",
        "com.panasonic.in.miraie" to "miraie",
        "com.amazon.dee.app" to "alexa",
        "com.google.android.apps.chromecast.app" to "google_home",

        // Page 1 — AI (4)
        "com.openai.chatgpt" to "chatgpt",
        "com.anthropic.claude" to "claude",
        "ai.x.grok" to "grok",
        "com.google.android.apps.bard" to "gemini",

        // Page 1 — Mail & Utilities (5)
        "com.google.android.gm" to "gmail",
        "com.yahoo.mobile.client.android.mail" to "yahoo_mail",
        "com.truecaller" to "truecaller",
        "com.verisign.mvip.main" to "vip_access",
        "jp.co.canon.bsd.ad.pixmaprint" to "canon_print",

        // Page 2 — Health, Gov & Vault (13)
        "com.apollo.patientapp" to "apollo_247",
        "com.practo.fabric" to "practo",
        "in.medibuddy" to "medibuddy",
        "com.hdfcergo.here" to "here_hdfc_ergo",
        "com.google.android.apps.wear.companion" to "pixel_watch",
        "com.fitbit.FitbitMobile" to "fitbit",
        "cn.fitdays.fitdays" to "fitdays",
        "com.digilocker.android" to "digilocker",
        "org.digiyatra.org" to "digiyatra",
        "in.gov.uidai.pehchaan" to "maadhaar",
        "com.bescom.consumerengagementmasters" to "bescom",
        "com.wateron2.smarterhomes" to "wateron",
        "com.gailgas.pngcustomer" to "gail_gas",

        // Page 2 — Photo & Dev (14)
        "com.google.android.apps.photos" to "google_photos",
        "com.bigwinepot.nwdn.international" to "remini",
        "com.niksoftware.snapseed" to "snapseed",
        "com.picsart.studio" to "picsart",
        "com.ryzenrise.storyart" to "storyart",
        "com.oplus.games" to "game_assistant",
        "com.zenexis.peek" to "peek",
        "com.example.undercover_game" to "coverstory",
        "com.antigravity.assistant.proactive_assistant" to "proactive_assistant",
        "com.google.android.apps.playconsole" to "play_console",
        "com.google.android.apps.labs.language.tailwind" to "notebooklm",
        "com.adobe.lrmobile" to "lightroom",
        "com.theporter.android.customerapp" to "porter",
        "com.delhiveryConsigneeApp" to "delhivery",

        // Page 2 — Google Suite (11)
        "com.google.android.googlequicksearchbox" to "google_search",
        "com.google.android.apps.docs" to "google_drive",
        "com.google.android.apps.subscriptions.red" to "google_one",
        "com.google.android.videos" to "google_tv",
        "com.google.android.apps.walletnfcrel" to "google_wallet",
        "com.google.ar.lens" to "google_lens",
        "com.google.android.contacts" to "google_contacts",
        "com.google.android.apps.adm" to "find_hub",
        "com.google.android.apps.safetyhub" to "personal_safety",
        "com.google.android.apps.tachyon" to "google_meet",
        "com.google.android.apps.nbu.files" to "files_by_google",

        // App Drawer — ColorOS Core Utilities (15 additional; contacts_coloros is in byComponent & messages_coloros above)
        "com.coloros.calculator" to "calculator",
        "com.oplus.calendar" to "calendar_coloros",
        "com.coloros.alarmclock" to "clock_coloros",
        "com.coloros.compass2" to "compass_coloros",
        "com.coloros.filemanager" to "my_files_coloros",
        "com.coloros.gallery3d" to "photos_coloros",
        "com.coloros.note" to "notes_coloros",
        "com.coloros.soundrecorder" to "recorder_coloros",
        "com.coloros.video" to "videos_coloros",
        "com.coloros.backuprestore" to "clone_phone",
        "com.coloros.ocrscanner" to "osee_scanner",
        "com.coloros.translate" to "translate_coloros",
        "com.coloros.onekeylockscreen" to "screen_lock",
        "com.coloros.phonemanager" to "phone_manager",

        // App Drawer — Oppo AI, Ecosystem & SIM (14)
        "com.android.stk" to "airtel_alert_stk",
        "com.oplus.ai.magicstudio" to "ai_studio",
        "com.oplus.aiassistant" to "mind_pilot",
        "com.oplus.aimemory" to "mind_space",
        "com.heytap.cloud" to "ocloud",
        "com.heytap.music" to "music_coloros",
        "com.heytap.store" to "oppo_store",
        "com.oplus.member" to "my_oppo",
        "com.oplus.themestore" to "theme_store",
        "com.oplus.tips" to "tips_coloros",
        "com.oplus.consumerIRApp" to "ir_remote",
        "com.oneplus.brickmode" to "zen_space",
        "com.redteamobile.roaming" to "oroaming",
        "andes.oplus.documentsreader" to "documents_oplus",

        // App Drawer — Google Suite & Productivity (13 additional; google_messages mapped above)
        "com.google.android.apps.authenticator2" to "google_authenticator",
        "com.google.android.calendar" to "google_calendar",
        "com.google.android.apps.docs.editors.docs" to "google_docs",
        "com.google.android.keep" to "google_keep",
        "com.google.android.play.games" to "play_games",
        "com.google.chromeremotedesktop" to "remote_desktop",
        "com.google.android.apps.paidtasks" to "google_rewards",
        "notion.id" to "notion",
        "com.microsoft.teams" to "teams",
        "com.touchtype.swiftkey" to "swiftkey",
        "todolist.scheduleplanner.dailyplanner.todo.reminders" to "todoery",
        "com.Splitwise.SplitwiseMobile" to "splitwise",
        "com.obsidian.launcher" to "obsidian_launcher",

        // App Drawer — Social, Comms & India Services (14)
        "com.discord" to "discord",
        "com.linkedin.android" to "linkedin",
        "com.reddit.frontpage" to "reddit",
        "org.telegram.messenger" to "telegram",
        "com.twitter.android" to "x_twitter",
        "us.zoom.videomeetings" to "zoom",
        "com.myairtelapp" to "airtel",
        "com.bt.bms" to "bookmyshow",
        "com.yatra.base" to "yatra",
        "com.urbanclap.urbanclap" to "urban_company",
        "com.freedomrewardz" to "sbi_rewardz",
        "com.shell.sitibv.shellgoplusindia" to "shell_asia",
        "com.salon_surf" to "luzo",
        "com.diskwalaapp" to "diskwala",

        // App Drawer — Hardware, Niche Tools & Games (13)
        "com.molink.john.hummingbird" to "bebird",
        "com.sony.playmemories.mobile" to "imaging_edge",
        "com.tplink.tether" to "tplink_tether",
        "com.excellonsoft.bajajtriumph" to "triumph_india",
        "com.weartools.phonebattcomp" to "phone_battery_comp",
        "com.cookandroid.tuner" to "smart_kalimba",
        "com.app.wallstack" to "wallstack",
        "cs14.pixelperfect.iconpack.vera" to "vera_iconpack",
        "com.nearme.gamecenter" to "game_center",
        "jp.konami.masterduel" to "master_duel",
        "com.kitkagames.fallbuddies" to "stumble_guys",
        "com.busbercs.sugar" to "sugar_and_spice",
        "com.feralinteractive.xcom2_android" to "xcom_2",

        // System, Share & Connectivity (5)
        "com.android.bluetooth" to "bluetooth",
        "com.google.android.bluetooth" to "bluetooth",
        "com.oplus.bluetooth" to "bluetooth",
        "com.android.bips" to "print_service",
        "com.android.printspooler" to "print_service",
        "com.oplus.print" to "print_service",
        "com.coloros.print" to "print_service",
        "com.heytap.print" to "print_service",
        "com.coloros.oshare" to "oppo_share",
        "com.oplus.oshare" to "oppo_share",
        "com.heytap.oshare" to "oppo_share",
        "com.oplus.instantshare" to "oppo_share",
        "com.microsoft.appmanager" to "link_to_windows",
        "com.oplus.synergy" to "link_to_windows",
        "com.oplus.linker" to "link_to_windows",
        "com.heytap.linker" to "link_to_windows",
        "com.heytap.synergy" to "link_to_windows",
        "com.oplus.stdsp" to "package_installer",
        "com.google.android.packageinstaller" to "package_installer",
        "com.android.packageinstaller" to "package_installer",

        // Cross-theme companion Icon Pack APKs (2)
        "com.obsidian.iconpack.pixelcity" to "iconpack_pixelcity",
        "com.obsidian.iconpack.thickglass" to "iconpack_thickglass"
    )

    fun assetForShortcut(packageName: String, shortcutId: String, label: String): String? {
        val id = shortcutId.lowercase()
        val lbl = label.lowercase()
        if (packageName.equals("com.truecaller", ignoreCase = true)) {
            if (id.contains("message") || id.contains("sms") || id.contains("inbox") || lbl.contains("message")) {
                return "truecaller_messages"
            }
            if (id.contains("dial") || lbl.contains("dial") || lbl.contains("call")) {
                return "phone"
            }
        }
        if (packageName.equals("in.swiggy.android", ignoreCase = true)) {
            if (id.contains("instamart") || lbl.contains("instamart")) {
                return "instamart"
            }
        }
        return null
    }
}
