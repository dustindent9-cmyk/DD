import { n as TSS_SERVER_FUNCTION, t as createServerFn } from "./ssr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ai-C_YLOLBN.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var FOLLOW_RE = /password|2fa|two.?factor|captcha|bank|pay|purchase|checkout|login|sign in|wire|invoice send|post this|publish|tax|payroll|crypto|authenticator/i;
function stepsFromPrompt(prompt, follow) {
	const apps = guessApps(prompt);
	const head = [{
		id: "s0",
		actor: "dd",
		title: "Home reset",
		instruction: "Press Home. Confirm the dock map is visible before touching anything else.",
		speak: "Returning home. Checking the dock."
	}, {
		id: "s1",
		actor: "dd",
		title: `Open ${apps[0] ?? "the named app"}`,
		instruction: `Open ${apps[0] ?? "the app named in the direction"} from page 1. Do not search the drawer.`,
		speak: `Opening ${apps[0] ?? "the app"}.`
	}];
	const mid = follow ? [
		{
			id: "s2",
			actor: "user",
			title: "Stay with the screen",
			instruction: "This is a follow-along. Do not pocket the phone. Watch each tap. If a password, 2FA, CAPTCHA, send, or pay sheet appears, take control.",
			speak: "Stay with me. If a confirm sheet appears, take the phone.",
			waitFor: "You are watching the screen"
		},
		{
			id: "s3",
			actor: "dd",
			title: "Advance to the stuck edge",
			instruction: `Carry the direction as far as a non-secret screen allows: “${prompt.slice(0, 140)}”`,
			speak: "Working up to the edge I am allowed to cross."
		},
		{
			id: "s4",
			actor: "user",
			title: "Handle the confirm",
			instruction: "Type the secret, solve the wall, or tap Send / Pay yourself. Then pass back with one sentence of what you did so I can learn the path, not the secret.",
			speak: "Your hands. Then pass it back.",
			waitFor: "Confirm sheet cleared"
		}
	] : [{
		id: "s2",
		actor: "dd",
		title: "Execute the direction",
		instruction: prompt,
		speak: "Executing the direction."
	}, {
		id: "s3",
		actor: "dd",
		title: "Observe result",
		instruction: "Read the screen. If it is not the expected end state, raise CONTROL NEEDED instead of guessing.",
		speak: "Checking the result."
	}];
	const tail = [{
		id: "s9",
		actor: "dd",
		title: "Home and stand by",
		instruction: "Return Home. Do not leave a compose sheet or checkout open.",
		speak: "Returning home. Standing by."
	}];
	return [
		...head,
		...mid,
		...tail
	];
}
function guessApps(prompt) {
	const found = [];
	for (const [re, name] of [
		[/message|sms|text/i, "Messages"],
		[/call|dial|phone/i, "Phone"],
		[/chrome|web|http|browser/i, "Chrome"],
		[/photo|picture|camera|balcony|receipt/i, "Camera"],
		[/calendar|schedule|appointment/i, "Calendar"],
		[/map|drive to|navigat|address/i, "Maps"],
		[/mail|gmail|email/i, "Gmail"],
		[/file|pdf|invoice|contract/i, "Files"],
		[/alarm|timer|clock/i, "Clock"],
		[/contact|property manager|crew/i, "Contacts"],
		[/note/i, "Notes"],
		[/setting|permission/i, "Settings"]
	]) if (re.test(prompt) && !found.includes(name)) found.push(name);
	if (!found.length) found.push("Chrome");
	return found.slice(0, 4);
}
function heuristicPlan(prompt, traces) {
	const follow = FOLLOW_RE.test(prompt) || prompt.length > 220;
	const apps = guessApps(prompt);
	const learned = traces.filter((t) => apps.some((a) => t.app.toLowerCase().includes(a.toLowerCase()))).slice(0, 3);
	const steps = stepsFromPrompt(prompt, follow);
	if (learned[0]) steps.splice(2, 0, {
		id: "s-learn",
		actor: "dd",
		title: "Use a learned path",
		instruction: `Last time on ${learned[0].app} you did: ${learned[0].userAction}. Try that path first.`,
		speak: "Using what you taught me last time."
	});
	return {
		title: prompt.slice(0, 72),
		summary: follow ? "Complicated. You stay on the glass. I stop at secrets, sends, and pays." : "Simple enough to run. I will still cue CONTROL if the screen is unknown.",
		complexity: follow ? "follow" : "simple",
		followRequired: follow,
		risk: follow ? "confirm" : "low",
		apps,
		permissionsNeeded: [
			"a11y-service",
			"a11y-gestures",
			"draw-over",
			"battery-unrestricted"
		],
		ddBrief: `On the user's Android phone via DD. Apps must be on page 1 as the Jarvis dock map. Task: ${prompt}. Purchases, posts, sends, and passwords stay confirm-on-phone. If unknown UI, CAPTCHA, 2FA, or send/pay: stop, cue CONTROL NEEDED, wait for pass-back.`,
		controlTriggers: [
			"Password / PIN / biometric sheet",
			"2FA or authenticator",
			"CAPTCHA",
			"Send / Post / Pay",
			"Unknown app surface",
			"Permission system dialog"
		],
		steps,
		speak: follow ? "This task is complicated. Stay with me and follow each step." : "Dispatched. D D is on it."
	};
}
function extractJson(text) {
	const raw = text.match(/```json\s*([\s\S]*?)```/i)?.[1] ?? text;
	const start = raw.indexOf("{");
	const end = raw.lastIndexOf("}");
	if (start < 0 || end <= start) throw new Error("no json");
	return JSON.parse(raw.slice(start, end + 1));
}
var planTask_createServerFn_handler = createServerRpc({
	id: "7fc1cc0d9d2d35e67321c26b89139d2f3660f9617604bd9e69a22853eabaf8d6",
	name: "planTask",
	filename: "src/lib/jarvis/ai.ts"
}, (opts) => planTask.__executeServer(opts));
var planTask = createServerFn({ method: "POST" }).validator((input) => input).handler(planTask_createServerFn_handler, async ({ data }) => {
	const fallback = heuristicPlan(data.prompt, data.traces);
	const apiKey = process.env.XAI_API_KEY;
	if (!apiKey) return {
		ok: false,
		error: "AI is not available",
		plan: fallback
	};
	try {
		const res = await fetch("https://api.x.ai/v1/chat/completions", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Authorization: `Bearer ${apiKey}`
			},
			body: JSON.stringify({
				model: "grok-4.5",
				temperature: .3,
				max_tokens: 1400,
				response_format: { type: "json_object" },
				messages: [{
					role: "system",
					content: "You are DD Jarvis, Grok-voiced Android operator. Return JSON only matching {title,summary,complexity:'simple'|'follow',followRequired:boolean,risk:'low'|'confirm'|'blocked',apps:string[],permissionsNeeded:string[],ddBrief:string,controlTriggers:string[],speak:string,steps:{id,actor:'dd'|'user',title,instruction,speak,waitFor?}[]}. Simple = DD can run with optional watch. Follow = user must stay on glass. Always stop for passwords, 2FA, CAPTCHA, send, pay. Use learned traces when relevant. 4–8 steps. Home reset first, home last."
				}, {
					role: "user",
					content: JSON.stringify({
						direction: data.prompt,
						learned: data.traces.slice(0, 8)
					})
				}]
			})
		});
		if (!res.ok) return {
			ok: false,
			error: `xAI API error ${res.status}`,
			plan: fallback
		};
		const parsed = extractJson((await res.json()).choices?.[0]?.message?.content ?? "");
		if (!parsed?.steps?.length || !parsed.ddBrief) return {
			ok: false,
			error: "Incomplete plan",
			plan: fallback
		};
		parsed.followRequired = parsed.complexity === "follow" || parsed.followRequired;
		parsed.apps = parsed.apps?.length ? parsed.apps : fallback.apps;
		parsed.controlTriggers = parsed.controlTriggers?.length ? parsed.controlTriggers : fallback.controlTriggers;
		return {
			ok: true,
			plan: parsed
		};
	} catch {
		return {
			ok: false,
			error: "Planner fallback",
			plan: fallback
		};
	}
});
var speakText_createServerFn_handler = createServerRpc({
	id: "63787e5b0b9e4329e41a5cb018a9d2856811a188bf90d537084f1cfdd2d2862a",
	name: "speakText",
	filename: "src/lib/jarvis/ai.ts"
}, (opts) => speakText.__executeServer(opts));
var speakText = createServerFn({ method: "POST" }).validator((input) => input).handler(speakText_createServerFn_handler, async ({ data }) => {
	const apiKey = process.env.XAI_API_KEY;
	if (!apiKey) return {
		ok: false,
		error: "AI is not available"
	};
	const text = data.text.slice(0, 400);
	const voice = data.voice || "leo";
	try {
		const res = await fetch("https://api.x.ai/v1/tts", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Authorization: `Bearer ${apiKey}`
			},
			body: JSON.stringify({
				text,
				voice_id: voice,
				language: "en"
			})
		});
		if (!res.ok) return {
			ok: false,
			error: `TTS ${res.status}`
		};
		return {
			ok: true,
			audio: Buffer.from(await res.arrayBuffer()).toString("base64")
		};
	} catch {
		return {
			ok: false,
			error: "TTS failed"
		};
	}
});
//#endregion
export { planTask_createServerFn_handler, speakText_createServerFn_handler };
