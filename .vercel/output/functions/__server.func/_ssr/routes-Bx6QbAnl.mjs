import { i as __toESM } from "../_runtime.mjs";
import { y as require_jsx_runtime, z as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
import { A as Calculator, C as Hand, D as Camera, E as Clock, O as Calendar, S as Image, T as Folder, _ as MessageSquare, b as LoaderCircle, c as StickyNote, d as Shield, f as ShieldAlert, g as OctagonX, h as Phone, i as Undo2, j as ArrowRight, k as CalendarClock, l as Sparkles, m as Radio, n as Volume2, o as Terminal, p as ScrollText, r as Users, s as Store, t as VolumeX, u as SlidersHorizontal, v as Map, w as Globe, x as LayoutGrid, y as Mail } from "../_libs/lucide-react.mjs";
import { n as toast, t as Toaster } from "../_libs/sonner.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { n as persist, r as create, t as createJSONStorage } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-Bx6QbAnl.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 font-medium select-none rounded-md text-sm min-h-11 px-4 transition-[background-color,color,opacity,scale,box-shadow] duration-150 ease-out active:not-disabled:scale-[0.96] disabled:opacity-40 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background", {
	variants: {
		variant: {
			primary: "bg-primary text-primary-foreground hover:bg-primary/90",
			ghost: "bg-transparent text-foreground hover:bg-card-2 shadow-[0_0_0_1px_rgba(255,255,255,0.08)] hover:shadow-[0_0_0_1px_rgba(255,255,255,0.14)]",
			quiet: "bg-card-2 text-foreground hover:bg-card-2/80",
			danger: "bg-danger text-foreground hover:bg-danger/90",
			ok: "bg-ok text-background hover:bg-ok/90"
		},
		size: {
			md: "min-h-11 px-4",
			sm: "min-h-10 px-3 text-xs",
			icon: "size-11 p-0"
		}
	},
	defaultVariants: {
		variant: "primary",
		size: "md"
	}
});
function Button({ className, variant, size, type = "button", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type,
		className: cn(buttonVariants({
			variant,
			size
		}), className),
		...props
	});
}
function Badge({ className, tone = "mute", children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[11px] tracking-wide uppercase", tone === "mute" && "bg-card-2 text-muted", tone === "ok" && "bg-ok/15 text-ok", tone === "warn" && "bg-warn/15 text-warn", tone === "danger" && "bg-danger/15 text-danger", tone === "live" && "bg-primary/12 text-primary", className),
		children
	});
}
function Panel({ title, kicker, actions, children, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: cn("rounded-xl bg-card p-4 shadow-[0_0_0_1px_rgba(255,255,255,0.08)]", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "mb-3 flex items-start justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [kicker ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-[11px] uppercase tracking-[0.16em] text-subtle",
					children: kicker
				}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-base font-medium leading-snug text-foreground",
					children: title
				})]
			}), actions ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex shrink-0 items-center gap-2",
				children: actions
			}) : null]
		}), children]
	});
}
function Led({ on, tone = "live" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: `inline-block size-1.5 rounded-full ${tone === "danger" ? "bg-danger" : tone === "ok" ? "bg-ok" : tone === "warn" ? "bg-warn" : "bg-primary"} ${on ? "led" : "opacity-30"}`,
		"aria-hidden": true
	});
}
var PERMISSION_GROUPS = [
	{
		id: "core",
		title: "DD core — without these, the operator is blind",
		blurb: "Turn these on first. Leave DD (or BeeDee) running in the foreground once, then lock it in the recents tray so Android does not kill it.",
		items: [
			{
				id: "a11y-service",
				name: "Accessibility service: DD / BeeDee",
				settingPath: "Settings → Accessibility → Installed apps → DD (or BeeDee) → On",
				why: "This is the hands. Tap, swipe, type, back, home, recents, and read the active window all ride this service.",
				required: true,
				risk: "high"
			},
			{
				id: "a11y-window-content",
				name: "Retrieve window content",
				settingPath: "Inside the DD accessibility screen → retrieve window content",
				why: "Lets DD see labels, buttons, and text on screen so it is not tapping blind.",
				required: true,
				risk: "high"
			},
			{
				id: "a11y-gestures",
				name: "Perform gestures",
				settingPath: "DD accessibility → perform gestures",
				why: "Tap, long-press, swipe, pinch, drag, and edge-back. Off = it can see but not act.",
				required: true,
				risk: "high"
			},
			{
				id: "a11y-view-ids",
				name: "Report view IDs",
				settingPath: "DD accessibility → report view IDs",
				why: "Stable widget IDs beat fuzzy screenshot matching. Required for learning from your takeovers.",
				required: true,
				risk: "medium"
			},
			{
				id: "a11y-web",
				name: "Enhanced web accessibility",
				settingPath: "DD accessibility → enhanced web content",
				why: "Chrome, Gmail webview, and in-app browsers expose real DOM nodes instead of a flat picture.",
				required: true,
				risk: "medium"
			},
			{
				id: "a11y-screenshot",
				name: "Interactive screenshots",
				settingPath: "DD accessibility → take screenshot / interactive screenshot",
				why: "When a screen has no view IDs (games, some banks, custom canvas), DD still needs a picture to observe.",
				required: true,
				risk: "high"
			},
			{
				id: "query-all-packages",
				name: "Query all packages / package visibility",
				settingPath: "Granted at install; confirm Settings → Apps → DD → Open by default is not restricted",
				why: "DD must be allowed to see Phone, Messages, Chrome, Grok — not only apps it shipped with.",
				required: true,
				risk: "medium"
			},
			{
				id: "usage-access",
				name: "Usage access",
				settingPath: "Settings → Apps → Special app access → Usage access → DD → On",
				why: "Tells DD which app is in front so it does not type into the wrong one after a notification.",
				required: true,
				risk: "medium"
			}
		]
	},
	{
		id: "overlay",
		title: "Overlay, lock screen, and stay-alive",
		blurb: "Android will freeze a background operator. These keep DD awake, visible on the lock screen, and able to draw a control cue over whatever is open.",
		items: [
			{
				id: "draw-over",
				name: "Display over other apps",
				settingPath: "Settings → Apps → Special app access → Display over other apps → DD → On",
				why: "CONTROL NEEDED and PASS BACK cues must appear on top of Chrome, Messages, or a bank confirm sheet.",
				required: true,
				risk: "high"
			},
			{
				id: "popup-background",
				name: "Display pop-up windows while in background",
				settingPath: "Settings → Apps → DD → Other permissions → Display pop-up windows (background)",
				why: "OEM (Xiaomi, Oppo, Vivo, Samsung). Without it, the cue never appears if DD is not the focused app.",
				required: true,
				risk: "medium",
				oem: "Xiaomi / Oppo / Vivo / Samsung"
			},
			{
				id: "lock-screen",
				name: "Show on lock screen",
				settingPath: "Settings → Apps → DD → Notifications → Lock screen → Show / Alert",
				why: "A 7am schedule cannot wait for you to unlock. The cue must wake the panel.",
				required: true,
				risk: "medium"
			},
			{
				id: "turn-screen-on",
				name: "Turn screen on for notifications",
				settingPath: "Settings → Apps → DD → Notifications → Pop on screen / Wake screen",
				why: "Scheduled jobs fail silently on a dark display. DD needs the panel awake to observe.",
				required: true,
				risk: "low"
			},
			{
				id: "full-screen-intent",
				name: "Full-screen intents",
				settingPath: "Settings → Apps → Special app access → Full screen notifications → DD",
				why: "CONTROL NEEDED is not a quiet badge. It must take the screen when you have to grab the phone.",
				required: true,
				risk: "medium"
			},
			{
				id: "battery-unrestricted",
				name: "Battery: Unrestricted",
				settingPath: "Settings → Apps → DD → Battery → Unrestricted (not Optimized)",
				why: "Optimized = Android kills the accessibility service after minutes. Unrestricted is mandatory.",
				required: true,
				risk: "low"
			},
			{
				id: "ignore-optimizations",
				name: "Ignore battery optimizations",
				settingPath: "Settings → Apps → Special app access → Battery optimization → All apps → DD → Don't optimize",
				why: "Second lock against Doze. Both this and Unrestricted must be set.",
				required: true,
				risk: "low"
			},
			{
				id: "autostart",
				name: "Autostart / auto-run",
				settingPath: "Settings → Apps → DD → Autostart (or Mobile Manager / App launch)",
				why: "After reboot, accessibility dies. Autostart brings DD back so the morning sweep still runs.",
				required: true,
				risk: "low",
				oem: "Samsung / Xiaomi / Oppo / Vivo / Huawei"
			},
			{
				id: "boot",
				name: "Run at startup (BOOT_COMPLETED)",
				settingPath: "Granted in-app; confirm no OEM 'app launch → manage manually' is blocking it",
				why: "Pairs with autostart. If this is off, every reboot is a dead operator until you open DD by hand.",
				required: true,
				risk: "low"
			},
			{
				id: "fg-service",
				name: "Foreground service (dataSync / specialUse)",
				settingPath: "Granted at install; keep the persistent DD notification — do not swipe it away",
				why: "The ongoing notification is the keep-alive. Swiping it is the same as stopping DD.",
				required: true,
				risk: "low"
			},
			{
				id: "wake-lock",
				name: "Wake lock",
				settingPath: "Granted at install",
				why: "Holds the CPU awake for a running task so a 40-step follow-along does not freeze mid-swipe.",
				required: true,
				risk: "low"
			},
			{
				id: "exact-alarm",
				name: "Schedule exact alarms",
				settingPath: "Settings → Apps → Special app access → Alarms & reminders → DD → On",
				why: "In-phone timers for standing orders. Without exact alarms, 7:00 becomes 'sometime later'.",
				required: true,
				risk: "low"
			},
			{
				id: "background-activity",
				name: "Allow background activity",
				settingPath: "Settings → Apps → DD → Mobile data & Wi-Fi → Background data On; Battery → Allow background",
				why: "Data + CPU in background. Needed when Grok dispatches from this deck while the phone is in a pocket.",
				required: true,
				risk: "medium"
			}
		]
	},
	{
		id: "nav",
		title: "Navigation actions DD must be allowed to fire",
		blurb: "These are accessibility actions, not separate Android permissions — they still have to be enabled on the DD service. If any are missing, a task dies the first time it needs Back.",
		items: [
			{
				id: "act-home",
				name: "GLOBAL_ACTION_HOME",
				settingPath: "DD accessibility → allowed actions → Home",
				why: "Every task starts from a known place. Home is how DD resets when it is lost.",
				required: true,
				risk: "medium"
			},
			{
				id: "act-back",
				name: "GLOBAL_ACTION_BACK",
				settingPath: "DD accessibility → allowed actions → Back",
				why: "Closes sheets, keyboards, and dead ends without tapping a tiny X.",
				required: true,
				risk: "medium"
			},
			{
				id: "act-recents",
				name: "GLOBAL_ACTION_RECENTS",
				settingPath: "DD accessibility → allowed actions → Recents",
				why: "Switches to an already-open app instead of launching a second copy.",
				required: true,
				risk: "medium"
			},
			{
				id: "act-notifications",
				name: "GLOBAL_ACTION_NOTIFICATIONS",
				settingPath: "DD accessibility → notifications shade",
				why: "Reads badges and clears noisy tiles before a task so a banner does not steal a tap.",
				required: true,
				risk: "medium"
			},
			{
				id: "act-quick",
				name: "GLOBAL_ACTION_QUICK_SETTINGS",
				settingPath: "DD accessibility → quick settings",
				why: "Wi-Fi, flashlight, Do Not Disturb — only when a task names them.",
				required: false,
				risk: "medium"
			},
			{
				id: "act-power",
				name: "GLOBAL_ACTION_POWER_DIALOG",
				settingPath: "DD accessibility → power dialog",
				why: "Rare. Leave off unless a task needs restart. Never for lock-out.",
				required: false,
				risk: "high"
			},
			{
				id: "act-lock",
				name: "GLOBAL_ACTION_LOCK_SCREEN",
				settingPath: "DD accessibility → lock screen",
				why: "Locks after a task so the phone is not left open. Optional.",
				required: false,
				risk: "medium"
			},
			{
				id: "act-split",
				name: "Split screen",
				settingPath: "DD accessibility → split screen",
				why: "Only if you want follow-along with Grok on one side and the target app on the other.",
				required: false,
				risk: "low"
			},
			{
				id: "act-set-text",
				name: "ACTION_SET_TEXT / paste",
				settingPath: "DD accessibility → type / set text",
				why: "Types into fields. Passwords still stay confirm-on-phone — DD will cue CONTROL, not fill secrets.",
				required: true,
				risk: "high"
			},
			{
				id: "clipboard-read",
				name: "Read clipboard",
				settingPath: "Settings → Apps → DD → Permissions / Privacy → Clipboard",
				why: "Paste a code you copied. DD will not scrape the clipboard on a timer.",
				required: false,
				risk: "high"
			},
			{
				id: "clipboard-write",
				name: "Write clipboard",
				settingPath: "Granted with accessibility type/paste",
				why: "Lets DD paste a drafted message. Send is still confirm-on-phone.",
				required: false,
				risk: "medium"
			}
		]
	},
	{
		id: "notify",
		title: "Notifications",
		blurb: "DD needs to speak and cue. It does not need to become your notification listener for every app.",
		items: [
			{
				id: "post-notify",
				name: "Post notifications",
				settingPath: "Settings → Apps → DD → Notifications → All → On",
				why: "CONTROL NEEDED, PASS BACK, and schedule fires are notifications. If this is off, you will miss the queue.",
				required: true,
				risk: "low"
			},
			{
				id: "notify-channels",
				name: "Channels: Control, Passback, Schedule, Voice",
				settingPath: "Settings → Apps → DD → Notifications → keep all four channels alerting, not silent",
				why: "Silent channels = a queue that never rings. Control must be urgent; schedule can be default.",
				required: true,
				risk: "low"
			},
			{
				id: "notify-listener",
				name: "Notification listener access",
				settingPath: "Settings → Apps → Special app access → Notification access → DD",
				why: "Optional. Lets DD count unread tiles without opening apps. Do not grant if you do not want shade reading.",
				required: false,
				risk: "high"
			},
			{
				id: "dnd",
				name: "Do Not Disturb access",
				settingPath: "Settings → Apps → Special app access → Do Not Disturb → DD",
				why: "Only if you want Jarvis to pause DND for a control cue. Off by default.",
				required: false,
				risk: "medium"
			}
		]
	},
	{
		id: "capture",
		title: "Camera, mic, and screen capture",
		blurb: "Grant only what the jobs need. Mic and camera are off until you want spoken direction or document shots.",
		items: [
			{
				id: "media-projection",
				name: "Screen capture (MediaProjection)",
				settingPath: "System prompt the first time DD observes a canvas / game / custom view",
				why: "Fallback when accessibility trees are empty. Confirm each session if Android asks.",
				required: false,
				risk: "high"
			},
			{
				id: "mic",
				name: "Microphone",
				settingPath: "Settings → Apps → DD → Permissions → Microphone → Allow only while using",
				why: "Spoken direction to this deck and on-device confirm. Not always-on room listen.",
				required: false,
				risk: "high"
			},
			{
				id: "camera",
				name: "Camera",
				settingPath: "Settings → Apps → DD → Permissions → Camera → Allow only while using",
				why: "Only for tasks that say 'take a photo of the balcony / receipt / job site'.",
				required: false,
				risk: "medium"
			},
			{
				id: "record-audio",
				name: "Record audio",
				settingPath: "Same as Microphone; keep 'while using'",
				why: "Voice notes. Never background record.",
				required: false,
				risk: "high"
			}
		]
	},
	{
		id: "comms",
		title: "Phone, SMS, contacts — optional, high blast radius",
		blurb: "DD can drive the Phone and Messages apps through accessibility without these. Grant the extras only if you want it to place calls or read threads without opening the UI. Sends always confirm-on-phone.",
		items: [
			{
				id: "call-phone",
				name: "Call phone",
				settingPath: "Settings → Apps → DD → Permissions → Phone → Allow",
				why: "Places a call without opening the Dialer UI. Still confirm-on-phone before it connects.",
				required: false,
				risk: "high"
			},
			{
				id: "read-phone-state",
				name: "Read phone state",
				settingPath: "Settings → Apps → DD → Permissions → Phone",
				why: "Knows in-call vs idle so a schedule does not steal the screen mid-call.",
				required: false,
				risk: "medium"
			},
			{
				id: "call-log",
				name: "Read call log",
				settingPath: "Settings → Apps → DD → Permissions → Call logs",
				why: "Missed-call briefings. Off unless you want that in the morning sweep.",
				required: false,
				risk: "high"
			},
			{
				id: "answer-calls",
				name: "Answer phone calls",
				settingPath: "Settings → Apps → DD → Permissions → Phone → Answer",
				why: "Almost never. Leave denied. You answer; DD does not.",
				required: false,
				risk: "never",
				neverGrant: true
			},
			{
				id: "sms-read",
				name: "Read SMS",
				settingPath: "Settings → Apps → DD → Permissions → SMS → Read",
				why: "Prefer driving the Messages app. Direct SMS read is a wider leak.",
				required: false,
				risk: "high"
			},
			{
				id: "sms-send",
				name: "Send SMS",
				settingPath: "Settings → Apps → DD → Permissions → SMS → Send",
				why: "Deny. Draft in Messages; you tap Send. Same rule as Grok: no silent sends.",
				required: false,
				risk: "never",
				neverGrant: true
			},
			{
				id: "contacts-read",
				name: "Read contacts",
				settingPath: "Settings → Apps → DD → Permissions → Contacts → Read",
				why: "Resolves names when you say 'text the property manager'. Optional if you always name the number.",
				required: false,
				risk: "medium"
			},
			{
				id: "contacts-write",
				name: "Write contacts",
				settingPath: "Settings → Apps → DD → Permissions → Contacts → Write",
				why: "Only for 'save this number' tasks. Off by default.",
				required: false,
				risk: "medium"
			},
			{
				id: "default-sms",
				name: "Set DD as default SMS app",
				settingPath: "Settings → Apps → Default apps → SMS",
				why: "Never. DD is an operator, not your messenger.",
				required: false,
				risk: "never",
				neverGrant: true
			},
			{
				id: "default-phone",
				name: "Set DD as default phone app",
				settingPath: "Settings → Apps → Default apps → Phone",
				why: "Never.",
				required: false,
				risk: "never",
				neverGrant: true
			},
			{
				id: "default-assist",
				name: "Default assistant",
				settingPath: "Settings → Apps → Default apps → Digital assistant",
				why: "Optional. Grok can be the assistant; DD stays the hands. Do not make DD the assistant.",
				required: false,
				risk: "medium"
			}
		]
	},
	{
		id: "calendar",
		title: "Calendar, mail, accounts",
		blurb: "Prefer opening Calendar and Gmail through the docked apps. Direct data access is extra.",
		items: [
			{
				id: "cal-read",
				name: "Read calendar",
				settingPath: "Settings → Apps → DD → Permissions → Calendar → Read",
				why: "Lets a schedule briefing list today's jobs without opening the Calendar UI.",
				required: false,
				risk: "medium"
			},
			{
				id: "cal-write",
				name: "Write calendar",
				settingPath: "Settings → Apps → DD → Permissions → Calendar → Write",
				why: "Only for 'put this on the calendar' tasks. Confirm-on-phone before save if it looks like a send.",
				required: false,
				risk: "medium"
			},
			{
				id: "accounts",
				name: "Google account access",
				settingPath: "Settings → Accounts → Google → Apps with account access",
				why: "Do not give DD your Google password. Drive Gmail as an app, not as an account client.",
				required: false,
				risk: "never",
				neverGrant: true
			}
		]
	},
	{
		id: "files",
		title: "Files, photos, media",
		blurb: "Job-site photos and invoices live here. Grant the photo library if you want 'find last week's balcony shot'.",
		items: [
			{
				id: "photos",
				name: "Photos and videos",
				settingPath: "Settings → Apps → DD → Permissions → Photos and videos → Allow (or Selected)",
				why: "Selected is enough. All photos only if tasks need a full search.",
				required: false,
				risk: "medium"
			},
			{
				id: "audio-files",
				name: "Music and audio",
				settingPath: "Settings → Apps → DD → Permissions → Music and audio",
				why: "Rare. Off unless a task plays a file.",
				required: false,
				risk: "low"
			},
			{
				id: "all-files",
				name: "All files access (MANAGE_EXTERNAL_STORAGE)",
				settingPath: "Settings → Apps → Special app access → All files access → DD",
				why: "Too wide. Prefer Photos + the Files app via accessibility.",
				required: false,
				risk: "high"
			},
			{
				id: "media-location",
				name: "Media location extras",
				settingPath: "Photos permission sheet → include location",
				why: "Only for geotagged job-site photos.",
				required: false,
				risk: "medium"
			}
		]
	},
	{
		id: "location",
		title: "Location and nearby",
		blurb: "Maps tasks work through the Maps app. Direct location is optional.",
		items: [
			{
				id: "loc-fine",
				name: "Precise location",
				settingPath: "Settings → Apps → DD → Permissions → Location → Precise → While using",
				why: "Only while using. Never Allow all the time unless you have a field-dispatch job that needs it.",
				required: false,
				risk: "high"
			},
			{
				id: "loc-coarse",
				name: "Approximate location",
				settingPath: "Same Location sheet → Approximate",
				why: "Enough for weather / city. Prefer this over precise.",
				required: false,
				risk: "medium"
			},
			{
				id: "loc-bg",
				name: "Background location",
				settingPath: "Location → Allow all the time",
				why: "Deny. DD is not a tracker.",
				required: false,
				risk: "never",
				neverGrant: true
			},
			{
				id: "nearby",
				name: "Nearby devices / Bluetooth",
				settingPath: "Settings → Apps → DD → Permissions → Nearby devices",
				why: "Only for 'connect the job-site speaker / printer' tasks.",
				required: false,
				risk: "medium"
			}
		]
	},
	{
		id: "settings",
		title: "System settings DD should not own",
		blurb: "A few writes are useful (brightness for a photo). Most are a lock-out risk.",
		items: [
			{
				id: "write-settings",
				name: "Modify system settings",
				settingPath: "Settings → Apps → Special app access → Modify system settings → DD",
				why: "Brightness, volume, timeout for a task. Do not allow network or default-app changes.",
				required: false,
				risk: "high"
			},
			{
				id: "write-secure",
				name: "Write secure settings",
				settingPath: "Not user-toggleable without ADB",
				why: "Never. If a guide asks for this, ignore it.",
				required: false,
				risk: "never",
				neverGrant: true
			},
			{
				id: "device-admin",
				name: "Device admin / device owner",
				settingPath: "Settings → Security → Device admin apps",
				why: "Never. DD is not an MDM.",
				required: false,
				risk: "never",
				neverGrant: true
			},
			{
				id: "unknown-apps",
				name: "Install unknown apps",
				settingPath: "Settings → Apps → Special app access → Install unknown apps",
				why: "Never for DD.",
				required: false,
				risk: "never",
				neverGrant: true
			},
			{
				id: "default-home",
				name: "Set DD as default Home / launcher",
				settingPath: "Settings → Apps → Default apps → Home app",
				why: "Never. You keep your launcher. We only require app placement on page 1.",
				required: false,
				risk: "never",
				neverGrant: true
			},
			{
				id: "accessibility-shortcut",
				name: "Volume-key accessibility shortcut",
				settingPath: "Settings → Accessibility → Accessibility shortcut → DD",
				why: "Useful. Triple-tap volume to kill DD if a gesture goes wrong.",
				required: false,
				risk: "low"
			}
		]
	},
	{
		id: "oem",
		title: "OEM traps (Samsung, Pixel, Xiaomi, Oppo, Vivo, Huawei)",
		blurb: "Stock Android is not the problem. OEM 'battery' and 'auto-start' screens are. Match your brand and flip every one of these.",
		items: [
			{
				id: "samsung-sleep",
				name: "Samsung: Sleeping apps / Deep sleeping — exclude DD",
				settingPath: "Settings → Battery and device care → Battery → Background usage limits → Never sleeping apps → add DD",
				why: "Sleeping apps kill accessibility overnight. Morning sweep will fail.",
				required: true,
				risk: "low",
				oem: "Samsung"
			},
			{
				id: "samsung-autorun",
				name: "Samsung: Auto run at start-up",
				settingPath: "Settings → Apps → DD → Battery → Optimize battery usage → All → DD off",
				why: "Pairs with Never sleeping.",
				required: true,
				risk: "low",
				oem: "Samsung"
			},
			{
				id: "pixel-adaptive",
				name: "Pixel: Adaptive battery exempt",
				settingPath: "Settings → Battery → Adaptive preferences → Adaptive battery → Off for DD, or Unrestricted",
				why: "Adaptive battery will starve an operator that you only open by voice.",
				required: true,
				risk: "low",
				oem: "Pixel"
			},
			{
				id: "xiaomi-autostart",
				name: "Xiaomi / HyperOS: Autostart + lock in recents",
				settingPath: "Security / Permissions → Autostart → DD On. Recents → DD → lock (padlock)",
				why: "MIUI will still kill Unrestricted apps unless autostart and recents-lock are both on.",
				required: true,
				risk: "low",
				oem: "Xiaomi"
			},
			{
				id: "xiaomi-popup",
				name: "Xiaomi: Display pop-up windows + start in background",
				settingPath: "Settings → Apps → DD → Other permissions → Pop-up, Start in background, Show on lock screen",
				why: "Three separate MIUI toggles. Missing one = silent failure.",
				required: true,
				risk: "medium",
				oem: "Xiaomi"
			},
			{
				id: "oppo-high-power",
				name: "Oppo / OnePlus / Vivo: High background power consumption",
				settingPath: "Settings → Battery → More settings / App battery management → DD → Allow high background power",
				why: "ColorOS/Funtouch sleep apps that are not 'high power'.",
				required: true,
				risk: "low",
				oem: "Oppo / Vivo / OnePlus"
			},
			{
				id: "huawei-launch",
				name: "Huawei / Honor: App launch manage → manual, all three on",
				settingPath: "Settings → Battery → App launch → DD → Manage manually → Auto-launch, Secondary, Run in background",
				why: "All three sliders. Manage automatically will undo them after a few days.",
				required: true,
				risk: "low",
				oem: "Huawei / Honor"
			}
		]
	},
	{
		id: "confirm",
		title: "Always confirm-on-phone — DD must stop and cue CONTROL",
		blurb: "These are not Android toggles. They are standing orders. If a task hits one, Jarvis raises the control queue, speaks, and waits. You do the step. Then you pass back.",
		items: [
			{
				id: "never-password",
				name: "Passwords, PIN, pattern, biometrics",
				settingPath: "You type these. Autofill stays yours. DD never owns a password manager.",
				why: "If a field is a password, CONTROL NEEDED. Learn the layout, not the secret.",
				required: true,
				risk: "never",
				neverGrant: true
			},
			{
				id: "never-2fa",
				name: "2FA / SMS codes / authenticator",
				settingPath: "You read the code. You may paste. DD does not harvest it.",
				why: "Same as passwords. Cue, wait, pass back.",
				required: true,
				risk: "never",
				neverGrant: true
			},
			{
				id: "never-captcha",
				name: "CAPTCHA / bot walls",
				settingPath: "You solve. DD watches the next screen to learn the path after.",
				why: "Accessibility on a CAPTCHA is a policy violation waiting to happen. Hands to you.",
				required: true,
				risk: "never",
				neverGrant: true
			},
			{
				id: "never-purchase",
				name: "Purchases, checkout, Apple/Google Pay, bank confirm",
				settingPath: "You tap Pay. DD may fill a cart only if you said so, then stop.",
				why: "Grok DD contract: purchases stay confirm-on-phone.",
				required: true,
				risk: "never",
				neverGrant: true
			},
			{
				id: "never-send",
				name: "Send, post, publish, share to story",
				settingPath: "Draft allowed. Send is yours.",
				why: "Grok DD contract: sends stay confirm-on-phone.",
				required: true,
				risk: "never",
				neverGrant: true
			},
			{
				id: "never-bank",
				name: "Banking, payroll, tax, crypto",
				settingPath: "Open the app yourself. DD may observe a non-secret screen only if you pass back into it.",
				why: "Too easy to mis-tap. Follow-along with you in the chair.",
				required: true,
				risk: "never",
				neverGrant: true
			}
		]
	},
	{
		id: "apps",
		title: "Per-app permissions for the docked set",
		blurb: "DD drives these apps. Each one must be on page 1 (see Dock), labels visible, not inside a folder, not in a Private Space / Secure Folder.",
		items: [
			{
				id: "app-phone",
				name: "Phone app: notifications + contacts (optional)",
				settingPath: "Settings → Apps → Phone → Notifications On. Do not hide the icon.",
				why: "Dock slot 1. Missed-call badge must be visible from the home screen.",
				required: true,
				risk: "low"
			},
			{
				id: "app-messages",
				name: "Messages: notifications, not default-replaced",
				settingPath: "Settings → Apps → Messages → Notifications On. Keep it the SMS app.",
				why: "Dock slot 2. DD drafts here. You send.",
				required: true,
				risk: "low"
			},
			{
				id: "app-chrome",
				name: "Chrome: notifications off is fine; JavaScript on",
				settingPath: "Chrome → Settings → turn off Lite / data saver that strips pages",
				why: "Dock slot 3. Enhanced web accessibility needs a real page.",
				required: true,
				risk: "low"
			},
			{
				id: "app-camera",
				name: "Camera: allow while using",
				settingPath: "Settings → Apps → Camera → Permissions → Camera",
				why: "Dock slot 4. Fast capture for job photos.",
				required: true,
				risk: "low"
			},
			{
				id: "app-grok",
				name: "Grok: notifications On, battery Unrestricted",
				settingPath: "Settings → Apps → Grok → Notifications + Battery Unrestricted",
				why: "Dock slot 5. This is how a PC-side dispatch reaches the handset.",
				required: true,
				risk: "low"
			},
			{
				id: "app-dd",
				name: "DD / BeeDee: persistent notification pinned",
				settingPath: "Keep the DD foreground notification. Lock DD in Recents.",
				why: "Must be on page 1 (grid), not only in the app drawer.",
				required: true,
				risk: "low"
			},
			{
				id: "app-settings",
				name: "Settings icon on page 1",
				settingPath: "Launcher → drag Settings to row 1 col 1 of the dock map",
				why: "When a permission is missing, follow-along has to open Settings without searching.",
				required: true,
				risk: "low"
			}
		]
	}
];
var ALL_PERMISSIONS = PERMISSION_GROUPS.flatMap((g) => g.items);
var REQUIRED_PERMISSION_IDS = ALL_PERMISSIONS.filter((p) => p.required && !p.neverGrant).map((p) => p.id);
var NEVER_GRANT_IDS = ALL_PERMISSIONS.filter((p) => p.neverGrant).map((p) => p.id);
var DOCK_SLOTS = [
	{
		id: "grid-0-0",
		zone: "grid",
		row: 0,
		col: 0,
		app: "Settings",
		why: "Permission repairs start here. Searching Settings mid-task is how operators get lost.",
		required: true
	},
	{
		id: "grid-0-1",
		zone: "grid",
		row: 0,
		col: 1,
		app: "Photos",
		why: "Job-site stills and invoices. First screen, not a folder.",
		required: true
	},
	{
		id: "grid-0-2",
		zone: "grid",
		row: 0,
		col: 2,
		app: "Calendar",
		why: "Today's jobs. DD opens this for the morning sweep.",
		required: true
	},
	{
		id: "grid-0-3",
		zone: "grid",
		row: 0,
		col: 3,
		app: "Maps",
		why: "Addresses without a search. Keep it labeled Maps, not a themed icon.",
		required: true
	},
	{
		id: "grid-1-0",
		zone: "grid",
		row: 1,
		col: 0,
		app: "Files",
		why: "PDFs, contracts, material lists.",
		required: true
	},
	{
		id: "grid-1-1",
		zone: "grid",
		row: 1,
		col: 1,
		app: "Clock",
		why: "Alarms and timers DD can set without hunting.",
		required: true
	},
	{
		id: "grid-1-2",
		zone: "grid",
		row: 1,
		col: 2,
		app: "Contacts",
		why: "Property managers, crew, suppliers — open, don't search.",
		required: true
	},
	{
		id: "grid-1-3",
		zone: "grid",
		row: 1,
		col: 3,
		app: "Play Store",
		why: "Updates and installs stay confirm-on-phone, but the icon must be findable.",
		required: true
	},
	{
		id: "grid-2-0",
		zone: "grid",
		row: 2,
		col: 0,
		app: "Gmail",
		why: "Mail as an app, not a Chrome tab. Labels on.",
		required: true
	},
	{
		id: "grid-2-1",
		zone: "grid",
		row: 2,
		col: 1,
		app: "Notes",
		why: "Scratch pad for a follow-along. Keep a stock notes app, not a hidden one.",
		required: true
	},
	{
		id: "grid-2-2",
		zone: "grid",
		row: 2,
		col: 2,
		app: "Calculator",
		why: "Materials and invoices. Fast launch from page 1.",
		required: false
	},
	{
		id: "grid-2-3",
		zone: "grid",
		row: 2,
		col: 3,
		app: "DD",
		why: "The operator itself must be on page 1 so you can Start it after a reboot without a drawer search.",
		required: true
	},
	{
		id: "grid-3-0",
		zone: "grid",
		row: 3,
		col: 0,
		app: "—",
		why: "Leave empty. Overflow icons hide the map DD learned.",
		required: false
	},
	{
		id: "grid-3-1",
		zone: "grid",
		row: 3,
		col: 1,
		app: "—",
		why: "Leave empty.",
		required: false
	},
	{
		id: "grid-3-2",
		zone: "grid",
		row: 3,
		col: 2,
		app: "—",
		why: "Leave empty.",
		required: false
	},
	{
		id: "grid-3-3",
		zone: "grid",
		row: 3,
		col: 3,
		app: "—",
		why: "Leave empty.",
		required: false
	},
	{
		id: "dock-0",
		zone: "dock",
		col: 0,
		app: "Phone",
		why: "Always-left. Muscle memory for missed calls.",
		required: true
	},
	{
		id: "dock-1",
		zone: "dock",
		col: 1,
		app: "Messages",
		why: "Draft here. You send.",
		required: true
	},
	{
		id: "dock-2",
		zone: "dock",
		col: 2,
		app: "Chrome",
		why: "Center of the dock. Web tasks start here, not a random PWA.",
		required: true
	},
	{
		id: "dock-3",
		zone: "dock",
		col: 3,
		app: "Camera",
		why: "One tap from pocket. Job photos.",
		required: true
	},
	{
		id: "dock-4",
		zone: "dock",
		col: 4,
		app: "Grok",
		why: "Always-right. Voice + dispatch land here.",
		required: true
	}
];
var DOCK_RULES = [
	"Page 1 only for every required app. App drawer does not count.",
	"No folders. DD cannot see inside a folder without extra taps it will get wrong.",
	"App labels ON. Themed icon packs that drop names are banned.",
	"No Private Space / Secure Folder / second profile for these apps.",
	"Prefer 3-button navigation. Gesture-only back is less reliable for an operator.",
	"Keep the navigation bar visible. Immersive/hide-nav games of hide-and-seek fail tasks.",
	"One home screen panel if you can. Extra panels mean DD swipes the wrong way.",
	"Do not hide the status bar. Badges are part of the briefing.",
	"Lock DD in Recents (padlock / keep open).",
	"Brightness high enough to read labels. Auto is fine; pitch-black is not.",
	"After you match this map, confirm it here. Dispatch stays locked until you do."
];
var APP_ICON = {
	Settings: "sliders",
	Photos: "image",
	Calendar: "calendar",
	Maps: "map",
	Files: "folder",
	Clock: "clock",
	Contacts: "users",
	"Play Store": "store",
	Gmail: "mail",
	Notes: "sticky",
	Calculator: "calc",
	DD: "radio",
	Phone: "phone",
	Messages: "message",
	Chrome: "globe",
	Camera: "camera",
	Grok: "spark"
};
function nid() {
	return typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `id-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
function defaultGrants() {
	const g = {};
	for (const p of ALL_PERMISSIONS) g[p.id] = p.neverGrant ? "denied" : "pending";
	return g;
}
function defaultDock() {
	const d = {};
	for (const s of DOCK_SLOTS) d[s.id] = false;
	return d;
}
var SEED_JOBS = [{
	id: "job-morning",
	name: "Morning sweep",
	prompt: "Check DD status. If online, observe the home screen and confirm the dock map. Report badge counts you can see without opening private content. Do not send, pay, or type passwords.",
	cadence: "daily",
	time: "07:00",
	enabled: true,
	automationId: "5d22f1d7-da33-4f26-b409-3c37c03d5073",
	note: "Live Grok automation — 7:00 America/Chicago"
}, {
	id: "job-messages",
	name: "Unread Messages pass",
	prompt: "Open Messages. Count unread threads. Do not open banking or 2FA texts. Draft nothing. Report names and recency only.",
	cadence: "weekdays",
	time: "17:30",
	enabled: false,
	note: "Arm after the dock is confirmed"
}];
var useJarvis = create()(persist((set, get) => ({
	hydrated: false,
	view: "command",
	voiceOn: true,
	voiceId: "leo",
	linkOnline: false,
	grants: defaultGrants(),
	dockChecks: defaultDock(),
	dockConfirmed: false,
	missions: [],
	activeMissionId: null,
	handoffs: [],
	jobs: SEED_JOBS,
	traces: [],
	setHydrated: () => set({ hydrated: true }),
	setView: (view) => set({ view }),
	setVoiceOn: (voiceOn) => set({ voiceOn }),
	setVoiceId: (voiceId) => set({ voiceId }),
	setLinkOnline: (linkOnline) => set({ linkOnline }),
	setGrant: (id, grant) => {
		if (NEVER_GRANT_IDS.includes(id) && grant === "allowed") return;
		set({ grants: {
			...get().grants,
			[id]: grant
		} });
	},
	allowAllRequired: () => {
		const grants = { ...get().grants };
		for (const id of REQUIRED_PERMISSION_IDS) grants[id] = "allowed";
		for (const id of NEVER_GRANT_IDS) grants[id] = "denied";
		set({ grants });
	},
	resetGrants: () => set({ grants: defaultGrants() }),
	toggleDock: (id) => {
		const dockChecks = {
			...get().dockChecks,
			[id]: !get().dockChecks[id]
		};
		set({
			dockChecks,
			dockConfirmed: DOCK_SLOTS.filter((s) => s.required).every((s) => dockChecks[s.id]) ? get().dockConfirmed : false
		});
	},
	markAllDock: (on) => {
		const dockChecks = {};
		for (const s of DOCK_SLOTS) dockChecks[s.id] = on ? true : false;
		set({
			dockChecks,
			dockConfirmed: on ? get().dockConfirmed : false
		});
	},
	confirmDock: (on) => set({ dockConfirmed: on }),
	startMission: (prompt) => {
		const id = nid();
		set({
			missions: [{
				id,
				createdAt: Date.now(),
				prompt,
				plan: null,
				status: "planning",
				currentStep: 0,
				log: [{
					t: Date.now(),
					text: "Direction received."
				}]
			}, ...get().missions],
			activeMissionId: id
		});
		return id;
	},
	attachPlan: (id, plan, blockedReason) => {
		set({ missions: get().missions.map((m) => m.id !== id ? m : {
			...m,
			plan,
			status: blockedReason ? "blocked" : plan?.followRequired ? "follow" : "running",
			log: [...m.log, {
				t: Date.now(),
				text: blockedReason ? `Blocked: ${blockedReason}` : plan ? `Plan ready — ${plan.complexity === "follow" ? "follow-along" : "auto"}.` : "No plan."
			}]
		}) });
	},
	setMissionStatus: (id, status) => {
		set({ missions: get().missions.map((m) => m.id === id ? {
			...m,
			status
		} : m) });
	},
	addLog: (id, text) => {
		set({ missions: get().missions.map((m) => m.id === id ? {
			...m,
			log: [...m.log, {
				t: Date.now(),
				text
			}]
		} : m) });
	},
	advanceStep: (id) => {
		const m = get().missions.find((x) => x.id === id);
		if (!m?.plan) return;
		const next = m.currentStep + 1;
		if (next >= m.plan.steps.length) {
			set({ missions: get().missions.map((x) => x.id === id ? {
				...x,
				currentStep: next,
				status: "complete",
				log: [...x.log, {
					t: Date.now(),
					text: "Task complete."
				}]
			} : x) });
			return;
		}
		set({ missions: get().missions.map((x) => x.id === id ? {
			...x,
			currentStep: next,
			log: [...x.log, {
				t: Date.now(),
				text: `Step ${next + 1}: ${x.plan?.steps[next]?.title}`
			}]
		} : x) });
	},
	stopMission: (id) => {
		set({ missions: get().missions.map((m) => m.id === id ? {
			...m,
			status: "stopped",
			log: [...m.log, {
				t: Date.now(),
				text: "Stopped."
			}]
		} : m) });
	},
	raiseControl: (missionId, reason, screen) => {
		const id = nid();
		set({
			handoffs: [{
				id,
				kind: "control",
				missionId,
				reason,
				screen,
				createdAt: Date.now(),
				status: "open"
			}, ...get().handoffs],
			view: "queues",
			missions: get().missions.map((m) => m.id === missionId ? {
				...m,
				status: "control",
				log: [...m.log, {
					t: Date.now(),
					text: `CONTROL NEEDED — ${reason}`
				}]
			} : m)
		});
		return id;
	},
	takeHands: (handoffId) => {
		set({ handoffs: get().handoffs.map((h) => h.id === handoffId ? {
			...h,
			status: "in_user_hands"
		} : h) });
	},
	passBack: (handoffId, learned) => {
		const h = get().handoffs.find((x) => x.id === handoffId);
		if (!h) return;
		set({
			handoffs: [{
				id: nid(),
				kind: "passback",
				missionId: h.missionId,
				reason: "User finished the stuck step.",
				screen: h.screen,
				learned,
				createdAt: Date.now(),
				status: "open"
			}, ...get().handoffs.map((x) => x.id === handoffId ? {
				...x,
				status: "passed",
				learned,
				resolvedAt: Date.now()
			} : x)],
			missions: get().missions.map((m) => m.id === h.missionId ? {
				...m,
				status: "passback",
				log: [...m.log, {
					t: Date.now(),
					text: `PASS BACK — learned: ${learned}`
				}]
			} : m)
		});
		if (learned.trim()) get().addTrace({
			app: h.screen || "phone",
			situation: h.reason,
			userAction: learned.trim()
		});
	},
	resolveHandoff: (handoffId) => {
		const h = get().handoffs.find((x) => x.id === handoffId);
		set({ handoffs: get().handoffs.map((x) => x.id === handoffId ? {
			...x,
			status: "done",
			resolvedAt: Date.now()
		} : x) });
		if (h) {
			const m = get().missions.find((x) => x.id === h.missionId);
			if (m && (m.status === "passback" || m.status === "control")) {
				get().setMissionStatus(h.missionId, m.plan?.followRequired ? "follow" : "running");
				get().advanceStep(h.missionId);
			}
		}
	},
	addJob: (job) => set({ jobs: [{
		...job,
		id: nid()
	}, ...get().jobs] }),
	toggleJob: (id) => set({ jobs: get().jobs.map((j) => j.id === id ? {
		...j,
		enabled: !j.enabled
	} : j) }),
	removeJob: (id) => set({ jobs: get().jobs.filter((j) => j.id !== id) }),
	markJobRun: (id) => set({ jobs: get().jobs.map((j) => j.id === id ? {
		...j,
		lastRunAt: Date.now()
	} : j) }),
	addTrace: (t) => set({ traces: [{
		...t,
		id: nid(),
		createdAt: Date.now(),
		timesUsed: 1
	}, ...get().traces].slice(0, 40) })
}), {
	name: "dd-jarvis-v1",
	storage: createJSONStorage(() => localStorage),
	skipHydration: true,
	partialize: (s) => ({
		view: s.view,
		voiceOn: s.voiceOn,
		voiceId: s.voiceId,
		grants: s.grants,
		dockChecks: s.dockChecks,
		dockConfirmed: s.dockConfirmed,
		missions: s.missions.slice(0, 24),
		activeMissionId: s.activeMissionId,
		handoffs: s.handoffs.slice(0, 40),
		jobs: s.jobs,
		traces: s.traces
	})
}));
function missingRequired(grants) {
	return REQUIRED_PERMISSION_IDS.filter((id) => grants[id] !== "allowed");
}
function isArmed(s) {
	return missingRequired(s.grants).length === 0 && s.dockConfirmed;
}
function openControl(handoffs) {
	return handoffs.filter((h) => h.kind === "control" && (h.status === "open" || h.status === "in_user_hands"));
}
function openPassback(handoffs) {
	return handoffs.filter((h) => h.kind === "passback" && h.status === "open");
}
function council(s) {
	const missing = missingRequired(s.grants);
	const neverAllowed = ALL_PERMISSIONS.filter((p) => p.neverGrant && s.grants[p.id] === "allowed");
	const controls = openControl(s.handoffs);
	return [
		{
			id: "marshal",
			title: "Dock marshal",
			role: "Apps where the operator can reach them",
			ok: s.dockConfirmed,
			blocking: true,
			detail: s.dockConfirmed ? "Page-1 map confirmed." : "Confirm the home-screen map before dispatch."
		},
		{
			id: "counsel",
			title: "Permission counsel",
			role: "Required grants only — never secrets",
			ok: missing.length === 0,
			blocking: true,
			detail: missing.length === 0 ? "Required set is on." : `${missing.length} required still off.`
		},
		{
			id: "hands",
			title: "Hands protocol",
			role: "Passwords, sends, pays stay on your glass",
			ok: neverAllowed.length === 0,
			blocking: true,
			detail: neverAllowed.length === 0 ? "Confirm-on-phone rules intact." : "A never-grant was flipped on. Turn it back."
		},
		{
			id: "voice",
			title: "Voice",
			role: "Grok Leo speaks every cue",
			ok: s.voiceOn,
			blocking: false,
			detail: s.voiceOn ? "Grok voice live." : "Muted — cues are visual only."
		},
		{
			id: "link",
			title: "Link watch",
			role: "DD running on the handset",
			ok: s.linkOnline,
			blocking: false,
			detail: s.linkOnline ? "Phone link marked live." : "Link dark. Start DD and leave it on."
		},
		{
			id: "bosun",
			title: "Queue bosun",
			role: "Nobody leaves a stuck step hanging",
			ok: controls.length === 0,
			blocking: false,
			detail: controls.length === 0 ? "No open control cues." : `${controls.length} control cue${controls.length === 1 ? "" : "s"} waiting on you.`
		}
	];
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var planTask = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("7fc1cc0d9d2d35e67321c26b89139d2f3660f9617604bd9e69a22853eabaf8d6"));
var speakText = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("63787e5b0b9e4329e41a5cb018a9d2856811a188bf90d537084f1cfdd2d2862a"));
var CUE_FILES = {
	online: "/voice/online.mp3",
	offline: "/voice/offline.mp3",
	armed: "/voice/armed.mp3",
	control: "/voice/control.mp3",
	passback: "/voice/passback.mp3",
	follow: "/voice/follow.mp3",
	dispatch: "/voice/dispatch.mp3",
	complete: "/voice/complete.mp3",
	blocked: "/voice/blocked.mp3"
};
var current = null;
function stopVoice() {
	if (!current) return;
	current.pause();
	current.src = "";
	current = null;
}
function playCue(name) {
	if (typeof window === "undefined") return;
	stopVoice();
	const audio = new Audio(CUE_FILES[name]);
	current = audio;
	audio.play().catch(() => {});
}
function playBase64Mp3(b64) {
	if (typeof window === "undefined") return;
	stopVoice();
	const audio = new Audio(`data:audio/mpeg;base64,${b64}`);
	current = audio;
	audio.play().catch(() => {});
}
var GROK_VOICES = [
	{
		id: "leo",
		label: "Leo",
		note: "Default Grok voice for DD"
	},
	{
		id: "orion",
		label: "Orion",
		note: "Low, measured"
	},
	{
		id: "atlas",
		label: "Atlas",
		note: "Steady operator"
	},
	{
		id: "helix",
		label: "Helix",
		note: "Crisp"
	},
	{
		id: "rex",
		label: "Rex",
		note: "Short and direct"
	},
	{
		id: "sirius",
		label: "Sirius",
		note: "Clear"
	},
	{
		id: "eve",
		label: "Eve",
		note: "xAI default"
	},
	{
		id: "luna",
		label: "Luna",
		note: "Calm"
	}
];
function speakCue(name) {
	if (!useJarvis.getState().voiceOn) return;
	playCue(name);
}
async function speakLine(text) {
	const s = useJarvis.getState();
	if (!s.voiceOn || !text.trim()) return;
	const res = await speakText({ data: {
		text,
		voice: s.voiceId
	} });
	if (res.ok) playBase64Mp3(res.audio);
}
var SUGGEST = [
	"Read unread Messages. Do not send.",
	"Open Calendar and list today.",
	"Take a photo of the job and save it.",
	"Set a 6:30 alarm.",
	"Draft a text — wait for me to send.",
	"Confirm the home screen still matches the dock map."
];
function CommandDeck() {
	const s = useJarvis();
	const [draft, setDraft] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const seats = council(s);
	const armed = isArmed(s);
	const mission = s.missions.find((m) => m.id === s.activeMissionId) ?? s.missions[0];
	const step = mission?.plan?.steps[mission.currentStep];
	async function dispatch(raw) {
		const prompt = (raw ?? draft).trim();
		if (!prompt) return;
		if (!armed) {
			speakCue("blocked");
			toast.error("Council veto — grant required permissions and confirm the dock.");
			s.setView(missingRequired(s.grants).length ? "permissions" : "dock");
			return;
		}
		setBusy(true);
		const id = s.startMission(prompt);
		try {
			const res = await planTask({ data: {
				prompt,
				traces: s.traces
			} });
			s.attachPlan(id, res.plan);
			if (res.plan.followRequired) {
				speakCue("follow");
				toast.message("Follow-along. Stay on the glass.");
			} else {
				speakCue("dispatch");
				toast.message("Dispatched.");
			}
			setDraft("");
		} catch (err) {
			s.attachPlan(id, null, err instanceof Error ? err.message : "Planner failed");
			toast.error("Could not plan that direction.");
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				kicker: "Council",
				title: "Six advocates have to let this through",
				actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
					tone: armed ? "ok" : "warn",
					children: armed ? "Armed" : "Not armed"
				}),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3",
					children: seats.map((seat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex gap-3 rounded-md bg-card-2 p-3 shadow-[0_0_0_1px_rgba(255,255,255,0.06)]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Led, {
							on: true,
							tone: seat.ok ? "ok" : seat.blocking ? "danger" : "warn"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium text-foreground",
									children: seat.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs leading-snug text-muted",
									children: seat.role
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs text-subtle",
									children: seat.detail
								})
							]
						})]
					}, seat.id))
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				kicker: "Direction",
				title: "Tell DD what to do",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "sr-only",
						htmlFor: "direction",
						children: "Task direction"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						id: "direction",
						value: draft,
						onChange: (e) => setDraft(e.target.value),
						onKeyDown: (e) => {
							if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) dispatch();
						},
						rows: 4,
						placeholder: "Example: Open Messages, draft a reply to the property manager about the balcony mock-up, then stop and wait for me to send.",
						className: "w-full resize-y rounded-md bg-background px-3 py-3 text-sm leading-relaxed text-foreground shadow-[0_0_0_1px_rgba(255,255,255,0.08)] placeholder:text-subtle focus:outline-none focus:ring-2 focus:ring-ring/60"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							onClick: () => void dispatch(),
							disabled: busy || !draft.trim(),
							children: [busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" }), "Dispatch"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							disabled: busy || !draft.trim(),
							onClick: () => {
								const next = draft.trim();
								if (!next.toLowerCase().includes("stay with me")) setDraft(`${next}${next.endsWith(".") ? "" : "."} Stay with me — follow-along.`);
								dispatch(`${draft.trim()}${draft.trim().endsWith(".") ? "" : "."} Stay with me — follow-along.`);
							},
							children: "Force follow-along"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 flex flex-wrap gap-2",
						children: SUGGEST.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setDraft(g),
							className: "min-h-10 rounded-full bg-card-2 px-3 text-left text-xs text-muted shadow-[0_0_0_1px_rgba(255,255,255,0.06)] transition-[background-color,color] duration-150 hover:text-foreground",
							children: g
						}) }, g))
					})
				]
			}),
			mission ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				kicker: "Active",
				title: mission.plan?.title ?? "Planning…",
				actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
					tone: mission.status === "complete" ? "ok" : mission.status === "control" || mission.status === "blocked" ? "danger" : mission.status === "follow" ? "warn" : "live",
					children: mission.status
				}),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm leading-relaxed text-muted",
						children: mission.prompt
					}),
					mission.plan ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-foreground",
							children: mission.plan.summary
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-subtle",
							children: "DD brief"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
							className: "mt-1 overflow-x-auto whitespace-pre-wrap rounded-md bg-background p-3 font-mono text-xs leading-relaxed text-muted",
							children: mission.plan.ddBrief
						})
					] }) : null,
					step && mission.status !== "complete" && mission.status !== "stopped" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 rounded-md bg-card-2 p-3 shadow-[0_0_0_1px_rgba(255,255,255,0.06)]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-mono text-[11px] uppercase tracking-[0.14em] text-subtle",
									children: [
										"Step ",
										mission.currentStep + 1,
										" of ",
										mission.plan?.steps.length,
										" · ",
										step.actor === "user" ? "You" : "DD"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "icon",
									variant: "quiet",
									"aria-label": "Speak this step",
									onClick: () => void speakLine(step.speak),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "size-4" })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-1 text-sm font-medium",
								children: step.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm leading-relaxed text-muted",
								children: step.instruction
							}),
							step.waitFor ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 text-xs text-warn",
								children: ["Wait for: ", step.waitFor]
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex flex-wrap gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										onClick: () => {
											s.advanceStep(mission.id);
											if (useJarvis.getState().missions.find((x) => x.id === mission.id)?.status === "complete") speakCue("complete");
										},
										children: step.actor === "user" ? "I did this" : "DD did this"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "danger",
										onClick: () => {
											s.raiseControl(mission.id, step.title, mission.plan?.apps[0] ?? "phone");
											speakCue("control");
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "size-4" }), "Stuck — take control"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "ghost",
										onClick: () => s.stopMission(mission.id),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OctagonX, { className: "size-4" }), "Stop"]
									})
								]
							})
						]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "mt-4 space-y-1.5",
						children: mission.plan?.steps.map((st, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: `flex gap-2 text-sm ${i === mission.currentStep ? "text-foreground" : "text-subtle"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-xs tabular-nums",
								children: String(i + 1).padStart(2, "0")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [st.title, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-subtle",
								children: [" · ", st.actor === "user" ? "you" : "dd"]
							})] })]
						}, st.id))
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				kicker: "Active",
				title: "No mission",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "Arm the council, then give a direction. Complicated work stays follow-along. If I hit a wall, I cue CONTROL. You do that step. You pass it back."
				})
			})
		]
	});
}
var LEARN_CHIPS = [
	"I typed the password",
	"I solved the CAPTCHA",
	"I tapped Send",
	"I tapped Pay",
	"I dismissed a system dialog",
	"I switched accounts",
	"I granted a one-time permission"
];
function Queues() {
	const s = useJarvis();
	const control = openControl(s.handoffs);
	const passback = openPassback(s.handoffs);
	const [notes, setNotes] = (0, import_react.useState)({});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid grid-cols-1 gap-4 lg:grid-cols-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				kicker: "Queue A",
				title: "Control — you take the phone",
				actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
					tone: control.length ? "danger" : "mute",
					children: [control.length, " open"]
				}),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-3 text-sm leading-relaxed text-muted",
					children: "Raised when DD hits a wall other apps stop at: secrets, CAPTCHA, send, pay, unknown UI. You do the step. I watch and learn the path — not the secret."
				}), control.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-subtle",
					children: "Clear. No one is waiting on your hands."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "flex flex-col gap-3",
					children: control.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-md bg-card-2 p-3 shadow-[0_0_0_1px_rgba(255,255,255,0.06)]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-[11px] uppercase tracking-[0.14em] text-danger",
								children: "Control needed"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm font-medium",
								children: h.reason
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted",
								children: ["Screen: ", h.screen]
							}),
							h.status === "open" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								className: "mt-3",
								variant: "danger",
								onClick: () => {
									s.takeHands(h.id);
									speakCue("control");
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hand, { className: "size-4" }), "I have the phone"]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs text-muted",
										htmlFor: `learn-${h.id}`,
										children: "What did you do? (the path, not the PIN)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										id: `learn-${h.id}`,
										value: notes[h.id] ?? "",
										onChange: (e) => setNotes((n) => ({
											...n,
											[h.id]: e.target.value
										})),
										rows: 2,
										className: "w-full rounded-md bg-background px-3 py-2 text-sm shadow-[0_0_0_1px_rgba(255,255,255,0.08)] focus:outline-none focus:ring-2 focus:ring-ring/60"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex flex-wrap gap-1.5",
										children: LEARN_CHIPS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setNotes((n) => ({
												...n,
												[h.id]: c
											})),
											className: "min-h-9 rounded-full bg-background px-2.5 text-xs text-muted shadow-[0_0_0_1px_rgba(255,255,255,0.06)]",
											children: c
										}, c))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "ok",
										onClick: () => {
											const learned = (notes[h.id] ?? "").trim() || "Cleared the stuck sheet";
											s.passBack(h.id, learned);
											speakCue("passback");
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Undo2, { className: "size-4" }), "Pass back"]
									})
								]
							})
						]
					}, h.id))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
				kicker: "Queue B",
				title: "Pass back — DD finishes",
				actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
					tone: passback.length ? "ok" : "mute",
					children: [passback.length, " open"]
				}),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-3 text-sm leading-relaxed text-muted",
					children: "After you clear the wall, pass the glass back. I resume from the next step and store what you taught me for the next time that screen appears."
				}), passback.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-subtle",
					children: "Nothing to resume."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "flex flex-col gap-3",
					children: passback.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-md bg-card-2 p-3 shadow-[0_0_0_1px_rgba(255,255,255,0.06)]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-[11px] uppercase tracking-[0.14em] text-ok",
								children: "Pass back"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm font-medium",
								children: h.reason
							}),
							h.learned ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted",
								children: ["Learned: ", h.learned]
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								className: "mt-3",
								variant: "ok",
								onClick: () => {
									s.resolveHandoff(h.id);
									speakCue("dispatch");
									speakLine("Resuming from where you left it.");
								},
								children: "Resume DD"
							})
						]
					}, h.id))
				})]
			}),
			s.traces.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				kicker: "Memory",
				title: "Paths you taught",
				className: "lg:col-span-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-2",
					children: s.traces.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex flex-col gap-0.5 rounded-md bg-card-2 px-3 py-2 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium",
								children: t.app
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted",
								children: t.situation
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-subtle",
								children: t.userAction
							})
						]
					}, t.id))
				})
			}) : null
		]
	});
}
var RISK = {
	low: "ok",
	medium: "warn",
	high: "danger",
	never: "danger"
};
function PermissionsPanel() {
	const s = useJarvis();
	const missing = missingRequired(s.grants);
	const allowed = ALL_PERMISSIONS.filter((p) => s.grants[p.id] === "allowed").length;
	function cycle(id, neverGrant) {
		if (neverGrant) return;
		const cur = s.grants[id] ?? "pending";
		const next = cur === "pending" ? "allowed" : cur === "allowed" ? "denied" : "pending";
		s.setGrant(id, next);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
			kicker: "Allow list",
			title: `${allowed} on · ${missing.length} required still off`,
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "sm",
					onClick: () => {
						s.allowAllRequired();
						if (s.dockConfirmed) speakCue("armed");
					},
					children: "Allow required"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "sm",
					variant: "ghost",
					onClick: () => s.resetGrants(),
					children: "Reset"
				})]
			}),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm leading-relaxed text-muted",
				children: ["These are the actual Android / OEM / accessibility gates DD needs. Tap a row to cycle pending → allowed → denied. Red NEVER items stay denied — passwords, sends, and default SMS are not ours. Dispatch stays locked until every required row is allowed and the dock is confirmed.", isArmed(s) ? " Council is armed." : ""]
			})
		}), PERMISSION_GROUPS.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			kicker: g.id,
			title: g.title,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-3 text-sm leading-relaxed text-muted",
				children: g.blurb
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "flex flex-col gap-2",
				children: g.items.map((p) => {
					const grant = s.grants[p.id] ?? "pending";
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => cycle(p.id, p.neverGrant),
						disabled: p.neverGrant,
						className: "flex w-full flex-col gap-1 rounded-md bg-card-2 p-3 text-left shadow-[0_0_0_1px_rgba(255,255,255,0.06)] transition-[background-color] duration-150 hover:bg-card-2/80 disabled:opacity-80",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm font-medium text-foreground",
										children: p.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										tone: grant === "allowed" ? "ok" : grant === "denied" ? "danger" : "mute",
										children: p.neverGrant ? "never" : grant
									}),
									p.required && !p.neverGrant ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										tone: "live",
										children: "required"
									}) : null,
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										tone: RISK[p.risk],
										children: p.risk
									}),
									p.oem ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { children: p.oem }) : null
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs leading-relaxed text-muted",
								children: p.why
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-[11px] leading-relaxed text-subtle",
								children: p.settingPath
							})
						]
					}) }, p.id);
				})
			})]
		}, g.id))]
	});
}
var MAP = {
	sliders: SlidersHorizontal,
	image: Image,
	calendar: Calendar,
	map: Map,
	folder: Folder,
	clock: Clock,
	users: Users,
	store: Store,
	mail: Mail,
	sticky: StickyNote,
	calc: Calculator,
	radio: Radio,
	phone: Phone,
	message: MessageSquare,
	globe: Globe,
	camera: Camera,
	spark: Sparkles
};
function AppGlyph({ name, className }) {
	const Icon = MAP[APP_ICON[name] ?? "globe"] ?? Globe;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
		className: className ?? "size-4",
		strokeWidth: 1.6,
		"aria-hidden": true
	});
}
function DockPanel() {
	const s = useJarvis();
	const required = DOCK_SLOTS.filter((x) => x.required);
	const placed = required.filter((x) => s.dockChecks[x.id]).length;
	const grid = DOCK_SLOTS.filter((x) => x.zone === "grid");
	const dock = DOCK_SLOTS.filter((x) => x.zone === "dock").sort((a, b) => (a.col ?? 0) - (b.col ?? 0));
	const allRequired = placed === required.length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4 lg:grid lg:grid-cols-[minmax(0,280px)_minmax(0,1fr)] lg:items-start",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			kicker: "Handset",
			title: "Page 1 — put them here",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto w-full max-w-[280px]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-[2rem] bg-card-2 p-3 shadow-[0_0_0_1px_rgba(255,255,255,0.1)]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-[1.35rem] bg-background px-3 pb-3 pt-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-3 flex items-center justify-between px-1 font-mono text-[10px] text-subtle",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Carrier" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "tabular-nums",
											children: "9:41"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "100" })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid gap-2",
									style: { gridTemplateColumns: `repeat(4, minmax(0, 1fr))` },
									children: Array.from({ length: 16 }).map((_, i) => {
										const row = Math.floor(i / 4);
										const col = i % 4;
										const slot = grid.find((g) => g.row === row && g.col === col);
										if (!slot) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "aspect-square" }, i);
										const on = s.dockChecks[slot.id];
										const empty = slot.app === "—";
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => s.toggleDock(slot.id),
											className: `flex aspect-square flex-col items-center justify-center gap-1 rounded-lg text-[10px] leading-tight ${empty ? "text-subtle" : on ? "bg-card-2 text-foreground shadow-[0_0_0_1px_rgba(200,204,212,0.35)]" : "bg-card text-muted shadow-[0_0_0_1px_rgba(255,255,255,0.06)]"}`,
											children: [empty ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppGlyph, {
												name: slot.app,
												className: "size-4"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "max-w-full truncate px-0.5",
												children: slot.app
											})]
										}, slot.id);
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-3 grid grid-cols-5 gap-1.5 rounded-2xl bg-card px-2 py-2 shadow-[0_0_0_1px_rgba(255,255,255,0.06)]",
									children: dock.map((slot) => {
										const on = s.dockChecks[slot.id];
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => s.toggleDock(slot.id),
											className: `flex flex-col items-center gap-1 rounded-lg py-1 text-[10px] ${on ? "text-foreground" : "text-muted"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `flex size-8 items-center justify-center rounded-lg ${on ? "bg-primary text-primary-foreground" : "bg-card-2"}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppGlyph, {
													name: slot.app,
													className: "size-3.5"
												})
											}), slot.app]
										}, slot.id);
									})
								})
							]
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						variant: "quiet",
						onClick: () => s.markAllDock(true),
						children: "Mark all placed"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						disabled: !allRequired,
						onClick: () => {
							s.confirmDock(true);
							if (missingRequired(s.grants).length === 0) speakCue("armed");
						},
						children: "Confirm this is my phone"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-xs text-muted",
					children: [
						placed,
						"/",
						required.length,
						" required icons placed.",
						s.dockConfirmed ? " Map confirmed." : " Confirm after the glass matches."
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					kicker: "Rules",
					title: "DD cannot hunt the drawer",
					actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
						tone: s.dockConfirmed ? "ok" : "warn",
						children: s.dockConfirmed ? "Confirmed" : "Unconfirmed"
					}),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "space-y-2 text-sm leading-relaxed text-muted",
						children: DOCK_RULES.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-2 size-1 shrink-0 rounded-full bg-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: r })]
						}, r))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					kicker: "Why this slot",
					title: "Reachability",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-2",
						children: DOCK_SLOTS.filter((x) => x.app !== "—").map((slot) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "rounded-md bg-card-2 px-3 py-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm font-medium",
								children: [slot.app, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "ml-2 font-mono text-[11px] uppercase tracking-wider text-subtle",
									children: [
										slot.zone,
										slot.row !== void 0 ? ` r${slot.row + 1}` : "",
										"c",
										(slot.col ?? 0) + 1
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs leading-relaxed text-muted",
								children: slot.why
							})]
						}, slot.id))
					})
				}),
				isArmed(s) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-ok",
					children: "Dock and permissions are both green. Dispatch is open."
				}) : null
			]
		})]
	});
}
function SchedulePanel() {
	const s = useJarvis();
	const [name, setName] = (0, import_react.useState)("");
	const [prompt, setPrompt] = (0, import_react.useState)("");
	const [time, setTime] = (0, import_react.useState)("07:00");
	const [cadence, setCadence] = (0, import_react.useState)("daily");
	async function runNow(id) {
		const job = s.jobs.find((j) => j.id === id);
		if (!job) return;
		if (!isArmed(s)) {
			speakCue("blocked");
			toast.error("Arm permissions and dock first.");
			return;
		}
		s.markJobRun(id);
		const mid = s.startMission(`[schedule] ${job.prompt}`);
		const res = await planTask({ data: {
			prompt: job.prompt,
			traces: s.traces
		} });
		s.attachPlan(mid, res.plan);
		speakCue(res.plan.followRequired ? "follow" : "dispatch");
		s.setView("command");
		toast.message(`Fired ${job.name}`);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				kicker: "Standing orders",
				title: "Grok runs the clock. DD is the hands.",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm leading-relaxed text-muted",
					children: "Morning sweep is already a live Grok automation at 7:00 America/Chicago — it checks DD, reads the home screen, and stops on secrets or sends. Jobs below also fire in this deck while it is open. Use Run now to drill one."
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "flex flex-col gap-2",
				children: s.jobs.map((job) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-xl bg-card p-4 shadow-[0_0_0_1px_rgba(255,255,255,0.08)]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-start justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium",
								children: job.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-mono text-xs tabular-nums text-subtle",
								children: [
									job.cadence,
									" · ",
									job.time,
									job.automationId ? " · live automation" : ""
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										tone: job.enabled ? "ok" : "mute",
										children: job.enabled ? "on" : "off"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										variant: "quiet",
										onClick: () => s.toggleJob(job.id),
										children: job.enabled ? "Pause" : "Resume"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										onClick: () => void runNow(job.id),
										children: "Run now"
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-relaxed text-muted",
							children: job.prompt
						}),
						job.note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-subtle",
							children: job.note
						}) : null,
						job.lastRunAt ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 font-mono text-[11px] text-subtle",
							children: ["Last in-deck run ", new Date(job.lastRunAt).toLocaleString()]
						}) : null
					]
				}, job.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				kicker: "New order",
				title: "Add a timed job",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "flex flex-col gap-3",
					onSubmit: (e) => {
						e.preventDefault();
						if (!name.trim() || !prompt.trim()) return;
						s.addJob({
							name: name.trim(),
							prompt: prompt.trim(),
							cadence,
							time,
							enabled: true
						});
						setName("");
						setPrompt("");
						toast.message("Standing order saved.");
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-xs text-muted",
							htmlFor: "job-name",
							children: "Name"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "job-name",
							value: name,
							onChange: (e) => setName(e.target.value),
							className: "min-h-11 rounded-md bg-background px-3 text-sm shadow-[0_0_0_1px_rgba(255,255,255,0.08)] focus:outline-none focus:ring-2 focus:ring-ring/60"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-xs text-muted",
							htmlFor: "job-prompt",
							children: "Direction for DD"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							id: "job-prompt",
							value: prompt,
							onChange: (e) => setPrompt(e.target.value),
							rows: 3,
							className: "rounded-md bg-background px-3 py-2 text-sm shadow-[0_0_0_1px_rgba(255,255,255,0.08)] focus:outline-none focus:ring-2 focus:ring-ring/60"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "text-xs text-muted",
								htmlFor: "job-time",
								children: ["Time", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "job-time",
									type: "time",
									value: time,
									onChange: (e) => setTime(e.target.value),
									className: "mt-1 block min-h-11 rounded-md bg-background px-3 text-sm shadow-[0_0_0_1px_rgba(255,255,255,0.08)]"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "text-xs text-muted",
								htmlFor: "job-cadence",
								children: ["Cadence", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									id: "job-cadence",
									value: cadence,
									onChange: (e) => setCadence(e.target.value),
									className: "mt-1 block min-h-11 rounded-md bg-background px-3 text-sm shadow-[0_0_0_1px_rgba(255,255,255,0.08)]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "daily",
											children: "Daily"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "weekdays",
											children: "Weekdays"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "hourly",
											children: "Hourly"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "once",
											children: "Once"
										})
									]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							children: "Save order"
						})
					]
				})
			})
		]
	});
}
function LogPanel() {
	const missions = useJarvis((s) => s.missions);
	if (missions.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
		kicker: "Log",
		title: "No missions yet",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: "Dispatched work lands here with the full step log."
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex flex-col gap-3",
		children: missions.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
			kicker: new Date(m.createdAt).toLocaleString(),
			title: m.plan?.title ?? m.prompt.slice(0, 60),
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
				tone: m.status === "complete" ? "ok" : m.status === "blocked" || m.status === "control" ? "danger" : "live",
				children: m.status
			}),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: m.prompt
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-3 space-y-1",
				children: m.log.map((line, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "font-mono text-xs text-subtle",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tabular-nums text-muted",
							children: new Date(line.t).toLocaleTimeString()
						}),
						" ",
						line.text
					]
				}, `${line.t}-${i}`))
			})]
		}, m.id))
	});
}
var NAV = [
	{
		id: "command",
		label: "Command",
		icon: Terminal
	},
	{
		id: "queues",
		label: "Queues",
		icon: Radio
	},
	{
		id: "schedule",
		label: "Schedule",
		icon: CalendarClock
	},
	{
		id: "permissions",
		label: "Perms",
		icon: Shield
	},
	{
		id: "dock",
		label: "Dock",
		icon: LayoutGrid
	},
	{
		id: "log",
		label: "Log",
		icon: ScrollText
	}
];
function Clock$1() {
	const [t, setT] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		setT(/* @__PURE__ */ new Date());
		const id = setInterval(() => setT(/* @__PURE__ */ new Date()), 1e3);
		return () => clearInterval(id);
	}, []);
	if (!t) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "font-mono text-xs tabular-nums text-muted",
		children: "--:--:--"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", {
		className: "font-mono text-xs tabular-nums text-muted",
		dateTime: t.toISOString(),
		children: t.toLocaleTimeString([], {
			hour: "2-digit",
			minute: "2-digit",
			second: "2-digit"
		})
	});
}
function shouldFire(cadence, time, lastRunAt, now) {
	if (lastRunAt && now.getTime() - lastRunAt < 9e4) return false;
	if (cadence === "hourly") return now.getMinutes() === 0 && (!lastRunAt || now.getTime() - lastRunAt > 27e5);
	const [hh, mm] = time.split(":").map(Number);
	if (now.getHours() !== hh || now.getMinutes() !== mm) return false;
	if (cadence === "weekdays" && (now.getDay() === 0 || now.getDay() === 6)) return false;
	if (cadence === "once" && lastRunAt) return false;
	return true;
}
function JarvisShell() {
	const s = useJarvis();
	const [greeted, setGreeted] = (0, import_react.useState)(false);
	const armed = isArmed(s);
	const controls = openControl(s.handoffs);
	const passbacks = openPassback(s.handoffs);
	const blockers = council(s).filter((x) => x.blocking && !x.ok);
	(0, import_react.useEffect)(() => {
		Promise.resolve(useJarvis.persist.rehydrate()).then(() => useJarvis.getState().setHydrated());
	}, []);
	(0, import_react.useEffect)(() => {
		if (!s.hydrated || greeted) return;
		setGreeted(true);
		speakCue(s.linkOnline ? "online" : "offline");
	}, [
		s.hydrated,
		s.linkOnline,
		greeted
	]);
	(0, import_react.useEffect)(() => {
		const id = setInterval(() => {
			const st = useJarvis.getState();
			if (!isArmed(st)) return;
			const now = /* @__PURE__ */ new Date();
			for (const job of st.jobs) {
				if (!job.enabled) continue;
				if (!shouldFire(job.cadence, job.time, job.lastRunAt, now)) continue;
				st.markJobRun(job.id);
				const mid = st.startMission(`[schedule] ${job.prompt}`);
				planTask({ data: {
					prompt: job.prompt,
					traces: st.traces
				} }).then((res) => {
					st.attachPlan(mid, res.plan);
					speakCue(res.plan.followRequired ? "follow" : "dispatch");
					toast.message(`Standing order: ${job.name}`);
				});
			}
		}, 15e3);
		return () => clearInterval(id);
	}, []);
	const view = s.view;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-dvh flex-col bg-background text-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
				theme: "dark",
				position: "bottom-right"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-20 border-b border-border bg-background/95 px-4 py-3 backdrop-blur-sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-w-0 items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "flex size-9 items-center justify-center rounded-md bg-card shadow-[0_0_0_1px_rgba(255,255,255,0.08)]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, {
								className: "size-4 text-primary",
								strokeWidth: 1.6
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-[11px] uppercase tracking-[0.22em] text-subtle",
								children: "Grok voice · DD"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "truncate text-lg font-medium leading-tight tracking-tight",
								children: "Jarvis"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock$1, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								tone: armed ? "ok" : "warn",
								children: armed ? "Armed" : "Hold"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									const next = !s.linkOnline;
									s.setLinkOnline(next);
									speakCue(next ? "online" : "offline");
								},
								className: "hidden min-h-10 items-center gap-2 rounded-full bg-card px-3 text-xs text-muted shadow-[0_0_0_1px_rgba(255,255,255,0.08)] sm:inline-flex",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Led, {
									on: s.linkOnline,
									tone: s.linkOnline ? "ok" : "danger"
								}), s.linkOnline ? "Link live" : "Link dark"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": s.voiceOn ? "Mute Grok voice" : "Unmute Grok voice",
								onClick: () => s.setVoiceOn(!s.voiceOn),
								className: "inline-flex size-11 items-center justify-center rounded-md bg-card shadow-[0_0_0_1px_rgba(255,255,255,0.08)]",
								children: s.voiceOn ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "size-4" })
							})
						]
					})]
				})
			}),
			controls.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "border-b border-danger/40 bg-danger/10 px-4 py-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Led, {
							on: true,
							tone: "danger"
						}), " Control needed — take the phone, then pass it back."]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => s.setView("queues"),
						className: "min-h-10 text-sm text-danger underline-offset-2 hover:underline",
						children: "Open queues"
					})]
				})
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex w-full max-w-6xl flex-1 flex-col md:grid md:grid-cols-[200px_minmax(0,1fr)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					"aria-label": "Deck",
					className: "hidden flex-col gap-1 border-r border-border p-3 md:flex",
					children: [NAV.map((n) => {
						const Icon = n.icon;
						const badge = n.id === "queues" && (controls.length || passbacks.length) ? controls.length + passbacks.length : 0;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => s.setView(n.id),
							className: cn("flex min-h-11 items-center gap-2 rounded-md px-3 text-sm transition-[background-color,color] duration-150", view === n.id ? "bg-card text-foreground" : "text-muted hover:text-foreground"),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
									className: "size-4",
									strokeWidth: 1.6
								}),
								n.label,
								badge ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "ml-auto font-mono text-[11px] text-danger",
									children: badge
								}) : null
							]
						}, n.id);
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-auto space-y-2 px-1 pt-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-[11px] uppercase tracking-[0.16em] text-subtle",
								children: "Voice"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								"aria-label": "Grok voice",
								value: s.voiceId,
								onChange: (e) => s.setVoiceId(e.target.value),
								className: "min-h-11 w-full rounded-md bg-card px-2 text-sm shadow-[0_0_0_1px_rgba(255,255,255,0.08)]",
								children: GROK_VOICES.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: v.id,
									children: v.label
								}, v.id))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									const next = !s.linkOnline;
									s.setLinkOnline(next);
									speakCue(next ? "online" : "offline");
								},
								className: "flex min-h-11 w-full items-center gap-2 rounded-md px-2 text-left text-sm text-muted",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Led, {
									on: s.linkOnline,
									tone: s.linkOnline ? "ok" : "danger"
								}), s.linkOnline ? "Mark link dark" : "Mark DD running"]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
					className: "flex-1 px-4 py-4 pb-28 md:pb-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "jarvis-enter",
						children: [
							blockers.length > 0 && view === "command" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mb-4 text-sm text-warn",
								children: [blockers.map((b) => b.title).join(" · "), " still veto dispatch."]
							}) : null,
							view === "command" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandDeck, {}) : null,
							view === "queues" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Queues, {}) : null,
							view === "schedule" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SchedulePanel, {}) : null,
							view === "permissions" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PermissionsPanel, {}) : null,
							view === "dock" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DockPanel, {}) : null,
							view === "log" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogPanel, {}) : null
						]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				"aria-label": "Deck mobile",
				className: "fixed inset-x-0 bottom-0 z-20 border-t border-border bg-background/95 px-1 pb-[max(0.4rem,env(safe-area-inset-bottom))] pt-1 md:hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "grid grid-cols-6",
					children: NAV.map((n) => {
						const Icon = n.icon;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => s.setView(n.id),
							className: cn("flex min-h-12 w-full flex-col items-center justify-center gap-0.5 text-[10px]", view === n.id ? "text-foreground" : "text-subtle"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								className: "size-4",
								strokeWidth: 1.6
							}), n.label]
						}) }, n.id);
					})
				})
			})
		]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(JarvisShell, {});
}
//#endregion
export { Home as component };
