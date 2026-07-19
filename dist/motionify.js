//#region src/Motion.js
var e = (e) => {
	e += "";
	let t = e.match(/^-?\d+(\.\d+)?/g);
	return t ? +t[0] : null;
}, t = (e) => {
	e += "";
	let t = e.match(/[a-zA-Z%]+/g);
	return t ? t[0] : null;
}, n = (e, t, r, i) => {
	let a = e[t];
	if (a == null) return;
	if (typeof a != "object" || Array.isArray(a)) {
		i.set([...r, t], a);
		return;
	}
	let o = [...r, t];
	Object.keys(a).forEach((e) => n(a, e, o, i));
}, r = (e) => {
	let t = typeof e;
	if (t === "number" || t === "string" || t === "boolean") return;
	let r = /* @__PURE__ */ new Map(), i = [];
	return Object.keys(e).forEach((t) => n(e, t, i, r)), r;
}, i = (e, t) => {
	let n = r(e);
	if (!n) return;
	let i = [];
	for (let [e, r] of n.entries()) {
		let n = e.pop(), a = e.reduce((e, t) => e[t], t);
		i.push([
			a,
			n,
			r
		]);
	}
	return i;
}, a = Object.freeze({
	Linear: Object.freeze({
		None(e) {
			return e;
		},
		In(e) {
			return e;
		},
		Out(e) {
			return e;
		},
		InOut(e) {
			return e;
		}
	}),
	Quadratic: Object.freeze({
		In(e) {
			return e * e;
		},
		Out(e) {
			return e * (2 - e);
		},
		InOut(e) {
			return (e *= 2) < 1 ? .5 * e * e : -.5 * (--e * (e - 2) - 1);
		}
	}),
	Cubic: Object.freeze({
		In(e) {
			return e * e * e;
		},
		Out(e) {
			return --e * e * e + 1;
		},
		InOut(e) {
			return (e *= 2) < 1 ? .5 * e * e * e : .5 * ((e -= 2) * e * e + 2);
		}
	}),
	Quartic: Object.freeze({
		In(e) {
			return e * e * e * e;
		},
		Out(e) {
			return 1 - --e * e * e * e;
		},
		InOut(e) {
			return (e *= 2) < 1 ? .5 * e * e * e * e : -.5 * ((e -= 2) * e * e * e - 2);
		}
	}),
	Quintic: Object.freeze({
		In(e) {
			return e * e * e * e * e;
		},
		Out(e) {
			return --e * e * e * e * e + 1;
		},
		InOut(e) {
			return (e *= 2) < 1 ? .5 * e * e * e * e * e : .5 * ((e -= 2) * e * e * e * e + 2);
		}
	}),
	Sinusoidal: Object.freeze({
		In(e) {
			return 1 - Math.sin((1 - e) * Math.PI / 2);
		},
		Out(e) {
			return Math.sin(e * Math.PI / 2);
		},
		InOut(e) {
			return .5 * (1 - Math.sin(Math.PI * (.5 - e)));
		}
	}),
	Exponential: Object.freeze({
		In(e) {
			return e === 0 ? 0 : 1024 ** (e - 1);
		},
		Out(e) {
			return e === 1 ? 1 : 1 - 2 ** (-10 * e);
		},
		InOut(e) {
			return e === 0 ? 0 : e === 1 ? 1 : (e *= 2) < 1 ? .5 * 1024 ** (e - 1) : .5 * (-(2 ** (-10 * (e - 1))) + 2);
		}
	}),
	Circular: Object.freeze({
		In(e) {
			return 1 - Math.sqrt(1 - e * e);
		},
		Out(e) {
			return Math.sqrt(1 - --e * e);
		},
		InOut(e) {
			return (e *= 2) < 1 ? -.5 * (Math.sqrt(1 - e * e) - 1) : .5 * (Math.sqrt(1 - (e -= 2) * e) + 1);
		}
	}),
	Elastic: Object.freeze({
		In(e) {
			return e === 0 ? 0 : e === 1 ? 1 : -(2 ** (10 * (e - 1))) * Math.sin((e - 1.1) * 5 * Math.PI);
		},
		Out(e) {
			return e === 0 ? 0 : e === 1 ? 1 : 2 ** (-10 * e) * Math.sin((e - .1) * 5 * Math.PI) + 1;
		},
		InOut(e) {
			return e === 0 ? 0 : e === 1 ? 1 : (e *= 2, e < 1 ? -.5 * 2 ** (10 * (e - 1)) * Math.sin((e - 1.1) * 5 * Math.PI) : .5 * 2 ** (-10 * (e - 1)) * Math.sin((e - 1.1) * 5 * Math.PI) + 1);
		}
	}),
	Back: Object.freeze({
		In(e) {
			return e === 1 ? 1 : e * e * (2.70158 * e - 1.70158);
		},
		Out(e) {
			return e === 0 ? 0 : --e * e * (2.70158 * e + 1.70158) + 1;
		},
		InOut(e) {
			let t = 1.70158 * 1.525;
			return (e *= 2) < 1 ? .5 * (e * e * (3.5949095 * e - t)) : .5 * ((e -= 2) * e * (3.5949095 * e + t) + 2);
		}
	}),
	Bounce: Object.freeze({
		In(e) {
			return 1 - a.Bounce.Out(1 - e);
		},
		Out(e) {
			return e < 1 / 2.75 ? 7.5625 * e * e : e < 2 / 2.75 ? 7.5625 * (e -= 1.5 / 2.75) * e + .75 : e < 2.5 / 2.75 ? 7.5625 * (e -= 2.25 / 2.75) * e + .9375 : 7.5625 * (e -= 2.625 / 2.75) * e + .984375;
		},
		InOut(e) {
			return e < .5 ? a.Bounce.In(e * 2) * .5 : a.Bounce.Out(e * 2 - 1) * .5 + .5;
		}
	}),
	generatePow(e = 4) {
		return e = e < 2 ** -52 ? 2 ** -52 : e, e = e > 1e4 ? 1e4 : e, {
			In(t) {
				return t ** e;
			},
			Out(t) {
				return 1 - (1 - t) ** e;
			},
			InOut(t) {
				return t < .5 ? (t * 2) ** e / 2 : (1 - (2 - t * 2) ** e) / 2 + .5;
			}
		};
	}
});
function o(n, r) {
	let i = {}, a = {};
	return Object.keys(r.to).forEach((n) => {
		if (i[n] = r.obj[n], a[n] = r.to[n], r.relative) {
			let r = e(i[n]) ?? 0, o = e(a[n]);
			if (o !== null) {
				let e = t(i[n]) ?? t(a[n]), s = o + r;
				a[n] = e ? s + e : s;
			}
		}
	}), n._repeating && !r.relative && (r._start0 ? i = { ...r._start0 } : r._start0 = { ...i }), [i, a];
}
function s(n, r, i, a, o) {
	let s = performance.now() - o, c = Math.min(1, s / r.duration), l = r.easing(c);
	return Object.keys(r.to).forEach((n) => {
		let o = e(a[n]);
		if (o === null) return;
		let s = e(i[n]) ?? 0, c = t(i[n]) ?? t(a[n]), u = s + (o - s) * l;
		r.obj[n] = c ? u + c : u;
	}), n._onUpdate?.(r.obj), c;
}
function c(e, t, n, r) {
	let i = e._history;
	i && i._add0(t, n), Object.keys(t.to).forEach((e) => {
		t.obj[e] = r[e];
	}), i && i.add(t);
}
function l(e, t) {
	return new Promise((n) => {
		let r = performance.now(), [i, a] = o(e, t);
		function l() {
			s(e, t, i, a, r) < 1 ? e._stop ? n() : t.frameID = window.requestAnimationFrame(l) : (c(e, t, i, a), n());
		}
		t.frameID = window.requestAnimationFrame(l);
	});
}
var u = class {
	constructor(e, t, n) {
		this.motion = e, this.actions = t, this.parallels = n || [
			!0,
			!1,
			!1
		];
	}
	async play(e, t) {
		if (e === 0) return l(this.motion, t);
		if (this.parallels[e - 1]) {
			let n = [];
			for (let r = 0; r < t.length; r++) n.push(this.play(e - 1, t[r]));
			return Promise.all(n);
		} else for (let n = 0; n < t.length; n++) await this.play(e - 1, t[n]);
	}
	async start() {
		let e = this.parallels.length;
		await this.play(e, this.actions);
	}
}, d = class {
	constructor() {
		this.actions = [];
	}
	add(e) {
		let { obj: t, duration: n, easing: r } = e, i = {
			obj: t,
			to: { ...t },
			duration: n,
			easing: r,
			relative: !1
		};
		this.actions.push(i), this._curAction = e;
	}
	_add0(e, t) {
		if (this.actions.length === 0 && (this._curAction = e), e.obj !== this._curAction.obj) {
			let n = { ...e };
			Object.keys(n.to).forEach((e) => {
				n.obj[e] = t[e];
			}), this.add(n);
			let r = this.actions.length - 2;
			r >= 0 && (this.actions[r].duration = 0);
		}
	}
	_same(n, r) {
		if (this.actions.length === 0) return !1;
		let i = n.obj === r.obj;
		return i ? (i = Object.keys(n.to).every((i) => {
			let a = n.to[i], o = r.to[i], s = e(a), c = e(o);
			return s === null || c === null ? a === o : t(a) === t(o) && Math.abs(s - c) < .01;
		}), i) : !1;
	}
	_pop() {
		return this.actions.pop(), this;
	}
	_reverse() {
		return this.actions.reverse(), this;
	}
	_unique() {
		let e = [];
		return this.actions.forEach((t, n) => {
			(n === 0 || !this._same(this.actions[n - 1], t)) && e.push(t);
		}), this.actions = e, this;
	}
	reverse() {
		return this._pop()._reverse()._unique();
	}
	toMotion() {
		let e = new f();
		return this.actions.forEach((t) => {
			let { obj: n, to: r, duration: i, easing: a, relative: o } = t;
			e.action({
				to: r,
				duration: i,
				easing: a,
				relative: o
			}, n);
		}), e;
	}
}, f = class {
	_actions = [];
	#e = void 0;
	_onUpdate = void 0;
	_stop = void 0;
	_history = void 0;
	constructor(e, t) {
		this.target(e).action(t).parallel(!1);
	}
	target(e) {
		return this.obj = e, this;
	}
	repeat(e = 1) {
		return this._repeat = e, this;
	}
	parallel(e = !1) {
		return this._parallel = e, this;
	}
	yoyo(e) {
		return this._yoyo = e, this;
	}
	stop(e = !0) {
		return this._stop = e, this;
	}
	startDelay(e) {
		return this._startDelay = e, this;
	}
	repeatDelay(e) {
		return this._repeatDelay = e, this;
	}
	completeDelay(e) {
		return this._completeDelay = e, this;
	}
	onStart(e) {
		return this._onStart = e, this;
	}
	onUpdate(e) {
		return this._onUpdate = e, this;
	}
	onComplete(e) {
		return this._onComplete = e, this;
	}
	onRepeat(e) {
		return this._onRepeat = e, this;
	}
	action(e, t) {
		if (!e || (t ??= this.obj, !t)) return this;
		let { to: n = t, duration: r = 1e3, easing: i = a.Linear.None, relative: o = !1 } = e;
		return this._actions.push({
			obj: t,
			to: n,
			duration: r,
			easing: i,
			relative: o
		}), this.#e = void 0, this;
	}
	_delay(e) {
		return new Promise((t) => setTimeout(t, e));
	}
	_targetObjects() {
		return this.obj ? [this.obj] : this._actions.map((e) => e.obj);
	}
	async _repeats() {
		for (this._repeating = !0; this._repeat;) await this._start(), this._repeatDelay && await this._delay(this._repeatDelay), this._onRepeat?.(this._targetObjects()), --this._repeat;
		this._repeating = !1, this.#e?.actions.flat(2).forEach((e) => delete e._start0);
	}
	start() {
		return this.finished = this._run(), this;
	}
	async _run() {
		this._stop = !1, this._startDelay && await this._delay(this._startDelay), this._onStart?.(this._targetObjects()), this._repeat && this._repeat > 0 ? await this._repeats() : await this._start(), this._completeDelay && await this._delay(this._completeDelay), this._onComplete?.(this._targetObjects());
	}
	async _start() {
		if (this.#e || this._createActions(), this._yoyo && this._initBackward(), this._motionss) {
			let e = this._motionss;
			for (let t = 0; t < e.length; t++) {
				let n = [], r = e[t];
				for (let e = 0; e < r.length; e++) {
					let t = r[e];
					t.#e || t._createActions(), n.push(t.#e.start());
				}
				await Promise.all(n);
			}
		} else await this.#e.start();
		this._yoyo && await this._goBackward();
	}
	chain(...e) {
		return this.#e || this._createActions(), e.forEach((e) => {
			e.#e || e._createActions();
		}), this._motionss ||= [[this]], this._motionss.push(e), this;
	}
	_createActions() {
		let e = [];
		return this._actions.forEach((t) => {
			let n = i(t.to, t.obj), r = [[]];
			n.forEach((e) => {
				let { duration: n, easing: i, relative: a } = t;
				Array.isArray(e[2]) ? e[2].forEach((t, o) => {
					r[o] || r.push([]), r[o].push({
						obj: e[0],
						to: { [e[1]]: t },
						duration: n,
						easing: i,
						relative: a
					});
				}) : r[0].push({
					obj: e[0],
					to: { [e[1]]: e[2] },
					duration: n,
					easing: i,
					relative: a
				});
			}), e.push(r);
		}), this.#e = new u(this, e, [
			!0,
			!1,
			this._parallel
		]), this.#e;
	}
	_initBackward() {
		this._history || (this._history = new d(), this._history.add(this.#e.actions[0][0][0]));
	}
	async _goBackward() {
		let e = this._history;
		e && (await e.reverse().toMotion().parallel(this._parallel).start().finished, this._history = void 0);
	}
};
//#endregion
export { a as Easing, f as Motion };
