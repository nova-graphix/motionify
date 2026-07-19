import { Motion as e } from "./motionify.js";
import { forwardRef as t, useEffect as n, useRef as r } from "react";
import { jsx as i } from "react/jsx-runtime";
//#region src/Motion.jsx
function a() {
	let t = r(null);
	return {
		ref: t,
		motion: (n) => (n ||= t.current, new e(n))
	};
}
var o = t((t, a) => {
	let { children: o, to: s, easing: c, duration: l, ...u } = t, d = r(null);
	return n(() => {
		if (!s) return;
		let t = d.current, n = t.style, r = (e) => e.replace(/([a-z0-9]|(?=[A-Z]))([A-Z])/g, "$1-$2").toLowerCase(), i = {}, a = Object.keys(s), o = window.getComputedStyle(t);
		a.forEach((e) => {
			let t = r(e);
			i[e] = n.getPropertyValue(t) || o.getPropertyValue(t);
		}), new e(i).action({
			to: s,
			easing: c,
			duration: l
		}).onUpdate((e) => {
			a.forEach((t) => {
				let i = r(t);
				n.setProperty(i, e[t]);
			});
		}).start();
	}, []), s ? /* @__PURE__ */ i("div", {
		ref: (e) => {
			d.current = e, typeof a == "function" ? a(e) : a && (a.current = e);
		},
		...u,
		children: o
	}) : null;
}), s = (e, t, n = "") => `
    @keyframes ${e} { ${t} }
    .${e} { animation-name: ${e};${n} }`, c = (e, t) => Object.fromEntries(Object.entries(e).map(([e, n]) => {
	let [r, i, a] = t(e, n);
	return [r, s(r, i, a)];
})), l = "cubic-bezier(0.215, 0.61, 0.355, 1)", u = "cubic-bezier(0.755, 0.05, 0.855, 0.06)", d = "cubic-bezier(0.55, 0.055, 0.675, 0.19)", f = "cubic-bezier(0.175, 0.885, 0.32, 1)", p = {
	Down: ["Y", -1200],
	Left: ["X", -2e3],
	Right: ["X", 2e3],
	Up: ["Y", 1200]
}, m = {
	Down: ["Y", 700],
	Left: ["X", -2e3],
	Right: ["X", 2e3],
	Up: ["Y", -700]
}, h = {
	BottomLeft: ["-100%", "100%"],
	BottomRight: ["100%", "100%"],
	Down: ["0", "-100%"],
	DownBig: ["0", "-2000px"],
	Left: ["-100%", "0"],
	LeftBig: ["-2000px", "0"],
	Right: ["100%", "0"],
	RightBig: ["2000px", "0"],
	TopLeft: ["-100%", "-100%"],
	TopRight: ["100%", "-100%"],
	Up: ["0", "100%"],
	UpBig: ["0", "2000px"]
}, g = {
	BottomLeft: ["-100%", "100%"],
	BottomRight: ["100%", "100%"],
	Down: ["0", "100%"],
	DownBig: ["0", "2000px"],
	Left: ["-100%", "0"],
	LeftBig: ["-2000px", "0"],
	Right: ["100%", "0"],
	RightBig: ["2000px", "0"],
	TopLeft: ["-100%", "-100%"],
	TopRight: ["100%", "-100%"],
	Up: ["0", "-100%"],
	UpBig: ["0", "-2000px"]
}, _ = /* @__PURE__ */ new Set([
	"BottomLeft",
	"BottomRight",
	"TopLeft",
	"TopRight"
]), v = {
	X: "1, 0, 0",
	Y: "0, 1, 0"
}, y = " backface-visibility: visible !important;", b = {
	Left: [
		"-100%",
		"30deg",
		"-20deg",
		"5deg"
	],
	Right: [
		"100%",
		"-30deg",
		"20deg",
		"-5deg"
	]
}, x = {
	Left: ["-100%", "-30deg"],
	Right: ["100%", "30deg"]
}, S = {
	"": [-200, "center"],
	DownLeft: [-45, "left bottom"],
	DownRight: [45, "right bottom"],
	UpLeft: [45, "left bottom"],
	UpRight: [-90, "right bottom"]
}, C = {
	"": [200, "center"],
	DownLeft: [45, "left bottom"],
	DownRight: [-45, "right bottom"],
	UpLeft: [-45, "left bottom"],
	UpRight: [90, "right bottom"]
}, w = {
	Down: ["0", "-100%"],
	Left: ["-100%", "0"],
	Right: ["100%", "0"],
	Up: ["0", "100%"]
}, T = {
	Down: ["0", "100%"],
	Left: ["-100%", "0"],
	Right: ["100%", "0"],
	Up: ["0", "-100%"]
}, E = {
	Down: ["0, -1000px, 0", "0, 60px, 0"],
	Left: ["-1000px, 0, 0", "10px, 0, 0"],
	Right: ["1000px, 0, 0", "-10px, 0, 0"],
	Up: ["0, 1000px, 0", "0, -60px, 0"]
}, D = {
	Down: ["0, -60px, 0", "0, 2000px, 0"],
	Up: ["0, 60px, 0", "0, -2000px, 0"]
}, O = {
	Left: [
		"42px, 0, 0",
		"-2000px, 0, 0",
		"left center"
	],
	Right: [
		"-42px, 0, 0",
		"2000px, 0, 0",
		"right center"
	]
}, k = {
	bounce: s("bounce", `
        from, 20%, 53%, to { animation-timing-function: ${l}; transform: translate3d(0, 0, 0); }
        40%, 43% { animation-timing-function: ${u}; transform: translate3d(0, -30px, 0) scaleY(1.1); }
        70% { animation-timing-function: ${u}; transform: translate3d(0, -15px, 0) scaleY(1.05); }
        80% { transition-timing-function: ${l}; transform: translate3d(0, 0, 0) scaleY(0.95); }
        90% { transform: translate3d(0, -4px, 0) scaleY(1.02); }`, " transform-origin: center bottom;"),
	flash: s("flash", "\n        from, 50%, to { opacity: 1; }\n        25%, 75% { opacity: 0; }"),
	headShake: s("headShake", "\n        0% { transform: translateX(0); }\n        6.5% { transform: translateX(-6px) rotateY(-9deg); }\n        18.5% { transform: translateX(5px) rotateY(7deg); }\n        31.5% { transform: translateX(-3px) rotateY(-5deg); }\n        43.5% { transform: translateX(2px) rotateY(3deg); }\n        50% { transform: translateX(0); }", " animation-timing-function: ease-in-out;"),
	heartBeat: s("heartBeat", "\n        0% { transform: scale(1); }\n        14% { transform: scale(1.3); }\n        28% { transform: scale(1); }\n        42% { transform: scale(1.3); }\n        70% { transform: scale(1); }", " animation-timing-function: ease-in-out;"),
	jello: s("jello", "\n        from, 11.1%, to { transform: translate3d(0, 0, 0); }\n        22.2% { transform: skewX(-12.5deg) skewY(-12.5deg); }\n        33.3% { transform: skewX(6.25deg) skewY(6.25deg); }\n        44.4% { transform: skewX(-3.125deg) skewY(-3.125deg); }\n        55.5% { transform: skewX(1.5625deg) skewY(1.5625deg); }\n        66.6% { transform: skewX(-0.78125deg) skewY(-0.78125deg); }\n        77.7% { transform: skewX(0.390625deg) skewY(0.390625deg); }\n        88.8% { transform: skewX(-0.1953125deg) skewY(-0.1953125deg); }", " transform-origin: center;"),
	pulse: s("pulse", "\n        from { transform: scale3d(1, 1, 1); }\n        50% { transform: scale3d(1.05, 1.05, 1.05); }\n        to { transform: scale3d(1, 1, 1); }", " animation-timing-function: ease-in-out;"),
	rubberBand: s("rubberBand", "\n        from { transform: scale3d(1, 1, 1); }\n        30% { transform: scale3d(1.25, 0.75, 1); }\n        40% { transform: scale3d(0.75, 1.25, 1); }\n        50% { transform: scale3d(1.15, 0.85, 1); }\n        65% { transform: scale3d(0.95, 1.05, 1); }\n        75% { transform: scale3d(1.05, 0.95, 1); }\n        to { transform: scale3d(1, 1, 1); }"),
	swing: s("swing", "\n        20% { transform: rotate3d(0, 0, 1, 15deg); }\n        40% { transform: rotate3d(0, 0, 1, -10deg); }\n        60% { transform: rotate3d(0, 0, 1, 5deg); }\n        80% { transform: rotate3d(0, 0, 1, -5deg); }\n        to { transform: rotate3d(0, 0, 1, 0deg); }", " transform-origin: top center;"),
	tada: s("tada", "\n        from { transform: scale3d(1, 1, 1); }\n        10%, 20% { transform: scale3d(0.9, 0.9, 0.9) rotate3d(0, 0, 1, -3deg); }\n        30%, 50%, 70%, 90% { transform: scale3d(1.1, 1.1, 1.1) rotate3d(0, 0, 1, 3deg); }\n        40%, 60%, 80% { transform: scale3d(1.1, 1.1, 1.1) rotate3d(0, 0, 1, -3deg); }\n        to { transform: scale3d(1, 1, 1); }"),
	wobble: s("wobble", "\n        from { transform: translate3d(0, 0, 0); }\n        15% { transform: translate3d(-25%, 0, 0) rotate3d(0, 0, 1, -5deg); }\n        30% { transform: translate3d(20%, 0, 0) rotate3d(0, 0, 1, 3deg); }\n        45% { transform: translate3d(-15%, 0, 0) rotate3d(0, 0, 1, -3deg); }\n        60% { transform: translate3d(10%, 0, 0) rotate3d(0, 0, 1, 2deg); }\n        75% { transform: translate3d(-5%, 0, 0) rotate3d(0, 0, 1, -1deg); }\n        to { transform: translate3d(0, 0, 0); }"),
	...c({
		shake: "X",
		shakeX: "X",
		shakeY: "Y"
	}, (e, t) => {
		let [n, r] = t === "X" ? ["-10px, 0, 0", "10px, 0, 0"] : ["0, -10px, 0", "0, 10px, 0"];
		return [e, `
        from, to { transform: translate3d(0, 0, 0); }
        10%, 30%, 50%, 70%, 90% { transform: translate3d(${n}); }
        20%, 40%, 60%, 80% { transform: translate3d(${r}); }`];
	}),
	...c(p, (e, [t, n]) => [`backIn${e}`, `
        0% { transform: translate${t}(${n}px) scale(0.7); opacity: 0.7; }
        80% { transform: translate${t}(0px) scale(0.7); opacity: 0.7; }
        100% { transform: scale(1); opacity: 1; }`]),
	...c(m, (e, [t, n]) => [`backOut${e}`, `
        0% { transform: scale(1); opacity: 1; }
        20% { transform: translate${t}(0px) scale(0.7); opacity: 0.7; }
        100% { transform: translate${t}(${n}px) scale(0.7); opacity: 0.7; }`]),
	bounceIn: s("bounceIn", `
        from, 20%, 40%, 60%, 80%, to { animation-timing-function: ${l}; }
        0% { opacity: 0; transform: scale3d(0.3, 0.3, 0.3); }
        20% { transform: scale3d(1.1, 1.1, 1.1); }
        40% { transform: scale3d(0.9, 0.9, 0.9); }
        60% { opacity: 1; transform: scale3d(1.03, 1.03, 1.03); }
        80% { transform: scale3d(0.97, 0.97, 0.97); }
        to { opacity: 1; transform: scale3d(1, 1, 1); }`),
	bounceInDown: s("bounceInDown", `
        from, 60%, 75%, 90%, to { animation-timing-function: ${l}; }
        0% { opacity: 0; transform: translate3d(0, -3000px, 0) scaleY(3); }
        60% { opacity: 1; transform: translate3d(0, 25px, 0) scaleY(0.9); }
        75% { transform: translate3d(0, -10px, 0) scaleY(0.95); }
        90% { transform: translate3d(0, 5px, 0) scaleY(0.985); }
        to { transform: translate3d(0, 0, 0); }`),
	bounceInLeft: s("bounceInLeft", `
        from, 60%, 75%, 90%, to { animation-timing-function: ${l}; }
        0% { opacity: 0; transform: translate3d(-3000px, 0, 0) scaleX(3); }
        60% { opacity: 1; transform: translate3d(25px, 0, 0) scaleX(1); }
        75% { transform: translate3d(-10px, 0, 0) scaleX(0.98); }
        90% { transform: translate3d(5px, 0, 0) scaleX(0.995); }
        to { transform: translate3d(0, 0, 0); }`),
	bounceInRight: s("bounceInRight", `
        from, 60%, 75%, 90%, to { animation-timing-function: ${l}; }
        from { opacity: 0; transform: translate3d(3000px, 0, 0) scaleX(3); }
        60% { opacity: 1; transform: translate3d(-25px, 0, 0) scaleX(1); }
        75% { transform: translate3d(10px, 0, 0) scaleX(0.98); }
        90% { transform: translate3d(-5px, 0, 0) scaleX(0.995); }
        to { transform: translate3d(0, 0, 0); }`),
	bounceInUp: s("bounceInUp", `
        from, 60%, 75%, 90%, to { animation-timing-function: ${l}; }
        from { opacity: 0; transform: translate3d(0, 3000px, 0) scaleY(5); }
        60% { opacity: 1; transform: translate3d(0, -20px, 0) scaleY(0.9); }
        75% { transform: translate3d(0, 10px, 0) scaleY(0.95); }
        90% { transform: translate3d(0, -5px, 0) scaleY(0.985); }
        to { transform: translate3d(0, 0, 0); }`),
	bounceOut: s("bounceOut", "\n        20% { transform: scale3d(0.9, 0.9, 0.9); }\n        50%, 55% { opacity: 1; transform: scale3d(1.1, 1.1, 1.1); }\n        to { opacity: 0; transform: scale3d(0.3, 0.3, 0.3); }"),
	bounceOutDown: s("bounceOutDown", "\n        20% { transform: translate3d(0, 10px, 0) scaleY(0.985); }\n        40%, 45% { opacity: 1; transform: translate3d(0, -20px, 0) scaleY(0.9); }\n        to { opacity: 0; transform: translate3d(0, 2000px, 0) scaleY(3); }"),
	bounceOutLeft: s("bounceOutLeft", "\n        20% { opacity: 1; transform: translate3d(20px, 0, 0) scaleX(0.9); }\n        to { opacity: 0; transform: translate3d(-2000px, 0, 0) scaleX(2); }"),
	bounceOutRight: s("bounceOutRight", "\n        20% { opacity: 1; transform: translate3d(-20px, 0, 0) scaleX(0.9); }\n        to { opacity: 0; transform: translate3d(2000px, 0, 0) scaleX(2); }"),
	bounceOutUp: s("bounceOutUp", "\n        20% { transform: translate3d(0, -10px, 0) scaleY(0.985); }\n        40%, 45% { opacity: 1; transform: translate3d(0, 20px, 0) scaleY(0.9); }\n        to { opacity: 0; transform: translate3d(0, -2000px, 0) scaleY(3); }"),
	fadeIn: s("fadeIn", "\n        from { opacity: 0; }\n        to { opacity: 1; }"),
	...c(h, (e, [t, n]) => [`fadeIn${e}`, `
        from { opacity: 0; transform: translate3d(${t}, ${n}, 0); }
        to { opacity: 1; transform: translate3d(0, 0, 0); }`]),
	fadeOut: s("fadeOut", "\n        from { opacity: 1; }\n        to { opacity: 0; }"),
	...c(g, (e, [t, n]) => [`fadeOut${e}`, `
        from { opacity: 1;${_.has(e) ? " transform: translate3d(0, 0, 0);" : ""} }
        to { opacity: 0; transform: translate3d(${t}, ${n}, 0); }`]),
	flip: s("flip", "\n        from { transform: perspective(400px) scale3d(1, 1, 1) translate3d(0, 0, 0) rotate3d(0, 1, 0, -360deg); animation-timing-function: ease-out; }\n        40% { transform: perspective(400px) scale3d(1, 1, 1) translate3d(0, 0, 150px) rotate3d(0, 1, 0, -190deg); animation-timing-function: ease-out; }\n        50% { transform: perspective(400px) scale3d(1, 1, 1) translate3d(0, 0, 150px) rotate3d(0, 1, 0, -170deg); animation-timing-function: ease-in; }\n        80% { transform: perspective(400px) scale3d(0.95, 0.95, 0.95) translate3d(0, 0, 0) rotate3d(0, 1, 0, 0deg); animation-timing-function: ease-in; }\n        to { transform: perspective(400px) scale3d(1, 1, 1) translate3d(0, 0, 0) rotate3d(0, 1, 0, 0deg); animation-timing-function: ease-in; }", " backface-visibility: visible;"),
	...c(v, (e, t) => [
		`flipIn${e}`,
		`
        from { transform: perspective(400px) rotate3d(${t}, 90deg); animation-timing-function: ease-in; opacity: 0 }
        40% { transform: perspective(400px) rotate3d(${t}, -20deg); animation-timing-function: ease-in; }
        60% { transform: perspective(400px) rotate3d(${t}, 10deg); opacity: 1 }
        80% { transform: perspective(400px) rotate3d(${t}, -5deg); }
        to { transform: perspective(400px); }`,
		y
	]),
	...c({
		X: [v.X, -20],
		Y: [v.Y, -15]
	}, (e, [t, n]) => [
		`flipOut${e}`,
		`
        from { transform: perspective(400px); }
        30% { transform: perspective(400px) rotate3d(${t}, ${n}deg); opacity: 1 }
        to { transform: perspective(400px) rotate3d(${t}, 90deg); opacity: 0 }`,
		y
	]),
	...c(b, (e, [t, n, r, i]) => [
		`lightSpeedIn${e}`,
		`
        from { transform: translate3d(${t}, 0, 0) skewX(${n}); opacity: 0; }
        60% { transform: skewX(${r}); opacity: 1; }
        80% { transform: skewX(${i}); }
        to { transform: translate3d(0, 0, 0); }`,
		" animation-timing-function: ease-out;"
	]),
	...c(x, (e, [t, n]) => [
		`lightSpeedOut${e}`,
		`
        from { opacity: 1; }
        to { transform: translate3d(${t}, 0, 0) skewX(${n}); opacity: 0; }`,
		" animation-timing-function: ease-in;"
	]),
	...c(S, (e, [t, n]) => [
		`rotateIn${e}`,
		`
        from { transform: rotate3d(0, 0, 1, ${t}deg); opacity: 0; }
        to { transform: translate3d(0, 0, 0); opacity: 1; }`,
		` transform-origin: ${n};`
	]),
	...c(C, (e, [t, n]) => [
		`rotateOut${e}`,
		`
        from { opacity: 1; }
        to { transform: rotate3d(0, 0, 1, ${t}deg); opacity: 0; }`,
		` transform-origin: ${n};`
	]),
	...c(w, (e, [t, n]) => [`slideIn${e}`, `
        from { transform: translate3d(${t}, ${n}, 0); visibility: visible; }
        to { transform: translate3d(0, 0, 0); }`]),
	...c(T, (e, [t, n]) => [`slideOut${e}`, `
        from { transform: translate3d(0, 0, 0); }
        to { visibility: hidden; transform: translate3d(${t}, ${n}, 0); }`]),
	hinge: s("hinge", "\n        0% { animation-timing-function: ease-in-out; }\n        20%, 60% { transform: rotate3d(0, 0, 1, 80deg); animation-timing-function: ease-in-out; }\n        40%, 80% { transform: rotate3d(0, 0, 1, 60deg); animation-timing-function: ease-in-out; opacity: 1; }\n        to { transform: translate3d(0, 700px, 0); opacity: 0; }", " transform-origin: top left;"),
	jackInTheBox: s("jackInTheBox", "\n        from { opacity: 0; transform: scale(0.1) rotate(30deg); transform-origin: center bottom; }\n        50% { transform: rotate(-10deg); }\n        70% { transform: rotate(3deg); }\n        to { opacity: 1; transform: scale(1); }"),
	rollIn: s("rollIn", "\n        from { opacity: 0; transform: translate3d(-100%, 0, 0) rotate3d(0, 0, 1, -120deg); }\n        to { opacity: 1; transform: translate3d(0, 0, 0); }"),
	rollOut: s("rollOut", "\n        from { opacity: 1; }\n        to { opacity: 0; transform: translate3d(100%, 0, 0) rotate3d(0, 0, 1, 120deg); }"),
	zoomIn: s("zoomIn", "\n        from { opacity: 0; transform: scale3d(0.3, 0.3, 0.3); }\n        50% { opacity: 1; }"),
	...c(E, (e, [t, n]) => [`zoomIn${e}`, `
        from { opacity: 0; transform: scale3d(0.1, 0.1, 0.1) translate3d(${t}); animation-timing-function: ${d}; }
        60% { opacity: 1; transform: scale3d(0.475, 0.475, 0.475) translate3d(${n}); animation-timing-function: ${f}; }`]),
	zoomOut: s("zoomOut", "\n        from { opacity: 1; }\n        50% { opacity: 0; transform: scale3d(0.3, 0.3, 0.3); }\n        to { opacity: 0; }"),
	...c(D, (e, [t, n]) => [
		`zoomOut${e}`,
		`
        40% { opacity: 1; transform: scale3d(0.475, 0.475, 0.475) translate3d(${t}); animation-timing-function: ${d}; }
        to { opacity: 0; transform: scale3d(0.1, 0.1, 0.1) translate3d(${n}); animation-timing-function: ${f}; }`,
		" transform-origin: center bottom;"
	]),
	...c(O, (e, [t, n, r]) => [
		`zoomOut${e}`,
		`
        40% { opacity: 1; transform: scale3d(0.475, 0.475, 0.475) translate3d(${t}); }
        to { opacity: 0; transform: scale(0.1) translate3d(${n}); }`,
		` transform-origin: ${r};`
	])
}, A = (e, t) => {
	let n = document.getElementById(e);
	n && document.head.removeChild(n), n = document.createElement("style"), n.id = e, n.innerHTML = t, document.head.appendChild(n);
}, j = (e) => {
	let { name: t = "none", duration: n = "0s", timingFunction: r = "ease", delay: i = "0s", iterationCount: a = "1", direction: o = "normal", fillMode: s = "none", playState: c = "running", timeline: l = "auto" } = e, u = `
        animation-name: ${t};
        animation-duration: ${n};
        animation-timing-function: ${r};
        animation-delay: ${i};
        animation-iteration-count: ${a};
        animation-direction: ${o};
        animation-fill-mode: ${s};
        animation-play-state: ${c};
        animation-timeline: ${l};
    `, d = k[t];
	if (!d) return console.warn(`cssMotion: unknown animation name '${t}'`), "";
	let f = d.replace(`animation-name: ${t};`, ""), p = f.lastIndexOf("}");
	return A(t, f.slice(0, p) + u + f.slice(p)), t;
};
//#endregion
export { o as DivMotion, j as cssMotion, k as cssPresets, a as useMotion };
