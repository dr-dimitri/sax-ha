//#region node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function e(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var t = {}, n = [], r = () => {}, i = () => !1, a = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), o = (e) => e.startsWith("onUpdate:"), s = Object.assign, c = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, l = Object.prototype.hasOwnProperty, u = (e, t) => l.call(e, t), d = Array.isArray, f = (e) => S(e) === "[object Map]", p = (e) => S(e) === "[object Set]", m = (e) => S(e) === "[object Date]", h = (e) => S(e) === "[object RegExp]", g = (e) => typeof e == "function", _ = (e) => typeof e == "string", v = (e) => typeof e == "symbol", y = (e) => typeof e == "object" && !!e, b = (e) => (y(e) || g(e)) && g(e.then) && g(e.catch), x = Object.prototype.toString, S = (e) => x.call(e), C = (e) => S(e).slice(8, -1), w = (e) => S(e) === "[object Object]", T = (e) => _(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, E = /* @__PURE__ */ e(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), D = (e) => {
	let t = /* @__PURE__ */ Object.create(null);
	return ((n) => t[n] || (t[n] = e(n)));
}, O = /-\w/g, k = D((e) => e.replace(O, (e) => e.slice(1).toUpperCase())), A = /\B([A-Z])/g, j = D((e) => e.replace(A, "-$1").toLowerCase()), M = D((e) => e.charAt(0).toUpperCase() + e.slice(1)), N = D((e) => e ? `on${M(e)}` : ""), ee = (e, t) => !Object.is(e, t), te = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, ne = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, re = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, P = (e) => {
	let t = _(e) ? Number(e) : NaN;
	return isNaN(t) ? e : t;
}, ie, ae = () => ie ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function oe(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = _(r) ? ue(r) : oe(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (_(e) || y(e)) return e;
}
var se = /;(?![^(]*\))/g, ce = /:([^]+)/, le = /\/\*[^]*?\*\//g;
function ue(e) {
	let t = {};
	return e.replace(le, "").split(se).forEach((e) => {
		if (e) {
			let n = e.split(ce);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function de(e) {
	let t = "";
	if (_(e)) t = e;
	else if (d(e)) for (let n = 0; n < e.length; n++) {
		let r = de(e[n]);
		r && (t += r + " ");
	}
	else if (y(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var fe = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", pe = /* @__PURE__ */ e(fe);
fe + "";
function me(e) {
	return !!e || e === "";
}
function he(e, t) {
	if (e.length !== t.length) return !1;
	let n = !0;
	for (let r = 0; n && r < e.length; r++) n = _e(e[r], t[r]);
	return n;
}
function ge(e, t) {
	if (e.size !== t.size) return !1;
	let n = Array.from(t), r = new Uint8Array(n.length);
	for (let t of e) {
		let e = -1;
		for (let i = 0; i < n.length; i++) if (!r[i] && _e(t, n[i])) {
			e = i;
			break;
		}
		if (e < 0) return !1;
		r[e] = 1;
	}
	return !0;
}
function _e(e, t) {
	if (e === t) return !0;
	let n = m(e), r = m(t);
	if (n || r) return n && r ? e.getTime() === t.getTime() : !1;
	if (n = v(e), r = v(t), n || r) return e === t;
	if (n = d(e), r = d(t), n || r) return n && r ? he(e, t) : !1;
	if (n = y(e), r = y(t), n || r) {
		if (!n || !r) return !1;
		if (n = f(e), r = f(t), n || r || (n = p(e), r = p(t), n || r)) return n && r ? ge(e, t) : !1;
		if (Object.keys(e).length !== Object.keys(t).length) return !1;
		for (let n in e) {
			let r = e.hasOwnProperty(n), i = t.hasOwnProperty(n);
			if (r && !i || !r && i || !_e(e[n], t[n])) return !1;
		}
	}
	return String(e) === String(t);
}
function ve(e, t) {
	return e.findIndex((e) => _e(e, t));
}
var ye = (e) => !!(e && e.__v_isRef === !0), F = (e) => _(e) ? e : e == null ? "" : d(e) || y(e) && (e.toString === x || !g(e.toString)) ? ye(e) ? F(e.value) : JSON.stringify(e, be, 2) : String(e), be = (e, t) => ye(t) ? be(e, t.value) : f(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[xe(t, r) + " =>"] = n, e), {}) } : p(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => xe(e)) } : v(t) ? xe(t) : y(t) && !d(t) && !w(t) ? String(t) : t, xe = (e, t = "") => v(e) ? `Symbol(${e.description ?? t})` : e, Se, Ce = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && Se && (Se.active ? (this.parent = Se, this.index = (Se.scopes || (Se.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
	}
	get active() {
		return this._active;
	}
	pause() {
		if (this._active) {
			this._isPaused = !0;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].pause();
			}
			for (e = 0, t = this.effects.length; e < t; e++) this.effects[e].pause();
		}
	}
	resume() {
		if (this._active && this._isPaused) {
			this._isPaused = !1;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].resume();
			}
			let n = this.effects.slice();
			for (e = 0, t = n.length; e < t; e++) n[e].resume();
		}
	}
	run(e) {
		if (this._active) {
			let t = Se;
			try {
				return Se = this, e();
			} finally {
				Se = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = Se, Se = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (Se === this) Se = this.prevScope;
			else {
				let e = Se;
				for (; e;) {
					if (e.prevScope === this) {
						e.prevScope = this.prevScope;
						break;
					}
					e = e.prevScope;
				}
			}
			this.prevScope = void 0;
		}
	}
	stop(e) {
		if (this._active) {
			this._active = !1;
			let t, n;
			for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].stop();
			for (this.effects.length = 0, t = 0, n = this.cleanups.length; t < n; t++) this.cleanups[t]();
			if (this.cleanups.length = 0, this.scopes) {
				let e = this.scopes.slice();
				for (t = 0, n = e.length; t < n; t++) e[t].stop(!0);
				this.scopes.length = 0;
			}
			if (!this.detached && this.parent && !e) {
				let e = this.parent.scopes.pop();
				e && e !== this && (this.parent.scopes[this.index] = e, e.index = this.index);
			}
			this.parent = void 0;
		}
	}
};
function we() {
	return Se;
}
function Te(e, t = !1) {
	Se && Se.cleanups.push(e);
}
var Ee, De = /* @__PURE__ */ new WeakSet(), Oe = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Se && (Se.active ? Se.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, De.has(this) && (De.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Me(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, Ge(this), Fe(this);
		let e = Ee, t = Ve;
		Ee = this, Ve = !0;
		try {
			return this.fn();
		} finally {
			Ie(this), Ee = e, Ve = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) ze(e);
			this.deps = this.depsTail = void 0, Ge(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? De.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		Le(this) && this.run();
	}
	get dirty() {
		return Le(this);
	}
}, ke = 0, Ae, je;
function Me(e, t = !1) {
	if (e.flags |= 8, t) {
		e.next = je, je = e;
		return;
	}
	e.next = Ae, Ae = e;
}
function Ne() {
	ke++;
}
function Pe() {
	if (--ke > 0) return;
	if (je) {
		let e = je;
		for (je = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; Ae;) {
		let t = Ae;
		for (Ae = void 0; t;) {
			let n = t.next;
			if (t.next = void 0, t.flags &= -9, t.flags & 1) try {
				t.trigger();
			} catch (t) {
				e ||= t;
			}
			t = n;
		}
	}
	if (e) throw e;
}
function Fe(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Ie(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), ze(r), Be(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function Le(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (Re(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function Re(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Ke) || (e.globalVersion = Ke, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Le(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = Ee, r = Ve;
	Ee = e, Ve = !0;
	try {
		Fe(e);
		let n = e.fn(e._value);
		(t.version === 0 || ee(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		Ee = n, Ve = r, Ie(e), e.flags &= -3;
	}
}
function ze(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) ze(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function Be(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var Ve = !0, He = [];
function Ue() {
	He.push(Ve), Ve = !1;
}
function We() {
	let e = He.pop();
	Ve = e === void 0 || e;
}
function Ge(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = Ee;
		Ee = void 0;
		try {
			t();
		} finally {
			Ee = e;
		}
	}
}
var Ke = 0, qe = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, Je = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!Ee || !Ve || Ee === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== Ee) t = this.activeLink = new qe(Ee, this), Ee.deps ? (t.prevDep = Ee.depsTail, Ee.depsTail.nextDep = t, Ee.depsTail = t) : Ee.deps = Ee.depsTail = t, Ye(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = Ee.depsTail, t.nextDep = void 0, Ee.depsTail.nextDep = t, Ee.depsTail = t, Ee.deps === t && (Ee.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, Ke++, this.notify(e);
	}
	notify(e) {
		Ne();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			Pe();
		}
	}
};
function Ye(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) Ye(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var Xe = /* @__PURE__ */ new WeakMap(), Ze = /* @__PURE__ */ Symbol(""), Qe = /* @__PURE__ */ Symbol(""), $e = /* @__PURE__ */ Symbol("");
function et(e, t, n) {
	if (Ve && Ee) {
		let t = Xe.get(e);
		t || Xe.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new Je()), r.map = t, r.key = n), r.track();
	}
}
function tt(e, t, n, r, i, a) {
	let o = Xe.get(e);
	if (!o) {
		Ke++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (Ne(), t === "clear") o.forEach(s);
	else {
		let i = d(e), a = i && T(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === $e || !v(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get($e)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(Ze)), f(e) && s(o.get(Qe)));
				break;
			case "delete":
				i || (s(o.get(Ze)), f(e) && s(o.get(Qe)));
				break;
			case "set": f(e) && s(o.get(Ze));
		}
	}
	Pe();
}
function nt(e) {
	let t = /* @__PURE__ */ Ut(e);
	return t === e ? t : (et(t, "iterate", $e), /* @__PURE__ */ Vt(e) ? t : t.map(Gt));
}
function rt(e) {
	return et(e = /* @__PURE__ */ Ut(e), "iterate", $e), e;
}
function it(e, t) {
	return /* @__PURE__ */ Bt(e) ? Kt(/* @__PURE__ */ zt(e) ? Gt(t) : t) : Gt(t);
}
var at = {
	__proto__: null,
	[Symbol.iterator]() {
		return ot(this, Symbol.iterator, (e) => it(this, e));
	},
	concat(...e) {
		return nt(this).concat(...e.map((e) => d(e) ? nt(e) : e));
	},
	entries() {
		return ot(this, "entries", (e) => (e[1] = it(this, e[1]), e));
	},
	every(e, t) {
		return ct(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return ct(this, "filter", e, t, (e) => e.map((e) => it(this, e)), arguments);
	},
	find(e, t) {
		return ct(this, "find", e, t, (e) => it(this, e), arguments);
	},
	findIndex(e, t) {
		return ct(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return ct(this, "findLast", e, t, (e) => it(this, e), arguments);
	},
	findLastIndex(e, t) {
		return ct(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return ct(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return ut(this, "includes", e);
	},
	indexOf(...e) {
		return ut(this, "indexOf", e);
	},
	join(e) {
		return nt(this).join(e);
	},
	lastIndexOf(...e) {
		return ut(this, "lastIndexOf", e);
	},
	map(e, t) {
		return ct(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return dt(this, "pop");
	},
	push(...e) {
		return dt(this, "push", e);
	},
	reduce(e, ...t) {
		return lt(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return lt(this, "reduceRight", e, t);
	},
	shift() {
		return dt(this, "shift");
	},
	some(e, t) {
		return ct(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return dt(this, "splice", e);
	},
	toReversed() {
		return nt(this).toReversed();
	},
	toSorted(e) {
		return nt(this).toSorted(e);
	},
	toSpliced(...e) {
		return nt(this).toSpliced(...e);
	},
	unshift(...e) {
		return dt(this, "unshift", e);
	},
	values() {
		return ot(this, "values", (e) => it(this, e));
	}
};
function ot(e, t, n) {
	let r = rt(e), i = r[t]();
	return r !== e && !/* @__PURE__ */ Vt(e) && (i._next = i.next, i.next = () => {
		let e = i._next();
		return e.done || (e.value = n(e.value)), e;
	}), i;
}
var st = Array.prototype;
function ct(e, t, n, r, i, a) {
	let o = rt(e), s = o !== e && !/* @__PURE__ */ Vt(e), c = o[t];
	if (c !== st[t]) {
		let t = c.apply(e, a);
		return s ? Gt(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, it(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function lt(e, t, n, r) {
	let i = rt(e), a = i !== e && !/* @__PURE__ */ Vt(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = it(e, t)), n.call(this, t, it(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? it(e, c) : c;
}
function ut(e, t, n) {
	let r = /* @__PURE__ */ Ut(e);
	et(r, "iterate", $e);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ Ht(n[0]) ? (n[0] = /* @__PURE__ */ Ut(n[0]), r[t](...n)) : i;
}
function dt(e, t, n = []) {
	Ue(), Ne();
	let r = (/* @__PURE__ */ Ut(e))[t].apply(e, n);
	return Pe(), We(), r;
}
var ft = /* @__PURE__ */ e("__proto__,__v_isRef,__isVue"), pt = new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(v));
function mt(e) {
	v(e) || (e = String(e));
	let t = /* @__PURE__ */ Ut(this);
	return et(t, "has", e), t.hasOwnProperty(e);
}
var ht = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? Nt : Mt : i ? jt : At).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = d(e);
		if (!r) {
			let e;
			if (a && (e = at[t])) return e;
			if (t === "hasOwnProperty") return mt;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ qt(e) ? e : n);
		if ((v(t) ? pt.has(t) : ft(t)) || (r || et(e, "get", t), i)) return o;
		if (/* @__PURE__ */ qt(o)) {
			let e = a && T(t) ? o : o.value;
			return r && y(e) ? /* @__PURE__ */ Lt(e) : e;
		}
		return y(o) ? r ? /* @__PURE__ */ Lt(o) : /* @__PURE__ */ Ft(o) : o;
	}
}, gt = class extends ht {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = d(e) && T(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ Bt(i);
			if (!/* @__PURE__ */ Vt(n) && !/* @__PURE__ */ Bt(n) && (i = /* @__PURE__ */ Ut(i), n = /* @__PURE__ */ Ut(n)), !a && /* @__PURE__ */ qt(i) && !/* @__PURE__ */ qt(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : u(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ qt(e) ? e : r);
		return e === /* @__PURE__ */ Ut(r) && s && (o ? ee(n, i) && tt(e, "set", t, n, i) : tt(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = u(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && tt(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return (!v(t) || !pt.has(t)) && et(e, "has", t), n;
	}
	ownKeys(e) {
		return et(e, "iterate", d(e) ? "length" : Ze), Reflect.ownKeys(e);
	}
}, _t = class extends ht {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, vt = /* @__PURE__ */ new gt(), yt = /* @__PURE__ */ new _t(), bt = /* @__PURE__ */ new gt(!0), xt = (e) => e, St = (e) => Reflect.getPrototypeOf(e);
function Ct(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ Ut(i), o = f(a), c = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, u = i[e](...r), d = n ? xt : t ? Kt : Gt;
		return !t && et(a, "iterate", l ? Qe : Ze), s(Object.create(u), { next() {
			let { value: e, done: t } = u.next();
			return t ? {
				value: e,
				done: t
			} : {
				value: c ? [d(e[0]), d(e[1])] : d(e),
				done: t
			};
		} });
	};
}
function wt(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function Tt(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ Ut(r), a = /* @__PURE__ */ Ut(n);
			e || (ee(n, a) && et(i, "get", n), et(i, "get", a));
			let { has: o } = St(i), s = t ? xt : e ? Kt : Gt;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && et(/* @__PURE__ */ Ut(t), "iterate", Ze), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ Ut(n), i = /* @__PURE__ */ Ut(t);
			return e || (ee(t, i) && et(r, "has", t), et(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ Ut(a), s = t ? xt : e ? Kt : Gt;
			return !e && et(o, "iterate", Ze), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return s(n, e ? {
		add: wt("add"),
		set: wt("set"),
		delete: wt("delete"),
		clear: wt("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ Ut(this), r = St(n), i = /* @__PURE__ */ Ut(e), a = !t && !/* @__PURE__ */ Vt(e) && !/* @__PURE__ */ Bt(e) ? i : e;
			return r.has.call(n, a) || ee(e, a) && r.has.call(n, e) || ee(i, a) && r.has.call(n, i) || (n.add(a), tt(n, "add", a, a)), this;
		},
		set(e, n) {
			!t && !/* @__PURE__ */ Vt(n) && !/* @__PURE__ */ Bt(n) && (n = /* @__PURE__ */ Ut(n));
			let r = /* @__PURE__ */ Ut(this), { has: i, get: a } = St(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ Ut(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? ee(n, s) && tt(r, "set", e, n, s) : tt(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ Ut(this), { has: n, get: r } = St(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ Ut(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && tt(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ Ut(this), t = e.size !== 0, n = e.clear();
			return t && tt(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = Ct(r, e, t);
	}), n;
}
function Et(e, t) {
	let n = Tt(e, t);
	return (t, r, i) => r === "__v_isReactive" ? !e : r === "__v_isReadonly" ? e : r === "__v_raw" ? t : Reflect.get(u(n, r) && r in t ? n : t, r, i);
}
var Dt = { get: /* @__PURE__ */ Et(!1, !1) }, Ot = { get: /* @__PURE__ */ Et(!1, !0) }, kt = { get: /* @__PURE__ */ Et(!0, !1) }, At = /* @__PURE__ */ new WeakMap(), jt = /* @__PURE__ */ new WeakMap(), Mt = /* @__PURE__ */ new WeakMap(), Nt = /* @__PURE__ */ new WeakMap();
function Pt(e) {
	switch (e) {
		case "Object":
		case "Array": return 1;
		case "Map":
		case "Set":
		case "WeakMap":
		case "WeakSet": return 2;
		default: return 0;
	}
}
// @__NO_SIDE_EFFECTS__
function Ft(e) {
	return /* @__PURE__ */ Bt(e) ? e : Rt(e, !1, vt, Dt, At);
}
// @__NO_SIDE_EFFECTS__
function It(e) {
	return Rt(e, !1, bt, Ot, jt);
}
// @__NO_SIDE_EFFECTS__
function Lt(e) {
	return Rt(e, !0, yt, kt, Mt);
}
function Rt(e, t, n, r, i) {
	if (!y(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = Pt(C(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function zt(e) {
	return /* @__PURE__ */ Bt(e) ? /* @__PURE__ */ zt(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Bt(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function Vt(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Ht(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function Ut(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ Ut(t) : e;
}
function Wt(e) {
	return !u(e, "__v_skip") && Object.isExtensible(e) && ne(e, "__v_skip", !0), e;
}
var Gt = (e) => y(e) ? /* @__PURE__ */ Ft(e) : e, Kt = (e) => y(e) ? /* @__PURE__ */ Lt(e) : e;
// @__NO_SIDE_EFFECTS__
function qt(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function I(e) {
	return Yt(e, !1);
}
// @__NO_SIDE_EFFECTS__
function Jt(e) {
	return Yt(e, !0);
}
function Yt(e, t) {
	return /* @__PURE__ */ qt(e) ? e : new Xt(e, t);
}
var Xt = class {
	constructor(e, t) {
		this.dep = new Je(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ Ut(e), this._value = t ? e : Gt(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ Vt(e) || /* @__PURE__ */ Bt(e);
		e = n ? e : /* @__PURE__ */ Ut(e), ee(e, t) && (this._rawValue = e, this._value = n ? e : Gt(e), this.dep.trigger());
	}
};
function L(e) {
	return /* @__PURE__ */ qt(e) ? e.value : e;
}
var Zt = {
	get: (e, t, n) => t === "__v_raw" ? e : L(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ qt(i) && !/* @__PURE__ */ qt(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function Qt(e) {
	return /* @__PURE__ */ zt(e) ? e : new Proxy(e, Zt);
}
var $t = class {
	constructor(e) {
		this.__v_isRef = !0, this._value = void 0;
		let t = this.dep = new Je(), { get: n, set: r } = e(t.track.bind(t), t.trigger.bind(t));
		this._get = n, this._set = r;
	}
	get value() {
		return this._value = this._get();
	}
	set value(e) {
		this._set(e);
	}
};
function en(e) {
	return new $t(e);
}
var tn = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new Je(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Ke - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && Ee !== this) return Me(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return Re(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function nn(e, t, n = !1) {
	let r, i;
	return g(e) ? r = e : (r = e.get, i = e.set), new tn(r, i, n);
}
var rn = {}, an = /* @__PURE__ */ new WeakMap(), on = void 0;
function sn(e, t = !1, n = on) {
	if (n) {
		let t = an.get(n);
		t || an.set(n, t = []), t.push(e);
	}
}
function cn(e, n, i = t) {
	let { immediate: a, deep: o, once: s, scheduler: l, augmentJob: u, call: f } = i, p = (e) => o ? e : /* @__PURE__ */ Vt(e) || o === !1 || o === 0 ? ln(e, 1) : ln(e), m, h, _, v, y = !1, b = !1;
	if (/* @__PURE__ */ qt(e) ? (h = () => e.value, y = /* @__PURE__ */ Vt(e)) : /* @__PURE__ */ zt(e) ? (h = () => p(e), y = !0) : d(e) ? (b = !0, y = e.some((e) => /* @__PURE__ */ zt(e) || /* @__PURE__ */ Vt(e)), h = () => e.map((e) => {
		if (/* @__PURE__ */ qt(e)) return e.value;
		if (/* @__PURE__ */ zt(e)) return p(e);
		if (g(e)) return f ? f(e, 2) : e();
	})) : h = g(e) ? n ? f ? () => f(e, 2) : e : () => {
		if (_) {
			Ue();
			try {
				_();
			} finally {
				We();
			}
		}
		let t = on;
		on = m;
		try {
			return f ? f(e, 3, [v]) : e(v);
		} finally {
			on = t;
		}
	} : r, n && o) {
		let e = h, t = o === !0 ? Infinity : o;
		h = () => ln(e(), t);
	}
	let x = we(), S = () => {
		m.stop(), x && x.active && c(x.effects, m);
	};
	if (s && n) {
		let e = n;
		n = (...t) => {
			let n = e(...t);
			return S(), n;
		};
	}
	let C = b ? Array(e.length).fill(rn) : rn, w = (e) => {
		if (m.flags & 1 && (m.dirty || e)) {
			if (n) {
				let t = m.run();
				if (e || o || y || (b ? t.some((e, t) => ee(e, C[t])) : ee(t, C))) {
					_ && _();
					let e = on;
					on = m;
					try {
						let e = [
							t,
							C === rn ? void 0 : b && C[0] === rn ? [] : C,
							v
						];
						C = t, f ? f(n, 3, e) : n(...e);
					} finally {
						on = e;
					}
				}
			} else m.run();
		}
	};
	return u && u(w), m = new Oe(h), m.scheduler = l ? () => l(w, !1) : w, v = (e) => sn(e, !1, m), _ = m.onStop = () => {
		let e = an.get(m);
		if (e) {
			if (f) f(e, 4);
			else for (let t of e) t();
			an.delete(m);
		}
	}, n ? a ? w(!0) : C = m.run() : l ? l(w.bind(null, !0), !0) : m.run(), S.pause = m.pause.bind(m), S.resume = m.resume.bind(m), S.stop = S, S;
}
function ln(e, t = Infinity, n) {
	if (t <= 0 || !y(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ qt(e)) ln(e.value, t, n);
	else if (d(e)) for (let r = 0; r < e.length; r++) ln(e[r], t, n);
	else if (p(e) || f(e)) e.forEach((e) => {
		ln(e, t, n);
	});
	else if (w(e)) {
		for (let r in e) ln(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && ln(e[r], t, n);
	}
	return e;
}
//#endregion
//#region node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function un(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		fn(e, t, n);
	}
}
function dn(e, t, n, r) {
	if (g(e)) {
		let i = un(e, t, n, r);
		return i && b(i) && i.catch((e) => {
			fn(e, t, n);
		}), i;
	}
	if (d(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(dn(e[a], t, n, r));
		return i;
	}
}
function fn(e, n, r, i = !0) {
	let a = n ? n.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: s } = n && n.appContext.config || t;
	if (n) {
		let t = n.parent, i = n.proxy, a = `https://vuejs.org/error-reference/#runtime-${r}`;
		for (; t;) {
			let n = t.ec;
			if (n) {
				for (let t = 0; t < n.length; t++) if (n[t](e, i, a) === !1) return;
			}
			t = t.parent;
		}
		if (o) {
			Ue(), un(o, null, 10, [
				e,
				i,
				a
			]), We();
			return;
		}
	}
	pn(e, r, a, i, s);
}
function pn(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var mn = [], hn = -1, gn = [], _n = null, vn = 0, yn = /* @__PURE__ */ Promise.resolve(), bn = null;
function xn(e) {
	let t = bn || yn;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function Sn(e) {
	let t = hn + 1, n = mn.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = mn[r], a = On(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function Cn(e) {
	if (!(e.flags & 1)) {
		let t = On(e), n = mn[mn.length - 1];
		!n || !(e.flags & 2) && t >= On(n) ? mn.push(e) : mn.splice(Sn(t), 0, e), e.flags |= 1, wn();
	}
}
function wn() {
	bn ||= yn.then(kn);
}
function Tn(e) {
	if (!d(e)) _n && e.id === -1 ? _n.splice(vn + 1, 0, e) : e.flags & 1 || (gn.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) gn.push(e[t]);
	wn();
}
function En(e, t, n = hn + 1) {
	for (; n < mn.length; n++) {
		let t = mn[n];
		if (t && t.flags & 2) {
			if (e && t.id !== e.uid) continue;
			mn.splice(n, 1), n--, t.flags & 4 && (t.flags &= -2), t(), t.flags & 4 || (t.flags &= -2);
		}
	}
}
function Dn(e) {
	if (gn.length) {
		let e = [...new Set(gn)].sort((e, t) => On(e) - On(t));
		if (gn.length = 0, _n) {
			for (let t = 0; t < e.length; t++) _n.push(e[t]);
			return;
		}
		for (_n = e, vn = 0; vn < _n.length; vn++) {
			let e = _n[vn];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		_n = null, vn = 0;
	}
}
var On = (e) => e.id == null ? e.flags & 2 ? -1 : Infinity : e.id;
function kn(e) {
	try {
		for (hn = 0; hn < mn.length; hn++) {
			let e = mn[hn];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), un(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; hn < mn.length; hn++) {
			let e = mn[hn];
			e && (e.flags &= -2);
		}
		hn = -1, mn.length = 0, Dn(e), bn = null, (mn.length || gn.length) && kn(e);
	}
}
var An = null, jn = null;
function Mn(e) {
	let t = An;
	return An = e, jn = e && e.type.__scopeId || null, t;
}
function Nn(e, t = An, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && xi(-1);
		let i = Mn(t), a = _i.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = _i.length; e > a; e--) yi();
			Mn(i), r._d && xi(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function R(e, n) {
	if (An === null) return e;
	let r = $i(An), i = e.dirs ||= [];
	for (let e = 0; e < n.length; e++) {
		let [a, o, s, c = t] = n[e];
		a && (g(a) && (a = {
			mounted: a,
			updated: a
		}), a.deep && ln(o), i.push({
			dir: a,
			instance: r,
			value: o,
			oldValue: void 0,
			arg: s,
			modifiers: c
		}));
	}
	return e;
}
function Pn(e, t, n, r) {
	let i = e.dirs, a = t && t.dirs;
	for (let o = 0; o < i.length; o++) {
		let s = i[o];
		a && (s.oldValue = a[o].value);
		let c = s.dir[r];
		c && (Ue(), dn(c, n, 8, [
			e.el,
			s,
			e,
			t
		]), We());
	}
}
function Fn(e, t) {
	if (zi) {
		let n = zi.provides, r = zi.parent && zi.parent.provides;
		r === n && (n = zi.provides = Object.create(r)), n[e] = t;
	}
}
function In(e, t, n = !1) {
	let r = Bi();
	if (r || Tr) {
		let i = Tr ? Tr._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && g(t) ? t.call(r && r.proxy) : t;
	}
}
var Ln = /* @__PURE__ */ Symbol.for("v-scx"), Rn = () => In(Ln);
function zn(e, t) {
	return Bn(e, null, { flush: "sync" });
}
function z(e, t, n) {
	return Bn(e, t, n);
}
function Bn(e, n, i = t) {
	let { immediate: a, deep: o, flush: c, once: l } = i, u = s({}, i), d = n && a || !n && c !== "post", f;
	if (Ki) {
		if (c === "sync") {
			let e = Rn();
			f = e.__watcherHandles ||= [];
		} else if (!d) {
			let e = () => {};
			return e.stop = r, e.resume = r, e.pause = r, e;
		}
	}
	let p = zi;
	u.call = (e, t, n) => dn(e, p, t, n);
	let m = !1;
	c === "post" ? u.scheduler = (e) => {
		ti(e, p && p.suspense);
	} : c !== "sync" && (m = !0, u.scheduler = (e, t) => {
		t ? e() : Cn(e);
	}), u.augmentJob = (e) => {
		n && (e.flags |= 4), m && (e.flags |= 2, p && (e.id = p.uid, e.i = p));
	};
	let h = cn(e, n, u);
	return Ki && (f ? f.push(h) : d && h()), h;
}
var Vn = /* @__PURE__ */ Symbol("_vte"), Hn = (e) => e.__isTeleport, Un = /* @__PURE__ */ Symbol("_leaveCb");
function Wn(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== hi) {
			t = n;
			break;
		}
	}
	return t;
}
function Gn(e) {
	if (!tr(e)) return Hn(e.type) && e.children ? Wn(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && g(n.default)) return n.default();
	}
}
function Kn(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		Kn(Hn(n.type) && Gn(n) || n, t);
	} else e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function B(e, t) {
	return g(e) ? /* @__PURE__ */ s({ name: e.name }, t, { setup: e }) : e;
}
function qn() {
	let e = Bi();
	return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function Jn(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function Yn(e) {
	let n = Bi(), r = /* @__PURE__ */ Jt(null);
	if (n) {
		let i = n.refs === t ? n.refs = {} : n.refs;
		Object.defineProperty(i, e, {
			enumerable: !0,
			get: () => r.value,
			set: (e) => r.value = e
		});
	}
	return r;
}
function Xn(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var Zn = /* @__PURE__ */ new WeakMap();
function Qn(e, n, r, a, o = !1) {
	if (d(e)) {
		e.forEach((e, t) => Qn(e, n && (d(n) ? n[t] : n), r, a, o));
		return;
	}
	if (er(a) && !o) {
		a.shapeFlag & 512 && a.type.__asyncResolved && a.component.subTree.component && Qn(e, n, r, a.component.subTree);
		return;
	}
	let s = a.shapeFlag & 4 ? $i(a.component) : a.el, l = o ? null : s, { i: f, r: p } = e, m = n && n.r, h = f.refs === t ? f.refs = {} : f.refs, v = f.setupState, y = /* @__PURE__ */ Ut(v), b = v === t ? i : (e) => !Xn(h, e) && u(y, e), x = (e, t) => !(t && Xn(h, t));
	if (m != null && m !== p) {
		if ($n(n), _(m)) h[m] = null, b(m) && (v[m] = null);
		else if (/* @__PURE__ */ qt(m)) {
			let e = n;
			x(m, e.k) && (m.value = null), e.k && (h[e.k] = null);
		}
	}
	if (g(p)) un(p, f, 12, [l, h]);
	else {
		let t = _(p), n = /* @__PURE__ */ qt(p);
		if (t || n) {
			let i = () => {
				if (e.f) {
					let n = t ? b(p) ? v[p] : h[p] : x(p) || !e.k ? p.value : h[e.k];
					if (o) d(n) && c(n, s);
					else if (d(n)) n.includes(s) || n.push(s);
					else if (t) h[p] = [s], b(p) && (v[p] = h[p]);
					else {
						let t = [s];
						x(p, e.k) && (p.value = t), e.k && (h[e.k] = t);
					}
				} else t ? (h[p] = l, b(p) && (v[p] = l)) : n && (x(p, e.k) && (p.value = l), e.k && (h[e.k] = l));
			};
			if (l) {
				let t = () => {
					i(), Zn.delete(e);
				};
				t.id = -1, Zn.set(e, t), ti(t, r);
			} else $n(e), i();
		}
	}
}
function $n(e) {
	let t = Zn.get(e);
	t && (t.flags |= 8, Zn.delete(e));
}
ae().requestIdleCallback, ae().cancelIdleCallback;
var er = (e) => !!e.type.__asyncLoader, tr = (e) => e.type.__isKeepAlive, nr = {
	name: "KeepAlive",
	__isKeepAlive: !0,
	props: {
		include: [
			String,
			RegExp,
			Array
		],
		exclude: [
			String,
			RegExp,
			Array
		],
		max: [String, Number]
	},
	setup(e, { slots: t }) {
		let n = Bi(), r = n.ctx;
		if (!r.renderer) return () => {
			let e = t.default && t.default();
			return e && e.length === 1 ? e[0] : e;
		};
		let i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set(), o = null, s = n.suspense, { renderer: { p: c, m: l, um: u, o: { createElement: d } } } = r, f = d("div");
		r.activate = (e, t, n, r, i) => {
			let a = e.component;
			l(e, t, n, 0, s), c(a.vnode, e, t, n, a, s, r, e.slotScopeIds, i), ti(() => {
				a.isDeactivated = !1, a.a && te(a.a);
				let t = e.props && e.props.onVnodeMounted;
				t && Fi(t, a.parent, e);
			}, s);
		}, r.deactivate = (e) => {
			let t = e.component;
			ui(t.m), ui(t.a), l(e, f, null, 1, s), ti(() => {
				t.da && te(t.da);
				let n = e.props && e.props.onVnodeUnmounted;
				n && Fi(n, t.parent, e), t.isDeactivated = !0;
			}, s);
		};
		function p(e) {
			ir(e), u(e, n, s, !0);
		}
		function m(e) {
			i.forEach((t, n) => {
				let r = ea(er(t) ? t.type.__asyncResolved || {} : t.type);
				r && !e(r) && h(n);
			});
		}
		function h(e) {
			let t = i.get(e);
			t && (!o || !wi(t, o)) ? p(t) : o && ir(o), i.delete(e), a.delete(e);
		}
		z(() => [e.include, e.exclude], ([e, t]) => {
			e && m((t) => rr(e, t)), t && m((e) => !rr(t, e));
		}, {
			flush: "post",
			deep: !0
		});
		let g = null, _ = () => {
			g != null && (fi(n.subTree.type) ? ti(() => {
				let e = ar(n.subTree);
				e.component && i.set(g, e);
			}, n.subTree.suspense) : i.set(g, ar(n.subTree)));
		};
		return cr(_), lr(_), ur(() => {
			i.forEach((e) => {
				let { subTree: t, suspense: r } = n, i = ar(t);
				if (e.type === i.type && e.key === i.key) {
					ir(i);
					let e = i.component.da;
					e && ti(e, r);
					return;
				}
				p(e);
			});
		}), () => {
			if (g = null, !t.default) return o = null;
			let n = t.default(), r = n[0];
			if (n.length > 1) return o = null, n;
			if (!Ci(r) || !(r.shapeFlag & 4) && !(r.shapeFlag & 128)) return o = null, r;
			let s = ar(r);
			if (s.type === hi) return o = null, s;
			let c = s.type, l = ea(er(s) ? s.type.__asyncResolved || {} : c), { include: u, exclude: d, max: f } = e;
			if (u && (!l || !rr(u, l)) || d && l && rr(d, l)) return s.shapeFlag &= -257, o = s, r;
			let p = s.key == null ? c : s.key, m = i.get(p);
			return s.el && (s = ki(s), r.shapeFlag & 128 && (r.ssContent = s)), g = p, m ? (s.el = m.el, s.component = m.component, s.transition && Kn(s, s.transition), s.shapeFlag |= 512, a.delete(p), a.add(p)) : (a.add(p), f && a.size > parseInt(f, 10) && h(a.values().next().value)), s.shapeFlag |= 256, o = s, fi(r.type) ? r : s;
		};
	}
};
function rr(e, t) {
	return d(e) ? e.some((e) => rr(e, t)) : _(e) ? e.split(",").includes(t) : h(e) ? (e.lastIndex = 0, e.test(t)) : !1;
}
function ir(e) {
	e.shapeFlag &= -257, e.shapeFlag &= -513;
}
function ar(e) {
	return e.shapeFlag & 128 ? e.ssContent : e;
}
function or(e, t, n = zi, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			Ue();
			let i = Ui(n), a = dn(t, n, e, r);
			return i(), We(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var sr = (e) => (t, n = zi) => {
	(!Ki || e === "sp") && or(e, (...e) => t(...e), n);
}, cr = sr("m"), lr = sr("u"), ur = sr("bum"), dr = sr("um"), fr = /* @__PURE__ */ Symbol.for("v-ndc");
function V(e, t, n, r) {
	let i, a = n && n[r], o = d(e);
	if (o || _(e)) {
		let n = o && /* @__PURE__ */ zt(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ Vt(e), s = /* @__PURE__ */ Bt(e), e = rt(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? Kt(Gt(e[n])) : Gt(e[n]) : e[n], n, void 0, a && a[n]);
	} else if (typeof e == "number") {
		i = Array(e);
		for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n]);
	} else if (y(e)) {
		if (e[Symbol.iterator]) i = Array.from(e, (e, n) => t(e, n, void 0, a && a[n]));
		else {
			let n = Object.keys(e);
			i = Array(n.length);
			for (let r = 0, o = n.length; r < o; r++) {
				let o = n[r];
				i[r] = t(e[o], o, r, a && a[r]);
			}
		}
	} else i = [];
	return n && (n[r] = i), i;
}
function pr(e, t) {
	for (let n = 0; n < t.length; n++) {
		let r = t[n];
		if (d(r)) for (let t = 0; t < r.length; t++) e[r[t].name] = r[t].fn;
		else r && (e[r.name] = r.key ? (...e) => {
			let t = r.fn(...e);
			return t && (t.key = r.key), t;
		} : r.fn);
	}
	return e;
}
function mr(e, t, n, r, i, a) {
	if (n ??= {}, An.ce || An.parent && er(An.parent) && An.parent.ce) {
		let e = a != null && n.key == null ? s({}, n, { key: a }) : n, i = Object.keys(e).length > 0;
		return t !== "default" && (e.name = t), U(), G(H, null, [q("slot", e, r && r())], i ? -2 : 64);
	}
	let o = e[t];
	o && o._c && (o._d = !1);
	let c = _i.length;
	U();
	let l;
	try {
		let i = o && hr(o(n)), s = n.key || a || i && i.key;
		l = G(H, { key: (s && !v(s) ? s : `_${t}`) + (!i && r ? "_fb" : "") }, i || (r ? r() : []), i && e._ === 1 ? 64 : -2);
	} catch (e) {
		for (let e = _i.length; e > c; e--) yi();
		throw e;
	} finally {
		o && o._c && (o._d = !0);
	}
	return !i && l.scopeId && (l.slotScopeIds = [l.scopeId + "-s"]), l;
}
function hr(e) {
	return e.some((e) => !Ci(e) || !(e.type === hi || e.type === H && !hr(e.children))) ? e : null;
}
var gr = (e) => e ? Gi(e) ? $i(e) : gr(e.parent) : null, _r = /* @__PURE__ */ s(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => gr(e.parent),
	$root: (e) => gr(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => e.type,
	$forceUpdate: (e) => e.f ||= () => {
		Cn(e.update);
	},
	$nextTick: (e) => e.n ||= xn.bind(e.proxy),
	$watch: (e) => r
}), vr = (e, n) => e !== t && !e.__isScriptSetup && u(e, n), yr = {
	get({ _: e }, n) {
		if (n === "__v_skip") return !0;
		let { ctx: r, setupState: i, data: a, props: o, accessCache: s, type: c, appContext: l } = e;
		if (n[0] !== "$") {
			let e = s[n];
			if (e !== void 0) switch (e) {
				case 1: return i[n];
				case 2: return a[n];
				case 4: return r[n];
				case 3: return o[n];
			}
			else if (vr(i, n)) return s[n] = 1, i[n];
			else if (u(o, n)) return s[n] = 3, o[n];
			else if (r !== t && u(r, n)) return s[n] = 4, r[n];
			else s[n] = 0;
		}
		let d = _r[n], f, p;
		if (d) return n === "$attrs" && et(e.attrs, "get", ""), d(e);
		if ((f = c.__cssModules) && (f = f[n])) return f;
		if (r !== t && u(r, n)) return s[n] = 4, r[n];
		if (p = l.config.globalProperties, u(p, n)) return p[n];
	},
	set({ _: e }, t, n) {
		let { data: r, setupState: i, ctx: a } = e;
		return vr(i, t) ? (i[t] = n, !0) : u(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (a[t] = n, !0);
	},
	has({ _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: i, props: a, type: o } }, s) {
		let c;
		return !!(n[s] || vr(t, s) || u(a, s) || u(r, s) || u(_r, s) || u(i.config.globalProperties, s) || (c = o.__cssModules) && c[s]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? u(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function br(e) {
	return d(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
function xr(e, t) {
	return !e || !t ? e || t : d(e) && d(t) ? e.concat(t) : s({}, br(e), br(t));
}
function Sr() {
	return {
		app: null,
		config: {
			isNativeTag: i,
			performance: !1,
			globalProperties: {},
			optionMergeStrategies: {},
			errorHandler: void 0,
			warnHandler: void 0,
			compilerOptions: {}
		},
		mixins: [],
		components: {},
		directives: {},
		provides: /* @__PURE__ */ Object.create(null),
		optionsCache: /* @__PURE__ */ new WeakMap(),
		propsCache: /* @__PURE__ */ new WeakMap(),
		emitsCache: /* @__PURE__ */ new WeakMap()
	};
}
var Cr = 0;
function wr(e, t) {
	return function(n, r = null) {
		g(n) || (n = s({}, n)), r != null && !y(r) && (r = null);
		let i = Sr(), a = /* @__PURE__ */ new WeakSet(), o = [], c = !1, l = i.app = {
			_uid: Cr++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: na,
			get config() {
				return i.config;
			},
			set config(e) {},
			use(e, ...t) {
				return a.has(e) || (e && g(e.install) ? (a.add(e), e.install(l, ...t)) : g(e) && (a.add(e), e(l, ...t))), l;
			},
			mixin(e) {
				return l;
			},
			component(e, t) {
				return t ? (i.components[e] = t, l) : i.components[e];
			},
			directive(e, t) {
				return t ? (i.directives[e] = t, l) : i.directives[e];
			},
			mount(a, o, s) {
				if (!c) {
					let u = l._ceVNode || q(n, r);
					return u.appContext = i, s === !0 ? s = "svg" : s === !1 && (s = void 0), o && t ? t(u, a) : e(u, a, s), c = !0, l._container = a, a.__vue_app__ = l, $i(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				c && (dn(o, l._instance, 16), e(null, l._container), delete l._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, l;
			},
			runWithContext(e) {
				let t = Tr;
				Tr = l;
				try {
					return e();
				} finally {
					Tr = t;
				}
			}
		};
		return l;
	};
}
var Tr = null;
function Er(e, n, r = t) {
	let i = Bi(), a = k(n), o = j(n), s = Dr(e, a), c = en((s, c) => {
		let l, u = t, d;
		return zn(() => {
			let t = e[a];
			ee(l, t) && (l = t, c());
		}), {
			get() {
				return s(), r.get ? r.get(l) : l;
			},
			set(e) {
				let s = r.set ? r.set(e) : e;
				if (!ee(s, l) && !(u !== t && ee(e, u))) return;
				let f = i.vnode.props, p = !!(f && (n in f || a in f || o in f) && (`onUpdate:${n}` in f || `onUpdate:${a}` in f || `onUpdate:${o}` in f));
				p || (l = e, c()), i.emit(`update:${n}`, s), ee(e, u) && (ee(e, s) && !ee(s, d) || p && u !== t && !ee(s, l)) && c(), u = e, d = s;
			}
		};
	});
	return c[Symbol.iterator] = () => {
		let e = 0;
		return { next() {
			return e < 2 ? {
				value: e++ ? s || t : c,
				done: !1
			} : { done: !0 };
		} };
	}, c;
}
var Dr = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${k(t)}Modifiers`] || e[`${j(t)}Modifiers`];
function Or(e, n, ...r) {
	if (e.isUnmounted) return;
	let i = e.vnode.props || t, a = r, o = n.startsWith("update:"), s = o && Dr(i, n.slice(7));
	s && (s.trim && (a = r.map((e) => _(e) ? e.trim() : e)), s.number && (a = a.map(re)));
	let c, l = i[c = N(n)] || i[c = N(k(n))];
	!l && o && (l = i[c = N(j(n))]), l && dn(l, e, 6, a);
	let u = i[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		e.emitted[c] = !0, dn(u, e, 6, a);
	}
}
function kr(e, t, n = !1) {
	let r = t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {};
	return a ? (d(a) ? a.forEach((e) => o[e] = null) : s(o, a), y(e) && r.set(e, o), o) : (y(e) && r.set(e, null), null);
}
function Ar(e, t) {
	return !e || !a(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), u(e, t[0].toLowerCase() + t.slice(1)) || u(e, j(t)) || u(e, t));
}
function jr(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: s, attrs: c, emit: l, render: u, renderCache: d, props: f, data: p, setupState: m, ctx: h, inheritAttrs: g } = e, _ = Mn(e), v, y;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			v = ji(u.call(t, e, d, f, m, p, h)), y = c;
		} else {
			let e = t;
			v = ji(e.length > 1 ? e(f, {
				attrs: c,
				slots: s,
				emit: l
			}) : e(f, null)), y = t.props ? c : Mr(c);
		}
	} catch (t) {
		_i.length = 0, fn(t, e, 1), v = q(hi);
	}
	let b = v;
	if (y && g !== !1) {
		let e = Object.keys(y), { shapeFlag: t } = b;
		e.length && t & 7 && (a && e.some(o) && (y = Nr(y, a)), b = ki(b, y, !1, !0));
	}
	return n.dirs && (b = ki(b, null, !1, !0), b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs), n.transition && Kn(Hn(b.type) && Gn(b) || b, n.transition), v = b, Mn(_), v;
}
var Mr = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || a(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, Nr = (e, t) => {
	let n = {};
	for (let r in e) (!o(r) || !(r.slice(9) in t)) && (n[r] = e[r]);
	return n;
};
function Pr(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? Fr(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (Ir(o, r, n) && !Ar(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || Fr(r, o, l) : !!o;
	return !1;
}
function Fr(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (Ir(t, e, a) && !Ar(n, a)) return !0;
	}
	return !1;
}
function Ir(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && y(r) && y(i) ? !_e(r, i) : r !== i;
}
function Lr({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var Rr = {}, zr = () => Object.create(Rr), Br = (e) => Object.getPrototypeOf(e) === Rr;
function Vr(e, t, n, r = !1) {
	let i = {}, a = zr();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), Ur(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ It(i) : e.type.props ? i : a, e.attrs = a;
}
function Hr(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ Ut(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (Ar(e.emitsOptions, o)) continue;
				let d = t[o];
				if (c) {
					if (u(a, o)) d !== a[o] && (a[o] = d, l = !0);
					else {
						let t = k(o);
						i[t] = Wr(c, s, t, d, e, !1);
					}
				} else d !== a[o] && (a[o] = d, l = !0);
			}
		}
	} else {
		Ur(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) (!t || !u(t, a) && ((r = j(a)) === a || !u(t, r))) && (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = Wr(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) (!t || !u(t, e)) && (delete a[e], l = !0);
	}
	l && tt(e.attrs, "set", "");
}
function Ur(e, n, r, i) {
	let [a, o] = e.propsOptions, s = !1, c;
	if (n) for (let t in n) {
		if (E(t)) continue;
		let l = n[t], d;
		a && u(a, d = k(t)) ? !o || !o.includes(d) ? r[d] = l : (c ||= {})[d] = l : Ar(e.emitsOptions, t) || (!(t in i) || l !== i[t]) && (i[t] = l, s = !0);
	}
	if (o) {
		let n = /* @__PURE__ */ Ut(r), i = c || t;
		for (let t = 0; t < o.length; t++) {
			let s = o[t];
			r[s] = Wr(a, n, s, i[s], e, !u(i, s));
		}
	}
	return s;
}
function Wr(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = u(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && g(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = Ui(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === j(n)) && (r = !0));
	}
	return r;
}
function Gr(e, r, i = !1) {
	let a = r.propsCache, o = a.get(e);
	if (o) return o;
	let c = e.props, l = {}, f = [];
	if (!c) return y(e) && a.set(e, n), n;
	if (d(c)) for (let e = 0; e < c.length; e++) {
		let n = k(c[e]);
		Kr(n) && (l[n] = t);
	}
	else if (c) for (let e in c) {
		let t = k(e);
		if (Kr(t)) {
			let n = c[e], r = l[t] = d(n) || g(n) ? { type: n } : s({}, n), i = r.type, a = !1, o = !0;
			if (d(i)) for (let e = 0; e < i.length; ++e) {
				let t = i[e], n = g(t) && t.name;
				if (n === "Boolean") {
					a = !0;
					break;
				}
				n === "String" && (o = !1);
			}
			else a = g(i) && i.name === "Boolean";
			r[0] = a, r[1] = o, (a || u(r, "default")) && f.push(t);
		}
	}
	let p = [l, f];
	return y(e) && a.set(e, p), p;
}
function Kr(e) {
	return e[0] !== "$" && !E(e);
}
var qr = (e) => e === "_" || e === "_ctx" || e === "$stable", Jr = (e) => d(e) ? e.map(ji) : [ji(e)], Yr = (e, t, n) => {
	if (t._n) return t;
	let r = Nn((...e) => Jr(t(...e)), n);
	return r._c = !1, r;
}, Xr = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (qr(n)) continue;
		let i = e[n];
		if (g(i)) t[n] = Yr(n, i, r);
		else if (i != null) {
			let e = Jr(i);
			t[n] = () => e;
		}
	}
}, Zr = (e, t) => {
	let n = Jr(t);
	e.slots.default = () => n;
}, Qr = (e, t, n) => {
	for (let r in t) (n || !qr(r)) && (e[r] = t[r]);
}, $r = (e, t, n) => {
	let r = e.slots = zr();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (Qr(r, t, n), n && ne(r, "_", e, !0)) : Xr(t, r);
	} else t && Zr(e, t);
}, ei = (e, n, r) => {
	let { vnode: i, slots: a } = e, o = !0, s = t;
	if (i.shapeFlag & 32) {
		let e = n._;
		e ? r && e === 1 ? o = !1 : Qr(a, n, r) : (o = !n.$stable, Xr(n, a)), s = n;
	} else n && (Zr(e, n), s = { default: 1 });
	if (o) for (let e in a) !qr(e) && s[e] == null && delete a[e];
}, ti = pi;
function ni(e) {
	return ri(e);
}
function ri(e, i) {
	let a = ae();
	a.__VUE__ = !0;
	let { insert: o, remove: s, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = r, insertStaticContent: _ } = e, v = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !wi(e, t) && (r = me(e), le(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null);
		let { type: l, ref: u, shapeFlag: d } = t;
		switch (l) {
			case mi:
				y(e, t, n, r);
				break;
			case hi:
				b(e, t, n, r);
				break;
			case gi:
				e ?? x(t, n, r, o);
				break;
			case H:
				M(e, t, n, r, i, a, o, s, c);
				break;
			default: d & 1 ? w(e, t, n, r, i, a, o, s, c) : d & 6 ? N(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, _e);
		}
		u != null && i ? Qn(u, e && e.ref, a, t || e, !t) : u == null && e && e.ref != null && Qn(e.ref, null, a, e, !0);
	}, y = (e, t, n, r) => {
		if (e == null) o(t.el = u(t.children), n, r);
		else {
			let n = t.el = e.el;
			t.children !== e.children && f(n, t.children);
		}
	}, b = (e, t, n, r) => {
		e == null ? o(t.el = d(t.children || ""), n, r) : t.el = e.el;
	}, x = (e, t, n, r) => {
		[e.el, e.anchor] = _(e.children, t, n, r, e.el, e.anchor);
	}, S = ({ el: e, anchor: t }, n, r) => {
		let i;
		for (; e && e !== t;) i = h(e), o(e, n, r), e = i;
		o(t, n, r);
	}, C = ({ el: e, anchor: t }) => {
		let n;
		for (; e && e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, w = (e, t, n, r, i, a, o, s, c) => {
		if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) T(t, n, r, i, a, o, s, c);
		else {
			let n = e.el && e.el._isVueCE ? e.el : null;
			try {
				n && n._beginPatch(), k(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, T = (e, t, n, r, i, a, s, u) => {
		let d, f, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (d = e.el = l(e.type, a, m && m.is, m), h & 8 ? p(d, e.children) : h & 16 && O(e.children, d, null, r, i, ii(e, a), s, u), _ && Pn(e, null, r, "created"), D(d, e, e.scopeId, s, r), m) {
			for (let e in m) e !== "value" && !E(e) && c(d, e, null, m[e], a, r);
			"value" in m && c(d, "value", null, m.value, a), (f = m.onVnodeBeforeMount) && Fi(f, r, e);
		}
		_ && Pn(e, null, r, "beforeMount");
		let v = oi(i, g);
		v && g.beforeEnter(d), o(d, t, n), ((f = m && m.onVnodeMounted) || v || _) && ti(() => {
			try {
				f && Fi(f, r, e), v && g.enter(d), _ && Pn(e, null, r, "mounted");
			} finally {}
		}, i);
	}, D = (e, t, n, r, i) => {
		if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || fi(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				D(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, O = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? Mi(e[l]) : ji(e[l]);
			v(null, c, t, n, r, i, a, o, s);
		}
	}, k = (e, n, r, i, a, o, s) => {
		let l = n.el = e.el, { patchFlag: u, dynamicChildren: d, dirs: f } = n;
		u |= e.patchFlag & 16;
		let m = e.props || t, h = n.props || t, g;
		if (r && ai(r, !1), (g = h.onVnodeBeforeUpdate) && Fi(g, r, n, e), f && Pn(n, e, r, "beforeUpdate"), r && ai(r, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (u = 0, s = !1, d = null), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? A(e.dynamicChildren, d, l, r, i, ii(n, a), o) : s || ie(e, n, l, null, r, i, ii(n, a), o, !1), u > 0) {
			if (u & 16) j(l, m, h, r, a);
			else if (u & 2 && m.class !== h.class && c(l, "class", null, h.class, a), u & 4 && c(l, "style", m.style, h.style, a), u & 8) {
				let e = n.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let n = e[t], i = m[n], o = h[n];
					(o !== i || n === "value") && c(l, n, i, o, a, r);
				}
			}
			u & 1 && e.children !== n.children && p(l, n.children);
		} else !s && d == null && j(l, m, h, r, a);
		((g = h.onVnodeUpdated) || f) && ti(() => {
			g && Fi(g, r, n, e), f && Pn(n, e, r, "updated");
		}, i);
	}, A = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el && (c.type === H || !wi(c, l) || c.shapeFlag & 198) ? m(c.el) : n;
			v(c, l, u, null, r, i, a, o, !0);
		}
	}, j = (e, n, r, i, a) => {
		if (n !== r) {
			if (n !== t) for (let t in n) !E(t) && !(t in r) && c(e, t, n[t], null, a, i);
			for (let t in r) {
				if (E(t)) continue;
				let o = r[t], s = n[t];
				o !== s && t !== "value" && c(e, t, s, o, a, i);
			}
			"value" in r && c(e, "value", n.value, r.value, a);
		}
	}, M = (e, t, n, r, i, a, s, c, l) => {
		let d = t.el = e ? e.el : u(""), f = t.anchor = e ? e.anchor : u(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), O(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (A(e.dynamicChildren, m, n, i, a, s, c), (t.key != null || i && t === i.subTree) && si(e, t, !0)) : ie(e, t, n, f, i, a, s, c, l);
	}, N = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : ee(t, n, r, i, a, o, c) : ne(e, t, c);
	}, ee = (e, t, n, r, i, a, o) => {
		let s = e.component = Ri(e, r, i);
		if (tr(e) && (s.ctx.renderer = _e), qi(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, re, o), !e.el) {
				let r = s.subTree = q(hi);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else re(s, e, t, n, i, a, o);
	}, ne = (e, t, n) => {
		let r = t.component = e.component;
		if (Pr(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				P(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, r.vnode = t;
	}, re = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = li(e);
					if (n) {
						t && (t.el = c.el, P(e, t, o)), n.asyncDep.then(() => {
							ti(() => {
								e.isUnmounted || l();
							}, i);
						});
						return;
					}
				}
				let u = t, d;
				ai(e, !1), t ? (t.el = c.el, P(e, t, o)) : t = c, n && te(n), (d = t.props && t.props.onVnodeBeforeUpdate) && Fi(d, s, t, c), ai(e, !0);
				let f = jr(e), p = e.subTree;
				e.subTree = f, v(p, f, m(p.el), me(p), e, i, a), t.el = f.el, u === null && Lr(e, f.el), r && ti(r, i), (d = t.props && t.props.onVnodeUpdated) && ti(() => Fi(d, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = er(t);
				if (ai(e, !1), l && te(l), !m && (o = c && c.onVnodeBeforeMount) && Fi(o, d, t), ai(e, !0), s && ye) {
					let t = () => {
						e.subTree = jr(e), ye(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = jr(e);
					v(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && ti(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					ti(() => Fi(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && er(d.vnode) && d.vnode.shapeFlag & 256) && e.a && ti(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new Oe(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => Cn(u), ai(e, !0), l();
	}, P = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, Hr(e, t.props, r, n), ei(e, t.children, n), Ue(), En(e), We();
	}, ie = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, u = e ? e.shapeFlag : 0, d = t.children, { patchFlag: f, shapeFlag: m } = t;
		if (f > 0) {
			if (f & 128) {
				se(l, d, n, r, i, a, o, s, c);
				return;
			}
			if (f & 256) {
				oe(l, d, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (u & 16 && pe(l, i, a), d !== l && p(n, d)) : u & 16 ? m & 16 ? se(l, d, n, r, i, a, o, s, c) : pe(l, i, a, !0) : (u & 8 && p(n, ""), m & 16 && O(d, n, r, i, a, o, s, c));
	}, oe = (e, t, r, i, a, o, s, c, l) => {
		e ||= n, t ||= n;
		let u = e.length, d = t.length, f = Math.min(u, d), p = 0;
		for (; p < f; p++) {
			let n = t[p] = l ? Mi(t[p]) : ji(t[p]);
			v(e[p], n, r, null, a, o, s, c, l);
		}
		u > d ? pe(e, a, o, !0, !1, f) : O(t, r, i, a, o, s, c, l, f);
	}, se = (e, t, r, i, a, o, s, c, l) => {
		let u = 0, d = t.length, f = e.length - 1, p = d - 1;
		for (; u <= f && u <= p;) {
			let n = e[u], i = t[u] = l ? Mi(t[u]) : ji(t[u]);
			if (wi(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			u++;
		}
		for (; u <= f && u <= p;) {
			let n = e[f], i = t[p] = l ? Mi(t[p]) : ji(t[p]);
			if (wi(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			f--, p--;
		}
		if (u > f) {
			if (u <= p) {
				let e = p + 1, n = e < d ? t[e].el : i;
				for (; u <= p;) v(null, t[u] = l ? Mi(t[u]) : ji(t[u]), r, n, a, o, s, c, l), u++;
			}
		} else if (u > p) for (; u <= f;) le(e[u], a, o, !0), u++;
		else {
			let m = u, h = u, g = /* @__PURE__ */ new Map();
			for (u = h; u <= p; u++) {
				let e = t[u] = l ? Mi(t[u]) : ji(t[u]);
				e.key != null && g.set(e.key, u);
			}
			let _, y = 0, b = p - h + 1, x = !1, S = 0, C = Array(b);
			for (u = 0; u < b; u++) C[u] = 0;
			for (u = m; u <= f; u++) {
				let n = e[u];
				if (y >= b) {
					le(n, a, o, !0);
					continue;
				}
				let i;
				if (n.key != null) i = g.get(n.key);
				else for (_ = h; _ <= p; _++) if (C[_ - h] === 0 && wi(n, t[_])) {
					i = _;
					break;
				}
				i === void 0 ? le(n, a, o, !0) : (C[i - h] = u + 1, i >= S ? S = i : x = !0, v(n, t[i], r, null, a, o, s, c, l), y++);
			}
			let w = x ? ci(C) : n;
			for (_ = w.length - 1, u = b - 1; u >= 0; u--) {
				let e = h + u, n = t[e], f = t[e + 1], p = e + 1 < d ? f.el || di(f) : i;
				C[u] === 0 ? v(null, n, r, p, a, o, s, c, l) : x && (_ < 0 || u !== w[_] ? ce(n, r, p, 2) : _--);
			}
		}
	}, ce = (e, t, n, r, i = null) => {
		let { el: a, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) {
			ce(e.component.subTree, t, n, r);
			return;
		}
		if (d & 128) {
			e.suspense.move(t, n, r);
			return;
		}
		if (d & 64) {
			c.move(e, t, n, _e);
			return;
		}
		if (c === H) {
			o(a, t, n);
			for (let e = 0; e < u.length; e++) ce(u[e], t, n, r);
			o(e.anchor, t, n);
			return;
		}
		if (c === gi) {
			S(e, t, n);
			return;
		}
		if (r !== 2 && d & 1 && l) {
			if (r === 0) l.persisted && !a[Un] ? o(a, t, n) : (l.beforeEnter(a), o(a, t, n), ti(() => l.enter(a), i));
			else {
				let { leave: r, delayLeave: i, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? s(a) : o(a, t, n);
				}, d = () => {
					let e = a._isLeaving || !!a[Un];
					a._isLeaving && a[Un](!0), l.persisted && !e ? u() : r(a, () => {
						u(), c && c();
					});
				};
				i ? i(a, u, d) : d();
			}
		} else o(a, t, n);
	}, le = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if (d === -2 && (i = !1), s != null && (Ue(), Qn(s, null, n, e, !0), We()), p != null && (t.renderCache[p] = void 0), u & 256) {
			t.ctx.deactivate(e);
			return;
		}
		let h = u & 1 && f, g = !er(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && Fi(_, t, e), u & 6) fe(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && Pn(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, _e, r) : l && !l.hasOnce && (a !== H || d > 0 && d & 64) ? pe(l, t, n, !1, !0) : (a === H && d & 384 || !i && u & 16) && pe(c, t, n), r && ue(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && ti(() => {
			_ && Fi(_, t, e), h && Pn(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, ue = (e) => {
		let { type: t, el: n, anchor: r, transition: i } = e;
		if (t === H) {
			de(n, r);
			return;
		}
		if (t === gi) {
			C(e);
			return;
		}
		let a = () => {
			s(n), i && !i.persisted && i.afterLeave && i.afterLeave();
		};
		if (e.shapeFlag & 1 && i && !i.persisted) {
			let { leave: t, delayLeave: r } = i, o = () => t(n, a);
			r ? r(e.el, a, o) : o();
		} else a();
	}, de = (e, t) => {
		let n;
		for (; e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, fe = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		ui(c), ui(l), r && te(r), i.stop(), a && (a.flags |= 8, le(o, e, t, n)), s && ti(s, t), ti(() => {
			e.isUnmounted = !0;
		}, t);
	}, pe = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) le(e[o], t, n, r, i);
	}, me = (e) => {
		if (e.shapeFlag & 6) return me(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[Vn];
		return n ? h(n) : t;
	}, he = !1, ge = (e, t, n) => {
		let r;
		e == null ? t._vnode && (le(t._vnode, null, null, !0), r = t._vnode.component) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e, he ||= (he = !0, En(r), Dn(), !1);
	}, _e = {
		p: v,
		um: le,
		m: ce,
		r: ue,
		mt: ee,
		mc: O,
		pc: ie,
		pbc: A,
		n: me,
		o: e
	}, ve, ye;
	return i && ([ve, ye] = i(_e)), {
		render: ge,
		hydrate: ve,
		createApp: wr(ge, ve)
	};
}
function ii({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function ai({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function oi(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function si(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (d(r) && d(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = Mi(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && si(t, a)), a.type === mi && (a.patchFlag === -1 && (a = i[e] = Mi(a)), a.el = t.el), a.type === hi && !a.el && (a.el = t.el);
	}
}
function ci(e) {
	let t = e.slice(), n = [0], r, i, a, o, s, c = e.length;
	for (r = 0; r < c; r++) {
		let c = e[r];
		if (c !== 0) {
			if (i = n[n.length - 1], e[i] < c) {
				t[r] = i, n.push(r);
				continue;
			}
			for (a = 0, o = n.length - 1; a < o;) s = a + o >> 1, e[n[s]] < c ? a = s + 1 : o = s;
			c < e[n[a]] && (a > 0 && (t[r] = n[a - 1]), n[a] = r);
		}
	}
	for (a = n.length, o = n[a - 1]; a-- > 0;) n[a] = o, o = t[o];
	return n;
}
function li(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : li(t);
}
function ui(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function di(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	return t ? di(t.subTree) : null;
}
var fi = (e) => e.__isSuspense;
function pi(e, t) {
	t && t.pendingBranch ? d(e) ? t.effects.push(...e) : t.effects.push(e) : Tn(e);
}
var H = /* @__PURE__ */ Symbol.for("v-fgt"), mi = /* @__PURE__ */ Symbol.for("v-txt"), hi = /* @__PURE__ */ Symbol.for("v-cmt"), gi = /* @__PURE__ */ Symbol.for("v-stc"), _i = [], vi = null;
function U(e = !1) {
	_i.push(vi = e ? null : []);
}
function yi() {
	_i.pop(), vi = _i[_i.length - 1] || null;
}
var bi = 1;
function xi(e, t = !1) {
	bi += e, e < 0 && vi && t && (vi.hasOnce = !0);
}
function Si(e) {
	return e.dynamicChildren = bi > 0 ? vi || n : null, yi(), bi > 0 && vi && vi.push(e), e;
}
function W(e, t, n, r, i, a) {
	return Si(K(e, t, n, r, i, a, !0));
}
function G(e, t, n, r, i) {
	return Si(q(e, t, n, r, i, !0));
}
function Ci(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function wi(e, t) {
	return e.type === t.type && e.key === t.key;
}
var Ti = ({ key: e }) => e ?? null, Ei = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : _(e) || /* @__PURE__ */ qt(e) || g(e) ? {
	i: An,
	r: e,
	k: t,
	f: !!n
} : e);
function K(e, t = null, n = null, r = 0, i = null, a = e === H ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && Ti(t),
		ref: t && Ei(t),
		scopeId: jn,
		slotScopeIds: null,
		children: n,
		component: null,
		suspense: null,
		ssContent: null,
		ssFallback: null,
		dirs: null,
		transition: null,
		el: null,
		anchor: null,
		target: null,
		targetStart: null,
		targetAnchor: null,
		staticCount: 0,
		shapeFlag: a,
		patchFlag: r,
		dynamicProps: i,
		dynamicChildren: null,
		appContext: null,
		ctx: An
	};
	return s ? (Ni(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= _(n) ? 8 : 16), bi > 0 && !o && vi && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && vi.push(c), c;
}
var q = Di;
function Di(e, t = null, n = null, r = 0, i = null, a = !1) {
	if ((!e || e === fr) && (e = hi), Ci(e)) {
		let r = ki(e, t, !0);
		return n && Ni(r, n), bi > 0 && !a && vi && (r.shapeFlag & 6 ? vi[vi.indexOf(e)] = r : vi.push(r)), r.patchFlag = -2, r;
	}
	if (ta(e) && (e = e.__vccOpts), t) {
		t = Oi(t);
		let { class: e, style: n } = t;
		e && !_(e) && (t.class = de(e)), y(n) && (/* @__PURE__ */ Ht(n) && !d(n) && (n = s({}, n)), t.style = oe(n));
	}
	let o = _(e) ? 1 : fi(e) ? 128 : Hn(e) ? 64 : y(e) ? 4 : g(e) ? 2 : 0;
	return K(e, t, n, r, i, o, a, !0);
}
function Oi(e) {
	return e ? /* @__PURE__ */ Ht(e) || Br(e) ? s({}, e) : e : null;
}
function ki(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? Pi(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && Ti(l),
		ref: t && t.ref ? n && a ? d(a) ? a.concat(Ei(t)) : [a, Ei(t)] : Ei(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== H ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && ki(e.ssContent),
		ssFallback: e.ssFallback && ki(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce
	};
	return c && r && Kn(u, c.clone(u)), u;
}
function J(e = " ", t = 0) {
	return q(mi, null, e, t);
}
function Ai(e, t) {
	let n = q(gi, null, e);
	return n.staticCount = t, n;
}
function Y(e = "", t = !1) {
	return t ? (U(), G(hi, null, e)) : q(hi, null, e);
}
function ji(e) {
	return e == null || typeof e == "boolean" ? q(hi) : d(e) ? q(H, null, e.slice()) : Ci(e) ? Mi(e) : q(mi, null, String(e));
}
function Mi(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : ki(e);
}
function Ni(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (d(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), Ni(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !Br(t) ? t._ctx = An : r === 3 && An && (An.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (g(t)) {
		if (r & 65) {
			Ni(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: An
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [J(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function Pi(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = de([t.class, r.class]));
		else if (e === "style") t.style = oe([t.style, r.style]);
		else if (a(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(d(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !o(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function Fi(e, t, n, r = null) {
	dn(e, t, 7, [n, r]);
}
var Ii = Sr(), Li = 0;
function Ri(e, n, r) {
	let i = e.type, a = (n ? n.appContext : e.appContext) || Ii, o = {
		uid: Li++,
		vnode: e,
		type: i,
		parent: n,
		appContext: a,
		root: null,
		next: null,
		subTree: null,
		effect: null,
		update: null,
		job: null,
		scope: new Ce(!0),
		render: null,
		proxy: null,
		exposed: null,
		exposeProxy: null,
		withProxy: null,
		provides: n ? n.provides : Object.create(a.provides),
		ids: n ? n.ids : [
			"",
			0,
			0
		],
		accessCache: null,
		renderCache: [],
		components: null,
		directives: null,
		propsOptions: Gr(i, a),
		emitsOptions: kr(i, a),
		emit: null,
		emitted: null,
		propsDefaults: t,
		inheritAttrs: i.inheritAttrs,
		ctx: t,
		data: t,
		props: t,
		attrs: t,
		slots: t,
		refs: t,
		setupState: t,
		setupContext: null,
		suspense: r,
		suspenseId: r ? r.pendingId : 0,
		asyncDep: null,
		asyncResolved: !1,
		isMounted: !1,
		isUnmounted: !1,
		isDeactivated: !1,
		bc: null,
		c: null,
		bm: null,
		m: null,
		bu: null,
		u: null,
		um: null,
		bum: null,
		da: null,
		a: null,
		rtg: null,
		rtc: null,
		ec: null,
		sp: null
	};
	return o.ctx = { _: o }, o.root = n ? n.root : o, o.emit = Or.bind(null, o), e.ce && e.ce(o), o;
}
var zi = null, Bi = () => zi || An, Vi, Hi;
{
	let e = ae(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	Vi = t("__VUE_INSTANCE_SETTERS__", (e) => zi = e), Hi = t("__VUE_SSR_SETTERS__", (e) => Ki = e);
}
var Ui = (e) => {
	let t = zi;
	return Vi(e), e.scope.on(), () => {
		e.scope.off(), Vi(t);
	};
}, Wi = () => {
	zi && zi.scope.off(), Vi(null);
};
function Gi(e) {
	return e.vnode.shapeFlag & 4;
}
var Ki = !1;
function qi(e, t = !1, n = !1) {
	t && Hi(t);
	let { props: r, children: i } = e.vnode, a = Gi(e);
	Vr(e, r, a, t), $r(e, i, n || t);
	let o = a ? Ji(e, t) : void 0;
	return t && Hi(!1), o;
}
function Ji(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, yr);
	let { setup: r } = n;
	if (r) {
		Ue();
		let n = e.setupContext = r.length > 1 ? Qi(e) : null, i = Ui(e), a = un(r, e, 0, [e.props, n]), o = b(a);
		if (We(), i(), (o || e.sp) && !er(e) && Jn(e), o) {
			if (a.then(Wi, Wi), t) return a.then((n) => {
				Hi(!0);
				try {
					Yi(e, n, t);
				} finally {
					Hi(!1);
				}
			}).catch((t) => {
				fn(t, e, 0);
			});
			e.asyncDep = a;
		} else Yi(e, a, t);
	} else Xi(e, t);
}
function Yi(e, t, n) {
	g(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : y(t) && (e.setupState = Qt(t)), Xi(e, n);
}
function Xi(e, t, n) {
	let i = e.type;
	e.render ||= i.render || r;
}
var Zi = { get(e, t) {
	return et(e, "get", ""), e[t];
} };
function Qi(e) {
	return {
		attrs: new Proxy(e.attrs, Zi),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function $i(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(Qt(Wt(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in _r) return _r[n](e);
		},
		has(e, t) {
			return t in e || t in _r;
		}
	}) : e.proxy;
}
function ea(e, t = !0) {
	return g(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function ta(e) {
	return g(e) && "__vccOpts" in e;
}
var X = (e, t) => /* @__PURE__ */ nn(e, t, Ki), na = "3.5.42", ra = void 0, ia = typeof window < "u" && window.trustedTypes;
if (ia) try {
	ra = /* @__PURE__ */ ia.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var aa = ra ? (e) => ra.createHTML(e) : (e) => e, oa = "http://www.w3.org/2000/svg", sa = "http://www.w3.org/1998/Math/MathML", ca = typeof document < "u" ? document : null, la = ca && /* @__PURE__ */ ca.createElement("template"), ua = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? ca.createElementNS(oa, e) : t === "mathml" ? ca.createElementNS(sa, e) : n ? ca.createElement(e, { is: n }) : ca.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => ca.createTextNode(e),
	createComment: (e) => ca.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => ca.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			la.innerHTML = aa(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = la.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, da = /* @__PURE__ */ Symbol("_vtc");
function fa(e, t, n) {
	let r = e[da];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var pa = /* @__PURE__ */ Symbol("_vod"), ma = /* @__PURE__ */ Symbol("_vsh"), ha = {
	name: "show",
	beforeMount(e, { value: t }, { transition: n }) {
		e[pa] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : ga(e, t);
	},
	mounted(e, { value: t }, { transition: n }) {
		n && t && n.enter(e);
	},
	updated(e, { value: t, oldValue: n }, { transition: r }) {
		!t != !n && (r ? t ? (r.beforeEnter(e), ga(e, !0), r.enter(e)) : r.leave(e, () => {
			ga(e, !1);
		}) : ga(e, t));
	},
	beforeUnmount(e, { value: t }) {
		ga(e, t);
	}
};
function ga(e, t) {
	e.style.display = t ? e[pa] : "none", e[ma] = !t;
}
var _a = /* @__PURE__ */ Symbol(""), va = /(?:^|;)\s*display\s*:/;
function ya(e, t, n) {
	let r = e.style, i = _(n), a = !1;
	if (n && !i) {
		if (t) {
			if (_(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? xa(r, t, "");
			}
			else for (let e in t) n[e] ?? xa(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? xa(r, i, "") : Ta(e, i, !_(t) && t ? t[i] : void 0, o) || xa(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[_a];
			e && (n += ";" + e), r.cssText = n, a = va.test(n);
		}
	} else t && e.removeAttribute("style");
	pa in e && (e[pa] = a ? r.display : "", e[ma] && (r.display = "none"));
}
var ba = /\s*!important$/;
function xa(e, t, n) {
	if (d(n)) n.forEach((n) => xa(e, t, n));
	else if (n ??= "", t.startsWith("--")) ba.test(n) ? e.setProperty(t, n.replace(ba, ""), "important") : e.setProperty(t, n);
	else {
		let r = wa(e, t);
		ba.test(n) ? e.setProperty(j(r), n.replace(ba, ""), "important") : e[r] = n;
	}
}
var Sa = [
	"Webkit",
	"Moz",
	"ms"
], Ca = {};
function wa(e, t) {
	let n = Ca[t];
	if (n) return n;
	let r = k(t);
	if (r !== "filter" && r in e) return Ca[t] = r;
	r = M(r);
	for (let n = 0; n < Sa.length; n++) {
		let i = Sa[n] + r;
		if (i in e) return Ca[t] = i;
	}
	return t;
}
function Ta(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && _(r) && n === r;
}
var Ea = "http://www.w3.org/1999/xlink";
function Da(e, t, n, r, i, a = pe(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Ea, t.slice(6, t.length)) : e.setAttributeNS(Ea, t, n) : n == null || a && !me(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : v(n) ? String(n) : n);
}
function Oa(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? aa(n) : n);
		return;
	}
	let a = e.tagName;
	if (t === "value" && a !== "PROGRESS" && !a.includes("-")) {
		let r = a === "OPTION" ? e.getAttribute("value") || "" : e.value, i = n == null ? e.type === "checkbox" ? "on" : "" : String(n);
		(r !== i || !("_value" in e)) && (e.value = i), n ?? e.removeAttribute(t), e._value = n;
		return;
	}
	let o = !1;
	if (n === "" || n == null) {
		let r = typeof e[t];
		r === "boolean" ? n = me(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function ka(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function Aa(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var ja = /* @__PURE__ */ Symbol("_vei");
function Ma(e, t, n, r, i = null) {
	let a = e[ja] || (e[ja] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = Fa(t);
		r ? ka(e, n, a[t] = za(r, i), s) : o && (Aa(e, n, o, s), a[t] = void 0);
	}
}
var Na = /(Once|Passive|Capture)$/, Pa = /^on:?(?:Once|Passive|Capture)$/;
function Fa(e) {
	let t, n;
	for (; (n = e.match(Na)) && !Pa.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : j(e.slice(2)), t];
}
var Ia = 0, La = /* @__PURE__ */ Promise.resolve(), Ra = () => Ia ||= (La.then(() => Ia = 0), Date.now());
function za(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		let r = n.value;
		if (d(r)) {
			let n = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				n.call(e), e._stopped = !0;
			};
			let i = r.slice(), a = [e];
			for (let n = 0; n < i.length && !e._stopped; n++) {
				let e = i[n];
				e && dn(e, t, 5, a);
			}
		} else dn(r, t, 5, [e]);
	};
	return n.value = e, n.attached = Ra(), n;
}
var Ba = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Va = (e, t, n, r, i, s) => {
	let c = i === "svg";
	t === "class" ? fa(e, r, c) : t === "style" ? ya(e, n, r) : a(t) ? o(t) || Ma(e, t, n, r, s) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : Ha(e, t, r, c)) ? (Oa(e, t, r), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Da(e, t, r, c, s, t !== "value")) : e._isVueCE && (Ua(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !_(r))) ? Oa(e, k(t), r, s, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), Da(e, t, r, c));
};
function Ha(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && Ba(t) && g(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return Ba(t) && _(n) ? !1 : t in e;
}
function Ua(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = k(t);
	return Array.isArray(n) ? n.some((e) => k(e) === r) : Object.keys(n).some((e) => k(e) === r);
}
var Wa = {};
// @__NO_SIDE_EFFECTS__
function Ga(e, t, n) {
	let r = /* @__PURE__ */ B(e, t);
	w(r) && (r = s({}, r, t));
	class i extends qa {
		constructor(e) {
			super(r, e, n);
		}
	}
	return i.def = r, i;
}
var Ka = typeof HTMLElement < "u" ? HTMLElement : class {}, qa = class e extends Ka {
	constructor(e, t = {}, n = bo) {
		super(), this._def = e, this._props = t, this._createApp = n, this._isVueCE = !0, this._instance = null, this._app = null, this._nonce = this._def.nonce, this._connected = !1, this._resolved = !1, this._patching = !1, this._dirty = !1, this._numberProps = null, this._styleChildren = /* @__PURE__ */ new WeakSet(), this._styleAnchors = /* @__PURE__ */ new WeakMap(), this._ob = null, this.shadowRoot && n !== bo ? this._root = this.shadowRoot : e.shadowRoot === !1 ? this._root = this : (this.attachShadow(s({}, e.shadowRootOptions, { mode: "open" })), this._root = this.shadowRoot);
	}
	connectedCallback() {
		if (!this.isConnected) return;
		!this.shadowRoot && !this._resolved && this._parseSlots(), this._connected = !0;
		let t = this;
		for (; t &&= t.assignedSlot || t.parentNode || t.host;) if (t instanceof e) {
			this._parent = t;
			break;
		}
		this._instance || (this._resolved ? this._mount(this._def) : t && t._pendingResolve ? this._pendingResolve = t._pendingResolve.then(() => {
			if (this._pendingResolve = void 0, this.isConnected) return this._resolveDef();
		}) : this._resolveDef());
	}
	_setParent(e = this._parent) {
		e && (this._instance.parent = e._instance, this._inheritParentContext(e));
	}
	_inheritParentContext(e = this._parent) {
		e && this._app && Object.setPrototypeOf(this._app._context.provides, e._instance.provides);
	}
	disconnectedCallback() {
		this._connected = !1, xn(() => {
			this._connected || (this._ob &&= (this._ob.disconnect(), null), this._app && this._app.unmount(), this._instance && (this._instance.ce = void 0), this._app = this._instance = null, this._teleportTargets &&= (this._teleportTargets.clear(), void 0));
		});
	}
	_processMutations(e) {
		for (let t of e) this._setAttr(t.attributeName);
	}
	_resolveDef() {
		if (this._pendingResolve) return this._pendingResolve;
		for (let e = 0; e < this.attributes.length; e++) this._setAttr(this.attributes[e].name);
		this._ob = new MutationObserver(this._processMutations.bind(this)), this._ob.observe(this, { attributes: !0 });
		let e = (e, t = !1) => {
			this._resolved = !0, this._pendingResolve = void 0;
			let { props: n, styles: r } = e, i;
			if (n && !d(n)) for (let e in n) {
				let t = n[e];
				(t === Number || t && t.type === Number) && (e in this._props && (this._props[e] = P(this._props[e])), (i ||= /* @__PURE__ */ Object.create(null))[k(e)] = !0);
			}
			this._numberProps = i, this._resolveProps(e), this.shadowRoot && this._applyStyles(r), this._mount(e);
		}, t = this._def.__asyncLoader;
		if (t) return this._pendingResolve = t().then((t) => {
			t.configureApp = this._def.configureApp, e(this._def = t, !0);
		}), this._pendingResolve;
		e(this._def);
	}
	_mount(e) {
		this._app = this._createApp(e), this._inheritParentContext(), e.configureApp && e.configureApp(this._app), this._app._ceVNode = this._createVNode(), this._app.mount(this._root);
		let t = this._instance && this._instance.exposed;
		if (t) for (let e in t) u(this, e) || Object.defineProperty(this, e, { get: () => L(t[e]) });
	}
	_resolveProps(e) {
		let { props: t } = e, n = d(t) ? t : Object.keys(t || {});
		for (let e of Object.keys(this)) e[0] !== "_" && n.includes(e) && this._setProp(e, this[e]);
		for (let e of n.map(k)) Object.defineProperty(this, e, {
			get() {
				return this._getProp(e);
			},
			set(t) {
				this._setProp(e, t, !0, !this._patching);
			}
		});
	}
	_setAttr(e) {
		if (e.startsWith("data-v-")) return;
		let t = this.hasAttribute(e), n = t ? this.getAttribute(e) : Wa, r = k(e);
		t && this._numberProps && this._numberProps[r] && (n = P(n)), this._setProp(r, n, !1, !0);
	}
	_getProp(e) {
		return this._props[e];
	}
	_setProp(e, t, n = !0, r = !1) {
		if (t !== this._props[e] && (this._dirty = !0, t === Wa ? delete this._props[e] : (this._props[e] = t, e === "key" && this._app && (this._app._ceVNode.key = t)), r && this._instance && this._update(), n)) {
			let n = this._ob;
			n && (this._processMutations(n.takeRecords()), n.disconnect()), t === !0 ? this.setAttribute(j(e), "") : typeof t == "string" || typeof t == "number" ? this.setAttribute(j(e), t + "") : t || this.removeAttribute(j(e)), n && n.observe(this, { attributes: !0 });
		}
	}
	_update() {
		let e = this._createVNode();
		this._app && (e.appContext = this._app._context), yo(e, this._root);
	}
	_createVNode() {
		let e = {};
		this.shadowRoot || (e.onVnodeMounted = e.onVnodeUpdated = this._renderSlots.bind(this));
		let t = q(this._def, s(e, this._props));
		return this._instance || (t.ce = (e) => {
			this._instance = e, e.ce = this, e.isCE = !0;
			let t = (e, t) => {
				this.dispatchEvent(new CustomEvent(e, w(t[0]) ? s({ detail: t }, t[0]) : { detail: t }));
			};
			e.emit = (e, ...n) => {
				t(e, n), j(e) !== e && t(j(e), n);
			}, this._setParent();
		}), t;
	}
	_applyStyles(e, t, n) {
		if (!e) return;
		if (t) {
			if (t === this._def || this._styleChildren.has(t)) return;
			this._styleChildren.add(t);
		}
		let r = this._nonce, i = this.shadowRoot, a = n ? this._getStyleAnchor(n) || this._getStyleAnchor(this._def) : this._getRootStyleInsertionAnchor(i), o = null;
		for (let s = e.length - 1; s >= 0; s--) {
			let c = document.createElement("style");
			r && c.setAttribute("nonce", r), c.textContent = e[s], i.insertBefore(c, o || a), o = c, s === 0 && (n || this._styleAnchors.set(this._def, c), t && this._styleAnchors.set(t, c));
		}
	}
	_getStyleAnchor(e) {
		if (!e) return null;
		let t = this._styleAnchors.get(e);
		return t && t.parentNode === this.shadowRoot ? t : (t && this._styleAnchors.delete(e), null);
	}
	_getRootStyleInsertionAnchor(e) {
		for (let t = 0; t < e.childNodes.length; t++) {
			let n = e.childNodes[t];
			if (!(n instanceof HTMLStyleElement)) return n;
		}
		return null;
	}
	_parseSlots() {
		let e = this._slots = {}, t;
		for (; t = this.firstChild;) {
			let n = t.nodeType === 1 && t.getAttribute("slot") || "default";
			(e[n] || (e[n] = [])).push(t), this.removeChild(t);
		}
	}
	_renderSlots() {
		let e = this._getSlots(), t = this._instance.type.__scopeId;
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = r.getAttribute("name") || "default", a = this._slots[i], o = r.parentNode;
			if (a) for (let e of a) {
				if (t && e.nodeType === 1) {
					let n = t + "-s", r = document.createTreeWalker(e, 1);
					e.setAttribute(n, "");
					let i;
					for (; i = r.nextNode();) i.setAttribute(n, "");
				}
				o.insertBefore(e, r);
			}
			else for (; r.firstChild;) o.insertBefore(r.firstChild, r);
			o.removeChild(r);
		}
	}
	_getSlots() {
		let e = [this];
		this._teleportTargets && e.push(...this._teleportTargets);
		let t = /* @__PURE__ */ new Set();
		for (let n of e) {
			let e = n.querySelectorAll("slot");
			for (let n = 0; n < e.length; n++) t.add(e[n]);
		}
		return Array.from(t);
	}
	_injectChildStyle(e, t) {
		this._applyStyles(e.styles, e, t);
	}
	_beginPatch() {
		this._patching = !0, this._dirty = !1;
	}
	_endPatch() {
		this._patching = !1, this._dirty && this._instance && this._update();
	}
	_hasShadowRoot() {
		return this._def.shadowRoot !== !1;
	}
	_removeChildStyle(e) {}
};
function Ja(e) {
	let t = Bi();
	return t && t.ce || null;
}
var Ya = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return d(t) ? (e) => te(t, e) : t;
};
function Xa(e) {
	e.target.composing = !0;
}
function Za(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var Qa = /* @__PURE__ */ Symbol("_assign"), $a = /* @__PURE__ */ Symbol("_initialValue");
function eo(e, t, n) {
	return t && (e = e.trim()), n && (e = re(e)), e;
}
var to = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e.parentNode && (e.type === "text" ? e[$a] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[$a] = e.defaultValue.replace(/\r\n?/g, "\n"))), e[Qa] = Ya(i);
		let a = r || i.props && i.props.type === "number";
		ka(e, t ? "change" : "input", (t) => {
			t.target.composing || e[Qa](eo(e.value, n, a));
		}), (n || a) && ka(e, "change", () => {
			e.value = eo(e.value, n, a);
		}), t || (ka(e, "compositionstart", Xa), ka(e, "compositionend", Za), ka(e, "change", Za));
	},
	mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
		let i = t ?? "", a = e[$a];
		delete e[$a], a !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== a ? e[Qa](eo(e.value, n, r)) : e.value = i;
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[Qa] = Ya(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? re(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, no = {
	deep: !0,
	created(e, t, n) {
		e[Qa] = Ya(n), ka(e, "change", () => {
			let t = e._modelValue, n = co(e), r = e.checked, i = e[Qa];
			if (d(t)) {
				let e = ve(t, n), a = e !== -1;
				if (r && !a) i(t.concat(n));
				else if (!r && a) {
					let n = [...t];
					n.splice(e, 1), i(n);
				}
			} else if (p(t)) {
				let e = new Set(t);
				r ? e.add(n) : e.delete(n), i(e);
			} else i(lo(e, r));
		});
	},
	mounted: ro,
	beforeUpdate(e, t, n) {
		e[Qa] = Ya(n), ro(e, t, n);
	}
};
function ro(e, { value: t, oldValue: n }, r) {
	e._modelValue = t;
	let i;
	if (d(t)) i = ve(t, r.props.value) > -1;
	else if (p(t)) i = t.has(r.props.value);
	else {
		if (t === n) return;
		i = _e(t, lo(e, !0));
	}
	e.checked !== i && (e.checked = i);
}
var io = {
	created(e, { value: t }, n) {
		e.checked = _e(t, n.props.value), e[Qa] = Ya(n), ka(e, "change", () => {
			e[Qa](co(e));
		});
	},
	beforeUpdate(e, { value: t, oldValue: n }, r) {
		e[Qa] = Ya(r), t !== n && (e.checked = _e(t, r.props.value));
	}
}, ao = {
	deep: !0,
	created(e, { value: t, modifiers: { number: n } }, r) {
		e._modelValue = t, ka(e, "change", () => {
			let t = Array.prototype.filter.call(e.options, (e) => e.selected).map((e) => n ? re(co(e)) : co(e)), r = e.multiple, i = r ? p(e._modelValue) ? new Set(t) : t : t[0], a = e._pendingValue = [r, r ? d(i) ? t.slice() : t : i];
			try {
				e[Qa](i);
			} finally {
				xn(() => {
					e._pendingValue === a && (e._pendingValue = void 0);
				});
			}
		}), e[Qa] = Ya(r);
	},
	mounted(e, { value: t }) {
		so(e, t);
	},
	beforeUpdate(e, { value: t }, n) {
		e._modelValue = t, e[Qa] = Ya(n);
	},
	updated(e, { value: t }) {
		let n = e._pendingValue;
		e._pendingValue = void 0, (!n || n[0] !== e.multiple || !oo(t, n[1], n[0])) && so(e, t);
	}
};
function oo(e, t, n) {
	if (!n || d(e)) return _e(e, t);
	if (p(e)) {
		if (e.size !== t.length) return !1;
		for (let n of t) if (!e.has(n)) return !1;
		return !0;
	}
	return !1;
}
function so(e, t) {
	let n = e.multiple, r = d(t);
	if (!n || r || p(t)) {
		for (let i = 0, a = e.options.length; i < a; i++) {
			let a = e.options[i], o = co(a);
			if (n) {
				if (r) {
					let e = typeof o;
					a.selected = e === "string" || e === "number" ? t.some((e) => String(e) === String(o)) : ve(t, o) > -1;
				} else a.selected = t.has(o);
			} else if (_e(co(a), t)) {
				e.selectedIndex !== i && (e.selectedIndex = i);
				return;
			}
		}
		!n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
	}
}
function co(e) {
	return "_value" in e ? e._value : e.value;
}
function lo(e, t) {
	let n = t ? "_trueValue" : "_falseValue";
	return n in e ? e[n] : t;
}
var uo = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], fo = {
	stop: (e) => e.stopPropagation(),
	prevent: (e) => e.preventDefault(),
	self: (e) => e.target !== e.currentTarget,
	ctrl: (e) => !e.ctrlKey,
	shift: (e) => !e.shiftKey,
	alt: (e) => !e.altKey,
	meta: (e) => !e.metaKey,
	left: (e) => "button" in e && e.button !== 0,
	middle: (e) => "button" in e && e.button !== 1,
	right: (e) => "button" in e && e.button !== 2,
	exact: (e, t) => uo.some((n) => e[`${n}Key`] && !t.includes(n))
}, po = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = fo[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, mo = {
	esc: "escape",
	space: " ",
	up: "arrow-up",
	left: "arrow-left",
	right: "arrow-right",
	down: "arrow-down",
	delete: "backspace"
}, ho = (e, t) => {
	let n = e._withKeys ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n) => {
		if (!("key" in n)) return;
		let r = j(n.key);
		if (t.some((e) => e === r || mo[e] === r)) return e(n);
	}));
}, go = /* @__PURE__ */ s({ patchProp: Va }, ua), _o;
function vo() {
	return _o ||= ni(go);
}
var yo = ((...e) => {
	vo().render(...e);
}), bo = ((...e) => {
	let t = vo().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = So(e);
		if (!r) return;
		let i = t._component;
		!g(i) && !i.render && !i.template && (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, xo(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function xo(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function So(e) {
	return _(e) ? document.querySelector(e) : e;
}
//#endregion
//#region src/components/DashboardIcon.vue?vue&type=script&setup=true&lang.ts
var Co = ["d"], wo = /*@__PURE__*/ B({
	__name: "DashboardIcon",
	props: {
		name: { type: null },
		badge: { type: Boolean }
	},
	setup(e) {
		let t = {
			overview: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
			battery: "M7 6H4a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3m8-12h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2m7-8v4M12 6l-4 7h5l-3 5",
			tariff: "M5 21V3l3 2 4-2 4 2 3-2v18l-3-2-4 2-4-2zM9 10h6m-6 4h4",
			balance: "M5 20v-6m7 6V4m7 16V9",
			sun: "M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1M16.5 12a4.5 4.5 0 1 0-9 0 4.5 4.5 0 1 0 9 0",
			savings: "M6 17c-2-1-3-3-3-5 0-4 3-7 8-7h2l5-2-1 5 2 2h2v5h-2l-2 2v3h-3v-2H9v2H6zM9 8h3m3 3h.1M3 12l-2-2",
			calendar: "M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM7 3v4m10-4v4M3 10h18m-13 5 2.5 2.5L16 13",
			chart: "M3 3v17a1 1 0 0 0 1 1h17M6 15l5-5 4 3 6-7m-5 0h5v5",
			clock: "M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0M12 6.5V12l3.5 2",
			idle: "M4 6h13a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2m18 4v4M6 12h9",
			house: "M3 11 12 3l9 8M5 10v10h5v-6h4v6h5V10",
			car: "M3 16v-5l2-1 2-5h10l2 5 2 1v5H3Zm2 0v3m14-3v3M5 10h14m-12 3h1m8 0h1",
			full: "M4 6h13a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2m18 4v4M7 12l2 2 5-5",
			unknown: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M9 9a3 3 0 1 1 4.5 2.6C12 12.5 12 13 12 14m0 3v.1",
			plug: "M8 3v5m8-5v5M5 8h14M6 8v3a6 6 0 0 0 12 0V8m-6 9v4",
			plus: "M12 5v14M5 12h14",
			download: "M12 3v12m-5-5 5 5 5-5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3",
			cycle: "M20 11a8 8 0 1 0-2 6.3M20 5v6h-6",
			next: "m9 6 6 6-6 6",
			device: "M5 5h14v14H5z M9 9h6v6H9z M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3",
			power: "m14 2-11 12h8l-1 8 11-13h-8z",
			grid: "M4 20 20 4M8 4h12v12",
			temperature: "M9 13V5a3 3 0 0 1 6 0v8a5 5 0 1 1-6 0M12 17v-6"
		};
		return (n, r) => (U(), W("svg", {
			class: de(["dashboard-icon", e.badge && ["card-icon", "card-icon--" + e.name]]),
			width: "20",
			height: "20",
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			"stroke-width": "1.8",
			"stroke-linecap": "round",
			"stroke-linejoin": "round",
			"aria-hidden": "true"
		}, [K("path", { d: t[e.name] }, null, 8, Co)], 2));
	}
}), To = ".dashboard-icon{flex:none}.heading-icon{vertical-align:-.24em;color:var(--sax-green,var(--primary-color,#006e5c));margin-inline-end:7px}.card-icon{box-sizing:border-box;width:44px;height:44px;color:var(--sax-green,var(--primary-color,#006e5c));background:color-mix(in srgb, currentColor 11%, var(--sax-surface,var(--card-background-color,#fff)));border-radius:14px;padding:11px}.card-icon--idle{color:var(--sax-muted)}.card-icon--car,.card-icon--tariff{color:color-mix(in srgb, #9167fe 65%, var(--primary-text-color,#152e32))}.card-icon--unknown,.card-icon--sun{color:color-mix(in srgb, #ef8800 65%, var(--primary-text-color,#152e32))}.card-icon--plug,.card-icon--calendar,.card-icon--chart{color:color-mix(in srgb, #398bff 65%, var(--primary-text-color,#152e32))}@container sax-content (width<=679px){.card-icon{width:39px;height:39px;padding:8.5px}}", Eo = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, Z = /*#__PURE__*/ Eo(wo, [["styles", [To]]]), Do = {
	class: "section-art",
	viewBox: "0 0 106 86",
	fill: "none",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"aria-hidden": "true",
	focusable: "false"
}, Oo = ["id"], ko = ["id"], Ao = ["id"], jo = ["id"], Mo = ["id"], No = ["id"], Po = ["id"], Fo = ["fill"], Io = { key: 0 }, Lo = ["fill"], Ro = ["fill"], zo = ["fill"], Bo = ["fill"], Vo = ["fill"], Ho = { transform: "rotate(18 81 30)" }, Uo = ["fill"], Wo = ["fill"], Go = { key: 1 }, Ko = ["fill"], qo = ["fill"], Jo = ["fill"], Yo = ["fill"], Xo = { key: 2 }, Zo = ["fill"], Qo = ["transform"], $o = ["transform"], es = ["fill"], ts = ["fill"], ns = { key: 3 }, rs = ["transform"], is = ["fill"], as = { key: 0 }, os = ["fill"], ss = ["fill"], cs = { key: 1 }, ls = ["fill"], us = /*#__PURE__*/ Eo(/* @__PURE__ */ B({
	__name: "SectionArt",
	props: { page: { type: null } },
	setup(e) {
		let t = "section-" + qn(), n = (e) => "url(#" + t + "-" + e + ")";
		return (r, i) => (U(), W("svg", Do, [
			K("defs", null, [
				K("linearGradient", {
					id: t + "-mint",
					x1: "0",
					x2: ".6",
					y2: "1"
				}, [...i[0] ||= [
					K("stop", { "stop-color": "#83f4d0" }, null, -1),
					K("stop", {
						offset: ".48",
						"stop-color": "#16c89c"
					}, null, -1),
					K("stop", {
						offset: "1",
						"stop-color": "#008778"
					}, null, -1)
				]], 8, Oo),
				K("linearGradient", {
					id: t + "-edge",
					x1: "0",
					x2: "0",
					y2: "1"
				}, [...i[1] ||= [K("stop", { "stop-color": "#0eba9a" }, null, -1), K("stop", {
					offset: "1",
					"stop-color": "#005c59"
				}, null, -1)]], 8, ko),
				K("linearGradient", {
					id: t + "-violet",
					x1: "0",
					x2: ".7",
					y2: "1"
				}, [...i[2] ||= [
					K("stop", { "stop-color": "#d5cdff" }, null, -1),
					K("stop", {
						offset: ".55",
						"stop-color": "#967df7"
					}, null, -1),
					K("stop", {
						offset: "1",
						"stop-color": "#6551bf"
					}, null, -1)
				]], 8, Ao),
				K("linearGradient", {
					id: t + "-light",
					x2: ".45",
					y2: "1"
				}, [...i[3] ||= [K("stop", { "stop-color": "#fff" }, null, -1), K("stop", {
					offset: "1",
					"stop-color": "#b5f3ed"
				}, null, -1)]], 8, jo),
				K("linearGradient", {
					id: t + "-gold",
					x1: "0",
					x2: ".8",
					y2: "1"
				}, [...i[4] ||= [
					K("stop", { "stop-color": "#fff9bc" }, null, -1),
					K("stop", {
						offset: ".45",
						"stop-color": "#ffd461"
					}, null, -1),
					K("stop", {
						offset: "1",
						"stop-color": "#f49b26"
					}, null, -1)
				]], 8, Mo),
				K("linearGradient", { id: t + "-rim" }, [...i[5] ||= [
					K("stop", { "stop-color": "#e78b26" }, null, -1),
					K("stop", {
						offset: ".28",
						"stop-color": "#ffdb6f"
					}, null, -1),
					K("stop", {
						offset: ".72",
						"stop-color": "#f7a536"
					}, null, -1),
					K("stop", {
						offset: "1",
						"stop-color": "#ca6920"
					}, null, -1)
				]], 8, No),
				K("radialGradient", { id: t + "-shadow" }, [...i[6] ||= [K("stop", {
					"stop-color": "#007466",
					"stop-opacity": ".26"
				}, null, -1), K("stop", {
					offset: "1",
					"stop-color": "#007466",
					"stop-opacity": "0"
				}, null, -1)]], 8, Po)
			]),
			K("ellipse", {
				cx: "53",
				cy: "73",
				rx: "50",
				ry: "12",
				fill: n("shadow")
			}, null, 8, Fo),
			e.page === "laden" ? (U(), W("g", Io, [
				i[8] ||= K("path", {
					d: "M56 59v2c0 14 23 14 23-1V41",
					stroke: "#09665e",
					"stroke-width": "6"
				}, null, -1),
				i[9] ||= K("path", {
					d: "M56 58c0 15 22 15 22 1V41",
					stroke: "#61dbc4",
					"stroke-width": "2"
				}, null, -1),
				K("path", {
					d: "M14 23q0-5 5-7l19-9q4-2 9 0l19 8q5 2 5 7v36q0 5-5 8L47 76q-4 2-9 0L18 66q-4-2-4-7Z",
					fill: n("edge")
				}, null, 8, Lo),
				K("path", {
					d: "M14 22q0-6 6-4l19 8q5 2 5 8v39q0 5-6 3L18 66q-4-2-4-7Z",
					fill: n("mint")
				}, null, 8, Ro),
				K("path", {
					d: "M16 17 38 7q4-2 9 0l20 8q5 2 0 5L47 30q-4 2-9 0L17 21q-4-2-1-4Z",
					fill: n("light"),
					stroke: "#dcfff8",
					"stroke-width": "1.5"
				}, null, 8, zo),
				i[10] ||= K("path", {
					d: "m22 22 17 7q4 2 4 7v37",
					stroke: "#bffff1",
					"stroke-width": "1.5"
				}, null, -1),
				K("path", {
					d: "M33 11v7a9 4.5 0 0 0 18 0v-7",
					fill: n("edge")
				}, null, 8, Bo),
				K("ellipse", {
					cx: "42",
					cy: "11",
					rx: "9",
					ry: "4.5",
					fill: n("light"),
					stroke: "#7abaaa"
				}, null, 8, Vo),
				i[11] ||= K("path", {
					d: "m31 35-11 13 8 3-2 11 11-14-8-3Z",
					fill: "#f3fffd"
				}, null, -1),
				K("g", Ho, [
					i[7] ||= K("path", {
						d: "M76 28V18m12 10V18",
						stroke: "#558783",
						"stroke-width": "4"
					}, null, -1),
					K("path", {
						d: "M72 27h20v7a10 10 0 0 1-20 0Z",
						fill: n("mint")
					}, null, 8, Uo),
					K("rect", {
						x: "69",
						y: "25",
						width: "26",
						height: "6",
						rx: "3",
						fill: n("light"),
						stroke: "#64b7a8"
					}, null, 8, Wo)
				])
			])) : e.page === "netzdienliches-laden" ? (U(), W("g", Go, [
				K("circle", {
					cx: "69",
					cy: "29",
					r: "18",
					fill: n("gold")
				}, null, 8, Ko),
				i[12] ||= K("path", {
					d: "M69 3v3m13 1-2 3m12 7-3 2m7 10h-4M56 7l2 3M46 17l3 2",
					stroke: "#f8b33c",
					"stroke-width": "3.5"
				}, null, -1),
				i[13] ||= K("path", {
					d: "m29 54-3 14 26 10 25-11v-9M50 54l2 19",
					stroke: "#589f9e",
					"stroke-width": "5"
				}, null, -1),
				K("path", {
					d: "M10 52v5l50 18 34-24v-5",
					fill: n("edge")
				}, null, 8, qo),
				K("path", {
					d: "m10 52 24-32 60 26-34 24Z",
					fill: n("edge"),
					stroke: "#85d7ce",
					"stroke-width": "2"
				}, null, 8, Jo),
				K("path", {
					d: "m12 51 22-29 54 24-28 22Z",
					fill: n("mint")
				}, null, 8, Yo),
				i[14] ||= K("path", {
					d: "m34 22 56 24-17 13-54-18Z",
					fill: "white",
					opacity: ".17"
				}, null, -1),
				i[15] ||= K("path", {
					d: "m23 56 25-30m-13 35 28-28m-15 33 30-26M22 36l55 22",
					stroke: "#e1fffe",
					"stroke-width": "1.6"
				}, null, -1)
			])) : e.page === "ersparnis" ? (U(), W("g", Xo, [
				i[17] ||= K("path", {
					d: "m15 43 23-22 16 11 24-22",
					stroke: "#006d5c",
					"stroke-width": "8"
				}, null, -1),
				i[18] ||= K("path", {
					d: "m15 41 23-22 16 11L78 8",
					stroke: "#33d3aa",
					"stroke-width": "7"
				}, null, -1),
				K("path", {
					d: "m62 7 21-4-3 21Z",
					fill: n("mint")
				}, null, 8, Zo),
				(U(), W(H, null, V([0, 1], (e) => K("g", {
					key: e,
					transform: e ? "translate(33,8)" : "translate(69,0)"
				}, [(U(!0), W(H, null, V(e ? 2 : 4, (e) => (U(), W("g", {
					key: e,
					transform: "translate(0," + (72 - e * 10) + ")"
				}, [
					K("path", {
						d: "M-21 0v8a21 8 0 0 0 42 0V0",
						fill: n("rim"),
						stroke: "#d88a21"
					}, null, 8, es),
					K("ellipse", {
						rx: "21",
						ry: "8",
						fill: n("gold"),
						stroke: "#fff4af",
						"stroke-width": "1.6"
					}, null, 8, ts),
					i[16] ||= K("ellipse", {
						rx: "15",
						ry: "5",
						stroke: "#efa631",
						"stroke-width": "1.2"
					}, null, -1)
				], 8, $o))), 128))], 8, Qo)), 64))
			])) : (U(), W("g", ns, [(U(!0), W(H, null, V(e.page === "tarifvergleich" ? 2 : 1, (t) => (U(), W("g", {
				key: t,
				transform: e.page === "stromtarif" ? "translate(12 0)" : t === 2 ? "translate(35 3) rotate(13 40 43)" : "translate(2 3) rotate(-12 40 43)"
			}, [
				K("path", {
					d: "M16 10q0-5 5-5h32l14 14v47q0 5-5 5H21q-5 0-5-5Z",
					fill: n(t === 1 ? "violet" : "mint"),
					stroke: "#746ac8",
					"stroke-opacity": ".35"
				}, null, 8, is),
				i[19] ||= K("path", {
					d: "M53 5v10q0 4 4 4h10",
					fill: "#fff",
					opacity: ".78"
				}, null, -1),
				i[20] ||= K("path", {
					d: "M27 21h15M27 32h27M27 42h19M27 55h12",
					stroke: "white",
					"stroke-opacity": ".9",
					"stroke-width": "4"
				}, null, -1)
			], 8, rs))), 128)), e.page === "stromtarif" ? (U(), W("g", as, [
				K("circle", {
					cx: "74",
					cy: "59",
					r: "20",
					fill: n("rim")
				}, null, 8, os),
				K("circle", {
					cx: "71",
					cy: "57",
					r: "19",
					fill: n("gold"),
					stroke: "#fff5a9",
					"stroke-width": "2"
				}, null, 8, ss),
				i[21] ||= K("path", {
					d: "M77 48a9 10 0 1 0 0 18m-16-11h13m-13 5h11",
					stroke: "#a5590e",
					"stroke-width": "3.5"
				}, null, -1)
			])) : (U(), W("g", cs, [K("circle", {
				cx: "58",
				cy: "60",
				r: "18",
				fill: n("edge"),
				stroke: "#a6ffeb",
				"stroke-width": "2"
			}, null, 8, ls), i[22] ||= K("path", {
				d: "m49 60 6 6 12-13",
				stroke: "white",
				"stroke-width": "4"
			}, null, -1)]))]))
		]));
	}
}), [["styles", [".section-art{pointer-events:none;flex:none;width:84px;height:auto}@container sax-content (width<=679px){.section-art{width:62px}}@container sax-content (width<=345px){.section-art{width:48px}}"]]]), ds = [
	{
		path: "allgemein",
		de: "Übersicht",
		en: "Overview",
		icon: "overview"
	},
	{
		path: "laden",
		de: "Laden",
		en: "Charging",
		icon: "battery"
	},
	{
		path: "pv-prognose",
		de: "PV-Prognose",
		en: "PV forecast",
		icon: "sun"
	},
	{
		path: "stromtarif",
		de: "Tarif",
		en: "Tariff",
		icon: "tariff"
	},
	{
		path: "ersparnis",
		de: "Bilanz",
		en: "Savings",
		icon: "balance"
	}
], fs = [
	{
		path: "allgemein",
		de: "Übersicht",
		en: "Overview"
	},
	{
		path: "laden",
		de: "Laden",
		en: "Charging"
	},
	{
		path: "verbrauchsprognose",
		de: "Verbrauchsprognose",
		en: "Consumption forecast",
		parent: "laden"
	},
	{
		path: "netzdienliches-laden",
		de: "Ladepause",
		en: "Charging pause",
		parent: "laden"
	},
	{
		path: "pv-prognose",
		de: "PV-Prognose",
		en: "PV forecast"
	},
	{
		path: "stromtarif",
		de: "Stromtarif",
		en: "Electricity tariff"
	},
	{
		path: "tarifvergleich",
		de: "Tarifvergleich",
		en: "Tariff comparison",
		parent: "stromtarif"
	},
	{
		path: "ersparnis",
		de: "Bilanz",
		en: "Savings"
	}
];
function ps(e, t) {
	let n = e.split(/[?#]/, 1)[0].replace(/\/+$/, "");
	return (n.startsWith(`${t}/`) ? n.slice(t.length) : n === t ? "" : n).replace(/^\//, "") || ds[0].path;
}
var ms = {
	de: {
		navigation: "Dashboard-Bereiche",
		menu: "Seitenleiste öffnen",
		loading: "Home Assistant wird geladen …",
		missingEntry: "Diesem Dashboard ist noch kein SAX-Power-Gerät zugeordnet. Bitte laden Sie die Integration neu.",
		notFound: "Bereich nicht gefunden",
		notFoundDescription: "Dieser Dashboard-Bereich ist nicht verfügbar. Wählen Sie einen der oben angezeigten Bereiche.",
		returnToOverview: "Zur Übersicht"
	},
	en: {
		navigation: "Dashboard sections",
		menu: "Open sidebar",
		loading: "Loading Home Assistant …",
		missingEntry: "No SAX Power device is assigned to this dashboard yet. Please reload the integration.",
		notFound: "Section not found",
		notFoundDescription: "This dashboard section is unavailable. Choose one of the sections above.",
		returnToOverview: "Back to overview"
	}
};
//#endregion
//#region src/savings.ts
function Q(e) {
	if (typeof e != "number" && typeof e != "string" || typeof e == "string" && !e.trim()) return null;
	let t = Number(e);
	return Number.isFinite(t) ? t : null;
}
function hs(e) {
	return {
		comma_decimal: "en-US",
		decimal_comma: "de-DE",
		space_comma: "fr-FR"
	}[e?.locale?.number_format ?? ""] ?? e?.locale?.language ?? e?.language ?? "en";
}
function gs(e, t, n = 2) {
	let r = Q(e);
	return r === null ? null : new Intl.NumberFormat(hs(t), {
		minimumFractionDigits: n,
		maximumFractionDigits: n,
		useGrouping: t?.locale?.number_format !== "none"
	}).format(r);
}
function _s(e, t, n = {
	dateStyle: "medium",
	timeStyle: "short"
}) {
	if (typeof e != "string" || !e) return null;
	let r = new Date(e);
	return Number.isFinite(r.getTime()) ? new Intl.DateTimeFormat(t?.locale?.language ?? t?.language ?? "en", {
		timeZone: t?.config?.time_zone,
		hour12: t?.locale?.time_format === "am_pm" || t?.locale?.time_format !== "twenty_four" && void 0,
		...n
	}).format(r) : null;
}
function vs(e, t) {
	let n = (e) => /^\d{4}-\d{2}-\d{2}$/.test(e) && Number(e.slice(0, 4)) > 0 && Number.isFinite(Date.parse(`${e}T00:00:00Z`)) && (/* @__PURE__ */ new Date(`${e}T00:00:00Z`)).toISOString().slice(0, 10) === e;
	return n(e) && n(t) && e <= t;
}
function ys(e) {
	let t = [
		"sun",
		"mon",
		"tue",
		"wed",
		"thu",
		"fri",
		"sat"
	], n = e?.locale?.first_weekday;
	if (n && n !== "language") {
		let e = n.slice(0, 3);
		if (t.includes(e)) return e;
	}
	if (n === "language") {
		let n = new Intl.Locale(e?.locale?.language ?? e?.language ?? "en"), r = n.getWeekInfo?.().firstDay ?? n.weekInfo?.firstDay;
		if (r !== void 0) return t[r % 7];
	}
	return "mon";
}
function bs(e, t, n) {
	let r = /* @__PURE__ */ Jt(null), i = /* @__PURE__ */ I(!1), a = /* @__PURE__ */ I(null), o, s = 0, c = !1;
	async function l() {
		let l = ++s, u = e(), d = t();
		if (r.value = null, a.value = null, i.value = !1, d && n()) {
			if (!u?.callWS || !u.connection?.connected) {
				a.value = "unavailable";
				return;
			}
			i.value = !0;
			try {
				let e = await u.callWS({
					type: "sax_power/dashboard/statistics",
					entry_id: d,
					first_weekday: ys(u),
					...o
				});
				!c && l === s && (r.value = e);
			} catch {
				!c && l === s && (a.value = "failed");
			} finally {
				!c && l === s && (i.value = !1);
			}
		}
	}
	function u(e, t) {
		if (!vs(e, t)) {
			a.value = "invalid";
			return;
		}
		o = {
			start_date: e,
			end_date: t
		}, l();
	}
	return z([
		() => e()?.connection,
		t,
		n,
		() => ys(e()),
		() => e()?.config?.time_zone,
		() => !!e()?.callWS
	], ([e, t], c, u) => {
		if (t !== c?.[1] && (o = void 0), !t || !n()) return;
		let d = !1, f, p = 0, m = (e) => {
			try {
				Promise.resolve(e()).catch(() => {});
			} catch {}
		}, h = () => {
			++s, ++p, f && m(f), f = void 0, r.value = null, i.value = !1, a.value = n() ? "unavailable" : null;
		}, g = () => {
			if (d) return;
			let t = ++p;
			f && m(f), f = void 0, l(), e?.connected && n() && e.subscribeMessage(() => {
				!d && t === p && l();
			}, {
				type: "subscribe_events",
				event_type: "recorder_5min_statistics_generated"
			}, { resubscribe: !1 }).then((e) => {
				d || t !== p ? m(e) : f = e;
			}).catch(() => {});
		};
		e?.addEventListener("ready", g), e?.addEventListener("disconnected", h), e?.addEventListener("reconnect-error", h), g(), u(() => {
			d = !0, h(), e?.removeEventListener("ready", g), e?.removeEventListener("disconnected", h), e?.removeEventListener("reconnect-error", h);
		});
	}, { immediate: !0 }), Te(() => {
		c = !0, ++s;
	}), {
		data: r,
		loading: i,
		error: a,
		refresh: l,
		select: u
	};
}
//#endregion
//#region src/ha.ts
var xs = {
	de: {
		unavailable: "Nicht verfügbar",
		unknown: "Unbekannt",
		disconnected: "Keine Verbindung zu Home Assistant.",
		loadFailed: "Die SAX Power Entitäten konnten nicht geladen werden.",
		forbidden: "Diese Entität kann derzeit nicht bedient werden.",
		invalid: "Bitte einen gültigen Wert im erlaubten Bereich eingeben.",
		timedSocOrder: "Das Netzladeziel muss mindestens so hoch wie der Ladestart sein.",
		failed: "Die Änderung ist fehlgeschlagen. Bitte den aktuellen Zustand prüfen und erneut versuchen.",
		bridgePvRequired: "Öffne unter „Preise & Zeiten“ die Bearbeitung und ergänze die Solarprognose. Die bisherige Ladeweise bleibt erhalten.",
		bridgeTariffRequired: "Richte zuerst einen zeitvariablen Tarif mit gültigen Preisen ein. Die bisherige Ladeweise bleibt erhalten.",
		on: "Ein",
		off: "Aus"
	},
	en: {
		unavailable: "Unavailable",
		unknown: "Unknown",
		disconnected: "Disconnected from Home Assistant.",
		loadFailed: "The SAX Power entities could not be loaded.",
		forbidden: "This entity cannot be controlled at the moment.",
		invalid: "Please enter a valid value within the allowed range.",
		timedSocOrder: "The grid charge target must be at least as high as the start threshold.",
		failed: "The change failed. Please check the current state and try again.",
		bridgePvRequired: "Open Edit under Prices & times and add the solar forecast. The previous charging method is preserved.",
		bridgeTariffRequired: "First set up a time-of-use tariff with valid prices. The previous charging method is preserved.",
		on: "On",
		off: "Off"
	}
}, Ss = Symbol("sax-dashboard");
function Cs(e) {
	return typeof e != "string" || e.length !== 5 && e.length !== 8 || !/^([01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/.test(e) ? null : e.length === 5 ? `${e}:00` : e;
}
function ws(e, t, n, r, i) {
	let a = xs[r];
	if (!i || !n || n.state === "unavailable") return a.unavailable;
	if (n.state === "unknown") return a.unknown;
	if (e?.formatEntityState) return e.formatEntityState(n);
	if (t.states[n.state]) return t.states[n.state];
	if (n.attributes.device_class === "date") {
		let t = /* @__PURE__ */ new Date(`${n.state}T00:00:00Z`);
		if (/^\d{4}-\d{2}-\d{2}$/.test(n.state) && !Number.isNaN(t.getTime()) && t.toISOString().slice(0, 10) === n.state) try {
			return new Intl.DateTimeFormat(e?.locale?.language ?? e?.language ?? r, {
				dateStyle: "medium",
				timeZone: "UTC"
			}).format(t);
		} catch {
			return n.state;
		}
		return n.state;
	}
	if (n.attributes.device_class === "timestamp") {
		let t = new Date(n.state);
		if (!Number.isNaN(t.getTime())) try {
			return new Intl.DateTimeFormat(e?.locale?.language ?? e?.language ?? r, {
				dateStyle: "medium",
				timeStyle: "short",
				timeZone: e?.config?.time_zone,
				hour12: e?.locale?.time_format === "am_pm" || e?.locale?.time_format !== "twenty_four" && void 0
			}).format(t);
		} catch {
			return n.state;
		}
	}
	if ((t.domain === "switch" || t.domain === "binary_sensor") && (n.state === "on" || n.state === "off")) return a[n.state];
	let o = n.state.trim() === "" ? NaN : Number(n.state);
	if (Number.isFinite(o)) {
		let t = {
			comma_decimal: "en-US",
			decimal_comma: "de-DE",
			space_comma: "fr-FR"
		}[e?.locale?.number_format ?? ""] ?? e?.locale?.language ?? e?.language ?? r, i;
		try {
			i = new Intl.NumberFormat(t, {
				maximumFractionDigits: 20,
				useGrouping: e?.locale?.number_format !== "none"
			}).format(o);
		} catch {
			i = String(o);
		}
		let a = n.attributes.unit_of_measurement;
		return typeof a == "string" && a ? `${i} ${a}` : i;
	}
	return n.state;
}
function Ts(e, t) {
	let n = e.state?.attributes ?? {};
	switch (e.metadata.domain) {
		case "switch": return typeof t == "boolean" ? {
			service: t ? "turn_on" : "turn_off",
			data: {}
		} : null;
		case "number": {
			if (typeof t != "number" && typeof t != "string" || typeof t == "string" && t.trim() === "") return null;
			let e = Number(t), { min: r, max: i, step: a } = n;
			if (!Number.isFinite(e) || typeof r != "number" || !Number.isFinite(r) || typeof i != "number" || !Number.isFinite(i) || typeof a != "number" || !Number.isFinite(a) || a <= 0 || r > i || e < r || typeof n.min_positive == "number" && e > 0 && e < n.min_positive || e > i) return null;
			let o = (e - r) / a;
			return !Number.isFinite(o) || Math.abs(o - Math.round(o)) > 1e-7 ? null : {
				service: "set_value",
				data: { value: e }
			};
		}
		case "time": {
			let e = Cs(t);
			return e ? {
				service: "set_value",
				data: { time: e }
			} : null;
		}
		case "select": return typeof t == "string" && Array.isArray(n.options) && n.options.includes(t) ? {
			service: "select_option",
			data: { option: t }
		} : null;
		default: return null;
	}
}
function Es(e, t) {
	let n = X(() => e()?.language.toLowerCase().startsWith("de") ? "de" : "en"), r = /* @__PURE__ */ Jt(null), i = /* @__PURE__ */ I(!1), a = /* @__PURE__ */ I(!1), o = /* @__PURE__ */ I(null), s = X(() => o.value ? xs[n.value][o.value] : null), c = /* @__PURE__ */ Jt(null), l = /* @__PURE__ */ Jt([]), u = /* @__PURE__ */ Ft(/* @__PURE__ */ new Map()), d = /* @__PURE__ */ Ft(/* @__PURE__ */ new Map()), f = (e, n) => JSON.stringify([
		t(),
		e,
		n
	]), p = 0;
	function m(e = !0) {
		e && (p += 1, r.value = null), i.value = !1, l.value = [];
		for (let [e, t] of u) t.pending ? t.error = null : u.delete(e);
	}
	let h = z([
		() => e()?.connection,
		t,
		() => e()?.language
	], ([n, r, s], d, f) => {
		let p = n !== d?.[0] || r !== d?.[1];
		if (p && (c.value = null), m(p), o.value = null, a.value = n?.connected ?? !1, !n || !r) return;
		let h = !1, g, _ = 0;
		function v(e) {
			try {
				Promise.resolve(e()).catch(() => {});
			} catch {}
		}
		function y(e = !0) {
			_ += 1, m(e), g && v(g), g = void 0;
		}
		function b() {
			if (h || !n || !n.connected) return;
			y(!1), a.value = !0, o.value = null;
			let e = _;
			n.subscribeMessage((t) => {
				if (h || e !== _ || !a.value) return;
				l.value = t.entities, c.value = t.energy_flow ?? null;
				let n = new Set(t.entities.map((e) => e.entity_id));
				for (let e of u.keys()) !n.has(e) && !u.get(e)?.pending && u.delete(e);
				i.value = !0, o.value = null;
			}, {
				type: "sax_power/dashboard/subscribe",
				entry_id: r,
				language: s || "en"
			}, { resubscribe: !1 }).then((t) => {
				h || e !== _ ? v(t) : g = t;
			}).catch(() => {
				!h && e === _ && (m(), o.value = "loadFailed");
			});
		}
		function x() {
			h || (a.value = !1, y(), o.value = "disconnected");
		}
		n.addEventListener("ready", b), n.addEventListener("disconnected", x), n.addEventListener("reconnect-error", x), n.connected ? b() : o.value = "disconnected", f(() => {
			h = !0, n.removeEventListener("ready", b), n.removeEventListener("disconnected", x), n.removeEventListener("reconnect-error", x), y(e()?.connection !== n || t() !== r);
		});
	}, {
		immediate: !0,
		flush: "sync"
	});
	Te(() => {
		h(), m(), a.value = !1;
	});
	function g(t, r) {
		let i = l.value.find((e) => e.domain === t && e.key === r);
		if (!i) return null;
		let o = e(), s = o?.states[i.entity_id], c = a.value && !!s && s.state !== "unknown" && s.state !== "unavailable", p = d.get(f(t, r)) ?? u.get(i.entity_id);
		return {
			metadata: i,
			state: s,
			available: c,
			name: i.name ?? (typeof s?.attributes.friendly_name == "string" ? s.attributes.friendly_name : i.key),
			displayValue: ws(o, i, s, n.value, a.value),
			canControl: c && i.can_control && !!o?.callService,
			pending: p?.pending ?? !1,
			error: p?.error ? xs[n.value][p.error] : null
		};
	}
	async function _(t, n, r) {
		let a = g(t, n);
		if (!a || a.pending) return !1;
		let o = /* @__PURE__ */ Ft({
			pending: !1,
			error: null
		});
		u.set(a.metadata.entity_id, o);
		let s = e();
		if (!a.canControl || !s?.callService || !i.value) return o.error = "forbidden", !1;
		let c = Ts(a, r);
		if (!c) return o.error = "invalid", !1;
		if (t === "number" && (n === "timed_charge_max_soc" || n === "timed_charge_min_soc")) {
			let e = n === "timed_charge_max_soc", t = g("number", e ? "timed_charge_min_soc" : "timed_charge_max_soc"), r = t?.available ? Q(t.state?.state) : null, i = Number(c.data.value);
			if (r !== null && (e ? i < r : i > r)) return o.error = "timedSocOrder", !1;
		}
		o.pending = !0;
		let l = f(t, n);
		d.set(l, o);
		let m = p, h = () => m === p && u.get(a.metadata.entity_id) === o && g(t, n)?.metadata.entity_id === a.metadata.entity_id;
		try {
			return await s.callService(t, c.service, c.data, { entity_id: a.metadata.entity_id }, !1), h();
		} catch (e) {
			return h() && (o.error = "failed", e && typeof e == "object" && "translation_domain" in e && e.translation_domain === "sax_power" && "translation_key" in e && (t === "number" && e.translation_key === "timed_charge_soc_order" ? o.error = "timedSocOrder" : t === "switch" && n === "bridge_charge_enabled" && (e.translation_key === "bridge_pv_start_required" ? o.error = "bridgePvRequired" : e.translation_key === "bridge_tariff_required" && (o.error = "bridgeTariffRequired")))), !1;
		} finally {
			o.pending = !1, d.get(l) === o && d.delete(l);
		}
	}
	async function v(t, n, r) {
		let a = [`${t}_start`, `${t}_end`], o = a.map((e) => g("time", e));
		if (o.some((e) => e?.pending)) return !1;
		let s = /* @__PURE__ */ Ft({
			pending: !1,
			error: null
		});
		for (let e of o) e && u.set(e.metadata.entity_id, s);
		let c = o[0]?.metadata.device_id, l = e();
		if (!i.value || !l?.callService || !c || o.some((e) => !e?.canControl || e.metadata.device_id !== c)) return s.error = "forbidden", !1;
		let m = Cs(n), h = Cs(r);
		if (!m || !h) return s.error = "invalid", !1;
		let _ = o.map((e) => e.metadata.entity_id), v = a.map((e) => f("time", e));
		s.pending = !0;
		for (let e of v) d.set(e, s);
		let y = p, b = () => y === p && _.every((e, t) => {
			let n = g("time", a[t]);
			return u.get(e) === s && n?.metadata.entity_id === e && n.metadata.device_id === c;
		});
		try {
			return await l.callService("sax_power", `set_${t}_window`, {
				device_id: c,
				start: m,
				end: h
			}, void 0, !1), b();
		} catch {
			return b() && (s.error = "failed"), !1;
		} finally {
			s.pending = !1;
			for (let e of v) d.get(e) === s && d.delete(e);
		}
	}
	async function y(t) {
		let n = /* @__PURE__ */ new Set([
			"max_soc",
			"timed_charge_min_soc",
			"timed_charge_max_soc",
			"bridge_charge_min_energy_kwh",
			"bridge_charge_soc_buffer",
			"price_charge_max_price",
			"price_charge_hours",
			"price_charge_neutral_price"
		]), a = Object.keys(t);
		if (!a.length || a.some((e) => !n.has(e))) return !1;
		let o = a.map((e) => g("number", e));
		if (o.some((e) => e?.pending)) return !1;
		let s = /* @__PURE__ */ Ft({
			pending: !1,
			error: null
		});
		for (let e of o) e && u.set(e.metadata.entity_id, s);
		let c = o[0]?.metadata.device_id, l = e();
		if (!i.value || !l?.callService || !c || o.some((e) => !e?.canControl || e.metadata.device_id !== c)) return s.error = "forbidden", !1;
		let m = {}, h = t.max_soc === void 0 ? Q(g("number", "max_soc")?.state?.state) : Q(t.max_soc);
		for (let e = 0; e < a.length; e++) {
			let n = a[e], r = o[e], i = Ts(n === "timed_charge_max_soc" && h !== null ? {
				...r,
				state: {
					...r.state,
					attributes: {
						...r.state.attributes,
						max: h
					}
				}
			} : r, t[n]);
			if (!i) return s.error = "invalid", !1;
			m[n] = Number(i.data.value);
		}
		if (!r.value?.fixed_time_charging?.enabled && (r.value?.tariff_type !== "time_of_use" || !r.value.all_low_tariffs_enabled && g("switch", "bridge_charge_enabled")?.state?.state !== "on") && (m.timed_charge_min_soc !== void 0 || m.timed_charge_max_soc !== void 0)) {
			let e = m.timed_charge_min_soc ?? Q(g("number", "timed_charge_min_soc")?.state?.state), t = m.timed_charge_max_soc ?? Q(g("number", "timed_charge_max_soc")?.state?.state);
			if (e === null || t === null) return s.error = "invalid", !1;
			if (t < e) return s.error = "timedSocOrder", !1;
		}
		let _ = o.map((e) => e.metadata.entity_id), v = a.map((e) => f("number", e));
		s.pending = !0;
		for (let e of v) d.set(e, s);
		let y = p, b = () => y === p && _.every((e, t) => {
			let n = g("number", a[t]);
			return u.get(e) === s && n?.metadata.entity_id === e && n.metadata.device_id === c;
		});
		try {
			return await l.callService("sax_power", "set_charging_settings", {
				device_id: c,
				...m
			}, void 0, !1), b();
		} catch (e) {
			if (b()) {
				let t = e, n = t?.translation_domain === "sax_power" && t.translation_key === "invalid_charging_setting" && typeof t.translation_placeholders?.field == "string" ? t.translation_placeholders.field : null;
				if (n && a.includes(n)) {
					for (let e = 0; e < a.length; e++) u.set(_[e], /* @__PURE__ */ Ft({
						pending: !1,
						error: a[e] === n ? "invalid" : null
					}));
					return !1;
				}
				s.error = e && typeof e == "object" && "translation_domain" in e && e.translation_domain === "sax_power" && "translation_key" in e && e.translation_key === "timed_charge_soc_order" ? "timedSocOrder" : "failed";
			}
			return !1;
		} finally {
			s.pending = !1;
			for (let e of v) d.get(e) === s && d.delete(e);
		}
	}
	let b = 0, x = null, S = null;
	async function C(n) {
		let o = e(), s = t();
		if (!a.value) throw { code: "disconnected" };
		if (!i.value || !o?.callWS || !s) throw { code: "forbidden" };
		let c = o.callWS.bind(o), l = p;
		if (!n && x?.generation === l) return x.promise;
		let u = ++b, d = c({
			type: `sax_power/dashboard/tariff/${n ? "tariff_type" in n ? "configure" : "save" : "get"}`,
			entry_id: s,
			...n
		});
		function f(e) {
			if (l !== p || !a.value) throw { code: "disconnected" };
			if (!e || typeof e.revision != "string") throw { code: "failed" };
			return e;
		}
		function m() {
			return x?.promise === g && x.refreshAutomation && l === p && a.value && i.value;
		}
		async function h(e) {
			for (; m();) x.refreshAutomation = !1, b++, e = f(await c({
				type: "sax_power/dashboard/tariff/get",
				entry_id: s
			}));
			return e;
		}
		let g;
		return g = (async () => {
			try {
				let e;
				try {
					e = f(await d);
				} catch (e) {
					if (n && m()) try {
						let e;
						do
							e = await h(e);
						while (m());
						e && (b++, r.value = f(e));
					} catch {}
					throw e;
				}
				if (!n && u !== b) return x?.generation === l ? x.promise : S?.generation === l && S.sequence !== u ? S.promise : r.value ?? e;
				if (n) {
					for (; m();) e = f(await h(e));
					b++;
				}
				return r.value = e, e;
			} finally {
				x?.promise === g && (x = null), S?.promise === g && (S = null);
			}
		})(), n ? x = {
			generation: l,
			promise: g,
			refreshAutomation: !1
		} : S = {
			generation: l,
			sequence: u,
			promise: g
		}, g;
	}
	z([
		() => g("switch", "timed_charge_enabled")?.metadata.entity_id,
		() => g("switch", "timed_charge_enabled")?.state?.state,
		() => g("switch", "price_charge_enabled")?.metadata.entity_id,
		() => g("switch", "price_charge_enabled")?.state?.state
	], () => {
		a.value && i.value && (x?.generation === p ? x.refreshAutomation = !0 : r.value && C().catch(() => {}));
	}, { flush: "sync" });
	async function w(n) {
		let r = e(), o = t();
		if (!a.value) throw { code: "disconnected" };
		if (!i.value || !r?.callWS || !o) throw { code: "forbidden" };
		let s = p, c = await r.callWS({
			type: "sax_power/dashboard/tariff/series",
			entry_id: o,
			day: n
		});
		if (s !== p || !a.value) throw { code: "disconnected" };
		if (!c || !Array.isArray(c.slots) || typeof c.start != "string") throw { code: "failed" };
		return c;
	}
	async function T(n) {
		let r = e(), o = t();
		if (!a.value) throw { code: "disconnected" };
		if (!i.value || !r?.callWS || !o) throw { code: "forbidden" };
		let s = p, c = await r.callWS({
			type: `sax_power/dashboard/grid_serving/${n ? "save" : "get"}`,
			entry_id: o,
			...n
		});
		if (s !== p || !a.value) throw { code: "disconnected" };
		if (!c || typeof c.revision != "string" || typeof c.can_edit != "boolean" || c.pv_sensor !== null && typeof c.pv_sensor != "string") throw { code: "failed" };
		return c;
	}
	async function E(n, r) {
		let o = e(), s = t();
		if (!a.value || !i.value) throw { code: "disconnected" };
		if (!o?.callWS || !s || !c.value?.can_edit) throw { code: "forbidden" };
		let l = p, u = await o.callWS({
			type: "sax_power/dashboard/energy_flow/save",
			entry_id: s,
			sources: n,
			revision: r
		});
		if (l !== p || !a.value) throw { code: "disconnected" };
		if (!u?.sources || !Number.isInteger(u.revision)) throw { code: "failed" };
		return c.value && u.revision >= c.value.revision && (c.value = u), u;
	}
	return {
		language: n,
		ownIds: X(() => new Set(l.value.map((e) => e.entity_id))),
		energy: X(() => c.value),
		saveEnergy: E,
		ready: /* @__PURE__ */ Lt(i),
		connected: /* @__PURE__ */ Lt(a),
		error: s,
		entity: g,
		perform: _,
		performChargingSettings: y,
		clearControlError: (e, t) => {
			let n = g(e, t), r = n && u.get(n.metadata.entity_id);
			r && !r.pending && (r.error = null);
		},
		performTimeWindow: v,
		tariff: X(() => r.value),
		loadTariff: () => C(),
		saveTariff: (e) => C(e),
		configureTariff: (e) => C(e),
		loadTariffSeries: w,
		loadGridServingForecast: () => T(),
		saveGridServingForecast: (e) => T(e)
	};
}
//#endregion
//#region src/energy-flow.ts
function Ds(e, t) {
	return (e ?? 0) < 0 || (t ?? 0) < 0 || e && t ? null : e ? -e : t || (e === 0 && t === 0 ? 0 : null);
}
function Os(e) {
	let { device_class: t, unit_of_measurement: n } = e.attributes;
	return e.entity_id.startsWith("sensor.") && (t == null || t === "power") && [
		"W",
		"kW",
		"MW"
	].includes(String(n));
}
function ks(e) {
	if (!e || !Os(e)) return null;
	let t = Q(e.state);
	if (t === null) return null;
	let n = e.attributes.unit_of_measurement;
	return Q(t * (n === "MW" ? 1e6 : n === "kW" ? 1e3 : 1));
}
function As(e, t) {
	let n = Math.abs(e);
	return n >= 1e3 ? gs(n / 1e3, t) + " kW" : gs(n, t, Number.isInteger(n) ? 0 : 2) + " W";
}
function js(e) {
	let t = 0;
	for (let n of e) {
		if (n === null) return null;
		t += n;
	}
	return Q(t);
}
function Ms(e) {
	let t = [];
	if (Object.values(e).includes(null)) return {
		routes: t,
		estimated: !1
	};
	let n = [
		"pv",
		"ev",
		"battery",
		"grid"
	].filter((t) => e[t] > 0), r = [
		"home",
		"battery",
		"ev",
		"grid"
	].filter((t) => e[t] < 0), i = { ...e };
	for (let e of n) for (let n of r) {
		let r = Math.min(i[e], -i[n]);
		r <= 1e-6 || (t.push({
			from: e,
			to: n,
			watts: r
		}), i[e] -= r, i[n] += r);
	}
	return {
		routes: t,
		estimated: n.length > 1 && r.length > 1
	};
}
function Ns(e, t, n, r, i) {
	let a = r === null || i === null ? null : Ds(r, i), o = !e || e.pv_mode === "unmetered" ? null : js(e.pv.map((e) => {
		let n = ks(t[e]);
		return n === null ? null : Math.max(0, n);
	})), s = e ? js(e.wallboxes.map((e) => {
		let n = ks(t[e.entity_id]);
		if (n === null) return null;
		let r = e.invert ? -n : n;
		return e.bidirectional ? r : Math.max(0, r);
	})) : null, c = js([
		n,
		a,
		o,
		s === null ? null : -s
	]), l = c === null || c < -1e-6 ? null : Math.max(0, c);
	return {
		grid: n,
		battery: a,
		pv: o,
		ev: s,
		home: l,
		...Ms({
			grid: n,
			battery: a,
			pv: o,
			ev: s === null ? null : -s,
			home: l === null ? null : -l
		})
	};
}
//#endregion
//#region src/components/EnergySettings.vue?vue&type=script&setup=true&lang.ts
var Ps = { class: "energy-settings sax-card" }, Fs = { key: 0 }, Is = { class: "card-heading" }, Ls = { class: "energy-configured" }, Rs = ["aria-busy"], zs = { class: "energy-fields" }, Bs = ["disabled"], Vs = { class: "card-heading" }, Hs = ["value"], Us = { key: 0 }, Ws = ["onUpdate:modelValue", "name"], Gs = { value: "" }, Ks = ["value", "title"], qs = ["aria-label", "onClick"], Js = ["disabled"], Ys = { class: "card-heading" }, Xs = { class: "energy-row" }, Zs = ["onUpdate:modelValue", "name"], Qs = { value: "" }, $s = ["value", "title"], ec = ["aria-label", "onClick"], tc = { class: "energy-direction" }, nc = ["onUpdate:modelValue", "name"], rc = { value: !1 }, ic = { value: !0 }, ac = ["onUpdate:modelValue", "name"], oc = {
	key: 0,
	role: "alert"
}, sc = {
	key: 1,
	role: "alert"
}, cc = {
	key: 2,
	role: "alert"
}, lc = {
	key: 3,
	role: "alert"
}, uc = {
	key: 4,
	class: "energy-actions"
}, dc = ["disabled"], fc = ["disabled"], pc = {
	key: 2,
	role: "status"
}, mc = /*#__PURE__*/ Eo(/* @__PURE__ */ B({
	__name: "EnergySettings",
	props: {
		hass: { type: Object },
		guided: { type: Boolean }
	},
	setup(e, { expose: t }) {
		let n = e, r = In(Ss), i = X(() => r.language.value === "de"), a = X(() => r.energy.value), o = X(() => a.value.sources), s = X(() => i.value ? {
			title: "Energieflüsse",
			edit: "Bearbeiten",
			save: "Übernehmen",
			cancel: "Abbrechen",
			reset: "Zurücksetzen",
			pv: "PV-Produktion",
			kind: "Messung",
			none: "Keine PV-Anlage",
			unmetered: "PV ohne Leistungsmessung",
			inverters: "Wechselrichter",
			inverter: "Wechselrichter",
			meter: "PV-Smartmeter",
			meterHint: "Wähle die gesamte PV-Leistung am Erzeugungszähler. Der Netzanschluss ist bereits über SAX erfasst.",
			inverterHint: "Wähle die aktuelle AC-Leistung jedes Wechselrichters. Die Übersicht addiert alle Werte.",
			unknownHint: "Der Hausverbrauch bleibt ohne Messung der PV-Produktion offen.",
			boxes: "Wallboxen",
			box: "Wallbox",
			add: "Hinzufügen",
			remove: "Entfernen",
			choose: "Leistungssensor auswählen",
			bidirectional: "Bidirektional",
			sign: "Vorzeichen beim Laden",
			positive: "Positiv (+)",
			negative: "Negativ (−)",
			hint: "Pro Wallbox einen Leistungssensor wählen. Bei bidirektionalen Geräten zählt die Rückspeisung als Stromquelle. Die Übersicht zeigt die Summe nach Verrechnung.",
			empty: "Keine Wallbox",
			duplicate: "Jeder Sensor darf nur einmal vorkommen.",
			invalid: "Wähle für jedes Gerät einen verfügbaren Leistungssensor in W, kW oder MW.",
			conflict: "Die Auswahl wurde zwischenzeitlich geändert. Lade die aktuelle Auswahl, um weiterzubearbeiten.",
			reload: "Aktuelle Auswahl laden",
			saving: "Messquellen werden gespeichert …",
			saved: "Messquellen gespeichert.",
			failed: "Speichern fehlgeschlagen. Dein Entwurf bleibt erhalten.",
			offline: "Keine Verbindung zu Home Assistant."
		} : {
			title: "Energy flows",
			edit: "Edit",
			save: "Apply",
			cancel: "Cancel",
			reset: "Reset",
			pv: "Solar production",
			kind: "Metering",
			none: "No solar installation",
			unmetered: "Solar without power monitoring",
			inverters: "Inverters",
			inverter: "Inverter",
			meter: "Solar smart meter",
			meterHint: "Choose total solar output at the production meter. SAX already measures grid power.",
			inverterHint: "Choose each inverter's current AC power. The overview adds all readings.",
			unknownHint: "Home use is unavailable without a solar power reading.",
			boxes: "EV chargers",
			box: "Charger",
			add: "Add",
			remove: "Remove",
			choose: "Choose a power sensor",
			bidirectional: "Bidirectional",
			sign: "Sign when charging",
			positive: "Positive (+)",
			negative: "Negative (−)",
			hint: "Choose one power sensor per charger. Bidirectional chargers can supply power from the car. The overview shows the combined net power.",
			empty: "No charger",
			duplicate: "Select each sensor only once.",
			invalid: "Choose an available power sensor in W, kW or MW for each device.",
			conflict: "The selection has changed elsewhere. Load the latest selection before editing again.",
			reload: "Load current selection",
			saving: "Saving sources …",
			saved: "Sources saved.",
			failed: "Could not save. Your draft is preserved.",
			offline: "Disconnected from Home Assistant."
		}), c = /* @__PURE__ */ I({
			pv_mode: "none",
			pv: [],
			wallboxes: []
		}), l = /* @__PURE__ */ I(!!n.guided), u = /* @__PURE__ */ I(!1), d = /* @__PURE__ */ I(!1), f = /* @__PURE__ */ I(null), p = /* @__PURE__ */ I(0), m = /* @__PURE__ */ I(), h = /* @__PURE__ */ I(), g = X(() => [...c.value.pv, ...c.value.wallboxes.map((e) => e.entity_id)]), _ = X(() => new Set(g.value.filter(Boolean)).size !== g.value.filter(Boolean).length), v = X(() => r.ready.value && r.connected.value), y = X(() => {
			let { pv_mode: e, pv: t, wallboxes: n } = c.value, r = o.value;
			return e !== r.pv_mode || t.length !== r.pv.length || t.some((e, t) => e !== r.pv[t]) || n.length !== r.wallboxes.length || n.some((e, t) => e.entity_id !== r.wallboxes[t].entity_id || e.invert !== r.wallboxes[t].invert || e.bidirectional !== r.wallboxes[t].bidirectional);
		}), b = X(() => f.value === "conflict" || p.value !== a.value.revision && !u.value), x = X(() => u.value || !v.value), S = X(() => {
			let e = r.ownIds.value, t = Object.values(n.hass?.states ?? {}).filter((t) => Os(t) && !e.has(t.entity_id)).map((e) => {
				let t = ks(e), r = String(e.attributes.friendly_name || e.entity_id);
				return {
					id: e.entity_id,
					name: r + (t === null ? " · –" : " · " + (t < 0 ? "−" : "") + As(t, n.hass)),
					title: e.entity_id
				};
			});
			for (let e of g.value) e && !t.some((t) => t.id === e) && t.push({
				id: e,
				name: e + " · –",
				title: e
			});
			return t.sort((e, t) => e.name.localeCompare(t.name));
		});
		function C(e = !!n.guided) {
			c.value = {
				pv_mode: o.value.pv_mode,
				pv: [...o.value.pv],
				wallboxes: o.value.wallboxes.map((e) => ({ ...e }))
			}, p.value = a.value.revision, l.value = e, f.value = null, d.value = !1;
		}
		C(), z(() => a.value?.revision, () => {
			a.value && !l.value && !u.value && C();
		}), z(c, () => {
			d.value = !1, f.value !== "conflict" && (f.value = null);
		}, {
			deep: !0,
			flush: "sync"
		});
		function w() {
			let e = c.value.pv_mode;
			c.value.pv = e === "meter" || e === "inverters" ? [""] : [];
		}
		function T() {
			C(!0), xn(() => h.value?.querySelector("select")?.focus());
		}
		function E() {
			C(), xn(() => m.value?.focus());
		}
		async function D() {
			if (!(x.value || !y.value || b.value || _.value)) {
				u.value = !0, f.value = null, d.value = !1;
				try {
					await r.saveEnergy({
						...c.value,
						pv: [...c.value.pv],
						wallboxes: c.value.wallboxes.map((e) => ({ ...e }))
					}, p.value), C(), d.value = !0, xn(() => m.value?.focus());
				} catch (e) {
					let t = e?.code;
					f.value = t === "conflict" ? "conflict" : t === "invalid_sensor" ? "invalid" : "failed";
				} finally {
					u.value = !1;
				}
			}
		}
		return t({
			editing: l,
			busy: X(() => u.value || y.value)
		}), (t, n) => (U(), W("section", Ps, [
			e.guided ? Y("", !0) : (U(), W("header", Fs, [K("h2", Is, [q(Z, {
				name: "power",
				badge: ""
			}), J(F(s.value.title), 1)]), l.value ? Y("", !0) : (U(), W(H, { key: 0 }, [K("div", Ls, [K("span", null, F(s.value[o.value.pv_mode]) + F(o.value.pv_mode === "inverters" ? " · " + o.value.pv.length : ""), 1), K("span", null, F(o.value.wallboxes.length ? s.value.boxes + " · " + o.value.wallboxes.length : s.value.empty), 1)]), K("button", {
				type: "button",
				ref_key: "editButton",
				ref: m,
				class: "energy-edit",
				onClick: T
			}, F(s.value.edit), 513)], 64))])),
			l.value ? (U(), W("form", {
				key: 1,
				ref_key: "form",
				ref: h,
				"aria-busy": u.value,
				onSubmit: po(D, ["prevent"])
			}, [
				K("div", zs, [K("fieldset", { disabled: x.value }, [
					K("legend", Vs, [q(Z, {
						name: "sun",
						badge: ""
					}), J(F(s.value.pv), 1)]),
					K("label", null, [J(F(s.value.kind) + " ", 1), R(K("select", {
						"onUpdate:modelValue": n[0] ||= (e) => c.value.pv_mode = e,
						name: "pv_mode",
						onChange: w
					}, [(U(), W(H, null, V([
						"none",
						"unmetered",
						"inverters",
						"meter"
					], (e) => K("option", {
						key: e,
						value: e
					}, F(s.value[e]), 9, Hs)), 64))], 544), [[ao, c.value.pv_mode]])]),
					c.value.pv_mode === "none" ? Y("", !0) : (U(), W("p", Us, F(c.value.pv_mode === "meter" ? s.value.meterHint : c.value.pv_mode === "unmetered" ? s.value.unknownHint : s.value.inverterHint), 1)),
					(U(!0), W(H, null, V(c.value.pv, (e, t) => (U(), W("div", {
						class: "energy-row",
						key: t
					}, [K("label", null, [J(F(c.value.pv_mode === "meter" ? s.value.meter : s.value.inverter + " " + (t + 1)) + " ", 1), R(K("select", {
						"onUpdate:modelValue": (e) => c.value.pv[t] = e,
						required: "",
						name: "pv_" + t
					}, [K("option", Gs, F(s.value.choose), 1), (U(!0), W(H, null, V(S.value, (e) => (U(), W("option", {
						key: e.id,
						value: e.id,
						title: e.title
					}, F(e.name), 9, Ks))), 128))], 8, Ws), [[ao, c.value.pv[t]]])]), c.value.pv.length > 1 ? (U(), W("button", {
						key: 0,
						type: "button",
						"aria-label": s.value.inverter + " " + (t + 1) + " · " + s.value.remove,
						onClick: (e) => c.value.pv.splice(t, 1)
					}, " × ", 8, qs)) : Y("", !0)]))), 128)),
					c.value.pv_mode === "inverters" ? (U(), W("button", {
						key: 1,
						type: "button",
						class: "energy-add energy-add-pv",
						onClick: n[1] ||= (e) => c.value.pv.push("")
					}, [q(Z, { name: "plus" }), J(F(s.value.add), 1)])) : Y("", !0)
				], 8, Bs), K("fieldset", { disabled: x.value }, [
					K("legend", Ys, [q(Z, {
						name: "plug",
						badge: ""
					}), J(F(s.value.boxes), 1)]),
					K("p", null, F(s.value.hint), 1),
					(U(!0), W(H, null, V(c.value.wallboxes, (e, t) => (U(), W("div", {
						class: "energy-box",
						key: t
					}, [K("div", Xs, [K("label", null, [J(F(s.value.box) + " " + F(t + 1) + " ", 1), R(K("select", {
						"onUpdate:modelValue": (t) => e.entity_id = t,
						required: "",
						name: "wallbox_" + t
					}, [K("option", Qs, F(s.value.choose), 1), (U(!0), W(H, null, V(S.value, (e) => (U(), W("option", {
						key: e.id,
						value: e.id,
						title: e.title
					}, F(e.name), 9, $s))), 128))], 8, Zs), [[ao, e.entity_id]])]), K("button", {
						type: "button",
						"aria-label": s.value.box + " " + (t + 1) + " · " + s.value.remove,
						onClick: (e) => c.value.wallboxes.splice(t, 1)
					}, " × ", 8, ec)]), K("div", tc, [K("label", null, [J(F(s.value.sign), 1), R(K("select", {
						"onUpdate:modelValue": (t) => e.invert = t,
						name: "invert_" + t
					}, [K("option", rc, F(s.value.positive), 1), K("option", ic, F(s.value.negative), 1)], 8, nc), [[ao, e.invert]])]), K("label", null, [R(K("input", {
						"onUpdate:modelValue": (t) => e.bidirectional = t,
						type: "checkbox",
						name: "bidirectional_" + t
					}, null, 8, ac), [[no, e.bidirectional]]), J(F(s.value.bidirectional), 1)])])]))), 128)),
					K("button", {
						type: "button",
						class: "energy-add energy-add-box",
						onClick: n[2] ||= (e) => c.value.wallboxes.push({
							entity_id: "",
							bidirectional: !1,
							invert: !1
						})
					}, [q(Z, { name: "plus" }), J(F(s.value.add), 1)])
				], 8, Js)]),
				v.value ? b.value ? (U(), W("p", sc, F(s.value.conflict), 1)) : _.value ? (U(), W("p", cc, F(s.value.duplicate), 1)) : f.value ? (U(), W("p", lc, F(s.value[f.value]), 1)) : Y("", !0) : (U(), W("p", oc, F(s.value.offline), 1)),
				!e.guided || y.value || b.value ? (U(), W("div", uc, [K("button", {
					type: "button",
					disabled: u.value,
					onClick: E
				}, F(b.value ? s.value.reload : e.guided ? s.value.reset : s.value.cancel), 9, dc), K("button", {
					class: "energy-save",
					type: "submit",
					disabled: x.value || _.value || b.value || !y.value
				}, F(s.value.save), 9, fc)])) : Y("", !0)
			], 40, Rs)) : Y("", !0),
			u.value || d.value ? (U(), W("p", pc, F(u.value ? s.value.saving : s.value.saved), 1)) : Y("", !0)
		]));
	}
}), [["styles", [".energy-settings{min-width:0;padding:clamp(16px,2.4cqi,28px)}.energy-settings:has(.energy-configured){padding:12px clamp(14px,2.4cqi,24px)}.energy-settings header,.energy-configured,.energy-row,.energy-actions,.energy-direction{align-items:center;gap:12px;display:flex}.energy-settings header{flex-wrap:wrap;justify-content:space-between}.energy-configured{margin-inline:auto 8px}.energy-settings h2,.energy-settings legend{margin:0;font-size:18px;font-weight:550}.energy-settings p,.setup-guide p{color:var(--sax-muted);margin:10px 0;line-height:1.55}.energy-settings p[role=alert],.setup-guide p[role=alert]{color:var(--error-color,#b92d39)}.energy-configured,.energy-direction{flex-wrap:wrap}.energy-configured span{color:var(--sax-muted)}.energy-settings button,.setup-guide .guide-button{background:var(--sax-surface);min-height:44px;color:var(--sax-green);border:1px solid var(--sax-border);font:inherit;cursor:pointer;border-radius:12px;justify-content:center;align-items:center;gap:6px;padding:8px 14px;font-weight:550;display:inline-flex}.energy-settings .energy-save,.setup-guide .guide-next{background:var(--sax-green);color:var(--sax-surface)}.energy-settings button:disabled,.setup-guide .guide-button:disabled{opacity:.55;cursor:default}.energy-settings button:not(:disabled):hover,.setup-guide .guide-button:not(:disabled):hover{box-shadow:0 0 0 2px var(--sax-green)}.energy-fields{grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(20px,4cqi,52px);display:grid}.energy-settings header+form{margin-top:22px}.energy-settings fieldset{border:0;min-width:0;margin:0;padding:0}.energy-settings legend{margin-bottom:12px;padding:0;display:flex}.energy-settings label{flex:1;gap:6px;min-width:0;display:grid}.energy-settings select{border:1px solid var(--sax-border);width:100%;min-width:0;font:inherit;color:inherit;background:var(--sax-surface);border-radius:10px;min-height:44px;padding:10px}.energy-row,.energy-direction{align-items:end;margin:12px 0}.energy-row button{width:44px;font-size:20px}.energy-direction label:last-child{flex:none;align-items:center;min-height:44px;display:flex}.energy-direction input{width:22px;height:22px}.energy-direction label:first-child{min-width:156px}.energy-actions{border-top:1px solid var(--sax-border);flex-wrap:wrap;justify-content:end;margin-top:18px;padding-top:16px}.energy-box+.energy-box{border-top:1px solid var(--sax-border);padding-top:5px}@container sax-content (width<=740px){.energy-fields{grid-template-columns:minmax(0,1fr)}.energy-configured{flex-basis:100%;order:1;gap:8px 16px;margin:0}}@container sax-content (width<=360px){.energy-settings .energy-edit{padding-inline:8px}}"]]]), hc = ".editor-actions{flex-wrap:nowrap;align-items:center;gap:8px;max-width:100%;display:flex}.editor-actions>button{white-space:nowrap;flex:none}.editor-actions>button:first-child:not(:only-child){background:var(--primary-color,#03a9f4);color:var(--text-primary-color,#fff)}", gc = {}, _c = { class: "editor-actions" };
function vc(e, t) {
	return U(), W("div", _c, [mr(e.$slots, "default")]);
}
var yc = /*#__PURE__*/ Eo(gc, [["render", vc], ["styles", [hc]]]), bc = ["aria-busy"], xc = { class: "entity-control__name" }, Sc = [
	"checked",
	"indeterminate",
	"disabled"
], Cc = { class: "entity-control__description" }, wc = ["hidden"], Tc = { key: 0 }, Ec = { class: "entity-control__input" }, Dc = [
	"checked",
	"indeterminate",
	"disabled",
	"aria-describedby"
], Oc = [
	"value",
	"disabled",
	"aria-describedby"
], kc = {
	key: 0,
	value: "",
	disabled: ""
}, Ac = ["value"], jc = [
	"value",
	"type",
	"min",
	"max",
	"step",
	"disabled",
	"aria-describedby",
	"aria-invalid"
], Mc = ["disabled"], Nc = ["disabled"], Pc = {
	key: 0,
	class: "entity-control__error",
	role: "alert"
}, Fc = {
	key: 1,
	role: "status"
}, Ic = ["aria-labelledby", "aria-describedby"], Lc = ["id"], Rc = ["id"], zc = ["disabled"], Bc = /* @__PURE__ */ B({
	__name: "EntityControl",
	props: {
		domain: { type: String },
		entityKey: { type: String },
		label: { type: String },
		confirmSwitch: { type: Boolean },
		hideConfirmedLabel: { type: Boolean },
		monthTile: { type: Boolean },
		timeUnit: { type: Boolean }
	},
	emits: ["applied"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = In(Ss), a = X(() => i?.entity(n.domain, n.entityKey)), o = qn(), s = `sax-control-${o}`, c = `sax-status-${o}`, l = `sax-value-${o}`, u = /* @__PURE__ */ I(""), d = /* @__PURE__ */ I(), f = /* @__PURE__ */ I(), p = /* @__PURE__ */ Jt(null), m = X(() => a.value?.state?.state ?? ""), h = X(() => a.value?.state?.attributes ?? {}), g = X(() => {
			let e = h.value.options;
			return Array.isArray(e) ? e.filter((e) => typeof e == "string") : [];
		}), _ = X(() => i?.language.value ?? "en"), v = X(() => n.domain === "switch" ? c : `${l} ${c}`), y = X(() => {
			let e = a.value?.displayValue;
			return n.timeUnit && n.domain === "time" && _.value === "de" && a.value?.available && /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/.test(m.value) ? `${e} Uhr` : e;
		}), b = X(() => _.value === "de" ? {
			apply: "Übernehmen",
			confirmed: "Bestätigter Wert",
			disconnected: "Keine Verbindung zu Home Assistant",
			unavailable: "Nicht verfügbar",
			readOnly: "Keine Berechtigung zum Ändern",
			pending: "Änderung wird an Home Assistant gesendet …",
			cancel: "Abbrechen",
			confirmationTitle: p.value?.desired ? "Speicher einschalten?" : "Speicher ausschalten?",
			confirmationQuestion: p.value?.desired ? "Möchten Sie den Speicher wirklich einschalten?" : "Möchten Sie den Speicher wirklich ausschalten?"
		} : {
			apply: "Apply",
			confirmed: "Confirmed value",
			disconnected: "Disconnected from Home Assistant",
			unavailable: "Unavailable",
			readOnly: "You do not have permission to change this setting",
			pending: "Sending change to Home Assistant …",
			cancel: "Cancel",
			confirmationTitle: p.value?.desired ? "Turn on the battery?" : "Turn off the battery?",
			confirmationQuestion: p.value?.desired ? "Do you really want to turn on the battery?" : "Do you really want to turn off the battery?"
		}), x = X(() => !a.value?.canControl || a.value.pending || n.monthTile && m.value !== "on" && m.value !== "off"), S = X(() => i?.connected.value ? !a.value?.available || n.monthTile && m.value !== "on" && m.value !== "off" ? b.value.unavailable : a.value.metadata.can_control ? a.value.pending ? b.value.pending : "" : b.value.readOnly : b.value.disconnected);
		function C(e) {
			return a.value?.available ? n.domain === "time" ? w(e) : e : "";
		}
		function w(e) {
			return /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/.test(e) ? e.slice(0, 5) : "";
		}
		function T(e) {
			let t = e.target;
			u.value = n.domain === "time" ? w(t.value) : t.value, n.domain === "time" && (t.value = u.value);
		}
		z([() => a.value?.metadata.entity_id, () => m.value], ([, e]) => {
			u.value = C(e);
		}, { immediate: !0 });
		function E(e) {
			let t = h.value[e];
			return typeof t == "number" && Number.isFinite(t) ? t : void 0;
		}
		function D(e) {
			return a.value?.metadata.states[e] ?? e;
		}
		function O() {
			a.value?.pending || (u.value = C(m.value), f.value && (f.value.value = u.value), i?.clearControlError(n.domain, n.entityKey));
		}
		async function k() {
			x.value || !i || n.domain !== "number" && n.domain !== "time" || await i.perform(n.domain, n.entityKey, n.domain === "time" && u.value ? `${u.value}:00` : u.value) && r("applied");
		}
		function A() {
			p.value = null, d.value?.open && d.value.close();
		}
		function j() {
			d.value?.open || (p.value = null);
		}
		z([
			() => a.value?.metadata.entity_id,
			m,
			x,
			() => n.domain,
			() => n.entityKey,
			() => n.confirmSwitch
		], A, { flush: "sync" }), ur(A);
		async function M() {
			let e = p.value;
			A(), e && !x.value && i && e.entityId === a.value?.metadata.entity_id && e.sourceState === m.value && e.domain === n.domain && e.key === n.entityKey && await i.perform(n.domain, n.entityKey, e.desired);
		}
		async function N(e) {
			let t = e.target, r = t.checked;
			if (t.checked = m.value === "on", !x.value && i) {
				if (n.confirmSwitch && a.value) {
					let e = {
						entityId: a.value.metadata.entity_id,
						domain: n.domain,
						key: n.entityKey,
						sourceState: m.value,
						desired: r
					};
					p.value = e, await xn(), p.value === e && !x.value && d.value?.showModal();
					return;
				}
				await i.perform(n.domain, n.entityKey, r);
			}
		}
		async function ee(e) {
			let t = e.target, r = t.value;
			t.value = m.value, !x.value && i && await i.perform(n.domain, n.entityKey, r);
		}
		return (t, n) => a.value ? (U(), W("form", {
			key: 0,
			class: de(["entity-control", {
				"entity-control--month": e.monthTile,
				"entity-control--selected": e.monthTile && a.value.available && m.value === "on"
			}]),
			"aria-busy": a.value.pending,
			onSubmit: po(k, ["prevent"])
		}, [
			e.monthTile && e.domain === "switch" ? (U(), W("label", {
				key: 0,
				for: s,
				class: "entity-control__switch-target entity-control__month-target"
			}, [K("span", xc, F(e.label ?? a.value.name), 1), K("input", {
				id: s,
				type: "checkbox",
				role: "switch",
				checked: a.value.available && m.value === "on",
				indeterminate: !a.value.available || m.value !== "on" && m.value !== "off",
				disabled: x.value,
				"aria-describedby": c,
				onChange: N
			}, null, 40, Sc)])) : (U(), W(H, { key: 1 }, [K("div", Cc, [K("label", {
				for: s,
				class: "entity-control__name"
			}, F(e.label ?? a.value.name), 1), e.domain === "switch" ? Y("", !0) : (U(), W("p", {
				key: 0,
				id: l,
				class: "entity-control__value",
				hidden: e.entityKey === "grid_serving_forecast_threshold" && a.value.available && !a.value.pending && !a.value.error && u.value === m.value
			}, [e.hideConfirmedLabel ? Y("", !0) : (U(), W("span", Tc, F(b.value.confirmed) + ":", 1)), J(" " + F(y.value), 1)], 8, wc))]), K("div", Ec, [e.domain === "switch" ? (U(), W("label", {
				key: 0,
				for: s,
				class: "entity-control__switch-target"
			}, [K("input", {
				id: s,
				type: "checkbox",
				role: "switch",
				checked: m.value === "on",
				indeterminate: !a.value.available || m.value !== "off" && m.value !== "on",
				disabled: x.value,
				"aria-describedby": v.value,
				onChange: N
			}, null, 40, Dc)])) : e.domain === "select" ? (U(), W("select", {
				key: 1,
				id: s,
				value: a.value.available ? m.value : "",
				disabled: x.value,
				"aria-describedby": v.value,
				onChange: ee
			}, [a.value.available ? Y("", !0) : (U(), W("option", kc, F(b.value.unavailable), 1)), (U(!0), W(H, null, V(g.value, (e) => (U(), W("option", {
				key: e,
				value: e
			}, F(D(e)), 9, Ac))), 128))], 40, Oc)) : (U(), W(H, { key: 2 }, [K("input", {
				ref_key: "draftInput",
				ref: f,
				id: s,
				value: u.value,
				type: e.domain === "number" ? "number" : "time",
				min: e.domain === "number" ? E("min") : void 0,
				max: e.domain === "number" ? E("max") : void 0,
				step: e.domain === "number" ? E("step") : 60,
				disabled: x.value,
				"aria-describedby": v.value,
				"aria-invalid": !!a.value.error,
				required: "",
				onInput: T,
				onInvalid: po(k, ["prevent"])
			}, null, 40, jc), q(yc, null, {
				default: Nn(() => [K("button", {
					type: "submit",
					disabled: x.value || e.domain === "time" && u.value === ""
				}, F(b.value.apply), 9, Mc), K("button", {
					type: "button",
					disabled: a.value.pending,
					onClick: O
				}, F(b.value.cancel), 9, Nc)]),
				_: 1
			})], 64))])], 64)),
			K("div", {
				id: c,
				class: "entity-control__feedback"
			}, [a.value.error ? (U(), W("p", Pc, F(a.value.error), 1)) : S.value ? (U(), W("p", Fc, F(S.value), 1)) : Y("", !0)]),
			e.confirmSwitch ? (U(), W("dialog", {
				key: 2,
				ref_key: "dialog",
				ref: d,
				class: "entity-control__confirmation",
				"aria-labelledby": `${L(o)}-confirmation-title`,
				"aria-describedby": `${L(o)}-confirmation-question`,
				onCancel: po(A, ["prevent"]),
				onClose: j
			}, [
				K("h3", { id: `${L(o)}-confirmation-title` }, F(b.value.confirmationTitle), 9, Lc),
				K("p", { id: `${L(o)}-confirmation-question` }, F(b.value.confirmationQuestion), 9, Rc),
				q(yc, { class: "entity-control__confirmation-actions" }, {
					default: Nn(() => [K("button", {
						type: "button",
						disabled: x.value || !p.value,
						onClick: M
					}, F(b.value.apply), 9, zc), K("button", {
						type: "button",
						autofocus: "",
						onClick: A
					}, F(b.value.cancel), 1)]),
					_: 1
				})
			], 40, Ic)) : Y("", !0)
		], 42, bc)) : Y("", !0);
	}
});
//#endregion
//#region src/time.ts
function Vc(e) {
	if (typeof e != "string" || !/^\d{4}-\d{2}-\d{2}T.+(?:Z|[+-]\d{2}:\d{2})$/.test(e)) return null;
	let t = Date.parse(e);
	return Number.isFinite(t) ? t : null;
}
function Hc(e) {
	let t = e.trim(), n = /^\d{4}$/.test(t) ? `${t.slice(0, 2)}:${t.slice(2)}` : t;
	return $(n) === null ? e : n;
}
function $(e) {
	if (!/^([01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/.test(e)) return null;
	let [t, n, r = 0] = e.split(":").map(Number);
	return t * 3600 + n * 60 + r;
}
function Uc(e) {
	return !e || $(e) === null ? null : e.endsWith(":00") && e.length === 8 ? e.slice(0, 5) : e;
}
function Wc(e) {
	let t = [];
	e.forEach(({ start: e, end: n }, r) => {
		e !== null && n !== null && e !== n && (e < n ? t.push({
			start: e,
			end: n,
			index: r
		}) : (t.push({
			start: e,
			end: 86400,
			index: r
		}), n > 0 && t.push({
			start: 0,
			end: n,
			index: r
		})));
	});
	let n = /* @__PURE__ */ new Set(), r;
	for (let e of t.sort((e, t) => e.start - t.start)) r && e.start < r.end && (n.add(r.index), n.add(e.index)), (!r || e.end > r.end) && (r = e);
	return n;
}
//#endregion
//#region src/components/TimeWindowControl.vue?vue&type=script&setup=true&lang.ts
var Gc = ["aria-busy"], Kc = { class: "time-window-control__inputs" }, qc = ["for"], Jc = [
	"id",
	"name",
	"value",
	"disabled",
	"aria-invalid",
	"aria-describedby",
	"onInput",
	"onChange",
	"onBlur"
], Yc = ["disabled"], Xc = ["disabled"], Zc = ["id"], Qc = ["id"], $c = ["aria-label"], el = [
	"disabled",
	"aria-label",
	"aria-valuenow",
	"aria-valuetext",
	"aria-describedby",
	"onKeydown",
	"onPointerdown"
], tl = {
	class: "time-window-control__marker-label",
	"aria-hidden": "true"
}, nl = { class: "time-window-control__duration" }, rl = ["id"], il = ["id"], al = {
	key: 0,
	class: "time-window-control__error",
	role: "alert"
}, ol = {
	key: 1,
	role: "status"
}, sl = /*#__PURE__*/ Eo(/* @__PURE__ */ B({
	__name: "TimeWindowControl",
	props: { kind: { type: String } },
	setup(e, { expose: t }) {
		let n = e, r = In(Ss), i = X(() => r?.entity("time", `${n.kind}_start`)), a = X(() => r?.entity("time", `${n.kind}_end`)), o = `sax-window-${qn()}`, s = X(() => r?.language.value ?? "en"), c = X(() => s.value === "de" ? {
			start: "Start",
			end: "Ende",
			unit: "Uhr",
			apply: "Übernehmen",
			cancel: "Abbrechen",
			confirmed: "Bestätigt",
			draft: "Entwurf",
			duration: "Dauer",
			nextDay: "Ende am Folgetag",
			empty: "Leeres Zeitfenster",
			hour: "Std.",
			minute: "Min.",
			second: "Sek.",
			pending: "Änderung wird an Home Assistant gesendet …",
			awaiting: "Übermittelt · Bestätigung durch Home Assistant ausstehend",
			unavailable: "Zeitfenster nicht verfügbar",
			missingValue: "Nicht verfügbar",
			incompatible: "Zeitfenster kann derzeit nicht gemeinsam geändert werden.",
			readOnly: "Keine Berechtigung zum Ändern",
			disconnected: "Keine Verbindung zu Home Assistant",
			changed: "Zeitfenster durch Home Assistant aktualisiert. Der Entwurf wurde verworfen.",
			invalid: "Bitte eine vollständige, gültige Uhrzeit eingeben (z. B. 12:30).",
			timeHint: "Uhrzeiten im 24-Stunden-Format eingeben: 12:30 oder 1230.",
			help: "Marken ziehen oder Uhrzeit eingeben. Pfeiltasten ändern um eine Minute, Bild auf und Bild ab um 15 Minuten. Pos1 und Ende wählen Tagesanfang und Tagesende.",
			startMarker: "Startmarke",
			endMarker: "Endmarke",
			timeline: "Zeitfenster auf einer 24-Stunden-Leiste"
		} : {
			start: "Start",
			end: "End",
			unit: "",
			apply: "Apply",
			cancel: "Cancel",
			confirmed: "Confirmed",
			draft: "Draft",
			duration: "Duration",
			nextDay: "Ends the next day",
			empty: "Empty time window",
			hour: "hr",
			minute: "min",
			second: "sec",
			pending: "Sending change to Home Assistant …",
			awaiting: "Sent · awaiting confirmation from Home Assistant",
			unavailable: "Time window unavailable",
			missingValue: "Unavailable",
			incompatible: "This time window cannot currently be changed as a pair.",
			readOnly: "You do not have permission to change this setting",
			disconnected: "Disconnected from Home Assistant",
			changed: "Time window updated by Home Assistant. The draft was discarded.",
			invalid: "Enter a complete, valid time (e.g. 12:30).",
			timeHint: "Enter times in 24-hour format: 12:30 or 1230.",
			help: "Drag the markers or enter a time. Arrow keys change by one minute; Page Up and Page Down by 15 minutes. Home and End select the beginning and end of the day.",
			startMarker: "Start marker",
			endMarker: "End marker",
			timeline: "Time window on a 24-hour timeline"
		}), l = /* @__PURE__ */ I(""), u = /* @__PURE__ */ I(""), d = /* @__PURE__ */ I(!1), f = /* @__PURE__ */ I(), p = /* @__PURE__ */ I(), m = /* @__PURE__ */ I(null), h = /* @__PURE__ */ I(!1), g = /* @__PURE__ */ I(!1), _ = /* @__PURE__ */ I(!1), v = 0, y = null;
		function b(e) {
			let t = (e) => String(e).padStart(2, "0");
			return `${t(Math.floor(e / 3600))}:${t(Math.floor(e / 60) % 60)}:${t(e % 60)}`;
		}
		function x(e) {
			let t = $(e);
			if (t === null) return "—";
			let n = b(t);
			return t % 60 ? n : n.slice(0, 5);
		}
		function S(e) {
			return $(e) === null ? "" : e.slice(0, 5);
		}
		let C = X(() => i.value?.state?.state ?? ""), w = X(() => a.value?.state?.state ?? ""), T = X(() => !!i.value?.available && !!a.value?.available && $(C.value) !== null && $(w.value) !== null), E = X(() => typeof i.value?.metadata.device_id == "string" && i.value.metadata.device_id.length > 0 && i.value.metadata.device_id === a.value?.metadata.device_id), D = X(() => T.value ? `${x(C.value)} – ${x(w.value)}${c.value.unit ? ` ${c.value.unit}` : ""}` : [i.value, a.value].map((e) => e?.available && $(e.state?.state ?? "") !== null ? `${x(e.state.state)}${c.value.unit ? ` ${c.value.unit}` : ""}` : c.value.missingValue).join(" – ")), O = X(() => $(l.value) !== null && $(u.value) !== null), k = X(() => d.value && ($(l.value) !== $(C.value) || $(u.value) !== $(w.value))), A = X(() => h.value || !!i.value?.pending || !!a.value?.pending), j = X(() => !r?.ready.value || !r.connected.value || !T.value || !E.value || !i.value?.canControl || !a.value?.canControl || A.value), M = X(() => m.value ? `${P.value.find((e) => e.key === m.value).name}: ${c.value.invalid}` : i.value?.error || a.value?.error), N = X(() => r?.connected.value ? T.value ? E.value ? !i.value?.canControl || !a.value?.canControl ? c.value.readOnly : A.value ? c.value.pending : g.value ? c.value.awaiting : _.value ? c.value.changed : "" : c.value.incompatible : c.value.unavailable : c.value.disconnected), ee = X(() => d.value || !T.value ? l.value : C.value), te = X(() => d.value || !T.value ? u.value : w.value), ne = X(() => {
			let e = $(ee.value), t = $(te.value);
			if (e === null || t === null) return "—";
			let n = (t - e + 86400) % 86400;
			if (!n) return c.value.empty;
			let r = Math.floor(n / 3600), i = Math.floor(n / 60) % 60, a = n % 60;
			return [
				r && `${r} ${c.value.hour}`,
				i && `${i} ${c.value.minute}`,
				a && `${a} ${c.value.second}`,
				t < e && c.value.nextDay
			].filter(Boolean).join(" · ");
		}), re = X(() => {
			let e = $(ee.value), t = $(te.value);
			return e === null || t === null || e === t ? [] : (t > e ? [[e, t]] : [[e, 86400], [0, t]]).filter(([e, t]) => e !== t).map(([e, t]) => ({
				left: `${e / 864}%`,
				width: `${(t - e) / 864}%`
			}));
		}), P = X(() => [{
			key: "start",
			value: l.value,
			name: i.value?.name || c.value.start,
			shortName: c.value.start,
			marker: c.value.startMarker
		}, {
			key: "end",
			value: u.value,
			name: a.value?.name || c.value.end,
			shortName: c.value.end,
			marker: c.value.endMarker
		}]);
		function ie() {
			let e = y;
			y = null, e?.target.hasPointerCapture?.(e.pointerId) && e.target.releasePointerCapture(e.pointerId);
		}
		z([
			() => i.value?.metadata.entity_id,
			() => a.value?.metadata.entity_id,
			C,
			w,
			T,
			E,
			() => i.value?.metadata.device_id,
			() => a.value?.metadata.device_id,
			() => n.kind
		], (e, t) => {
			let n = typeof t?.[2] == "string" ? t[2] : "", r = typeof t?.[3] == "string" ? t[3] : "", i = d.value && ($(l.value) !== $(n) || $(u.value) !== $(r)), a = A.value || g.value;
			v += 1, ie(), h.value = !1, g.value = !1, d.value = !1, m.value = null, _.value = !!t?.length && i && !a && T.value, l.value = T.value ? S(C.value) : "", u.value = T.value ? S(w.value) : "";
		}, {
			immediate: !0,
			flush: "sync"
		}), z(j, (e) => {
			e && ie();
		}, { flush: "sync" }), ur(ie);
		function ae(e, t) {
			j.value || (e === "start" ? l.value = t : u.value = t, m.value === e && (m.value = null), d.value = !0, g.value = !1, _.value = !1);
		}
		function se(e, t) {
			let n = t.target;
			ae(e, n.value);
		}
		function ce(e) {
			let t = Hc(e);
			return $(t) === null ? e : S(t);
		}
		function le(e) {
			let t = ["start", "end"].map((e) => ({
				boundary: e,
				input: p.value?.querySelector(`[name="${e}"]`)
			}));
			for (let { boundary: n, input: r } of t) {
				if (!r) continue;
				let t = n === "start" ? l.value : u.value, i = !e || n === e ? ce(r.value) : r.value;
				(r.value !== t || i !== t) && ae(n, i), r.value = i;
			}
		}
		function ue(e) {
			j.value || le(e);
		}
		function fe(e, t) {
			if (j.value) return;
			let n = $(e === "start" ? l.value : u.value);
			if (n === null) return;
			let r = {
				ArrowRight: 60,
				ArrowUp: 60,
				ArrowLeft: -60,
				ArrowDown: -60,
				PageUp: 900,
				PageDown: -900
			};
			(t.key in r || t.key === "Home" || t.key === "End") && (t.preventDefault(), ae(e, S(b(t.key === "Home" ? 0 : t.key === "End" ? 86340 : Math.max(0, Math.min(86340, Math.floor(n / 60) * 60 + r[t.key]))))));
		}
		function pe(e) {
			if (!y || y.pointerId !== e.pointerId || j.value || !f.value) return;
			let t = f.value.getBoundingClientRect();
			if (t.width <= 0 || !y.moved && e.clientX === y.originX) return;
			let n = Math.max(0, Math.min(1439, Math.round(y.originSeconds / 60 + (e.clientX - y.originX) / t.width * 1440)));
			y.moved = !0, ae(y.boundary, b(n * 60).slice(0, 5));
		}
		function me(e, t) {
			if (j.value || !O.value || t.button !== 0 || t.isPrimary === !1) return;
			let n = t.currentTarget;
			n.focus(), y = {
				boundary: e,
				pointerId: t.pointerId,
				target: n,
				moved: !1,
				originX: t.clientX,
				originSeconds: $(e === "start" ? l.value : u.value)
			}, n.setPointerCapture?.(t.pointerId), t.preventDefault();
		}
		function he(e) {
			y?.pointerId === e.pointerId && (y.moved && pe(e), ie());
		}
		function ge() {
			if (!A.value) {
				ie(), d.value = !1, m.value = null, _.value = !1, l.value = T.value ? S(C.value) : "", u.value = T.value ? S(w.value) : "";
				for (let e of P.value) {
					let t = p.value?.querySelector(`[name="${e.key}"]`);
					t && (t.value = e.value), r?.clearControlError("time", `${n.kind}_${e.key}`);
				}
			}
		}
		async function _e() {
			if (!r || j.value) return;
			if (le(), m.value = $(l.value) === null ? "start" : $(u.value) === null ? "end" : null, m.value) {
				p.value?.querySelector(`[name="${m.value}"]`)?.focus();
				return;
			}
			if (!k.value) return;
			let e = v;
			h.value = !0, _.value = !1;
			let t = await r.performTimeWindow(n.kind, `${l.value}:00`, `${u.value}:00`);
			e === v && (h.value = !1, g.value = t && k.value);
		}
		return t({ busy: X(() => A.value || k.value) }), (e, t) => i.value || a.value ? (U(), W("form", {
			key: 0,
			ref_key: "form",
			ref: p,
			class: "time-window-control",
			"aria-busy": A.value,
			onSubmit: po(_e, ["prevent"])
		}, [
			K("div", Kc, [(U(!0), W(H, null, V(P.value, (e) => (U(), W("label", {
				key: e.key,
				for: `${o}-${e.key}`,
				class: "time-window-control__field"
			}, [K("span", null, [J(F(e.name), 1), c.value.unit ? (U(), W(H, { key: 0 }, [J(" (" + F(c.value.unit) + ")", 1)], 64)) : Y("", !0)]), K("input", {
				id: `${o}-${e.key}`,
				name: e.key,
				type: "text",
				inputmode: "numeric",
				autocomplete: "off",
				placeholder: "HH:MM",
				value: e.value,
				disabled: j.value,
				"aria-invalid": m.value === e.key,
				"aria-describedby": `${o}-time-hint ${o}-confirmed ${o}-status`,
				onInput: (t) => se(e.key, t),
				onChange: (t) => ue(e.key),
				onBlur: (t) => ue(e.key)
			}, null, 40, Jc)], 8, qc))), 128)), q(yc, null, {
				default: Nn(() => [K("button", {
					class: "time-window-control__apply",
					type: "submit",
					disabled: j.value
				}, F(c.value.apply), 9, Yc), K("button", {
					class: "time-window-control__cancel",
					type: "button",
					disabled: A.value,
					onClick: ge
				}, F(c.value.cancel), 9, Xc)]),
				_: 1
			})]),
			K("p", {
				id: `${o}-time-hint`,
				class: "time-window-control__hint"
			}, F(c.value.timeHint), 9, Zc),
			K("p", {
				id: `${o}-confirmed`,
				class: de(["time-window-control__confirmed", { "time-window-control__sr-only": T.value && !k.value && !A.value && !g.value && !D.value.match(/:\d\d:\d\d/) }])
			}, F(c.value.confirmed) + ": " + F(D.value), 11, Qc),
			K("div", {
				class: "time-window-control__timeline",
				"aria-label": c.value.timeline,
				role: "group"
			}, [K("div", {
				ref_key: "rail",
				ref: f,
				class: de(["time-window-control__rail", { "time-window-control__rail--draft": k.value }])
			}, [(U(!0), W(H, null, V(re.value, (e, t) => (U(), W("span", {
				key: t,
				class: "time-window-control__segment",
				style: oe(e)
			}, null, 4))), 128))], 2), (U(!0), W(H, null, V(P.value, (e) => (U(), W("button", {
				key: e.key,
				type: "button",
				role: "slider",
				class: de(["time-window-control__handle", `time-window-control__handle--${e.key}`]),
				style: oe({ left: `${(L($)(e.value) ?? 0) / 864}%` }),
				disabled: j.value || !O.value,
				"aria-label": e.marker,
				"aria-valuemin": "0",
				"aria-valuemax": "86340",
				"aria-valuenow": L($)(e.value) ?? 0,
				"aria-valuetext": `${x(e.value)}${c.value.unit ? ` ${c.value.unit}` : ""}`,
				"aria-describedby": `${o}-help ${o}-confirmed`,
				"aria-orientation": "horizontal",
				onKeydown: (t) => fe(e.key, t),
				onPointerdown: (t) => me(e.key, t),
				onPointermove: pe,
				onPointerup: he,
				onPointercancel: ie,
				onLostpointercapture: ie
			}, [K("span", tl, F(e.shortName), 1), t[0] ||= K("span", {
				class: "time-window-control__marker-dot",
				"aria-hidden": "true"
			}, null, -1)], 46, el))), 128))], 8, $c),
			t[1] ||= K("div", {
				class: "time-window-control__ticks",
				"aria-hidden": "true"
			}, [
				K("span", null, "00"),
				K("span", null, "06"),
				K("span", null, "12"),
				K("span", null, "18"),
				K("span", null, "24")
			], -1),
			K("p", nl, [K("span", null, F(k.value ? c.value.draft : c.value.duration) + ":", 1), J(" " + F(ne.value), 1)]),
			K("p", {
				id: `${o}-help`,
				class: "time-window-control__sr-only"
			}, F(c.value.help), 9, rl),
			K("div", {
				id: `${o}-status`,
				class: "time-window-control__feedback"
			}, [M.value ? (U(), W("p", al, F(M.value), 1)) : N.value ? (U(), W("p", ol, F(N.value), 1)) : Y("", !0)], 8, il)
		], 40, Gc)) : Y("", !0);
	}
}), [["styles", [".time-window-control{min-width:0;color:var(--primary-text-color,#212121)}.time-window-control__inputs{flex-wrap:wrap;align-items:end;gap:10px;display:flex}.time-window-control__field{flex:136px;gap:5px;min-width:0;font-size:14px;display:grid}.time-window-control__field input,.time-window-control__apply,.time-window-control__cancel{box-sizing:border-box;border:1px solid var(--divider-color,#767676);min-width:0;max-width:100%;min-height:44px;color:inherit;background:var(--card-background-color,#fff);font:inherit;border-radius:6px;padding:8px 10px;font-size:16px}.time-window-control__field input{width:100%}.time-window-control__apply,.time-window-control__cancel{border-color:var(--primary-color,#03a9f4);cursor:pointer;flex:none;padding-inline:7px}.time-window-control__hint,.time-window-control__confirmed,.time-window-control__duration{color:var(--secondary-text-color,#666);overflow-wrap:anywhere;margin:9px 0 0;font-size:14px;line-height:1.5}.time-window-control__timeline{height:94px;margin:6px 22px 0;position:relative}.time-window-control__rail{background:var(--divider-color,#ddd);border-radius:3px;height:6px;position:absolute;top:44px;left:0;right:0;overflow:hidden}.time-window-control__segment{background:var(--primary-color,#03a9f4);height:100%;position:absolute}.time-window-control__rail--draft .time-window-control__segment{background-image:repeating-linear-gradient(135deg,#0000 0 5px,#ffffff3d 5px 8px)}.time-window-control__handle{width:44px;height:44px;min-height:0;color:inherit;font:inherit;cursor:ew-resize;touch-action:none;background:0 0;border:0;border-radius:6px;padding:0;display:block;position:absolute;transform:translate(-50%)}.time-window-control__handle--start{top:0}.time-window-control__handle--end{top:50px}.time-window-control__marker-label{white-space:nowrap;width:max-content;font-size:12px;line-height:16px;position:absolute;left:50%;transform:translate(-50%)}.time-window-control__handle--start .time-window-control__marker-label{top:0}.time-window-control__handle--end .time-window-control__marker-label{bottom:0}.time-window-control__marker-dot{box-sizing:border-box;border:2px solid var(--primary-color,#03a9f4);background:var(--card-background-color,#fff);border-radius:50%;width:18px;height:18px;position:absolute;left:13px}.time-window-control__handle--start .time-window-control__marker-dot{bottom:3px}.time-window-control__handle--end .time-window-control__marker-dot{top:3px}.time-window-control__marker-dot:after{content:\"\";background:var(--primary-color,#03a9f4);width:2px;height:6px;position:absolute;left:6px}.time-window-control__handle--start .time-window-control__marker-dot:after{top:14px}.time-window-control__handle--end .time-window-control__marker-dot:after{bottom:14px}.time-window-control__ticks{height:18px;color:var(--secondary-text-color,#666);margin:0 22px;font-size:12px;position:relative}.time-window-control__ticks span{white-space:nowrap;position:absolute;left:0}.time-window-control__ticks span:nth-child(2){left:25%;transform:translate(-50%)}.time-window-control__ticks span:nth-child(3){left:50%;transform:translate(-50%)}.time-window-control__ticks span:nth-child(4){left:75%;transform:translate(-50%)}.time-window-control__ticks span:last-child{left:auto;right:0}.time-window-control :disabled{opacity:.6;cursor:not-allowed}.time-window-control input:focus-visible,.time-window-control button:focus-visible{outline:2px solid var(--primary-color,#03a9f4);outline-offset:2px}.time-window-control__feedback{color:var(--secondary-text-color,#666);overflow-wrap:anywhere;margin-top:6px;font-size:14px;line-height:1.5}.time-window-control__feedback:empty{display:none}.time-window-control__feedback p{margin:0}.time-window-control__error{color:var(--error-color,#b71c1c)}.time-window-control__sr-only{clip-path:inset(50%);white-space:nowrap;border:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}"]]]), cl = ["aria-labelledby"], ll = { class: "status-card__header" }, ul = ["id"], dl = { class: "status-card__body" }, fl = { class: "status-card__reading" }, pl = {
	class: "status-card__art",
	"aria-hidden": "true"
}, ml = {
	key: 0,
	class: "status-card__facts"
}, hl = /*#__PURE__*/ Eo(/* @__PURE__ */ B({
	__name: "StatusCard",
	props: {
		icon: { type: String },
		title: { type: String }
	},
	setup(e) {
		let t = qn();
		return (n, r) => (U(), W("section", {
			class: de(["sax-card status-card", "status-card--" + e.icon]),
			"aria-labelledby": L(t)
		}, [
			K("div", ll, [K("h2", {
				id: L(t),
				class: "card-heading"
			}, [q(Z, { name: e.icon === "battery" ? "plug" : e.icon === "balance" ? "savings" : e.icon }, null, 8, ["name"]), J(F(e.title), 1)], 8, ul), mr(n.$slots, "control")]),
			K("div", dl, [K("div", fl, [mr(n.$slots, "default")]), K("span", pl, [q(Z, { name: e.icon }, null, 8, ["name"])])]),
			n.$slots.facts ? (U(), W("div", ml, [mr(n.$slots, "facts")])) : Y("", !0)
		], 10, cl));
	}
}), [["styles", [".status-layout,.status-stack{font-variant-numeric:tabular-nums;gap:16px;min-width:0;display:grid}.status-stack{grid-template-rows:1fr auto}@container sax-content (width>=860px){.status-layout:has(>:nth-child(2)){grid-template-columns:minmax(0,1.21fr) minmax(0,1fr)}}.status-card{--tone:var(--sax-green,#006e5c);--glow:#01bca0;--art:#3de0b0, #008875 53%, #07595a;--inset:clamp(16px, 4.5cqw, 32px);isolation:isolate;border-color:color-mix(in srgb, var(--tone) 24%, var(--sax-surface,#fff));background-color:var(--sax-surface,#fff);background-image:linear-gradient(112deg, color-mix(in srgb, var(--glow) 4%, var(--sax-surface,#fff)), color-mix(in srgb, var(--glow) 15%, var(--sax-surface,#fff)));flex-direction:column;display:flex;position:relative;overflow:hidden;container:status/inline-size}.status-card--tariff{--glow:#9167fe;--tone:color-mix(in srgb, #9167fe 65%, var(--primary-text-color,#152e32));--art:#c7bcff, #8c76ee 53%, #533ba5}.status-card--sun{--glow:#ffa628;--tone:color-mix(in srgb, #df7900 60%, var(--primary-text-color,#152e32));--art:#ffdc76, #efa126 53%, #b15c12}.status-card:before{content:\"\";z-index:-1;background:repeating-linear-gradient(28deg, transparent 0 23px, var(--tone) 23px 24px), repeating-linear-gradient(152deg, transparent 0 23px, var(--tone) 23px 24px);opacity:.09;position:absolute;inset:0;-webkit-mask-image:radial-gradient(at 93% 25%,#000,#0000 63%);mask-image:radial-gradient(at 93% 25%,#000,#0000 63%)}.status-card__header,.status-card__body,.status-link{justify-content:space-between;align-items:center;gap:12px;display:flex}.status-card__header{padding:var(--inset) var(--inset) 0;flex-wrap:wrap}.status-card__header h2{min-height:44px;margin:0;font-size:18px}.status-card__header svg{color:var(--tone)}.status-card__body{padding:clamp(22px, 6cqw, 48px) var(--inset);flex:auto}.status-card__reading{overflow-wrap:anywhere;flex:auto;min-width:0;line-height:1.45}.status-card__reading p{margin:8px 0 0}.status-metric{letter-spacing:-.05em;text-wrap:balance;font-size:clamp(28px,8cqw,56px);font-weight:600;line-height:1.15;display:block}.status-message{letter-spacing:-.025em;text-wrap:balance;font-size:clamp(21px,5.1cqw,34px);font-weight:550;line-height:1.24}.status-caption{color:var(--tone);align-items:center;gap:7px;margin-top:12px;font-size:16px;font-weight:500;line-height:1.45;display:flex}.status-card__art{aspect-ratio:1;color:#fff;background:linear-gradient(150deg, var(--art));width:clamp(54px,16cqw,106px);box-shadow:inset 1px 1.5px 2px #ffffffd0, inset -2px -3px 5px #0001, 2px 3px 0 var(--glow), 3px 6px 0 var(--tone), 6px 16px 21px color-mix(in srgb, var(--tone) 22%, transparent);border-radius:27%;flex:none;place-items:center;margin:0 6px 6px 0;display:grid;position:relative;transform:rotate(9deg)skewY(-2deg)}.status-card__art:before{content:\"\";background:linear-gradient(148deg,#fff3,#0000 49%);border:1px solid #fff4;border-radius:25%;position:absolute;inset:6%}.status-card__art svg{filter:drop-shadow(0 1px 1px #0002);width:60%;height:60%}.status-card__facts{background:color-mix(in srgb, var(--sax-surface,#fff) 42%, transparent);border-top:1px solid color-mix(in srgb, var(--tone) 17%, transparent);padding:18px var(--inset);flex-wrap:wrap;align-items:stretch;gap:12px 0;display:flex}.status-fact{min-width:0;color:var(--sax-muted,#556b70);flex-direction:column;flex:1;justify-content:flex-start;gap:5px;padding-right:14px;line-height:1.4;display:flex}.status-fact+.status-fact{border-left:1px solid color-mix(in srgb, var(--tone) 17%, transparent);padding:0 0 0 18px}.status-fact strong,.status-fact .entity-value__state{color:var(--primary-text-color,#152e32);letter-spacing:-.025em;font-size:clamp(17px,4cqw,24px);font-weight:550}.status-link{min-height:76px;color:inherit;padding:16px 20px;font-size:16px;font-weight:550;text-decoration:none}.status-link:hover{border-color:var(--sax-green)}.status-link>span{flex:1;min-width:0}.status-link small{color:var(--sax-muted);margin-bottom:4px;font-size:14px;font-weight:400;display:block}.status-link strong{letter-spacing:-.02em;font-size:21px;font-weight:550}.status-link>svg:last-child{color:var(--sax-muted)}:is(.status-card,.rule-footer,.consumption-settings) .status-switch{align-items:center;gap:8px;min-height:44px;margin:0;padding:0;font-weight:550;display:flex}.status-switch .entity-control__description{flex:auto}.status-switch .entity-control__feedback:empty{display:none}:is(.status-card,.rule-footer,.consumption-settings) .status-switch input[type=checkbox]{appearance:none;background:var(--sax-muted,#556b70);cursor:pointer;border:0;border-radius:18px;flex:none;width:44px;height:26px;min-height:26px;margin:0;padding:0;position:relative}:is(.status-card,.rule-footer,.consumption-settings) .status-switch input:checked{background:#007460}:is(.status-card,.rule-footer,.consumption-settings) .status-switch input:disabled{opacity:.65;cursor:default}.status-switch input:after{content:\"\";background:#fff;border-radius:50%;width:20px;height:20px;position:absolute;top:3px;left:3px;box-shadow:0 1px 3px #0002}.status-switch input:checked:after{transform:translate(18px)}.status-switch input:indeterminate:after{transform:translate(9px)}@media (forced-colors:active){:is(.status-card,.rule-footer) .status-switch input[type=checkbox]{appearance:auto}.status-switch input:after{display:none}}@container status (width<=375px){.status-card__header{gap:6px}.status-card__header h2{gap:6px;font-size:16px}.status-card__facts{padding-block:14px}.status-fact{padding-right:9px;font-size:14px}.status-fact+.status-fact{padding-left:10px}.status-caption{font-size:14px}}@container status (width<=330px){.status-card__art{display:none}}"]]]), gl = { class: "metric-reading" }, _l = { key: 0 }, vl = /*#__PURE__*/ Eo(/* @__PURE__ */ B({
	__name: "MetricReading",
	props: { value: { type: String } },
	setup(e) {
		let t = e, n = X(() => t.value.match(/^(.*\d)(\s*(?:%|€|[mkM]?W|°[CF]|ct\/kWh))$/));
		return (t, r) => (U(), W("strong", gl, [J(F(n.value?.[1] ?? e.value), 1), n.value ? (U(), W("small", _l, F(n.value[2]), 1)) : Y("", !0)]));
	}
}), [["styles", [".metric-reading small{letter-spacing:0;font-size:max(14px,.64em);font-weight:450}"]]]), yl = ["href"], bl = /* @__PURE__ */ B({
	__name: "PauseLink",
	props: { href: { type: String } },
	setup(e) {
		let t = In(Ss), n = X(() => t?.language.value === "de"), r = X(() => {
			let e = t?.entity("switch", "grid_serving_enabled"), r = t?.entity("binary_sensor", "grid_serving_active");
			if (r?.available && r.state?.state === "on") return n.value ? "Jetzt aktiv" : "Active now";
			if (e?.available && e.state?.state === "off") return n.value ? "Aus" : "Off";
			let i = (e) => {
				let n = t?.entity("time", e);
				return Uc(n?.available ? n.state?.state : void 0);
			}, a = i("grid_serving_start"), o = i("grid_serving_end");
			return !e?.available || e.state?.state !== "on" || !a || !o ? n.value ? "Nicht verfügbar" : "Unavailable" : a + " – " + o + (n.value ? " Uhr" : "");
		});
		return (t, i) => (U(), W("a", {
			class: "sax-card status-link electricity-pause",
			href: e.href
		}, [
			q(Z, {
				name: "sun",
				badge: ""
			}),
			K("span", null, [K("small", null, F(n.value ? "Ladepause" : "Charging pause"), 1), K("strong", null, F(r.value), 1)]),
			q(Z, { name: "next" })
		], 8, yl));
	}
});
//#endregion
//#region src/storage-prices.ts
function xl(e) {
	return {
		tariff_type: e.tariff_type,
		base_price_eur_kwh: e.base_price_ct_kwh === null ? null : e.base_price_ct_kwh / 100,
		feed_in_price_eur_kwh: e.feed_in_price_ct_kwh === null ? null : e.feed_in_price_ct_kwh / 100,
		windows: e.windows.map((e) => ({
			...e,
			price_eur_kwh: e.price_ct_kwh / 100
		}))
	};
}
function Sl(e) {
	if (!e.tariff_type) return null;
	let t = (e) => {
		let t = Q(e);
		return t === null ? null : Math.round(t * 1e8) / 1e8;
	}, n = (e) => typeof e == "string" && e.length === 5 ? `${e}:00` : e, r = Array.isArray(e.windows) ? e.windows.map((e) => !e || typeof e != "object" ? null : {
		start: n(e.start),
		end: n(e.end),
		price: t(e.price_eur_kwh)
	}).sort((e, t) => JSON.stringify(e).localeCompare(JSON.stringify(t))) : null;
	return JSON.stringify({
		type: e.tariff_type,
		base: t(e.base_price_eur_kwh),
		feed: t(e.feed_in_price_eur_kwh),
		windows: r
	});
}
function Cl(e) {
	let t = X(() => {
		let t = e?.tariff.value;
		return t?.tariff_type === "time_of_use" ? t : null;
	}), n = X(() => t.value?.storage_charging?.use_efficiency === !0 && t.value.storage_charging.only_profitable), r = (e) => {
		let n = Q(e);
		return n === null ? void 0 : t.value?.storage_prices?.find((e) => Math.abs(e.import_ct_kwh - n) < 1e-7);
	}, i = X(() => t.value ? Sl(xl(t.value)) : null), a = X(() => {
		let t = e?.entity("sensor", "economics_current_import_price");
		return t?.available && e?.connected.value && t.state && i.value && Sl(t.state.attributes) === i.value ? r(t.state.state) : void 0;
	});
	return {
		restricted: n,
		priceFor: r,
		current: a,
		status: X(() => {
			if (!n.value) return null;
			let t = e?.language.value === "de";
			return a.value ? a.value.profitable ? t ? "Preisbedingung erfüllt. Mit Speicherverlusten liegt der aktuelle Preis pro nutzbarer kWh unter dem Standardpreis." : "Price condition met. After storage losses, the current cost per usable kWh is below the standard price." : t ? "Preisbedingung nicht erfüllt. Mit Speicherverlusten kostet die nutzbare kWh aktuell mindestens so viel wie zum Standardpreis." : "Price condition not met. After storage losses, each usable kWh currently costs at least as much as the standard price." : t ? "Für die Rentabilitätsprüfung fehlt der aktuelle Preisvergleich." : "Current prices are unavailable for the profitability check.";
		})
	};
}
//#endregion
//#region src/components/EntityValue.vue?vue&type=script&setup=true&lang.ts
var wl = {
	key: 0,
	class: "entity-value"
}, Tl = { class: "entity-value__name" }, El = { class: "entity-value__state" }, Dl = /*#__PURE__*/ Eo(/* @__PURE__ */ B({
	__name: "EntityValue",
	props: {
		domain: { type: null },
		entityKey: { type: String },
		display: { type: Object }
	},
	setup(e) {
		let t = e, n = In(Ss), r = X(() => t.display ?? n?.entity(t.domain, t.entityKey));
		return (e, t) => r.value ? (U(), W("div", wl, [K("span", Tl, F(r.value.name), 1), K("span", El, F(r.value.displayValue), 1)])) : Y("", !0);
	}
}), [["styles", [".entity-value{color:var(--primary-text-color,#212121);overflow-wrap:anywhere;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:8px 20px;line-height:1.5;display:flex}.entity-value__name{color:var(--secondary-text-color,#666)}.entity-value__state{font-weight:500}"]]]), Ol = ["aria-label"], kl = ["aria-labelledby"], Al = ["id"], jl = {
	role: "status",
	class: "status-message"
}, Ml = {
	key: 0,
	class: "charge-plan__description charge-plan__forecast"
}, Nl = ["aria-labelledby"], Pl = ["id"], Fl = {
	key: 0,
	class: "charge-plan__demand charge-plan__demand--charging",
	"aria-live": "polite"
}, Il = { class: "charge-plan__description" }, Ll = { key: 0 }, Rl = {
	key: 3,
	class: "charge-plan charge-plan--scheduled",
	"aria-live": "polite"
}, zl = { class: "status-metric" }, Bl = { class: "status-caption" }, Vl = {
	key: 0,
	class: "charge-plan__target"
}, Hl = { key: 1 }, Ul = ["aria-labelledby"], Wl = ["id"], Gl = { key: 0 }, Kl = { key: 0 }, ql = {
	key: 1,
	class: "charge-plan__description"
}, Jl = { key: 0 }, Yl = { key: 2 }, Xl = { key: 3 }, Zl = {
	key: 4,
	class: "charge-plan__target"
}, Ql = { class: "status-fact charge-plan__forecast" }, $l = { class: "status-fact" }, eu = /*#__PURE__*/ Eo(/* @__PURE__ */ B({
	__name: "ChargePlan",
	props: {
		hass: { type: Object },
		automatic: { type: [Boolean, null] },
		title: { type: String },
		details: { type: String },
		dynamic: { type: Boolean }
	},
	setup(e) {
		let t = e, n = In(Ss), r = qn(), { status: i } = Cl(n), a = X(() => n?.language.value === "de"), o = X(() => n?.entity("sensor", "bridge_charge_plan")), s = X(() => {
			let e = n?.tariff.value;
			return e?.tariff_type === "time_of_use" && e.all_low_tariffs_enabled === !0;
		}), c = X(() => n?.entity("switch", "bridge_charge_enabled")), l = X(() => n?.tariff.value?.fixed_time_charging?.enabled === !0), u = X(() => n?.tariff.value?.tariff_type === "time_of_use" && !l.value && !s.value && c.value?.available && c.value.state?.state === "off"), d = X(() => {
			let e = o.value?.available ? o.value.state : null;
			return u.value && e && (e.state !== "off" || e.attributes.enabled === !0);
		}), f = X(() => d.value ? {} : o.value?.state?.attributes ?? {}), p = X(() => {
			let e = n?.tariff.value?.fixed_time_charging;
			return !e?.enabled || !e.start || $(e.start) === null ? null : e.start.endsWith(":00") && e.start.length === 8 ? e.start.slice(0, 5) : e.start;
		}), m = X(() => p.value ? a.value ? `Feste Startzeit ${p.value} Uhr` : `Scheduled start ${p.value}` : null), h = X(() => n?.entity("sensor", "discharge_forecast")), g = X(() => {
			if (!c.value?.available || c.value.state?.state !== "on" || y.value) return null;
			switch (c.value?.state?.attributes.configuration_error) {
				case "bridge_pv_start_required": return a.value ? "Unter „Tarif → Preise & Zeiten“ eine PV-Prognosequelle auswählen." : "Select a solar forecast source under “Tariff → Prices & times”.";
				case "bridge_tariff_required": return a.value ? "Unter „Preise & Zeiten“ einen zeitvariablen Tarif einrichten." : "Configure a time-of-use tariff under “Prices & times”.";
				default: return null;
			}
		}), _ = X(() => a.value ? {
			title: "Ladeplanung",
			automaticOff: "Automatische Netzladung ist ausgeschaltet.",
			automaticUnknown: "Der Status der automatischen Netzladung ist unbekannt.",
			missingStart: "Für die feste Startzeit fehlt eine gültige Uhrzeit.",
			allLowTariffs: "Der Speicher kann in jedem Zeitfenster mit einem Preis unter dem Standardpreis laden. Ladeziel und Schutzgrenzen gelten weiterhin.",
			noCharge: "Keine Ladung nötig",
			chargeNeeded: "Ladung voraussichtlich nötig",
			charging: "Ladung läuft",
			demandUnknown: "Ladebedarf offen",
			conflict: "Reichweite und Ladeplan weichen ab",
			unavailable: "Planstatus unbekannt",
			postChargeWaiting: "Nach Ladeende wird der Bedarf mit neuen Verbrauchsdaten geprüft.",
			incomplete: "Ladezeiten noch unvollständig.",
			waiting: "Für die Ladeplanung fehlen aktuelle Daten.",
			paused: "Netzladung pausiert.",
			complete: "Netzladung beendet.",
			completionPending: "Netzladung beendet. Fehlmenge ohne aktuelle Batteriedaten noch unbekannt.",
			unconfirmed: "Ladefluss noch unbestätigt.",
			noWindow: "Kein nutzbares Ladefenster im Niedertarif.",
			charge: "Netzladung",
			partial: "Teilladung",
			lowTariff: "im Niedertarif",
			firstTariff: "im ersten nutzbaren Niedertarif",
			emptyBattery: "Akku bei 0 %."
		} : {
			title: "Charging plan",
			automaticOff: "Automatic grid charging is off.",
			automaticUnknown: "The status of automatic grid charging is unknown.",
			missingStart: "The scheduled start needs a valid time.",
			allLowTariffs: "The battery can charge in any period when the price is below the standard price. The charge target and protection limits still apply.",
			noCharge: "No charging needed",
			chargeNeeded: "Charging likely needed",
			charging: "Charging in progress",
			demandUnknown: "Charging need unknown",
			conflict: "Battery forecast and plan disagree",
			unavailable: "Plan status unavailable",
			postChargeWaiting: "Demand after charging is assessed from fresh consumption readings.",
			incomplete: "Charging times are incomplete.",
			waiting: "The charging plan needs up-to-date readings.",
			paused: "Grid charging paused.",
			complete: "Grid charging ended.",
			completionPending: "Grid charging ended. The shortfall is unknown until new battery readings arrive.",
			unconfirmed: "Charging power not yet confirmed.",
			noWindow: "No usable low-tariff charging window.",
			charge: "Grid charge",
			partial: "Partial charge",
			lowTariff: "at low tariff",
			firstTariff: "in the first available low-tariff window",
			emptyBattery: "Battery at 0%."
		}), v = X(() => d.value ? "off" : o.value?.available ? o.value.state?.state : "unavailable"), y = X(() => ["charging", "off"].includes(v.value ?? "") && f.value.charging_active === !0), b = X(() => {
			if (!t.automatic || !u.value || v.value !== "off") return null;
			let e = n?.entity("number", "timed_charge_min_soc"), r = e?.available ? Q(e.state?.state) : null;
			if (r === null || !Number.isInteger(r) || r < 0 || r > 100) return null;
			let i = w(f.value.empty_battery_start);
			return i ? a.value ? `Akku bei 0 % – Ladestart zum Niedertarifbeginn am ${i} Uhr` : `Battery at 0% – charging planned for the start of low tariff on ${i}` : f.value.empty_battery_start_due === !0 ? a.value ? "Akku bei 0 % – Netzladung im Niedertarif freigegeben" : "Battery at 0% – grid charging permitted during this low-tariff period" : a.value ? "Start im Niedertarif" : "Starts during low-tariff hours";
		}), x = X(() => a.value ? {
			pv_start_missing: "Die PV-Prognose bestätigt noch keine 30 Minuten mit genug Solarstrom für den Verbrauch. Quelle unter „Preise & Zeiten“ prüfen.",
			consumption_missing: "Für die Prognose ist mindestens eine Minute Verbrauchsmessung nötig.",
			measurements_missing: "Aktuelle Batteriemesswerte fehlen.",
			calibration: "Batteriekalibrierung hat Vorrang.",
			pv_surplus: "PV-Überschuss vorhanden.",
			manual_charge: "Manuelle Ladung hat Vorrang.",
			soc_limit: "Der Speicher hat seine Ladegrenze erreicht."
		} : {
			pv_start_missing: "The forecast has yet to show 30 minutes of solar power covering consumption. Check the source under “Prices & times”.",
			consumption_missing: "The forecast needs at least one minute of consumption readings.",
			measurements_missing: "Current battery readings are missing.",
			calibration: "Battery calibration takes priority.",
			pv_surplus: "Surplus solar power available.",
			manual_charge: "Manual charging takes priority.",
			soc_limit: "The battery has reached its charge limit."
		}), S = X(() => {
			let e = f.value.reason;
			return g.value && e === "pv_start_missing" ? null : typeof e == "string" && Object.hasOwn(x.value, e) ? x.value[e] : null;
		});
		function C(e, n, r, i = 1) {
			let a = Q(e);
			return a !== null && a >= n && a <= r ? gs(a, t.hass, i) : null;
		}
		function w(e, n, r = "short") {
			if (Vc(e) === null) return null;
			if (n) {
				let i = { dateStyle: "medium" };
				if (_s(e, t.hass, i) === _s(n, t.hass, i)) return _s(e, t.hass, { timeStyle: r });
			}
			return _s(e, t.hass, {
				dateStyle: "medium",
				timeStyle: r
			});
		}
		let T = X(() => new Intl.DateTimeFormat("en", {
			timeZone: t.hass?.config?.time_zone,
			timeZoneName: "shortOffset"
		}));
		function E(e, t) {
			let n = (e) => T.value.formatToParts(e).find((e) => e.type === "timeZoneName")?.value;
			return n(e) === n(t) ? Math.floor(e / 6e4) === Math.floor(t / 6e4) ? "medium" : "short" : "long";
		}
		function D(e, t, n = !1) {
			let r = w(t), i = C(e.observation_minutes, 1, 15, 0), o = C(e.average_discharge_w, Number.MIN_VALUE, Infinity, 0);
			if (!r || !i || !o && !n) return null;
			let s = e.seasonal_forecast === !0 ? a.value ? "Saisonales Verbrauchsprofil" : "Seasonal consumption profile" : a.value ? o ? `durchschnittlich ${o} W über ${i} min` : `${i} min Verbrauchsmessung` : o ? `average ${o} W over ${i} min` : `${i} min of consumption readings`;
			return {
				at: t,
				description: a.value ? `Ohne Netzladung reicht der Speicher ${n ? "laut Plan" : "voraussichtlich"} bis ${r} Uhr (${s}).` : `${n ? "The plan estimates the battery will last" : "The battery should last"} until ${r} without grid charging (${s}).`,
				basis: s
			};
		}
		let O = X(() => {
			if (!o.value?.available || !M.value || !("post_charge_status" in f.value)) return null;
			let e = f.value.post_charge_status;
			return e === "needed" || e === "not_needed" ? e : "unknown";
		}), k = X(() => {
			let e = f.value.post_charge_forecast_attributes;
			return e && typeof e == "object" && !Array.isArray(e) ? e : null;
		}), A = X(() => {
			if (!h.value?.available) return null;
			let e = h.value.state;
			return D(e?.attributes ?? {}, e?.state);
		}), j = X(() => {
			if (y.value) return null;
			if (O.value !== null) {
				let e = k.value;
				return e && O.value !== "unknown" ? D(e, e.discharge_at) : null;
			}
			return oe.value || b.value && f.value.empty_battery_start_due === !0 ? null : f.value.seasonal_forecast === !0 ? D(f.value, f.value.discharge_at, !0) : A.value;
		}), M = X(() => [
			"waiting_for_data",
			"complete",
			"insufficient"
		].includes(v.value ?? "") && w(f.value.completed_at) !== null), N = X(() => {
			if (y.value) return "charging";
			if (p.value) return "fixed-time";
			if (l.value) return "unknown";
			if (b.value) return "fixed-target";
			if (O.value !== null) return O.value === "not_needed" ? "not-needed" : O.value;
			let e = Q(f.value.shortfall_kwh), t = f.value.completed_at != null, n = M.value && w(f.value.completion_evaluated_at) !== null && e !== null && e >= 0;
			if (t && !n) return "unknown";
			switch (v.value) {
				case "not_needed": {
					let e = Vc(f.value.pv_start), t = Vc(j.value?.at);
					return t !== null && e !== null && e - t >= 6e4 ? "conflict" : "not-needed";
				}
				case "complete": return n && e <= .001 ? "not-needed" : "unknown";
				case "planned":
				case "charging":
				case "insufficient": return "needed";
				case "paused": {
					let t = Q(f.value.target_soc);
					return e !== null && e > 0 || w(f.value.charge_start) && w(f.value.charge_end) && t !== null && t > 0 && t <= 100 ? "needed" : "unknown";
				}
				default: return "unknown";
			}
		}), ee = X(() => {
			switch (N.value) {
				case "charging": return _.value.charging;
				case "fixed-time": return m.value;
				case "fixed-target": return b.value;
				case "not-needed": return _.value.noCharge;
				case "conflict": return _.value.conflict;
				case "needed": return _.value.chargeNeeded;
				default: return l.value ? _.value.missingStart : v.value === "off" ? null : [
					"paused",
					"complete",
					"insufficient",
					"waiting_for_data"
				].includes(v.value ?? "") ? _.value.demandUnknown : _.value.unavailable;
			}
		});
		function te(e) {
			let t = Math.ceil(e / 60), n = Math.floor(t / 60), r = t % 60, i = [];
			return n && i.push(`${C(n, 1, Infinity, 0)} ${a.value ? n === 1 ? "Stunde" : "Stunden" : n === 1 ? "hour" : "hours"}`), (r || !n) && i.push(`${r} ${a.value ? r === 1 ? "Minute" : "Minuten" : r === 1 ? "minute" : "minutes"}`), i.join(" ");
		}
		function ne(e) {
			return C(e, 0, 100, +!Number.isInteger(Q(e)));
		}
		function re(e) {
			let n = Q(e);
			return n === null || n <= 0 ? null : n < .01 ? `${a.value ? "weniger als" : "less than"} ${gs(.01, t.hass, 2)} kWh` : `${gs(n, t.hass, 2)} kWh`;
		}
		let P = X(() => {
			let e = f.value, t = C(e.charging_power_w, Number.MIN_VALUE, Infinity, 0), n = ne(e.charging_target_soc), r = ne(e.charging_max_soc), i = Q(e.charging_remaining_seconds), o = i !== null && i >= 0 ? te(i) : null, s = a.value;
			return [
				t && (s ? `${t} W Ladeleistung` : `${t} W charging power`),
				i === 0 ? s ? "Restdauer unter 1 Minute" : "less than 1 minute remaining" : o ? s ? `noch etwa ${o}` : `about ${o} remaining` : s ? "Restdauer unbekannt" : "remaining time unknown",
				n && (s ? `Ladeziel ${n} %` : `target ${n}%`),
				r && Q(e.charging_max_soc) !== Q(e.charging_target_soc) ? s ? `Netzladegrenze ${r} %` : `grid charging limit ${r}%` : null
			].filter(Boolean).join(" · ");
		}), ie = X(() => {
			if (!M.value) return null;
			switch (f.value.data_gap_reason) {
				case "pv_start_missing": return a.value ? "Während der Ladung fehlte zeitweise die PV-Prognose." : "The solar forecast was temporarily unavailable during charging.";
				case "measurements_missing": return a.value ? "Während der Ladung fehlten zeitweise Batteriemesswerte." : "Battery readings were temporarily unavailable during charging.";
				default: return null;
			}
		}), ae = X(() => {
			let e = w(f.value.completion_evaluated_at);
			return !M.value || !e ? null : a.value ? `Letzte Ladung bewertet am ${e} Uhr.` : `Last charge assessed on ${e}.`;
		}), oe = X(() => (b.value || !M.value && ["planned", "insufficient"].includes(v.value ?? "")) && w(f.value.empty_battery_start)), se = X(() => j.value ? j.value : M.value || oe.value || ![
			"planned",
			"charging",
			"insufficient",
			"not_needed"
		].includes(v.value ?? "") ? null : D(f.value, f.value.discharge_at, !0));
		function ce(e, t) {
			let n = w(e, t);
			if (!n) return null;
			let r = Vc(t);
			return r !== null && Math.floor(Vc(e) / 6e4) === Math.floor(r / 6e4) ? a.value ? "Ab dann deckt PV voraussichtlich den Verbrauch." : "Solar power should cover consumption from then on." : a.value ? `PV deckt den Verbrauch voraussichtlich ab ${n} Uhr.` : `Solar power should cover consumption from ${n}.`;
		}
		function le(e) {
			let t = re(f.value.shortfall_kwh), n = C(f.value.soc_buffer, 1, 100, 0);
			if (a.value) {
				let r = `Bis zum PV-Start${e ? ` (${e} Uhr)` : ""}`, i = n ? " für Verbrauch und SOC-Puffer" : "";
				return t ? `${r} fehlen voraussichtlich ${t}${i}.` : `${r} reicht die Energie voraussichtlich nicht${i}.`;
			}
			let r = `before solar power takes over${e ? ` at ${e}` : ""}`, i = n ? " for consumption and the battery reserve" : "";
			return t ? `Expected shortfall of ${t}${i} ${r}.` : `Available energy is unlikely to be sufficient${i} ${r}.`;
		}
		let ue = X(() => {
			let e = f.value;
			if (y.value) {
				let t = v.value === "charging" && (Q(e.shortfall_kwh) ?? 0) > 0;
				return [P.value, t && le()].filter(Boolean).join(". ");
			}
			let t = se.value, n = [t?.description];
			if (O.value !== null) n.push(O.value === "unknown" ? v.value === "waiting_for_data" ? _.value.completionPending : _.value.postChargeWaiting : ce(k.value?.pv_start, t?.at));
			else if (M.value) v.value === "waiting_for_data" ? n.push(_.value.completionPending) : (n.push(_.value.complete), v.value === "insufficient" && n.push(le()));
			else switch (v.value) {
				case "planned":
				case "charging":
				case "insufficient": {
					let r = v.value === "insufficient" || v.value === "charging" && (Q(e.shortfall_kwh) ?? 0) > 0;
					v.value === "charging" && n.push(_.value.unconfirmed);
					let i = Vc(e.charge_start), o = Vc(e.charge_end), s = i !== null && o !== null && i < o;
					if (s) {
						let s = E(i, o), c = w(e.charge_start, t?.at, s), l = w(e.charge_end, e.charge_start, s), u = r ? _.value.partial : _.value.charge;
						oe.value && n.push(_.value.emptyBattery);
						let d = oe.value ? _.value.firstTariff : _.value.lowTariff, f = i === Vc(t?.at) && s === "short";
						if (a.value) {
							let e = f ? "ab dann" : `von ${c}`;
							n.push(`${u} ${d} ${e} bis ${l}${s === "long" ? "" : " Uhr"} geplant.`);
						} else n.push(`${u} planned ${d} from ${f ? "then" : c} to ${l}.`);
					} else r && e.reason === "no_usable_window" ? n.push(_.value.noWindow) : r || n.push(_.value.incomplete);
					let c = s ? e.charge_end : t?.at;
					r ? n.push(le(w(e.pv_start, c))) : n.push(ce(e.pv_start, c));
					break;
				}
				case "not_needed":
					n.push(ce(e.pv_start, t?.at));
					break;
				case "waiting_for_data":
					n.push(S.value ?? (g.value ? null : _.value.waiting));
					break;
				case "paused":
					n.push(_.value.paused, S.value);
					break;
				case "complete": n.push(_.value.complete);
			}
			let r = Vc(O.value === "needed" ? k.value?.pv_start : e.pv_start), i = Vc(t?.at);
			return N.value === "needed" && (v.value === "planned" || O.value === "needed") && C(e.soc_buffer, 1, 100, 0) && r !== null && i !== null && i >= r && n.push(a.value ? "Der Ladebedarf berücksichtigt den SOC-Puffer." : "Charging demand includes the battery reserve."), n.filter(Boolean).join(" ");
		}), fe = X(() => {
			if (M.value || ![
				"planned",
				"charging",
				"insufficient",
				"paused"
			].includes(v.value ?? "")) return null;
			let e = re(f.value.charge_energy_kwh), t = !y.value && v.value !== "paused" ? ne(f.value.target_soc) : null;
			return [e && (a.value ? `Geplante Lademenge ${e}` : `Planned charge ${e}`), t && (a.value ? `Ladeziel ${t} %` : `Target ${t}%`)].filter(Boolean).join(" · ");
		}), pe = X(() => {
			let e = j.value, { charge_start: n, charge_end: r, pv_start: i } = f.value;
			if (!t.automatic || t.dynamic || s.value || v.value !== "planned" || N.value !== "needed" || !e || g.value || oe.value) return null;
			let o = Vc(n), c = Vc(r), l = Vc(i);
			if (o === null || c === null || o >= c || l === null || Vc(e.at) >= l || E(o, c) !== "short") return null;
			let u = (e) => _s(e, t.hass, { dateStyle: "medium" });
			if (u(n) !== u(r)) return null;
			let d = (e) => w(e, n) + (a.value ? " Uhr" : "");
			return {
				date: u(n),
				window: w(n, n) + " – " + d(r),
				until: d(e.at),
				solar: d(i),
				basis: e.basis
			};
		});
		return (t, u) => (U(), G(hl, {
			class: "electricity-activation",
			icon: "battery",
			title: e.title ?? (a.value ? "Netzladung" : "Grid charging")
		}, pr({
			control: Nn(() => [mr(t.$slots, "control")]),
			default: Nn(() => [mr(t.$slots, "feedback"), K("section", {
				class: "electricity-plan",
				"aria-label": e.details
			}, [e.dynamic ? mr(t.$slots, "dynamic", {}, void 0, void 0, 0) : e.automatic === !0 ? s.value ? (U(), W("section", {
				key: 2,
				class: "charge-plan",
				"aria-labelledby": `${L(r)}-charge-plan`
			}, [
				K("h2", { id: `${L(r)}-charge-plan` }, [
					q(Z, {
						name: "clock",
						class: "heading-icon"
					}),
					J(F(y.value ? `${_.value.title}: ` : _.value.title), 1),
					y.value ? (U(), W("span", Fl, F(_.value.charging), 1)) : Y("", !0)
				], 8, Pl),
				K("p", Il, F(y.value ? P.value : L(i) ?? _.value.allLowTariffs), 1),
				y.value && L(i) ? (U(), W("p", Ll, F(L(i)), 1)) : Y("", !0)
			], 8, Nl)) : pe.value ? (U(), W("section", Rl, [
				K("strong", zl, F(pe.value.window), 1),
				K("div", Bl, [q(Z, { name: "clock" }), J(" " + F(pe.value.date) + " · " + F(a.value ? "Im Niedertarif geplant" : "Planned at low tariff"), 1)]),
				fe.value ? (U(), W("p", Vl, F(fe.value), 1)) : Y("", !0),
				L(i) ? (U(), W("p", Hl, F(L(i)), 1)) : Y("", !0)
			])) : (o.value || c.value || j.value || l.value) && (ee.value || ue.value || g.value || L(i)) ? (U(), W("section", {
				key: 4,
				class: "charge-plan",
				"aria-labelledby": `${L(r)}-charge-plan`
			}, [
				K("h2", { id: `${L(r)}-charge-plan` }, [
					q(Z, {
						name: "clock",
						class: "heading-icon"
					}),
					J(F(ee.value ? `${_.value.title}: ` : _.value.title), 1),
					ee.value ? (U(), W("span", {
						key: 0,
						class: de(["charge-plan__demand", `charge-plan__demand--${N.value}`]),
						"aria-live": "polite"
					}, F(ee.value), 3)) : Y("", !0)
				], 8, Wl),
				L(i) ? (U(), W("p", Gl, F(L(i)), 1)) : Y("", !0),
				l.value ? (U(), W(H, { key: 1 }, [y.value && m.value ? (U(), W("p", Kl, F(m.value), 1)) : Y("", !0), y.value ? (U(), W("p", ql, F(P.value), 1)) : Y("", !0)], 64)) : (U(), W(H, { key: 2 }, [
					g.value ? (U(), W("p", Jl, F(g.value), 1)) : Y("", !0),
					ue.value ? (U(), W("p", {
						key: 1,
						class: de(["charge-plan__description", { "charge-plan__forecast": j.value }])
					}, F(ue.value), 3)) : Y("", !0),
					ie.value ? (U(), W("p", Yl, F(ie.value), 1)) : Y("", !0),
					ae.value ? (U(), W("p", Xl, F(ae.value), 1)) : Y("", !0),
					fe.value ? (U(), W("p", Zl, F(fe.value), 1)) : Y("", !0)
				], 64))
			], 8, Ul)) : Y("", !0) : (U(), W("section", {
				key: 1,
				class: "charge-plan",
				"aria-labelledby": `${L(r)}-charge-plan`
			}, [
				K("h3", { id: `${L(r)}-charge-plan` }, [q(Z, {
					name: "clock",
					class: "heading-icon"
				}), J(F(_.value.title), 1)], 8, Al),
				K("p", jl, F(e.automatic === !1 ? _.value.automaticOff : _.value.automaticUnknown), 1),
				L(n)?.tariff.value?.tariff_type === "time_of_use" && A.value ? (U(), W("p", Ml, F(A.value.description), 1)) : Y("", !0)
			], 8, kl))], 8, Ol)]),
			_: 2
		}, [pe.value ? {
			name: "facts",
			fn: Nn(() => [K("div", Ql, [
				K("span", null, F(a.value ? "Ohne Netzladung bis" : "Without grid charging until"), 1),
				K("strong", null, F(pe.value.until), 1),
				K("small", null, F(pe.value.basis), 1)
			]), K("div", $l, [
				K("span", null, F(a.value ? "Solarstrom ab" : "Solar power from"), 1),
				K("strong", null, F(pe.value.solar), 1),
				K("small", null, F(a.value ? "Voraussichtliche Bedarfsdeckung" : "Expected to cover consumption"), 1)
			])]),
			key: "0"
		} : void 0]), 1032, ["title"]));
	}
}), [["styles", [".charge-plan{border:var(--ha-card-border-width,1px) solid var(--ha-card-border-color,var(--divider-color,#e0e0e0));border-radius:var(--ha-card-border-radius,12px);background:var(--ha-card-background,var(--card-background-color,#fff));min-width:0;box-shadow:var(--ha-card-box-shadow,none);color:var(--primary-text-color,#212121);padding:24px}.charge-plan h2,.charge-plan h3{margin:0 0 20px;font-size:18px;font-weight:500;line-height:1.5}.charge-plan__demand--not-needed{color:color-mix(in srgb, var(--success-color,#008f35) 70%, var(--primary-text-color,#212121))}.charge-plan__demand--needed,.charge-plan__demand--fixed-time,.charge-plan__demand--charging{color:color-mix(in srgb, var(--info-color,#1475e8) 70%, var(--primary-text-color,#212121))}.charge-plan__demand--unknown,.charge-plan__demand--conflict{color:color-mix(in srgb, var(--warning-color,#ef6c00) 70%, var(--primary-text-color,#212121))}.charge-plan p{overflow-wrap:anywhere;line-height:1.6}.charge-plan p:last-child{margin-bottom:0}.charge-plan__target{color:var(--secondary-text-color,#666)}@media (max-width:600px){.charge-plan{padding:20px}}@container sax-content (width>=860px){.charge-plan{padding:18px}.charge-plan h2,.charge-plan h3{margin-bottom:12px;font-size:16px}}"]]]), tu = { class: "tariff-plan__field" }, nu = ["for"], ru = [
	"id",
	"name",
	"inputmode",
	"placeholder",
	"aria-label",
	"aria-invalid",
	"aria-describedby"
], iu = ["id"], au = ["id"], ou = /* @__PURE__ */ B({
	__name: "TariffEditorField",
	props: /*@__PURE__*/ xr({
		name: { type: String },
		label: { type: String },
		windowLabel: { type: String },
		hint: { type: String },
		timeHintId: { type: String },
		error: { type: String },
		overlapId: { type: String }
	}, {
		modelValue: { required: !0 },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = e, n = Er(e, "modelValue"), r = qn(), i = X(() => [
			t.timeHintId,
			t.hint && `${r}-hint`,
			t.error && `${r}-error`,
			t.overlapId
		].filter(Boolean).join(" ") || void 0);
		function a(e) {
			let r = e.target;
			t.timeHintId && (r.value = Hc(r.value)), n.value = r.value;
		}
		return (t, o) => (U(), W("div", tu, [
			K("label", { for: L(r) }, F(e.label), 9, nu),
			R(K("input", {
				id: L(r),
				"onUpdate:modelValue": o[0] ||= (e) => n.value = e,
				name: e.name,
				type: "text",
				class: de(e.timeHintId ? "tariff-plan__time" : e.windowLabel ? "tariff-plan__price" : void 0),
				inputmode: e.timeHintId ? "numeric" : "decimal",
				placeholder: e.timeHintId ? "HH:MM" : void 0,
				autocomplete: "off",
				"aria-label": e.windowLabel && `${e.windowLabel}: ${e.label}`,
				"aria-invalid": !!(e.error || e.overlapId),
				"aria-describedby": i.value,
				onChange: a
			}, null, 42, ru), [[to, n.value]]),
			e.error ? (U(), W("span", {
				key: 0,
				id: `${L(r)}-error`,
				class: "tariff-plan__error",
				role: "alert"
			}, F(e.windowLabel ? `${e.windowLabel}: ${e.error}` : e.error), 9, iu)) : Y("", !0),
			e.hint ? (U(), W("small", {
				key: 1,
				id: `${L(r)}-hint`
			}, F(e.hint), 9, au)) : Y("", !0)
		]));
	}
}), su = { class: "sensor-picker" }, cu = [
	"value",
	"disabled",
	"name",
	"aria-invalid",
	"aria-describedby"
], lu = { value: "" }, uu = ["value"], du = /*#__PURE__*/ Eo(/* @__PURE__ */ B({
	__name: "SensorPicker",
	props: {
		hass: { type: Object },
		modelValue: { type: [String, null] },
		label: { type: String },
		disabled: { type: Boolean },
		filter: { type: Function },
		name: { type: String },
		invalid: { type: Boolean },
		describedBy: { type: String }
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = X(() => {
			let e = Object.values(n.hass?.states ?? {}).filter((e) => e.entity_id.startsWith("sensor.") && (!n.filter || n.filter(e))).map((e) => ({
				id: e.entity_id,
				name: typeof e.attributes.friendly_name == "string" ? e.attributes.friendly_name : e.entity_id
			}));
			return n.modelValue && !e.some((e) => e.id === n.modelValue) && e.push({
				id: n.modelValue,
				name: n.modelValue
			}), e.sort((e, t) => e.name.localeCompare(t.name));
		});
		return (t, n) => (U(), W("label", su, [J(F(e.label), 1), K("select", {
			value: e.modelValue ?? "",
			disabled: e.disabled,
			name: e.name,
			"aria-invalid": e.invalid || void 0,
			"aria-describedby": e.describedBy,
			onChange: n[0] ||= (e) => r("update:modelValue", e.target.value || null)
		}, [K("option", lu, F(e.hass?.language?.startsWith("de") ? "Nicht konfiguriert" : "Not configured"), 1), (U(!0), W(H, null, V(i.value, (e) => (U(), W("option", {
			key: e.id,
			value: e.id
		}, F(e.name), 9, uu))), 128))], 40, cu)]));
	}
}), [["styles", [".sensor-picker{flex-direction:column;gap:6px;min-width:0;font-size:14px;display:flex}.sensor-picker select{width:100%;min-width:0;max-width:100%;min-height:44px;font:inherit;color:var(--primary-text-color,#222);background:var(--card-background-color,#fff);border:1px solid var(--divider-color,#ccc);border-radius:6px;padding:10px}"]]]), fu = ["aria-labelledby"], pu = { class: "tariff-plan__header" }, mu = ["id"], hu = [
	"disabled",
	"aria-expanded",
	"aria-controls"
], gu = ["disabled"], _u = {
	key: 0,
	role: "status"
}, vu = {
	key: 1,
	class: "tariff-plan__introduction"
}, yu = {
	key: 2,
	class: "tariff-plan__compact-summary"
}, bu = {
	key: 0,
	class: "tariff-plan__periods"
}, xu = { key: 0 }, Su = { key: 1 }, Cu = { class: "tariff-plan__period-price" }, wu = {
	key: 0,
	class: "tariff-plan__badge"
}, Tu = {
	key: 1,
	class: "tariff-plan__current"
}, Eu = { key: 2 }, Du = { key: 3 }, Ou = { key: 1 }, ku = {
	key: 2,
	class: "tariff-plan__base-row"
}, Au = { class: "tariff-plan__period-price" }, ju = {
	key: 0,
	class: "tariff-plan__badge"
}, Mu = { key: 1 }, Nu = {
	key: 3,
	class: "tariff-plan__next"
}, Pu = { key: 4 }, Fu = {
	key: 5,
	class: "tariff-plan__impact"
}, Iu = {
	key: 6,
	class: "tariff-plan__period-status"
}, Lu = {
	key: 7,
	class: "tariff-plan__period-status"
}, Ru = {
	key: 8,
	class: "tariff-plan__period-status"
}, zu = {
	key: 9,
	class: "tariff-plan__pending-status"
}, Bu = {
	key: 10,
	class: "tariff-plan__low-unavailable"
}, Vu = {
	key: 3,
	role: "status"
}, Hu = ["id"], Uu = ["id", "aria-busy"], Wu = { key: 0 }, Gu = ["disabled"], Ku = { class: "tariff-plan__hint" }, qu = { class: "tariff-plan__step" }, Ju = { class: "tariff-plan__step" }, Yu = { class: "tariff-plan__hint" }, Xu = ["id"], Zu = {
	key: 0,
	class: "tariff-plan__empty"
}, Qu = { class: "tariff-plan__window-name" }, $u = ["id"], ed = ["aria-label", "onClick"], td = {
	key: 2,
	class: "tariff-plan__hint"
}, nd = { class: "tariff-plan__step" }, rd = ["open"], id = { class: "tariff-plan__hint" }, ad = ["id"], od = { class: "tariff-plan__impact" }, sd = { class: "tariff-plan__actions" }, cd = ["disabled"], ld = ["disabled"], ud = ["disabled"], dd = {
	key: 6,
	class: "tariff-plan__overview"
}, fd = { class: "tariff-plan__current-price" }, pd = {
	key: 0,
	class: "tariff-plan__period-status"
}, md = {
	key: 1,
	class: "tariff-plan__low-status"
}, hd = {
	key: 2,
	class: "tariff-plan__low-unavailable"
}, gd = { key: 7 }, _d = {
	key: 8,
	class: "tariff-plan__details tariff-plan__all-prices"
}, vd = ["aria-label"], yd = { class: "tariff-plan__table" }, bd = { scope: "col" }, xd = { scope: "col" }, Sd = { scope: "col" }, Cd = { scope: "col" }, wd = { colspan: "2" }, Td = { key: 0 }, Ed = { key: 0 }, Dd = { class: "tariff-plan__details" }, Od = /*#__PURE__*/ Eo(/* @__PURE__ */ B({
	__name: "TariffPlan",
	props: {
		hass: { type: Object },
		compact: { type: Boolean },
		blocked: { type: Boolean },
		currentCents: { type: [Number, null] },
		standardPrice: { type: Boolean }
	},
	emits: ["saved", "editing"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = In(Ss), a = qn(), o = Cl(i), s = X(() => i?.tariff.value?.storage_charging?.use_efficiency);
		function c(e) {
			let t = Q(e);
			return o.priceFor(t === null ? null : t * 100);
		}
		function l(e) {
			let t = gs(e, n.hass, 2);
			return t === null ? f.value.unavailable : `${t} ct/kWh`;
		}
		let u = X(() => i?.tariff.value?.fixed_time_charging?.enabled === !0), d = X(() => i?.tariff.value?.all_low_tariffs_enabled === !0), f = X(() => i?.language.value === "de" ? {
			tariff: n.compact ? "Preise & Zeiten" : "Dein Stromtarif",
			introduction: "Trage die Preise aus deinem Stromvertrag ein. Sie gelten jeden Tag zu denselben Zeiten.",
			currentPrice: "Strompreis jetzt",
			stored: "Strompreis nach Speicherladung",
			skipped: "nicht rentabel",
			restrictedRule: "Für diese Ladeart muss der Strompreis nach Speicherladung unter dem Standardpreis liegen.",
			baseSection: "Normaler Strompreis",
			windowsSection: "Zeiten mit anderem Preis",
			windowsHint: "Zum Beispiel ein günstiger Nachtpreis von 22:00 bis 06:00 Uhr. Nur die Zeiten eintragen, in denen ein anderer Preis als der Standardpreis gilt.",
			noWindows: "Noch keine anderen Preiszeiten: Der Standardpreis gilt den ganzen Tag.",
			feedSection: "Vergütung für Solarstrom",
			feedHint: "Wie viel erhältst du für eine eingespeiste kWh? Dieser Wert wird für die Ersparnisberechnung verwendet. Ohne Vergütung 0 eintragen.",
			impact: "Das bewirkt dein Tarif",
			impactHint: "Die Automatik nutzt die günstigsten Zeiten für die feste und verbrauchsbasierte Netzladung. Ladestand, Netzladeziel und aktive Monate gelten zusätzlich.",
			saveHint: "Übernehmen speichert Preise und mögliche Ladezeiten. Es schaltet die Netzladung nicht ein.",
			pvDetails: "Zusätzlich: Solarprognose für die Ladeplanung",
			pvHint: "Nur für verbrauchsbasierte Ladeplanung erforderlich. Wähle die eingerichtete PV-Prognosequelle, damit die Planung den Bedarf bis zum Solarstart berechnen kann.",
			allPrices: "Alle Preise ansehen",
			compactImpact: "Bei eingeschalteter Automatik kommen die günstigsten Tarifzeiten für die Netzladung infrage.",
			fixedTimeImpact: "Bei eingeschalteter Automatik kann der Speicher täglich ab der festgelegten Uhrzeit laden, unabhängig vom Strompreis. Netzladeziel und aktive Monate gelten weiterhin.",
			allLowTariffsImpact: "Bei eingeschalteter Automatik kommen alle Zeitfenster unter dem Standardpreis für die Netzladung infrage.",
			allLowTariffsBadge: "unter Standardpreis",
			allLowTariffsActive: "Der aktuelle Arbeitspreis liegt unter dem Standardpreis.",
			allLowTariffsInactive: "Aktuell außerhalb der Zeitfenster unter dem Standardpreis.",
			noAllLowTariffsWindows: "Kein Zeitfenster unter dem Standardpreis eingerichtet.",
			everyDay: "Täglich",
			remaining: "zu allen übrigen Zeiten",
			overnightLabel: "über Nacht",
			technicalReason: "Technischer Hinweis",
			awaitingTariff: "Die aktuellen Ladezeiten werden aktualisiert.",
			pv: "PV-Start-Sensor (optional)",
			pvRequired: "PV-Start-Sensor (erforderlich)",
			gross: "Alle Preise in ct/kWh inklusive Steuern, ohne monatliche Grundgebühr. Beispiel: 30 eingeben für 30 ct/kWh.",
			edit: "Bearbeiten",
			save: "Übernehmen",
			cancel: "Abbrechen",
			saving: "Wird gespeichert …",
			loading: "Wird geladen …",
			add: "+ Zeitfenster hinzufügen",
			remove: "Entfernen",
			window: "Zeitfenster",
			baseHint: "Gilt den ganzen Tag, außer zu den unten eingetragenen Zeiten.",
			overnight: "Endet ein Fenster vor seiner Startzeit, gilt es über Mitternacht. Fenster dürfen sich nicht überschneiden.",
			details: "Wie werden günstige Ladezeiten ausgewählt?",
			first: "Trage zuerst deinen normalen Strompreis ein. Ergänze danach abweichende Preiszeiten und die Einspeisevergütung.",
			missingBase: "Bitte einen Standardpreis eingeben.",
			missingPrice: "Bitte einen Arbeitspreis eingeben.",
			missingFeed: "Bitte die Einspeisevergütung eingeben. Ohne Vergütung 0 eintragen.",
			priceFormat: (e) => `${e} als Zahl mit höchstens zwei Nachkommastellen eingeben.`,
			priceRange: (e, t, n) => `${e} zwischen ${t} und ${n} ct/kWh eingeben.`,
			timeHint: "Uhrzeiten im 24-Stunden-Format eingeben: 12:30 oder 1230.",
			startError: "Bitte eine vollständige Startzeit eingeben (z. B. 12:30).",
			endError: "Bitte eine vollständige Endzeit eingeben (z. B. 14:30).",
			equalTimeError: "Start und Ende müssen verschieden sein.",
			overlap: "Die markierten Zeitfenster überschneiden sich. Bitte die Zeiten prüfen.",
			disconnected: "Keine Verbindung zu Home Assistant. Dein Entwurf bleibt erhalten.",
			forbidden: "Tarife können nur mit einem Administratorkonto und bei aktivem zeitvariablen Tarif bearbeitet werden.",
			conflict: "Der Tarif wurde inzwischen geändert. Dein Entwurf bleibt erhalten. Lade den gespeicherten Tarif, bevor du erneut bearbeitest.",
			reload: "Gespeicherten Tarif laden (Entwurf verwerfen)",
			bridgePvRequired: "Die PV-Start-Quelle wird für die aktive verbrauchsbasierte Ladung benötigt. Wähle eine Quelle oder schalte diese Ladeplanung zuerst aus.",
			pvMissing: "Der gewählte PV-Start-Sensor wurde nicht gefunden. Wähle einen vorhandenen Sensor oder entferne die Auswahl, wenn die Quelle optional ist.",
			failed: "Der Tarif konnte nicht geladen oder gespeichert werden. Bitte erneut versuchen.",
			invalid: "Der Tarif wurde nicht gespeichert. Bitte Preise und Zeitfenster prüfen.",
			saved: "Tarif gespeichert.",
			from: "Von",
			to: "Bis",
			price: "Arbeitspreis",
			status: "Status",
			now: "jetzt",
			base: "Standardpreis",
			low: "günstig",
			lowTariffPrice: "Günstigster Tagespreis",
			lowUntil: "Günstige Zeit bis",
			notLow: "Aktuell außerhalb der günstigsten Zeiten.",
			rule: "Der niedrigste täglich vorkommende Strompreis heißt Niedertarif. Alle Zeiten mit diesem Preis sind mögliche Ladezeiten. Auch der Standardpreis zählt, wenn er in Lücken zwischen den Zeitfenstern gilt. Die feste und verbrauchsbasierte Netzladung verwenden ausschließlich diese günstigsten Zeiten.",
			configure: "Bisherige separate Netzladezeiten sind bei diesem Tarif unwirksam.",
			noLowTariff: "Günstige Ladezeiten sind derzeit nicht verfügbar. Die SOC-Ladung bleibt gesperrt, bis gültige Tarifdaten vorliegen. Prüfe die Preise über Bearbeiten, wenn dieser Hinweis bestehen bleibt.",
			feed: "Einspeisevergütung",
			next: "Nächster Preiswechsel",
			unavailable: "Nicht verfügbar",
			noPrice: "Derzeit ist kein aktueller Strompreis verfügbar."
		} : {
			tariff: n.compact ? "Prices & times" : "Your electricity tariff",
			introduction: "Enter the prices from your electricity contract. They apply at the same times every day.",
			currentPrice: "Electricity price now",
			stored: "Electricity price after storage",
			skipped: "unprofitable",
			restrictedRule: "This charging method requires the price after storage to be below the standard price.",
			baseSection: "Regular electricity price",
			windowsSection: "Times with a different price",
			windowsHint: "For example, a cheaper night rate from 22:00 to 06:00. Only add times when a different price applies instead of the standard price.",
			noWindows: "No other price periods yet: the standard price applies all day.",
			feedSection: "Payment for solar electricity",
			feedHint: "How much do you receive for each exported kWh? This value is used to calculate savings. Enter 0 if you receive no payment.",
			impact: "What your tariff does",
			impactHint: "Automation uses the cheapest times for fixed-target and consumption-based grid charging. Battery level, charging target and active months also apply.",
			saveHint: "Apply saves the prices and possible charging times. It does not turn on grid charging.",
			pvDetails: "Additional setup: solar forecast for charging planning",
			pvHint: "Only required for consumption-based charging planning. Select your configured PV forecast source so planning can calculate the energy needed until solar production starts.",
			allPrices: "View all prices",
			compactImpact: "With automatic grid charging on, the cheapest tariff periods are eligible for charging.",
			fixedTimeImpact: "With automatic grid charging on, the battery can charge from the scheduled time each day, regardless of the electricity price. The charge target and active months still apply.",
			allLowTariffsImpact: "With automatic grid charging on, all periods below the standard price are eligible for charging.",
			allLowTariffsBadge: "below standard price",
			allLowTariffsActive: "The current unit price is below the standard price.",
			allLowTariffsInactive: "Currently outside the windows below the standard price.",
			noAllLowTariffsWindows: "No time window below the standard price is configured.",
			everyDay: "Every day",
			remaining: "at all remaining times",
			overnightLabel: "overnight",
			technicalReason: "Technical details",
			awaitingTariff: "Current charging times are being updated.",
			pv: "PV start sensor (optional)",
			pvRequired: "PV start sensor (required)",
			gross: "All prices in ct/kWh including tax, excluding the monthly standing charge. Example: enter 30 for 30 ct/kWh.",
			edit: "Edit",
			save: "Apply",
			cancel: "Cancel",
			saving: "Saving …",
			loading: "Loading …",
			add: "+ Add time window",
			remove: "Remove",
			window: "Time window",
			baseHint: "Applies all day, except during the times entered below.",
			overnight: "A window ending before its start continues past midnight. Windows must not overlap.",
			details: "How are the cheapest charging times selected?",
			first: "Start with your regular electricity price. Then add any different price periods and your feed-in payment.",
			missingBase: "Enter a standard price.",
			missingPrice: "Enter an import price.",
			missingFeed: "Enter the feed-in payment. Enter 0 if you receive none.",
			priceFormat: (e) => `${e} must be a number with up to two decimal places.`,
			priceRange: (e, t, n) => `${e} must be between ${t} and ${n} ct/kWh.`,
			timeHint: "Enter times in 24-hour format: 12:30 or 1230.",
			startError: "Enter a complete start time (e.g. 12:30).",
			endError: "Enter a complete end time (e.g. 14:30).",
			equalTimeError: "Start and end must differ.",
			overlap: "The highlighted time windows overlap. Please check the times.",
			disconnected: "Disconnected from Home Assistant. Your draft is preserved.",
			forbidden: "Editing tariffs requires an administrator account and an active time-of-use tariff.",
			conflict: "The tariff has changed elsewhere. Your draft is preserved. Load the saved tariff before editing again.",
			reload: "Load saved tariff (discard draft)",
			bridgePvRequired: "The active consumption-based charging plan requires a PV start source. Choose a source or turn off this charging plan first.",
			pvMissing: "The selected PV start sensor was not found. Choose an existing sensor or clear the selection if this source is optional.",
			failed: "The tariff could not be loaded or saved. Please try again.",
			invalid: "The tariff was not saved. Please check prices and time windows.",
			saved: "Tariff saved.",
			from: "From",
			to: "To",
			price: "Import price",
			status: "Status",
			now: "now",
			base: "Standard price",
			low: "cheapest",
			lowTariffPrice: "Cheapest daily price",
			lowUntil: "Cheapest period until",
			notLow: "Currently outside the cheapest times.",
			rule: "The lowest price level that actually occurs each day is called the low tariff. Every period at this price is a possible charging time. The standard price also counts when it applies in gaps between windows. Fixed-target and consumption-based grid charging only use these cheapest times.",
			configure: "Previously configured separate grid charging times have no effect for this tariff.",
			noLowTariff: "The cheapest charging times are currently unavailable. SOC charging remains blocked until valid tariff data is available. Check the prices using Edit if this message persists.",
			feed: "Feed-in remuneration",
			next: "Next price change",
			unavailable: "Unavailable",
			noPrice: "The current electricity price is unavailable."
		}), p = X(() => o.restricted.value ? f.value.restrictedRule : u.value ? f.value.fixedTimeImpact : d.value ? f.value.allLowTariffsImpact : null), m = X(() => d.value ? f.value.allLowTariffsBadge : f.value.low), h = X(() => i?.entity("sensor", "economics_current_import_price")), g = (e) => {
			let t = Q(e), r = gs(t === null ? null : t * 100, n.hass, 2);
			return r === null ? f.value.unavailable : `${r} ct/kWh`;
		}, _ = X(() => {
			let e = gs(h.value?.state?.state, n.hass, 2);
			return e === null ? f.value.unavailable : `${e} ct/kWh`;
		}), v = (e) => _s(e, n.hass) ?? f.value.unavailable, y = /* @__PURE__ */ I(null), b = /* @__PURE__ */ I({});
		z(() => h.value?.state?.attributes, (e) => {
			e && (b.value = e);
		}, { immediate: !0 });
		let x = X(() => h.value?.state?.attributes ?? (i?.connected.value ? {} : b.value)), S = /* @__PURE__ */ I(null);
		function C() {
			let e = y.value, t = Sl(x.value);
			e && t && (t === Sl(xl(e)) || t !== S.value) && (y.value = null);
		}
		z(x, C);
		let w = !1;
		ur(() => {
			w = !0;
		}), z([() => i?.ready.value, () => x.value.tariff_type], ([e, t]) => {
			e && !t && !i?.tariff.value && i?.loadTariff().catch(() => {});
		}, { immediate: !0 });
		let T = X(() => {
			let e = y.value ?? (n.compact || !x.value.tariff_type ? i?.tariff.value : null);
			if (!e) return x.value;
			let t = {
				...x.value,
				...xl(e),
				active_window: null,
				low_tariff_price_eur_kwh: null
			};
			return Sl(t) === Sl(x.value) ? x.value : t;
		}), E = X(() => Sl(T.value) === Sl(x.value)), D = X(() => T.value.tariff_type === "time_of_use"), O = X(() => Array.isArray(T.value.windows) ? T.value.windows.filter((e) => !!e && typeof e == "object" && typeof e.start == "string" && typeof e.end == "string") : []), k = X(() => T.value.unavailable_reason), A = X(() => h.value?.available === !0 && Q(h.value.state?.state) !== null && k.value == null && !y.value), j = X(() => A.value && Q(T.value.low_tariff_price_eur_kwh) !== null && typeof T.value.low_tariff_active == "boolean" && (T.value.low_tariff_active === !1 || M.value !== null) && typeof T.value.base_price_is_low_tariff == "boolean" && Array.isArray(T.value.windows) && O.value.length === T.value.windows.length && O.value.every((e) => typeof e.low_tariff == "boolean" && Q(e.price_eur_kwh) !== null)), M = X(() => _s(T.value.low_tariff_valid_until, n.hass)), N = X(() => j.value && T.value.low_tariff_active === !0 && M.value !== null), ee = (e) => {
			if (d.value) {
				let t = Q(T.value.base_price_eur_kwh), n = Q(e.price_eur_kwh);
				return t !== null && n !== null && n < t;
			}
			return j.value && e.low_tariff === !0;
		}, te = X(() => !d.value && j.value && T.value.base_price_is_low_tariff === !0), ne = (e, t) => [e ? f.value.now : "", t ? m.value : ""].filter(Boolean).join(" · "), re = X(() => {
			let e = T.value.active_window;
			return e && typeof e == "object" ? e : null;
		}), P = (e) => A.value && Q(e.price_eur_kwh) !== null && re.value?.start === e.start && re.value?.end === e.end, ie = (e) => {
			let t = Q(e);
			return t !== null && n.currentCents != null && E.value && Math.abs(t * 100 - n.currentCents) < 1e-7;
		}, ae = X(() => {
			let e = O.value.filter(ee);
			return A.value ? e.length ? e.some(P) ? f.value.allLowTariffsActive : f.value.allLowTariffsInactive : f.value.noAllLowTariffsWindows : f.value.awaitingTariff;
		}), oe = X(() => A.value && re.value === null && Q(T.value.base_price_eur_kwh) !== null), se = (e) => _s(`2000-01-01T${e.length === 5 ? `${e}:00` : e}Z`, n.hass, {
			timeStyle: "short",
			timeZone: "UTC"
		}) ?? e.slice(0, 5);
		function ce(e) {
			let t = $(e.start), n = $(e.end);
			if (t === null || n === null || t === n) return null;
			let r = Math.floor((n - t + 86400) % 86400 / 60), a = Math.floor(r / 60), o = r % 60, s = i?.language.value === "de";
			return [a && `${a} ${s ? a === 1 ? "Stunde" : "Stunden" : a === 1 ? "hour" : "hours"}`, (o || !a) && `${o} ${s ? o === 1 ? "Minute" : "Minuten" : o === 1 ? "minute" : "minutes"}`].filter((e) => typeof e == "string").join(" ");
		}
		let le = /* @__PURE__ */ I(!1), ue = /* @__PURE__ */ I(!1);
		z(() => le.value || ue.value, (e) => r("editing", e));
		let fe = /* @__PURE__ */ I("loading"), pe = /* @__PURE__ */ I(), me = /* @__PURE__ */ I(), he = /* @__PURE__ */ I(null), ge = /* @__PURE__ */ I(""), _e = /* @__PURE__ */ I(""), ve = /* @__PURE__ */ I(null), ye = X(() => i?.entity("switch", "bridge_charge_enabled")?.state?.state === "on"), be = /* @__PURE__ */ I([]), xe = 0, Se = /* @__PURE__ */ I(null), Ce = /* @__PURE__ */ I(!1), we = X(() => Se.value === "bridgePvRequired" || Se.value === "pvMissing"), Te = /* @__PURE__ */ I(!1), Ee = /* @__PURE__ */ I(!1), De = X(() => i?.connected.value === !0 && i.ready.value), Oe = X(() => Se.value ? f.value[Se.value] : null);
		async function ke() {
			await xn();
			let e = pe.value?.querySelector("[aria-invalid=\"true\"]"), t = e?.closest("details");
			t && (t.open = !0), e?.focus();
		}
		function Ae(e) {
			if (w) return;
			let t = e && typeof e == "object" && "code" in e ? e.code : "failed";
			Te.value = t === "conflict", Se.value = t === "bridge_pv_start_required" ? "bridgePvRequired" : t === "pv_sensor_missing" ? "pvMissing" : t === "invalid_tariff" || t === "invalid_format" ? "invalid" : [
				"conflict",
				"disconnected",
				"forbidden"
			].includes(String(t)) ? String(t) : "failed";
		}
		function je(e) {
			return e === null ? "" : e.toFixed(2).replace(".", i?.language.value === "de" ? "," : ".");
		}
		async function Me() {
			if (i && !ue.value) {
				fe.value = "loading", ue.value = !0, Se.value = null, Ce.value = !1, Ee.value = !1;
				try {
					let e = await i.loadTariff();
					if (w) return;
					if (!e.can_edit || e.tariff_type !== "time_of_use") throw { code: "forbidden" };
					he.value = e, ge.value = je(e.base_price_ct_kwh), _e.value = je(e.feed_in_price_ct_kwh), ve.value = e.profiles?.time_of_use.pv_sensor ?? null, be.value = e.windows.map((e) => ({
						key: xe++,
						start: ze(e.start),
						end: ze(e.end),
						price: je(e.price_ct_kwh)
					})), Te.value = !1, le.value = !0;
				} catch (e) {
					Ae(e);
				} finally {
					ue.value = !1, await xn(), le.value && pe.value?.querySelector("input")?.focus();
				}
			}
		}
		function Ne() {
			le.value = !1, Se.value = null, Ce.value = !1, Te.value = !1, be.value = [], xn(() => me.value?.focus());
		}
		async function Pe() {
			be.value.push({
				key: xe++,
				start: "",
				end: "",
				price: ""
			}), await xn(), pe.value?.querySelector(".tariff-plan__window:last-of-type input")?.focus();
		}
		async function Fe(e) {
			be.value.splice(e, 1), await xn();
			let t = pe.value?.querySelectorAll(".tariff-plan__window");
			(t?.[Math.min(e, t.length - 1)]?.querySelector("input") ?? pe.value?.querySelector(".tariff-plan__add"))?.focus();
		}
		function Ie(e, t) {
			let { missingBase: n, missingPrice: r, missingFeed: i, priceFormat: a, priceRange: o } = f.value, s = e.trim();
			if (!s) return {
				value: null,
				error: {
					base: n,
					price: r,
					feed: i
				}[t]
			};
			let c = f.value[t];
			if (!/^-?\d+(?:[.,]\d{1,2})?$/.test(s)) return {
				value: null,
				error: a(c)
			};
			let l = Number(s.replace(",", ".")), [u, d] = t === "feed" ? [0, 200] : [-200, 500];
			return !Number.isFinite(l) || l < u || l > d ? {
				value: null,
				error: o(c, u, d)
			} : {
				value: l,
				error: void 0
			};
		}
		let Le = X(() => {
			let e = Ie(ge.value, "base"), t = Ie(_e.value, "feed"), n = be.value.map((e) => {
				let t = $(Hc(e.start)), n = $(Hc(e.end));
				return {
					start: t,
					end: n,
					startError: t === null ? f.value.startError : void 0,
					endError: n === null ? f.value.endError : n === t ? f.value.equalTimeError : void 0,
					price: Ie(e.price, "price")
				};
			});
			return {
				base: e,
				feed: t,
				windows: n,
				overlaps: Wc(n)
			};
		}), Re = X(() => Ce.value ? Le.value : null);
		function ze(e) {
			return e.length === 8 && e.endsWith(":00") ? e.slice(0, 5) : e;
		}
		async function Be() {
			if (!i || !he.value || ue.value || Te.value) return;
			Se.value = null, Ce.value = !1;
			let e = (e, t) => pe.value?.querySelector(`[name="${e}"]`)?.value ?? t;
			ge.value = e("base_price", ge.value), _e.value = e("feed_in_price", _e.value);
			for (let t of be.value) for (let n of [
				"start",
				"end",
				"price"
			]) {
				let r = e(`window_${t.key}_${n}`, t[n]);
				t[n] = n === "price" ? r : Hc(r);
			}
			let { base: t, feed: a, windows: o, overlaps: s } = Le.value;
			if (t.value === null || a.value === null || o.some((e) => e.startError || e.endError || e.price.value === null) || s.size) {
				Ce.value = !0, await ke();
				return;
			}
			fe.value = "saving", ue.value = !0;
			let c = Sl(x.value);
			try {
				let e = {
					revision: he.value.revision,
					base_price_ct_kwh: t.value,
					feed_in_price_ct_kwh: a.value,
					windows: be.value.map((e, t) => ({
						start: e.start.length === 5 ? `${e.start}:00` : e.start,
						end: e.end.length === 5 ? `${e.end}:00` : e.end,
						price_ct_kwh: o[t].price.value
					}))
				}, s = n.compact ? await i.configureTariff({
					revision: e.revision,
					tariff_type: "time_of_use",
					profile: {
						base_price_ct_kwh: e.base_price_ct_kwh,
						feed_in_price_ct_kwh: e.feed_in_price_ct_kwh,
						windows: e.windows,
						pv_sensor: ve.value
					}
				}) : await i.saveTariff(e);
				if (w) return;
				y.value = s, S.value = c, C(), Ne(), Ee.value = !0, r("saved");
			} catch (e) {
				Ae(e);
			} finally {
				ue.value = !1, we.value && await ke();
			}
		}
		return z(De, (e) => {
			!e && le.value ? Se.value = "disconnected" : e && Se.value === "disconnected" && (Se.value = null);
		}), z(D, (e) => {
			!e && i?.ready.value && Ne();
		}), (t, n) => D.value ? (U(), W("section", {
			key: 0,
			class: de(["tariff-plan", {
				"tariff-plan--compact": e.compact,
				"sax-card": !e.compact
			}]),
			"aria-labelledby": `${L(a)}-tariff`
		}, [
			K("header", pu, [K("h2", {
				class: "card-heading",
				id: `${L(a)}-tariff`
			}, [q(Z, {
				name: "tariff",
				badge: ""
			}), J(F(f.value.tariff), 1)], 8, mu), q(yc, null, {
				default: Nn(() => [K("button", {
					ref_key: "editButton",
					ref: me,
					type: "button",
					disabled: e.blocked || ue.value || !De.value || le.value && Te.value,
					"aria-expanded": le.value,
					"aria-controls": `${L(a)}-editor`,
					onClick: n[0] ||= (e) => le.value ? Be() : Me()
				}, F(ue.value ? f.value[fe.value] : le.value ? f.value.save : f.value.edit), 9, hu), le.value ? (U(), W("button", {
					key: 0,
					type: "button",
					disabled: ue.value,
					onClick: Ne
				}, F(f.value.cancel), 9, gu)) : Y("", !0)]),
				_: 1
			})]),
			ue.value ? (U(), W("p", _u, F(f.value[fe.value]), 1)) : Y("", !0),
			!le.value && !e.compact ? (U(), W("p", vu, F(f.value.introduction), 1)) : Y("", !0),
			e.compact && !le.value ? (U(), W("div", yu, [
				O.value.length ? (U(), W("ul", bu, [(U(!0), W(H, null, V(O.value, (e, t) => (U(), W("li", { key: t }, [K("span", null, [
					J(F(f.value.everyDay) + " " + F(se(e.start)) + " – " + F(se(e.end)), 1),
					ce(e) ? (U(), W("span", xu, " (" + F(ce(e)) + ")", 1)) : Y("", !0),
					e.end < e.start ? (U(), W("span", Su, " (" + F(f.value.overnightLabel) + ")", 1)) : Y("", !0)
				]), K("span", Cu, [
					ee(e) ? (U(), W("span", wu, F(m.value), 1)) : Y("", !0),
					P(e) && ie(e.price_eur_kwh) ? (U(), W("strong", Tu, F(f.value.now), 1)) : (U(), W("strong", Eu, F(g(e.price_eur_kwh)), 1)),
					s.value && !(P(e) && ie(e.price_eur_kwh)) ? (U(), W("small", Du, [J(F(f.value.stored) + ": " + F(l(c(e.price_eur_kwh)?.stored_ct_kwh)), 1), L(o).restricted.value && c(e.price_eur_kwh)?.profitable === !1 ? (U(), W(H, { key: 0 }, [J(" · " + F(f.value.skipped), 1)], 64)) : Y("", !0)])) : Y("", !0)
				])]))), 128))])) : (U(), W("p", Ou, F(f.value.noWindows), 1)),
				e.standardPrice ? Y("", !0) : (U(), W("div", ku, [K("span", null, [J(F(f.value.base), 1), K("small", null, F(f.value.remaining), 1)]), K("span", Au, [
					te.value ? (U(), W("span", ju, F(f.value.low), 1)) : Y("", !0),
					K("strong", null, F(g(T.value.base_price_eur_kwh)), 1),
					s.value ? (U(), W("small", Mu, F(f.value.stored) + ": " + F(l(c(T.value.base_price_eur_kwh)?.stored_ct_kwh)), 1)) : Y("", !0)
				])])),
				A.value && E.value && T.value.next_price_change_at ? (U(), W("p", Nu, F(f.value.next) + " · " + F(v(T.value.next_price_change_at)), 1)) : Y("", !0),
				!A.value && typeof k.value == "string" && k.value ? (U(), W("p", Pu, F(f.value.technicalReason) + ": " + F(k.value), 1)) : Y("", !0),
				u.value ? (U(), W("p", Fu, F(f.value.fixedTimeImpact), 1)) : L(o).status.value ? (U(), W("p", Iu, F(L(o).status.value), 1)) : d.value && !u.value ? (U(), W("p", Lu, F(ae.value), 1)) : !u.value && j.value ? (U(), W("p", Ru, [N.value ? (U(), W(H, { key: 0 }, [J(F(f.value.lowUntil) + " " + F(M.value) + ".", 1)], 64)) : (U(), W(H, { key: 1 }, [J(F(f.value.notLow), 1)], 64))])) : !u.value && (y.value || !E.value) ? (U(), W("p", zu, F(f.value.awaitingTariff), 1)) : u.value ? Y("", !0) : (U(), W("p", Bu, F(f.value.noLowTariff), 1))
			])) : Y("", !0),
			Ee.value ? (U(), W("p", Vu, F(f.value.saved), 1)) : Y("", !0),
			Oe.value && !(we.value && e.compact && le.value) ? (U(), W("p", {
				key: 4,
				id: `${L(a)}-error`,
				role: "alert",
				class: "tariff-plan__error"
			}, F(Oe.value), 9, Hu)) : Y("", !0),
			le.value ? (U(), W("form", {
				key: 5,
				id: `${L(a)}-editor`,
				ref_key: "editor",
				ref: pe,
				class: "tariff-plan__editor",
				"aria-busy": ue.value,
				novalidate: "",
				onSubmit: po(Be, ["prevent"])
			}, [
				he.value?.base_price_ct_kwh === null ? (U(), W("p", Wu, F(f.value.first), 1)) : Y("", !0),
				K("fieldset", { disabled: ue.value || !De.value }, [
					K("p", Ku, F(f.value.gross), 1),
					K("div", qu, [K("h3", null, F(f.value.baseSection), 1), q(ou, {
						modelValue: ge.value,
						"onUpdate:modelValue": n[1] ||= (e) => ge.value = e,
						name: "base_price",
						label: `${f.value.base} (ct/kWh)`,
						hint: f.value.baseHint,
						error: Re.value?.base.error
					}, null, 8, [
						"modelValue",
						"label",
						"hint",
						"error"
					])]),
					K("div", Ju, [
						K("h3", null, F(f.value.windowsSection), 1),
						K("p", Yu, F(f.value.windowsHint), 1),
						K("p", {
							id: `${L(a)}-time-hint`,
							class: "tariff-plan__hint"
						}, F(f.value.timeHint), 9, Xu),
						be.value.length ? Y("", !0) : (U(), W("p", Zu, F(f.value.noWindows), 1)),
						(U(!0), W(H, null, V(be.value, (e, t) => (U(), W("div", {
							key: e.key,
							class: "tariff-plan__window"
						}, [
							K("span", Qu, F(f.value.window) + " " + F(t + 1), 1),
							Re.value?.overlaps.size && t === Math.min(...Re.value.overlaps) ? (U(), W("span", {
								key: 0,
								id: `${L(a)}-overlap`,
								class: "tariff-plan__error tariff-plan__overlap",
								role: "alert"
							}, F(f.value.overlap), 9, $u)) : Y("", !0),
							(U(), W(H, null, V(["start", "end"], (n) => q(ou, {
								key: n,
								modelValue: e[n],
								"onUpdate:modelValue": (t) => e[n] = t,
								name: `window_${e.key}_${n}`,
								"window-label": `${f.value.window} ${t + 1}`,
								label: n === "start" ? f.value.from : f.value.to,
								"time-hint-id": `${L(a)}-time-hint`,
								error: Re.value?.windows[t][n === "start" ? "startError" : "endError"],
								"overlap-id": Re.value?.overlaps.has(t) ? `${L(a)}-overlap` : void 0
							}, null, 8, [
								"modelValue",
								"onUpdate:modelValue",
								"name",
								"window-label",
								"label",
								"time-hint-id",
								"error",
								"overlap-id"
							])), 64)),
							q(ou, {
								modelValue: e.price,
								"onUpdate:modelValue": (t) => e.price = t,
								name: `window_${e.key}_price`,
								"window-label": `${f.value.window} ${t + 1}`,
								label: `${f.value.price} (ct/kWh)`,
								error: Re.value?.windows[t].price.error
							}, null, 8, [
								"modelValue",
								"onUpdate:modelValue",
								"name",
								"window-label",
								"label",
								"error"
							]),
							K("button", {
								type: "button",
								class: "tariff-plan__remove",
								"aria-label": `${f.value.window} ${t + 1}: ${f.value.remove}`,
								onClick: (e) => Fe(t)
							}, F(f.value.remove), 9, ed)
						]))), 128)),
						be.value.length < 8 ? (U(), W("button", {
							key: 1,
							type: "button",
							class: "tariff-plan__add",
							onClick: Pe
						}, F(f.value.add), 1)) : Y("", !0),
						be.value.length ? (U(), W("p", td, F(f.value.overnight), 1)) : Y("", !0)
					]),
					K("div", nd, [K("h3", null, F(f.value.feedSection), 1), q(ou, {
						modelValue: _e.value,
						"onUpdate:modelValue": n[2] ||= (e) => _e.value = e,
						name: "feed_in_price",
						label: `${f.value.feed} (ct/kWh)`,
						hint: f.value.feedHint,
						error: Re.value?.feed.error
					}, null, 8, [
						"modelValue",
						"label",
						"hint",
						"error"
					])]),
					e.compact && !he.value?.internal_pv ? (U(), W("details", {
						key: 0,
						class: "tariff-plan__details tariff-plan__pv-details",
						open: ye.value
					}, [
						K("summary", null, F(f.value.pvDetails), 1),
						K("p", id, F(f.value.pvHint), 1),
						q(du, {
							modelValue: ve.value,
							"onUpdate:modelValue": [n[3] ||= (e) => ve.value = e, n[4] ||= (e) => we.value && (Se.value = null)],
							hass: e.hass,
							label: ye.value ? f.value.pvRequired : f.value.pv,
							invalid: we.value,
							"described-by": we.value ? `${L(a)}-error` : void 0
						}, null, 8, [
							"modelValue",
							"hass",
							"label",
							"invalid",
							"described-by"
						]),
						we.value ? (U(), W("p", {
							key: 0,
							id: `${L(a)}-error`,
							class: "tariff-plan__error",
							role: "alert"
						}, F(Oe.value), 9, ad)) : Y("", !0)
					], 8, rd)) : Y("", !0),
					K("div", od, [
						K("strong", null, F(f.value.impact), 1),
						K("p", null, F(p.value ?? f.value.impactHint), 1),
						K("p", null, F(f.value.saveHint), 1)
					])
				], 8, Gu),
				K("div", sd, [q(yc, null, {
					default: Nn(() => [K("button", {
						type: "submit",
						class: "tariff-plan__save",
						disabled: ue.value || !De.value || Te.value
					}, F(ue.value ? f.value[fe.value] : f.value.save), 9, cd), K("button", {
						type: "button",
						disabled: ue.value,
						onClick: Ne
					}, F(f.value.cancel), 9, ld)]),
					_: 1
				}), Te.value ? (U(), W("button", {
					key: 0,
					type: "button",
					disabled: ue.value || !De.value,
					onClick: Me
				}, F(f.value.reload), 9, ud)) : Y("", !0)])
			], 40, Uu)) : Y("", !0),
			!le.value && !e.compact && !y.value ? (U(), W("div", dd, [K("p", fd, [K("span", null, F(f.value.currentPrice), 1), K("strong", null, F(A.value ? _.value : f.value.unavailable), 1)]), d.value && !u.value ? (U(), W("p", pd, F(ae.value), 1)) : !u.value && j.value ? (U(), W("p", md, [
				K("strong", null, F(f.value.lowTariffPrice) + ":", 1),
				J(" " + F(g(T.value.low_tariff_price_eur_kwh)) + ". ", 1),
				N.value ? (U(), W(H, { key: 0 }, [J(F(f.value.lowUntil) + " " + F(M.value) + ". ", 1)], 64)) : (U(), W(H, { key: 1 }, [J(F(f.value.notLow), 1)], 64))
			])) : u.value ? Y("", !0) : (U(), W("p", hd, F(f.value.noLowTariff), 1))])) : Y("", !0),
			!le.value && !e.compact && A.value && T.value.next_price_change_at && !y.value ? (U(), W("p", gd, [K("strong", null, F(f.value.next) + ":", 1), J(" " + F(v(T.value.next_price_change_at)), 1)])) : Y("", !0),
			!le.value && !e.compact ? (U(), W("details", _d, [
				K("summary", null, F(f.value.allPrices), 1),
				K("div", {
					class: "tariff-plan__scroll",
					tabindex: "0",
					role: "region",
					"aria-label": f.value.allPrices
				}, [K("table", yd, [K("thead", null, [K("tr", null, [
					K("th", bd, F(f.value.status), 1),
					K("th", xd, F(f.value.from), 1),
					K("th", Sd, F(f.value.to), 1),
					K("th", Cd, F(f.value.price), 1)
				])]), K("tbody", null, [(U(!0), W(H, null, V(O.value, (e, t) => (U(), W("tr", {
					key: t,
					class: de({
						"tariff-plan__current": P(e),
						"tariff-plan__low": ee(e)
					})
				}, [
					K("td", null, F(ne(P(e), ee(e))), 1),
					K("td", null, F(se(e.start)), 1),
					K("td", null, F(se(e.end)), 1),
					K("td", null, F(g(e.price_eur_kwh)), 1)
				], 2))), 128)), K("tr", { class: de({
					"tariff-plan__current": oe.value,
					"tariff-plan__low": te.value
				}) }, [
					K("td", null, F(ne(oe.value, te.value)), 1),
					K("td", wd, F(f.value.base), 1),
					K("td", null, F(g(T.value.base_price_eur_kwh)), 1)
				], 2)])])], 8, vd),
				K("p", null, [K("strong", null, F(f.value.feed) + ":", 1), J(" " + F(g(T.value.feed_in_price_eur_kwh)), 1)]),
				!A.value && !y.value ? (U(), W("p", Td, [J(F(f.value.noPrice), 1), typeof k.value == "string" && k.value ? (U(), W("span", Ed, F(f.value.technicalReason) + ": " + F(k.value), 1)) : Y("", !0)])) : Y("", !0)
			])) : Y("", !0),
			K("details", Dd, [
				K("summary", null, F(f.value.details), 1),
				K("p", null, F(p.value ?? f.value.rule), 1),
				K("p", null, F(f.value.configure), 1)
			])
		], 10, fu)) : Y("", !0);
	}
}), [["styles", [".tariff-plan{min-width:0;color:var(--primary-text-color,#212121);padding:24px}.tariff-plan h2{margin:0 0 20px;font-size:18px;font-weight:500;line-height:1.5}.tariff-plan__introduction{color:var(--secondary-text-color,#666);margin:0 0 16px}.tariff-plan__compact-summary{margin:0}.tariff-plan__periods{margin:12px 0;padding:0;list-style:none}.tariff-plan__periods li{border-top:1px solid var(--divider-color,#e0e0e0);flex-wrap:wrap;justify-content:space-between;gap:4px 12px;padding:10px 0;line-height:1.5;display:flex}.tariff-plan__period-price{flex-wrap:wrap;align-items:center;gap:8px;display:flex}.tariff-plan__badge{border:1px solid var(--success-color,#43a047);border-radius:6px;margin-inline-start:8px;padding:2px 7px;font-size:12px;font-weight:500;line-height:1.5;display:inline-block}.tariff-plan__periods strong{white-space:nowrap}.tariff-plan__step{margin:20px 0}.tariff-plan__step h3{margin:0 0 10px;font-size:15px;line-height:1.5}.tariff-plan__step>.tariff-plan__field{max-width:460px}.tariff-plan__step>.tariff-plan__field input{max-width:240px}.tariff-plan__step .tariff-plan__hint{margin-top:0}.tariff-plan__impact{background:var(--secondary-background-color,#f5f5f5);border-radius:8px;margin:16px 0;padding:14px;font-size:14px;line-height:1.6}.tariff-plan__impact p{margin:6px 0}.tariff-plan__empty{color:var(--secondary-text-color,#666);font-size:14px}.tariff-plan__overview{grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:12px;display:grid}.tariff-plan__overview>p{margin:0}.tariff-plan__current-price{background:var(--secondary-background-color,#f5f5f5);border-radius:8px;flex-direction:column;gap:4px;padding:12px;display:flex}.tariff-plan__current-price>span{color:var(--secondary-text-color,#666);font-size:14px}.tariff-plan__current-price>strong{font-variant-numeric:tabular-nums;font-size:26px}.tariff-plan__low-status{padding:12px 0;font-size:14px}.tariff-plan__low-unavailable{border-inline-start:3px solid var(--warning-color,#ff9800);padding-inline-start:12px;font-size:14px}.tariff-plan p{overflow-wrap:anywhere;line-height:1.6}.tariff-plan p:last-child{margin-bottom:0}.tariff-plan__scroll{overflow-x:auto}.tariff-plan__table{border-collapse:collapse;font-variant-numeric:tabular-nums;width:100%;line-height:1.5}.tariff-plan__table th,.tariff-plan__table td{text-align:left;white-space:nowrap;border-bottom:1px solid var(--divider-color,#e0e0e0);padding:10px 8px}.tariff-plan__table th:last-child,.tariff-plan__table td:last-child{text-align:right}.tariff-plan__current{background:var(--secondary-background-color,color-mix(in srgb, currentColor 8%, transparent));font-weight:600}.tariff-plan__header{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:12px;display:flex}.tariff-plan__header h2{margin:0}.tariff-plan button{font:inherit;cursor:pointer;min-height:44px;color:var(--primary-color,#03a9f4);border:1px solid var(--divider-color,#e0e0e0);background:0 0;border-radius:8px;padding:8px 12px}.tariff-plan button:disabled{cursor:default;opacity:.5}.tariff-plan button:focus-visible,.tariff-plan input:focus-visible,.tariff-plan summary:focus-visible,.tariff-plan__scroll:focus-visible{outline:2px solid var(--primary-color,#03a9f4);outline-offset:2px}.tariff-plan__editor{margin-bottom:16px}.tariff-plan__editor fieldset{border:0;min-width:0;margin:0;padding:0}.tariff-plan__field{flex-direction:column;gap:6px;min-width:0;font-size:14px;display:flex}.tariff-plan__editor input{box-sizing:border-box;border:1px solid var(--divider-color,#bbb);width:100%;min-width:0;min-height:44px;font:inherit;font-variant-numeric:tabular-nums;color:var(--primary-text-color,#212121);background:var(--card-background-color,#fff);border-radius:6px;padding:10px}.tariff-plan__editor small,.tariff-plan__hint{color:var(--secondary-text-color,#666);font-size:13px}.tariff-plan__window{border-top:1px solid var(--divider-color,#e0e0e0);grid-template-columns:repeat(2,minmax(0,1fr));align-items:start;gap:12px;margin-top:20px;padding-top:16px;display:grid}.tariff-plan__overlap{grid-column:1/-1}.tariff-plan__window-name{grid-column:1/-1;font-size:14px;font-weight:600}.tariff-plan__window .tariff-plan__field:last-of-type{grid-column:1}.tariff-plan__remove{place-self:end}.tariff-plan__add{margin-top:16px}.tariff-plan__actions{flex-wrap:wrap;gap:8px;display:flex}.tariff-plan__error{color:var(--error-color,color-mix(in srgb, #db4437 70%, var(--primary-text-color,#212121)));overflow-wrap:anywhere;line-height:1.5}.tariff-plan__details{margin-top:14px;font-size:14px}.tariff-plan__details summary{cursor:pointer;color:var(--secondary-text-color,#666);box-sizing:border-box;min-height:44px;padding:12px 0;line-height:1.5}@media (max-width:400px){.tariff-plan__window{grid-template-columns:minmax(0,1fr)}}@media (max-width:600px){.tariff-plan{padding:20px}}@container sax-content (width>=860px){.tariff-plan{padding:18px}.tariff-plan h2{margin-bottom:12px;font-size:16px}.tariff-plan p{margin-top:10px;line-height:1.5}.tariff-plan__table th,.tariff-plan__table td{padding:7px 8px}}.tariff-plan.tariff-plan--compact{box-shadow:none;background:0 0;border:0;border-radius:0;padding:0}.tariff-plan--compact .tariff-plan__header{border-bottom:1px solid var(--divider-color,#ddd);margin-bottom:14px;padding-bottom:12px}.tariff-plan--compact .tariff-plan__header h2{margin:0;font-size:18px}.tariff-plan--compact .tariff-plan__header button{flex-shrink:0}.tariff-plan--compact .tariff-plan__low-status{text-align:right;margin:0;padding:0}.tariff-plan__low-status>span{color:var(--secondary-text-color,#666);display:block}.tariff-plan__low-status>strong{font-size:20px;font-weight:500;display:block}.tariff-plan__base-row,.tariff-plan__feed-row{border-top:1px solid var(--divider-color,#ddd);justify-content:space-between;align-items:center;gap:8px 12px;padding:10px 0;display:flex}.tariff-plan__base-row small{color:var(--secondary-text-color,#666);font-size:13px;display:block}.tariff-plan__feed-row>span{color:var(--secondary-text-color,#666)}.tariff-plan__feed-row strong{white-space:nowrap;font-weight:500}.tariff-plan--compact .tariff-plan__periods{margin:0}.tariff-plan--compact .tariff-plan__period-status{color:var(--secondary-text-color,#666);font-size:13px}.tariff-plan--compact .tariff-plan__impact{margin:10px 0 0;padding:8px 10px}.tariff-plan--compact>.tariff-plan__details{border-top:1px solid var(--divider-color,#ddd);margin-top:8px}"]]]);
//#endregion
//#region src/tariff-chart.ts
function kd(e, t = 1e3) {
	let n = Date.parse(e?.start ?? ""), r = Date.parse(e?.end ?? ""), i = Number.isFinite(n) && Number.isFinite(r) && r > n ? (e?.slots ?? []).flatMap((e) => {
		let t = Date.parse(e.start), i = Date.parse(e.end);
		return Number.isFinite(t) && Number.isFinite(i) && i > t && t >= n && i <= r && Number.isFinite(e.price_ct_kwh) ? [{
			...e,
			from: t,
			to: i
		}] : [];
	}).sort((e, t) => e.from - t.from) : [];
	i.some((e, t) => t > 0 && e.from < i[t - 1].to) && i.splice(0);
	let a = Math.min(0, ...i.map((e) => e.price_ct_kwh)), o = Math.max(0, ...i.map((e) => e.price_ct_kwh)), s = Math.max(1, (o - a) * .12), c = a - s, l = o + s, u = (e) => 48 + (e - n) / (r - n) * (t - 60), d = (e) => 26 + (l - e) / (l - c) * 184, f = "";
	return i.forEach((e, t) => {
		let n = i[t - 1];
		f += n && n.to === e.from ? ` V ${d(e.price_ct_kwh)}` : ` M ${u(e.from)} ${d(e.price_ct_kwh)}`, f += ` H ${u(e.to)}`;
	}), {
		start: n,
		end: r,
		slots: i,
		min: c,
		max: l,
		x: u,
		y: d,
		path: f,
		ticks: [.../* @__PURE__ */ new Set([
			a,
			0,
			a + (o - a) / 2,
			o
		])].sort((e, t) => e - t)
	};
}
//#endregion
//#region src/components/TariffPriceChart.vue?vue&type=script&setup=true&lang.ts
var Ad = ["aria-busy"], jd = {
	key: 0,
	role: "status"
}, Md = {
	key: 1,
	class: "tariff-price-chart__empty",
	role: "status"
}, Nd = {
	key: 0,
	class: "tariff-price-chart__partial"
}, Pd = ["viewBox", "aria-label"], Fd = [
	"x2",
	"y1",
	"y2"
], Id = ["y"], Ld = ["d"], Rd = ["x1", "x2"], zd = ["x"], Bd = { key: 2 }, Vd = [
	"x1",
	"x2",
	"y1",
	"y2"
], Hd = ["x", "text-anchor"], Ud = {
	class: "tariff-price-chart__detail",
	"aria-live": "polite"
}, Wd = { class: "tariff-price-chart__scroll" }, Gd = /*#__PURE__*/ Eo(/* @__PURE__ */ B({
	__name: "TariffPriceChart",
	props: {
		series: { type: [Object, null] },
		hass: { type: Object },
		loading: { type: Boolean }
	},
	setup(e) {
		let t = e, n = X(() => t.hass?.language?.startsWith("de") ?? !0), r = X(() => n.value ? {
			empty: "Für diesen Tag sind noch keine Preise verfügbar.",
			partial: "Für Teile des Tages fehlen Preise. Die Lücken werden nicht aufgefüllt.",
			loading: "Preise werden geladen …",
			title: "Strompreise im Tagesverlauf in Cent pro Kilowattstunde",
			hint: "Preisdetails durch Antippen oder mit den Pfeiltasten.",
			table: "Preise als Tabelle",
			from: "Von",
			to: "Bis",
			price: "Preis",
			gap: "Keine Preisdaten",
			now: "Jetzt"
		} : {
			empty: "Prices are not available for this day yet.",
			partial: "Prices are missing for parts of the day. Gaps remain empty.",
			loading: "Loading prices …",
			title: "Electricity prices throughout the day in cents per kilowatt hour",
			hint: "Tap the chart or use the arrow keys for price details.",
			table: "Prices as a table",
			from: "From",
			to: "To",
			price: "Price",
			gap: "No price data",
			now: "Now"
		}), i = /* @__PURE__ */ I(), a = /* @__PURE__ */ I(620), o;
		cr(() => {
			typeof ResizeObserver > "u" || !i.value || (o = new ResizeObserver((e) => {
				a.value = Math.max(180, e[0]?.contentRect.width ?? 620);
			}), o.observe(i.value));
		}), ur(() => o?.disconnect());
		let s = X(() => kd(t.series, a.value)), c = /* @__PURE__ */ I(null);
		z(() => t.series?.start, () => {
			c.value = null;
		});
		let l = (e) => gs(e, t.hass, 2) ?? "—", u = X(() => {
			if (!t.series) return !1;
			try {
				let e = new Intl.DateTimeFormat("en", {
					timeZone: t.series.time_zone,
					timeZoneName: "shortOffset"
				}), n = (t) => e.formatToParts(new Date(t)).find((e) => e.type === "timeZoneName")?.value;
				return n(Date.parse(t.series.start)) !== n(Date.parse(t.series.end) - 1);
			} catch {
				return !1;
			}
		}), d = (e, n = !1) => _s(e, t.hass, {
			...n && u.value ? {
				hour: "2-digit",
				minute: "2-digit",
				timeZoneName: "shortOffset"
			} : { timeStyle: "short" },
			timeZone: t.series?.time_zone
		}) ?? "—", f = X(() => {
			let e = c.value;
			return e === null ? -1 : s.value.slots.findIndex((t) => e >= t.from && e < t.to);
		}), p = X(() => s.value.slots[f.value]), m = X(() => Date.parse(t.series?.now ?? "")), h = X(() => m.value >= s.value.start && m.value < s.value.end), g = X(() => [
			s.value.start,
			s.value.start + (s.value.end - s.value.start) / 2,
			s.value.end
		]);
		function _(e) {
			let t = e.currentTarget.getBoundingClientRect(), n = (e.clientX - t.left) / t.width * a.value;
			c.value = s.value.start + (n - 48) / (a.value - 60) * (s.value.end - s.value.start);
		}
		function v(e) {
			if (![
				"ArrowLeft",
				"ArrowRight",
				"Home",
				"End"
			].includes(e.key) || !s.value.slots.length) return;
			e.preventDefault();
			let t = e.key === "Home" ? 0 : e.key === "End" ? s.value.slots.length - 1 : Math.max(0, Math.min(s.value.slots.length - 1, f.value + (e.key === "ArrowRight" ? 1 : -1)));
			c.value = s.value.slots[t].from;
		}
		return (t, n) => (U(), W("div", {
			ref_key: "container",
			ref: i,
			class: "tariff-price-chart",
			"aria-busy": e.loading
		}, [e.loading && !e.series ? (U(), W("p", jd, F(r.value.loading), 1)) : s.value.slots.length ? (U(), W(H, { key: 2 }, [
			e.series?.status === "partial" ? (U(), W("p", Nd, F(r.value.partial), 1)) : Y("", !0),
			(U(), W("svg", {
				viewBox: `0 0 ${a.value} 252`,
				preserveAspectRatio: "none",
				role: "img",
				"aria-label": `${r.value.title}. ${r.value.hint}`,
				tabindex: "0",
				onPointermove: _,
				onPointerdown: _,
				onKeydown: v
			}, [
				K("title", null, F(r.value.title), 1),
				n[0] ||= K("text", {
					x: "48",
					y: "15"
				}, "ct/kWh", -1),
				(U(!0), W(H, null, V(s.value.ticks, (e) => (U(), W("g", { key: e }, [K("line", {
					x1: "48",
					x2: a.value - 12,
					y1: s.value.y(e),
					y2: s.value.y(e),
					class: "tariff-price-chart__grid"
				}, null, 8, Fd), K("text", {
					x: "40",
					y: s.value.y(e) + 4,
					"text-anchor": "end"
				}, F(l(e)), 9, Id)]))), 128)),
				K("path", {
					d: s.value.path,
					class: "tariff-price-chart__line"
				}, null, 8, Ld),
				h.value ? (U(), W("line", {
					key: 0,
					x1: s.value.x(m.value),
					x2: s.value.x(m.value),
					y1: "25",
					y2: "216",
					class: "tariff-price-chart__now"
				}, null, 8, Rd)) : Y("", !0),
				h.value ? (U(), W("text", {
					key: 1,
					x: Math.max(68, Math.min(a.value - 30, s.value.x(m.value))),
					y: "23",
					"text-anchor": "middle"
				}, F(r.value.now), 9, zd)) : Y("", !0),
				p.value ? (U(), W("g", Bd, [K("line", {
					x1: s.value.x(p.value.from),
					x2: s.value.x(p.value.to),
					y1: s.value.y(p.value.price_ct_kwh),
					y2: s.value.y(p.value.price_ct_kwh),
					class: "tariff-price-chart__selected"
				}, null, 8, Vd)])) : Y("", !0),
				(U(!0), W(H, null, V(g.value, (e, t) => (U(), W("text", {
					key: e,
					x: s.value.x(e),
					y: "244",
					"text-anchor": t === 0 ? "start" : t === 2 ? "end" : "middle"
				}, F(t === 2 ? "24:00" : d(new Date(e).toISOString())), 9, Hd))), 128))
			], 40, Pd)),
			K("p", Ud, F(p.value ? `${d(p.value.start, !0)}–${d(p.value.end, !0)} · ${l(p.value.price_ct_kwh)} ct/kWh` : c.value === null ? r.value.hint : r.value.gap), 1),
			K("details", null, [K("summary", null, F(r.value.table), 1), K("div", Wd, [K("table", null, [K("thead", null, [K("tr", null, [
				K("th", null, F(r.value.from), 1),
				K("th", null, F(r.value.to), 1),
				K("th", null, F(r.value.price), 1)
			])]), K("tbody", null, [(U(!0), W(H, null, V(s.value.slots, (e) => (U(), W("tr", { key: e.start }, [
				K("td", null, F(d(e.start, !0)), 1),
				K("td", null, F(d(e.end, !0)), 1),
				K("td", null, F(l(e.price_ct_kwh)) + " ct/kWh", 1)
			]))), 128))])])])])
		], 64)) : (U(), W("div", Md, F(r.value.empty), 1))], 8, Ad));
	}
}), [["styles", [".tariff-price-chart{min-width:0}.tariff-price-chart svg{touch-action:pan-y;width:100%;height:240px;display:block;overflow:visible}.tariff-price-chart svg text{fill:var(--secondary-text-color,#666);font-size:14px}.tariff-price-chart__line{fill:none;stroke:var(--primary-color,#03a9f4);stroke-width:3px;vector-effect:non-scaling-stroke}.tariff-price-chart__grid{stroke:var(--divider-color,#ddd);vector-effect:non-scaling-stroke}.tariff-price-chart__now{stroke:var(--secondary-text-color,#666);stroke-dasharray:4;vector-effect:non-scaling-stroke}.tariff-price-chart__selected{stroke:var(--success-color,#38964b);stroke-width:6px;vector-effect:non-scaling-stroke}.tariff-price-chart__empty{text-align:center;min-height:240px;color:var(--secondary-text-color,#666);place-items:center;display:grid}.tariff-price-chart__detail,.tariff-price-chart__partial{min-height:20px;color:var(--secondary-text-color,#666);font-size:14px}.tariff-price-chart summary{cursor:pointer;min-height:32px;padding:6px 0}.tariff-price-chart__scroll{overflow:auto}.tariff-price-chart table{border-collapse:collapse;font-variant-numeric:tabular-nums;width:100%}.tariff-price-chart th,.tariff-price-chart td{text-align:left;border-bottom:1px solid var(--divider-color,#ddd);white-space:nowrap;padding:8px}.tariff-price-chart th:last-child,.tariff-price-chart td:last-child{text-align:right}"]]]);
//#endregion
//#region src/charging-rule.ts
function Kd(e) {
	let t = Yn("editor"), n = /* @__PURE__ */ I(e());
	return z(e, (e) => {
		e && (n.value = !0);
	}), {
		visited: n,
		controls: {
			submit: () => t.value?.submit() ?? Promise.resolve(!1),
			reset: () => t.value?.reset() ?? !0,
			pending: X(() => t.value?.pending ?? !1)
		}
	};
}
var qd = [
	"absolute",
	"relative",
	"smart",
	"fixed_time",
	"off"
], Jd = [
	"fixed",
	"all_low_tariffs",
	"bridge",
	"fixed_time"
], Yd = {
	fixed: "battery",
	all_low_tariffs: "tariff",
	bridge: "sun",
	fixed_time: "clock",
	absolute: "tariff",
	relative: "chart",
	smart: "battery",
	off: "plug"
};
function Xd(e, t) {
	let n = t == null ? null : new Intl.NumberFormat(e ? "de" : "en", { maximumFractionDigits: 4 }).format(t) + " ct/kWh";
	return e ? {
		fixed: [
			"Festes Ziel",
			"Zum günstigsten Tagespreis",
			"Startet unter dem eingestellten Ladestand und lädt bis zum Netzladeziel."
		],
		all_low_tariffs: [
			"Alle Niedrigtarife",
			n ? `Alle Fenster unter ${n}` : "Standardpreis fehlt",
			"Lädt in jedem Zeitfenster unter dem Standardpreis, solange das Netzladeziel noch nicht erreicht ist."
		],
		bridge: [
			"Bis zum Solarstrom",
			"Bedarf bis zum PV-Start",
			"Deckt den erwarteten Bedarf bis zum nächsten Solarstrom. Das Netzladeziel begrenzt die Ladung."
		],
		fixed_time: [
			"Feste Startzeit",
			"Täglich ab einer Uhrzeit",
			"Lädt ab dieser Uhrzeit ohne Startschwelle."
		],
		absolute: [
			"Preisgrenze",
			"Bis zu einem festen Preis",
			"Bei günstigen Preisen darf der Speicher bis zur gemeinsamen Grenze für Netz und Solar laden."
		],
		relative: [
			"Günstigste Stunden",
			"Niedrigste Preise in 24 h",
			"Begrenzt die Ladezeit pro 24 Stunden. Keine feste Preisgrenze."
		],
		smart: [
			"Nach Bedarf",
			"Verbrauch und PV einplanen",
			"Plant günstige Stunden nach dem erwarteten Bedarf. Keine feste Preisgrenze."
		],
		off: [
			"Keine automatische Ladung",
			"Preisstrategie aus",
			"Diese Strategie verhindert die automatische Netzladung auch bei eingeschalteter Automatik."
		]
	} : {
		fixed: [
			"Fixed target",
			"Lowest daily rate",
			"Starts below the chosen charge level and charges up to the grid target."
		],
		all_low_tariffs: [
			"All low tariffs",
			n ? `All periods below ${n}` : "Standard price missing",
			"Charges in every period below the standard price until the grid target is reached."
		],
		bridge: [
			"Until solar starts",
			"Cover demand until solar starts",
			"Covers expected demand until solar production starts. The grid target limits charging."
		],
		fixed_time: [
			"Fixed start time",
			"Daily from a set time",
			"Charges from this time without a start threshold."
		],
		absolute: [
			"Price cap",
			"Up to a fixed price",
			"At low prices the battery can charge to the shared limit for grid and solar."
		],
		relative: [
			"Cheapest hours",
			"Lowest rates in 24\xA0h",
			"Limits charging time per 24 hours. No fixed price cap."
		],
		smart: [
			"Based on demand",
			"Consider usage and solar",
			"Plans cheap hours based on expected demand. No fixed price cap."
		],
		off: [
			"No automatic charging",
			"Price strategy off",
			"This strategy prevents automatic grid charging even when automation is enabled."
		]
	};
}
//#endregion
//#region src/components/ChargingNumberFields.vue?vue&type=script&setup=true&lang.ts
var Zd = ["aria-busy"], Qd = ["data-field", "aria-busy"], $d = { class: "entity-control__description" }, ef = ["for"], tf = ["id", "hidden"], nf = ["id"], rf = { class: "entity-control__input" }, af = [
	"id",
	"value",
	"min",
	"max",
	"step",
	"disabled",
	"aria-describedby",
	"aria-invalid",
	"onInput"
], of = ["id"], sf = {
	key: 0,
	class: "entity-control__error",
	role: "alert"
}, cf = {
	key: 1,
	role: "status",
	"aria-live": "polite"
}, lf = /* @__PURE__ */ B({
	__name: "ChargingNumberFields",
	props: {
		fields: { type: Array },
		socThresholdApplies: {
			type: Boolean,
			default: !0
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		checkStartOnApply: { type: Boolean },
		expanded: { type: Boolean }
	},
	emits: ["apply", "reveal"],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, a = In(Ss), o = `sax-charging-number-${qn()}`, s = /* @__PURE__ */ Ft({}), c = /* @__PURE__ */ Ft({}), l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ I(!1), d = 0, f = X(() => a?.language.value === "de" ? {
			pending: "Änderung wird an Home Assistant gesendet …",
			invalid: "Bitte einen gültigen Wert im erlaubten Bereich eingeben.",
			order: "Das Netzladeziel muss mindestens so hoch wie der Ladestart sein.",
			failed: "Die Änderung ist fehlgeschlagen. Bitte erneut versuchen.",
			unavailable: "Nicht verfügbar",
			readonly: "Keine Berechtigung zum Ändern",
			disconnected: "Keine Verbindung zu Home Assistant"
		} : {
			pending: "Sending change to Home Assistant …",
			invalid: "Please enter a valid value within the allowed range.",
			order: "The grid charge target must be at least as high as the start threshold.",
			failed: "The change failed. Please try again.",
			unavailable: "Unavailable",
			readonly: "You do not have permission to change this setting",
			disconnected: "Disconnected from Home Assistant"
		});
		function p(e) {
			return a?.entity("number", e) ?? null;
		}
		let m = X(() => u.value || r.fields.some((e) => p(e.key)?.pending));
		function h(e) {
			return r.disabled || m.value || !a?.ready.value || !p(e)?.canControl;
		}
		function g(e) {
			return e.trim() === "" ? null : Q(e);
		}
		function _(e) {
			let t = s[e];
			return !!t && t.edited && g(t.value) !== g(t.confirmed);
		}
		function v(e, t) {
			if (e === "timed_charge_max_soc" && t === "max") {
				let e = r.fields.some((e) => e.key === "max_soc") ? g(s.max_soc?.value ?? "") : null;
				if (e !== null) return e;
			}
			let n = p(e)?.state?.attributes[t];
			return typeof n == "number" && Number.isFinite(n) ? n : void 0;
		}
		z(() => r.fields.map(({ key: e }) => [
			e,
			p(e)?.metadata.entity_id,
			p(e)?.state?.state
		]), () => {
			for (let { key: e } of r.fields) {
				let t = p(e), n = t?.metadata.entity_id ?? null, r = t?.state?.state ?? "", i = s[e];
				!i || n && n !== i.entityId ? (d += 1, s[e] = {
					entityId: n,
					confirmed: r,
					value: t?.available && g(r) !== null ? r : "",
					edited: !1
				}, delete c[e]) : n && r !== i.confirmed && (i.confirmed = r, (!i.edited || g(i.value) === g(r)) && (i.value = t?.available && g(r) !== null ? r : "", i.edited = !1, delete c[e]));
			}
		}, {
			immediate: !0,
			flush: "sync"
		}), ur(() => {
			d += 1;
		});
		function y(e, t) {
			if (h(e)) return;
			let n = s[e];
			n && (n.value = t.target.value, n.edited = !0, delete c[e], a?.clearControlError("number", e));
		}
		function b(e, t) {
			t instanceof HTMLInputElement ? l.set(e, t) : l.delete(e);
		}
		function x(e) {
			let t = c[e];
			return t ? f.value[t] : p(e)?.error ?? null;
		}
		function S(e) {
			return m.value ? f.value.pending : a?.connected.value ? p(e)?.available ? p(e)?.metadata.can_control ? "" : f.value.readonly : f.value.unavailable : f.value.disconnected;
		}
		function C(e, t) {
			return c[e] = t, r.fields.find((t) => t.key === e)?.extra && !r.expanded ? (i("reveal"), xn(() => l.get(e)?.focus())) : l.get(e)?.focus(), !1;
		}
		function w() {
			m.value || i("apply");
		}
		function T() {
			if (m.value) return !1;
			for (let e of Object.keys(s)) {
				let t = p(e), n = t?.state?.state ?? "", r = t?.available && g(n) !== null ? n : "";
				s[e] = {
					entityId: t?.metadata.entity_id ?? null,
					confirmed: n,
					value: r,
					edited: !1
				};
				let i = l.get(e);
				i && (i.value = r), delete c[e], a?.clearControlError("number", e);
			}
			return !0;
		}
		function E() {
			if (m.value || r.disabled || !a) return null;
			let e = (e, t) => (C(e, t), null);
			for (let { key: e } of r.fields) {
				let t = l.get(e), n = s[e];
				t && n && t.value !== n.value && (n.value = t.value, n.edited = !0, delete c[e], a.clearControlError("number", e));
			}
			let t = r.fields.filter(({ key: e }) => _(e));
			if (!t.length && !r.checkStartOnApply) {
				for (let e of Object.keys(c)) delete c[e];
				return {};
			}
			for (let { key: t } of r.fields) {
				delete c[t];
				let n = p(t);
				if (!n?.available) {
					if (_(t)) return e(t, "unavailable");
					continue;
				}
				if (_(t) && (!n.canControl || !a.ready.value)) return e(t, "readonly");
				let r = g(s[t]?.value ?? ""), i = v(t, "min"), o = v(t, "min_positive"), u = v(t, "max"), d = v(t, "step");
				if (r === null || l.get(t)?.validity.badInput || i === void 0 || u === void 0 || d === void 0 || d <= 0 || i > u || r < i || r > 0 && o !== void 0 && r < o || r > u && (t !== "timed_charge_max_soc" || _(t)) || !Number.isFinite((r - i) / d) || Math.abs((r - i) / d - Math.round((r - i) / d)) > 1e-7) return e(t, "invalid");
			}
			let n = "timed_charge_min_soc", i = "timed_charge_max_soc", o = t.some(({ key: e }) => e === n), u = t.some(({ key: e }) => e === i);
			if (r.socThresholdApplies && (o || u || r.checkStartOnApply)) {
				let t = (e) => r.fields.some((t) => t.key === e) ? g(s[e]?.value ?? "") : p(e)?.available ? g(p(e)?.state?.state ?? "") : null, a = t(n), l = t(i);
				if (a !== null && l !== null && a > l) return o && u && (c[n] = "order"), e(u ? i : n, "order");
			}
			return Object.fromEntries(t.map(({ key: e }) => [e, g(s[e].value)]));
		}
		async function D() {
			let e = E();
			if (!e || !a) return !1;
			let t = r.fields.filter(({ key: t }) => t in e);
			if (!t.length) return !0;
			let n = "timed_charge_min_soc", o = "timed_charge_max_soc", m = t.some(({ key: e }) => e === n), h = t.some(({ key: e }) => e === o);
			u.value = !0;
			let g = d, _ = t.map(({ key: e }) => [e, s[e]?.entityId]);
			try {
				let e = await a.performChargingSettings(Object.fromEntries(t.map(({ key: e }) => [e, s[e].value])));
				if (d !== g || _.some(([e, t]) => p(e)?.metadata.entity_id !== t)) return !1;
				if (!e) {
					let e = t.some(({ key: e }) => p(e)?.error === f.value.order);
					e && m && h && (c[n] = "order", c[o] = "order");
					let r = e ? t.find(({ key: e }) => e === (h ? o : n)) ?? t[0] : t.find(({ key: e }) => p(e)?.error) ?? t[0];
					p(r.key)?.error || (c[r.key] = "failed"), r.extra && i("reveal"), u.value = !1, await xn(), d === g && l.get(r.key)?.focus();
				}
				return e;
			} catch {
				return u.value = !1, await xn(), d === g && C(t[0].key, "failed"), !1;
			} finally {
				u.value = !1;
			}
		}
		return t({
			submit: D,
			prepare: E,
			reset: T,
			pending: m,
			values: X(() => Object.fromEntries(r.fields.map(({ key: e }) => [e, p(e)?.available ? g(s[e]?.value ?? "") : null])))
		}), (t, n) => (U(), W("div", {
			class: "charging-number-fields",
			"aria-busy": m.value
		}, [(U(!0), W(H, null, V(e.fields, (n) => (U(), W(H, { key: n.key }, [n.extra ? mr(t.$slots, "before-extra", {}, void 0, void 0, 0) : Y("", !0), R(K("form", {
			"data-field": n.key,
			class: "entity-control",
			"aria-busy": m.value,
			onSubmit: po(w, ["prevent"])
		}, [
			K("div", $d, [
				K("label", {
					for: `${o}-${n.key}`,
					class: "entity-control__name"
				}, F(n.label), 9, ef),
				K("p", {
					id: `${o}-${n.key}-value`,
					class: "entity-control__value",
					hidden: !_(n.key) && p(n.key)?.available && !c[n.key] && !m.value
				}, F(p(n.key)?.displayValue ?? f.value.unavailable), 9, tf),
				n.hint ? (U(), W("p", {
					key: 0,
					id: `${o}-${n.key}-hint`,
					class: "entity-control__value"
				}, F(n.hint), 9, nf)) : Y("", !0)
			]),
			K("div", rf, [K("input", {
				id: `${o}-${n.key}`,
				ref_for: !0,
				ref: (e) => b(n.key, e),
				value: s[n.key]?.value ?? "",
				type: "number",
				min: v(n.key, "min"),
				max: v(n.key, "max"),
				step: v(n.key, "step"),
				disabled: h(n.key),
				"aria-describedby": [
					`${o}-${n.key}-value`,
					n.hint && `${o}-${n.key}-hint`,
					`${o}-${n.key}-status`
				].filter(Boolean).join(" "),
				"aria-invalid": !!x(n.key),
				required: "",
				onInput: (e) => y(n.key, e),
				onInvalid: po(w, ["prevent"])
			}, null, 40, af)]),
			K("div", {
				id: `${o}-${n.key}-status`,
				class: "entity-control__feedback"
			}, [x(n.key) ? (U(), W("p", sf, F(x(n.key)), 1)) : S(n.key) ? (U(), W("p", cf, F(S(n.key)), 1)) : Y("", !0)], 8, of)
		], 40, Qd), [[ha, !n.extra || e.expanded]])], 64))), 128))], 8, Zd));
	}
}), uf = [
	"value",
	"disabled",
	"aria-invalid",
	"aria-describedby"
], df = ["id"], ff = ["id"], pf = /*#__PURE__*/ Eo(/* @__PURE__ */ B({
	__name: "FixedTimeChargingInput",
	props: {
		modelValue: { type: String },
		disabled: { type: Boolean },
		error: { type: [String, null] }
	},
	emits: ["update:modelValue", "apply"],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, a = In(Ss), o = /* @__PURE__ */ I(), s = `sax-fixed-start-${qn()}`, c = X(() => a?.language.value === "de" ? {
			start: "Täglicher Ladestart",
			hint: "Lädt ab dieser Uhrzeit ohne Startschwelle. Die Gesamtgrenze gilt auch für Solarstrom.",
			invalid: "Bitte eine vollständige Uhrzeit im Format HH:MM eingeben, zum Beispiel 02:00."
		} : {
			start: "Daily charging start",
			hint: "Charges from this time without a start threshold. The overall limit also applies to solar power.",
			invalid: "Enter a complete time in HH:MM format, for example 02:00."
		});
		return t({
			value: () => o.value?.value ?? r.modelValue,
			focus: () => o.value?.focus()
		}), (t, n) => (U(), W("form", {
			class: "fixed-time-charging-input",
			onSubmit: n[2] ||= po((e) => i("apply"), ["prevent"])
		}, [
			K("label", { for: s }, F(c.value.start), 1),
			K("input", {
				id: s,
				ref_key: "input",
				ref: o,
				value: e.modelValue,
				type: "text",
				inputmode: "numeric",
				placeholder: "02:00",
				autocomplete: "off",
				disabled: e.disabled,
				"aria-invalid": e.error === "invalid",
				"aria-describedby": `${s}-hint${e.error ? ` ${s}-error` : ""}`,
				onInput: n[0] ||= (e) => i("update:modelValue", e.target.value),
				onChange: n[1] ||= (e) => i("update:modelValue", L(Hc)(e.target.value))
			}, null, 40, uf),
			K("p", {
				id: `${s}-hint`,
				class: "electricity-muted"
			}, F(c.value.hint), 9, df),
			e.error ? (U(), W("p", {
				key: 0,
				id: `${s}-error`,
				class: "electricity-error",
				role: "alert"
			}, F(c.value[e.error]), 9, ff)) : Y("", !0)
		], 32));
	}
}), [["styles", [".fixed-time-charging-input{gap:8px;margin-top:16px;display:grid}.fixed-time-charging-input input{box-sizing:border-box;border:1px solid var(--divider-color,#ddd);background:var(--card-background-color,#fff);width:12ch;max-width:100%;min-height:44px;color:var(--primary-text-color,#212121);font:inherit;border-radius:6px;padding:10px}.fixed-time-charging-input p{margin:0;line-height:1.6}.fixed-time-charging-input input:focus-visible{outline:3px solid var(--primary-color,#03a9f4);outline-offset:2px}"]]]), mf = ["aria-label"], hf = {
	key: 0,
	class: "rule-timing"
}, gf = { key: 1 }, _f = { key: 2 }, vf = {
	key: 0,
	class: "rule-bar",
	"aria-hidden": "true"
}, yf = { class: "rule-legend" }, bf = { key: 0 }, xf = { key: 1 }, Sf = { key: 2 }, Cf = { key: 3 }, wf = { key: 4 }, Tf = { key: 5 }, Ef = { key: 6 }, Df = {
	key: 7,
	class: "rule-warning"
}, Of = { key: 4 }, kf = {
	key: 5,
	class: "rule-warning"
}, Af = { key: 6 }, jf = /*#__PURE__*/ Eo(/* @__PURE__ */ B({
	__name: "ChargingRulePreview",
	props: {
		method: { type: String },
		values: { type: Object },
		automatic: { type: [Boolean, null] },
		empty: { type: Boolean },
		start: { type: String },
		storage: { type: Object }
	},
	setup(e) {
		let t = e, n = In(Ss), r = X(() => n?.language.value === "de");
		function i(e) {
			return new Intl.NumberFormat(r.value ? "de" : "en", { maximumFractionDigits: 4 }).format(e);
		}
		function a(e) {
			return e != null && e >= 0 && e <= 100 ? e : null;
		}
		let o = X(() => {
			let e = n?.entity("sensor", "soc");
			return e?.available ? a(Q(e.state?.state)) : null;
		}), s = X(() => [
			"absolute",
			"relative",
			"smart"
		].includes(t.method)), c = X(() => a(t.values.max_soc)), l = X(() => {
			let e = s.value ? c.value : a(t.values.timed_charge_max_soc);
			return e === null || c.value === null ? null : Math.min(e, c.value);
		}), u = X(() => l.value === null || c.value === null ? null : c.value - Math.max(o.value ?? 0, l.value)), d = X(() => {
			let e = r.value, a = n?.tariff.value, { method: o, values: s } = t;
			if (o === "fixed_time") {
				let n = Uc(Hc(t.start));
				return n ? e ? `Täglich ab ${n} Uhr` : `Daily from ${n}` : null;
			}
			if (o === "absolute") {
				let t = s.price_charge_max_price;
				return t == null ? null : (e ? "Bis " : "Up to ") + i(t) + " ct/kWh";
			}
			if (o === "smart" || o === "relative") {
				let t = s.price_charge_hours;
				return t == null ? null : e ? `Bis zu ${t} h in 24 h` : `Up to ${t} h in 24 h`;
			}
			if (!a || a.base_price_ct_kwh === null) return null;
			let c = a.base_price_ct_kwh, l = o === "all_low_tariffs", u = n?.entity("sensor", "economics_current_import_price"), d = u?.state?.attributes, f = Q(d?.low_tariff_price_eur_kwh);
			if (!l && (!u?.available || f === null || !d || Sl(d) !== Sl(xl(a)))) return null;
			if (!l && d?.base_price_is_low_tariff === !0) return e ? "Zum günstigsten Preis, auch in Standardzeiten" : "At the lowest rate, including standard periods";
			if (a.windows.some((e) => !Uc(e.start) || !Uc(e.end))) return null;
			let p = a.windows.filter((e) => l ? e.price_ct_kwh < c : f !== null && Math.abs(e.price_ct_kwh - f * 100) < 1e-7).map((e) => `${Uc(e.start)}–${Uc(e.end)}`);
			return p.length ? p.join(" · ") : l ? e ? "Kein Fenster unter dem Standardpreis" : "No period below the standard price" : null;
		});
		return (t, n) => (U(), W("section", {
			class: "rule-preview",
			"aria-live": "polite",
			"aria-label": r.value ? "Vorschau der Laderegel" : "Charging rule preview"
		}, [
			d.value ? (U(), W("div", hf, [K("span", null, F(e.method === "absolute" ? r.value ? "Ladepreis" : "Charging price" : s.value ? r.value ? "Zeitbudget" : "Charging time budget" : e.storage?.use_efficiency && e.storage.only_profitable ? r.value ? "Vor der Rentabilitätsprüfung" : "Before the profitability check" : r.value ? "Mögliche Ladezeiten" : "Eligible charging periods"), 1), K("strong", null, F(d.value), 1)])) : !s.value && e.method !== "fixed_time" ? (U(), W("p", gf, F(r.value ? "Tarifzeiten derzeit nicht verfügbar." : "Tariff periods currently unavailable."), 1)) : Y("", !0),
			e.storage?.use_efficiency && e.storage.only_profitable ? (U(), W("p", _f, F(r.value ? "Die Automatik lädt nur, wenn der Preis nach Speicherverlusten unter dem Standardpreis liegt." : "Charging requires a price below the standard rate after storage losses."), 1)) : Y("", !0),
			c.value !== null && l.value !== null ? (U(), W(H, { key: 3 }, [
				o.value === null ? Y("", !0) : (U(), W("div", vf, [
					K("div", {
						class: "rule-soc",
						style: oe({ width: o.value + "%" })
					}, null, 4),
					K("div", {
						class: "rule-grid",
						style: oe({ width: Math.max(0, l.value - o.value) + "%" })
					}, null, 4),
					u.value && u.value > 0 ? (U(), W("div", {
						key: 0,
						class: "rule-solar",
						style: oe({ width: u.value + "%" })
					}, null, 4)) : Y("", !0)
				])),
				K("div", yf, [
					K("span", null, [n[0] ||= K("i", { class: "rule-soc" }, null, -1), J(F(r.value ? "Jetzt" : "Now") + " " + F(o.value === null ? "—" : i(o.value) + " %"), 1)]),
					K("span", null, [n[1] ||= K("i", { class: "rule-grid" }, null, -1), J(F(s.value ? r.value ? "Netz & Solar" : "Grid & solar" : r.value ? "Netz bis" : "Grid up to") + " " + F(i(l.value)) + " %", 1)]),
					s.value ? Y("", !0) : (U(), W("span", bf, [n[2] ||= K("i", { class: "rule-solar" }, null, -1), J(F(r.value ? "Gesamt bis" : "Overall up to") + " " + F(i(c.value)) + " %", 1)]))
				]),
				s.value ? (U(), W("p", xf, F(r.value ? "Die Ladegrenze gilt gemeinsam für Netz und Solar." : "Grid and solar charging share the same limit."), 1)) : u.value !== null && u.value > 0 && o.value !== null ? (U(), W("p", Sf, F(r.value ? `${i(u.value)} Prozentpunkte bleiben für Solarstrom.` : `${i(u.value)} percentage points remain for solar power.`), 1)) : Y("", !0),
				o.value === null ? (U(), W("p", Cf, F(r.value ? "Aktueller Ladestand unbekannt." : "Current battery level unknown."), 1)) : o.value > c.value ? (U(), W("p", wf, F(r.value ? "Der Ladestand liegt bereits über der Gesamtgrenze." : "The battery level already exceeds the overall limit."), 1)) : o.value >= l.value ? (U(), W("p", Tf, F(r.value ? "Das Ladeziel ist bereits erreicht." : "The charge target has already been reached."), 1)) : e.method === "fixed" && o.value !== null && e.values.timed_charge_min_soc != null && o.value > 0 && o.value >= e.values.timed_charge_min_soc ? (U(), W("p", Ef, F(r.value ? "Der Ladestand ist noch nicht unter die Startschwelle gefallen." : "The battery level is still at or above the start threshold."), 1)) : Y("", !0),
				!s.value && e.values.timed_charge_max_soc != null && e.values.timed_charge_max_soc > c.value ? (U(), W("p", Df, F(r.value ? "Die Gesamtgrenze begrenzt auch das Netzladeziel." : "The overall limit also caps the grid target."), 1)) : Y("", !0)
			], 64)) : (U(), W("p", Of, F(r.value ? "Ladegrenzen unvollständig." : "Charge limits incomplete."), 1)),
			e.empty ? (U(), W("p", kf, F(r.value ? "Kein Monat aktiv. Die Netzladung bleibt ganzjährig aus." : "No months selected. Grid charging remains off all year."), 1)) : e.automatic === !1 ? (U(), W("p", Af, F(r.value ? "Netzautomatik aus. Die Gesamtgrenze gilt weiter für Solarstrom." : "Grid automation is off. The overall limit still applies to solar."), 1)) : Y("", !0)
		], 8, mf));
	}
}), [["styles", [".rule-preview{background:var(--rule-tint);overflow-wrap:anywhere;border-radius:14px;gap:10px;padding:16px;font-size:14px;line-height:1.45;display:grid}.rule-preview p{margin:0}.rule-timing{gap:2px;display:grid}.rule-timing strong{color:var(--sax-green);font-size:18px}.rule-bar{background:var(--sax-border);border-radius:20px;height:13px;display:flex;overflow:hidden}.rule-soc{background:#00645e}.rule-grid{background:#29bb8b}.rule-solar{background:repeating-linear-gradient(120deg,#ffdf94 0 4px,#cd8f27 4px 6px)}.rule-legend{flex-wrap:wrap;gap:6px 16px;font-size:13px;display:flex}.rule-legend span{align-items:center;gap:6px;display:inline-flex}.rule-legend i{border-radius:3px;width:10px;height:10px}"]]]);
//#endregion
//#region src/charging-months.ts
function Mf(e) {
	let t = Array.from({ length: 12 }, (e, t) => `timed_charge_month_${t + 1}`);
	return {
		monthKeys: t,
		monthSummary: X(() => {
			let n = e?.language.value === "de", r = n ? "Monatsauswahl nicht vollständig bekannt" : "Month selection is not fully known", i = new Intl.DateTimeFormat(n ? "de" : "en", {
				month: "short",
				timeZone: "UTC"
			}), a = t.map((t, n) => {
				let r = e?.entity("switch", t), a = r?.state?.state;
				return {
					known: r?.available && (a === "on" || a === "off"),
					selected: r?.available && a === "on",
					name: i.format(new Date(Date.UTC(2024, n, 1)))
				};
			}), o = a.filter((e) => e.selected), s = a.some((e) => !e.known);
			return o.length === 12 ? n ? "Ganzjährig" : "All year" : o.length ? `${o.map((e) => e.name).join(", ")}${s ? ` · ${r}` : ""}` : s ? r : n ? "Keine ausgewählt · Automatische Netzladung ganzjährig inaktiv" : "None selected · Automatic grid charging inactive all year";
		})
	};
}
//#endregion
//#region src/components/ChargingRuleMonths.vue?vue&type=script&setup=true&lang.ts
var Nf = ["disabled"], Pf = { class: "rule-presets" }, Ff = [
	"disabled",
	"aria-pressed",
	"onClick"
], If = { class: "rule-calendar" }, Lf = [
	"checked",
	"indeterminate",
	"disabled",
	"onChange"
], Rf = {
	key: 0,
	role: "status"
}, zf = /*#__PURE__*/ Eo(/* @__PURE__ */ B({
	__name: "ChargingRuleMonths",
	props: { disabled: { type: Boolean } },
	emits: ["edit"],
	setup(e, { expose: t, emit: n }) {
		let r = In(Ss), i = n, { monthKeys: a } = Mf(r), o = X(() => r?.language.value === "de"), s = /* @__PURE__ */ I({}), c = X(() => {
			let e = new Intl.DateTimeFormat(o.value ? "de" : "en", {
				month: "short",
				timeZone: "UTC"
			});
			return a.map((t, n) => {
				let i = r?.entity("switch", t), a = i?.state?.state, o = String(n + 1), c = i?.available && (a === "on" || a === "off");
				return {
					id: o,
					name: e.format(new Date(Date.UTC(2024, n, 1))),
					known: c,
					writable: c && i?.canControl,
					confirmed: a === "on",
					selected: s.value[o] ?? a === "on"
				};
			});
		}), l = X(() => c.value.every((e) => e.known)), u = X(() => l.value && c.value.every((e) => !e.selected)), d = X(() => {
			let e = c.value.filter((e) => e.selected).length;
			return l.value ? e === 12 ? o.value ? "Ganzjährig" : "All year" : o.value ? `${e} von 12 Monaten` : `${e} of 12 months` : o.value ? "Monate unvollständig" : "Months incomplete";
		}), f = X(() => [
			{
				label: o.value ? "Ganzjährig" : "All year",
				test: () => !0
			},
			{
				label: o.value ? "Okt–Mär" : "Oct–Mar",
				test: (e) => e >= 10 || e <= 3
			},
			{
				label: (o.value, "Apr–Sep"),
				test: (e) => e >= 4 && e <= 9
			}
		]);
		function p(e, t) {
			c.value[Number(e) - 1].confirmed === t ? delete s.value[e] : s.value[e] = t, i("edit");
		}
		function m() {
			let e = {};
			for (let t of c.value) if (t.id in s.value) {
				if (!t.writable) return null;
				t.confirmed !== t.selected && (e[t.id] = t.selected);
			}
			return e;
		}
		return t({
			prepare: m,
			reset: () => s.value = {},
			empty: u,
			summary: d
		}), (t, n) => (U(), W("fieldset", {
			class: "month-selection rule-months",
			disabled: e.disabled
		}, [
			K("legend", null, F(o.value ? "Aktive Monate" : "Active months"), 1),
			K("div", Pf, [(U(!0), W(H, null, V(f.value, (e) => (U(), W("button", {
				key: e.label,
				type: "button",
				disabled: !c.value.every((e) => e.writable),
				"aria-pressed": l.value && c.value.every((t) => t.selected === e.test(Number(t.id))),
				onClick: (t) => c.value.forEach((t) => p(t.id, e.test(Number(t.id))))
			}, F(e.label), 9, Ff))), 128))]),
			K("div", If, [(U(!0), W(H, null, V(c.value, (t) => (U(), W("label", { key: t.id }, [K("input", {
				type: "checkbox",
				role: "switch",
				checked: t.selected && t.known,
				indeterminate: !t.known,
				disabled: e.disabled || !t.writable,
				onChange: (e) => p(t.id, e.target.checked)
			}, null, 40, Lf), J(" " + F(t.name), 1)]))), 128))]),
			l.value ? Y("", !0) : (U(), W("p", Rf, F(o.value ? "Unbekannte Monate bleiben unverändert." : "Unknown months remain unchanged."), 1))
		], 8, Nf));
	}
}), [["styles", [".rule-months.month-selection{border:0;min-width:0;margin:0;padding:0;display:block}.rule-months legend{padding:0;font-weight:600}.rule-presets,.rule-calendar{grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-block:10px;display:grid}.rule-presets button,.rule-calendar label{border:1px solid var(--sax-border);cursor:pointer;border-radius:9px;justify-content:center;align-items:center;gap:5px;min-height:44px;margin:0;padding:2px;font-size:14px;display:flex}.rule-presets button[aria-pressed=true]{background:var(--rule-tint);color:var(--sax-green);border-color:var(--sax-green)}.rule-calendar label:has(:checked){background:var(--rule-tint);color:var(--sax-green);border-color:var(--sax-green)}.rule-calendar input{accent-color:var(--sax-green);flex:none;width:22px;height:22px;margin:0}@container sax-content (width>=650px){.rule-calendar{grid-template-columns:repeat(6,minmax(0,1fr))}}"]]]), Bf = {
	key: 0,
	class: "electricity-muted"
}, Vf = ["id", "role"], Hf = [
	"value",
	"disabled",
	"aria-invalid",
	"aria-describedby"
], Uf = ["id"], Wf = /*#__PURE__*/ Eo(/* @__PURE__ */ B({
	__name: "ChargingRuleSolar",
	props: {
		hass: { type: Object },
		dynamic: { type: Boolean },
		disabled: { type: Boolean }
	},
	emits: [
		"edit",
		"apply",
		"reveal"
	],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, a = In(Ss), o = X(() => a?.language.value === "de"), s = qn(), c = /* @__PURE__ */ I(), l = /* @__PURE__ */ I(), u = X(() => a?.tariff.value?.profiles?.[r.dynamic ? "dynamic" : "time_of_use"]), d = X(() => a?.tariff.value?.internal_pv), f = /* @__PURE__ */ I(), p = /* @__PURE__ */ I(), m = X(() => f.value === void 0 ? u.value?.pv_sensor : f.value), h = X(() => a?.tariff.value?.profiles?.dynamic.pv_factor), g = /* @__PURE__ */ I(null);
		function _() {
			g.value = null, i("edit");
		}
		function v() {
			g.value = null, f.value = void 0, p.value = void 0;
		}
		function y(e) {
			return g.value = e, i("reveal"), xn(() => (e === "source" ? c.value?.querySelector("select") : l.value)?.focus()), null;
		}
		function b(e) {
			if (!r.dynamic && !d.value && !m.value && (e || f.value !== void 0)) return y("source");
			let t = a?.tariff.value?.profiles;
			if (!t) return;
			let n = m.value !== u.value?.pv_sensor;
			if (!r.dynamic) return n ? {
				...t.time_of_use,
				pv_sensor: m.value ?? null
			} : void 0;
			let i = l.value?.value;
			if (i === void 0 && !n) return;
			let o = i === void 0 ? t.dynamic.pv_factor : Number(i);
			if (i === "" || !Number.isInteger(o) || o < 0 || o > 100) return y("share");
			if (n || o !== h.value) return {
				...t.dynamic,
				pv_sensor: m.value ?? null,
				pv_factor: o
			};
		}
		return t({
			prepare: b,
			reset: v,
			fail: y
		}), (t, n) => (U(), W("div", {
			class: "rule-solar-source",
			ref_key: "root",
			ref: c
		}, [
			d.value ? (U(), W("p", Bf, F(o.value ? "Die interne PV-Prognose ist aktiv. Die Quelle kannst du im Reiter „PV-Prognose“ wechseln." : "The internal PV forecast is active. Change the source in the PV forecast tab."), 1)) : (U(), G(du, {
				key: 1,
				hass: e.hass,
				"model-value": m.value ?? null,
				label: e.dynamic ? o.value ? "PV-Ertrag morgen (kWh oder Wh)" : "Solar energy tomorrow (kWh or Wh)" : o.value ? "PV-Prognose für den Solarstart" : "Forecast for the start of solar production",
				name: "rule_pv_sensor",
				disabled: e.disabled,
				invalid: g.value === "source",
				"described-by": L(s),
				"onUpdate:modelValue": n[0] ||= (e) => {
					f.value = e, _();
				}
			}, null, 8, [
				"hass",
				"model-value",
				"label",
				"disabled",
				"invalid",
				"described-by"
			])),
			d.value ? Y("", !0) : (U(), W("p", {
				key: 2,
				id: L(s),
				class: de(g.value === "source" ? "electricity-error" : "electricity-muted"),
				role: g.value === "source" ? "alert" : void 0
			}, F(g.value === "source" || !e.dynamic && !m.value ? o.value ? "PV-Prognose fehlt. Wähle hier eine externe Quelle oder richte die interne Prognose im Reiter „PV-Prognose“ ein." : "Solar forecast missing. Choose an external source here or set up the internal forecast in the PV forecast tab." : e.dynamic ? m.value ? o.value ? "Die Planung zieht den gewählten Anteil des morgigen Ertrags vom Bedarf ab." : "The plan deducts the selected share of tomorrow’s solar yield from demand." : o.value ? "Ohne Prognose wird kein Solarertrag abgezogen." : "Without a forecast, no solar yield is deducted." : o.value ? "Verwende die Zeitreihe der PV-Leistung aus pv_forecast." : "Use the power forecast time series from pv_forecast."), 11, Vf)),
			e.dynamic && (d.value || m.value) ? (U(), W(H, { key: 3 }, [K("label", null, [J(F(o.value ? "Anrechenbarer PV-Anteil (%)" : "PV share to account for (%)") + " ", 1), K("input", {
				ref_key: "factor",
				ref: l,
				name: "rule_pv_factor",
				type: "number",
				min: "0",
				max: "100",
				step: "1",
				value: p.value ?? h.value,
				disabled: e.disabled,
				"aria-invalid": g.value === "share",
				"aria-describedby": g.value === "share" ? L(s) + "-share" : d.value ? void 0 : L(s),
				onInput: n[1] ||= (e) => {
					p.value = e.target.value, _();
				},
				onKeydown: n[2] ||= ho(po((e) => i("apply"), ["prevent"]), ["enter"])
			}, null, 40, Hf)]), g.value === "share" ? (U(), W("p", {
				key: 0,
				id: L(s) + "-share",
				role: "alert",
				class: "electricity-error"
			}, F(o.value ? "Gib einen ganzen PV-Anteil von 0 bis 100 % ein." : "Enter a whole solar share from 0 to 100%."), 9, Uf)) : Y("", !0)], 64)) : Y("", !0)
		], 512));
	}
}), [["styles", [".rule-solar-source{gap:6px;min-width:0;font-size:14px;display:grid}.rule-solar-source label{gap:6px;font-weight:500;display:grid}.rule-solar-source input{border:1px solid var(--sax-border);background:var(--sax-surface);max-width:100%;min-height:44px;font:inherit;color:inherit;border-radius:8px;padding:8px}"]]]), Gf = ["disabled"], Kf = ["checked"], qf = { key: 0 }, Jf = ["aria-invalid"], Yf = {
	key: 1,
	role: "alert"
}, Xf = ["disabled"], Zf = /*#__PURE__*/ Eo(/* @__PURE__ */ B({
	__name: "StorageEfficiencyFields",
	props: { disabled: { type: Boolean } },
	emits: ["apply", "edit"],
	setup(e, { expose: t, emit: n }) {
		let r = n, i = In(Ss), a = X(() => i?.language.value === "de"), o = {
			use_efficiency: !1,
			efficiency_percent: 88,
			only_profitable: !1
		}, s = X(() => {
			let e = i?.tariff.value?.storage_charging ?? o;
			return !e.use_efficiency && e.only_profitable ? {
				...e,
				only_profitable: !1
			} : e;
		}), c = /* @__PURE__ */ I({ ...s.value }), l = /* @__PURE__ */ I(!1), u = /* @__PURE__ */ I(), d = /* @__PURE__ */ I(!1);
		function f() {
			l.value = !1, d.value = !1, c.value = { ...s.value };
		}
		z(s, () => {
			l.value || f();
		});
		function p() {
			l.value = !0, r("edit"), d.value = !1;
		}
		function m(e) {
			let t = e.target.checked;
			c.value.use_efficiency = t, t || (c.value.only_profitable = !1);
		}
		function h() {
			let e = s.value, t = { ...c.value };
			if (t.use_efficiency && u.value && (t.efficiency_percent = u.value.valueAsNumber), l.value || t.efficiency_percent !== e.efficiency_percent) {
				if (!Number.isFinite(t.efficiency_percent) || t.efficiency_percent < 1 || t.efficiency_percent > 100) {
					if (t.use_efficiency) return d.value = !0, null;
					t.efficiency_percent = s.value.efficiency_percent;
				}
				if (t.use_efficiency !== e.use_efficiency || t.only_profitable !== e.only_profitable || t.efficiency_percent !== e.efficiency_percent) return t;
			}
		}
		return t({
			prepare: h,
			reset: f,
			focus: () => u.value?.focus(),
			draft: c
		}), (t, n) => (U(), W("fieldset", {
			class: "tou-storage-settings",
			disabled: e.disabled,
			onInput: p,
			onChange: p
		}, [
			K("legend", null, F(a.value ? "Speicherverluste" : "Storage losses"), 1),
			K("label", null, [K("input", {
				type: "checkbox",
				checked: c.value.use_efficiency,
				onChange: m
			}, null, 40, Kf), J(F(a.value ? "Speicherwirkungsgrad berücksichtigen" : "Use storage efficiency"), 1)]),
			c.value.use_efficiency ? (U(), W("label", qf, [J(F(a.value ? "Wirkungsgrad des Speichers (%)" : "Storage efficiency (%)") + " ", 1), R(K("input", {
				type: "number",
				ref_key: "efficiencyInput",
				ref: u,
				"onUpdate:modelValue": n[0] ||= (e) => c.value.efficiency_percent = e,
				min: "1",
				max: "100",
				step: "any",
				"aria-invalid": d.value || void 0,
				onKeydown: n[1] ||= ho(po((e) => r("apply"), ["prevent"]), ["enter"])
			}, null, 40, Jf), [[
				to,
				c.value.efficiency_percent,
				void 0,
				{ number: !0 }
			]])])) : Y("", !0),
			d.value ? (U(), W("p", Yf, F(a.value ? "Bitte einen Wirkungsgrad zwischen 1 und 100 % eingeben." : "Enter an efficiency between 1 and 100%."), 1)) : Y("", !0),
			K("label", null, [R(K("input", {
				type: "checkbox",
				disabled: !c.value.use_efficiency,
				"onUpdate:modelValue": n[2] ||= (e) => c.value.only_profitable = e
			}, null, 8, Xf), [[no, c.value.only_profitable]]), J(F(a.value ? "Nur wenn rentabel" : "Only when profitable"), 1)])
		], 40, Gf));
	}
}), [["styles", [".tou-storage-settings{border:0;margin:8px 0 16px;padding:0}.tou-storage-settings legend{font-weight:600}.tou-storage-settings label{align-items:center;gap:8px;min-height:44px;display:flex}.tou-storage-settings input[type=checkbox]{width:22px;height:22px;accent-color:var(--sax-green);flex:none;margin:0}.tou-storage-settings input[type=number]{width:6em;font:inherit;color:inherit;border:1px solid var(--sax-border);background:var(--sax-surface);border-radius:8px;min-height:44px;padding:6px}"]]]), Qf = ["aria-busy"], $f = { class: "rule-columns" }, ep = ["aria-label", "aria-busy"], tp = [
	"data-method",
	"data-strategy",
	"aria-pressed",
	"disabled",
	"onClick"
], np = { "aria-hidden": "true" }, rp = { class: "rule-values" }, ip = {
	key: 0,
	class: "rule-explanation"
}, ap = ["aria-expanded"], op = {
	key: 5,
	class: "rule-advanced"
}, sp = ["aria-expanded", "aria-controls"], cp = ["id"], lp = {
	key: 0,
	class: "electricity-muted"
}, up = { class: "rule-footer" }, dp = { class: "status-switch" }, fp = [
	"checked",
	"indeterminate",
	"disabled"
], pp = {
	key: 1,
	class: "electricity-error",
	role: "alert"
}, mp = {
	key: 2,
	role: "status",
	"aria-live": "polite"
}, hp = /*#__PURE__*/ Eo(/* @__PURE__ */ B({
	__name: "ChargingRuleEditor",
	props: {
		hass: { type: Object },
		tariffType: { type: String },
		selected: { type: [String, null] },
		control: { type: [Object, null] },
		automatic: { type: [Boolean, null] }
	},
	emits: ["apply"],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, a = In(Ss), o = X(() => a?.tariff.value), s = X(() => a?.language.value === "de"), c = X(() => r.tariffType === "time_of_use"), l = X(() => Xd(s.value, o.value?.base_price_ct_kwh)), u = /* @__PURE__ */ I(), d = /* @__PURE__ */ I(), f = /* @__PURE__ */ I(), p = /* @__PURE__ */ I(), m = /* @__PURE__ */ I(), h = /* @__PURE__ */ I(!1), g = /* @__PURE__ */ I(!1), _ = qn(), v = /* @__PURE__ */ I(), y = /* @__PURE__ */ I(), b = X(() => y.value ?? r.selected), x = X(() => b.value === "fixed_time"), S = X(() => c.value || x.value), C = /* @__PURE__ */ I(S.value);
		z(S, (e) => {
			e && (C.value = !0);
		});
		let w = /* @__PURE__ */ I(), T = X(() => w.value ?? r.automatic), E = /* @__PURE__ */ I(), D = X(() => {
			let e = o.value?.fixed_time_charging;
			return E.value ?? Uc(e?.start ?? void 0) ?? (e?.enabled ? "" : "02:00");
		}), O = /* @__PURE__ */ I(!1), k = X(() => O.value || !!u.value?.pending || !!r.control?.pending), A = /* @__PURE__ */ I(null), j = X(() => !!a?.connected.value && a.ready.value && o.value?.can_configure === !0), M = (e) => {
			if (k.value || !r.control?.canControl || !r.selected) return !1;
			if (e === "fixed_time") return j.value;
			if (e === "all_low_tariffs") return j.value && o.value?.base_price_ct_kwh != null && o.value.feed_in_price_ct_kwh != null;
			if (!j.value && (r.selected === "fixed_time" || r.selected === "all_low_tariffs")) return !1;
			let t = r.control.state?.attributes.options;
			return c.value || Array.isArray(t) && t.includes(e);
		};
		function N() {
			v.value ??= o.value?.revision, A.value = null;
		}
		function ee(e) {
			M(e) && (N(), y.value = e, re());
		}
		let te = X(() => {
			let e = s.value, t = b.value;
			if (!t || t === "off") return [];
			let n = {
				key: "max_soc",
				label: e ? "Gesamtgrenze (%)" : "Overall limit (%)"
			}, r = {
				key: "timed_charge_max_soc",
				label: t === "bridge" ? e ? "Maximales Netzladeziel (%)" : "Maximum grid charge target (%)" : e ? "Netzladeziel (%)" : "Grid charge target (%)"
			};
			return S.value ? [
				...t === "fixed" ? [{
					key: "timed_charge_min_soc",
					label: e ? "Ladestart unter (%)" : "Start threshold (%)"
				}] : [],
				r,
				n,
				...t === "bridge" ? [{
					key: "bridge_charge_min_energy_kwh",
					label: e ? "Mindestlademenge (kWh)" : "Minimum charging energy (kWh)",
					hint: e ? "0 kWh für reine Bedarfsladung oder mindestens 0,5 kWh." : "Enter 0 kWh to charge according to need, or at least 0.5 kWh."
				}, {
					key: "bridge_charge_soc_buffer",
					label: e ? "SOC-Puffer (%)" : "SOC buffer (%)",
					hint: e ? "Akkustand, der bis zum PV-Start möglichst erhalten bleiben soll." : "Battery level to preserve until solar production starts."
				}] : []
			] : [
				{
					key: "max_soc",
					label: e ? "Netz und Solar (%)" : "Grid and solar (%)"
				},
				t === "absolute" ? {
					key: "price_charge_max_price",
					label: e ? "Höchster Preis zum Laden (ct/kWh)" : "Maximum price for charging (ct/kWh)"
				} : {
					key: "price_charge_hours",
					label: e ? "Maximale Ladezeit je 24 Stunden" : "Maximum charging time per 24 hours"
				},
				{
					key: "price_charge_neutral_price",
					extra: !0,
					label: e ? "Speicher bei günstigem Strom schonen bis (ct/kWh)" : "Preserve battery energy below (ct/kWh)"
				}
			];
		}), ne = X(() => {
			switch (A.value) {
				case "conflict": return s.value ? "Der Tarif wurde inzwischen geändert. Prüfe deinen Entwurf und übernimm ihn erneut." : "The tariff has changed elsewhere. Check your draft and apply it again.";
				case "readonly": return s.value ? "Zum gemeinsamen Übernehmen dieser Änderungen sind Administratorrechte erforderlich." : "Administrator access is required to apply these changes together.";
				case "tariff": return s.value ? "Prüfe zuerst die Preise und Quellen unter „Tarif“." : "Check prices and sources under Tariff first.";
				case "months": return s.value ? "Ein bearbeiteter Monat ist nicht mehr verfügbar." : "A month you edited is no longer available.";
				case "failed": return s.value ? "Die Änderung ist fehlgeschlagen. Dein Entwurf bleibt erhalten." : "The change failed. Your draft is preserved.";
				default: return "";
			}
		});
		function re() {
			c.value ? a?.clearControlError("switch", "bridge_charge_enabled") : a?.clearControlError("select", "price_charge_strategy");
		}
		function P(e = !0) {
			return k.value || e && u.value?.reset() === !1 ? !1 : (e && re(), y.value = void 0, w.value = void 0, E.value = void 0, v.value = void 0, A.value = null, h.value = !1, g.value = !1, m.value?.reset(), p.value?.reset(), f.value?.reset(), !0);
		}
		async function ie() {
			let e = b.value, t = o.value;
			if (!e || !a || k.value || !t || !a.connected.value || t.tariff_type !== r.tariffType) return !1;
			if (A.value = null, e === "fixed_time" && (E.value = Hc(d.value?.value() ?? D.value), $(D.value) === null)) return A.value = "invalid", d.value?.focus(), !1;
			let n = u.value?.prepare() ?? null;
			if (!n) return !1;
			let i = f.value?.prepare();
			if (i === null) return h.value = !0, await xn(), f.value?.focus(), !1;
			let s = S.value ? p.value?.prepare() : void 0;
			if (s === null) return h.value = !0, A.value = "months", !1;
			let l = s && Object.keys(s).length > 0, g = w.value !== void 0 && w.value !== r.automatic, _ = e !== r.selected || x.value && $(D.value) !== $(t.fixed_time_charging?.start ?? ""), y = Object.keys(n).length > 0, C = e === "smart" || e === "bridge" ? m.value?.prepare(e !== r.selected) : void 0;
			if (C === null) return !1;
			let T = _ || i || l || g || C;
			if (!T && !y) return P(!1);
			if (!T && !x.value && e !== "all_low_tariffs") return await u.value?.submit() ? P(!1) : !1;
			if (_ && !M(e)) return A.value = "readonly", !1;
			if (_ && !y && !i && !l && !g && !C && !x.value && e !== "all_low_tariffs" && r.selected !== "fixed_time" && r.selected !== "all_low_tariffs") return (c.value ? await a.perform("switch", "bridge_charge_enabled", e === "bridge") : await a.perform("select", "price_charge_strategy", e)) && P(!1);
			if (!j.value) return A.value = "readonly", !1;
			let N = {
				tariff_type: r.tariffType,
				revision: v.value ?? t.revision
			};
			(_ || y) && (e === "fixed_time" ? N.fixed_time_charging = {
				enabled: !0,
				start: D.value
			} : N.charging_method = e), C && (N.profile = C), y && (N.charging_settings = n), i && (N.storage_charging = i), l && (N.charging_months = s), g && (N.automation_enabled = w.value), O.value = !0;
			try {
				await a.configureTariff(N);
			} catch (e) {
				let t = e?.code;
				if (t === "pv_sensor_missing" || t === "bridge_pv_start_required" ? m.value?.fail("source") : t === "invalid_pv_factor" ? m.value?.fail("share") : A.value = t === "conflict" ? "conflict" : t === "bridge_tariff_required" ? "tariff" : "failed", t === "conflict") try {
					v.value = (await a.loadTariff()).revision;
				} catch {}
				return !1;
			} finally {
				O.value = !1;
			}
			return P(!1);
		}
		return t({
			submit: ie,
			reset: P,
			pending: k
		}), (t, n) => (U(), W("div", {
			class: de(["rule-editor", c.value ? "tou-charging-editor" : "dynamic-charging-editor"]),
			"aria-busy": k.value
		}, [
			K("div", $f, [K("section", null, [K("h3", null, F(s.value ? "Wann laden?" : "When to charge?"), 1), K("div", {
				class: de(["rule-choices", c.value ? "tou-charging-methods" : "dynamic-charging-methods"]),
				role: "group",
				"aria-label": s.value ? "Ladeart" : "Charging method",
				"aria-busy": k.value
			}, [(U(!0), W(H, null, V(c.value ? L(Jd) : L(qd), (e) => (U(), W("button", {
				key: e,
				type: "button",
				"data-method": c.value ? e : void 0,
				"data-strategy": c.value ? void 0 : e,
				"aria-pressed": b.value === e,
				disabled: !M(e),
				onClick: (t) => ee(e)
			}, [
				q(Z, { name: L(Yd)[e] }, null, 8, ["name"]),
				K("span", null, [K("strong", null, F(l.value[e][0]), 1), K("small", null, F(l.value[e][1]), 1)]),
				K("i", np, F(b.value === e ? "✓" : ""), 1)
			], 8, tp))), 128))], 10, ep)]), K("section", rp, [
				K("h3", null, F(x.value ? s.value ? "Zeit & Ladeziele" : "Time & targets" : c.value ? s.value ? "Wie viel laden?" : "How much to charge?" : b.value === "off" ? s.value ? "Preisstrategie aus" : "Price strategy off" : s.value ? "Preis & Ladegrenze" : "Price & charge limit"), 1),
				b.value && !x.value ? (U(), W("p", ip, F(l.value[b.value][2]), 1)) : Y("", !0),
				x.value ? (U(), G(pf, {
					key: 1,
					ref_key: "timeInput",
					ref: d,
					"model-value": D.value,
					disabled: k.value || !j.value,
					error: A.value === "invalid" ? A.value : null,
					"onUpdate:modelValue": n[0] ||= (e) => {
						N(), E.value = e;
					},
					onApply: n[1] ||= (e) => i("apply")
				}, null, 8, [
					"model-value",
					"disabled",
					"error"
				])) : Y("", !0),
				c.value ? R((U(), G(Wf, {
					key: 2,
					ref_key: "solar",
					ref: m,
					hass: e.hass,
					disabled: k.value || !j.value,
					dynamic: !1,
					onEdit: N
				}, null, 8, ["hass", "disabled"])), [[ha, b.value === "bridge"]]) : Y("", !0),
				K("div", {
					class: de(c.value ? "tou-charging-limits" : "dynamic-charging-limits"),
					onInput: N
				}, [q(lf, {
					ref_key: "numbers",
					ref: u,
					fields: te.value,
					"soc-threshold-applies": b.value === "fixed",
					"check-start-on-apply": b.value === "fixed" && e.selected !== "fixed",
					disabled: O.value || e.control?.pending,
					expanded: g.value,
					onReveal: n[3] ||= (e) => g.value = !0,
					onApply: n[4] ||= (e) => i("apply")
				}, {
					"before-extra": Nn(() => [K("button", {
						type: "button",
						class: "rule-expand",
						"aria-expanded": g.value,
						onClick: n[2] ||= (e) => g.value = !g.value
					}, [
						q(Z, { name: "savings" }),
						J(" " + F(s.value ? "Weitere Einstellungen" : "More settings") + " ", 1),
						K("small", null, F(b.value === "smart" ? s.value ? "PV & Speicher" : "Solar & battery" : s.value ? "Speicher schonen" : "Preserve energy"), 1),
						q(Z, { name: "next" })
					], 8, ap)]),
					_: 1
				}, 8, [
					"fields",
					"soc-threshold-applies",
					"check-start-on-apply",
					"disabled",
					"expanded"
				])], 34),
				c.value ? Y("", !0) : R((U(), G(Wf, {
					key: 3,
					ref_key: "solar",
					ref: m,
					hass: e.hass,
					disabled: k.value || !j.value,
					dynamic: "",
					onReveal: n[5] ||= (e) => g.value = !0,
					onEdit: N,
					onApply: n[6] ||= (e) => i("apply")
				}, null, 8, ["hass", "disabled"])), [[ha, b.value === "smart" && g.value]]),
				b.value && b.value !== "off" ? (U(), G(jf, {
					key: 4,
					method: b.value,
					values: u.value?.values ?? {},
					start: D.value,
					automatic: T.value,
					empty: S.value && p.value?.empty,
					storage: f.value?.draft
				}, null, 8, [
					"method",
					"values",
					"start",
					"automatic",
					"empty",
					"storage"
				])) : Y("", !0),
				C.value ? R((U(), W("div", op, [K("button", {
					type: "button",
					class: "rule-expand",
					"aria-expanded": h.value,
					"aria-controls": L(_),
					onClick: n[7] ||= (e) => h.value = !h.value
				}, [
					q(Z, { name: "calendar" }),
					J(" " + F(c.value ? s.value ? "Monate & Wirkungsgrad" : "Months & efficiency" : s.value ? "Aktive Monate" : "Active months") + " ", 1),
					K("small", null, F(p.value?.summary), 1),
					q(Z, { name: "next" })
				], 8, sp), R(K("div", {
					id: L(_),
					class: "rule-details"
				}, [q(zf, {
					ref_key: "months",
					ref: p,
					disabled: k.value || !j.value,
					onEdit: N
				}, null, 8, ["disabled"]), c.value ? (U(), G(Zf, {
					key: 0,
					ref_key: "storage",
					ref: f,
					disabled: k.value || !j.value,
					onEdit: N,
					onApply: n[8] ||= (e) => i("apply")
				}, null, 8, ["disabled"])) : Y("", !0)], 8, cp), [[ha, h.value]])], 512)), [[ha, S.value]]) : Y("", !0)
			])]),
			e.control?.canControl && !j.value ? (U(), W("p", lp, F(s.value ? "Für die gemeinsame Übernahme, Quellen, Automatik und Monate brauchst du Administratorrechte." : "Administrator access is required for combined changes, sources, automation and months."), 1)) : Y("", !0),
			K("div", up, [K("label", dp, [K("input", {
				type: "checkbox",
				role: "switch",
				checked: T.value === !0,
				indeterminate: T.value == null,
				disabled: k.value || !j.value || T.value == null,
				onChange: n[9] ||= (e) => {
					N(), w.value = e.target.checked;
				}
			}, null, 40, fp), J(" " + F(s.value ? "Netzautomatik" : "Grid automation"), 1)]), K("span", null, F(s.value ? "Änderungen gelten erst nach dem Übernehmen." : "Changes take effect only when applied."), 1)]),
			ne.value ? (U(), W("p", pp, F(ne.value), 1)) : Y("", !0),
			O.value ? (U(), W("p", mp, F(s.value ? "Laderegel wird übernommen …" : "Applying charging rule …"), 1)) : Y("", !0)
		], 10, Qf));
	}
}), [["styles", [".rule-editor{--rule-tint:color-mix(in srgb, var(--sax-green) 7%, var(--sax-surface));color:var(--primary-text-color)}.rule-draft-tag{color:var(--sax-green);margin:7px 0 0;font-size:14px;font-weight:550;display:block}.rule-columns{grid-template-columns:minmax(0,1fr);gap:22px;display:grid}.rule-columns section{min-width:0}.rule-values{flex-direction:column;gap:14px;display:flex}.rule-editor .rule-columns h3{letter-spacing:-.3px;margin:0;font-size:20px}.rule-editor .rule-columns p{margin:0;line-height:1.45}.rule-choices{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:14px;display:grid}.rule-choices button[aria-pressed]{text-align:left;border:1px solid var(--sax-border);min-width:0;min-height:74px;color:inherit;overflow-wrap:anywhere;-webkit-hyphens:manual;hyphens:manual;border-radius:14px;grid-template-columns:1fr auto;align-content:start;align-items:center;gap:7px;padding:12px;line-height:1.35;display:grid}.rule-choices button svg,.rule-editor .rule-expand svg{color:var(--sax-green)}.rule-choices button span{grid-area:2/1/auto/-1}.rule-choices button strong,.rule-choices button small{display:block}.rule-choices button small,.rule-expand small,.rule-explanation,.rule-footer span{color:var(--sax-muted);font-size:14px}.rule-choices small{margin-top:3px}.rule-choices button i{border:1px solid var(--sax-border);border-radius:50%;place-content:center;width:20px;height:20px;font-size:14px;font-style:normal;display:grid}.rule-choices button[aria-pressed=true]{border-color:var(--sax-green);box-shadow:inset 0 0 0 1px var(--sax-green);background:var(--rule-tint)}.rule-choices [aria-pressed=true] i{background:var(--sax-green);color:var(--sax-surface);border-color:#0000}.rule-editor :is(button,input):focus-visible{outline:3px solid var(--primary-color);outline-offset:3px}.rule-choices button:not(:disabled):hover{border-color:var(--sax-green)}.rule-editor .charging-number-fields{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;display:grid}.rule-editor .charging-number-fields>.entity-control{min-width:0;box-shadow:none;background:0 0;border:0;flex-flow:column;align-items:stretch;gap:6px;padding:0;display:flex}.rule-editor .entity-control__description{flex:1 0 auto;min-width:0}.rule-editor .entity-control__input input[type=number]{box-sizing:border-box;background:var(--sax-surface);border-color:var(--sax-border);border-radius:10px;width:100%;font-size:18px;font-weight:550}.rule-editor .entity-control__feedback:empty{display:none}.rule-editor .entity-control__name{font-size:14px;line-height:1.3}.rule-editor .entity-control__value{font-size:13px}.rule-editor .entity-control__value[id$=-value]:not([hidden]):before{content:\"Bisher · \"}.rule-editor:lang(en) .entity-control__value[id$=-value]:not([hidden]):before{content:\"Saved · \"}.rule-editor .charging-number-fields>:is(.rule-expand,.rule-solar-source,[data-field=price_charge_neutral_price]){grid-column:1/-1}.rule-editor .fixed-time-charging-input{grid-template-columns:minmax(0,1fr) auto;align-items:center;margin:0}.rule-editor .fixed-time-charging-input p{grid-column:1/-1;font-size:14px}.rule-editor .rule-expand{text-align:left;border:0;border-block-start:1px solid var(--sax-border);width:100%;min-width:0;color:inherit;border-radius:0;align-items:center;gap:8px;padding:10px 0;font-weight:550;display:flex}.rule-expand small{margin-inline-start:auto;font-weight:400}.rule-expand[aria-expanded=true] svg:last-child{transform:rotate(90deg)}.rule-editor .rule-warning{border-inline-start:3px solid #d59a38;padding-inline-start:12px}.rule-footer{border-top:1px solid var(--sax-border);flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px 18px;margin-top:16px;padding-top:14px;display:flex}.rule-footer .status-switch{min-height:44px}@container sax-content (width>=760px){.rule-columns{grid-template-columns:minmax(0,.85fr) minmax(0,1.45fr);gap:clamp(22px,3cqw,42px)}.rule-choices{grid-template-columns:minmax(0,1fr)}.rule-choices button[aria-pressed]{grid-template-columns:auto minmax(0,1fr) auto;align-content:center;gap:12px;padding:14px}.rule-choices button span{grid-area:1/2}.rule-choices button[data-strategy=off]{min-height:54px}.rule-choices button[data-strategy=off] small{display:none}.rule-editor .charging-number-fields:has(>[data-field=timed_charge_min_soc]){grid-template-columns:repeat(3,minmax(0,1fr))}}@container sax-content (width<=759px){.rule-choices button[data-strategy=off]{grid-column:1/-1;grid-template-columns:auto 1fr auto;min-height:46px}.rule-choices button[data-strategy=off] span{grid-area:1/2}.rule-choices button[data-strategy=off] small{display:none}.rule-editor .rule-expand small{font-size:12px}.rule-editor .charging-number-fields:has(>[data-field=timed_charge_min_soc]) [data-field=max_soc]{grid-column:1/-1}.electricity-rules .editor-actions{flex-wrap:wrap}}"]]]), gp = { class: "dynamic-charging-settings" }, _p = { class: "dynamic-charging-summary" }, vp = { class: "electricity-summary-rows" }, yp = { key: 0 }, bp = {
	key: 0,
	class: "electricity-targets"
}, xp = { class: "electricity-target" }, Sp = { class: "electricity-target" }, Cp = {
	key: 1,
	class: "electricity-summary-rows fixed-time-month-summary"
}, wp = {
	key: 0,
	class: "electricity-muted dynamic-charging-neutral-summary"
}, Tp = {
	key: 1,
	class: "electricity-error",
	role: "alert"
}, Ep = {
	key: 2,
	role: "status",
	"aria-live": "polite"
}, Dp = /* @__PURE__ */ B({
	__name: "DynamicChargingSettings",
	props: {
		editing: { type: Boolean },
		hass: { type: Object },
		automatic: { type: [Boolean, null] }
	},
	emits: ["apply"],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, a = In(Ss), { visited: o, controls: s } = Kd(() => r.editing);
		t(s);
		let { monthSummary: c } = Mf(a), l = X(() => a?.language.value === "de"), u = X(() => a?.tariff.value?.fixed_time_charging), d = X(() => Xd(l.value, a?.tariff.value?.base_price_ct_kwh)), f = X(() => l.value ? {
			months: "Aktive Monate",
			globalSummary: "Gesamtgrenze",
			saved: "Ladeweise",
			hours: "Maximale Ladezeit je 24 Stunden",
			price: "Höchster Preis zum Laden (ct/kWh)",
			neutralSummary: "Speicher schonen unter",
			neutralBand: "und oberhalb der Ladepreisgrenze",
			neutralInactive: "Speicher schonen: ohne Wirkung.",
			neutralUnavailable: "Grenze zum Schonen des Speichers nicht verfügbar.",
			unavailable: "Ladeweise nicht verfügbar.",
			readonly: "Keine Berechtigung zum Ändern der Ladeweise.",
			disconnected: "Keine Verbindung zu Home Assistant.",
			pending: "Ladeweise wird übernommen …",
			targetSummary: "Netzladeziel"
		} : {
			months: "Active months",
			globalSummary: "Overall limit",
			saved: "Charging method",
			hours: "Maximum charging time per 24 hours",
			price: "Maximum price for charging (ct/kWh)",
			neutralSummary: "Preserve battery energy below",
			neutralBand: "and above the charging price cap",
			neutralInactive: "Preserving battery energy: no effect.",
			neutralUnavailable: "Battery preservation threshold unavailable.",
			unavailable: "Charging method unavailable.",
			readonly: "You do not have permission to change the charging method.",
			disconnected: "Disconnected from Home Assistant.",
			pending: "Applying charging method …",
			targetSummary: "Grid charge target"
		}), p = X(() => a?.entity("select", "price_charge_strategy")), m = [
			"smart",
			"relative",
			"absolute",
			"off"
		], h = X(() => {
			if (u.value?.enabled && a?.connected.value) return "fixed_time";
			let e = p.value?.state?.state;
			return p.value?.available && m.includes(e) ? e : null;
		}), g = X(() => a?.connected.value ? p.value?.available ? p.value.metadata.can_control ? p.value.pending ? f.value.pending : "" : f.value.readonly : f.value.unavailable : f.value.disconnected), _ = X(() => a?.entity("number", "max_soc")), v = X(() => a?.entity("number", "timed_charge_max_soc")), y = X(() => a?.entity("number", h.value === "absolute" ? "price_charge_max_price" : "price_charge_hours")), b = X(() => {
			let e = a?.entity("number", "price_charge_neutral_price"), t = a?.entity("number", "price_charge_max_price"), n = Q(e?.state?.state), r = Q(t?.state?.state);
			return !e?.available || n === null || h.value === "absolute" && (!t?.available || r === null) ? f.value.neutralUnavailable : h.value === "absolute" && r !== null && n <= r ? f.value.neutralInactive : `${f.value.neutralSummary} ${e.displayValue}${h.value === "absolute" ? ` ${f.value.neutralBand}` : ""}.`;
		});
		return (t, n) => (U(), W("div", gp, [
			R(K("div", _p, [
				K("dl", vp, [K("div", null, [K("dt", null, F(f.value.saved), 1), K("dd", null, F(h.value ? d.value[h.value][0] : f.value.unavailable), 1)]), h.value === "fixed_time" && e.automatic !== !0 ? (U(), W("div", yp, [K("dt", null, F(l.value ? "Täglicher Ladestart" : "Daily charging start"), 1), K("dd", null, F(L(Uc)(u.value?.start ?? void 0) ?? "—"), 1)])) : Y("", !0)]),
				h.value && h.value !== "off" ? (U(), W("div", bp, [K("div", xp, [K("span", null, F(h.value === "fixed_time" ? f.value.targetSummary : l.value ? "Netz und Solar" : "Grid and solar"), 1), K("strong", null, F(h.value === "fixed_time" ? v.value?.available ? v.value.displayValue : "—" : _.value?.available ? _.value.displayValue : "—"), 1)]), K("div", Sp, [K("span", null, F(h.value === "fixed_time" ? f.value.globalSummary : h.value === "absolute" ? f.value.price.replace(" (ct/kWh)", "") : f.value.hours), 1), K("strong", null, F(h.value === "fixed_time" ? _.value?.available ? _.value.displayValue : "—" : y.value?.available ? y.value.displayValue : "—"), 1)])])) : Y("", !0),
				h.value === "fixed_time" ? (U(), W("dl", Cp, [K("div", null, [K("dt", null, F(f.value.months), 1), K("dd", null, F(L(c)), 1)])])) : Y("", !0)
			], 512), [[ha, !e.editing]]),
			!e.editing && h.value && h.value !== "off" && h.value !== "fixed_time" ? (U(), W("p", wp, F(b.value), 1)) : Y("", !0),
			p.value?.error ? (U(), W("p", Tp, F(p.value.error), 1)) : g.value ? (U(), W("p", Ep, F(g.value), 1)) : Y("", !0),
			L(o) ? R((U(), G(hp, {
				key: 3,
				ref: "editor",
				hass: e.hass,
				"tariff-type": "dynamic",
				selected: h.value,
				control: p.value,
				automatic: e.automatic,
				onApply: n[0] ||= (e) => i("apply")
			}, null, 8, [
				"hass",
				"selected",
				"control",
				"automatic"
			])), [[ha, e.editing]]) : Y("", !0)
		]));
	}
}), Op = { class: "tou-charging-settings" }, kp = { class: "tou-charging-summary" }, Ap = { class: "electricity-summary-rows" }, jp = { key: 0 }, Mp = {
	key: 0,
	class: "electricity-target tou-charging-threshold"
}, Np = { class: "electricity-target tou-charging-target" }, Pp = { class: "electricity-target tou-charging-global" }, Fp = {
	key: 1,
	class: "electricity-summary-rows"
}, Ip = { class: "electricity-summary-rows tou-charging-month-summary" }, Lp = { key: 0 }, Rp = { key: 0 }, zp = { class: "tou-charging-feedback" }, Bp = {
	key: 0,
	class: "electricity-error",
	role: "alert"
}, Vp = {
	key: 1,
	role: "status",
	"aria-live": "polite"
}, Hp = /*#__PURE__*/ Eo(/* @__PURE__ */ B({
	__name: "TimeOfUseChargingSettings",
	props: {
		editing: { type: Boolean },
		hass: { type: Object },
		automatic: { type: [Boolean, null] }
	},
	emits: ["apply"],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, a = In(Ss), { visited: o, controls: s } = Kd(() => r.editing);
		t(s);
		let { monthSummary: c } = Mf(a), l = X(() => a?.language.value === "de"), u = X(() => a?.tariff.value?.storage_charging), d = X(() => a?.tariff.value?.fixed_time_charging), f = X(() => Xd(l.value, a?.tariff.value?.base_price_ct_kwh)), p = X(() => l.value ? {
			saved: "Ladeart",
			start: "Start nur unter",
			startAtZero: "Start bei",
			target: "Netzladeziel",
			bridgeTarget: "Maximales Netzladeziel (%)",
			minimumEnergy: "Mindestlademenge",
			noMinimum: "Keine",
			socBuffer: "SOC-Puffer",
			months: "Aktive Monate",
			maxSoc: "Gesamtgrenze",
			unavailable: "Ladeart nicht verfügbar.",
			valueUnavailable: "Nicht verfügbar",
			readonly: "Keine Berechtigung zum Ändern der Ladeart.",
			disconnected: "Keine Verbindung zu Home Assistant.",
			pending: "Ladeart wird übernommen …"
		} : {
			saved: "Charging method",
			start: "Start only below",
			startAtZero: "Start at",
			target: "Grid charge target",
			bridgeTarget: "Maximum grid charge target (%)",
			minimumEnergy: "Minimum charging energy",
			noMinimum: "None",
			socBuffer: "SOC buffer",
			months: "Active months",
			maxSoc: "Overall limit",
			unavailable: "Charging method unavailable.",
			valueUnavailable: "Unavailable",
			readonly: "You do not have permission to change the charging method.",
			disconnected: "Disconnected from Home Assistant.",
			pending: "Applying charging method …"
		}), m = X(() => a?.entity("switch", "bridge_charge_enabled")), h = X(() => d.value?.enabled && a?.connected.value ? "fixed_time" : a?.connected.value && a.tariff.value?.all_low_tariffs_enabled === !0 ? "all_low_tariffs" : m.value?.available ? m.value.state?.state === "off" ? "fixed" : m.value.state?.state === "on" ? "bridge" : null : null), g = X(() => m.value?.pending ? p.value.pending : a?.connected.value ? h.value ? m.value?.metadata.can_control ? "" : p.value.readonly : p.value.unavailable : p.value.disconnected), _ = X(() => a?.entity("number", "timed_charge_max_soc")), v = X(() => a?.entity("number", "timed_charge_min_soc")), y = X(() => a?.entity("number", "max_soc")), b = X(() => a?.entity("number", "bridge_charge_min_energy_kwh")), x = X(() => a?.entity("number", "bridge_charge_soc_buffer")), S = X(() => h.value === "bridge" ? p.value.bridgeTarget.replace(" (%)", "") : p.value.target), C = X(() => _.value?.available ? _.value.displayValue : p.value.valueUnavailable);
		return (t, n) => (U(), W("div", Op, [
			R(K("div", kp, [
				K("dl", Ap, [K("div", null, [K("dt", null, F(p.value.saved), 1), K("dd", null, F(h.value ? f.value[h.value][0] : p.value.unavailable), 1)]), h.value === "fixed_time" && e.automatic !== !0 ? (U(), W("div", jp, [K("dt", null, F(l.value ? "Täglicher Ladestart" : "Daily charging start"), 1), K("dd", null, F(L(Uc)(d.value?.start ?? void 0) ?? "—"), 1)])) : Y("", !0)]),
				h.value ? (U(), W("div", {
					key: 0,
					class: de(["electricity-targets tou-charging-soc-row", { "tou-charging-soc-row--bridge": h.value !== "fixed" }])
				}, [
					h.value === "fixed" ? (U(), W("div", Mp, [K("span", null, F(L(Q)(v.value?.state?.state) === 0 ? p.value.startAtZero : p.value.start), 1), K("strong", null, F(v.value?.available ? v.value.displayValue : p.value.valueUnavailable), 1)])) : Y("", !0),
					K("div", Np, [K("span", null, F(S.value), 1), K("strong", null, F(C.value), 1)]),
					K("div", Pp, [K("span", null, F(p.value.maxSoc), 1), K("strong", null, F(y.value?.available ? y.value.displayValue : p.value.valueUnavailable), 1)])
				], 2)) : Y("", !0),
				h.value === "bridge" ? (U(), W("dl", Fp, [K("div", null, [K("dt", null, F(p.value.minimumEnergy), 1), K("dd", null, F(b.value?.available ? L(Q)(b.value.state?.state) === 0 ? p.value.noMinimum : b.value.displayValue : p.value.valueUnavailable), 1)]), K("div", null, [K("dt", null, F(p.value.socBuffer), 1), K("dd", null, F(x.value?.available ? x.value.displayValue : p.value.valueUnavailable), 1)])])) : Y("", !0),
				K("dl", Ip, [K("div", null, [K("dt", null, F(p.value.months), 1), K("dd", null, F(L(c)), 1)]), u.value?.use_efficiency ? (U(), W("div", Lp, [K("dt", null, F(l.value ? "Wirkungsgrad" : "Storage efficiency"), 1), K("dd", null, [J(F(u.value.efficiency_percent.toLocaleString(l.value ? "de" : "en")) + " % ", 1), u.value.only_profitable ? (U(), W("span", Rp, " · " + F(l.value ? "Nur wenn rentabel" : "Only when profitable"), 1)) : Y("", !0)])])) : Y("", !0)])
			], 512), [[ha, !e.editing]]),
			K("div", zp, [e.editing && m.value?.error ? (U(), W("p", Bp, F(m.value.error), 1)) : Y("", !0), g.value ? (U(), W("p", Vp, F(g.value), 1)) : Y("", !0)]),
			L(o) ? R((U(), G(hp, {
				key: 0,
				ref: "editor",
				hass: e.hass,
				"tariff-type": "time_of_use",
				selected: h.value,
				control: m.value,
				automatic: e.automatic,
				onApply: n[0] ||= (e) => i("apply")
			}, null, 8, [
				"hass",
				"selected",
				"control",
				"automatic"
			])), [[ha, e.editing]]) : Y("", !0)
		]));
	}
}), [["styles", [".tou-charging-settings{min-width:0}.tou-charging-summary{overflow-wrap:anywhere;line-height:1.5}@container sax-content (width<=360px){.tou-charging-soc-row>.electricity-target{-webkit-hyphens:auto;hyphens:auto;padding-inline:6px}.tou-charging-settings:lang(de) .tou-charging-soc-row:not(.tou-charging-soc-row--bridge){grid-template-columns:minmax(0,1fr) minmax(0,1.2fr) minmax(0,.9fr)}}"]]]), Up = { class: "electricity-tariff-view" }, Wp = {
	key: 0,
	class: "electricity-columns status-layout"
}, Gp = {
	key: 0,
	class: "status-caption"
}, Kp = { class: "status-fact" }, qp = {
	key: 0,
	class: "status-fact electricity-stored-price"
}, Jp = { class: "status-stack" }, Yp = { class: "sax-card electricity-card electricity-price-card" }, Xp = { class: "electricity-tariff-bar" }, Zp = { class: "electricity-tariff-bar__row" }, Qp = { class: "electricity-active" }, $p = ["disabled", "aria-expanded"], em = ["aria-busy"], tm = ["disabled"], nm = { class: "electricity-sr-only" }, rm = ["value"], im = {
	key: 0,
	role: "status"
}, am = ["disabled"], om = ["disabled"], sm = {
	key: 1,
	class: "electricity-operation-status",
	role: "status",
	"aria-live": "polite"
}, cm = {
	key: 2,
	role: "alert",
	class: "electricity-error"
}, lm = ["disabled"], um = {
	key: 4,
	role: "status"
}, dm = {
	key: 5,
	role: "status"
}, fm = {
	key: 6,
	role: "status"
}, pm = {
	key: 7,
	role: "status"
}, mm = ["aria-busy"], hm = { class: "card-heading" }, gm = ["disabled", "aria-expanded"], _m = ["disabled"], vm = {
	key: 0,
	class: "electricity-price-summary electricity-summary-rows"
}, ym = ["aria-busy"], bm = ["id"], xm = ["disabled"], Sm = { class: "electricity-muted" }, Cm = { class: "electricity-fields" }, wm = ["aria-invalid", "aria-describedby"], Tm = { class: "electricity-muted" }, Em = { class: "electricity-muted" }, Dm = {
	key: 0,
	class: "electricity-muted"
}, Om = {
	key: 1,
	class: "electricity-fields"
}, km = {
	key: 2,
	class: "electricity-muted"
}, Am = {
	key: 3,
	class: "electricity-muted electricity-additional-settings"
}, jm = { class: "electricity-price-advanced" }, Mm = { class: "electricity-fields" }, Nm = ["aria-invalid", "aria-describedby"], Pm = ["aria-invalid", "aria-describedby"], Fm = ["value"], Im = { class: "electricity-muted" }, Lm = { class: "electricity-muted" }, Rm = { class: "electricity-fields" }, zm = ["aria-invalid", "aria-describedby"], Bm = { class: "electricity-muted" }, Vm = ["disabled"], Hm = ["disabled"], Um = ["href"], Wm = {
	key: 1,
	class: "sax-card electricity-card"
}, Gm = { class: "electricity-price-details" }, Km = ["aria-label"], qm = ["aria-pressed", "onClick"], Jm = { class: "electricity-day" }, Ym = { key: 0 }, Xm = {
	key: 0,
	class: "electricity-footnote"
}, Zm = {
	key: 2,
	class: "electricity-charging status-layout"
}, Qm = {
	key: 0,
	class: "rule-confirmed"
}, $m = ["aria-busy"], eh = [
	"aria-label",
	"indeterminate",
	"checked",
	"aria-describedby",
	"disabled"
], th = {
	id: "electricity-master-status",
	class: "electricity-master-status",
	role: "status",
	"aria-live": "polite"
}, nh = {
	key: 0,
	id: "electricity-activation-error",
	class: "electricity-error",
	role: "alert"
}, rh = ["disabled"], ih = {
	key: 2,
	class: "electricity-muted"
}, ah = {
	key: 3,
	class: "electricity-muted"
}, oh = {
	key: 4,
	class: "electricity-muted"
}, sh = {
	key: 5,
	class: "electricity-charge-status"
}, ch = {
	class: "status-message electricity-dynamic-status",
	role: "status"
}, lh = {
	key: 1,
	class: "electricity-planned-pv"
}, uh = {
	key: 1,
	class: "sax-card electricity-card"
}, dh = { class: "card-heading" }, fh = {
	disabled: "",
	type: "button"
}, ph = {
	key: 2,
	role: "status"
}, mh = { class: "status-stack" }, hh = {
	key: 0,
	class: "sax-card electricity-card electricity-rules"
}, gh = { class: "card-heading" }, _h = {
	key: 0,
	class: "rule-draft-tag"
}, vh = [
	"disabled",
	"aria-busy",
	"aria-expanded"
], yh = ["disabled"], bh = {
	key: 2,
	class: "electricity-charging-feedback"
}, xh = {
	key: 0,
	class: "electricity-error",
	role: "alert"
}, Sh = {
	key: 1,
	role: "status",
	"aria-live": "polite"
}, Ch = {
	key: 3,
	class: "electricity-charging-editor"
}, wh = ["disabled"], Th = ["disabled"], Eh = {
	key: 0,
	role: "status",
	"aria-live": "polite"
}, Dh = {
	key: 4,
	class: "electricity-summary-rows electricity-pv-summary"
}, Oh = {
	key: 1,
	class: "electricity-active"
}, kh = ["href"], Ah = ["href"], jh = /*#__PURE__*/ Eo(/* @__PURE__ */ B({
	__name: "ElectricityTariffView",
	props: {
		hass: { type: Object },
		chargingOnly: { type: Boolean },
		basePath: { type: String }
	},
	emits: ["navigate"],
	setup(e, { expose: t }) {
		let n = e, r = X(() => `${n.basePath ?? "/sax-power-vue"}/stromtarif`), i = In(Ss), a = Cl(i), o = X(() => (n.basePath ?? "/sax-power-vue") + "/netzdienliches-laden"), s = X(() => (n.basePath ?? "/sax-power-vue") + "/verbrauchsprognose"), c = X(() => (n.basePath ?? "/sax-power-vue") + "/tarifvergleich"), l = X(() => i?.language.value === "de"), u = X(() => l.value ? {
			active: "Aktiver Tarif",
			tou: "Zeitvariabel",
			dynamic: "Dynamisch",
			unset: "Noch nicht eingerichtet",
			change: "Tarif wechseln",
			apply: "Tarif übernehmen",
			cancel: "Abbrechen",
			save: "Übernehmen",
			done: "Regel übernehmen",
			edit: "Bearbeiten",
			loading: "Wird geladen …",
			saving: "Wird gespeichert …",
			applying: "Tarif wird übernommen …",
			entityPending: "Änderung wird an Home Assistant gesendet …",
			automatic: "Automatische Netzladung",
			turningOn: "Einschalten wird übernommen …",
			turningOff: "Ausschalten wird übernommen …",
			chooseHint: "Nur der gewählte Tarif ist aktiv. Gespeicherte Einstellungen bleiben beim Wechsel erhalten.",
			incomplete: "Dieser Tarif ist noch nicht eingerichtet. Nach dem Wechsel bleibt die automatische Netzladung aus. Richte danach „Preise & Zeiten“ ein.",
			touHint: "Feste Preise zu wiederkehrenden Uhrzeiten",
			dynamicHint: "Preise aus einem Strompreis-Sensor",
			price: "Strompreis",
			current: "Aktuell",
			today: "Heute",
			tomorrow: "Morgen",
			prices: "Preise & Zeiten",
			feed: "Einspeisevergütung",
			source: "Strompreis-Sensor (erforderlich)",
			sourceSummary: "Preisquelle",
			attribute: "Preisattribut (optional)",
			unit: "Einheit der Preisquelle",
			pv: "PV-Prognose-Sensor (optional)",
			pvFactor: "Anrechenbarer PV-Anteil (%)",
			advanced: "Weitere Einstellungen",
			sourceSettings: "Preisquelle genauer einstellen",
			attributeHint: "Meist werden die Preislisten automatisch erkannt. Trage nur dann ein Attribut ein, wenn deine Preisquelle es erfordert.",
			unitHint: "Nur ändern, wenn die Einheit des Sensors fehlt oder nicht korrekt erkannt wird. Eine falsche Einheit verändert alle angezeigten und für die Ladung verwendeten Preise.",
			pvHint: "Wähle den erwarteten PV-Gesamtertrag für morgen als Energie in kWh oder Wh, keine aktuelle Leistung und keinen heutigen Restertrag. Bedarfsgerechtes Laden kann diese Energie berücksichtigen und dadurch weniger Netzstrom einkaufen. Ohne Quelle wird kein PV-Ertrag abgezogen.",
			pvFactorHint: "100 % rechnet die gesamte Prognose an. Ein kleinerer Anteil plant vorsichtiger mit PV und kann mehr Netzladung erlauben. 0 % berücksichtigt keinen PV-Ertrag.",
			customSettings: "Gespeicherte Zusatzwerte",
			feedHint: "Vergütung für eingespeisten Strom laut deinem Vertrag. Wenn du keine Vergütung erhältst, trage 0 ein. Sie wird für die Ersparnisberechnung verwendet, nicht als Ladepreisgrenze.",
			missingPriceSensor: "Bitte einen Strompreis-Sensor auswählen.",
			missingFeed: "Bitte die Einspeisevergütung in ct/kWh eintragen. Wenn du keine Vergütung erhältst, trage 0 ein.",
			invalidFeed: "Bitte die Einspeisevergütung als Zahl von 0 bis 200 ct/kWh mit höchstens zwei Nachkommastellen eingeben.",
			priceSensorMissing: "Der gewählte Strompreis-Sensor wurde nicht gefunden. Bitte einen vorhandenen Sensor auswählen.",
			unsupportedPriceUnit: "Die Einheit der Preisquelle wird nicht unterstützt. Prüfe die Einheit am Sensor und wähle hier nur die dazu passende Einheit. Preise in anderen Währungen müssen zuerst in Euro umgerechnet werden.",
			pvSensorMissing: "Der gewählte PV-Prognose-Sensor wurde nicht gefunden. Bitte einen vorhandenen Sensor auswählen oder die optionale Auswahl löschen.",
			invalidAttribute: "Bitte einen Attributnamen mit höchstens 128 Zeichen eingeben oder das Feld für die automatische Erkennung leer lassen.",
			invalidPvFactor: "Bitte einen ganzen PV-Anteil von 0 bis 100 % eingeben.",
			charging: "Netzladung",
			allLowTariffs: "Alle Niedrigtarife",
			timeOfUseRequired: "Diese Ladeweise ist bei einem zeitvariablen Tarif verfügbar.",
			pvSummary: "PV-Ertragsprognose",
			pvWaiting: "Warte auf Ertragswert …",
			pvReadError: "Ertragswert derzeit nicht abrufbar",
			noPv: "Nicht eingerichtet",
			gross: "Alle Preise brutto in ct/kWh.",
			chart: "Preisverlauf",
			plannedPv: "Im Ladeplan angerechnete PV-Energie",
			details: "Ladeplan & Prognose",
			priceHint: "Alle Preise brutto in ct/kWh. Die Quelleneinheit wird nur zur Umrechnung verwendet.",
			readonly: "Keine Berechtigung zum Ändern des Tarifs.",
			disconnected: "Keine Verbindung zu Home Assistant. Dein Entwurf bleibt erhalten.",
			bridgePvRequired: "Die PV-Start-Quelle wird für die aktive verbrauchsbasierte Ladung benötigt. Wähle eine Quelle oder schalte diese Ladeplanung zuerst aus.",
			failed: "Die Änderung ist fehlgeschlagen. Bitte erneut versuchen.",
			conflict: "Der Tarif wurde inzwischen geändert. Dein Entwurf bleibt erhalten. Lade die gespeicherten Einstellungen erneut.",
			reload: "Gespeicherte Einstellungen laden (Entwurf verwerfen)",
			invalid: "Die Tarifeinstellungen sind ungültig. Bitte die Angaben im geöffneten Formular prüfen.",
			saved: "Einstellungen gespeichert.",
			tariffChanged: "Der aktive Tarif wurde an anderer Stelle gewechselt. Der bisherige Preisentwurf wurde geschlossen.",
			unavailable: "Nicht verfügbar",
			sourceHint: "Die Preisquelle muss die Preise inklusive der gewünschten Steuern und Zuschläge liefern.",
			units: {
				auto: "Automatisch erkennen",
				eur_kwh: "EUR/kWh",
				ct_kwh: "ct/kWh",
				eur_mwh: "EUR/MWh",
				ct_mwh: "ct/MWh"
			}
		} : {
			active: "Active tariff",
			tou: "Time of use",
			dynamic: "Dynamic",
			unset: "Not configured",
			change: "Change tariff",
			apply: "Apply tariff",
			cancel: "Cancel",
			save: "Apply",
			done: "Apply rule",
			edit: "Edit",
			loading: "Loading …",
			saving: "Saving …",
			applying: "Applying tariff …",
			entityPending: "Sending change to Home Assistant …",
			automatic: "Automatic grid charging",
			turningOn: "Turning on …",
			turningOff: "Turning off …",
			chooseHint: "Only the selected tariff is active. Saved settings are preserved when switching.",
			incomplete: "This tariff is not configured yet. Automatic grid charging will be off after switching. Then set up “Prices & times”.",
			touHint: "Fixed prices at recurring times",
			dynamicHint: "Prices from an electricity price sensor",
			price: "Electricity price",
			current: "Current",
			today: "Today",
			tomorrow: "Tomorrow",
			prices: "Prices & times",
			feed: "Feed-in remuneration",
			source: "Electricity price sensor (required)",
			sourceSummary: "Price source",
			attribute: "Price attribute (optional)",
			unit: "Price source unit",
			pv: "PV forecast sensor (optional)",
			pvFactor: "PV share to account for (%)",
			advanced: "More settings",
			sourceSettings: "Adjust price source details",
			attributeHint: "Price lists are usually detected automatically. Only enter an attribute if your price source requires it.",
			unitHint: "Only change this if the sensor unit is missing or detected incorrectly. A wrong unit changes every price displayed and used for charging.",
			pvHint: "Choose the total solar energy forecast for tomorrow in kWh or Wh, not current power or today's remaining production. Charging what is needed can account for this energy and buy less grid energy. Without a source, no solar production is deducted.",
			pvFactorHint: "100% accounts for the entire forecast. A smaller share plans more cautiously for solar production and may allow more grid charging. 0% ignores solar production.",
			customSettings: "Saved additional values",
			feedHint: "The remuneration for exported electricity in your contract. Enter 0 if you receive no remuneration. It is used to calculate savings, not as a charging price cap.",
			missingPriceSensor: "Please select an electricity price sensor.",
			missingFeed: "Please enter the feed-in remuneration in ct/kWh. Enter 0 if you receive no remuneration.",
			invalidFeed: "Enter a feed-in remuneration from 0 to 200 ct/kWh with at most two decimal places.",
			priceSensorMissing: "The selected electricity price sensor was not found. Please select an existing sensor.",
			unsupportedPriceUnit: "The price source unit is not supported. Check the sensor unit and select only the matching unit here. Prices in other currencies must be converted to euros first.",
			pvSensorMissing: "The selected PV forecast sensor was not found. Select an existing sensor or clear this optional selection.",
			invalidAttribute: "Enter an attribute name with at most 128 characters or leave the field blank for automatic detection.",
			invalidPvFactor: "Enter a whole PV percentage from 0 to 100%.",
			charging: "Grid charging",
			allLowTariffs: "All low tariffs",
			timeOfUseRequired: "This charging method is available with a time-of-use tariff.",
			pvSummary: "Solar yield forecast",
			pvWaiting: "Waiting for yield data …",
			pvReadError: "Yield data currently unavailable",
			noPv: "Not configured",
			gross: "All prices include tax and use ct/kWh.",
			chart: "Price chart",
			plannedPv: "Solar energy accounted for in the charging plan",
			details: "Charging plan & forecast",
			priceHint: "All prices include tax and use ct/kWh. The source unit is used for conversion only.",
			readonly: "You do not have permission to change the tariff.",
			disconnected: "Disconnected from Home Assistant. Your draft is preserved.",
			bridgePvRequired: "The active consumption-based charging plan requires a PV start source. Choose a source or turn off this charging plan first.",
			failed: "The change failed. Please try again.",
			conflict: "The tariff has changed elsewhere. Your draft is preserved. Reload the saved settings.",
			reload: "Load saved settings (discard draft)",
			invalid: "The tariff settings are invalid. Please check the values in the open form.",
			saved: "Settings saved.",
			tariffChanged: "The active tariff was changed elsewhere. The previous price draft was closed.",
			unavailable: "Unavailable",
			sourceHint: "The price source must include the taxes and fees you want to account for.",
			units: {
				auto: "Detect automatically",
				eur_kwh: "EUR/kWh",
				ct_kwh: "ct/kWh",
				eur_mwh: "EUR/MWh",
				ct_mwh: "ct/MWh"
			}
		}), d = /* @__PURE__ */ I(null);
		z(() => i?.tariff.value, (e) => {
			e && (d.value = e);
		}, { immediate: !0 });
		let f = X(() => i?.tariff.value ?? d.value), p = X(() => f.value?.tariff_type), m = X(() => f.value?.fixed_time_charging?.enabled === !0), h = X(() => p.value === "time_of_use" && f.value?.all_low_tariffs_enabled === !0), g = X(() => p.value === "time_of_use" || p.value === "dynamic"), _ = X(() => i?.connected.value === !0 && i.ready.value), v = X(() => f.value?.can_configure === !0 && _.value), y = X(() => p.value === "dynamic" ? u.value.dynamic : p.value === "time_of_use" ? u.value.tou : u.value.unset), b = X(() => i?.entity("switch", p.value === "dynamic" ? "price_charge_enabled" : "timed_charge_enabled")), x = X(() => {
			if (!_.value || !i?.tariff.value) return null;
			let e = i.tariff.value.automation_enabled;
			if (e !== void 0) return e;
			let t = b.value?.available && b.value.state?.state;
			return t === "on" || t !== "off" && null;
		}), S = /* @__PURE__ */ I(null), C = /* @__PURE__ */ I(!1), w = /* @__PURE__ */ I("today"), T = /* @__PURE__ */ I(null), E = /* @__PURE__ */ I(null), D = /* @__PURE__ */ I(null), O = qn(), k = /* @__PURE__ */ I(!1), A = /* @__PURE__ */ I(!1), j = /* @__PURE__ */ I(null), M = /* @__PURE__ */ I(null), N = /* @__PURE__ */ I(!1), ee = /* @__PURE__ */ I(!1), te = /* @__PURE__ */ I(!1), ne = /* @__PURE__ */ I("time_of_use"), re = /* @__PURE__ */ I(""), P = /* @__PURE__ */ I(!1), ie = /* @__PURE__ */ I(!1), ae = /* @__PURE__ */ I(!1), oe = /* @__PURE__ */ I({
			feed_in_price_ct_kwh: null,
			price_sensor: null,
			price_attribute: null,
			price_unit: "auto",
			pv_sensor: null,
			pv_factor: 100
		}), se = /* @__PURE__ */ I(""), ce = /* @__PURE__ */ I(""), le = /* @__PURE__ */ I(""), ue = /* @__PURE__ */ I(), de = /* @__PURE__ */ I(), fe = /* @__PURE__ */ I(), pe = /* @__PURE__ */ I(), me = /* @__PURE__ */ I(!1), he = !1, ge = 0, _e = 0;
		ur(() => {
			he = !0, ge++, window.clearInterval(He);
		});
		let ve = X(() => P.value || ie.value || ae.value), ye = X(() => !n.chargingOnly), be = X(() => P.value || ie.value || te.value || M.value !== null), xe = X(() => gs(_.value ? S.value?.current_price_ct_kwh : null, n.hass, 2)), Se = X(() => S.value ? _s(`${S.value.date}T12:00:00Z`, n.hass, {
			dateStyle: "medium",
			timeZone: "UTC"
		}) : null), Ce = X(() => {
			let e = p.value === "dynamic" ? f.value?.profiles?.dynamic.price_sensor : i?.entity("sensor", "economics_current_import_price")?.metadata.entity_id;
			return e ? n.hass?.states[e] : void 0;
		}), we = X(() => i?.entity("sensor", "price_charge_status_text")), Te = X(() => we.value?.available ? we.value.state?.state : null), Ee = X(() => {
			let e = i?.entity("select", "price_charge_strategy");
			return e?.available ? e.state?.state : null;
		}), De = X(() => {
			let e = l.value;
			if (Ee.value === "off") return e ? "Als Ladeweise ist „Keine automatische Ladung“ ausgewählt." : "The charging method is set to “No automatic charging”.";
			switch (Te.value) {
				case "Aus":
				case "Ladeplanung wird aktualisiert": return Te.value === "Aus" && ![
					"smart",
					"relative",
					"absolute"
				].includes(Ee.value ?? "") ? null : e ? "Warte auf den aktuellen Ladeplan." : "Waiting for the current charging plan.";
				case "Keine Preisdaten": return e ? "Für die Ladeplanung fehlen Strompreise." : "The charging plan needs electricity prices.";
				case "Akkustand nicht verfügbar": return e ? "Der aktuelle Akkustand fehlt. Die Netzladung wartet auf einen neuen Messwert." : "The current battery level is unavailable. Grid charging is waiting for a new reading.";
				case "Ladung vom Speicher nicht bestätigt": return e ? "Der Speicher hat den Ladeauftrag noch nicht bestätigt." : "The battery has yet to confirm the charging command.";
				case "Steuerbefehl vom Speicher nicht bestätigt": return e ? "Der Speicher hat den letzten Steuerbefehl noch nicht bestätigt." : "The battery has yet to confirm the last control command.";
				case "Warten auf Preisabfall": return e ? "Die Automatik wartet auf ein günstiges Ladefenster." : "Waiting for a low-price charging period.";
				case "Lade aus Netz": {
					let t = i?.entity("sensor", "price_charge_active_text");
					return t?.available && t.state?.state === "Aktiv" ? e ? "Der Speicher hat die Netzladung im aktuellen Preisfenster bestätigt." : "The battery has confirmed grid charging for the current price period." : e ? "Der Ladeplan sieht für das aktuelle Preisfenster eine Netzladung vor." : "The plan schedules grid charging for the current price period.";
				}
				case "PV-Prognose deckt Bedarf": return e ? "Der erwartete Solarertrag deckt den Ladebedarf." : "The solar forecast covers the expected charging need.";
				case "Pausiert (PV-Überschuss)": return e ? "Die Netzladung pausiert, weil überschüssiger Solarstrom verfügbar ist." : "Grid charging is paused while surplus solar power is available.";
				case "Pausiert (Max. SOC)": return e ? "Die Netzladung pausiert an der eingestellten Ladegrenze." : "Grid charging is paused at the configured battery charge limit.";
				case "Pausiert (Netzladung aktiv)": return e ? "Ein anderer Netzladeauftrag hat Vorrang." : "Another grid charging command takes priority.";
				case "Pausiert (Netzdienliches Laden aktiv)": return e ? "Das Zeitfenster für netzdienliches Laden hat Vorrang." : "The grid-serving charging window takes priority.";
				case "Pausiert (Preisband)": return e ? "Bei diesem Strompreis pausiert die Automatik das Laden und Entladen." : "At this electricity price, the controller pauses both charging and discharging.";
				default: return null;
			}
		}), Oe = X(() => De.value !== null && Ee.value !== "off" && Te.value !== "Aus" && Te.value !== "Ladeplanung wird aktualisiert"), ke = X(() => {
			let e = we.value, t = e?.state?.attributes, r = f.value?.profiles?.dynamic.pv_sensor;
			if (!e?.available || !t || (f.value?.internal_pv ? !t.internal_pv : !r || t.pv_prognose_sensor !== r)) return null;
			let i = Q(t.pv_prognose_kwh);
			return i !== null && i >= 0 ? gs(i, n.hass, 1) : null;
		}), Ae = Array.from({ length: 12 }, (e, t) => `timed_charge_month_${t + 1}`), je = X(() => {
			let e = !m.value && !h.value && i?.entity("switch", "bridge_charge_enabled")?.state?.state === "on";
			return (p.value === "dynamic" ? [
				["number", "max_soc"],
				["number", "price_charge_max_price"],
				["number", "price_charge_hours"],
				["number", "price_charge_neutral_price"]
			] : [
				["number", "max_soc"],
				["number", "timed_charge_max_soc"],
				["number", "timed_charge_min_soc"],
				...e ? [["number", "bridge_charge_min_energy_kwh"], ["number", "bridge_charge_soc_buffer"]] : [],
				["switch", "bridge_charge_enabled"],
				...Ae.map((e) => ["switch", e])
			]).map(([e, t]) => i?.entity(e, t)).filter((e) => e && (e.pending || e.error));
		}), Me = X(() => {
			let e = f.value?.profiles?.dynamic;
			return e ? [
				e.price_attribute ? `${u.value.attribute}: ${e.price_attribute}` : "",
				e.price_unit === "auto" ? "" : `${u.value.unit}: ${u.value.units[e.price_unit]}`,
				e.pv_factor === 100 ? "" : `${u.value.pvFactor}: ${e.pv_factor}`
			].filter(Boolean).join(" · ") : "";
		}), Ne = X(() => {
			let e = f.value?.profiles?.dynamic.price_sensor;
			return e ? n.hass?.states[e]?.attributes.friendly_name ?? e : u.value.unset;
		}), Pe = X(() => gs(p.value === "dynamic" ? f.value?.profiles?.dynamic.feed_in_price_ct_kwh : f.value?.feed_in_price_ct_kwh, n.hass, 2)), Fe = X(() => {
			let e = S.value?.current_price_ct_kwh;
			return xe.value !== null && p.value === "time_of_use" && e != null && f.value?.base_price_ct_kwh === e && !f.value.windows.some((t) => t.price_ct_kwh === e);
		}), Ie = X(() => {
			let e = a.current.value;
			return e && e.import_ct_kwh === S.value?.current_price_ct_kwh ? gs(e.stored_ct_kwh, n.hass, 2) : null;
		}), Le = X(() => {
			let e = p.value === "dynamic" ? f.value?.profiles?.dynamic.pv_sensor : f.value?.profiles?.time_of_use.pv_sensor;
			if (!e && !f.value?.internal_pv) return u.value.noPv;
			if (!i?.connected.value) return u.value.pvReadError;
			let t = i?.entity("sensor", "charging_pv_forecast");
			return !t || (f.value?.internal_pv ? !t.state?.attributes.internal_pv : t.state?.attributes.source_entity_id !== e) ? u.value.pvWaiting : t.available ? t.displayValue : t.state?.attributes.reading_status === "error" ? u.value.pvReadError : u.value.pvWaiting;
		});
		function Re(e) {
			D.value && e.target.getAttribute("name") === `dynamic_${D.value}` && (D.value = null, T.value = null);
		}
		function ze(e, t) {
			T.value = t, P.value && (D.value = e, xn(() => {
				if (he) return;
				let t = ue.value?.querySelector(`[name="dynamic_${e}"]`), n = t?.closest("details");
				n && (n.open = !0), t?.focus();
			}));
		}
		function Be(e, t = null) {
			if (he) return;
			E.value = t;
			let n = e && typeof e == "object" && "code" in e ? String(e.code) : "failed";
			k.value = n === "conflict", D.value = null;
			let r = {
				price_sensor_not_configured: ["price_sensor", u.value.missingPriceSensor],
				price_sensor_missing: ["price_sensor", u.value.priceSensorMissing],
				price_unit_unsupported: ["price_unit", u.value.unsupportedPriceUnit],
				pv_sensor_missing: ["pv_sensor", u.value.pvSensorMissing],
				invalid_price_attribute: ["price_attribute", u.value.invalidAttribute],
				invalid_feed_in_price: ["feed", se.value.trim() ? u.value.invalidFeed : u.value.missingFeed],
				invalid_pv_factor: ["pv_factor", u.value.invalidPvFactor]
			}[n];
			if (r) {
				ze(...r);
				return;
			}
			T.value = n === "bridge_pv_start_required" ? u.value.bridgePvRequired : n === "conflict" ? u.value.conflict : n === "forbidden" ? u.value.readonly : n === "disconnected" ? u.value.disconnected : n === "invalid_tariff" || n === "invalid_format" ? u.value.invalid : u.value.failed;
		}
		async function Ve() {
			let e = ++ge;
			if (!i || !_.value || !g.value || !ye.value) {
				S.value = null, C.value = !1;
				return;
			}
			let t = p.value, n = f.value?.revision, r = w.value, a = Date.now(), o = (e) => e.tariff_type === t && e.revision === n && e.day === r;
			S.value && (!o(S.value) || a >= _e) && (S.value = null), C.value = !0;
			try {
				let s = await i.loadTariffSeries(r);
				if (!he && e === ge && p.value === t && f.value?.revision === n && w.value === r) {
					let e = r === "today" ? s.end : s.start;
					_e = a + (Date.parse(e) - Date.parse(s.now)), S.value = o(s) && Date.now() < _e ? s : null;
				}
			} catch {
				!he && e === ge && (S.value = null);
			} finally {
				!he && e === ge && (C.value = !1);
			}
		}
		z([
			() => n.hass?.connection,
			Ce,
			_,
			p,
			() => f.value?.revision,
			w,
			ye
		], ([e, t], [n, r]) => {
			let i = p.value === "dynamic" && (!t?.state || t.state === "unknown" || t.state === "unavailable");
			(e !== n || !t && r || i) && (S.value = null), Ve();
		}, { immediate: !0 }), z(p, (e, t) => {
			t && e !== t && ve.value && (P.value = !1, ie.value = !1, ae.value = !1, T.value = null, D.value = null, k.value = !1, ee.value = !0), w.value = "today", S.value = null;
		}), z(_, (e) => {
			e && i?.loadTariff().catch(Be);
		}, { immediate: !0 });
		let He = window.setInterval(() => {
			_.value && (Ve(), A.value || i?.loadTariff().catch(() => {}));
		}, 6e4), Ue = X(() => {
			let e = f.value?.profiles?.[ne.value];
			return !e || e.feed_in_price_ct_kwh === null ? !0 : "price_sensor" in e ? !e.price_sensor : e.base_price_ct_kwh === null;
		});
		function We() {
			ee.value = !1, ne.value = p.value === "dynamic" ? "dynamic" : "time_of_use", re.value = f.value?.revision ?? "", te.value = !0, T.value = null, N.value = !1;
		}
		async function Ge() {
			if (i && v.value && !A.value) {
				A.value = !0, M.value = "applying", T.value = null;
				try {
					await i.configureTariff({
						revision: re.value,
						tariff_type: ne.value,
						...Ue.value ? { automation_enabled: !1 } : {}
					}), he || (te.value = !1, N.value = !0);
				} catch (e) {
					Be(e);
				} finally {
					M.value = null, A.value = !1;
				}
			}
		}
		async function Ke(e) {
			let t = e.target, n = t.checked;
			if (t.checked = x.value === !0, i && v.value && g.value && !A.value) {
				A.value = !0, j.value = n, T.value = null, N.value = !1;
				try {
					await i.configureTariff({
						revision: f.value.revision,
						tariff_type: p.value,
						automation_enabled: n
					});
				} catch (e) {
					Be(e, "activation");
				} finally {
					j.value = null, A.value = !1;
				}
			}
		}
		async function qe() {
			if (ee.value = !1, i && !A.value) {
				A.value = !0, M.value = "loading", T.value = null, D.value = null, N.value = !1;
				try {
					let e = await i.loadTariff();
					if (he) return;
					if (!e.can_configure || e.tariff_type !== "dynamic" || !e.profiles) throw { code: "forbidden" };
					oe.value = { ...e.profiles.dynamic }, se.value = oe.value.feed_in_price_ct_kwh === null ? "" : String(oe.value.feed_in_price_ct_kwh).replace(".", l.value ? "," : "."), ce.value = String(oe.value.pv_factor), le.value = e.revision, P.value = !0, k.value = !1;
				} catch (e) {
					Be(e);
				} finally {
					M.value = null, A.value = !1, await xn(), ue.value?.querySelector("select,input")?.focus();
				}
			}
		}
		function Je() {
			P.value = !1, T.value = null, D.value = null, k.value = !1, xn(() => de.value?.focus());
		}
		async function Ye() {
			if (!i || A.value || k.value) return;
			if (D.value = null, !oe.value.price_sensor) {
				ze("price_sensor", u.value.missingPriceSensor);
				return;
			}
			if (!se.value.trim()) {
				ze("feed", u.value.missingFeed);
				return;
			}
			let e = /^\d+(?:[.,]\d{1,2})?$/.test(se.value.trim()) ? Number(se.value.trim().replace(",", ".")) : NaN;
			if (!Number.isFinite(e) || e < 0 || e > 200) {
				ze("feed", u.value.invalidFeed);
				return;
			}
			let t = Number(ce.value);
			if (String(ce.value).trim() === "" || !Number.isInteger(t) || t < 0 || t > 100) {
				ze("pv_factor", u.value.invalidPvFactor);
				return;
			}
			A.value = !0, M.value = "saving", T.value = null;
			try {
				await i.configureTariff({
					revision: le.value,
					tariff_type: "dynamic",
					profile: {
						...oe.value,
						price_attribute: oe.value.price_attribute?.trim() || null,
						feed_in_price_ct_kwh: e,
						pv_factor: t
					}
				}), he || (Je(), N.value = !0);
			} catch (e) {
				Be(e);
			} finally {
				M.value = null, A.value = !1;
			}
		}
		async function Xe() {
			if (i && !A.value) {
				A.value = !0, M.value = "loading";
				try {
					await i.loadTariff(), he || (P.value = !1, te.value = !1, T.value = null, D.value = null, k.value = !1);
				} catch (e) {
					Be(e);
				} finally {
					M.value = null, A.value = !1;
				}
			}
		}
		function Ze() {
			ae.value = !1, xn(() => fe.value?.focus());
		}
		function Qe() {
			me.value || pe.value?.pending || pe.value?.reset() !== !1 && Ze();
		}
		async function $e() {
			if (me.value || pe.value?.pending) return;
			let e = pe.value;
			if (e) {
				me.value = !0;
				try {
					await e.submit() && Ze();
				} finally {
					me.value = !1;
				}
			}
		}
		return t({ busy: X(() => be.value || ae.value || me.value || j.value !== null) }), (t, n) => (U(), W("div", Up, [
			ye.value || be.value ? R((U(), W("div", Wp, [g.value ? (U(), G(hl, {
				key: 0,
				icon: "tariff",
				title: l.value ? "Strompreis jetzt" : "Electricity price now"
			}, {
				facts: Nn(() => [K("div", Kp, [K("span", null, F(u.value.feed), 1), q(vl, { value: Pe.value === null ? u.value.unavailable : Pe.value + " ct/kWh" }, null, 8, ["value"])]), p.value === "time_of_use" && f.value?.storage_charging?.use_efficiency ? (U(), W("div", qp, [K("span", null, F(l.value ? "Nach Speicherverlusten" : "After storage losses"), 1), q(vl, { value: Ie.value === null ? u.value.unavailable : Ie.value + " ct/kWh" }, null, 8, ["value"])])) : Y("", !0)]),
				default: Nn(() => [q(vl, {
					class: "status-metric electricity-current-price",
					value: xe.value === null ? u.value.unavailable : xe.value + " ct/kWh"
				}, null, 8, ["value"]), Fe.value ? (U(), W("div", Gp, [q(Z, { name: "clock" }), J(F(l.value ? "Standardpreis" : "Standard price"), 1)])) : Y("", !0)]),
				_: 1
			}, 8, ["title"])) : Y("", !0), K("div", Jp, [K("section", Yp, [K("section", Xp, [
				K("div", Zp, [K("div", Qp, [
					q(Z, {
						name: "tariff",
						class: "active-tariff-icon"
					}),
					K("span", null, F(u.value.active), 1),
					K("strong", null, F(y.value), 1),
					K("button", {
						type: "button",
						disabled: !v.value || A.value || ve.value,
						"aria-expanded": te.value,
						onClick: We
					}, F(u.value.change), 9, $p)
				])]),
				te.value ? (U(), W("form", {
					key: 0,
					class: "electricity-choice",
					"aria-busy": M.value === "applying",
					onSubmit: po(Ge, ["prevent"])
				}, [
					K("fieldset", { disabled: A.value || !_.value }, [K("legend", nm, F(u.value.active), 1), (U(), W(H, null, V(["time_of_use", "dynamic"], (e) => K("label", { key: e }, [R(K("input", {
						"onUpdate:modelValue": n[0] ||= (e) => ne.value = e,
						type: "radio",
						name: "electricity-tariff",
						value: e
					}, null, 8, rm), [[io, ne.value]]), K("span", null, [K("strong", null, F(e === "time_of_use" ? u.value.tou : u.value.dynamic), 1), K("small", null, F(e === "time_of_use" ? u.value.touHint : u.value.dynamicHint), 1)])])), 64))], 8, tm),
					K("p", null, F(u.value.chooseHint), 1),
					Ue.value ? (U(), W("p", im, F(u.value.incomplete), 1)) : Y("", !0),
					q(yc, { class: "electricity-actions" }, {
						default: Nn(() => [K("button", {
							type: "submit",
							disabled: A.value || !_.value || k.value
						}, F(M.value === "applying" ? u.value.applying : u.value.apply), 9, am), K("button", {
							type: "button",
							disabled: A.value,
							onClick: n[1] ||= (e) => {
								te.value = !1, T.value = null;
							}
						}, F(u.value.cancel), 9, om)]),
						_: 1
					})
				], 40, em)) : Y("", !0),
				M.value ? (U(), W("p", sm, F(u.value[M.value]), 1)) : Y("", !0),
				T.value && !D.value && E.value !== "activation" ? (U(), W("p", cm, F(T.value), 1)) : Y("", !0),
				k.value && E.value !== "activation" ? (U(), W("button", {
					key: 3,
					type: "button",
					disabled: A.value || !_.value,
					onClick: Xe
				}, F(u.value.reload), 9, lm)) : Y("", !0),
				N.value ? (U(), W("p", um, F(u.value.saved), 1)) : Y("", !0),
				ae.value || j.value !== null ? (U(), W("p", dm, F(l.value ? "Unter „Laden“ ist noch eine Änderung offen." : "There is a pending change under Charging."), 1)) : Y("", !0),
				ee.value ? (U(), W("p", fm, F(u.value.tariffChanged), 1)) : Y("", !0),
				!f.value && !T.value ? (U(), W("p", pm, F(u.value.loading), 1)) : Y("", !0)
			]), g.value ? (U(), W(H, { key: 0 }, [p.value === "time_of_use" ? (U(), G(Od, {
				key: 0,
				hass: e.hass,
				compact: "",
				blocked: ae.value || j.value !== null,
				"current-cents": xe.value === null ? null : S.value?.current_price_ct_kwh,
				"standard-price": Fe.value,
				onEditing: n[2] ||= (e) => ie.value = e,
				onSaved: Ve
			}, null, 8, [
				"hass",
				"blocked",
				"current-cents",
				"standard-price"
			])) : p.value === "dynamic" ? (U(), W("section", {
				key: 1,
				class: "electricity-card electricity-prices",
				"aria-busy": M.value === "loading" || M.value === "saving"
			}, [
				K("header", null, [K("div", null, [K("h2", hm, [q(Z, {
					name: "tariff",
					badge: ""
				}), J(F(u.value.prices), 1)])]), q(yc, null, {
					default: Nn(() => [K("button", {
						ref_key: "priceButton",
						ref: de,
						type: "button",
						disabled: A.value || !v.value || te.value || ae.value || j.value !== null || P.value && (!_.value || k.value),
						"aria-expanded": P.value,
						onClick: n[3] ||= (e) => P.value ? Ye() : qe()
					}, F(M.value === "loading" ? u.value.loading : M.value === "saving" ? u.value.saving : P.value ? u.value.save : u.value.edit), 9, gm), P.value ? (U(), W("button", {
						key: 0,
						type: "button",
						disabled: A.value,
						onClick: Je
					}, F(u.value.cancel), 9, _m)) : Y("", !0)]),
					_: 1
				})]),
				P.value ? Y("", !0) : (U(), W("dl", vm, [K("div", null, [K("dt", null, F(u.value.sourceSummary), 1), K("dd", null, F(Ne.value), 1)])])),
				P.value ? (U(), W("form", {
					key: 1,
					ref_key: "pricesEditor",
					ref: ue,
					class: "electricity-price-editor",
					"aria-busy": M.value === "saving",
					novalidate: "",
					onInput: Re,
					onChange: Re,
					onSubmit: po(Ye, ["prevent"])
				}, [
					T.value && D.value ? (U(), W("p", {
						key: 0,
						id: L(O),
						role: "alert",
						class: "electricity-error"
					}, F(T.value), 9, bm)) : Y("", !0),
					K("fieldset", { disabled: A.value || !_.value }, [
						K("p", Sm, F(u.value.priceHint), 1),
						K("div", Cm, [q(du, {
							modelValue: oe.value.price_sensor,
							"onUpdate:modelValue": n[4] ||= (e) => oe.value.price_sensor = e,
							hass: e.hass,
							label: u.value.source,
							name: "dynamic_price_sensor",
							invalid: D.value === "price_sensor",
							"described-by": D.value === "price_sensor" ? L(O) : void 0
						}, null, 8, [
							"modelValue",
							"hass",
							"label",
							"invalid",
							"described-by"
						]), K("label", null, [J(F(u.value.feed) + " (ct/kWh)", 1), R(K("input", {
							"onUpdate:modelValue": n[5] ||= (e) => se.value = e,
							type: "text",
							inputmode: "decimal",
							name: "dynamic_feed",
							autocomplete: "off",
							required: "",
							"aria-invalid": D.value === "feed" || void 0,
							"aria-describedby": D.value === "feed" ? L(O) : void 0
						}, null, 8, wm), [[to, se.value]])])]),
						K("p", Tm, F(u.value.sourceHint), 1),
						K("p", Em, F(u.value.feedHint), 1),
						f.value?.internal_pv ? (U(), W("p", Dm, F(l.value ? "Die interne PV-Prognose liefert den Ertrag für morgen." : "The internal PV forecast supplies tomorrow’s yield."), 1)) : (U(), W("div", Om, [q(du, {
							modelValue: oe.value.pv_sensor,
							"onUpdate:modelValue": n[6] ||= (e) => oe.value.pv_sensor = e,
							hass: e.hass,
							label: u.value.pv,
							name: "dynamic_pv_sensor",
							invalid: D.value === "pv_sensor",
							"described-by": D.value === "pv_sensor" ? L(O) : void 0
						}, null, 8, [
							"modelValue",
							"hass",
							"label",
							"invalid",
							"described-by"
						])])),
						f.value?.internal_pv ? Y("", !0) : (U(), W("p", km, F(u.value.pvHint), 1)),
						Me.value ? (U(), W("p", Am, F(u.value.customSettings) + ": " + F(Me.value), 1)) : Y("", !0),
						K("details", jm, [
							K("summary", null, F(u.value.advanced), 1),
							K("h3", null, F(u.value.sourceSettings), 1),
							K("div", Mm, [K("label", null, [J(F(u.value.attribute), 1), R(K("input", {
								"onUpdate:modelValue": n[7] ||= (e) => oe.value.price_attribute = e,
								name: "dynamic_price_attribute",
								type: "text",
								autocomplete: "off",
								"aria-invalid": D.value === "price_attribute" || void 0,
								"aria-describedby": D.value === "price_attribute" ? L(O) : void 0
							}, null, 8, Nm), [[to, oe.value.price_attribute]])]), K("label", null, [J(F(u.value.unit), 1), R(K("select", {
								"onUpdate:modelValue": n[8] ||= (e) => oe.value.price_unit = e,
								name: "dynamic_price_unit",
								"aria-invalid": D.value === "price_unit" || void 0,
								"aria-describedby": D.value === "price_unit" ? L(O) : void 0
							}, [(U(!0), W(H, null, V(u.value.units, (e, t) => (U(), W("option", {
								key: t,
								value: t
							}, F(e), 9, Fm))), 128))], 8, Pm), [[ao, oe.value.price_unit]])])]),
							K("p", Im, F(u.value.attributeHint), 1),
							K("p", Lm, F(u.value.unitHint), 1),
							K("div", Rm, [K("label", null, [J(F(u.value.pvFactor), 1), R(K("input", {
								"onUpdate:modelValue": n[9] ||= (e) => ce.value = e,
								name: "dynamic_pv_factor",
								type: "number",
								min: "0",
								max: "100",
								step: "1",
								"aria-invalid": D.value === "pv_factor" || void 0,
								"aria-describedby": D.value === "pv_factor" ? L(O) : void 0
							}, null, 8, zm), [[to, ce.value]])])]),
							K("p", Bm, F(u.value.pvFactorHint), 1)
						])
					], 8, xm),
					q(yc, { class: "electricity-actions" }, {
						default: Nn(() => [K("button", {
							type: "submit",
							disabled: A.value || !_.value || k.value
						}, F(M.value === "saving" ? u.value.saving : u.value.save), 9, Vm), K("button", {
							type: "button",
							disabled: A.value,
							onClick: Je
						}, F(u.value.cancel), 9, Hm)]),
						_: 1
					})
				], 40, ym)) : Y("", !0)
			], 8, mm)) : Y("", !0)], 64)) : Y("", !0)]), K("a", {
				class: "status-link sax-card",
				href: c.value,
				onClick: n[10] ||= (e) => t.$emit("navigate", e, c.value)
			}, [
				q(Z, {
					name: "tariff",
					badge: ""
				}),
				K("span", null, F(l.value ? "Tarifvergleich" : "Tariff comparison"), 1),
				q(Z, { name: "next" })
			], 8, Um)])], 512)), [[ha, ye.value]]) : Y("", !0),
			g.value && ye.value ? (U(), W("section", Wm, [K("details", Gm, [
				K("summary", null, F(u.value.chart), 1),
				p.value === "dynamic" ? (U(), W("div", {
					key: 0,
					class: "electricity-days",
					"aria-label": u.value.price
				}, [(U(), W(H, null, V(["today", "tomorrow"], (e) => K("button", {
					key: e,
					type: "button",
					"aria-pressed": w.value === e,
					onClick: (t) => w.value = e
				}, F(e === "today" ? u.value.today : u.value.tomorrow), 9, qm)), 64))], 8, Km)) : Y("", !0),
				K("p", Jm, [J(F(w.value === "today" ? u.value.today : u.value.tomorrow), 1), Se.value ? (U(), W("span", Ym, " · " + F(Se.value), 1)) : Y("", !0)]),
				q(Gd, {
					series: S.value,
					hass: e.hass,
					loading: C.value
				}, null, 8, [
					"series",
					"hass",
					"loading"
				])
			]), !P.value && !ie.value ? (U(), W("p", Xm, F(u.value.gross), 1)) : Y("", !0)])) : Y("", !0),
			e.chargingOnly || ae.value || j.value !== null ? R((U(), W("div", Zm, [g.value ? (U(), G(eu, {
				key: 0,
				hass: e.hass,
				automatic: x.value,
				title: u.value.charging,
				details: u.value.details,
				dynamic: x.value === !0 && p.value === "dynamic" && !m.value
			}, {
				control: Nn(() => [ae.value ? (U(), W("span", Qm, F(l.value ? "Gespeichert" : "Saved") + " · " + F(x.value === null ? "—" : x.value ? l.value ? "Automatik ein" : "Automatic on" : l.value ? "Automatik aus" : "Automatic off"), 1)) : Y("", !0), R(K("label", {
					class: "electricity-master status-switch",
					"aria-busy": j.value !== null
				}, [J(F(l.value ? "Automatik" : "Automatic"), 1), K("input", {
					"aria-label": u.value.automatic,
					indeterminate: x.value === null,
					type: "checkbox",
					role: "switch",
					checked: x.value === !0,
					"aria-describedby": T.value && E.value === "activation" ? "electricity-master-status electricity-activation-error" : "electricity-master-status",
					disabled: !v.value || A.value || x.value === null || te.value || ve.value,
					onChange: Ke
				}, null, 40, eh)], 8, $m), [[ha, !ae.value]])]),
				feedback: Nn(() => [
					K("p", th, F(j.value === null ? "" : j.value ? u.value.turningOn : u.value.turningOff), 1),
					T.value && E.value === "activation" ? (U(), W("p", nh, F(T.value), 1)) : Y("", !0),
					k.value && E.value === "activation" ? (U(), W("button", {
						key: 1,
						type: "button",
						disabled: A.value || !_.value,
						onClick: Xe
					}, F(u.value.reload), 9, rh)) : Y("", !0),
					_.value ? v.value ? be.value ? (U(), W("p", oh, F(l.value ? "Beende zuerst die Bearbeitung unter „Tarif“." : "Finish editing under Tariff first."), 1)) : Y("", !0) : (U(), W("p", ah, F(u.value.readonly), 1)) : (U(), W("p", ih, F(u.value.disconnected), 1)),
					m.value && x.value ? (U(), W("div", sh, [q(Dl, {
						domain: "sensor",
						"entity-key": "timed_charge_active_text"
					})])) : Y("", !0)
				]),
				dynamic: Nn(() => [
					K("p", ch, F(De.value ?? (l.value ? "Der aktuelle Ladestatus ist unbekannt." : "The current charging status is unknown.")), 1),
					Oe.value && L(i)?.entity("sensor", "price_charge_next_start")?.available ? (U(), G(Dl, {
						key: 0,
						domain: "sensor",
						"entity-key": "price_charge_next_start"
					})) : Y("", !0),
					Oe.value && ke.value !== null ? (U(), W("p", lh, [J(F(u.value.plannedPv) + ": ", 1), K("strong", null, F(ke.value) + " kWh", 1)])) : Y("", !0)
				]),
				_: 1
			}, 8, [
				"hass",
				"automatic",
				"title",
				"details",
				"dynamic"
			])) : f.value ? (U(), W("section", uh, [
				K("h2", dh, [q(Z, {
					name: "plug",
					badge: ""
				}), J(F(u.value.charging), 1)]),
				K("p", null, F(l.value ? "Wähle unter „Tarif“ zuerst einen zeitvariablen oder dynamischen Stromtarif für die automatische Netzladung." : "Choose a time-of-use or dynamic tariff under Tariff to set up automatic grid charging."), 1),
				K("button", fh, F(u.value.allLowTariffs), 1),
				K("p", null, F(u.value.timeOfUseRequired), 1)
			])) : (U(), W("p", ph, F(T.value || u.value.loading), 1)), K("div", mh, [
				g.value ? (U(), W("section", hh, [
					K("header", null, [K("div", null, [K("h2", gh, [q(Z, {
						name: "plug",
						badge: ""
					}), J(F(ae.value ? l.value ? "Laderegel bearbeiten" : "Edit charging rule" : l.value ? "Laderegeln" : "Charging rules"), 1)]), ae.value ? (U(), W("span", _h, F(l.value ? "Entwurf" : "Draft") + " · " + F(y.value), 1)) : Y("", !0)]), q(yc, null, {
						default: Nn(() => [K("button", {
							ref_key: "chargingButton",
							ref: fe,
							type: "button",
							disabled: te.value || A.value || be.value || me.value || pe.value?.pending,
							"aria-busy": me.value,
							"aria-expanded": ae.value,
							onClick: n[11] ||= (e) => ae.value ? $e() : ae.value = !0
						}, F(me.value ? u.value.saving : ae.value ? u.value.done : u.value.edit), 9, vh), ae.value ? (U(), W("button", {
							key: 0,
							type: "button",
							disabled: me.value || pe.value?.pending,
							onClick: Qe
						}, F(u.value.cancel), 9, yh)) : Y("", !0)]),
						_: 1
					})]),
					p.value === "dynamic" ? (U(), G(Dp, {
						key: 0,
						ref_key: "chargingSettings",
						ref: pe,
						hass: e.hass,
						editing: ae.value,
						automatic: x.value,
						onApply: $e
					}, null, 8, [
						"hass",
						"editing",
						"automatic"
					])) : Y("", !0),
					p.value === "time_of_use" ? (U(), G(Hp, {
						key: 1,
						ref_key: "chargingSettings",
						ref: pe,
						hass: e.hass,
						editing: ae.value,
						automatic: x.value,
						onApply: $e
					}, null, 8, [
						"hass",
						"editing",
						"automatic"
					])) : Y("", !0),
					ae.value ? Y("", !0) : (U(), W("div", bh, [(U(!0), W(H, null, V(je.value, (e) => (U(), W(H, { key: e?.metadata.entity_id }, [e?.error ? (U(), W("p", xh, F(e.name) + ": " + F(e.error), 1)) : e?.pending ? (U(), W("p", Sh, F(e.name) + ": " + F(u.value.entityPending), 1)) : Y("", !0)], 64))), 128))])),
					ae.value ? (U(), W("div", Ch, [q(yc, {
						class: "electricity-actions",
						"aria-busy": me.value
					}, {
						default: Nn(() => [K("button", {
							type: "button",
							disabled: te.value || me.value || pe.value?.pending,
							onClick: $e
						}, F(me.value ? u.value.saving : u.value.done), 9, wh), K("button", {
							type: "button",
							disabled: me.value || pe.value?.pending,
							onClick: Qe
						}, F(u.value.cancel), 9, Th)]),
						_: 1
					}, 8, ["aria-busy"]), me.value ? (U(), W("p", Eh, F(u.value.entityPending), 1)) : Y("", !0)])) : Y("", !0),
					m.value ? Y("", !0) : (U(), W("dl", Dh, [K("div", null, [K("dt", null, F(u.value.pvSummary), 1), K("dd", null, F(Le.value), 1)])]))
				])) : (U(), W("div", Oh, [K("a", {
					class: "section-link",
					href: r.value,
					onClick: n[12] ||= (e) => t.$emit("navigate", e, r.value)
				}, [J(F(l.value ? "Zum Stromtarif" : "View tariff"), 1), q(Z, { name: "next" })], 8, kh)])),
				K("a", {
					class: "status-link sax-card electricity-consumption",
					href: s.value,
					onClick: n[13] ||= (e) => t.$emit("navigate", e, s.value)
				}, [
					q(Z, {
						name: "chart",
						badge: ""
					}),
					K("span", null, F(l.value ? "Verbrauchsprognose" : "Consumption forecast"), 1),
					q(Z, { name: "next" })
				], 8, Ah),
				q(bl, {
					href: o.value,
					onClick: n[14] ||= (e) => t.$emit("navigate", e, o.value)
				}, null, 8, ["href"])
			])], 512)), [[ha, e.chargingOnly]]) : Y("", !0)
		]));
	}
}), [["styles", [".active-tariff-icon{color:var(--sax-muted)}.electricity-tariff-view{gap:16px;min-width:0;display:grid}.electricity-card{min-width:0;padding:16px 18px}.electricity-card h2{margin:0;font-size:18px}.electricity-card h3{margin:20px 0 10px;font-size:16px}.electricity-card p{margin:10px 0 0;line-height:1.6}.electricity-card button{font:inherit;cursor:pointer;border:1px solid var(--divider-color,#ddd);min-height:44px;color:var(--primary-color,#03a9f4);background:0 0;border-radius:7px;padding:8px 12px}.electricity-card button:disabled{opacity:.5;cursor:default}.electricity-card header,.electricity-tariff-bar__row{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;display:flex}.electricity-card header>.editor-actions{white-space:nowrap;flex-shrink:0}.electricity-active{flex-wrap:wrap;align-items:center;gap:10px;display:flex}.electricity-active>span,.electricity-muted{color:var(--secondary-text-color,#666)}.electricity-active>strong{color:var(--primary-color,#03a9f4)}.electricity-master{cursor:pointer;align-items:center;gap:10px;min-height:44px;display:flex}.electricity-master-status:empty{display:none}.electricity-master-status{border-left:3px solid var(--primary-color,#03a9f4);background:var(--secondary-background-color,#f5f5f5);padding:10px 14px;font-weight:500}.electricity-master[aria-busy=true]{cursor:progress}.electricity-choice{border-top:1px solid var(--divider-color,#ddd);margin-top:16px;padding-top:16px}.electricity-choice fieldset{border:0;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;min-width:0;padding:0;display:grid}.electricity-choice fieldset>label{border:1px solid var(--divider-color,#ddd);cursor:pointer;border-radius:8px;gap:12px;padding:14px;display:flex}.electricity-choice input{accent-color:var(--primary-color,#03a9f4);flex-shrink:0;width:20px;height:20px}.electricity-choice strong,.electricity-choice small{display:block}.electricity-choice small{color:var(--secondary-text-color,#666);margin-top:5px;font-size:14px}.electricity-actions{margin-top:16px}.electricity-days{gap:6px;margin-top:12px;display:flex}.electricity-days [aria-pressed=true]{background:var(--secondary-background-color,#eee);border-color:var(--primary-color,#03a9f4)}.electricity-day{margin:20px 0!important}.electricity-error{color:var(--error-color,#db4437)}.electricity-fields{grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin-top:16px;display:grid}.electricity-fields>label{flex-direction:column;gap:6px;min-width:0;font-size:14px;display:flex}.electricity-fields input,.electricity-fields select{width:100%;min-width:0;min-height:44px;font:inherit;color:var(--primary-text-color,#222);background:var(--card-background-color,#fff);border:1px solid var(--divider-color,#ccc);border-radius:6px;padding:10px}.electricity-price-editor fieldset{border:0;min-width:0;margin:0;padding:0}.electricity-price-advanced{border-top:1px solid var(--divider-color,#ddd);margin-top:16px;padding-top:12px}.electricity-price-advanced>summary{cursor:pointer;align-content:center;min-height:44px}.dynamic-charging-editor .charging-number-fields{margin-top:4px}.electricity-price-details>summary{cursor:pointer;align-content:center;min-height:44px;font-size:14px;font-weight:500;display:list-item}.electricity-sr-only{clip-path:inset(50%);width:1px;height:1px;position:absolute;overflow:hidden}@media (max-width:700px){.electricity-tariff-bar__row{flex-direction:column;align-items:flex-start}.electricity-fields,.electricity-choice fieldset{grid-template-columns:minmax(0,1fr)}.electricity-card{padding:16px}.electricity-card header{gap:10px}}.electricity-active{width:100%}.electricity-active>button{margin-left:auto}.electricity-tariff-bar{margin-bottom:14px}.electricity-price-card{container:sax-tariff-prices/inline-size}.electricity-card.electricity-prices{padding:0}.electricity-prices>header,.electricity-rules>header{border-bottom:1px solid var(--divider-color,#ddd);margin-bottom:14px;padding-bottom:12px}.electricity-summary-rows{margin:0}.electricity-summary-rows>div{border-bottom:1px solid var(--divider-color,#ddd);justify-content:space-between;align-items:center;gap:8px 16px;min-height:41px;padding:7px 0;display:flex}.electricity-summary-rows dt{color:var(--secondary-text-color,#666)}.electricity-summary-rows dd{text-align:right;overflow-wrap:anywhere;min-width:0;margin:0}.electricity-target{border-bottom:1px solid var(--sax-border);justify-content:space-between;align-items:center;gap:12px;min-height:41px;display:flex}.electricity-target span{color:var(--sax-muted)}.electricity-target strong{text-align:right;font-weight:550}.electricity-charge-status .entity-value{padding-bottom:10px}.electricity-charging .electricity-summary-rows dd{font-weight:550}.electricity-rules .electricity-summary-rows:last-child>div:last-child{border:0}.electricity-plan .entity-value{margin-top:16px}.electricity-plan .charge-plan{box-shadow:none;background:0 0;border:0;padding:0}.electricity-plan .charge-plan h2,.electricity-plan .charge-plan h3{margin:0}.electricity-plan .charge-plan p{margin:10px 0 0}.electricity-plan .charge-plan__demand{letter-spacing:-.025em;font-size:clamp(20px,5cqw,35px);line-height:1.24;display:block}:is(.electricity-charging:has(.electricity-charging-editor),.electricity-columns:has(.tariff-plan__editor,.electricity-price-editor)){grid-template-columns:minmax(0,1fr)}.status-layout:has(.electricity-charging-editor,.tariff-plan__editor,.electricity-price-editor) .status-card__body{padding-block:14px}.status-layout:has(.electricity-charging-editor,.tariff-plan__editor,.electricity-price-editor) .status-card__art{display:none}.rule-confirmed{color:var(--sax-green);font-size:14px;font-weight:550}.electricity-charging:has(.electricity-charging-editor) .status-card__header{padding-top:10px}.electricity-charging:has(.electricity-charging-editor) .status-card__body{padding-block:3px 16px}.electricity-charging:has(.electricity-charging-editor) .charge-plan .status-message{margin-top:3px;font-size:18px;line-height:1.35}.electricity-charging:has(.electricity-charging-editor) .electricity-dynamic-status{margin-top:3px;font-size:18px;line-height:1.35}.electricity-charging:has(.electricity-charging-editor) .charge-plan:has(.status-message) h3{display:none}.electricity-charging:has(.electricity-charging-editor) .status-card__header h2{min-height:32px}@container sax-content (width<=380px){.electricity-rules .editor-actions>button{padding-inline:8px;font-size:14px}}.tou-charging-rules>summary{cursor:pointer;align-content:center;min-height:44px}.electricity-footnote{color:var(--secondary-text-color,#666);margin:0;font-size:13px}@container sax-tariff-prices (width<=560px){.electricity-fields{grid-template-columns:minmax(0,1fr);gap:10px}}@container sax-content (width<=420px){.electricity-card.electricity-tariff-bar{padding-inline:14px}.electricity-active{grid-template-columns:auto minmax(0,1fr) auto;gap:2px 8px;display:grid}.electricity-active>.active-tariff-icon{grid-row:1/3}.electricity-active>:is(a,button){grid-area:1/3/3}}"]]]), Mh = ["aria-labelledby", "aria-busy"], Nh = { class: "grid-serving-source__header" }, Ph = ["id"], Fh = {
	key: 0,
	class: "grid-serving-source__confirmed"
}, Ih = ["disabled"], Lh = ["id"], Rh = { key: 1 }, zh = { key: 2 }, Bh = { key: 3 }, Vh = {
	key: 4,
	role: "status"
}, Hh = {
	key: 5,
	role: "status"
}, Uh = ["id"], Wh = ["disabled"], Gh = ["disabled"], Kh = ["disabled"], qh = /*#__PURE__*/ Eo(/* @__PURE__ */ B({
	__name: "GridServingForecastSource",
	props: { hass: { type: Object } },
	setup(e, { expose: t }) {
		let n = e, r = In(Ss), i = `grid-serving-source-${qn()}`, a = /* @__PURE__ */ I(), o = /* @__PURE__ */ I(), s = /* @__PURE__ */ I(null), c = /* @__PURE__ */ I(null), l = /* @__PURE__ */ I(""), u = /* @__PURE__ */ I(!1), d = /* @__PURE__ */ I(null), f = /* @__PURE__ */ I(null), p = X(() => f.value === "invalid_sensor" || f.value === "invalid_unit"), m = /* @__PURE__ */ I(!1), h = !1, g = !1;
		ur(() => {
			h = !0;
		});
		let _ = X(() => r?.connected.value ?? !1), v = X(() => r?.language.value === "de" ? {
			title: "Prognosequelle",
			hint: "Wähle einen Energiesensor für den heute noch erwarteten Solarertrag (Wh, kWh oder MWh). Liegt der Wert unter der Mindest-PV-Prognose, greift die Ladepause nicht. Bei einer Mindest-PV-Prognose von 0 kWh wird diese Bedingung nicht geprüft.",
			source: "PV-Sensor (heute verbleibend)",
			none: "Keine Quelle ausgewählt",
			missing: "Ohne Quelle greift die Ladepause bei einer Mindest-PV-Prognose über 0 kWh nicht.",
			readonly: "Nur Administratoren können die Quelle ändern.",
			edit: "Bearbeiten",
			save: "Übernehmen",
			cancel: "Abbrechen",
			loading: "Auswahl wird geladen …",
			saving: "Auswahl wird gespeichert …",
			saved: "Quelle gespeichert. Die Ladepause wird anhand der neuen Prognose geprüft.",
			reload: "Aktuelle Auswahl laden",
			conflict: "Die Quelle wurde zwischenzeitlich geändert. Dein Entwurf bleibt erhalten. Lade die aktuelle Auswahl, bevor du erneut bearbeitest.",
			disconnected: "Keine Verbindung zu Home Assistant. Dein Entwurf bleibt erhalten.",
			invalid_sensor: "Dieser Sensor ist nicht mehr verfügbar. Wähle einen vorhandenen Energiesensor.",
			invalid_unit: "Wähle einen Energiesensor in Wh, kWh oder MWh. Ein Leistungssensor in W oder kW ist ungeeignet.",
			forbidden: "Du bist nicht berechtigt, diese Quelle zu bearbeiten.",
			failed: "Die Auswahl konnte nicht übernommen werden. Dein Entwurf bleibt erhalten. Bitte erneut versuchen."
		} : {
			title: "Forecast source",
			hint: "Choose an energy sensor for the solar yield still expected today (Wh, kWh or MWh). Below the minimum PV forecast, the charging pause does not apply. A minimum of 0 kWh skips this condition.",
			source: "PV sensor (remaining today)",
			none: "No source selected",
			missing: "Without a source, the charging pause does not apply when the minimum PV forecast is above 0 kWh.",
			readonly: "Only administrators can change the source.",
			edit: "Edit",
			save: "Apply",
			cancel: "Cancel",
			loading: "Loading selection …",
			saving: "Saving selection …",
			saved: "Source saved. The charging pause is checked against the new forecast.",
			reload: "Load current selection",
			conflict: "The source changed elsewhere. Your draft is preserved. Load the current selection before editing again.",
			disconnected: "Disconnected from Home Assistant. Your draft is preserved.",
			invalid_sensor: "This sensor is no longer available. Select an existing energy sensor.",
			invalid_unit: "Choose an energy sensor in Wh, kWh or MWh. Power sensors in W or kW are not suitable.",
			forbidden: "You do not have permission to edit this source.",
			failed: "The selection could not be saved. Your draft is preserved. Please try again."
		}), y = X(() => f.value ? v.value[f.value] ?? v.value.failed : null), b = X(() => {
			if (s.value?.internal_pv) return r?.language.value === "de" ? "Interne PV-Prognose · Restertrag heute" : "Internal PV forecast · Remaining today";
			let e = s.value?.pv_sensor;
			if (!e) return v.value.none;
			let t = n.hass?.states[e]?.attributes.friendly_name;
			return typeof t == "string" ? t : e;
		}), x = X(() => n.hass ? {
			...n.hass,
			states: Object.fromEntries(Object.entries(n.hass.states).filter(([, e]) => e.entity_id !== r?.entity("sensor", "grid_serving_forecast")?.metadata.entity_id && [
				"wh",
				"kwh",
				"mwh"
			].includes(String(e.attributes.unit_of_measurement ?? "").trim().toLowerCase())))
		} : void 0);
		function S(e) {
			f.value = e && typeof e == "object" && "code" in e ? String(e.code) : "failed", f.value === "forbidden" && s.value && (s.value = {
				...s.value,
				can_edit: !1
			});
		}
		async function C(e = !1) {
			if (r && !d.value && _.value) {
				d.value = "loading", f.value = null, e && (m.value = !1);
				try {
					let t = await r.loadGridServingForecast();
					if (h || g) return;
					s.value?.revision !== t.revision && (m.value = !1), s.value = t, !e && u.value && t.revision !== l.value && (f.value = "conflict"), e && t.can_edit ? (c.value = t.pv_sensor, l.value = t.revision, u.value = !0) : e && (u.value = !1);
				} catch (e) {
					h || S(e);
				} finally {
					h || (d.value = null, g ? (g = !1, C(e)) : e && u.value ? (await xn(), a.value?.querySelector("select")?.focus()) : m.value && !u.value && (await xn(), o.value?.focus()));
				}
			}
		}
		async function w() {
			if (r && !d.value && u.value && s.value?.can_edit && f.value !== "conflict") {
				if (!_.value) {
					f.value = "disconnected";
					return;
				}
				d.value = "saving", f.value = null, m.value = !1;
				try {
					let e = await r.saveGridServingForecast({
						pv_sensor: c.value,
						revision: l.value
					});
					if (h || g && r.entity("sensor", "grid_serving_forecast")?.state?.attributes.source_entity_id !== e.pv_sensor) return;
					s.value = e, u.value = !1, m.value = !0;
				} catch (e) {
					h || S(e);
				} finally {
					h || (d.value = null, g ? (g = !1, C()) : m.value && (await xn(), o.value?.focus()));
				}
			}
		}
		async function T() {
			d.value || (u.value = !1, f.value = null, await xn(), o.value?.focus());
		}
		function E() {
			d.value ? g = !0 : C();
		}
		return z([_, () => r?.ready.value], ([e, t]) => {
			e && t && (!u.value || d.value) && E();
		}, { immediate: !0 }), z(() => {
			let e = r?.entity("sensor", "grid_serving_forecast")?.state?.attributes;
			return e?.internal_pv ?? e?.source_entity_id;
		}, (e, t) => {
			e !== t && r?.ready.value && E();
		}), t({ busy: X(() => u.value || d.value === "saving") }), (e, t) => (U(), W("section", {
			ref_key: "section",
			ref: a,
			class: "grid-serving-source",
			"aria-labelledby": `${i}-title`,
			"aria-busy": !!d.value
		}, [
			K("div", Nh, [K("div", null, [K("h3", { id: `${i}-title` }, [q(Z, {
				name: "sun",
				class: "heading-icon"
			}), J(F(v.value.title), 1)], 8, Ph), s.value ? (U(), W("p", Fh, F(b.value), 1)) : Y("", !0)]), s.value?.can_edit && !u.value ? (U(), W("button", {
				key: 0,
				ref_key: "editButton",
				ref: o,
				type: "button",
				disabled: !!d.value || !_.value,
				onClick: t[0] ||= (e) => C(!0)
			}, F(v.value.edit), 9, Ih)) : Y("", !0)]),
			u.value ? (U(), W("p", {
				key: 0,
				id: `${i}-hint`
			}, F(v.value.hint), 9, Lh)) : Y("", !0),
			s.value?.internal_pv ? (U(), W("p", Rh, F(L(r)?.language.value === "de" ? "Die Quelle kannst du im Reiter „PV-Prognose“ wechseln." : "Change the source in the PV forecast tab."), 1)) : s.value && !s.value.pv_sensor && !u.value ? (U(), W("p", zh, F(v.value.missing), 1)) : Y("", !0),
			s.value && !s.value.internal_pv && !s.value.can_edit ? (U(), W("p", Bh, F(v.value.readonly), 1)) : Y("", !0),
			d.value ? (U(), W("p", Vh, F(d.value === "loading" ? v.value.loading : v.value.saving), 1)) : Y("", !0),
			m.value ? (U(), W("p", Hh, F(v.value.saved), 1)) : Y("", !0),
			y.value ? (U(), W("p", {
				key: 6,
				id: `${i}-error`,
				class: "grid-serving-source__error",
				role: "alert"
			}, F(y.value), 9, Uh)) : Y("", !0),
			f.value === "conflict" || !s.value && y.value ? (U(), W("button", {
				key: 7,
				type: "button",
				disabled: !!d.value || !_.value,
				onClick: t[1] ||= (e) => C(u.value)
			}, F(v.value.reload), 9, Wh)) : Y("", !0),
			u.value ? (U(), W("form", {
				key: 8,
				onSubmit: po(w, ["prevent"])
			}, [q(du, {
				hass: x.value,
				modelValue: c.value,
				"onUpdate:modelValue": [t[2] ||= (e) => c.value = e, t[3] ||= (e) => p.value && (f.value = null)],
				label: v.value.source,
				name: "grid_serving_pv_sensor",
				disabled: !!d.value || !_.value || !s.value?.can_edit,
				invalid: p.value,
				"described-by": `${i}-hint${y.value ? ` ${i}-error` : ""}`
			}, null, 8, [
				"hass",
				"modelValue",
				"label",
				"disabled",
				"invalid",
				"described-by"
			]), q(yc, null, {
				default: Nn(() => [K("button", {
					type: "submit",
					disabled: !!d.value || !_.value || !s.value?.can_edit || f.value === "conflict"
				}, F(v.value.save), 9, Gh), K("button", {
					type: "button",
					disabled: !!d.value,
					onClick: T
				}, F(v.value.cancel), 9, Kh)]),
				_: 1
			})], 32)) : Y("", !0)
		], 8, Mh));
	}
}), [["styles", [".grid-serving-source{border-block:1px solid var(--divider-color,#ddd);gap:12px;min-width:0;margin-block:20px;padding-block:16px;display:grid}.grid-serving-source__header{justify-content:space-between;align-items:start;gap:12px;display:flex}.grid-serving-source__header>button{flex:none}.grid-serving-source__header>div{min-width:0}.grid-serving-source h3{margin:0 0 6px;font-size:16px;font-weight:500}.grid-serving-source p{color:var(--secondary-text-color,#666);overflow-wrap:anywhere;margin:0;font-size:14px;line-height:1.6}.grid-serving-source .grid-serving-source__confirmed{color:var(--primary-text-color,#222)}.grid-serving-source .grid-serving-source__error{color:var(--error-color,#b00020)}.grid-serving-source form{gap:12px;display:grid}.grid-serving-source button{border:1px solid var(--divider-color,#ccc);min-height:44px;color:var(--primary-color,#0077a3);background:var(--card-background-color,#fff);font:inherit;cursor:pointer;border-radius:6px;padding:8px 10px}.grid-serving-source button:disabled{opacity:.5;cursor:default}.grid-serving-source button:focus-visible{outline:2px solid var(--primary-color,#0077a3);outline-offset:2px}"]]]), Jh = { class: "setup-guide" }, Yh = { class: "guide-head sax-card" }, Xh = { class: "guide-row" }, Zh = ["disabled"], Qh = ["aria-label"], $h = ["aria-current"], eg = {
	key: 1,
	class: "guide-basic sax-card"
}, tg = {
	key: 3,
	class: "guide-basic sax-card"
}, ng = ["aria-busy"], rg = ["disabled"], ig = {
	key: 1,
	role: "alert"
}, ag = {
	key: 2,
	role: "status"
}, og = {
	key: 3,
	role: "status"
}, sg = ["disabled"], cg = /*#__PURE__*/ Eo(/* @__PURE__ */ B({
	__name: "SetupGuide",
	props: {
		hass: { type: Object },
		basePath: { type: String }
	},
	emits: ["done", "navigate"],
	setup(e, { emit: t }) {
		let n = t, r = In(Ss), i = X(() => r.language.value === "de"), a = /* @__PURE__ */ I(0), o = /* @__PURE__ */ I(), s = /* @__PURE__ */ I(), c = /* @__PURE__ */ I(!1), l = /* @__PURE__ */ I(!1), u = X(() => r.entity("switch", "timed_charge_enabled")), d = X(() => r.tariff.value?.tariff_type), f = X(() => d.value === "disabled" || d.value === "fixed"), p = X(() => !!s.value?.busy || a.value === 2 && u.value?.pending), m = X(() => i.value ? [
			["Energieflüsse", "Wähle die Leistungssensoren aus Home Assistant. Sie bestimmen, welche Geräte in der Übersicht erscheinen. Du kannst sie dort unter „Energieflüsse“ ändern."],
			["Stromtarif", "Wähle dein Tarifmodell. Unter „Preise & Zeiten“ kannst du die PV-Prognose für morgen ergänzen. Du kannst diesen Schritt auch überspringen."],
			["Netzladung", f.value ? "Lege Start und Ende fest, bevor du die Netzladung einschaltest. Ohne Änderung bleiben deine Einstellungen erhalten." : "Prüfe die Laderegel und die aktiven Monate. Mit der Automatik erlaubst du die Netzladung."],
			["PV-Prognose für heute", "Die Ladepause kann den restlichen Solarertrag des Tages berücksichtigen. Diese Energieprognose ist unabhängig von der aktuellen PV-Leistung."]
		] : [
			["Energy flows", "Choose power sensors from Home Assistant to show these devices in the overview. You can change them there under Energy flows."],
			["Electricity tariff", "Choose your tariff. You can add tomorrow’s solar forecast under Prices & times or skip this step."],
			["Grid charging", f.value ? "Set the start and end times before turning on grid charging. Existing settings remain in effect until changed." : "Check the charging rule and active months. Enabling automation allows grid charging."],
			["Today’s solar forecast", "The charging pause can account for the remaining solar yield today. This energy forecast is independent of live solar power."]
		]);
		async function h(e) {
			if (!(p.value || c.value)) {
				if (l.value = !1, e < 0 || e >= m.value.length) {
					c.value = !0;
					try {
						let e = r.energy.value;
						e?.setup_pending && await r.saveEnergy(null, e.revision), n("done");
					} catch {
						l.value = !0;
					} finally {
						c.value = !1;
					}
					return;
				}
				a.value = e, await xn(), o.value?.focus({ preventScroll: !0 }), o.value?.scrollIntoView?.({ block: "start" });
			}
		}
		return (t, r) => (U(), W("div", Jh, [
			K("section", Yh, [
				K("div", Xh, [K("strong", null, [q(Z, {
					name: "battery",
					badge: ""
				}), J(F(i.value ? "SAX Power einrichten" : "Set up SAX Power"), 1)]), K("button", {
					type: "button",
					class: "guide-button guide-close",
					disabled: p.value || c.value,
					onClick: r[0] ||= (e) => h(-1)
				}, F(i.value ? "Schließen" : "Close"), 9, Zh)]),
				K("ol", { "aria-label": i.value ? "Einrichtungsschritte" : "Setup steps" }, [(U(!0), W(H, null, V(m.value, ([e], t) => (U(), W("li", {
					key: t,
					"aria-current": t === a.value ? "step" : void 0,
					class: de({ reached: t <= a.value })
				}, F(e), 11, $h))), 128))], 8, Qh),
				K("h2", {
					tabindex: "-1",
					ref_key: "heading",
					ref: o
				}, [K("span", null, F(a.value + 1) + " / " + F(m.value.length), 1), J(" " + F(m.value[a.value][0]), 1)], 512),
				K("p", null, F(m.value[a.value][1]), 1)
			]),
			a.value === 0 ? (U(), G(mc, {
				key: 0,
				ref_key: "editor",
				ref: s,
				hass: e.hass,
				guided: ""
			}, null, 8, ["hass"])) : a.value === 2 && f.value ? (U(), W("div", eg, [q(sl, {
				ref_key: "editor",
				ref: s,
				kind: "timed_charge"
			}, null, 512), u.value ? (U(), G(Bc, {
				key: 0,
				domain: "switch",
				"entity-key": "timed_charge_enabled"
			})) : Y("", !0)])) : a.value === 1 || a.value === 2 ? (U(), G(jh, {
				key: 2,
				ref_key: "editor",
				ref: s,
				hass: e.hass,
				"base-path": e.basePath,
				"charging-only": a.value === 2,
				onNavigate: r[1] ||= (e, t) => n("navigate", e, t)
			}, null, 8, [
				"hass",
				"base-path",
				"charging-only"
			])) : (U(), W("div", tg, [q(qh, {
				ref_key: "editor",
				ref: s,
				hass: e.hass
			}, null, 8, ["hass"])])),
			K("footer", {
				class: "guide-row",
				"aria-busy": c.value
			}, [
				a.value ? (U(), W("button", {
					key: 0,
					type: "button",
					class: "guide-button guide-back",
					disabled: p.value || c.value,
					onClick: r[2] ||= (e) => h(a.value - 1)
				}, F(i.value ? "Zurück" : "Back"), 9, rg)) : Y("", !0),
				l.value ? (U(), W("p", ig, F(i.value ? "Abschluss fehlgeschlagen. Bitte erneut versuchen." : "Could not finish. Please try again."), 1)) : c.value ? (U(), W("p", ag, F(i.value ? "Wird abgeschlossen …" : "Finishing …"), 1)) : p.value ? (U(), W("p", og, F(i.value ? "Bitte schließe die Bearbeitung vor dem nächsten Schritt ab." : "Finish editing before continuing."), 1)) : Y("", !0),
				K("button", {
					type: "button",
					class: "guide-button guide-next",
					disabled: p.value || c.value,
					onClick: r[3] ||= (e) => h(a.value + 1)
				}, [J(F(a.value === m.value.length - 1 ? i.value ? "Fertig" : "Finish" : i.value ? "Weiter" : "Next"), 1), q(Z, { name: "next" })], 8, sg)
			], 8, ng)
		]));
	}
}), [["styles", [".setup-guide{gap:16px;min-width:0;display:grid}.setup-guide>*{min-width:0}.guide-head,.guide-basic{padding:clamp(16px,2.4cqi,28px)}.guide-head{background:linear-gradient(112deg, var(--sax-surface), color-mix(in srgb, #00b09c 12%, var(--sax-surface)))}.guide-row,.guide-head strong{justify-content:space-between;align-items:center;gap:12px;display:flex}.guide-row{flex-wrap:wrap}.guide-head strong{font-size:17px;font-weight:550}.guide-head ol{grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:20px 0;padding:0;list-style:none;display:grid}.guide-head li{border-top:4px solid var(--sax-border);color:var(--sax-muted);padding-top:8px}.guide-head li.reached{border-color:var(--sax-green)}.guide-head li[aria-current]{color:var(--sax-green);font-weight:600}.guide-head h2{letter-spacing:-.03em;margin:0;scroll-margin-top:155px;font-size:clamp(21px,3cqi,30px);font-weight:550}.guide-head h2 span{color:var(--sax-green);margin-right:8px;font-size:.65em}.guide-head p{max-width:84ch;margin-bottom:0}.guide-next{margin-left:auto}.guide-basic{gap:20px;display:grid}@container sax-content (width<=600px){.guide-head li{padding:0;font-size:0}.guide-head ol{margin:12px 0}.guide-head strong{gap:6px;font-size:15px}.guide-head .guide-close{padding:8px}}"]]]);
//#endregion
//#region src/storage-status.ts
function lg(e, t, n, r) {
	if (e === null) return {
		icon: "unknown",
		label: r ? "Ladestatus unklar" : "Status unknown"
	};
	if (e < 0) {
		let e = t.routes.filter((e) => e.to === "battery"), n = !t.estimated && e.length === 1 ? e[0].from : null;
		return n === "pv" ? {
			icon: "sun",
			label: r ? "Lädt mit Solarstrom" : "Charging from solar"
		} : n === "grid" ? {
			icon: "plug",
			label: r ? "Lädt aus dem Netz" : "Charging from grid"
		} : n === "ev" ? {
			icon: "car",
			label: r ? "Lädt aus dem Auto" : "Charging from car"
		} : {
			icon: "battery",
			label: r ? "Speicher lädt" : "Battery charging"
		};
	}
	if (e > 0) {
		let e = t.routes.filter((e) => e.from === "battery");
		return !t.estimated && e.length === 1 && e[0].to === "home" ? {
			icon: "house",
			label: r ? "Versorgt das Haus" : "Powering the home"
		} : {
			icon: "grid",
			label: r ? "Gibt Strom ab" : "Discharging"
		};
	}
	return n ? {
		icon: "full",
		label: r ? "Speicher ist voll" : "Battery full"
	} : {
		icon: "idle",
		label: r ? "Lädt gerade nicht" : "Not charging"
	};
}
function ug(e) {
	let t = new Intl.DateTimeFormat("en", {
		timeZone: e,
		year: "numeric",
		month: "numeric",
		day: "numeric",
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit",
		hourCycle: "h23"
	});
	return (e) => {
		let n = Object.fromEntries(t.formatToParts(e).map((e) => [e.type, e.value]));
		return {
			day: Date.UTC(+n.year, n.month - 1, +n.day),
			month: +n.month,
			clock: n.hour + ":" + n.minute,
			seconds: n.hour * 3600 + n.minute * 60 + +n.second
		};
	};
}
function dg(e) {
	if (!Array.isArray(e)) return [];
	let t = e.flatMap((e) => {
		let t = Vc(e?.start), n = Vc(e?.end);
		return t !== null && n !== null && n > t ? [{
			start: t,
			end: n
		}] : [];
	}).sort((e, t) => e.start - t.start), n = [];
	for (let e of t) {
		let t = n.at(-1);
		t && e.start <= t.end ? t.end = Math.max(t.end, e.end) : n.push(e);
	}
	return n;
}
function fg(e, t, n, r, i) {
	function a(t, n) {
		let r = e.entity(t, n);
		return r?.available ? r.state : void 0;
	}
	let o = (e) => a("sensor", e), s = (e) => a("binary_sensor", e)?.state === "on", c = e.language.value === "de", l = Q(o("soc")?.state), u = lg(n, t, l === 100, c), d = i(r), f = (e) => e !== null && e > r && i(e).day === d.day ? i(e).clock : null, p = e.tariff.value, m = p?.tariff_type === "dynamic", h = p?.tariff_type === "time_of_use", g = p?.tariff_type === "disabled" || p?.tariff_type === "fixed", _ = m || h ? p?.fixed_time_charging : void 0, v = a("switch", m ? "price_charge_enabled" : "timed_charge_enabled")?.state, y = a("switch", "timed_charge_month_" + d.month)?.state, b = a("select", "price_charge_strategy")?.state ?? "", x = a("switch", "bridge_charge_enabled"), S = o("bridge_charge_plan"), C = S?.attributes, w = Vc(C?.charge_start), T = Vc(C?.charge_end), E = w !== null && T !== null && w < T, D = o("price_charge_status_text"), O = D?.state ?? "", k = m && !_?.enabled, A = v === "off" || !g && p?.automation_enabled === !1 || k && b === "off", j = (h || g || _?.enabled) && y === "off", M = (m || h || g) && !A && (v === "on" || !g && p?.automation_enabled === !0) && (k || y === "on"), N = k && [
		"relative",
		"smart",
		"absolute"
	].includes(b) && (!D?.attributes.strategie || D.attributes.strategie === b) && [
		"Lade aus Netz",
		"Warten auf Preisabfall",
		"Pausiert (Preisband)",
		"Pausiert (Netzladung aktiv)",
		"Pausiert (PV-Überschuss)",
		"Pausiert (Netzdienliches Laden aktiv)"
	].includes(O), ee = N ? dg(D?.attributes.geplante_fenster) : [], te = u.icon === "plug", ne = c ? "Netzladung heute noch offen" : "Grid charging undecided", re = c ? "Heute keine Netzladung geplant" : "No grid charge planned today";
	function P() {
		if (!M || _?.enabled || g) return null;
		if (k) {
			if (!N) return null;
			let e = ee.find((e) => e.start > r);
			return e ? f(e.start) : D?.attributes.geplante_fenster ? null : f(Vc(o("price_charge_next_start")?.state));
		}
		return p?.all_low_tariffs_enabled || x?.attributes.configuration_error ? null : x?.state === "off" && S?.state === "off" && C?.enabled !== !0 && l === 0 ? f(Vc(C?.empty_battery_start)) : x?.state !== "on" || C?.enabled === !1 || C?.completed_at || !["planned", "insufficient"].includes(S?.state ?? "") ? null : E ? f(w) : null;
	}
	function ie(e) {
		return c ? "Netzladung ab " + e + " möglich" : "Grid charge possible from " + e;
	}
	function ae() {
		let e = P();
		if (e) return te ? c ? "Heute erneut um " + e + " geplant" : "Planned again at " + e + " today" : c ? "Heute " + e + " · Netzladung geplant" : "Grid charge planned today at " + e;
		if (n === null) return (Q(o("charge_power")?.state) ?? 0) > 0 && (Q(o("discharge_power")?.state) ?? 0) > 0 ? c ? "Messwerte widersprechen sich" : "Conflicting power readings" : c ? "Aktuelle Messwerte fehlen" : "Power readings unavailable";
		let u = C?.manual_grid_charge_active === !0, m = s(k ? "price_charge_active" : "timed_charge_active");
		if (te) {
			if (u) return c ? "Manuell gestartet · Ende offen" : "Manual charge · End unknown";
			let e = Q(C?.charging_remaining_seconds), t = Vc(S?.last_updated) ?? r, n = C?.charging_active === !0 && e !== null && e > 0 ? t + e * 1e3 : N && m && M ? ee.find((e) => e.start <= r && e.end > r)?.end : void 0, i = f(n ?? null);
			return i ? c ? "Voraussichtlich bis " + i + " Uhr" : "Expected until " + i : c ? "Ende noch offen" : "End time unknown";
		}
		if (n === 0 && s("grid_serving_active")) return c ? "Hält Platz für Solarstrom frei" : "Saving room for solar power";
		if (n === 0 && s("max_soc_clamped")) return c ? "Ladegrenze erreicht" : "Charge limit reached";
		if (n === 0 && (u || m && M)) return c ? "Netzladung bestätigt" : "Grid charge confirmed";
		if (A) return c ? "Automatische Netzladung aus" : "Automatic grid charging off";
		if (j) return c ? "Netzladung diesen Monat aus" : "Grid charging off this month";
		if (!M || !p) return ne;
		if (g) {
			let e = Uc(a("time", "timed_charge_start")?.state), t = Uc(a("time", "timed_charge_end")?.state);
			return !e || !t || e === t ? ne : $(e) > d.seconds ? ie(e) : re;
		}
		if (_?.enabled || p.all_low_tariffs_enabled) {
			let e = _?.enabled ? Uc(_.start ?? void 0) : null;
			if (_?.enabled && !e) return ne;
			let t = e ? $(e) : d.seconds;
			if (e && t <= d.seconds) return re;
			let n = p.storage_charging, r = n?.use_efficiency && n.only_profitable;
			if (e && !r) return ie(e);
			let i = p.base_price_ct_kwh;
			if (i == null || !p.windows || r && !p.storage_prices) return ne;
			let a = (t) => (e !== null || t < i) && (!r || p.storage_prices?.some((e) => e.import_ct_kwh === t && e.profitable)), o = i, s = null;
			for (let e of p.windows) {
				let n = $(e.start), r = $(e.end);
				if (n === null || r === null || n === r) return ne;
				(n < r ? n <= t && t < r : n <= t || t < r) && (o = e.price_ct_kwh), n > t && a(e.price_ct_kwh) && (!s || e.start < s) && (s = e.start);
			}
			return e && a(o) ? ie(e) : s ? ie(Uc(s)) : re;
		}
		if (k) {
			if (O === "Keine Preisdaten") return c ? "Start offen · Strompreise fehlen" : "Start unknown · Prices missing";
			if (D?.attributes.strategie && D.attributes.strategie !== b) return ne;
			switch (O) {
				case "Pausiert (Preisband)":
					if (n === 0 && !t.estimated && t.routes.some(({ from: e, to: t }) => e === "grid" && t === "home")) return c ? "Haus nutzt günstigen Netzstrom" : "Home using low-cost grid power";
					break;
				case "Pausiert (Max. SOC)": return c ? "Ladegrenze erreicht" : "Charge limit reached";
				case "Ladung vom Speicher nicht bestätigt":
				case "Steuerbefehl vom Speicher nicht bestätigt": return c ? "Auftrag noch unbestätigt" : "Command not yet confirmed";
				case "Lade aus Netz":
					if (n === 0) return c ? "Netzladung angefordert" : "Grid charge requested";
					break;
				case "Warten auf Preisabfall":
					if (b === "absolute") return c ? "Wartet auf günstigeren Strom" : "Waiting for a lower price";
					break;
				case "PV-Prognose deckt Bedarf": return c ? "Solarstrom reicht wohl aus" : "Solar will likely be enough";
				default: if (!N) return ne;
			}
		} else if (x?.state === "on") {
			if (x.attributes.configuration_error === "bridge_pv_start_required" || C?.reason === "pv_start_missing") return c ? "Start offen · Solarprognose fehlt" : "Start unknown · Solar data missing";
			if (!S || S.state === "waiting_for_data" || S.state === "off" || C?.enabled === !1 || S.state === "planned" && !E) return ne;
			if (n === 0 && !C?.completed_at && (S.state === "charging" || S.state === "planned" && E && w <= r && r < T)) return c ? "Netzladung jetzt geplant" : "Grid charge planned now";
			if (S.state === "not_needed") {
				let e = Vc(C?.pv_start), t = Vc(o("discharge_forecast")?.state);
				if (e && t && t < e - 6e4) return ne;
				if (e && i(e).day === d.day + 864e5 && i(e).seconds < 43200) return c ? "Reicht wohl bis morgen früh" : "Likely to last until morning";
			}
		} else if (x?.state === "off") {
			let e = Q(a("number", "timed_charge_min_soc")?.state);
			if (l !== null && e !== null && l > 0 && l >= e) return c ? "Ladestand reicht noch aus" : "Charge level still sufficient";
		} else return ne;
		let h = o("grid_serving_forecast");
		return n >= 0 && l !== null && l < 100 && h?.attributes.source_entity_id && (Q(h.state) ?? 0) > 0 ? c ? "Solarladen heute möglich" : "Solar charge possible today" : re;
	}
	return {
		...u,
		outlook: ae()
	};
}
//#endregion
//#region src/batteryStyle.ts
var pg = [
	"ring",
	"glass",
	"segments"
];
function mg(e) {
	let t = X(() => "sax_power.battery_style." + (e() ?? "preview")), n = /* @__PURE__ */ I("ring"), r = /* @__PURE__ */ I(!1);
	z(t, (e) => {
		r.value = !1;
		try {
			let t = window.localStorage.getItem(e);
			n.value = pg.find((e) => e === t) ?? "ring";
		} catch {
			n.value = "ring";
		}
	}, { immediate: !0 });
	function i() {
		n.value = pg[(pg.indexOf(n.value) + 1) % pg.length];
		try {
			window.localStorage.setItem(t.value, n.value), r.value = !1;
		} catch {
			r.value = !0;
		}
	}
	return {
		variant: n,
		cycle: i,
		temporary: r
	};
}
//#endregion
//#region src/components/EnergySymbols.vue
var hg = {};
function gg(e, t) {
	return U(), W("defs", null, [...t[0] ||= [
		K("linearGradient", {
			id: "sp-ice",
			x1: ".2",
			y1: ".1",
			x2: ".8",
			y2: "1"
		}, [
			K("stop", { "stop-color": "#f8ffff" }),
			K("stop", {
				offset: ".52",
				"stop-color": "#d0e7f2"
			}),
			K("stop", {
				offset: "1",
				"stop-color": "#8cb1c6"
			})
		], -1),
		K("linearGradient", {
			id: "sp-shell",
			x1: ".13",
			y1: "0",
			x2: ".7",
			y2: "1"
		}, [
			K("stop", { "stop-color": "#fcffff" }),
			K("stop", {
				offset: ".4",
				"stop-color": "#effaff"
			}),
			K("stop", {
				offset: "1",
				"stop-color": "#c5e0e9"
			})
		], -1),
		K("linearGradient", {
			id: "sp-wall",
			x1: "0",
			y1: ".43",
			x2: "1",
			y2: ".6"
		}, [K("stop", { "stop-color": "#7aabbc" }), K("stop", {
			offset: "1",
			"stop-color": "#d3eef6"
		})], -1),
		K("linearGradient", {
			id: "sp-roof",
			x1: ".34",
			y1: ".11",
			x2: ".55",
			y2: ".94"
		}, [
			K("stop", { "stop-color": "#55778f" }),
			K("stop", {
				offset: ".46",
				"stop-color": "#34576e"
			}),
			K("stop", {
				offset: "1",
				"stop-color": "#19374d"
			})
		], -1),
		K("linearGradient", {
			id: "sp-pane",
			x1: "0",
			y1: "0",
			x2: ".4",
			y2: "1"
		}, [
			K("stop", { "stop-color": "#1b4259" }),
			K("stop", {
				offset: ".48",
				"stop-color": "#29647b"
			}),
			K("stop", {
				offset: ".51",
				"stop-color": "#498299"
			}),
			K("stop", {
				offset: "1",
				"stop-color": "#b0e8e8"
			})
		], -1),
		K("linearGradient", {
			id: "sp-tree",
			x1: ".2",
			y1: ".1",
			x2: ".9",
			y2: ".9"
		}, [
			K("stop", { "stop-color": "#8de5b9" }),
			K("stop", {
				offset: ".44",
				"stop-color": "#35b69b"
			}),
			K("stop", {
				offset: "1",
				"stop-color": "#107364"
			})
		], -1),
		K("linearGradient", {
			id: "sp-steel",
			x1: "0",
			x2: "1",
			y1: ".1",
			y2: ".82"
		}, [
			K("stop", { "stop-color": "#5087ae" }),
			K("stop", {
				offset: ".24",
				"stop-color": "#e4faff"
			}),
			K("stop", {
				offset: ".46",
				"stop-color": "#80b3d2"
			}),
			K("stop", {
				offset: ".76",
				"stop-color": "#5883a4"
			}),
			K("stop", {
				offset: "1",
				"stop-color": "#385876"
			})
		], -1),
		K("radialGradient", { id: "sp-shadow" }, [K("stop", {
			"stop-color": "#143c4b",
			"stop-opacity": ".38"
		}), K("stop", {
			offset: "1",
			"stop-color": "#143c4b",
			"stop-opacity": "0"
		})], -1),
		K("radialGradient", {
			id: "sp-solar",
			cx: ".28",
			cy: ".2",
			r: ".83"
		}, [
			K("stop", { "stop-color": "#fffaaf" }),
			K("stop", {
				offset: ".6",
				"stop-color": "#ffd169"
			}),
			K("stop", {
				offset: "1",
				"stop-color": "#ed9318"
			})
		], -1),
		K("g", { id: "sp-shrub" }, [
			K("ellipse", {
				rx: "13",
				ry: "5",
				cy: "0",
				cx: "4",
				fill: "url(#sp-shadow)"
			}),
			K("path", {
				d: "M0 -20V0",
				stroke: "#528482",
				"stroke-width": "2.8",
				"stroke-linecap": "round"
			}),
			K("path", {
				d: "M0 -41C-8 -41 -12 -24 -11 -17Q-10 -7 0 -7Q11 -7 11 -18C11 -26 7 -41 0 -41Z",
				fill: "url(#sp-tree)"
			}),
			K("path", {
				d: "M-1 -36Q-7 -30 -7 -21",
				stroke: "#c6ffdd",
				fill: "none",
				"stroke-width": "2.1",
				opacity: ".53",
				"stroke-linecap": "round"
			})
		], -1),
		K("symbol", {
			id: "sp-home",
			viewBox: "0 0 160 148"
		}, [
			K("ellipse", {
				cx: "80",
				cy: "119",
				rx: "80",
				ry: "24",
				fill: "url(#sp-shadow)"
			}),
			K("path", {
				d: "M9 112L76 93 151 107V114Q151 117 147 118L86 139Q81 141 75 139L12 122Q9 121 9 118Z",
				fill: "url(#sp-wall)",
				stroke: "#82aebb",
				"stroke-width": ".8"
			}),
			K("path", {
				d: "M12 112L69 94Q74 92 80 93L147 105Q156 108 146 112L86 134Q81 136 74 134L13 118Q4 115 12 112Z",
				fill: "url(#sp-shell)",
				stroke: "#fff",
				"stroke-width": "1.5"
			}),
			K("path", {
				d: "M25 108L88 91 142 105 85 130Z",
				fill: "#779fa9",
				opacity: ".45"
			}),
			K("use", {
				href: "#sp-shrub",
				transform: "translate(22 106) scale(.93 1.14)"
			}),
			K("path", {
				d: "M32 62L59 24 88 68V125L32 110Z",
				fill: "url(#sp-shell)",
				stroke: "#84aecc",
				"stroke-width": "1.1"
			}),
			K("path", {
				d: "M88 68L136 52V107L88 125Z",
				fill: "url(#sp-wall)",
				stroke: "#7199aa",
				"stroke-width": "1.1"
			}),
			K("path", {
				d: "M88 68L136 51V64L88 82Z",
				fill: "#23495c",
				opacity: ".24"
			}),
			K("path", {
				d: "M30 69L59 31 88 81L90 66 59 23 30 55Z",
				fill: "#48657c",
				opacity: ".22"
			}),
			K("path", {
				d: "M23 60L59 15 112 4 80 43Z",
				fill: "url(#sp-ice)"
			}),
			K("path", {
				d: "M59 15L112 4 145 54 94 72Z",
				fill: "url(#sp-roof)",
				stroke: "#668ca3",
				"stroke-width": "1.2",
				"stroke-linejoin": "round"
			}),
			K("path", {
				d: "M70 13L104 69M80 11L114 65M91 9L125 61M102 7L135 57",
				fill: "none",
				stroke: "#bce6f6",
				"stroke-width": "1.2",
				opacity: ".36"
			}),
			K("path", {
				d: "M94 72L145 54V60L94 78Z",
				fill: "#18374e"
			}),
			K("path", {
				d: "M22 60L59 14 95 71V78L90 77 59 28 26 67 22 66Z",
				fill: "url(#sp-ice)",
				stroke: "#416077",
				"stroke-linejoin": "round",
				"stroke-width": "1.2"
			}),
			K("path", {
				d: "M23 60L59 15 94 71 145 54M59 15L112 4",
				fill: "none",
				stroke: "#f1ffff",
				"stroke-width": "2.3",
				"stroke-linejoin": "round"
			}),
			K("g", { transform: "matrix(1 .26 0 1 32 59)" }, [
				K("rect", {
					x: "17",
					y: "-13",
					width: "18",
					height: "17",
					rx: "1.3",
					fill: "url(#sp-pane)",
					stroke: "#d4edf0",
					"stroke-width": "2"
				}),
				K("path", {
					d: "M26 -12V4M17 -5H35",
					stroke: "#caeef2",
					"stroke-width": "1.5"
				}),
				K("path", {
					d: "M0 13H56V17H0Z",
					fill: "#90b5c5"
				}),
				K("path", {
					d: "M-2 12H56V15H-2Z",
					fill: "#fff"
				}),
				K("rect", {
					x: "7",
					y: "21",
					width: "16",
					height: "23",
					rx: ".8",
					fill: "url(#sp-pane)",
					stroke: "#e9f8fe",
					"stroke-width": "1"
				}),
				K("path", {
					d: "M15 22V44",
					stroke: "#dbf2ff",
					"stroke-width": "1.6"
				}),
				K("rect", {
					x: "31",
					y: "20",
					width: "16",
					height: "31.5",
					rx: ".7",
					fill: "#214358"
				}),
				K("rect", {
					x: "34",
					y: "22",
					width: "10",
					height: "18",
					rx: ".7",
					fill: "#ffe5a0"
				}),
				K("path", {
					d: "M46 40V44",
					stroke: "#effeff",
					"stroke-width": "1.6",
					"stroke-linecap": "round"
				}),
				K("path", {
					d: "M27 51H49L45 54H23Z",
					fill: "#99baca"
				})
			]),
			K("g", { transform: "matrix(1 -.36 0 1 88 74)" }, [
				K("rect", {
					x: "5",
					y: "18",
					width: "38",
					height: "29",
					fill: "url(#sp-pane)",
					stroke: "#486c7d",
					"stroke-width": "1"
				}),
				K("path", {
					d: "M5 29L15 18H26L5 39ZM25 47L43 29V36L32 47Z",
					fill: "#fff",
					opacity: ".22"
				}),
				K("path", {
					d: "M17 18V47M30 18V47",
					stroke: "#d6edf0",
					"stroke-width": "2.3"
				}),
				K("path", {
					d: "M0 13H49V16H0Z",
					fill: "#bcdce7"
				})
			]),
			K("use", {
				href: "#sp-shrub",
				transform: "translate(139 111) scale(.95 1.21)"
			}),
			K("use", {
				href: "#sp-shrub",
				transform: "translate(126 118) scale(.7 .57)"
			}),
			K("use", {
				href: "#sp-shrub",
				transform: "translate(29 115) scale(.7 .64)"
			})
		], -1),
		K("g", {
			id: "sp-isolator",
			"stroke-linecap": "round",
			"stroke-linejoin": "round"
		}, [
			K("path", {
				d: "M0 0V14",
				stroke: "#153c54",
				"stroke-width": "2.5"
			}),
			K("path", {
				d: "M-2 3H2M-2 7H2M-2 11H2",
				stroke: "#2688b6",
				"stroke-width": "3.1"
			}),
			K("path", {
				d: "M-2 2H1M-2 6H1M-2 10H1",
				stroke: "#baeaff",
				"stroke-width": "1.2"
			})
		], -1),
		K("g", {
			id: "sp-truss",
			fill: "none",
			"stroke-linejoin": "round",
			"stroke-linecap": "round"
		}, [
			K("path", {
				d: "M-31 0L-13 -6H13L31 0M-19 0L-9 -5M19 0L9 -5",
				stroke: "#496884",
				"stroke-width": "2.7"
			}),
			K("path", {
				d: "M-32 0H32",
				stroke: "#335673",
				"stroke-width": "5"
			}),
			K("path", {
				d: "M-32 -1H32",
				stroke: "url(#sp-steel)",
				"stroke-width": "2.8"
			}),
			K("use", {
				href: "#sp-isolator",
				x: "-29",
				y: "2"
			}),
			K("use", {
				href: "#sp-isolator",
				x: "29",
				y: "2"
			})
		], -1),
		K("symbol", {
			id: "sp-grid",
			viewBox: "0 0 160 148"
		}, [
			K("ellipse", {
				cx: "80",
				cy: "126",
				rx: "68",
				ry: "20",
				fill: "url(#sp-shadow)"
			}),
			K("path", {
				d: "M27 120L74 109Q79 108 84 109L133 119V126Q133 128 129 129L86 141Q81 143 75 141L31 130Q27 129 27 126Z",
				fill: "url(#sp-wall)",
				stroke: "#87acc1",
				"stroke-width": "1"
			}),
			K("path", {
				d: "M30 118L74 108Q79 107 84 108L130 117Q137 120 130 122L85 136Q80 138 75 136L30 124Q24 121 30 118Z",
				fill: "url(#sp-shell)",
				stroke: "#fff",
				"stroke-width": "1.6"
			}),
			K("path", {
				d: "M51 125L76 114 110 120 91 131Z",
				fill: "#83b9cc",
				opacity: ".6"
			}),
			K("g", {
				stroke: "#537a96",
				"stroke-width": "1.65",
				fill: "none",
				"stroke-linecap": "round"
			}, [K("path", { d: "M5 33Q26 54 49 47M111 47Q134 48 155 32M5 67Q20 82 40 77M120 77Q139 80 155 66M5 54Q26 69 44 66M116 66Q133 68 155 51" })]),
			K("g", {
				fill: "none",
				"stroke-linejoin": "round",
				"stroke-linecap": "round"
			}, [
				K("path", {
					d: "M65 118L84 10 110 120M70 89L109 119M74 63L104 89M72 91L98 64M64 118L102 92",
					stroke: "#7296ac",
					"stroke-width": "3"
				}),
				K("path", {
					d: "M56 126L83 116 102 129M56 126L67 87 75 31 80 8 86 31 93 87 102 129M69 77H91M65 97H95",
					stroke: "#33516b",
					"stroke-width": "5.25"
				}),
				K("path", {
					d: "M56 126L67 87 75 31 80 8 86 31 93 87 102 129M69 77H91M65 97H95",
					stroke: "url(#sp-steel)",
					"stroke-width": "3.4"
				}),
				K("path", {
					d: "M57 124L95 97 69 76 89 53 75 32M101 127L65 97 91 76 72 53 85 32",
					stroke: "#345470",
					"stroke-width": "3.8"
				}),
				K("path", {
					d: "M57 123L95 96 69 75 89 52 75 31M101 126L65 96 91 75 72 52 85 31",
					stroke: "#95c7e0",
					"stroke-width": "1.5"
				}),
				K("path", {
					d: "M51 125L60 128M96 128L106 130M106 119L113 120",
					stroke: "#3b637e",
					"stroke-width": "5.5"
				}),
				K("path", {
					d: "M51 123L60 126M96 126L106 128M106 117L113 118",
					stroke: "#91b9d1",
					"stroke-width": "2"
				})
			]),
			K("use", {
				href: "#sp-truss",
				transform: "translate(80 31) scale(1.05 1)"
			}),
			K("use", {
				href: "#sp-truss",
				transform: "translate(80 59) scale(1.38 1.1)"
			}),
			K("path", {
				d: "M80 9V4",
				stroke: "#374e6d",
				"stroke-width": "3",
				"stroke-linecap": "round"
			}),
			K("circle", {
				cx: "80",
				cy: "4",
				r: "2.8",
				fill: "#f0995b"
			})
		], -1),
		K("symbol", {
			id: "sp-sun",
			viewBox: "-25 -25 50 50"
		}, [K("g", {
			fill: "none",
			stroke: "#efa62e",
			"stroke-width": "3.5",
			"stroke-linecap": "round"
		}, [K("path", { d: "M0 -18V-22M0 18V22M18 0H22M-18 0H-22M12.7 12.7L15.6 15.6M-12.7 -12.7L-15.6 -15.6M-12.7 12.7L-15.6 15.6M12.7 -12.7L15.6 -15.6" })]), K("circle", {
			r: "13",
			fill: "url(#sp-solar)",
			stroke: "#f5b445"
		})], -1),
		K("linearGradient", {
			id: "sp-cells",
			x1: "0",
			x2: ".95",
			y1: "0",
			y2: ".86"
		}, [
			K("stop", { "stop-color": "#557cbb" }),
			K("stop", {
				offset: ".36",
				"stop-color": "#245998"
			}),
			K("stop", {
				offset: ".6",
				"stop-color": "#134273"
			}),
			K("stop", {
				offset: "1",
				"stop-color": "#142d52"
			})
		], -1),
		K("linearGradient", {
			id: "sp-plug",
			x1: ".2",
			x2: ".83",
			y1: "0",
			y2: "1"
		}, [
			K("stop", { "stop-color": "#536f89" }),
			K("stop", {
				offset: ".42",
				"stop-color": "#172e4b"
			}),
			K("stop", {
				offset: "1",
				"stop-color": "#0d1434"
			})
		], -1),
		K("linearGradient", {
			id: "sp-radiance",
			x1: "0",
			x2: ".64",
			y1: "0",
			y2: "1"
		}, [
			K("stop", {
				"stop-color": "#edffff",
				"stop-opacity": ".85"
			}),
			K("stop", {
				offset: ".35",
				"stop-color": "#c1e8ff",
				"stop-opacity": ".27"
			}),
			K("stop", {
				offset: "1",
				"stop-color": "#94d5ff",
				"stop-opacity": ".01"
			})
		], -1),
		K("g", { id: "sp-tile" }, [
			K("ellipse", {
				cx: "80",
				cy: "126",
				rx: "72",
				ry: "17",
				fill: "url(#sp-shadow)"
			}),
			K("path", {
				d: "M20 115L77 102 140 114V123Q140 126 136 127L87 142Q82 144 77 142L24 128Q20 127 20 124Z",
				fill: "url(#sp-wall)",
				stroke: "#82aabd"
			}),
			K("path", {
				d: "M24 113L74 100Q79 99 84 100L136 111Q144 114 136 118L86 134Q82 136 76 134L24 120Q16 117 24 113Z",
				fill: "url(#sp-shell)",
				stroke: "#f4ffff",
				"stroke-width": "2"
			})
		], -1),
		K("symbol", {
			id: "sp-pv",
			viewBox: "0 0 160 148"
		}, [
			K("use", { href: "#sp-tile" }),
			K("use", {
				href: "#sp-sun",
				x: "85",
				y: "0",
				width: "69",
				height: "69"
			}),
			K("path", {
				d: "M40 118L98 105 122 114 73 129Z",
				fill: "#739eaf",
				opacity: ".47"
			}),
			K("path", {
				d: "M51 78V113L45 117 59 120 66 116V78M96 90V122L104 124 112 121V84",
				fill: "url(#sp-steel)",
				stroke: "#3b637a",
				"stroke-width": "1.5"
			}),
			K("path", {
				d: "M11 92L41 28 150 51 149 57 118 121 11 99Z",
				fill: "url(#sp-steel)",
				stroke: "#385770",
				"stroke-width": "1.5",
				"stroke-linejoin": "round"
			}),
			K("g", { transform: "matrix(1 .204 -.51 1 43 27)" }, [
				K("rect", {
					x: "-2",
					y: "-2",
					width: "110",
					height: "69",
					rx: "3",
					fill: "url(#sp-ice)",
					stroke: "#f7ffff",
					"stroke-width": "2"
				}),
				K("rect", {
					x: "1",
					y: "1",
					width: "104",
					height: "63",
					rx: "1.5",
					fill: "url(#sp-cells)",
					stroke: "#183452",
					"stroke-width": "1.6"
				}),
				K("path", {
					d: "M14 1V64M40 1V64M66 1V64M92 1V64M1 11.5H105M1 32.5H105M1 53.5H105",
					fill: "none",
					stroke: "#90c2e9",
					"stroke-width": ".92"
				}),
				K("path", {
					d: "M27 1V64M53 1V64M79 1V64M1 22H105M1 43H105",
					fill: "none",
					stroke: "#c7e5ff",
					"stroke-width": "1.7"
				}),
				K("path", {
					d: "M1 1H70L35 64H1ZM78 1H89L55 64H44Z",
					fill: "url(#sp-radiance)",
					opacity: ".67"
				}),
				K("path", {
					d: "M0 65H105",
					stroke: "#fff",
					"stroke-width": "1.8"
				})
			])
		], -1),
		K("symbol", {
			id: "sp-ev",
			viewBox: "0 0 160 148"
		}, [
			K("use", { href: "#sp-tile" }),
			K("ellipse", {
				cx: "78",
				cy: "117",
				rx: "42",
				ry: "8",
				fill: "url(#sp-shadow)"
			}),
			K("path", {
				d: "M53 87L84 91 93 86V114L82 121 53 116Z",
				fill: "url(#sp-steel)",
				stroke: "#517b94",
				"stroke-width": "1.6"
			}),
			K("path", {
				d: "M84 91V120L93 114V86Z",
				fill: "#47647e"
			}),
			K("path", {
				d: "M38 18L60 8Q65 6 70 7L111 13Q121 15 121 26V79Q121 86 115 90L97 100Z",
				fill: "url(#sp-wall)",
				stroke: "#7193ac",
				"stroke-width": "1.8"
			}),
			K("path", {
				d: "M41 18L62 8Q65 7 70 8L110 14Q115 14 118 18L96 30Z",
				fill: "url(#sp-shell)",
				stroke: "#f0fcff",
				"stroke-width": "1.8"
			}),
			K("g", { transform: "matrix(1 .14 0 1 32 15)" }, [
				K("rect", {
					x: "0",
					y: "0",
					width: "72",
					height: "77",
					rx: "13",
					fill: "url(#sp-ice)",
					stroke: "#577e9c",
					"stroke-width": "1.6"
				}),
				K("rect", {
					x: "2",
					y: "1",
					width: "68",
					height: "73",
					rx: "12",
					fill: "url(#sp-shell)",
					stroke: "#fff",
					"stroke-width": "2"
				}),
				K("rect", {
					x: "10",
					y: "8",
					width: "52",
					height: "53",
					rx: "10",
					fill: "url(#sp-plug)",
					stroke: "#5d849d",
					"stroke-width": "1.5"
				}),
				K("path", {
					d: "M12 32V18Q12 10 20 10H54L39 26Z",
					fill: "url(#sp-radiance)",
					opacity: ".54"
				}),
				K("path", {
					d: "M38 15L23 36H34L31 52 49 29H38Z",
					fill: "#88f8df",
					stroke: "#d7fff8",
					"stroke-linejoin": "round",
					"stroke-width": "1.6"
				}),
				K("rect", {
					x: "24",
					y: "65",
					width: "24",
					height: "3",
					rx: "1.5",
					fill: "#199a9d"
				})
			]),
			K("path", {
				d: "M104 71C129 77 105 119 130 116C154 114 139 66 137 57",
				fill: "none",
				stroke: "#152c44",
				"stroke-width": "7.5",
				"stroke-linecap": "round"
			}),
			K("path", {
				d: "M104 69C129 75 105 117 130 114C154 112 139 64 137 55",
				fill: "none",
				stroke: "#56809f",
				"stroke-width": "2.1",
				"stroke-linecap": "round"
			}),
			K("path", {
				d: "M121 39L134 41Q140 42 141 49L143 62 133 65 127 54 121 55Z",
				fill: "url(#sp-plug)",
				stroke: "#0f243d",
				"stroke-width": "1"
			}),
			K("path", {
				d: "M122 39L134 41Q140 42 140 47L140 52 132 53 129 47 122 47Z",
				fill: "url(#sp-ice)",
				stroke: "#fff",
				"stroke-width": "1.3"
			})
		], -1)
	]]);
}
var _g = /*#__PURE__*/ Eo(hg, [["render", gg]]), vg = { class: "energy-stage" }, yg = ["viewBox"], bg = ["id"], xg = ["d"], Sg = ["data-flow"], Cg = ["d"], wg = ["d"], Tg = ["d"], Eg = ["d"], Dg = ["d", "marker-mid"], Og = [
	"href",
	"x",
	"y",
	"width",
	"height"
], kg = ["transform"], Ag = { class: "energy-reading energy-battery" }, jg = ["title"], Mg = { class: "energy-description" }, Ng = { key: 0 }, Pg = { class: "energy-note" }, Fg = /*#__PURE__*/ Eo(/* @__PURE__ */ B({
	__name: "EnergyFlow",
	props: {
		hass: { type: Object },
		balance: { type: null },
		power: { type: [Number, null] },
		readings: { type: Array },
		gridLabel: { type: String },
		gridReading: { type: String }
	},
	setup(e) {
		let t = e, n = In(Ss), r = X(() => n.language.value === "de"), i = X(() => n.energy.value?.sources), a = X(() => t.balance), o = X(() => t.readings.length === 2 && t.readings.every((e) => (e.watts ?? 0) > 0)), s = X(() => t.power === null ? r.value ? "Speicher" : "Battery" : t.power < 0 ? r.value ? "Lädt mit" : "Charging at" : t.power > 0 ? r.value ? "Entlädt mit" : "Discharging at" : r.value ? "Ruhezustand" : "Idle"), c = X(() => !!i.value?.pv.length), l = X(() => !!i.value?.wallboxes.length), u = X(() => c.value || l.value), d = X(() => {
			let e = (a.value.ev ?? 0) < 0, n = (i.value?.wallboxes.length ?? 0) > 1;
			return {
				pv: r.value ? "PV-Produktion" : "Solar production",
				ev: r.value ? (n ? "Wallboxen" : "Wallbox") + (e ? " · Abgabe" : "") : (n ? "Chargers" : "Charger") + (e ? " · Supply" : ""),
				battery: r.value ? "Speicher" : "Battery",
				grid: t.gridLabel,
				home: r.value ? "Hausverbrauch" : "Home use"
			};
		}), f = X(() => {
			let e = ["grid", "home"];
			return c.value && e.push("pv"), l.value && e.push("ev"), e.map((e) => {
				let n = e === "pv" || e === "ev", r = e === "pv" || e === "grid", i = a.value[e];
				return {
					key: e,
					top: n,
					left: r,
					x: r ? 78 : 402,
					y: n ? 122 : u.value ? 330 : 214,
					size: u.value ? 112 : 132,
					reading: e === "grid" ? t.gridReading : i === null ? "–" : As(i, t.hass)
				};
			});
		}), p = {
			"pv-grid": "M78 164V220V279",
			"pv-ev": "M115 106H240H366",
			"pv-battery": "M104 153Q133 155 150 161T216 184",
			"battery-ev": "M264 184Q292 171 329 162T375 153",
			"grid-battery": "M97 356Q164 356 197 324T226 272",
			"battery-home": "M254 272Q259 305 287 329T372 351",
			"grid-home": "M109 366H240H369",
			"pv-home": "M102 134C231 134 342 113 342 203S335 318 375 330",
			"grid-ev": "M98 331C152 305 347 364 347 278S342 177 382 158",
			"ev-home": "M402 164V220V284"
		}, m = {
			"grid-battery": "M100 245Q172 244 197 216T221 164",
			"battery-home": "M259 164Q263 197 289 219T368 241",
			"grid-home": "M108 255H240H366"
		};
		function h(e) {
			let t = u.value ? p : m, n = t[e.from + "-" + e.to];
			return {
				d: n || t[e.to + "-" + e.from],
				reverse: !n
			};
		}
		let g = X(() => a.value.routes.map((e) => ({
			...e,
			...h(e)
		}))), _ = X(() => a.value.estimated && !a.value.pv ? r.value ? "Rechnerische Verteilung auf die Verbraucher" : "Estimated distribution among loads" : a.value.estimated ? r.value ? "Rechnerische Verteilung · PV zuerst für das Haus" : "Estimated distribution · Solar supplies the home first" : a.value.home === null ? !c.value && i.value && i.value.pv_mode === "unmetered" ? r.value ? "Für den Hausverbrauch fehlt die PV-Messung." : "A solar reading is needed for home use." : r.value ? "Leistungsbilanz unvollständig" : "Incomplete power readings" : "");
		return (t, n) => (U(), W("div", { class: de(["energy-flow", { "energy-flow--expanded": u.value }]) }, [
			K("div", vg, [
				(U(), W("svg", {
					class: "energy-diagram",
					viewBox: u.value ? "0 0 480 452" : "0 0 480 348",
					"aria-hidden": "true"
				}, [
					q(_g),
					K("defs", null, [(U(), W(H, null, V(["forward", "reverse"], (e) => K("marker", {
						key: e,
						id: "flow-" + e,
						markerUnits: "userSpaceOnUse",
						markerWidth: "20",
						markerHeight: "20",
						refX: "10",
						refY: "10",
						orient: "auto"
					}, [K("path", {
						d: e === "forward" ? "M6 3L14 10L6 17" : "M14 3L6 10L14 17",
						stroke: "currentColor",
						fill: "none",
						"stroke-width": "3.5",
						"stroke-linecap": "round",
						"stroke-linejoin": "round"
					}, null, 8, xg)], 8, bg)), 64))]),
					(U(!0), W(H, null, V(g.value, (e) => (U(), W("g", {
						key: e.from + e.to,
						class: de(["energy-route", "energy-route--" + e.from]),
						"data-flow": e.from + "-" + e.to,
						style: oe({ "--speed": Math.max(.68, 1.66 - Math.sqrt(e.watts) * .014) + "s" })
					}, [
						K("path", {
							d: e.d,
							"stroke-width": "14",
							opacity: ".1"
						}, null, 8, Cg),
						K("path", {
							d: e.d,
							"stroke-width": "5",
							opacity: ".68"
						}, null, 8, wg),
						K("path", {
							d: e.d,
							"stroke-width": "1.5",
							stroke: "white",
							opacity: ".55"
						}, null, 8, Tg),
						K("path", {
							d: e.d,
							class: de(["energy-pulses", { "energy-pulses--reverse": e.reverse }])
						}, null, 10, Eg),
						K("path", {
							d: e.d,
							stroke: "none",
							"marker-mid": e.reverse ? "url(#flow-reverse)" : "url(#flow-forward)"
						}, null, 8, Dg)
					], 14, Sg))), 128)),
					(U(!0), W(H, null, V(f.value, (e) => (U(), W("use", {
						key: e.key,
						href: "#sp-" + e.key,
						x: e.x - e.size / 2,
						y: e.y - e.size * .4625,
						width: e.size,
						height: e.size * .925
					}, null, 8, Og))), 128)),
					K("g", { transform: u.value ? "translate(154 147) scale(.531)" : "translate(131 13) scale(.673)" }, [mr(t.$slots, "default")], 8, kg)
				], 8, yg)),
				K("div", Ag, [o.value ? (U(!0), W(H, { key: 0 }, V(e.readings, (t, n) => (U(), W("span", {
					key: n,
					title: t.description,
					"aria-hidden": "true"
				}, F(n === 0 ? "↓" : "↑") + " " + F(L(As)(t.watts, e.hass)), 9, jg))), 128)) : (U(), W(H, { key: 1 }, [K("span", null, F(s.value), 1), q(vl, { value: e.power === null ? "–" : L(As)(e.power, e.hass) }, null, 8, ["value"])], 64))]),
				(U(!0), W(H, null, V(f.value, (e) => (U(), W("div", {
					key: e.key,
					class: de(["energy-reading", ["energy-" + e.key, {
						"energy-reading--top": e.top,
						"energy-reading--left": e.left
					}]])
				}, [K("span", null, F(d.value[e.key]), 1), q(vl, { value: e.reading }, null, 8, ["value"])], 2))), 128))
			]),
			K("div", Mg, [e.power === null ? (U(), W("span", Ng, F(e.readings.map((e) => e.description).join(" · ")), 1)) : Y("", !0), (U(!0), W(H, null, V(g.value, (t) => (U(), W("span", { key: t.from + t.to }, F(d.value[t.from]) + " → " + F(d.value[t.to]) + " " + F(L(As)(t.watts, e.hass)) + ". ", 1))), 128))]),
			K("small", Pg, F(_.value), 1)
		], 2));
	}
}), [["styles", [".energy-flow{flex:1;min-width:0;max-width:540px;position:relative;container-type:inline-size}.energy-stage{position:relative}.energy-diagram{width:100%;display:block;overflow:visible}.energy-reading{text-align:center;letter-spacing:-.015em;overflow-wrap:anywhere;width:33%;font-size:clamp(12px,3.3cqi,16px);line-height:1.22;display:grid;position:absolute;bottom:1.5%;right:0}.energy-reading--top{top:2%;bottom:auto}.energy-reading--left{left:0;right:auto}.energy-battery{left:33.333%}.energy-reading span{color:var(--primary-text-color,#29474d)}.energy-reading strong{letter-spacing:-.04em;font-size:clamp(17px,5.1cqi,25px);font-weight:550}.energy-reading strong:not(:has(small)){font-size:clamp(13px,3.7cqi,18px)}.energy-reading .metric-reading small{font-size:.72em}.energy-note{text-align:center;min-block-size:1lh;color:var(--sax-muted);text-wrap:balance;margin-top:4px;font-size:13px;display:block}.energy-note:empty{visibility:hidden}.energy-description{clip-path:inset(50%);width:1px;height:1px;position:absolute;overflow:hidden}.energy-route{fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round}.energy-route--grid{color:#217dd5}.energy-route--battery{color:#00ab79}.energy-route--pv{color:#f2a014}.energy-route--ev{color:#9563ea}.energy-pulses{stroke-width:9px;stroke-dasharray:.1 62;animation:sax-flow var(--speed) linear infinite}.energy-pulses--reverse{animation-direction:reverse}@keyframes sax-flow{to{stroke-dashoffset:-62.1px}}@media (prefers-reduced-motion:reduce){.energy-pulses{display:none}}@container (width<=380px){.energy-flow--expanded .energy-note{min-block-size:2lh}.energy-reading{width:39%;right:-2%}.energy-reading--left{left:-2%;right:auto}.energy-reading--top{top:auto;bottom:84%}.energy-reading:not(.energy-reading--top){width:33.333%;font-size:clamp(11px,3.8cqi,12px);bottom:-3%}.energy-stage{margin-block:14px}}@container (width<=280px){.energy-flow--expanded .energy-stage{margin-top:24px}.energy-reading:not(.energy-reading--top){bottom:-5%}.energy-reading strong{font-size:16px}}"]]]), Ig = ["data-variant"], Lg = ["id"], Rg = ["id"], zg = ["id"], Bg = ["id"], Vg = ["id"], Hg = ["id"], Ug = ["id"], Wg = ["id"], Gg = ["id"], Kg = ["id"], qg = ["id"], Jg = ["id"], Yg = ["id"], Xg = ["id"], Zg = ["y"], Qg = ["id"], $g = ["fill"], e_ = ["transform"], t_ = ["transform"], n_ = ["fill"], r_ = { key: 0 }, i_ = ["fill"], a_ = ["transform"], o_ = ["fill"], s_ = ["fill", "fill-opacity"], c_ = ["fill"], l_ = {
	key: 0,
	d: "M-19 27 V172",
	fill: "none",
	stroke: "var(--sax-charge)",
	"stroke-width": "3",
	"stroke-linecap": "round"
}, u_ = {
	key: 1,
	transform: "matrix(1 .4915 0 1 -59 -7)"
}, d_ = [
	"height",
	"y",
	"fill"
], f_ = ["d"], p_ = ["transform"], m_ = ["d"], h_ = ["fill"], g_ = ["clip-path"], __ = ["fill"], v_ = { key: 0 }, y_ = [
	"d",
	"transform",
	"opacity",
	"stroke-width"
], b_ = ["stroke-dasharray"], x_ = ["filter"], S_ = ["transform"], C_ = { key: 1 }, w_ = ["y"], T_ = [
	"y",
	"fill",
	"clip-path"
], E_ = ["d"], D_ = ["fill"], O_ = { key: 2 }, k_ = ["transform"], A_ = ["fill"], j_ = ["fill", "opacity"], M_ = ["d"], N_ = ["fill"], P_ = ["stroke"], F_ = ["color", "transform"], I_ = ["href"], L_ = ["transform"], R_ = ["fill", "stroke"], z_ = {
	class: "battery-display",
	x: "0",
	y: "6",
	"text-anchor": "middle",
	fill: "#f3ffff"
}, B_ = ["width"], V_ = /*#__PURE__*/ Eo(/* @__PURE__ */ B({
	__name: "BatteryLevel",
	props: {
		value: { type: Number },
		variant: { type: null },
		display: { type: String }
	},
	setup(e) {
		let t = e, n = "battery-" + qn(), r = (e) => "url(#" + n + "-" + e + ")", i = X(() => Math.max(0, Math.min(100, t.value))), a = X(() => t.variant === "ring"), o = X(() => t.variant === "segments"), s = {
			glass: "matrix(.96 -.12 0 .99 87 54)",
			segments: "matrix(1.055 0 0 1.055 56.5 34)",
			ring: "matrix(.96 .12 0 .99 45 30)"
		}, c = X(() => 212 - 2.08 * i.value), l = X(() => Math.min(172, Math.max(0, c.value - 22)));
		return (t, u) => (U(), W("svg", {
			class: de(["battery-level", {
				"battery-level--low": i.value < 20,
				"battery-level--medium": i.value >= 20 && i.value < 50
			}]),
			"data-variant": e.variant,
			viewBox: "0 0 324 294",
			"aria-hidden": "true"
		}, [
			K("defs", null, [
				K("linearGradient", {
					id: n + "-shell",
					x2: "1",
					y2: ".33"
				}, [...u[0] ||= [Ai("<stop stop-color=\"#f8ffff\" stop-opacity=\".85\"></stop><stop offset=\".04\" stop-color=\"#b9e3ea\" stop-opacity=\".5\"></stop><stop offset=\".26\" stop-color=\"#f6ffff\" stop-opacity=\".75\"></stop><stop offset=\".55\" stop-color=\"#b7e5ed\" stop-opacity=\".5\"></stop><stop offset=\".92\" stop-color=\"#93b9ce\" stop-opacity=\".42\"></stop><stop offset=\"1\" stop-color=\"#daffff\" stop-opacity=\".7\"></stop>", 6)]], 8, Lg),
				K("linearGradient", {
					id: n + "-face",
					x1: "0",
					x2: ".95",
					y1: "0",
					y2: "1"
				}, [...u[1] ||= [Ai("<stop stop-color=\"#f8ffff\" stop-opacity=\".68\"></stop><stop offset=\".24\" stop-color=\"#e6fffe\" stop-opacity=\".33\"></stop><stop offset=\".46\" stop-color=\"#d8f8ff\" stop-opacity=\".07\"></stop><stop offset=\".88\" stop-color=\"#bbdbec\" stop-opacity=\".21\"></stop><stop offset=\"1\" stop-color=\"#d6fafb\" stop-opacity=\".55\"></stop>", 5)]], 8, Rg),
				K("linearGradient", {
					id: n + "-edge",
					x2: "1",
					y2: ".07"
				}, [...u[2] ||= [Ai("<stop stop-color=\"#6792a5\"></stop><stop offset=\".055\" stop-color=\"#f6ffff\"></stop><stop offset=\".16\" stop-color=\"#83a6b0\"></stop><stop offset=\".42\" stop-color=\"#badbe0\"></stop><stop offset=\".83\" stop-color=\"#71969e\"></stop><stop offset=\".96\" stop-color=\"#defdff\"></stop><stop offset=\"1\" stop-color=\"#63818e\"></stop>", 7)]], 8, zg),
				K("linearGradient", {
					id: n + "-top",
					x2: ".4",
					y2: "1"
				}, [...u[3] ||= [
					K("stop", {
						"stop-color": "#e6fbff",
						"stop-opacity": ".72"
					}, null, -1),
					K("stop", {
						offset: ".54",
						"stop-color": "#a8d1dc",
						"stop-opacity": ".79"
					}, null, -1),
					K("stop", {
						offset: "1",
						"stop-color": "#efffff",
						"stop-opacity": ".88"
					}, null, -1)
				]], 8, Bg),
				K("linearGradient", {
					id: n + "-rim",
					x1: ".2",
					y1: ".1",
					x2: ".8",
					y2: "1"
				}, [...u[4] ||= [Ai("<stop stop-color=\"#fff\"></stop><stop offset=\".19\" stop-color=\"#b9dbe5\"></stop><stop offset=\".32\" stop-color=\"#fff\"></stop><stop offset=\".72\" stop-color=\"#78a8af\"></stop><stop offset=\".87\" stop-color=\"#f3ffff\"></stop><stop offset=\"1\" stop-color=\"#a2cacf\"></stop>", 6)]], 8, Vg),
				K("linearGradient", {
					id: n + "-tint",
					x1: ".1",
					y1: "0",
					x2: ".28",
					y2: "1"
				}, [...u[5] ||= [
					K("stop", { style: { "stop-color": "var(--sax-bright)" } }, null, -1),
					K("stop", {
						offset: ".15",
						style: { "stop-color": "var(--sax-charge)" }
					}, null, -1),
					K("stop", {
						offset: ".52",
						style: { "stop-color": "var(--sax-mid)" }
					}, null, -1),
					K("stop", {
						offset: "1",
						style: { "stop-color": "var(--sax-deep)" }
					}, null, -1)
				]], 8, Hg),
				K("linearGradient", { id: n + "-water" }, [...u[6] ||= [
					K("stop", { style: { "stop-color": "var(--sax-charge)" } }, null, -1),
					K("stop", {
						offset: ".52",
						style: { "stop-color": "var(--sax-bright)" }
					}, null, -1),
					K("stop", {
						offset: ".98",
						style: { "stop-color": "var(--sax-charge)" }
					}, null, -1)
				]], 8, Ug),
				K("linearGradient", {
					id: n + "-screen",
					x2: ".5",
					y2: ".88"
				}, [...u[7] ||= [
					K("stop", { "stop-color": "#364a58" }, null, -1),
					K("stop", {
						offset: ".45",
						"stop-color": "#182831"
					}, null, -1),
					K("stop", {
						offset: ".46",
						"stop-color": "#0d1a26"
					}, null, -1),
					K("stop", {
						offset: "1",
						"stop-color": "#061421"
					}, null, -1)
				]], 8, Wg),
				K("linearGradient", {
					id: n + "-flash",
					x1: "0",
					y1: "0",
					x2: "1",
					y2: ".5"
				}, [...u[8] ||= [Ai("<stop stop-color=\"#fff\" stop-opacity=\".35\"></stop><stop offset=\".3\" stop-color=\"#fff\" stop-opacity=\".08\"></stop><stop offset=\".31\" stop-color=\"#fff\" stop-opacity=\"0\"></stop><stop offset=\".61\" stop-color=\"#fff\" stop-opacity=\".05\"></stop><stop offset=\".63\" stop-color=\"#fff\" stop-opacity=\".18\"></stop><stop offset=\".76\" stop-color=\"#fff\" stop-opacity=\".04\"></stop><stop offset=\"1\" stop-color=\"#f1ffff\" stop-opacity=\".34\"></stop>", 7)]], 8, Gg),
				K("radialGradient", { id: n + "-floor" }, [...u[9] ||= [K("stop", {
					style: { "stop-color": "var(--sax-mid)" },
					"stop-opacity": ".43"
				}, null, -1), K("stop", {
					offset: "1",
					style: { "stop-color": "var(--sax-mid)" },
					"stop-opacity": "0"
				}, null, -1)]], 8, Kg),
				K("radialGradient", { id: n + "-smoke" }, [...u[10] ||= [
					K("stop", {
						"stop-color": "#132f3f",
						"stop-opacity": ".91"
					}, null, -1),
					K("stop", {
						offset: ".8",
						"stop-color": "#243d52",
						"stop-opacity": ".86"
					}, null, -1),
					K("stop", {
						offset: "1",
						"stop-color": "#50717e",
						"stop-opacity": ".71"
					}, null, -1)
				]], 8, qg),
				K("filter", {
					id: n + "-glow",
					x: "-.5",
					y: "-.5",
					width: "2",
					height: "2"
				}, [...u[11] ||= [K("feGaussianBlur", { stdDeviation: "4.3" }, null, -1)]], 8, Jg),
				K("clipPath", { id: n + "-window" }, [...u[12] ||= [K("rect", {
					x: "4",
					y: "4",
					width: "192",
					height: "208",
					rx: "18"
				}, null, -1)]], 8, Yg),
				o.value ? (U(), W("clipPath", {
					key: 0,
					id: n + "-lit"
				}, [K("rect", {
					x: "0",
					width: "200",
					y: 204 - 1.92 * i.value,
					height: "204"
				}, null, 8, Zg)], 8, Xg)) : Y("", !0),
				K("g", {
					id: n + "-monogram",
					fill: "none",
					stroke: "currentColor",
					"stroke-width": "4.7"
				}, [...u[13] ||= [K("path", { d: "M-32 -2 A9.1 9.1 0 0 1 -14 -2 M-32 2 A9.1 9.1 0 0 0 -14 2 M-9 -2 A9.1 9.1 0 0 1 9 -2 M-9 1 V11 M9 1 V11 M14 -11 A9 9 0 0 0 32 -11 M14 11 A9 9 0 0 1 32 11" }, null, -1), K("path", {
					d: "M-35 0H35",
					"stroke-width": "2.1"
				}, null, -1)]], 8, Qg)
			]),
			K("ellipse", {
				cx: "162",
				cy: "254",
				rx: "162",
				ry: "38",
				fill: r("floor")
			}, null, 8, $g),
			K("g", { transform: s[e.variant] }, [
				K("g", { transform: o.value ? "translate(0 -18)" : a.value ? "translate(59 -29)" : "translate(-59 -29)" }, [K("rect", {
					width: "200",
					height: "216",
					rx: "22",
					fill: r("shell"),
					stroke: "#d7f0ff",
					"stroke-width": "2.4"
				}, null, 8, n_), u[14] ||= K("rect", {
					x: "8",
					y: "8",
					width: "184",
					height: "200",
					rx: "15",
					stroke: "#719aab",
					"stroke-width": "1.5",
					fill: "#6c92a5",
					"fill-opacity": ".09"
				}, null, -1)], 8, t_),
				o.value ? (U(), W("g", r_, [K("path", {
					d: "M0 22 V4 Q0 -18 22 -18 H178 Q200 -18 200 4 V22Z",
					fill: r("top"),
					stroke: "#eeffff",
					"stroke-width": "1.2"
				}, null, 8, i_), u[15] ||= K("path", {
					d: "M1 13 Q1 -9 22 -9 H178 Q199 -9 199 13",
					stroke: "#204d66",
					opacity: ".5",
					fill: "none"
				}, null, -1)])) : (U(), W("g", {
					key: 1,
					transform: a.value ? "translate(200 0) scale(-1 1)" : void 0
				}, [
					K("path", {
						d: "M-59 -7Q-59 -29 -37 -29 H119 Q130 -29 139 -24 L192 5 L20 21 L-59 30 Z",
						fill: r("top"),
						stroke: "#eeffff",
						"stroke-width": "1.2"
					}, null, 8, o_),
					K("path", {
						d: "M-59 -7Q-59 -19 -53 -23 L7 6 Q0 12 0 25 V195 Q0 208 11 214 L-48 185 Q-59 179 -59 165 Z",
						fill: r("edge"),
						"fill-opacity": a.value ? .96 : .8,
						stroke: "#eeffff",
						"stroke-width": "1.2"
					}, null, 8, s_),
					K("path", {
						d: "M-59 -7Q-59 -29 -37 -29 H119 Q130 -29 139 -24 L192 5 Q188 1 176 1 H22 Q0 1 0 23 Z",
						fill: r("shell"),
						opacity: ".66"
					}, null, 8, c_),
					a.value ? (U(), W("path", l_)) : (U(), W("g", u_, [K("rect", {
						width: "59",
						height: 172 - l.value,
						y: l.value,
						fill: r("tint"),
						opacity: ".84"
					}, null, 8, d_), l.value > 0 && l.value < 172 ? (U(), W("path", {
						key: 0,
						d: `M0 ${l.value} H59`,
						stroke: "var(--sax-bright)",
						"stroke-width": "2"
					}, null, 8, f_)) : Y("", !0)])),
					(U(), W(H, null, V(["-49 -24", "-6 -3"], (e) => K("g", {
						key: e,
						transform: `translate(${e})`,
						fill: "none"
					}, [...u[16] ||= [K("path", {
						d: "M180 0H22q-22 0 -22 22v172q0 11 6 16",
						stroke: "#204d66",
						"stroke-width": "1.3",
						opacity: ".5"
					}, null, -1), K("path", {
						d: "M181 0H23q-22 0 -22 22v172q0 11 6 16",
						stroke: "#e5ffff",
						"stroke-width": "1.4",
						opacity: ".8"
					}, null, -1)]], 8, p_)), 64)),
					(U(), W(H, null, V(8, (e) => K("path", {
						key: e,
						d: `M-42 ${13 + e * 5} l25 12`,
						"stroke-linecap": "round",
						stroke: "#25475d",
						opacity: ".54",
						"stroke-width": "2.1"
					}, null, 8, m_)), 64)),
					u[17] ||= K("path", {
						d: "M-52 -22 L6 6",
						stroke: "#e5ffff",
						"stroke-width": "1.4",
						opacity: ".9"
					}, null, -1)
				], 8, a_)),
				K("rect", {
					x: "-2",
					y: "-2",
					width: "204",
					height: "220",
					rx: "25",
					fill: r("shell"),
					stroke: "#274b5d",
					"stroke-opacity": ".44",
					"stroke-width": "2"
				}, null, 8, h_),
				K("g", { "clip-path": r("window") }, [
					K("rect", {
						width: "200",
						height: "216",
						fill: r(a.value ? "smoke" : "face"),
						opacity: ".62"
					}, null, 8, __),
					a.value ? (U(), W("g", v_, [
						u[20] ||= K("circle", {
							cx: "100",
							cy: "123",
							r: "62",
							fill: "none",
							stroke: "#a8ccd9",
							"stroke-opacity": ".28",
							"stroke-width": "10"
						}, null, -1),
						(U(), W(H, null, V(60, (e) => K("path", {
							key: e,
							d: e % 5 == 0 ? "M100 48 v5" : "M100 50 v3",
							transform: `rotate(${e * 6} 100 123)`,
							stroke: "#e9fcff",
							opacity: e % 5 == 0 ? .75 : .34,
							"stroke-width": e % 5 == 0 ? 1.8 : 1
						}, null, 8, y_)), 64)),
						i.value > 0 ? (U(), W("g", {
							key: 0,
							fill: "none",
							stroke: "var(--sax-charge)",
							transform: "rotate(-90 100 123)",
							"stroke-dasharray": `${i.value} 100`
						}, [
							K("circle", {
								cx: "100",
								cy: "123",
								r: "62",
								pathLength: "100",
								"stroke-width": "15",
								opacity: ".95",
								filter: r("glow")
							}, null, 8, x_),
							u[18] ||= K("circle", {
								cx: "100",
								cy: "123",
								r: "62",
								pathLength: "100",
								"stroke-width": "10"
							}, null, -1),
							u[19] ||= K("circle", {
								cx: "100",
								cy: "123",
								r: "62",
								pathLength: "100",
								"stroke-width": "2",
								stroke: "var(--sax-bright)",
								opacity: ".65"
							}, null, -1)
						], 8, b_)) : Y("", !0),
						i.value > 0 ? (U(), W("circle", {
							key: 1,
							cx: "100",
							cy: "61",
							transform: `rotate(${i.value * 3.6} 100 123)`,
							r: "4.5",
							fill: "#f1ffff"
						}, null, 8, S_)) : Y("", !0)
					])) : o.value ? (U(), W("g", C_, [
						u[21] ||= K("rect", {
							width: "200",
							height: "216",
							fill: "#214759",
							opacity: ".27"
						}, null, -1),
						(U(), W(H, null, V(10, (e) => K("g", { key: e }, [
							K("rect", {
								x: "12",
								y: 12 + (e - 1) * 19.5,
								width: "176",
								height: "16.5",
								rx: "4",
								fill: "#264158",
								opacity: ".42"
							}, null, 8, w_),
							K("rect", {
								x: "12",
								y: 12 + (e - 1) * 19.5,
								width: "176",
								height: "16.5",
								rx: "4",
								fill: r("tint"),
								"clip-path": r("lit")
							}, null, 8, T_),
							K("path", {
								d: `M16 ${13 + (e - 1) * 19.5} h168`,
								stroke: "#daffff",
								"stroke-width": "1",
								opacity: ".6"
							}, null, 8, E_)
						])), 64)),
						K("rect", {
							x: "61",
							y: "16",
							width: "78",
							height: "137",
							rx: "15",
							fill: r("shell"),
							stroke: "#e5ffff",
							"stroke-opacity": ".67"
						}, null, 8, D_)
					])) : (U(), W("g", O_, [i.value > 0 ? (U(), W("g", {
						key: 0,
						transform: `translate(0 ${c.value})`
					}, [
						K("rect", {
							width: "200",
							height: "208",
							fill: r("tint")
						}, null, 8, A_),
						K("path", {
							d: "M0 0L-59 -29 H141 L200 0Z",
							fill: r("water"),
							opacity: Math.min(.84, i.value * .09)
						}, null, 8, j_),
						u[22] ||= K("path", {
							d: "M0 0 H200",
							stroke: "#e3ffff",
							"stroke-width": "2",
							opacity: ".94"
						}, null, -1)
					], 8, k_)) : Y("", !0), (U(), W(H, null, V(9, (e) => K("path", {
						key: e,
						d: `M15 ${212 - 20.8 * e} h${e === 5 ? 17 : 8}`,
						stroke: "#f5ffff",
						"stroke-width": "2",
						opacity: ".85",
						"stroke-linecap": "round"
					}, null, 8, M_)), 64))])),
					K("rect", {
						width: "200",
						height: "216",
						fill: r("flash"),
						opacity: ".74"
					}, null, 8, N_)
				], 8, g_),
				K("rect", {
					x: ".5",
					y: ".5",
					width: "199",
					height: "215",
					rx: "22",
					fill: "none",
					stroke: r("rim"),
					"stroke-width": "4.5"
				}, null, 8, P_),
				u[26] ||= K("rect", {
					x: "4",
					y: "4",
					width: "192",
					height: "208",
					rx: "18",
					stroke: "#f1ffff",
					"stroke-opacity": ".85",
					"stroke-width": "1.4",
					fill: "none"
				}, null, -1),
				u[27] ||= K("path", {
					d: "M2 62 V24 Q2 2 23 2 H134 M138 2 H160",
					fill: "none",
					stroke: "#fff",
					"stroke-width": "2.2",
					"stroke-linecap": "round"
				}, null, -1),
				K("g", {
					color: a.value ? "#e9fcff" : "#143958",
					transform: a.value ? "translate(100 34) scale(.71)" : "translate(100 49) scale(.85)"
				}, [K("use", { href: "#" + n + "-monogram" }, null, 8, I_)], 8, F_),
				K("g", { transform: a.value ? "translate(100 123)" : "translate(100 112)" }, [
					u[23] ||= K("rect", {
						x: "-25",
						y: "-24",
						width: "50",
						height: "50",
						rx: "4",
						fill: "#123545",
						opacity: ".34"
					}, null, -1),
					K("rect", {
						x: "-24.5",
						y: "-24.5",
						width: "49",
						height: "49",
						rx: "4",
						fill: r("screen"),
						stroke: r("rim"),
						"stroke-width": "1.3"
					}, null, 8, R_),
					u[24] ||= Ai("<rect x=\"-20.5\" y=\"-20\" width=\"41\" height=\"40\" rx=\"2\" fill=\"none\" stroke=\"#547b89\" stroke-width=\".6\"></rect><g fill=\"#c6efef\"><circle cx=\"-12\" cy=\"-14\" r=\"1.7\" style=\"fill:var(--sax-charge);\"></circle><rect x=\"-7\" y=\"-15\" width=\"12\" height=\"2\" rx=\"1\"></rect><rect x=\"8\" y=\"-15\" width=\"6\" height=\"2\" rx=\"1\"></rect></g>", 2),
					K("text", z_, F(e.display), 1),
					u[25] ||= K("rect", {
						x: "-13",
						y: "12",
						width: "26",
						height: "2",
						rx: "1",
						fill: "#516879"
					}, null, -1),
					K("rect", {
						x: "-13",
						y: "12",
						width: .26 * i.value,
						height: "2",
						rx: "1",
						style: { fill: "var(--sax-charge)" }
					}, null, 8, B_)
				], 8, L_)
			], 8, e_)
		], 10, Ig));
	}
}), [["styles", [".battery-level{--sax-bright:#bbfff1;--sax-charge:#49f5c2;--sax-mid:#00c599;--sax-deep:#007563}.battery-level--low{--sax-bright:#ffbdc4;--sax-charge:#ff657a;--sax-mid:#e52c51;--sax-deep:#8f0f39}.battery-level--medium{--sax-bright:#fff3b4;--sax-charge:#ffdb53;--sax-mid:#f29d11;--sax-deep:#b56100}.battery-display{letter-spacing:-.7px;font:500 16px/1 -apple-system,BlinkMacSystemFont,Arial,sans-serif}"]]]), H_ = {
	key: 0,
	class: "overview"
}, U_ = {
	key: 0,
	class: "storage-summary sax-card"
}, W_ = { class: "storage-main" }, G_ = { class: "storage-info" }, K_ = {
	key: 0,
	class: "storage-soc"
}, q_ = {
	key: 2,
	class: "storage-facts"
}, J_ = { key: 1 }, Y_ = ["aria-label", "title"], X_ = {
	key: 0,
	class: "battery-warning",
	role: "status"
}, Z_ = {
	key: 1,
	class: "overview-links"
}, Q_ = ["href", "onClick"], $_ = {
	key: 0,
	class: "storage-status__text",
	"aria-live": "polite",
	"aria-atomic": "true"
}, ev = {
	key: 1,
	class: "overview-value"
}, tv = { key: 0 }, nv = /*#__PURE__*/ Eo(/* @__PURE__ */ B({
	__name: "OverviewCards",
	props: {
		hass: { type: Object },
		entryId: { type: String },
		basePath: { type: String }
	},
	emits: ["navigate"],
	setup(e) {
		let t = e, n = In(Ss), { variant: r, cycle: i, temporary: a } = mg(() => t.entryId), o = X(() => n.language.value === "de"), s = X(() => o.value ? {
			change: "Speicherbild wechseln",
			styles: {
				ring: "Leuchtring",
				glass: "Glasgehäuse",
				segments: "Lichtsegmente"
			},
			temporary: "Der Browser konnte die Bildauswahl nicht speichern.",
			limit: "Ladegrenze",
			feed: "Einspeisung",
			draw: "Netzbezug",
			grid: "Netzleistung",
			temperature: "Zelltemperatur",
			tariff: "Strompreis",
			today: "Bilanz heute",
			missing: "Nicht verfügbar",
			loading: "Wird geladen …",
			unknown: "Unbekannt",
			partial: "Daten unvollständig",
			setup: "Tarif einrichten",
			disabled: "Deaktiviert"
		} : {
			change: "Change battery image",
			styles: {
				ring: "Light ring",
				glass: "Glass case",
				segments: "Light segments"
			},
			temporary: "The browser could not save the image choice.",
			limit: "Charge limit",
			feed: "Grid export",
			draw: "Grid import",
			grid: "Grid power",
			temperature: "Cell temperature",
			tariff: "Electricity price",
			today: "Net savings today",
			missing: "Unavailable",
			loading: "Loading …",
			unknown: "Unknown",
			partial: "Incomplete data",
			setup: "Set up tariff",
			disabled: "Disabled"
		}), c = X(() => s.value.change + " · " + s.value.styles[r.value]), l = (e) => X(() => n.entity("sensor", e)), u = l("soc"), d = l("smartmeter_power"), f = l("storage_max_cell_temp"), p = X(() => n.entity("number", "max_soc")), m = /* @__PURE__ */ I();
		function h() {
			let e = m.value;
			e?.open && ((e.matches(":focus-within") || document.activeElement === document.body) && e.querySelector("summary")?.focus({ preventScroll: !0 }), e.open = !1);
		}
		z([m, () => p.value?.pending || p.value?.error], ([e, t]) => {
			t && e && (e.open = !0);
		});
		let g = l("charge_power"), _ = l("discharge_power"), v = l("economics_current_import_price"), y = l("economics_net_savings"), b = l("economics_status"), x = X(() => b.value?.available && b.value.state?.state === "disabled"), S = (e) => e?.available ? Q(e.state?.state) : null, C = (e) => e.available && S(e) === null ? s.value.unknown : e.displayValue, w = X(() => S(u.value)), T = X(() => {
			let e = w.value;
			return e === null || e < 0 || e > 100 ? "–" : gs(e, t.hass, +!Number.isInteger(e)) ?? "–";
		}), E = X(() => S(d.value)), D = X(() => {
			let e = E.value;
			return e === null || e === 0 ? s.value.grid : e < 0 ? s.value.feed : s.value.draw;
		});
		function O(e) {
			if (S(e) === null) return C(e);
			let n = ks(e.state);
			return n === null ? e.displayValue : As(n, t.hass);
		}
		let k = X(() => g.value?.available ? ks(g.value.state) : null), A = X(() => _.value?.available ? ks(_.value.state) : null), j = X(() => Ds(k.value, A.value)), M = X(() => Ns(n.energy.value?.sources, t.hass?.states ?? {}, d.value?.available ? ks(d.value.state) : null, k.value, A.value)), N = X(() => [g.value, _.value].filter((e) => !!e).map((e) => ({
			description: e.name + " " + C(e),
			watts: e.available ? ks(e.state) : null
		}))), ee = X(() => t.hass?.config?.time_zone), te = X(() => ug(ee.value)), ne = /* @__PURE__ */ I(Date.now()), re;
		function P() {
			ne.value = Date.now(), re = window.setTimeout(P, 6e4 - ne.value % 6e4);
		}
		cr(P), dr(() => window.clearTimeout(re));
		let ie = X(() => fg(n, M.value, j.value, Math.max(ne.value, Date.now()), te.value)), ae = bs(() => t.hass, () => t.entryId, () => x.value ? void 0 : y.value?.metadata.entity_id), oe = X(() => {
			if (x.value) return s.value.disabled;
			let e = ae.data.value;
			if (ae.loading.value) return s.value.loading;
			if (!y.value?.available || e?.status !== "ok" || e.entity_id !== y.value.metadata.entity_id) return s.value.missing;
			let n = gs(e.periods.day.change, t.hass);
			return n === null ? s.value.missing : n + " €";
		}), se = X(() => {
			let e = [];
			if (v.value) {
				let n = gs(S(v.value), t.hass);
				e.push({
					path: "stromtarif",
					icon: "tariff",
					label: s.value.tariff,
					value: n === null ? x.value ? s.value.setup : C(v.value) : n + " ct/kWh"
				});
			}
			return (g.value || _.value || n.entity("switch", "grid_serving_enabled") || n.entity("sensor", "bridge_charge_plan") || n.entity("sensor", "price_charge_status_text")) && e.push({
				path: "laden",
				icon: ie.value.icon,
				label: ie.value.label,
				value: ie.value.outlook
			}), y.value && e.push({
				path: "ersparnis",
				icon: "savings",
				label: s.value.today,
				value: oe.value,
				note: !x.value && !ae.loading.value && b.value && b.value.state?.state !== "active" && oe.value !== s.value.missing ? s.value.partial : null
			}), e;
		}), ce = X(() => u.value || d.value || f.value || p.value || g.value || _.value), le = (e) => (t.basePath ?? "/sax-power-vue") + "/" + e;
		return (t, n) => ce.value || se.value.length ? (U(), W("div", H_, [ce.value ? (U(), W("div", U_, [K("div", W_, [
			K("div", G_, [
				L(u) ? (U(), W("div", K_, [K("span", null, F(L(u).name), 1), q(vl, {
					class: de(["storage-level", { "storage-level--missing": w.value === null }]),
					value: C(L(u))
				}, null, 8, ["class", "value"])])) : Y("", !0),
				p.value ? (U(), W("details", {
					key: 1,
					class: "storage-limit",
					ref_key: "editor",
					ref: m
				}, [K("summary", null, [J(F(s.value.limit) + " " + F(C(p.value)), 1), q(Z, { name: "next" })]), q(Bc, {
					class: "sax-card",
					domain: "number",
					"entity-key": "max_soc",
					onApplied: h
				})], 512)) : Y("", !0),
				L(f) ? (U(), W("div", q_, [K("span", null, [q(Z, { name: "temperature" }), J(F(s.value.temperature), 1)]), q(vl, { value: C(L(f)) }, null, 8, ["value"])])) : Y("", !0)
			]),
			L(d) || L(u) || L(g) || L(_) ? (U(), G(Fg, {
				key: 0,
				balance: M.value,
				power: j.value,
				readings: N.value,
				hass: e.hass,
				"grid-label": D.value,
				"grid-reading": L(d) ? O(L(d)) : "–"
			}, {
				default: Nn(() => [w.value === null ? (U(), W("g", J_, [...n[1] ||= [K("rect", {
					x: "76",
					y: "46",
					width: "172",
					height: "203",
					rx: "26",
					fill: "var(--sax-surface)",
					stroke: "var(--sax-muted)",
					"stroke-width": "3"
				}, null, -1), K("text", {
					x: "162",
					y: "165",
					"text-anchor": "middle",
					fill: "currentColor",
					"font-size": "54"
				}, "–", -1)]])) : (U(), G(V_, {
					key: 0,
					width: "324",
					height: "294",
					value: w.value,
					variant: L(r),
					display: T.value
				}, null, 8, [
					"value",
					"variant",
					"display"
				]))]),
				_: 1
			}, 8, [
				"balance",
				"power",
				"readings",
				"hass",
				"grid-label",
				"grid-reading"
			])) : Y("", !0),
			w.value === null ? Y("", !0) : (U(), W("button", {
				key: 1,
				type: "button",
				class: "battery-cycle",
				"aria-label": c.value,
				title: c.value,
				onClick: n[0] ||= (...e) => L(i) && L(i)(...e)
			}, [q(Z, { name: "cycle" })], 8, Y_))
		]), L(a) ? (U(), W("p", X_, F(s.value.temporary), 1)) : Y("", !0)])) : Y("", !0), se.value.length ? (U(), W("div", Z_, [(U(!0), W(H, null, V(se.value, (e) => (U(), W("a", {
			class: de(["sax-card", { "storage-status": e.path === "laden" }]),
			key: e.path,
			href: le(e.path),
			onClick: (n) => t.$emit("navigate", n, le(e.path))
		}, [
			q(Z, {
				name: e.icon,
				badge: ""
			}, null, 8, ["name"]),
			e.path === "laden" ? (U(), W("span", $_, [K("strong", null, F(e.label), 1), K("span", null, F(e.value), 1)])) : (U(), W("span", ev, [
				K("span", null, F(e.label), 1),
				q(vl, { value: e.value }, null, 8, ["value"]),
				e.note ? (U(), W("span", tv, F(e.note), 1)) : Y("", !0)
			])),
			q(Z, { name: "next" })
		], 10, Q_))), 128))])) : Y("", !0)])) : Y("", !0);
	}
}), [["styles", [".overview{--inset:clamp(18px, 3cqi, 36px);font-variant-numeric:tabular-nums;gap:18px;line-height:1.35;display:grid}.overview>*,.storage-info,.storage-facts>*,.overview-value{min-width:0}.storage-summary{background:linear-gradient(112deg, color-mix(in srgb, #00bb85 5%, var(--sax-surface)), color-mix(in srgb, #00b09c 19%, var(--sax-surface)));border-color:color-mix(in srgb, #00bb85 14%, var(--sax-border));flex-direction:column;display:flex}.storage-main{padding:8px var(--inset);flex:1;justify-content:space-between;align-items:center;gap:12px;display:flex;position:relative}.storage-main:before{content:\"\";pointer-events:none;background:repeating-linear-gradient(26deg,#0000 0 23px,#559a8e18 23px 24px),repeating-linear-gradient(-26deg,#0000 0 23px,#559a8e18 23px 24px);position:absolute;inset:0;-webkit-mask-image:linear-gradient(90deg,#0000 28%,#000);mask-image:linear-gradient(90deg,#0000 28%,#000)}.storage-info{flex-direction:column;align-items:start;gap:5px;width:34%;display:flex;position:relative}.storage-soc{max-width:100%}.storage-soc>span{font-size:17px;font-weight:500}.storage-level{letter-spacing:-.06em;margin-top:8px;font-size:clamp(40px,6.8cqi,80px);font-weight:550;line-height:1.05;display:block}.storage-level--missing{letter-spacing:-.03em;font-size:23px}.storage-facts span,.storage-limit summary,.device-details summary,.device-caption{align-items:center;gap:7px;display:flex}.storage-limit{max-width:100%}.storage-limit summary,.device-details summary{cursor:pointer;min-height:44px;font-weight:500;list-style:none}.storage-limit summary::-webkit-details-marker{display:none}.device-details summary::-webkit-details-marker{display:none}.storage-limit summary{background:var(--sax-surface);border:1px solid var(--sax-border);border-radius:12px;width:-moz-fit-content;width:fit-content;padding:0 12px}.storage-limit summary svg{width:16px}.storage-limit[open] summary svg,.device-details[open] summary>svg:last-child{transform:rotate(90deg)}.storage-limit[open] .entity-control{margin-top:12px}.storage-main:has(.storage-limit[open]){padding:18px var(--inset)}.storage-main:has(.storage-limit[open]) .storage-info{width:100%}.battery-cycle{color:var(--sax-muted);cursor:pointer;width:44px;height:44px;font:inherit;background:0 0;border:0;border-radius:50%;place-items:center;padding:0;display:grid;position:absolute;top:3px;right:3px}.battery-cycle:hover,.battery-cycle:focus-visible{background:color-mix(in srgb, var(--sax-green) 10%, transparent);color:var(--sax-green)}.battery-cycle svg{width:18px;height:18px}.battery-warning{margin:0 var(--inset) 12px}.storage-main:has(.storage-limit[open]) :is(.energy-flow,.battery-cycle){display:none}.storage-facts{margin-top:17px}.storage-facts span,.overview-value span{color:var(--sax-muted);letter-spacing:0;font-size:14px}.storage-facts .dashboard-icon{width:17px}.storage-facts strong,.overview-value strong{letter-spacing:-.035em;margin-top:3px;font-size:clamp(22px,2.7cqi,29px);font-weight:500;display:block}.overview-links{grid-auto-rows:1fr;gap:14px;display:grid}.overview-links a{color:inherit;align-items:center;gap:clamp(12px,1.8cqi,22px);min-height:88px;padding:16px clamp(14px,2.4cqi,26px);text-decoration:none;display:flex}.overview-links a:hover,.storage-limit summary:hover,.device-details summary:hover{background:color-mix(in srgb, var(--sax-green) 5%, var(--sax-surface))}.overview-links a>svg:last-child,.device-details summary>svg:last-child{color:var(--sax-muted);margin-left:auto}@container sax-content (width>=1010px){.overview:has(>:nth-child(2)){grid-template-columns:minmax(0,2fr) minmax(0,1fr)}}@container sax-content (width>=680px) and (width<=1009px){.overview-links{grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.overview-links a{gap:8px;padding:10px}.overview-value strong{font-size:20px}}@container sax-content (width<=679px){.overview{gap:12px}.storage-main{flex-direction:column;align-items:stretch;padding-top:18px}.energy-flow{flex:auto;align-self:center;width:100%}.storage-info{grid-template-columns:1fr auto;align-items:center;gap:2px 7px;width:100%;display:grid}.storage-info:has(.storage-limit[open]){align-items:start;display:flex}.storage-soc{grid-area:1/1;padding-right:4px}.storage-limit{grid-area:1/2;margin:24px 0 0}.storage-facts{grid-column:1/-1;align-items:center;gap:6px;margin:0;display:flex}.storage-level:not(.storage-level--missing){font-size:clamp(36px,11cqi,54px)}.storage-soc>span{font-size:14px}.storage-limit summary{gap:3px;padding:4px 8px;font-size:14px}.storage-facts strong{margin:0;font-size:16px}.overview-links{gap:9px}.overview-links a{min-height:76px;padding:11px 16px}.overview-value strong{font-size:20px}}@container sax-content (width<=340px){.storage-info{align-items:start;display:flex}.storage-limit{margin-top:0}}@container sax-content (width<=360px){.storage-facts span svg{display:none}}.overview-links .storage-status{padding-block:8px;container:storage-status/inline-size}.storage-status__text{overflow-wrap:anywhere;gap:4px;min-width:0;line-height:1.26;display:grid}.storage-status__text strong{letter-spacing:-.03em;font-size:22px;font-weight:550}.storage-status__text span{color:var(--sax-muted);font-size:14px}@container storage-status (width<=346px){.storage-status__text strong{font-size:19px}.storage-status__text span{font-size:13px}}@container storage-status (width<=322px){.storage-status>.card-icon{display:none}}@container storage-status (width<=264px){.overview-links .storage-status>svg:last-child{display:none}.storage-status__text strong{font-size:17px}.storage-status__text span{font-size:12px}}"]]]), rv = {
	key: 0,
	class: "general-view__status",
	role: "status"
}, iv = {
	key: 1,
	class: "general-view__status",
	role: "status"
}, av = {
	key: 0,
	class: "device-caption"
}, ov = { class: "device-grid" }, sv = ["aria-labelledby"], cv = ["id"], lv = { class: "general-view__rows" }, uv = /*#__PURE__*/ Eo(/* @__PURE__ */ B({
	__name: "GeneralView",
	props: {
		hass: { type: Object },
		entryId: { type: String },
		basePath: { type: String }
	},
	emits: ["navigate"],
	setup(e, { emit: t }) {
		let n = t, r = In(Ss), i = qn(), a = X(() => r?.language.value === "de" ? {
			energy: "Speicher und Energie",
			device: "System und Betrieb",
			details: "Gerätedetails",
			setup: "Einrichtungsassistent",
			loading: "Die Entitäten werden geladen …",
			empty: "Für diese Ansicht sind keine Entitäten verfügbar."
		} : {
			energy: "Battery and energy",
			device: "System and operation",
			details: "Device details",
			setup: "Setup assistant",
			loading: "Loading entities …",
			empty: "No entities are available for this view."
		}), o = [{
			title: "energy",
			entities: [
				["sensor", "battery_capacity"],
				["sensor", "energy_charged"],
				["sensor", "energy_discharged"],
				["binary_sensor", "cell_calibration_active"],
				["sensor", "next_cell_calibration"]
			]
		}, {
			title: "device",
			entities: [
				["sensor", "sun_serial_number"],
				["sensor", "sun_version_master"],
				["sensor", "sun_version_gateway"],
				["sensor", "storage_event_text"],
				["sensor", "ic_control_mode_text"],
				["switch", "storage_switch"]
			]
		}], s = X(() => o.map((e) => ({
			...e,
			entities: e.entities.filter(([e, t]) => r?.entity(e, t))
		})).filter((e) => e.entities.length)), c = X(() => r?.energy.value?.can_edit), l = /* @__PURE__ */ I(), u = /* @__PURE__ */ I(!1), d = /* @__PURE__ */ I();
		z(() => r?.energy.value?.setup_pending, (e) => {
			e && (u.value = !0);
		}, { immediate: !0 });
		function f(e) {
			u.value = e, xn(() => {
				d.value?.querySelector(e ? ".guide-head h2" : ".storage-limit summary, .battery-cycle, .energy-edit, .device-details summary")?.focus(), d.value?.scrollIntoView?.({ block: "start" });
			});
		}
		let p = /* @__PURE__ */ I(), m = X(() => r?.entity("switch", "storage_switch"));
		z([p, () => m.value?.pending || m.value?.error], ([e, t]) => {
			e && t && (e.open = !0);
		});
		let h = X(() => r?.entity("sensor", "storage_event_text")), g = X(() => c.value || s.value.length > 0 || [
			"soc",
			"storage_max_cell_temp",
			"charge_power",
			"discharge_power",
			"smartmeter_power",
			"bridge_charge_plan",
			"price_charge_status_text"
		].some((e) => r?.entity("sensor", e)) || r?.entity("number", "max_soc") || r?.entity("sensor", "economics_current_import_price") || r?.entity("sensor", "economics_net_savings") || r?.entity("switch", "grid_serving_enabled"));
		return (t, o) => (U(), W("div", {
			class: "general-view",
			ref_key: "view",
			ref: d
		}, [u.value && c.value ? (U(), G(cg, {
			key: 0,
			hass: e.hass,
			"base-path": e.basePath,
			onDone: o[0] ||= (e) => f(!1),
			onNavigate: o[1] ||= (e, t) => n("navigate", e, t)
		}, null, 8, ["hass", "base-path"])) : (U(), W(H, { key: 1 }, [
			!L(r)?.ready.value && !L(r)?.error.value ? (U(), W("p", rv, F(a.value.loading), 1)) : L(r)?.ready.value && !g.value ? (U(), W("p", iv, F(a.value.empty), 1)) : Y("", !0),
			g.value ? (U(), G(nv, {
				key: 2,
				hass: e.hass,
				"entry-id": e.entryId,
				"base-path": e.basePath,
				onNavigate: o[2] ||= (e, t) => n("navigate", e, t)
			}, null, 8, [
				"hass",
				"entry-id",
				"base-path"
			])) : Y("", !0),
			c.value ? (U(), G(mc, {
				key: 3,
				ref_key: "settings",
				ref: l,
				hass: e.hass
			}, null, 8, ["hass"])) : Y("", !0),
			s.value.length ? (U(), W("details", {
				key: 4,
				class: "device-details sax-card",
				ref_key: "details",
				ref: p
			}, [K("summary", null, [
				q(Z, { name: "device" }),
				J(F(a.value.details), 1),
				h.value ? (U(), W("span", av, F(h.value.displayValue), 1)) : Y("", !0),
				q(Z, { name: "next" })
			]), K("div", ov, [(U(!0), W(H, null, V(s.value, (e) => (U(), W("section", {
				key: e.title,
				class: de(["general-view__card", `general-view__card--${e.title}`]),
				"aria-labelledby": `${L(i)}-${e.title}`
			}, [K("h2", { id: `${L(i)}-${e.title}` }, F(a.value[e.title]), 9, cv), K("div", lv, [(U(!0), W(H, null, V(e.entities, ([e, t]) => (U(), W(H, { key: `${e}.${t}` }, [e === "switch" ? (U(), G(Bc, {
				key: 0,
				domain: e,
				"entity-key": t,
				"confirm-switch": e === "switch" && t === "storage_switch"
			}, null, 8, [
				"domain",
				"entity-key",
				"confirm-switch"
			])) : (U(), G(Dl, {
				key: 1,
				domain: e,
				"entity-key": t
			}, null, 8, ["domain", "entity-key"]))], 64))), 128))])], 10, sv))), 128))])], 512)) : Y("", !0),
			c.value && !l.value?.editing ? (U(), W("button", {
				key: 5,
				class: "setup-start",
				type: "button",
				onClick: o[3] ||= (e) => f(!0)
			}, [J(F(a.value.setup), 1), q(Z, { name: "next" })])) : Y("", !0)
		], 64))], 512));
	}
}), [["styles", [".general-view{gap:12px;min-width:0;scroll-margin-top:130px;display:grid}.device-details{min-width:0}.setup-start{min-height:44px;color:var(--sax-green);font:inherit;cursor:pointer;background:0 0;border:0;border-radius:12px;justify-self:end;align-items:center;gap:6px;padding:8px 12px;font-weight:550;display:inline-flex}.setup-start:hover{background:var(--sax-surface)}.device-details summary{border-radius:var(--sax-radius);gap:14px;min-height:64px;padding:12px 24px}.device-caption{color:var(--sax-muted);text-align:right;margin-left:auto;font-weight:450}.device-details summary>.device-caption+svg:last-child{margin-left:0}.device-grid{border-top:1px solid var(--divider-color,#dce5e5);min-width:0;padding:16px 0;display:grid}.general-view__card{min-width:0;padding-inline:24px}.general-view__card+.general-view__card{border-inline-start:1px solid var(--sax-border)}.general-view__card h2{color:var(--sax-green,var(--primary-color));margin:0 0 6px;font-size:15px;font-weight:550;line-height:1.5}.general-view__rows>.entity-value{min-height:36px;padding-block:7px}.general-view__rows>*+*{border-top:1px solid var(--divider-color,#dce5e5)}.general-view__rows .entity-control{padding:4px 0 0}.general-view__status{color:var(--secondary-text-color,#666);margin:0;line-height:1.6}@container sax-content (width>=680px){.device-grid:has(>:nth-child(2)){grid-template-columns:repeat(2,minmax(0,1fr))}}@container sax-content (width<=679px){.device-details summary{gap:8px;min-height:58px;padding:10px 14px}.general-view__card{padding-inline:14px}.general-view__card+.general-view__card{border-inline-start:0;border-top:1px solid var(--sax-border);margin-top:8px;padding-top:14px}}@container sax-content (width<=360px){.device-details summary>svg:first-child{display:none}}"]]]), dv = ["aria-busy"], fv = { class: "month-selection__header" }, pv = {
	class: "month-selection__overview",
	"aria-live": "polite",
	"aria-atomic": "true"
}, mv = { class: "month-selection__summary" }, hv = {
	key: 0,
	class: "month-selection__count"
}, gv = ["aria-expanded"], _v = { class: "month-selection__feedback" }, vv = {
	key: 0,
	role: "status"
}, yv = {
	key: 1,
	role: "status"
}, bv = {
	key: 2,
	role: "status"
}, xv = {
	key: 3,
	role: "status"
}, Sv = {
	key: 0,
	class: "month-selection__hint"
}, Cv = { class: "month-selection__quarters" }, wv = ["disabled"], Tv = { class: "month-selection__options" }, Ev = {
	key: 1,
	class: "month-selection__missing"
}, Dv = { class: "month-selection__missing-target" }, Ov = ["aria-describedby"], kv = ["id"], Av = /*#__PURE__*/ Eo(/* @__PURE__ */ B({
	__name: "MonthSelection",
	props: {
		entityKeys: { type: Array },
		alwaysExpanded: { type: Boolean },
		disabled: { type: Boolean }
	},
	setup(e) {
		let t = e, n = In(Ss), r = /* @__PURE__ */ I(!1), i = X(() => t.alwaysExpanded || r.value), a = `sax-months-${qn()}`, o = X(() => n?.language.value ?? "en"), s = X(() => o.value === "de" ? {
			edit: "Ändern",
			close: "Schließen",
			allYear: "Ganzjährig",
			none: "Keine Monate ausgewählt · Ganzjährig inaktiv",
			incomplete: "Auswahl nicht vollständig bekannt",
			unknown: "Status unklar",
			unavailable: "Nicht verfügbar",
			hint: "Monate einzeln auswählen. Jede Änderung wird direkt übernommen.",
			pending: "Änderung wird an Home Assistant gesendet …",
			readOnly: "Keine Berechtigung zum Ändern",
			disconnected: "Keine Verbindung zu Home Assistant"
		} : {
			edit: "Edit",
			close: "Close",
			allYear: "All year",
			none: "No months selected · Inactive all year",
			incomplete: "Selection is not fully known",
			unknown: "Status unknown",
			unavailable: "Unavailable",
			hint: "Select months individually. Each change is applied immediately.",
			pending: "Sending change to Home Assistant …",
			readOnly: "You do not have permission to change this setting",
			disconnected: "Disconnected from Home Assistant"
		}), c = X(() => {
			let e = new Intl.DateTimeFormat(o.value, {
				month: "long",
				timeZone: "UTC"
			});
			return Array.from({ length: 12 }, (r, i) => {
				let a = t.entityKeys.find((e) => e.endsWith(`_month_${i + 1}`)), o = a ? n?.entity("switch", a) : null, s = o?.state?.state, c = !(!o?.available || s !== "on" && s !== "off");
				return {
					index: i,
					key: a,
					entity: o,
					name: e.format(new Date(Date.UTC(2024, i, 1))),
					known: c,
					selected: c && s === "on"
				};
			});
		}), l = X(() => Array.from({ length: 4 }, (e, t) => ({
			index: t,
			name: o.value === "de" ? `${t + 1}. Quartal` : `Q${t + 1}`,
			months: c.value.slice(t * 3, t * 3 + 3)
		}))), u = X(() => c.value.filter((e) => e.selected).length), d = X(() => c.value.filter((e) => !e.known)), f = X(() => {
			if (u.value === 12) return s.value.allYear;
			if (!u.value) return d.value.length ? s.value.incomplete : s.value.none;
			let e = [], t, n;
			function r() {
				t && n && e.push(t.index === n.index ? t.name : `${t.name}–${n.name}`), t = void 0, n = void 0;
			}
			for (let e of c.value) e.selected ? (t ??= e, n = e) : r();
			return r(), e.join(", ");
		}), p = X(() => {
			let e = u.value, t = d.value.length;
			return t ? o.value === "de" ? `${e} ausgewählt · ${t} unklar` : `${e} selected · ${t} unknown` : o.value === "de" ? `${e} von 12 Monaten ausgewählt` : `${e} of 12 months selected`;
		}), m = X(() => c.value.some((e) => e.entity?.pending)), h = X(() => c.value.flatMap((e) => e.entity?.error ? [`${e.name}: ${e.entity.error}`] : [])), g = X(() => c.value.filter((e) => e.known && !e.entity?.metadata.can_control));
		return (t, o) => (U(), W("div", {
			class: "month-selection",
			"aria-busy": m.value
		}, [
			K("div", fv, [K("div", pv, [K("p", mv, F(f.value), 1), d.value.length || u.value > 0 && u.value < 12 ? (U(), W("p", hv, F(p.value), 1)) : Y("", !0)]), e.alwaysExpanded ? Y("", !0) : (U(), W("button", {
				key: 0,
				type: "button",
				class: "month-selection__toggle",
				"aria-expanded": r.value,
				"aria-controls": a,
				onClick: o[0] ||= (e) => r.value = !r.value
			}, [J(F(r.value ? s.value.close : s.value.edit) + " ", 1), (U(), W("svg", {
				viewBox: "0 0 24 24",
				width: "18",
				height: "18",
				"aria-hidden": "true",
				class: de({ "month-selection__chevron--expanded": r.value })
			}, [...o[1] ||= [K("path", { d: "m6 9 6 6 6-6" }, null, -1)]], 2))], 8, gv))]),
			K("div", _v, [
				i.value ? Y("", !0) : (U(), W(H, { key: 0 }, [(U(!0), W(H, null, V(h.value, (e) => (U(), W("p", {
					key: e,
					class: "month-selection__error",
					role: "alert"
				}, F(e), 1))), 128)), m.value ? (U(), W("p", vv, F(s.value.pending), 1)) : Y("", !0)], 64)),
				L(n)?.connected.value ? Y("", !0) : (U(), W("p", yv, F(s.value.disconnected), 1)),
				d.value.length ? (U(), W("p", bv, F(s.value.unknown) + ": " + F(d.value.map((e) => e.name).join(", ")), 1)) : Y("", !0),
				g.value.length ? (U(), W("p", xv, F(s.value.readOnly) + ": " + F(g.value.map((e) => e.name).join(", ")), 1)) : Y("", !0)
			]),
			R(K("div", {
				id: a,
				class: "month-selection__details"
			}, [e.alwaysExpanded ? Y("", !0) : (U(), W("p", Sv, F(s.value.hint), 1)), K("div", Cv, [(U(!0), W(H, null, V(l.value, (t) => (U(), W("fieldset", {
				key: t.index,
				disabled: e.disabled,
				class: "month-selection__quarter"
			}, [K("legend", null, F(t.name), 1), K("div", Tv, [(U(!0), W(H, null, V(t.months, (e) => (U(), W(H, { key: e.index }, [e.entity && e.key ? (U(), G(Bc, {
				key: 0,
				domain: "switch",
				"entity-key": e.key,
				label: e.name,
				"month-tile": ""
			}, null, 8, ["entity-key", "label"])) : (U(), W("div", Ev, [K("label", Dv, [K("span", null, F(e.name), 1), K("input", {
				type: "checkbox",
				role: "switch",
				disabled: "",
				indeterminate: !0,
				"aria-describedby": `${a}-${e.index}-missing`
			}, null, 8, Ov)]), K("p", { id: `${a}-${e.index}-missing` }, F(s.value.unavailable), 9, kv)]))], 64))), 128))])], 8, wv))), 128))])], 512), [[ha, i.value]])
		], 8, dv));
	}
}), [["styles", [".month-selection{min-width:0}.month-selection__header{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;display:flex}.month-selection__overview{overflow-wrap:anywhere;flex:180px;min-width:0}.month-selection__summary{margin:0;font-size:16px;font-weight:500;line-height:1.5}.month-selection__count,.month-selection__hint{color:var(--secondary-text-color,#666);margin:4px 0 0;font-size:14px;line-height:1.5}.month-selection__toggle{border:1px solid var(--divider-color,#e0e0e0);background:var(--card-background-color,#fff);min-height:44px;color:var(--primary-text-color,#212121);font:inherit;cursor:pointer;border-radius:8px;flex-shrink:0;justify-content:center;align-items:center;gap:8px;padding:8px 12px;font-size:14px;display:inline-flex}.month-selection__toggle:hover{background:var(--secondary-background-color,#f5f5f5)}:is(.month-selection__toggle:focus-visible,.month-selection .entity-control__month-target:has(input:focus-visible)){outline:2px solid var(--primary-color,#03a9f4);outline-offset:2px}.month-selection__toggle svg{fill:none;stroke:currentColor;stroke-width:2px;stroke-linecap:round;stroke-linejoin:round}.month-selection__chevron--expanded{transform:rotate(180deg)}.month-selection__details{border-top:1px solid var(--divider-color,#e0e0e0);margin-top:16px;padding-top:16px}.month-selection__hint{margin:0 0 16px}.month-selection__quarters{grid-template-columns:minmax(0,1fr);gap:16px;display:grid}.month-selection__quarter{border:0;min-width:0;margin:0;padding:0}.month-selection__quarter legend{color:var(--secondary-text-color,#666);margin-bottom:8px;padding:0;font-size:13px;font-weight:500}.month-selection__options{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;display:grid}.month-selection .entity-control.entity-control--month,.month-selection__missing{border:1px solid var(--divider-color,#e0e0e0);background:var(--card-background-color,#fff);border-radius:8px;flex-flow:column;align-items:stretch;gap:0;min-width:0;padding:0;display:flex}.month-selection .entity-control.entity-control--selected{border-color:color-mix(in srgb, var(--primary-color,#03a9f4) 55%, var(--divider-color,#e0e0e0));background:color-mix(in srgb, var(--primary-color,#03a9f4) 12%, var(--card-background-color,#fff))}.month-selection .entity-control__month-target,.month-selection__missing-target{cursor:pointer;border-radius:7px;flex-direction:column-reverse;flex:auto;justify-content:center;align-items:center;gap:8px;min-height:44px;padding:10px 6px;display:flex}.month-selection__missing-target{cursor:not-allowed}.month-selection .entity-control__month-target:has(:disabled){cursor:not-allowed}.month-selection .entity-control__name,.month-selection__missing-target span{text-align:center;overflow-wrap:anywhere;min-width:0;max-width:100%;font-size:14px;font-weight:500;line-height:1.4}.month-selection__missing input[type=checkbox]{width:22px;height:22px;min-height:22px;accent-color:var(--primary-color,#03a9f4);flex-shrink:0;margin:0;padding:0}.month-selection .entity-control__feedback,.month-selection__missing p{overflow-wrap:anywhere;min-width:0;color:var(--secondary-text-color,#666);flex:none;margin:0;padding:0 12px 10px;font-size:13px;line-height:1.5}.month-selection__feedback{color:var(--secondary-text-color,#666);overflow-wrap:anywhere;gap:8px;margin-top:12px;font-size:14px;line-height:1.5;display:grid}.month-selection__feedback:empty{display:none}.month-selection__feedback p{margin:0}.month-selection__error{color:var(--error-color,#b71c1c)}@container sax-content (width>=600px){.month-selection__quarters{grid-template-columns:repeat(2,minmax(0,1fr))}}"]]]), jv = { class: "charging-view" }, Mv = {
	key: 0,
	role: "status"
}, Nv = {
	key: 1,
	role: "status"
}, Pv = {
	key: 2,
	class: "status-layout"
}, Fv = {
	key: 0,
	class: "status-metric"
}, Iv = { class: "status-stack" }, Lv = { class: "charging-view__card sax-card" }, Rv = { class: "card-heading" }, zv = [
	"disabled",
	"aria-expanded",
	"aria-controls"
], Bv = ["id"], Vv = {
	key: 0,
	class: "charging-view__rows--months"
}, Hv = ["href"], Uv = /*#__PURE__*/ Eo(/* @__PURE__ */ B({
	__name: "GridServingView",
	props: {
		hass: { type: Object },
		basePath: { type: String }
	},
	emits: ["navigate"],
	setup(e) {
		let t = e, n = In(Ss), r = X(() => n?.language.value === "de"), i = qn(), a = /* @__PURE__ */ I(!1), o = X(() => (t.basePath ?? "/sax-power-vue") + "/laden"), s = X(() => n?.entity("time", "grid_serving_start")), c = X(() => n?.entity("time", "grid_serving_end")), l = X(() => n?.entity("switch", "grid_serving_enabled")), u = X(() => n?.entity("number", "grid_serving_forecast_threshold")), d = X(() => n?.entity("sensor", "grid_serving_forecast")), f = X(() => n?.entity("binary_sensor", "grid_serving_active")), p = X(() => n?.entity("sensor", "grid_serving_pause_status")), m = Array.from({ length: 12 }, (e, t) => "grid_serving_month_" + (t + 1)), h = X(() => !!l.value || m.some((e) => n?.entity("switch", e))), g = X(() => !!(s.value || c.value)), _ = X(() => r.value ? "Nicht verfügbar" : "Unavailable"), v = X(() => {
			let e = Uc(s.value?.available ? s.value.state?.state : void 0), t = Uc(c.value?.available ? c.value.state?.state : void 0);
			return !e && !t ? _.value : (e ?? "—") + " – " + (t ?? "—") + (r.value ? " Uhr" : "");
		}), y = X(() => {
			let e = r.value;
			if (f.value?.available && f.value.state?.state === "on") return e ? "Jetzt aktiv" : "Active now";
			let t = p.value?.available ? p.value.state?.state : void 0;
			if (!t) return _.value;
			if (t.startsWith("Ladepause ist zwischen ")) return e ? "Freigabe erteilt" : "Pause permitted";
			if (t.startsWith("Ladepause inaktiv, da die PV-Prognose")) return e ? "PV-Prognose zu niedrig" : "PV forecast below minimum";
			if (!e) {
				if (t.startsWith("Inaktiv im Monat ")) return "Inactive this month";
				if (t === "Außerhalb des Zeitfensters") return "Outside the time window";
				if (t === "Inaktiv") return "Inactive";
				if (t === "PV-Prognose für heute auswählen") return "Select today's PV forecast";
				if (t === "PV-Prognose nicht verfügbar") return "PV forecast unavailable";
			}
			return p.value?.displayValue;
		}), b = X(() => [
			s.value,
			c.value,
			u.value
		].some((e) => e?.pending));
		return (t, s) => (U(), W("div", jv, [!L(n)?.ready.value && !L(n)?.error.value ? (U(), W("p", Mv, F(r.value ? "Die Entitäten werden geladen …" : "Loading entities …"), 1)) : L(n)?.ready.value && !(l.value || h.value || g.value || d.value || u.value || p.value || f.value) ? (U(), W("p", Nv, F(r.value ? "Für diese Ansicht sind keine Entitäten verfügbar." : "No entities are available for this view."), 1)) : L(n)?.ready.value || a.value ? (U(), W("div", Pv, [q(hl, {
			icon: "sun",
			title: r.value ? "Ladepause" : "Charging pause"
		}, pr({
			control: Nn(() => [l.value ? (U(), G(Bc, {
				key: 0,
				class: "status-switch",
				domain: "switch",
				"entity-key": "grid_serving_enabled",
				label: r.value ? "Automatik" : "Automatic"
			}, null, 8, ["label"])) : Y("", !0)]),
			default: Nn(() => [g.value && !a.value ? (U(), W("strong", Fv, F(v.value), 1)) : Y("", !0), p.value || f.value ? (U(), W("div", {
				key: 1,
				role: "status",
				class: de(a.value ? "status-message" : "status-caption")
			}, [q(Z, { name: "clock" }), J(F(y.value), 1)], 2)) : Y("", !0)]),
			_: 2
		}, [d.value || !a.value && u.value ? {
			name: "facts",
			fn: Nn(() => [q(Dl, {
				class: "status-fact",
				domain: "sensor",
				"entity-key": "grid_serving_forecast",
				display: d.value && !r.value ? {
					name: d.value.name.replace(/^PV-Prognose/, "PV forecast"),
					displayValue: d.value.displayValue
				} : void 0
			}, null, 8, ["display"]), a.value ? Y("", !0) : (U(), G(Dl, {
				key: 0,
				class: "status-fact",
				domain: "number",
				"entity-key": "grid_serving_forecast_threshold"
			}))]),
			key: "0"
		} : void 0]), 1032, ["title"]), K("div", Iv, [K("section", Lv, [
			K("header", null, [K("h2", Rv, [q(Z, {
				name: "sun",
				badge: ""
			}), J(F(r.value ? "Pausenregel" : "Pause rule"), 1)]), g.value || u.value ? (U(), W("button", {
				key: 0,
				type: "button",
				class: "pause-edit",
				disabled: b.value,
				"aria-expanded": a.value,
				"aria-controls": L(i),
				onClick: s[0] ||= (e) => a.value = !a.value
			}, F(a.value ? r.value ? "Schließen" : "Close" : r.value ? "Bearbeiten" : "Edit"), 9, zv)) : Y("", !0)]),
			R(K("div", {
				id: L(i),
				class: "pause-editor"
			}, [g.value ? (U(), G(sl, {
				key: 0,
				kind: "grid_serving"
			})) : Y("", !0), u.value ? (U(), G(Bc, {
				key: 1,
				domain: "number",
				"entity-key": "grid_serving_forecast_threshold"
			})) : Y("", !0)], 8, Bv), [[ha, a.value]]),
			q(qh, { hass: e.hass }, null, 8, ["hass"]),
			h.value ? (U(), W("div", Vv, [K("h3", null, F(r.value ? "Aktive Monate" : "Active months"), 1), q(Av, { "entity-keys": L(m) }, null, 8, ["entity-keys"])])) : Y("", !0)
		]), K("a", {
			class: "status-link sax-card",
			href: o.value,
			onClick: s[1] ||= (e) => t.$emit("navigate", e, o.value)
		}, [
			q(Z, {
				name: "plug",
				badge: ""
			}),
			K("span", null, F(r.value ? "Zur Netzladung" : "Grid charging"), 1),
			q(Z, { name: "next" })
		], 8, Hv)])])) : Y("", !0)]));
	}
}), [["styles", [".charging-view__card{align-self:stretch;padding:20px}.charging-view__card header{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;display:flex}.charging-view__card h2{margin:0;font-size:18px}.charging-view__card h3{margin:0 0 6px;font-size:15px;font-weight:550}.charging-view__card .grid-serving-source{gap:8px;margin:14px 0}.charging-view__card .grid-serving-source__header{align-items:center}.charging-view__card .pause-editor{margin-top:16px}.charging-view__card .pause-editor .entity-control{border-top:1px solid var(--sax-border);padding:14px 0 0}.charging-view__card .pause-edit{background:var(--sax-surface);border:1px solid var(--sax-border);min-height:44px;color:var(--sax-green);font:inherit;cursor:pointer;border-radius:10px;padding:8px 12px}.charging-view__card .pause-edit:disabled{opacity:.6;cursor:progress}.status-card__facts .entity-value.status-fact{align-items:start;gap:5px}.status-fact .entity-value__state{margin-top:auto;font-size:clamp(17px,4cqw,24px)}@container sax-content (width>=860px){.charging-view .status-layout:has(.pause-edit[aria-expanded=true]){grid-template-columns:minmax(0,1fr)}.charging-view .status-layout:has(.pause-edit[aria-expanded=true]) .status-card__body{padding-block:14px}}@container sax-content (width<=859px){.charging-view__card{padding:16px}}"]]]), Wv = {
	key: 0,
	class: "year"
}, Gv = ["viewBox", "aria-label"], Kv = ["x", "y"], qv = [
	"x2",
	"y1",
	"y2"
], Jv = ["x", "y"], Yv = [
	"x2",
	"y1",
	"y2"
], Xv = ["x1", "x2"], Zv = ["x", "y"], Qv = ["x1", "x2"], $v = [
	"y1",
	"x2",
	"y2",
	"stroke",
	"stroke-dasharray"
], ey = [
	"cx",
	"cy",
	"fill"
], ty = {
	key: 1,
	class: "selection"
}, ny = ["for"], ry = ["for"], iy = [
	"id",
	"max",
	"aria-valuetext"
], ay = ["aria-label"], oy = {
	viewBox: "0 0 28 12",
	width: "28",
	height: "12",
	"aria-hidden": "true"
}, sy = ["stroke", "stroke-dasharray"], cy = 254, ly = 52, uy = 26, dy = 204, fy = /*#__PURE__*/ Eo(/* @__PURE__ */ B({
	__name: "TariffComparisonCostChart",
	props: {
		language: { type: String },
		annualConsumption: { type: Number },
		tariffs: { type: Array },
		reportPeriod: { type: String }
	},
	setup(e) {
		let t = e, n = X(() => t.language === "de" ? {
			title: "Jahreskosten nach Stromverbrauch",
			year: "Tarifjahr",
			firstYear: "Erstes Jahr",
			laterYears: "Folgejahre",
			cost: "Jahreskosten (€)",
			consumption: "Jahresverbrauch (kWh)",
			selection: "Jahresverbrauch im Diagramm (kWh)",
			selectedCosts: "Kosten beim ausgewählten Verbrauch"
		} : {
			title: "Annual costs by electricity consumption",
			year: "Tariff year",
			firstYear: "First year",
			laterYears: "Subsequent years",
			cost: "Annual cost (€)",
			consumption: "Annual consumption (kWh)",
			selection: "Annual consumption in chart (kWh)",
			selectedCosts: "Costs at selected consumption"
		}), r = X(() => t.language === "de" ? "de-DE" : "en-GB"), i = X(() => new Intl.NumberFormat(r.value, { maximumFractionDigits: 2 })), a = X(() => new Intl.NumberFormat(r.value, {
			notation: "compact",
			maximumFractionDigits: 1
		})), o = X(() => new Intl.NumberFormat(r.value, {
			notation: "scientific",
			maximumFractionDigits: 1
		})), s = X(() => new Intl.NumberFormat(r.value, {
			style: "currency",
			currency: "EUR"
		})), c = [
			"#0081a5",
			"#b75128",
			"#725ec3",
			"#43882e",
			"#aa417c",
			"#77742b"
		], l = [
			"none",
			"8 4",
			"3 4",
			"10 4 3 4",
			"2 3",
			"5 3 2 3"
		], u = `sax-cost-chart-${qn()}`, d = /* @__PURE__ */ I(!0), f = /* @__PURE__ */ I(t.annualConsumption), p = X(() => t.reportPeriod ? t.reportPeriod === "first" : d.value), m = X(() => t.reportPeriod ? t.annualConsumption : f.value), h = /* @__PURE__ */ I(), g = /* @__PURE__ */ I(620), _ = X(() => t.reportPeriod ? 680 : g.value), v;
		z(() => t.annualConsumption, (e) => {
			f.value = e;
		}), cr(() => {
			let e = h.value;
			e && !t.reportPeriod && (g.value = Math.max(180, e.clientWidth), !(typeof ResizeObserver > "u") && (v = new ResizeObserver(([e]) => {
				e && (g.value = Math.max(180, Math.round(e.contentRect.width)));
			}), v.observe(e)));
		}), ur(() => v?.disconnect());
		let y = X(() => _.value - 22);
		function b(e) {
			let t = Math.abs(e);
			return t >= 0xe8d4a51000 ? o.value.format(e) : t >= 1e4 ? a.value.format(e) : i.value.format(e);
		}
		function x(e, t) {
			let n = p.value ? e.firstYearAtZero : e.standardAtZero, r = t === 0 ? n : n + e.annualCostPerKwh * t;
			return Math.min(Number.MAX_VALUE, Math.max(-Number.MAX_VALUE, r));
		}
		let S = X(() => {
			if (t.annualConsumption === 0) return 6e3;
			let e = Math.min(Number.MAX_VALUE, Math.max(100, t.annualConsumption * 2)), n = 10 ** Math.floor(Math.log10(e));
			return Math.min(Number.MAX_VALUE, Math.ceil(e / n) * n);
		}), C = X(() => t.tariffs.map((e, t) => ({
			tariff: e,
			start: x(e, 0),
			end: x(e, S.value),
			color: c[t % c.length],
			dash: l[(t + Math.floor(t / c.length)) % l.length]
		}))), w = X(() => {
			let e = C.value.reduce(({ low: e, high: t }, { start: n, end: r }) => ({
				low: Math.min(e, n),
				high: Math.max(t, r)
			}), {
				low: 0,
				high: 0
			}), t = Math.max(1, -e.low, e.high);
			return {
				low: e.low / t,
				high: e.high / t || +(e.low === 0),
				scale: t
			};
		}), T = X(() => [
			0,
			.25,
			.5,
			.75,
			1
		].map((e) => S.value * e)), E = X(() => {
			let { low: e, high: t, scale: n } = w.value;
			return [
				0,
				.25,
				.5,
				.75,
				1
			].map((r) => (e + r * (t - e)) * n);
		});
		function D(e) {
			return ly + e / S.value * (y.value - ly);
		}
		function O(e) {
			let { low: t, high: n, scale: r } = w.value;
			return dy - (e / r - t) / (n - t) * 178;
		}
		function k(e) {
			let t = e.costAtConsumption(m.value, p.value);
			return t === null ? "—" : s.value.format(t);
		}
		return (t, r) => (U(), W("div", {
			ref_key: "container",
			ref: h,
			class: "cost-chart"
		}, [
			e.reportPeriod ? Y("", !0) : (U(), W("fieldset", Wv, [
				K("legend", null, F(n.value.year), 1),
				K("label", null, [R(K("input", {
					"onUpdate:modelValue": r[0] ||= (e) => d.value = e,
					name: u,
					type: "radio",
					value: !0
				}, null, 512), [[io, d.value]]), J(" " + F(n.value.firstYear), 1)]),
				K("label", null, [R(K("input", {
					"onUpdate:modelValue": r[1] ||= (e) => d.value = e,
					name: u,
					type: "radio",
					value: !1
				}, null, 512), [[io, d.value]]), J(" " + F(n.value.laterYears), 1)])
			])),
			(U(), W("svg", {
				viewBox: `0 0 ${_.value} ${cy}`,
				role: "img",
				"aria-label": n.value.title
			}, [
				K("text", {
					x: ly,
					y: "14"
				}, F(n.value.cost), 1),
				K("text", {
					x: (ly + y.value) / 2,
					y: 247,
					"text-anchor": "middle"
				}, F(n.value.consumption), 9, Kv),
				(U(!0), W(H, null, V(E.value, (e, t) => (U(), W("g", { key: t }, [K("line", {
					class: "grid-line",
					x1: ly,
					x2: y.value,
					y1: O(e),
					y2: O(e)
				}, null, 8, qv), K("text", {
					x: 46,
					y: O(e) + 4,
					"text-anchor": "end"
				}, F(b(e)), 9, Jv)]))), 128)),
				w.value.low < 0 && w.value.high > 0 ? (U(), W("line", {
					key: 0,
					class: "zero-line",
					x1: ly,
					x2: y.value,
					y1: O(0),
					y2: O(0)
				}, null, 8, Yv)) : Y("", !0),
				(U(!0), W(H, null, V(T.value, (e) => (U(), W("g", { key: e }, [K("line", {
					class: "grid-line",
					x1: D(e),
					x2: D(e),
					y1: uy,
					y2: dy
				}, null, 8, Xv), K("text", {
					x: D(e),
					y: 222,
					"text-anchor": "middle"
				}, F(b(e)), 9, Zv)]))), 128)),
				K("line", {
					class: "cursor-line",
					x1: D(m.value),
					x2: D(m.value),
					y1: uy,
					y2: dy
				}, null, 8, Qv),
				(U(!0), W(H, null, V(C.value, ({ tariff: e, start: t, end: n, color: r, dash: i }) => (U(), W("g", { key: e.id }, [K("line", {
					class: "tariff-line",
					x1: ly,
					y1: O(t),
					x2: y.value,
					y2: O(n),
					stroke: r,
					"stroke-dasharray": i
				}, null, 8, $v), K("circle", {
					cx: D(m.value),
					cy: O(x(e, m.value)),
					r: "3.5",
					fill: r
				}, null, 8, ey)]))), 128))
			], 8, Gv)),
			e.reportPeriod ? Y("", !0) : (U(), W("div", ty, [
				K("label", { for: `${u}-consumption` }, F(n.value.selection), 9, ny),
				K("output", { for: `${u}-consumption` }, F(i.value.format(m.value)) + " kWh", 9, ry),
				R(K("input", {
					id: `${u}-consumption`,
					"onUpdate:modelValue": r[2] ||= (e) => f.value = e,
					type: "range",
					min: "0",
					max: S.value,
					step: "any",
					"aria-valuetext": `${i.value.format(m.value)} kWh`
				}, null, 8, iy), [[
					to,
					f.value,
					void 0,
					{ number: !0 }
				]])
			])),
			K("ul", {
				class: "selected-costs",
				role: "list",
				"aria-label": n.value.selectedCosts
			}, [(U(!0), W(H, null, V(C.value, ({ tariff: e, color: t, dash: n }) => (U(), W("li", { key: e.id }, [
				(U(), W("svg", oy, [K("line", {
					class: "tariff-line",
					x1: "1",
					y1: "6",
					x2: "27",
					y2: "6",
					stroke: t,
					"stroke-dasharray": n
				}, null, 8, sy)])),
				K("span", null, F(e.name), 1),
				K("strong", null, F(k(e)), 1)
			]))), 128))], 8, ay)
		], 512));
	}
}), [["styles", [".cost-chart[data-v-c5c2c9c4]{gap:12px;min-width:0;display:grid}.year[data-v-c5c2c9c4]{border:0;flex-wrap:wrap;column-gap:20px;min-width:0;margin:0;padding:0;display:flex}.year legend[data-v-c5c2c9c4],.selection label[data-v-c5c2c9c4]{padding:0;font-weight:500}.year label[data-v-c5c2c9c4]{cursor:pointer;align-items:center;gap:8px;min-height:44px;display:flex}.year input[data-v-c5c2c9c4]{width:20px;height:20px;margin:0}.cost-chart>svg[data-v-c5c2c9c4]{width:100%;display:block}svg text[data-v-c5c2c9c4]{fill:var(--secondary-text-color,#666);font:inherit;font-size:11px}.grid-line[data-v-c5c2c9c4],.zero-line[data-v-c5c2c9c4],.cursor-line[data-v-c5c2c9c4]{stroke:var(--divider-color,#ddd)}.zero-line[data-v-c5c2c9c4],.cursor-line[data-v-c5c2c9c4]{stroke:var(--secondary-text-color,#666)}.cursor-line[data-v-c5c2c9c4]{stroke-dasharray:3 4}.tariff-line[data-v-c5c2c9c4]{stroke-width:2.5px;stroke-linecap:round;vector-effect:non-scaling-stroke}.selection[data-v-c5c2c9c4]{flex-wrap:wrap;justify-content:space-between;gap:4px 16px;display:flex}.selection input[data-v-c5c2c9c4]{width:100%;min-height:44px;margin:0}.selection output[data-v-c5c2c9c4]{font-variant-numeric:tabular-nums}.selected-costs[data-v-c5c2c9c4]{grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:8px 16px;margin:0;padding:0;list-style:none;display:grid}.selected-costs li[data-v-c5c2c9c4]{border-bottom:1px solid var(--divider-color,#ddd);overflow-wrap:anywhere;grid-template-columns:28px 1fr auto;align-items:center;gap:8px;padding-block:4px;display:grid}.selected-costs strong[data-v-c5c2c9c4]{font-variant-numeric:tabular-nums}"]], ["__scopeId", "data-v-c5c2c9c4"]]), py = {
	coefficient: 0n,
	scale: 0
}, my = {
	coefficient: 100n,
	scale: 0
};
function hy(e) {
	let t = e.trim();
	return /^(?:[01]?\d|2[0-3])$/.test(t) ? `${t.padStart(2, "0")}:00` : Hc(e);
}
function gy(e) {
	let [t, n = "0"] = e.split("e"), [r, i = ""] = t.split(".");
	return {
		coefficient: BigInt(`${r || "0"}${i}`),
		scale: i.length - Number(n)
	};
}
function _y(e, t = !1) {
	let n = e.trim().replace(",", ".");
	return n ? n.length > 1e3 ? {
		value: null,
		error: "outOfRange"
	} : /^-?(?:\d+(?:\.\d+)?|\.\d+)$/.test(n) ? n.startsWith("-") ? {
		value: null,
		error: "negative"
	} : Number.isFinite(Number(n)) ? { value: gy(n) } : {
		value: null,
		error: "outOfRange"
	} : {
		value: null,
		error: "invalidNumber"
	} : t ? { value: py } : {
		value: null,
		error: "required"
	};
}
function vy(e) {
	return _y(e).error;
}
function yy(e, t) {
	let n = Math.max(e.scale, t.scale);
	return {
		coefficient: e.coefficient * 10n ** BigInt(n - e.scale) + t.coefficient * 10n ** BigInt(n - t.scale),
		scale: n
	};
}
function by(e, t) {
	return yy(e, {
		coefficient: -t.coefficient,
		scale: t.scale
	});
}
function xy(e, t) {
	return {
		coefficient: e.coefficient * t.coefficient,
		scale: e.scale + t.scale
	};
}
function Sy(e) {
	return Number(`${e.coefficient}e${-e.scale}`);
}
function Cy(e) {
	if (e.scale <= 2) return Sy(e);
	let t = 10n ** BigInt(e.scale - 2), n = e.coefficient < 0n ? -1n : 1n;
	return Sy({
		coefficient: (e.coefficient * n + t / 2n) / t * n,
		scale: 2
	});
}
function wy(e, t) {
	let n = _y(e), r = _y(t.price), i = _y(t.baseFee), a = _y(t.bonus, !0), o = { windowFields: [] };
	n.error && (o.annualConsumption = n.error), r.error && (o.price = r.error), i.error && (o.baseFee = i.error), a.error && (o.bonus = a.error);
	let s = my, c = py;
	if (t.type === "time-of-use") {
		t.windows.length === 0 && (o.windows = "missingWindow");
		let e = t.windows.map((e) => {
			let t = {};
			o.windowFields.push(t);
			let n = $(hy(e.start)), r = $(hy(e.end));
			n === null && (t.start = e.start.trim() ? "invalidTime" : "required"), r === null && (t.end = e.end.trim() ? "invalidTime" : "required"), n !== null && n === r && (t.end = "sameTime");
			let i = _y(e.price);
			i.error && (t.price = i.error);
			let a = _y(e.share);
			return a.error ? t.share = a.error : by(my, a.value).coefficient < 0n ? t.share = "shareTooHigh" : (s = by(s, a.value), i.value !== null && (c = yy(c, xy(i.value, a.value)))), {
				start: n,
				end: r
			};
		});
		for (let t of Wc(e)) o.windowFields[t].start = "overlap", o.windowFields[t].end = "overlap";
		s.coefficient < 0n && (o.windows = "totalShareTooHigh");
	}
	if (n.value === null || r.value === null || i.value === null || a.value === null || o.windows || o.windowFields.some((e) => Object.keys(e).length > 0)) return {
		valid: !1,
		errors: o
	};
	let l = yy(xy(r.value, s), c), u = {
		...l,
		scale: l.scale + 4
	}, d = xy(n.value, u), f = {
		...i.value,
		coefficient: i.value.coefficient * (t.baseFeePeriod === "monthly" ? 12n : 1n)
	}, p = yy(d, f), m = Cy(d), h = Cy(f), g = Cy(p);
	if (Number.isFinite(m) || (o.price = "outOfRange"), Number.isFinite(h) || (o.baseFee = "outOfRange"), o.price || o.baseFee) return {
		valid: !1,
		errors: o
	};
	if (!Number.isFinite(g)) return o.price = "outOfRange", {
		valid: !1,
		errors: o
	};
	let _ = by(f, a.value);
	return {
		valid: !0,
		annualEnergyCost: m,
		annualBaseFee: h,
		annualCost: g,
		firstYearCost: Cy(yy(d, _)),
		bonus: Cy(a.value),
		standardShare: Sy(s),
		firstYearAtZero: Sy(_),
		standardAtZero: Sy(f),
		annualCostPerKwh: Sy(u),
		costAtConsumption(e, t) {
			if (!Number.isFinite(e) || e < 0) return null;
			let n = Cy(yy(xy(gy(String(e)), u), t ? _ : f));
			return Number.isFinite(n) ? n : null;
		}
	};
}
//#endregion
//#region src/components/TariffComparisonField.vue?vue&type=script&setup=true&lang.ts
var Ty = { class: "field" }, Ey = ["for"], Dy = [
	"id",
	"inputmode",
	"placeholder",
	"aria-invalid",
	"aria-describedby"
], Oy = ["id"], ky = /* @__PURE__ */ B({
	__name: "TariffComparisonField",
	props: /*@__PURE__*/ xr({
		id: { type: String },
		label: { type: String },
		error: { type: String },
		time: { type: Boolean }
	}, {
		modelValue: { required: !0 },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = e, n = Er(e, "modelValue"), r = /* @__PURE__ */ I(!1), i = X(() => t.error && (r.value || n.value.trim()));
		function a(e) {
			let i = e.currentTarget, a = t.time ? hy(i.value) : i.value;
			i.value !== a && (i.value = a), n.value = a, r.value = !0;
		}
		return (t, r) => (U(), W("div", Ty, [
			K("label", { for: e.id }, F(e.label), 9, Ey),
			R(K("input", {
				id: e.id,
				"onUpdate:modelValue": r[0] ||= (e) => n.value = e,
				inputmode: e.time ? "numeric" : "decimal",
				placeholder: e.time ? "HH:MM" : void 0,
				"aria-invalid": i.value ? !0 : void 0,
				"aria-describedby": i.value ? `${e.id}-error` : void 0,
				onChange: a,
				onBlur: a
			}, null, 40, Dy), [[to, n.value]]),
			i.value ? (U(), W("span", {
				key: 0,
				id: `${e.id}-error`,
				class: "error"
			}, F(e.error), 9, Oy)) : Y("", !0)
		]));
	}
}), Ay = ["lang"], jy = { class: "report-header" }, My = {
	key: 0,
	class: "report-note"
}, Ny = { class: "report-consumption" }, Py = { class: "report-overview" }, Fy = { scope: "col" }, Iy = { scope: "col" }, Ly = { scope: "col" }, Ry = { scope: "col" }, zy = { scope: "col" }, By = { scope: "col" }, Vy = { scope: "row" }, Hy = { class: "report-total" }, Uy = { class: "report-total" }, Wy = ["aria-labelledby"], Gy = ["id"], Ky = { class: "report-chart" }, qy = { class: "report-chart" }, Jy = ["aria-labelledby"], Yy = ["id"], Xy = ["aria-labelledby"], Zy = ["id"], Qy = { class: "report-fields" }, $y = {
	key: 0,
	class: "report-windows"
}, eb = { scope: "col" }, tb = { scope: "col" }, nb = { scope: "col" }, rb = { scope: "col" }, ib = /* @__PURE__ */ B({
	__name: "TariffComparisonPrintReport",
	props: {
		language: { type: String },
		annualConsumption: { type: Number },
		incompleteCount: { type: Number },
		tariffs: { type: Array }
	},
	setup(e) {
		let t = e, n = X(() => t.language === "de" ? {
			title: "Tarifvergleich",
			consumption: "Jahresverbrauch",
			incomplete: "Unvollständige Tarife im Formular",
			overview: "Jahreskosten im Vergleich",
			tariff: "Tarif",
			energyCost: "Verbrauchskosten",
			annualBaseFee: "Grundgebühr pro Jahr",
			bonus: "Einmaliger Bonus",
			firstYear: "Erstes Jahr",
			laterYears: "Folgejahre",
			costTrends: "Kostenverlauf",
			details: "Tarifdetails",
			type: "Tarifart",
			fixed: "Fixpreis",
			timeOfUse: "Zeitvariabel",
			price: "Arbeitspreis",
			standardPrice: "Standardpreis",
			baseFee: "Grundgebühr",
			monthly: "€/Monat",
			yearly: "€/Jahr",
			windows: "Zeitfenster",
			start: "Beginn",
			end: "Ende",
			windowPrice: "Arbeitspreis (ct/kWh)",
			share: "Verbrauchsanteil (%)"
		} : {
			title: "Tariff comparison",
			consumption: "Annual consumption",
			incomplete: "Incomplete tariffs in the form",
			overview: "Annual cost comparison",
			tariff: "Tariff",
			energyCost: "Energy cost",
			annualBaseFee: "Annual standing charge",
			bonus: "One-time bonus",
			firstYear: "First year",
			laterYears: "Subsequent years",
			costTrends: "Cost trends",
			details: "Tariff details",
			type: "Tariff type",
			fixed: "Fixed price",
			timeOfUse: "Time of use",
			price: "Unit price",
			standardPrice: "Standard price",
			baseFee: "Standing charge",
			monthly: "€/month",
			yearly: "€/year",
			windows: "Time windows",
			start: "Start",
			end: "End",
			windowPrice: "Unit price (ct/kWh)",
			share: "Share of consumption (%)"
		}), r = qn(), i = X(() => t.language === "de" ? "de-DE" : "en-GB"), a = X(() => new Intl.NumberFormat(i.value, { maximumFractionDigits: 12 })), o = X(() => new Intl.NumberFormat(i.value, {
			style: "currency",
			currency: "EUR"
		})), s = X(() => t.tariffs.map(({ id: e, name: t, result: n }) => ({
			id: e,
			name: t,
			firstYearAtZero: n.firstYearAtZero,
			standardAtZero: n.standardAtZero,
			annualCostPerKwh: n.annualCostPerKwh,
			costAtConsumption: n.costAtConsumption
		})));
		function c(e) {
			let [n, r] = e.trim().split(/[.,]/), i = t.language === "de" ? "," : ".";
			return a.value.format(BigInt(n || "0")) + (r ? i + r : "");
		}
		return (t, i) => (U(), W("main", {
			class: "tariff-comparison-print-report",
			lang: e.language
		}, [
			K("header", jy, [K("div", null, [K("h1", null, F(n.value.title), 1), e.incompleteCount ? (U(), W("p", My, F(n.value.incomplete) + ": " + F(a.value.format(e.incompleteCount)), 1)) : Y("", !0)]), K("dl", Ny, [K("dt", null, F(n.value.consumption), 1), K("dd", null, F(a.value.format(e.annualConsumption)) + " kWh", 1)])]),
			K("table", Py, [
				K("caption", null, F(n.value.overview), 1),
				K("thead", null, [K("tr", null, [
					K("th", Fy, F(n.value.tariff), 1),
					K("th", Iy, F(n.value.energyCost), 1),
					K("th", Ly, F(n.value.annualBaseFee), 1),
					K("th", Ry, F(n.value.bonus), 1),
					K("th", zy, F(n.value.firstYear), 1),
					K("th", By, F(n.value.laterYears), 1)
				])]),
				K("tbody", null, [(U(!0), W(H, null, V(e.tariffs, ({ id: e, name: t, result: n }) => (U(), W("tr", { key: e }, [
					K("th", Vy, F(t), 1),
					K("td", null, F(o.value.format(n.annualEnergyCost)), 1),
					K("td", null, F(o.value.format(n.annualBaseFee)), 1),
					K("td", null, F(o.value.format(n.bonus ? -n.bonus : 0)), 1),
					K("td", Hy, F(o.value.format(n.firstYearCost)), 1),
					K("td", Uy, F(o.value.format(n.annualCost)), 1)
				]))), 128))])
			]),
			K("section", {
				class: "report-section",
				"aria-labelledby": `${L(r)}-chart`
			}, [
				K("h2", { id: `${L(r)}-chart` }, F(n.value.costTrends), 9, Gy),
				K("div", Ky, [K("h3", null, F(n.value.firstYear), 1), q(fy, {
					"report-period": "first",
					language: e.language,
					"annual-consumption": e.annualConsumption,
					tariffs: s.value
				}, null, 8, [
					"language",
					"annual-consumption",
					"tariffs"
				])]),
				K("div", qy, [K("h3", null, F(n.value.laterYears), 1), q(fy, {
					"report-period": "later",
					language: e.language,
					"annual-consumption": e.annualConsumption,
					tariffs: s.value
				}, null, 8, [
					"language",
					"annual-consumption",
					"tariffs"
				])])
			], 8, Wy),
			K("section", {
				class: "report-section",
				"aria-labelledby": `${L(r)}-details`
			}, [K("h2", { id: `${L(r)}-details` }, F(n.value.details), 9, Yy), (U(!0), W(H, null, V(e.tariffs, ({ id: e, name: t, tariff: i }) => (U(), W("article", {
				key: e,
				class: "report-tariff",
				"aria-labelledby": `${L(r)}-${e}`
			}, [
				K("h3", { id: `${L(r)}-${e}` }, F(t), 9, Zy),
				K("dl", Qy, [
					K("div", null, [K("dt", null, F(n.value.type), 1), K("dd", null, F(i.type === "fixed" ? n.value.fixed : n.value.timeOfUse), 1)]),
					K("div", null, [K("dt", null, F(i.type === "fixed" ? n.value.price : n.value.standardPrice), 1), K("dd", null, F(c(i.price)) + " ct/kWh", 1)]),
					K("div", null, [K("dt", null, F(n.value.baseFee), 1), K("dd", null, F(c(i.baseFee)) + " " + F(i.baseFeePeriod === "monthly" ? n.value.monthly : n.value.yearly), 1)]),
					K("div", null, [K("dt", null, F(n.value.bonus), 1), K("dd", null, F(c(i.bonus)) + " €", 1)])
				]),
				i.type === "time-of-use" ? (U(), W("table", $y, [
					K("caption", null, F(n.value.windows), 1),
					K("thead", null, [K("tr", null, [
						K("th", eb, F(n.value.start), 1),
						K("th", tb, F(n.value.end), 1),
						K("th", nb, F(n.value.windowPrice), 1),
						K("th", rb, F(n.value.share), 1)
					])]),
					K("tbody", null, [(U(!0), W(H, null, V(i.windows, (e) => (U(), W("tr", { key: e.start }, [
						K("td", null, F(L(hy)(e.start)), 1),
						K("td", null, F(L(hy)(e.end)), 1),
						K("td", null, F(c(e.price)), 1),
						K("td", null, F(c(e.share)), 1)
					]))), 128))])
				])) : Y("", !0)
			], 8, Xy))), 128))], 8, Jy)
		], 8, Ay));
	}
}), ab = "@page{size:A4;margin:12mm 13mm}:root{--lightningcss-light:initial;--lightningcss-dark: ;color-scheme:light}body{margin:0}.tariff-comparison-print-report{--report-text:#14252d;--report-muted:#405760;--report-accent:#15566b;--report-line:#c7d5db;--report-tint:#edf4f7;color:var(--report-text);overflow-wrap:anywhere;-webkit-print-color-adjust:exact;-moz-print-color-adjust:exact;print-color-adjust:exact;background:#fff;font:10pt/1.35 system-ui,sans-serif}.tariff-comparison-print-report h1,.tariff-comparison-print-report h2,.tariff-comparison-print-report h3,.tariff-comparison-print-report p,.tariff-comparison-print-report dl,.tariff-comparison-print-report dd{margin:0}.tariff-comparison-print-report h2,.tariff-comparison-print-report h3{break-after:avoid-page}.tariff-comparison-print-report h1{font-size:24pt;font-weight:700;line-height:1.15}.tariff-comparison-print-report h2,.tariff-comparison-print-report .report-overview caption{color:var(--report-accent);font-size:13pt;font-weight:700}.tariff-comparison-print-report h3{font-size:10.5pt;font-weight:650}.tariff-comparison-print-report .report-header{border-bottom:1pt solid var(--report-accent);break-inside:avoid;justify-content:space-between;align-items:start;gap:6mm;margin-bottom:4mm;padding-bottom:3mm;display:flex}.tariff-comparison-print-report .report-header .report-note{color:var(--report-muted);margin-top:1.5mm;font-size:9pt}.tariff-comparison-print-report .report-consumption{text-align:end}.tariff-comparison-print-report dt{color:var(--report-muted);font-size:8.5pt}.tariff-comparison-print-report .report-consumption dd{color:var(--report-accent);font-size:14pt;font-weight:650}.tariff-comparison-print-report table{border-collapse:collapse;table-layout:fixed;font-variant-numeric:tabular-nums;width:100%}.tariff-comparison-print-report caption{text-align:start;padding-bottom:1.5mm;font-weight:650}.tariff-comparison-print-report thead{background:var(--report-tint);display:table-header-group}.tariff-comparison-print-report tr{break-inside:avoid}.tariff-comparison-print-report th,.tariff-comparison-print-report td{border-bottom:.5pt solid var(--report-line);text-align:end;vertical-align:top;padding:1.5mm 2mm}.tariff-comparison-print-report .report-overview th:first-child{text-align:start;width:22%}.tariff-comparison-print-report .report-overview thead th{font-size:8.5pt}.tariff-comparison-print-report .report-overview th:nth-child(2){width:18%}.tariff-comparison-print-report .report-overview th,.tariff-comparison-print-report .report-overview td{padding-inline:1.5mm}.tariff-comparison-print-report .report-overview tbody{font-size:9pt}.tariff-comparison-print-report .report-total{font-weight:700}.tariff-comparison-print-report .report-section{margin-top:3.5mm}.tariff-comparison-print-report .report-chart{break-inside:avoid-page;margin-top:1.5mm}.tariff-comparison-print-report .cost-chart>svg{width:100%;height:auto;max-height:49mm;display:block}.tariff-comparison-print-report svg text{fill:var(--report-muted);font:11px system-ui,sans-serif}.tariff-comparison-print-report .grid-line{stroke:var(--report-line)}.tariff-comparison-print-report .zero-line,.tariff-comparison-print-report .cursor-line{stroke:var(--report-muted)}.tariff-comparison-print-report .cursor-line{stroke-dasharray:3 4}.tariff-comparison-print-report .tariff-line{stroke-width:2.5px;stroke-linecap:round;vector-effect:non-scaling-stroke}.tariff-comparison-print-report .selected-costs{grid-template-columns:repeat(3,minmax(0,1fr));gap:1mm 4mm;margin:0;padding:0;font-size:8.5pt;list-style:none;display:grid}.tariff-comparison-print-report .selected-costs li{border-bottom:.5pt solid var(--report-line);break-inside:avoid;grid-template-columns:28px minmax(0,1fr) auto;align-items:center;gap:1.5mm;display:grid}.tariff-comparison-print-report .selected-costs strong{font-variant-numeric:tabular-nums}.tariff-comparison-print-report .report-tariff{border-top:.5pt solid var(--report-line);break-inside:avoid-page;margin-top:2.5mm;padding-top:2mm}.tariff-comparison-print-report .report-fields{break-inside:avoid;grid-template-columns:repeat(4,minmax(0,1fr));gap:2mm;margin-top:1.5mm;display:grid}.tariff-comparison-print-report .report-windows{margin-top:2mm;font-size:9pt}.tariff-comparison-print-report .report-windows th,.tariff-comparison-print-report .report-windows td{padding-block:1.2mm}.tariff-comparison-print-report .report-windows th:nth-child(-n+2),.tariff-comparison-print-report .report-windows td:nth-child(-n+2){text-align:start}@media screen{body{background:#e5eef1;padding:12px}.tariff-comparison-print-report{max-width:184mm;margin-inline:auto;padding:clamp(12px,3vw,12mm);box-shadow:0 2px 14px #172e3926}.tariff-print-action{color:#fff;cursor:pointer;background:#15566b;border:1px solid #15566b;border-radius:6px;min-height:44px;margin:0 auto 12px;padding:6px 18px;font:600 11pt system-ui,sans-serif;display:block}}@media print{.tariff-print-action{display:none}}", ob = 200, sb = "sax_power/dashboard/tariff_comparison", cb = /* @__PURE__ */ new WeakMap();
function lb(e) {
	return typeof e == "object" && !!e;
}
function ub(e) {
	return lb(e) && typeof e.start == "string" && typeof e.end == "string" && typeof e.price == "string" && typeof e.share == "string";
}
function db(e) {
	return lb(e) && typeof e.name == "string" && typeof e.number == "number" && Number.isSafeInteger(e.number) && e.number > 0 && (e.type === "fixed" || e.type === "time-of-use") && (e.baseFeePeriod === "monthly" || e.baseFeePeriod === "yearly") && typeof e.price == "string" && typeof e.baseFee == "string" && typeof e.bonus == "string" && Array.isArray(e.windows) && e.windows.every(ub);
}
function fb(e) {
	if (!lb(e) || typeof e.revision != "string" || typeof e.annual_consumption != "string" || !Array.isArray(e.tariffs) || !e.tariffs.every(db)) throw Error("Invalid tariff comparison response");
	return {
		revision: e.revision,
		annualConsumption: e.annual_consumption,
		tariffs: e.tariffs.slice(0, 4)
	};
}
function pb(e, t, n, r) {
	let i = X(() => !!(t && e()?.callWS)), a = /* @__PURE__ */ I(), o = X(() => i.value && a.value !== !1 && e()?.connected !== !1), s = /* @__PURE__ */ I("ready"), c = X(() => i.value ? o.value ? s.value : "offline" : "local"), l, u, d = 0, f = 0, p = !1, m = !1, h = !1, g, _;
	function v() {
		clearTimeout(_), _ = void 0;
	}
	function y() {
		if (!m) {
			if (h) {
				o.value && !u && l !== void 0 && d !== f ? x() : g?.();
				return;
			}
			o.value && (u ? s.value = u : l === void 0 ? b("initial") : d === f ? s.value !== "saved" && (s.value = "ready") : (s.value = "pending", _ = setTimeout(() => void x(), ob)));
		}
	}
	async function b(n) {
		v();
		let i = d;
		m = !0, s.value = "loading";
		try {
			let a = e(), s = cb.get(a.connection ?? a);
			if (s) {
				let e = [...s].filter((e) => e.entryId === t);
				if (e.length && await Promise.all(e.map((e) => e.done)), !o.value || h && d === f) return;
			}
			let c = fb(await a.callWS({
				type: `${sb}/get`,
				entry_id: t
			}));
			if (l = c.revision, u = void 0, n === "stored" ? d === i : n === "initial" && d === f) {
				p = !0;
				try {
					h || r(c), f = d;
				} finally {
					p = !1;
				}
			} else (n === "stored" || n === "initial" && (c.annualConsumption || c.tariffs.length)) && (u = "conflict");
		} catch {
			o.value && !u && (u = "loadError");
		} finally {
			m = !1, y();
		}
	}
	async function x() {
		if (v(), !o.value) return;
		let r = d, i = n();
		m = !0, s.value = "saving";
		try {
			l = fb(await e().callWS({
				type: `${sb}/save`,
				entry_id: t,
				revision: l,
				annual_consumption: i.annualConsumption,
				tariffs: i.tariffs
			})).revision, f = r, s.value = "saved";
		} catch (e) {
			lb(e) && e.code === "conflict" ? u = "conflict" : o.value && (u = "saveError");
		} finally {
			m = !1, y();
		}
	}
	function S() {
		p || (d++, v(), y());
	}
	function C() {
		o.value && !m && (u === "conflict" ? b("keepDraft") : (u = void 0, y()));
	}
	function w() {
		o.value && !m && b("stored");
	}
	return z(() => e()?.connection, (e, t, n) => {
		if (a.value = e?.connected, !e) return;
		let r = () => {
			a.value = !0;
		}, i = () => {
			a.value = !1;
		};
		e.addEventListener("ready", r), e.addEventListener("disconnected", i), n(() => {
			e.removeEventListener("ready", r), e.removeEventListener("disconnected", i);
		});
	}, { immediate: !0 }), z(o, (e) => {
		v(), e && (u !== "conflict" && (u = void 0), y());
	}, { immediate: !0 }), Te(() => {
		h = !0, v();
		let n = e();
		if (n && t && o.value && d !== f) {
			let e = n.connection ?? n, r = cb.get(e) ?? /* @__PURE__ */ new Set();
			cb.set(e, r);
			let i = new Promise((e) => {
				g = e;
			}), a = {
				entryId: t,
				done: i
			};
			r.add(a), i.then(() => {
				r.delete(a), r.size || cb.delete(e);
			});
		}
		y();
	}), {
		status: c,
		changed: S,
		retry: C,
		acceptStored: w
	};
}
//#endregion
//#region src/views/TariffComparisonView.vue?vue&type=script&setup=true&lang.ts
var mb = { class: "comparison-tools sax-card" }, hb = { class: "toolbar" }, gb = { class: "actions" }, _b = ["disabled", "aria-describedby"], vb = [
	"aria-expanded",
	"aria-controls",
	"disabled"
], yb = ["disabled", "aria-busy"], bb = ["disabled"], xb = {
	key: 0,
	class: "hint"
}, Sb = {
	key: 1,
	class: "hint"
}, Cb = ["id"], wb = {
	key: 3,
	class: "storage"
}, Tb = ["role"], Eb = {
	key: 0,
	class: "actions"
}, Db = {
	key: 4,
	class: "error",
	role: "alert"
}, Ob = ["id"], kb = {
	key: 1,
	class: "hint",
	role: "status"
}, Ab = {
	key: 2,
	class: "tariffs"
}, jb = ["aria-labelledby"], Mb = { class: "card-header" }, Nb = ["id"], Pb = ["onClick"], Fb = { class: "fields" }, Ib = { class: "field" }, Lb = ["for"], Rb = ["id", "onUpdate:modelValue"], zb = { class: "field" }, Bb = ["for"], Vb = [
	"id",
	"onUpdate:modelValue",
	"onChange"
], Hb = { value: "fixed" }, Ub = { value: "time-of-use" }, Wb = {
	key: 0,
	class: "field"
}, Gb = ["for"], Kb = ["id", "onUpdate:modelValue"], qb = { value: "monthly" }, Jb = { value: "yearly" }, Yb = { class: "hint" }, Xb = { class: "window-row" }, Zb = { class: "fields window-fields" }, Qb = { class: "actions window-actions" }, $b = ["aria-label", "onClick"], ex = ["aria-label", "onClick"], tx = {
	key: 0,
	class: "error"
}, nx = ["id", "onClick"], rx = ["aria-labelledby"], ix = ["id"], ax = { class: "card-heading" }, ox = { scope: "col" }, sx = { key: 0 }, cx = { scope: "row" }, lx = /*#__PURE__*/ Eo(/* @__PURE__ */ B({
	__name: "TariffComparisonView",
	props: {
		language: { type: String },
		hass: { type: Object },
		storageScope: { type: String }
	},
	setup(e) {
		let t = e, n = {
			de: {
				annualConsumption: "Jahresverbrauch (kWh)",
				addTariff: "Tarif hinzufügen",
				tariffLimit: (e) => `Maximal ${e} Tarife pro Vergleich.`,
				storage: {
					loading: "Gespeicherte Tarife werden geladen …",
					pending: "Änderungen werden gespeichert …",
					saving: "Änderungen werden gespeichert …",
					saved: "Auf Home Assistant gespeichert.",
					offline: "Offline. Dein Entwurf bleibt geöffnet.",
					loadError: "Der Tarifvergleich konnte nicht geladen werden.",
					saveError: "Der Tarifvergleich konnte nicht gespeichert werden.",
					conflict: "Auf Home Assistant wurde ein anderer Stand gespeichert. Wähle, welchen Stand du verwenden möchtest."
				},
				retry: "Erneut versuchen",
				keepDraft: "Eigenen Entwurf speichern",
				loadStored: "Gespeicherte Tarife laden",
				reset: "Zurücksetzen",
				tariff: "Tarif",
				name: "Tarifname",
				type: "Tarifart",
				fixed: "Fixpreis",
				timeOfUse: "Zeitvariabel",
				price: "Arbeitspreis (ct/kWh)",
				standardPrice: "Standardpreis (ct/kWh)",
				baseFee: "Grundgebühr (€)",
				baseFeePeriod: "Zeitraum der Grundgebühr",
				monthly: "Pro Monat",
				yearly: "Pro Jahr",
				bonus: "Einmaliger Bonus (€)",
				removeTariff: "Tarif entfernen",
				pricesHint: "Preise inklusive Steuern eingeben. Zahlen ohne Tausendertrennzeichen eingeben.",
				windowsHint: "Die Zeitfenster gelten täglich. Gib eine Uhrzeit wie 22, 2230 oder 22:30 ein. Die Anteile beziehen sich auf den Jahresverbrauch. Für den übrigen Verbrauch gilt der Standardpreis.",
				window: "Zeitfenster",
				addWindow: "Zeitfenster hinzufügen",
				copyWindow: "Zeitfenster kopieren",
				copy: "Kopieren",
				removeWindow: "Zeitfenster entfernen",
				remove: "Entfernen",
				start: "Beginn",
				end: "Ende",
				share: "Anteil (%)",
				comparison: "Jahreskosten im Vergleich",
				costChart: "Kostenverlauf",
				exportPdf: "Als PDF exportieren",
				preparingPdf: "Druckansicht wird vorbereitet …",
				printTitle: "SAX Power – Tarifvergleich",
				printAction: "Drucken oder als PDF speichern",
				popupBlocked: "Erlaube Pop-ups für Home Assistant und versuche es erneut.",
				printFailed: "Die Druckansicht konnte nicht geöffnet werden.",
				noValidTariffs: "Vervollständige einen Tarif, um seinen Kostenverlauf zu sehen.",
				costItem: "Kostenpunkt",
				standardShare: "Verbrauch zum Standardpreis",
				annualEnergyCost: "Verbrauchskosten pro Jahr",
				annualBaseFee: "Grundgebühr pro Jahr",
				firstYearBonus: "Bonus im ersten Jahr",
				firstYearCost: "Kosten im ersten Jahr",
				annualCost: "Kosten pro Folgejahr",
				incomplete: "Eingaben prüfen",
				noTariffs: "Gib den Jahresverbrauch ohne Tausendertrennzeichen ein (z. B. 3500) und füge einen Tarif hinzu.",
				errors: {
					required: "Bitte fülle dieses Feld aus.",
					invalidNumber: "Bitte gib eine gültige Zahl ein.",
					negative: "Der Wert muss mindestens 0 sein.",
					outOfRange: "Der Wert ist zu groß.",
					invalidTime: "Bitte gib eine gültige Uhrzeit ein, z. B. 22 oder 22:30.",
					sameTime: "Beginn und Ende müssen unterschiedlich sein.",
					overlap: "Dieses Zeitfenster überschneidet sich mit einem anderen.",
					shareTooHigh: "Der Verbrauchsanteil darf höchstens 100 % betragen.",
					totalShareTooHigh: "Die Verbrauchsanteile aller Zeitfenster dürfen zusammen höchstens 100 % betragen.",
					missingWindow: "Füge mindestens ein Zeitfenster hinzu."
				}
			},
			en: {
				annualConsumption: "Annual consumption (kWh)",
				addTariff: "Add tariff",
				tariffLimit: (e) => `Up to ${e} tariffs per comparison.`,
				storage: {
					loading: "Loading saved tariffs …",
					pending: "Saving changes …",
					saving: "Saving changes …",
					saved: "Saved to Home Assistant.",
					offline: "Offline. Your draft stays open.",
					loadError: "The tariff comparison could not be loaded.",
					saveError: "The tariff comparison could not be saved.",
					conflict: "A different version was saved to Home Assistant. Choose which version to use."
				},
				retry: "Try again",
				keepDraft: "Save my draft",
				loadStored: "Load saved tariffs",
				reset: "Reset",
				tariff: "Tariff",
				name: "Tariff name",
				type: "Tariff type",
				fixed: "Fixed price",
				timeOfUse: "Time of use",
				price: "Unit price (ct/kWh)",
				standardPrice: "Standard price (ct/kWh)",
				baseFee: "Standing charge (€)",
				baseFeePeriod: "Standing charge period",
				monthly: "Per month",
				yearly: "Per year",
				bonus: "One-time bonus (€)",
				removeTariff: "Remove tariff",
				pricesHint: "Enter prices including taxes and numbers without thousands separators.",
				windowsHint: "Time windows apply every day. Enter times such as 22, 2230 or 22:30. Each share is a percentage of annual consumption. Remaining consumption is billed at the standard price.",
				window: "Time window",
				addWindow: "Add time window",
				copyWindow: "Copy time window",
				copy: "Copy",
				removeWindow: "Remove time window",
				remove: "Remove",
				start: "Start",
				end: "End",
				share: "Share (%)",
				comparison: "Annual cost comparison",
				costChart: "Cost trends",
				exportPdf: "Export as PDF",
				preparingPdf: "Preparing print view …",
				printTitle: "SAX Power – Tariff comparison",
				printAction: "Print or save as PDF",
				popupBlocked: "Allow pop-ups for Home Assistant and try again.",
				printFailed: "The print view could not be opened.",
				noValidTariffs: "Complete a tariff to see how its costs change with consumption.",
				costItem: "Cost item",
				standardShare: "Consumption at standard price",
				annualEnergyCost: "Annual energy cost",
				annualBaseFee: "Annual standing charge",
				firstYearBonus: "First-year bonus",
				firstYearCost: "First-year cost",
				annualCost: "Cost per subsequent year",
				incomplete: "Check inputs",
				noTariffs: "Enter annual consumption without thousands separators (e.g. 3500) and add a tariff.",
				errors: {
					required: "Fill in this field.",
					invalidNumber: "Enter a valid number.",
					negative: "The value must be at least 0.",
					outOfRange: "The value is too large.",
					invalidTime: "Enter a valid time, e.g. 22 or 22:30.",
					sameTime: "Start and end times must differ.",
					overlap: "This time window overlaps another one.",
					shareTooHigh: "The share of consumption must be at most 100%.",
					totalShareTooHigh: "The shares of all time windows together must be at most 100%.",
					missingWindow: "Add at least one time window."
				}
			}
		}, r = X(() => n[t.language]), i = X(() => t.language === "de" ? "de-DE" : "en-GB"), a = X(() => new Intl.NumberFormat(i.value, {
			style: "currency",
			currency: "EUR"
		})), o = X(() => new Intl.NumberFormat(i.value, {
			style: "percent",
			maximumFractionDigits: 6
		})), s = `sax-compare-${qn()}`, c = /* @__PURE__ */ I(), l = /* @__PURE__ */ I(), u = 0, d = 0, f = /* @__PURE__ */ I(""), p = /* @__PURE__ */ I([]), m = X(() => p.value.length >= 4), h = /* @__PURE__ */ I(!1), g = /* @__PURE__ */ I(), _ = /* @__PURE__ */ I(!1), v = /* @__PURE__ */ I();
		function y(e) {
			d = Math.max(0, ...e.tariffs.map((e) => e.number)), f.value = e.annualConsumption, p.value = e.tariffs.map(({ windows: e, ...t }) => ({
				...t,
				id: `${s}-tariff-${++u}`,
				windows: e.map((e) => ({
					...e,
					id: `${s}-window-${++u}`
				}))
			})), h.value = !1, v.value = void 0;
		}
		let b = pb(() => t.hass, t.storageScope, () => ({
			annualConsumption: f.value,
			tariffs: p.value.map(({ id: e, windows: t, ...n }) => ({
				...n,
				windows: t.map(({ id: e, ...t }) => t)
			}))
		}), y), x = b.status, S = X(() => [
			"loadError",
			"saveError",
			"conflict"
		].includes(x.value));
		z([f, p], b.changed, {
			deep: !0,
			flush: "sync"
		});
		let C = X(() => p.value.map((e) => ({
			tariff: e,
			name: e.name.trim() || `${r.value.tariff} ${e.number}`,
			result: wy(f.value, e)
		}))), w = X(() => C.value.flatMap(({ tariff: e, name: t, result: n }) => n.valid ? [{
			id: e.id,
			tariff: e,
			name: t,
			result: n
		}] : [])), T = X(() => w.value.map(({ id: e, name: t, result: n }) => ({
			id: e,
			name: t,
			firstYearAtZero: n.firstYearAtZero,
			standardAtZero: n.standardAtZero,
			annualCostPerKwh: n.annualCostPerKwh,
			costAtConsumption: n.costAtConsumption
		}))), E = X(() => Number(f.value.replace(",", "."))), D = `${s}-consumption`, O = X(() => M(vy(f.value))), k = [
			"standardShare",
			"annualEnergyCost",
			"annualBaseFee",
			"firstYearBonus",
			"firstYearCost",
			"annualCost"
		], A = [
			"price",
			"baseFee",
			"bonus"
		], j = [
			"start",
			"end",
			"price",
			"share"
		];
		function M(e) {
			return e ? r.value.errors[e] : void 0;
		}
		function N(e) {
			xn(() => c.value?.querySelector(`#${e}`)?.focus());
		}
		function ee() {
			if (m.value) return;
			let e = `${s}-tariff-${++u}`;
			p.value.push({
				id: e,
				name: "",
				number: ++d,
				type: "fixed",
				price: "",
				baseFee: "",
				baseFeePeriod: "monthly",
				bonus: "",
				windows: []
			}), N(`${e}-name`);
		}
		function te(e, { index: t = e.windows.length, source: n, focus: r = !0 } = {}) {
			let i = `${s}-window-${++u}`;
			e.windows.splice(t, 0, {
				id: i,
				start: "",
				end: "",
				price: n?.price ?? "",
				share: n?.share ?? ""
			}), r && N(`${i}-start`);
		}
		function ne(e) {
			e.type === "time-of-use" && !e.windows.length && te(e, { focus: !1 });
		}
		function re(e) {
			let t = p.value.indexOf(e);
			p.value.splice(t, 1);
			let n = p.value[t] ?? p.value[t - 1];
			n ? N(`${n.id}-name`) : (h.value = !1, v.value = void 0, l.value?.focus());
		}
		function P(e, t) {
			e.windows.splice(t, 1), N(`${e.id}-add-window`);
		}
		function ie() {
			p.value = [], h.value = !1, v.value = void 0, d = 0, l.value?.focus();
		}
		async function ae() {
			if (_.value || !w.value.length) return;
			v.value = void 0;
			let e = window.open("", "_blank");
			if (!e) {
				v.value = "popupBlocked";
				return;
			}
			_.value = !0;
			try {
				await xn();
				let n = g.value?.firstElementChild;
				if (e.closed) return;
				if (!n) {
					v.value = "printFailed", e.close();
					return;
				}
				let i = e.document;
				i.title = r.value.printTitle, i.documentElement.lang = t.language;
				let a = i.createElement("meta");
				a.name = "viewport", a.content = "width=device-width, initial-scale=1";
				let o = i.createElement("style");
				o.textContent = ab, i.head.append(a, o);
				let s = i.createElement("button");
				s.type = "button", s.className = "tariff-print-action", s.textContent = r.value.printAction, s.addEventListener("click", () => e.print()), i.body.replaceChildren(s, i.importNode(n, !0)), e.opener = null, e.focus(), e.print();
			} catch {
				v.value = "printFailed", e.close();
			} finally {
				_.value = !1;
			}
		}
		return (t, n) => (U(), W("div", {
			ref_key: "view",
			ref: c,
			class: "tariff-comparison-view"
		}, [
			K("div", mb, [
				K("div", hb, [q(ky, {
					id: D,
					modelValue: f.value,
					"onUpdate:modelValue": n[0] ||= (e) => f.value = e,
					class: "consumption",
					label: r.value.annualConsumption,
					error: O.value
				}, null, 8, [
					"modelValue",
					"label",
					"error"
				]), K("div", gb, [
					K("button", {
						ref_key: "addButton",
						ref: l,
						type: "button",
						class: "primary",
						disabled: m.value,
						"aria-describedby": m.value ? `${s}-limit` : void 0,
						onClick: ee
					}, [q(Z, { name: "plus" }), J(F(r.value.addTariff), 1)], 8, _b),
					p.value.length ? (U(), W("button", {
						key: 0,
						type: "button",
						"aria-expanded": h.value,
						"aria-controls": `${s}-cost-chart`,
						disabled: !h.value && !T.value.length,
						onClick: n[1] ||= (e) => h.value = !h.value
					}, [q(Z, { name: "chart" }), J(F(r.value.costChart), 1)], 8, vb)) : Y("", !0),
					p.value.length ? (U(), W("button", {
						key: 1,
						type: "button",
						disabled: _.value || !w.value.length,
						"aria-busy": _.value,
						onClick: ae
					}, [q(Z, { name: "download" }), J(F(_.value ? r.value.preparingPdf : r.value.exportPdf), 1)], 8, yb)) : Y("", !0),
					K("button", {
						type: "button",
						disabled: !p.value.length,
						onClick: ie
					}, F(r.value.reset), 9, bb)
				])]),
				p.value.length ? (U(), W("p", Sb, F(r.value.pricesHint), 1)) : (U(), W("p", xb, F(r.value.noTariffs), 1)),
				m.value ? (U(), W("p", {
					key: 2,
					id: `${s}-limit`,
					class: "hint",
					role: "status"
				}, F(r.value.tariffLimit(L(4))), 9, Cb)) : Y("", !0),
				L(x) !== "local" && L(x) !== "ready" ? (U(), W("div", wb, [K("p", {
					class: de(S.value ? "error" : "hint"),
					role: S.value ? "alert" : "status"
				}, F(r.value.storage[L(x)]), 11, Tb), S.value ? (U(), W("div", Eb, [K("button", {
					type: "button",
					onClick: n[2] ||= (...e) => L(b).retry && L(b).retry(...e)
				}, F(L(x) === "conflict" ? r.value.keepDraft : r.value.retry), 1), L(x) === "conflict" ? (U(), W("button", {
					key: 0,
					type: "button",
					onClick: n[3] ||= (...e) => L(b).acceptStored && L(b).acceptStored(...e)
				}, F(r.value.loadStored), 1)) : Y("", !0)])) : Y("", !0)])) : Y("", !0),
				v.value ? (U(), W("p", Db, F(r.value[v.value]), 1)) : Y("", !0)
			]),
			_.value ? (U(), W("div", {
				key: 0,
				ref_key: "printContent",
				ref: g,
				hidden: ""
			}, [q(ib, {
				language: e.language,
				"annual-consumption": E.value,
				tariffs: w.value,
				"incomplete-count": p.value.length - w.value.length
			}, null, 8, [
				"language",
				"annual-consumption",
				"tariffs",
				"incomplete-count"
			])], 512)) : Y("", !0),
			p.value.length ? R((U(), W("div", {
				key: 1,
				class: "comparison-chart sax-card",
				id: `${s}-cost-chart`
			}, [h.value && T.value.length ? (U(), G(fy, {
				key: 0,
				language: e.language,
				"annual-consumption": E.value,
				tariffs: T.value
			}, null, 8, [
				"language",
				"annual-consumption",
				"tariffs"
			])) : h.value ? (U(), W("p", kb, F(r.value.noValidTariffs), 1)) : Y("", !0)], 8, Ob)), [[ha, h.value]]) : Y("", !0),
			p.value.length ? (U(), W("div", Ab, [(U(!0), W(H, null, V(C.value, ({ tariff: e, name: t, result: n }) => (U(), W("article", {
				key: e.id,
				class: "tariff sax-card",
				"aria-labelledby": `${e.id}-heading`
			}, [
				K("div", Mb, [K("h2", {
					class: "card-heading",
					id: `${e.id}-heading`
				}, [q(Z, {
					name: "tariff",
					badge: ""
				}), J(F(t), 1)], 8, Nb), K("button", {
					type: "button",
					onClick: (t) => re(e)
				}, F(r.value.removeTariff), 9, Pb)]),
				K("div", Fb, [
					K("div", Ib, [K("label", { for: `${e.id}-name` }, F(r.value.name), 9, Lb), R(K("input", {
						id: `${e.id}-name`,
						"onUpdate:modelValue": (t) => e.name = t
					}, null, 8, Rb), [[to, e.name]])]),
					K("div", zb, [K("label", { for: `${e.id}-type` }, F(r.value.type), 9, Bb), R(K("select", {
						id: `${e.id}-type`,
						"onUpdate:modelValue": (t) => e.type = t,
						onChange: (t) => ne(e)
					}, [K("option", Hb, F(r.value.fixed), 1), K("option", Ub, F(r.value.timeOfUse), 1)], 40, Vb), [[ao, e.type]])]),
					(U(), W(H, null, V(A, (t) => (U(), W(H, { key: t }, [q(ky, {
						id: `${e.id}-${t}`,
						modelValue: e[t],
						"onUpdate:modelValue": (n) => e[t] = n,
						label: t === "price" && e.type === "time-of-use" ? r.value.standardPrice : r.value[t],
						error: n.valid ? void 0 : M(n.errors[t])
					}, null, 8, [
						"id",
						"modelValue",
						"onUpdate:modelValue",
						"label",
						"error"
					]), t === "baseFee" ? (U(), W("div", Wb, [K("label", { for: `${e.id}-base-fee-period` }, F(r.value.baseFeePeriod), 9, Gb), R(K("select", {
						id: `${e.id}-base-fee-period`,
						"onUpdate:modelValue": (t) => e.baseFeePeriod = t
					}, [K("option", qb, F(r.value.monthly), 1), K("option", Jb, F(r.value.yearly), 1)], 8, Kb), [[ao, e.baseFeePeriod]])])) : Y("", !0)], 64))), 64))
				]),
				e.type === "time-of-use" ? (U(), W(H, { key: 0 }, [
					K("p", Yb, F(r.value.windowsHint), 1),
					(U(!0), W(H, null, V(e.windows, (t, i) => (U(), W("fieldset", {
						key: t.id,
						class: "window"
					}, [K("legend", null, F(r.value.window) + " " + F(i + 1), 1), K("div", Xb, [K("div", Zb, [(U(), W(H, null, V(j, (e) => q(ky, {
						id: `${t.id}-${e}`,
						key: e,
						modelValue: t[e],
						"onUpdate:modelValue": (n) => t[e] = n,
						label: r.value[e],
						time: e === "start" || e === "end",
						error: n.valid ? void 0 : M(n.errors.windowFields[i]?.[e])
					}, null, 8, [
						"id",
						"modelValue",
						"onUpdate:modelValue",
						"label",
						"time",
						"error"
					])), 64))]), K("div", Qb, [K("button", {
						type: "button",
						"aria-label": r.value.copyWindow,
						onClick: (n) => te(e, {
							index: i + 1,
							source: t
						})
					}, F(r.value.copy), 9, $b), K("button", {
						type: "button",
						"aria-label": r.value.removeWindow,
						onClick: (t) => P(e, i)
					}, F(r.value.remove), 9, ex)])])]))), 128)),
					!n.valid && n.errors.windows ? (U(), W("p", tx, F(r.value.errors[n.errors.windows]), 1)) : Y("", !0),
					K("button", {
						id: `${e.id}-add-window`,
						type: "button",
						onClick: (t) => te(e)
					}, F(r.value.addWindow), 9, nx)
				], 64)) : Y("", !0)
			], 8, jb))), 128))])) : Y("", !0),
			p.value.length ? (U(), W("div", {
				key: 3,
				class: "comparison sax-card",
				role: "region",
				"aria-labelledby": `${s}-results`,
				tabindex: "0"
			}, [K("table", null, [
				K("caption", { id: `${s}-results` }, [K("span", ax, [q(Z, {
					name: "balance",
					badge: ""
				}), J(F(r.value.comparison), 1)])], 8, ix),
				K("thead", null, [K("tr", null, [K("th", ox, F(r.value.costItem), 1), (U(!0), W(H, null, V(C.value, ({ tariff: e, name: t, result: n }) => (U(), W("th", {
					key: e.id,
					scope: "col"
				}, [J(F(t) + " ", 1), n.valid ? Y("", !0) : (U(), W("small", sx, F(r.value.incomplete), 1))]))), 128))])]),
				K("tbody", null, [(U(), W(H, null, V(k, (e) => K("tr", {
					key: e,
					class: de({ total: e === "firstYearCost" || e === "annualCost" })
				}, [K("th", cx, F(r.value[e]), 1), (U(!0), W(H, null, V(C.value, ({ tariff: t, result: n }) => (U(), W("td", { key: t.id }, [n.valid ? e === "standardShare" ? (U(), W(H, { key: 1 }, [J(F(t.type === "fixed" ? "—" : o.value.format(n.standardShare / 100)), 1)], 64)) : e === "firstYearBonus" ? (U(), W(H, { key: 2 }, [J(F(a.value.format(n.bonus ? -n.bonus : 0)), 1)], 64)) : (U(), W(H, { key: 3 }, [J(F(a.value.format(n[e])), 1)], 64)) : (U(), W(H, { key: 0 }, [J("—")], 64))]))), 128))], 2)), 64))])
			])], 8, rx)) : Y("", !0)
		], 512));
	}
}), [["styles", [".tariff-comparison-view[data-v-b9cab781]{grid-template-columns:minmax(0,1fr);gap:16px;margin-top:12px;display:grid}.comparison-tools[data-v-b9cab781]{gap:10px;display:grid}.comparison-tools[data-v-b9cab781],.comparison-chart[data-v-b9cab781],.comparison[data-v-b9cab781]{padding:16px}.toolbar button[data-v-b9cab781]{justify-content:center;align-items:center;gap:7px;display:inline-flex}.toolbar .dashboard-icon[data-v-b9cab781]{width:18px;height:18px}.storage[data-v-b9cab781]{gap:4px;display:grid}.toolbar[data-v-b9cab781],.actions[data-v-b9cab781],.card-header[data-v-b9cab781]{flex-wrap:wrap;align-items:start;gap:8px;display:flex}.toolbar[data-v-b9cab781]{justify-content:space-between;align-items:end;gap:12px}.toolbar[data-v-b9cab781]:has(.error){align-items:start}.tariffs[data-v-b9cab781],.fields[data-v-b9cab781]{grid-template-columns:repeat(auto-fit,minmax(min(100%,24rem),1fr));align-items:start;gap:12px;display:grid}.fields[data-v-b9cab781]{grid-template-columns:repeat(2,minmax(0,1fr))}.card-header[data-v-b9cab781]{justify-content:space-between;align-items:center}.card-header h2[data-v-b9cab781]{overflow-wrap:anywhere;margin:0}.tariff[data-v-b9cab781],.window[data-v-b9cab781]{gap:12px;min-width:0;margin:0;display:grid}.tariff[data-v-b9cab781]{padding:16px;container:comparison-tariff/inline-size}.window[data-v-b9cab781]{border:1px solid var(--divider-color,#ddd);border-radius:10px;padding:2px 8px 8px}.window-row[data-v-b9cab781]{gap:6px;display:grid}.window-fields[data-v-b9cab781],.window-actions[data-v-b9cab781]{gap:6px}@supports (grid-template-rows:subgrid){.window-fields[data-v-b9cab781]>.field{grid-template-rows:subgrid;grid-row:span 3}}.window-fields[data-v-b9cab781] input{padding-inline:6px}.window-actions button[data-v-b9cab781]{padding-inline:8px}.tariff button[data-v-b9cab781]{justify-self:start}.field[data-v-b9cab781]{gap:4px;min-width:0;display:grid}.field label[data-v-b9cab781],[data-v-b9cab781] .field label,legend[data-v-b9cab781]{font-weight:500}.consumption[data-v-b9cab781]{flex:0 220px}input[data-v-b9cab781],[data-v-b9cab781] .field input,select[data-v-b9cab781],button[data-v-b9cab781]{border:1px solid var(--divider-color,#aaa);max-width:100%;min-height:44px;color:inherit;background:var(--card-background-color,#fff);font:inherit;border-radius:6px;padding:6px 10px}input[data-v-b9cab781],[data-v-b9cab781] .field input,select[data-v-b9cab781]{border-color:var(--input-idle-line-color,var(--secondary-text-color,#666));width:100%;min-width:0}button[data-v-b9cab781]{cursor:pointer}button.primary[data-v-b9cab781]{border-color:var(--primary-color,#03a9f4);background:var(--primary-color,#03a9f4);color:var(--text-primary-color,#fff);font-weight:600}button[data-v-b9cab781]:disabled{cursor:default;opacity:.6}.hint[data-v-b9cab781],.error[data-v-b9cab781],[data-v-b9cab781] .field .error{margin:0;line-height:1.5}.hint[data-v-b9cab781],small[data-v-b9cab781]{color:var(--secondary-text-color,#666)}.error[data-v-b9cab781],[data-v-b9cab781] .field .error{color:var(--error-color,#a23a2d)}.comparison[data-v-b9cab781]{max-width:100%;overflow-x:auto}table[data-v-b9cab781]{border-collapse:collapse;font-variant-numeric:tabular-nums;width:100%}caption[data-v-b9cab781]{text-align:start;padding:0 0 8px;font-size:18px;font-weight:500}th[data-v-b9cab781],td[data-v-b9cab781]{border-bottom:1px solid var(--divider-color,#ddd);text-align:end;padding:8px 12px}th[data-v-b9cab781]:first-child{text-align:start;min-width:8rem}thead th[data-v-b9cab781]{min-width:8rem}td[data-v-b9cab781]{white-space:nowrap}small[data-v-b9cab781]{font-weight:400;display:block}.total[data-v-b9cab781]{background:var(--secondary-background-color,#f4f4f4);font-weight:600}@container comparison-tariff (width>=26rem){.window-fields[data-v-b9cab781]{grid-template-columns:repeat(4,minmax(0,1fr))}}@container comparison-tariff (width>=35rem){.window-row[data-v-b9cab781]{grid-template-columns:minmax(0,1fr) auto;align-items:end}}@container sax-content (width<=430px){.fields[data-v-b9cab781]:not(.window-fields){grid-template-columns:minmax(0,1fr)}th[data-v-b9cab781],td[data-v-b9cab781]{padding-inline:8px}thead th[data-v-b9cab781]{min-width:5.5rem}th[data-v-b9cab781]:first-child{min-width:8.5rem}}"]], ["__scopeId", "data-v-b9cab781"]]), ux = { class: "savings-view" }, dx = { class: "status-layout" }, fx = { "aria-live": "polite" }, px = {
	key: 0,
	class: "status-caption savings-selected-dates"
}, mx = {
	key: 1,
	role: "status"
}, hx = {
	key: 2,
	role: "alert"
}, gx = { key: 3 }, _x = ["aria-label"], vx = ["aria-pressed", "onClick"], yx = { class: "savings-overview status-stack" }, bx = ["aria-labelledby"], xx = ["id"], Sx = ["aria-labelledby"], Cx = ["id"], wx = {
	key: 0,
	class: "savings-progress"
}, Tx = ["id"], Ex = { class: "savings-large" }, Dx = [
	"role",
	"aria-labelledby",
	"aria-valuemin",
	"aria-valuemax",
	"aria-valuenow"
], Ox = {
	key: 1,
	class: "savings-rows"
}, kx = { key: 0 }, Ax = { key: 1 }, jx = { key: 2 }, Mx = { key: 3 }, Nx = { class: "sax-card savings-card savings-explanation" }, Px = ["aria-labelledby"], Fx = ["id"], Ix = ["for"], Lx = ["id", "max"], Rx = ["for"], zx = ["id", "min"], Bx = { type: "submit" }, Vx = ["disabled"], Hx = ["id"], Ux = { class: "savings-chart-hint" }, Wx = [
	"viewBox",
	"aria-labelledby",
	"aria-describedby"
], Gx = ["id"], Kx = [
	"x1",
	"x2",
	"y1",
	"y2"
], qx = ["x"], Jx = ["x"], Yx = ["x"], Xx = ["x"], Zx = [
	"x",
	"y",
	"width",
	"height"
], Qx = { class: "savings-chart-table" }, $x = { class: "savings-table-scroll" }, eS = { class: "savings-table" }, tS = {
	key: 1,
	class: "savings-empty"
}, nS = {
	key: 1,
	class: "sax-card savings-card savings-status",
	role: "status"
}, rS = /*#__PURE__*/ Eo(/* @__PURE__ */ B({
	__name: "SavingsView",
	props: {
		hass: { type: Object },
		entryId: { type: String }
	},
	setup(e) {
		let t = e, n = In(Ss), r = qn(), i = X(() => n?.language.value === "de"), a = X(() => i.value ? {
			loading: "Die Statistik wird geladen …",
			unavailable: "Nicht verfügbar",
			unknown: "Unbekannt",
			payback: "Amortisation",
			investment: "Für die Amortisationswerte bitte die Investitionskosten unter „Geräte & Dienste → SAX Power Home → Konfigurieren → Wirtschaftlichkeit“ hinterlegen.",
			prior: "Bereits vor Bilanzbeginn berücksichtigt",
			net: "Netto-Ersparnis",
			started: "Bilanzbeginn",
			periods: "Kalenderwerte",
			day: "Heute bisher",
			week: "Diese Woche bisher",
			month: "Dieser Monat bisher",
			year: "Dieses Jahr bisher",
			from: "Von",
			to: "Bis",
			range: "Freier Zeitraum",
			apply: "Zeitraum anzeigen",
			refresh: "Aktualisieren",
			chart: "Verlauf im gewählten Zeitraum",
			table: "Werte als Tabelle",
			noData: "Für diesen Zeitraum sind keine Recorder-Daten vorhanden.",
			noChartData: "Für das Diagramm liegen noch keine zusammengefassten Recorder-Daten vor.",
			chartHint: "Die Balken basieren auf zusammengefassten Stundenwerten. Der Zeitraumwert kann bereits neuere Fünf-Minuten-Daten enthalten.",
			noRecorder: "Die Recorder-Statistik ist derzeit nicht verfügbar.",
			failed: "Die Statistik konnte nicht geladen werden. Bitte erneut versuchen.",
			invalid: "Bitte ein gültiges Anfangs- und Enddatum wählen. Das Ende darf nicht vor dem Anfang liegen.",
			explain: "Hinweise zur Berechnung und Datenbasis",
			netHint: "Grundlage sind vermiedene Netzbezugskosten minus Netzladekosten und entgangene Einspeisevergütung. Spätere Kosten reduzieren das aktuelle Ergebnis; Mehrkosten erscheinen als negativer Wert.",
			calendarHint: "Kalenderwerte stammen aus der Recorder-Langzeitstatistik der Netto-Ersparnis. Bei aktualisierten Installationen kann diese Aufzeichnung jünger als der angezeigte Bilanzbeginn sein.",
			rangeHint: "Für freie Zeiträume fließen nur Daten seit Beginn dieser Recorder-Aufzeichnung ein. Eine frühere Auswahl erfindet keine Werte. Fehlt die Historie oder ist die Ergebnis-Entität vom Recorder ausgeschlossen, bleiben Wert und Diagramm unbekannt beziehungsweise leer. Bei einem manuellen Bilanzneustart innerhalb der Auswahl kann der Recorder signierte Änderungen vor und nach dem Neustart zusammenfassen. Der Vorlaufbetrag verändert diese Zeitraumwerte nicht.",
			disabled: "Die Wirtschaftlichkeitsberechnung ist deaktiviert. Bitte unter „Geräte & Dienste → SAX Power Home → Konfigurieren → Wirtschaftlichkeit“ konfigurieren.",
			price_unavailable: "Der Strompreis ist derzeit nicht verfügbar. Aktuelle Zeitraumwerte können unvollständig sein.",
			origin_unavailable: "Die Herkunft der Ladeenergie ist derzeit nicht bestimmbar.",
			partial_price_coverage: "Für einen Teil der Energie fehlte heute ein Preis. Das Ergebnis kann unvollständig sein.",
			missing: "Die Wirtschaftlichkeitsdaten sind momentan nicht verfügbar."
		} : {
			loading: "Loading statistics …",
			unavailable: "Unavailable",
			unknown: "Unknown",
			payback: "Payback",
			investment: "To show payback values, enter the investment cost under Devices & services → SAX Power Home → Configure → Economics.",
			prior: "Already accounted for before accounting started",
			net: "Net savings",
			started: "Accounting started",
			periods: "Calendar values",
			day: "Today so far",
			week: "This week so far",
			month: "This month so far",
			year: "This year so far",
			from: "From",
			to: "To",
			range: "Custom period",
			apply: "Show period",
			refresh: "Refresh",
			chart: "Changes in the selected period",
			table: "Show values as a table",
			noData: "There are no Recorder data for this period.",
			noChartData: "There are no aggregated Recorder data for the chart yet.",
			chartHint: "The bars use aggregated hourly values. The period value may already include more recent five-minute data.",
			noRecorder: "Recorder statistics are currently unavailable.",
			failed: "Statistics could not be loaded. Please try again.",
			invalid: "Please choose valid start and end dates. The end must not precede the start.",
			explain: "Calculation and data sources",
			netHint: "Net savings are avoided grid import costs minus grid charging costs and forgone feed-in remuneration. Later costs reduce the current result; additional costs appear as negative values.",
			calendarHint: "Calendar values come from the long-term Recorder statistics for net savings. After an upgrade, this history may start later than the displayed accounting start.",
			rangeHint: "Custom periods only include data since this Recorder history began. Choosing an earlier date does not invent values. If history is missing or the result entity is excluded from Recorder, the value and chart remain unknown or empty. A manual accounting restart within the selection may combine signed changes before and after the restart. The prior result does not alter these period values.",
			disabled: "The economics calculation is disabled. Configure it under Devices & services → SAX Power Home → Configure → Economics.",
			price_unavailable: "The electricity price is currently unavailable. Current period values may be incomplete.",
			origin_unavailable: "The origin of the charging energy cannot currently be determined.",
			partial_price_coverage: "A price was missing for some of today's energy. The result may be incomplete.",
			missing: "Economics data are currently unavailable."
		}), o = X(() => n?.entity("binary_sensor", "economics_investment_configured")), s = X(() => n?.entity("sensor", "economics_amortization_progress")), c = X(() => n?.entity("sensor", "economics_remaining_to_payback")), l = X(() => n?.entity("sensor", "economics_roi")), u = X(() => n?.entity("sensor", "economics_net_savings")), d = X(() => n?.entity("sensor", "economics_status")), f = X(() => s.value?.available ? Q(s.value.state?.state) : null), p = X(() => f.value === null ? null : Math.max(0, Math.min(100, f.value))), m = (e) => {
			let n = gs(e, t.hass);
			return n === null ? a.value.unavailable : `${n} €`;
		}, h = (e) => _s(e, t.hass) ?? a.value.unavailable, g = (e) => _s(`${e}T12:00:00Z`, t.hass, {
			dateStyle: "medium",
			timeZone: "UTC"
		}) ?? e, _ = X(() => {
			let e = d.value?.available ? d.value.state?.state : void 0;
			return e === "active" || e === "storage_error" ? null : e === "disabled" || e === "price_unavailable" || e === "origin_unavailable" || e === "partial_price_coverage" ? a.value[e] : a.value.missing;
		}), v = bs(() => t.hass, () => t.entryId, () => u.value?.metadata.entity_id), y = /* @__PURE__ */ I(""), b = /* @__PURE__ */ I(""), x = null;
		z(v.data, (e) => {
			e && ((!y.value && !b.value || y.value === x?.start && b.value === x?.end) && (y.value = e.selected.start_date, b.value = e.selected.end_date), x = {
				start: e.selected.start_date,
				end: e.selected.end_date
			});
		}), z(() => t.entryId, () => {
			y.value = "", b.value = "", x = null;
		});
		let S = X(() => v.error.value === "invalid" ? a.value.invalid : v.error.value === "failed" ? a.value.failed : v.error.value === "unavailable" || v.data.value?.status === "recorder_unavailable" ? a.value.noRecorder : null), C = /* @__PURE__ */ I("day"), w = X(() => i.value ? {
			day: "Heute",
			week: "Woche",
			month: "Monat",
			year: "Jahr",
			custom: "Zeitraum"
		} : {
			day: "Today",
			week: "Week",
			month: "Month",
			year: "Year",
			custom: "Custom"
		}), T = X(() => {
			let e = v.data.value;
			return e ? C.value === "custom" ? e.selected.change : e.periods[C.value].change : null;
		}), E = X(() => {
			let e = v.data.value;
			if (!e) return "";
			if (C.value === "custom") {
				let { start_date: t, end_date: n } = e.selected;
				return t === n ? g(t) : g(t) + " – " + g(n);
			}
			if (C.value === "day") return g(e.today);
			let n = _s(e.periods[C.value].start, t.hass, { dateStyle: "medium" });
			if (!n) return a.value[C.value];
			let r = g(e.today);
			return n === r ? r : n + " – " + r;
		}), D = X(() => v.data.value?.selected.buckets ?? []), O = /* @__PURE__ */ I(null), k = /* @__PURE__ */ I(720);
		z(O, (e, t, n) => {
			if (!e) return;
			let r = (e) => {
				Number.isFinite(e) && e > 0 && (k.value = e);
			};
			if (r(e.getBoundingClientRect().width), typeof ResizeObserver > "u") return;
			let i = new ResizeObserver((e) => {
				for (let t of e) r(t.contentRect.width);
			});
			i.observe(e), n(() => i.disconnect());
		});
		let A = X(() => {
			let e = D.value.map((e) => Q(e.change)), n = Math.max(0, ...e.map((e) => e ?? 0)), r = Math.min(0, ...e.map((e) => e ?? 0)), i = n - r || 1, a = (e) => 20 + (n - e) / i * 180, o = v.data.value?.selected, s = Date.parse(o?.start ?? ""), c = Date.parse(o?.end ?? ""), l = c - s, u = gs(n, t.hass) ?? "", d = gs(r, t.hass) ?? "", f = Math.max(56, Math.max(u.length, d.length) * 7.1 + 12), p = k.value - 24, m = Math.max(1, p - f), g = (e) => f + Math.max(0, Math.min(1, (Date.parse(e) - s) / l)) * m;
			return {
				zero: a(0),
				high: n,
				low: r,
				highLabel: u,
				lowLabel: d,
				left: f,
				right: p,
				start: o?.start ?? "",
				end: Number.isFinite(c) ? (/* @__PURE__ */ new Date(c - 1)).toISOString() : "",
				bars: D.value.map((t, n) => {
					let r = g(t.end) - g(t.start);
					return {
						...t,
						value: e[n],
						x: g(t.start) + Math.min(2, r / 8),
						y: e[n] === null ? a(0) : a(Math.max(0, e[n])),
						height: e[n] === null ? 0 : Math.abs(a(e[n]) - a(0)),
						width: Math.max(0, r - Math.min(4, r / 4)),
						label: h(t.start)
					};
				})
			};
		}), j = X(() => D.value.some((e) => Q(e.change) !== null)), M = (e) => _s(e, t.hass, v.data.value?.selected.period === "hour" ? { timeStyle: "short" } : v.data.value?.selected.period === "month" ? {
			month: "short",
			year: "numeric"
		} : {
			day: "2-digit",
			month: "short"
		}) ?? e;
		return (t, g) => (U(), W("div", ux, [
			K("div", dx, [u.value ? (U(), G(hl, {
				key: 0,
				icon: "balance",
				title: a.value.net
			}, {
				facts: Nn(() => [K("div", {
					class: "savings-periods",
					role: "group",
					"aria-label": a.value.periods
				}, [(U(!0), W(H, null, V(w.value, (e, t) => (U(), W("button", {
					key: t,
					type: "button",
					"aria-pressed": C.value === t,
					onClick: (e) => C.value = t
				}, F(e), 9, vx))), 128))], 8, _x)]),
				default: Nn(() => [K("div", fx, [
					q(vl, {
						class: de(["status-metric", { "savings-negative": T.value !== null && T.value < 0 }]),
						value: L(v).loading.value ? "…" : (T.value !== null && T.value > 0 ? "+" : "") + m(T.value)
					}, null, 8, ["class", "value"]),
					E.value ? (U(), W("div", px, [q(Z, { name: "calendar" }), J(F(E.value), 1)])) : Y("", !0),
					L(v).loading.value ? (U(), W("p", mx, F(a.value.loading), 1)) : S.value ? (U(), W("p", hx, F(S.value), 1)) : T.value === null ? (U(), W("p", gx, F(a.value.noData), 1)) : Y("", !0)
				])]),
				_: 1
			}, 8, ["title"])) : Y("", !0), K("div", yx, [o.value?.available && o.value.state?.state === "off" ? (U(), W("section", {
				key: 0,
				class: "sax-card savings-card savings-payback",
				"aria-labelledby": `${L(r)}-investment`
			}, [K("h2", {
				class: "card-heading",
				id: `${L(r)}-investment`
			}, [q(Z, {
				name: "savings",
				badge: ""
			}), J(F(a.value.payback), 1)], 8, xx), K("p", null, F(a.value.investment), 1)], 8, bx)) : o.value?.available && o.value.state?.state === "on" && (s.value || c.value || l.value || u.value || d.value) ? (U(), W("section", {
				key: 1,
				class: "sax-card savings-card savings-payback",
				"aria-labelledby": `${L(r)}-payback`
			}, [
				K("h2", {
					class: "card-heading",
					id: `${L(r)}-payback`
				}, [q(Z, {
					name: "savings",
					badge: ""
				}), J(F(a.value.payback), 1)], 8, Cx),
				s.value ? (U(), W("div", wx, [
					K("h3", {
						class: "savings-sr-only",
						id: `${L(r)}-progress`
					}, F(s.value.name), 9, Tx),
					K("p", Ex, F(f.value === null ? a.value.unavailable : `${L(gs)(f.value, e.hass)} %`), 1),
					K("div", {
						class: "savings-progress__track",
						role: p.value === null ? void 0 : "meter",
						"aria-labelledby": `${L(r)}-progress`,
						"aria-valuemin": p.value === null ? void 0 : 0,
						"aria-valuemax": p.value === null ? void 0 : 100,
						"aria-valuenow": p.value ?? void 0
					}, [p.value === null ? Y("", !0) : (U(), W("span", {
						key: 0,
						style: oe({ width: `${p.value}%` })
					}, null, 4))], 8, Dx)
				])) : Y("", !0),
				c.value || l.value || u.value || d.value ? (U(), W("dl", Ox, [
					c.value ? (U(), W("div", kx, [K("dt", null, F(c.value.name), 1), K("dd", null, F(m(c.value.available ? c.value.state?.state : null)), 1)])) : Y("", !0),
					l.value ? (U(), W("div", Ax, [K("dt", null, F(a.value.prior), 1), K("dd", null, F(m(l.value.available ? l.value.state?.attributes.prior_result_eur ?? l.value.state?.attributes.prior_result_eur_formatted : null)), 1)])) : Y("", !0),
					u.value ? (U(), W("div", jx, [K("dt", null, F(i.value ? "Netto seit Bilanzbeginn" : "Net since accounting started"), 1), K("dd", null, F(m(u.value.available ? u.value.state?.state : null)), 1)])) : Y("", !0),
					d.value ? (U(), W("div", Mx, [K("dt", null, F(a.value.started), 1), K("dd", null, F(h(d.value.available ? d.value.state?.attributes.economics_started_at : null)), 1)])) : Y("", !0)
				])) : Y("", !0)
			], 8, Sx)) : Y("", !0), K("details", Nx, [
				K("summary", null, F(a.value.explain), 1),
				K("p", null, F(a.value.netHint), 1),
				K("p", null, F(a.value.calendarHint), 1),
				K("p", null, F(a.value.rangeHint), 1)
			])])]),
			u.value ? R((U(), W("section", {
				key: 0,
				class: "sax-card savings-card savings-range",
				"aria-labelledby": `${L(r)}-range`
			}, [
				K("h2", {
					class: "card-heading",
					id: `${L(r)}-range`
				}, [q(Z, {
					name: "chart",
					badge: ""
				}), J(F(a.value.range), 1)], 8, Fx),
				K("form", {
					class: "savings-dates",
					onSubmit: g[3] ||= po((e) => L(v).select(y.value, b.value), ["prevent"])
				}, [
					K("label", { for: `${L(r)}-from` }, [J(F(a.value.from), 1), R(K("input", {
						id: `${L(r)}-from`,
						"onUpdate:modelValue": g[0] ||= (e) => y.value = e,
						type: "date",
						required: "",
						max: b.value || void 0
					}, null, 8, Lx), [[to, y.value]])], 8, Ix),
					K("label", { for: `${L(r)}-to` }, [J(F(a.value.to), 1), R(K("input", {
						id: `${L(r)}-to`,
						"onUpdate:modelValue": g[1] ||= (e) => b.value = e,
						type: "date",
						required: "",
						min: y.value || void 0
					}, null, 8, zx), [[to, b.value]])], 8, Rx),
					K("button", Bx, F(a.value.apply), 1),
					K("button", {
						type: "button",
						disabled: L(v).loading.value,
						onClick: g[2] ||= (...e) => L(v).refresh && L(v).refresh(...e)
					}, F(a.value.refresh), 9, Vx)
				], 32),
				L(v).data.value ? (U(), W(H, { key: 0 }, [
					K("h3", { id: `${L(r)}-chart` }, F(a.value.chart), 9, Hx),
					K("p", Ux, F(a.value.chartHint), 1),
					j.value ? (U(), W(H, { key: 0 }, [(U(), W("svg", {
						ref_key: "chartElement",
						ref: O,
						class: "savings-chart",
						viewBox: `0 0 ${k.value} 240`,
						role: "img",
						"aria-labelledby": `${L(r)}-chart`,
						"aria-describedby": `${L(r)}-chart-description`
					}, [
						K("desc", { id: `${L(r)}-chart-description` }, F(a.value.net) + ": " + F(m(L(v).data.value.selected.change)) + ". " + F(a.value.table) + ". ", 9, Gx),
						K("line", {
							x1: A.value.left - 2,
							x2: A.value.right + 2,
							y1: A.value.zero,
							y2: A.value.zero,
							class: "savings-chart__axis"
						}, null, 8, Kx),
						K("text", {
							x: A.value.left - 8,
							y: "24",
							"text-anchor": "end"
						}, F(A.value.highLabel), 9, qx),
						K("text", {
							x: A.value.left - 8,
							y: "204",
							"text-anchor": "end"
						}, F(A.value.lowLabel), 9, Jx),
						g[4] ||= K("text", {
							x: "10",
							y: "226"
						}, "EUR", -1),
						D.value.length ? (U(), W("text", {
							key: 0,
							x: A.value.left,
							y: "226"
						}, F(M(A.value.start)), 9, Yx)) : Y("", !0),
						D.value.length > 1 ? (U(), W("text", {
							key: 1,
							x: A.value.right,
							y: "226",
							"text-anchor": "end"
						}, F(M(A.value.end)), 9, Xx)) : Y("", !0),
						(U(!0), W(H, null, V(A.value.bars, (e, t) => (U(), W("rect", {
							key: t,
							x: e.x,
							y: e.y,
							width: e.width,
							height: e.height,
							class: de(["savings-chart__bar", { "savings-chart__bar--negative": (e.value ?? 0) < 0 }])
						}, [K("title", null, F(e.label) + ": " + F(m(e.value)), 1)], 10, Zx))), 128))
					], 8, Wx)), K("details", Qx, [K("summary", null, F(a.value.table), 1), K("div", $x, [K("table", eS, [K("thead", null, [K("tr", null, [
						K("th", null, F(a.value.from), 1),
						K("th", null, F(a.value.to), 1),
						K("th", null, F(a.value.net), 1)
					])]), K("tbody", null, [(U(!0), W(H, null, V(A.value.bars, (e, t) => (U(), W("tr", { key: t }, [
						K("td", null, F(e.label), 1),
						K("td", null, F(h(e.end)), 1),
						K("td", null, F(m(e.value)), 1)
					]))), 128))])])])])], 64)) : Y("", !0),
					!j.value && L(v).data.value.selected.change !== null ? (U(), W("p", tS, F(a.value.noChartData), 1)) : Y("", !0)
				], 64)) : Y("", !0)
			], 8, Px)), [[ha, C.value === "custom"]]) : Y("", !0),
			_.value && L(n)?.ready.value ? (U(), W("p", nS, F(_.value), 1)) : Y("", !0)
		]));
	}
}), [["styles", [".savings-view{grid-template-columns:minmax(0,1fr);gap:16px;min-width:0;display:grid}.savings-sr-only{clip-path:inset(50%);width:1px;height:1px;position:absolute;overflow:hidden}.savings-negative{color:var(--error-color,#b53525)}.savings-card.savings-explanation{padding:10px 18px}.savings-periods{flex-wrap:wrap;gap:3px;width:100%;display:flex}.savings-periods button{min-width:44px;min-height:44px;color:inherit;cursor:pointer;font:inherit;background:0 0;border:0;border-radius:10px;flex:auto;padding:6px;font-weight:550}.savings-periods button:hover{background:var(--sax-surface)}.savings-periods button[aria-pressed=true]{color:#fff;background:#006e5c}@container status (width<=380px){.status-card--balance .status-card__facts{padding:9px}.savings-periods button{padding:3px;font-size:14px}}.savings-card{min-width:0;color:var(--primary-text-color,#212121);padding:24px}.savings-card h2{margin:0 0 20px;font-size:18px;font-weight:500;line-height:1.5}.savings-card h3{margin:20px 0 8px;font-size:16px;font-weight:500}.savings-card p{overflow-wrap:anywhere;line-height:1.6}.savings-card p:last-child{margin-bottom:0}.savings-large{font-variant-numeric:tabular-nums;margin:0 0 12px;font-size:28px;font-weight:500}.savings-progress__track{background:var(--divider-color,#e0e0e0);border-radius:8px;height:16px;overflow:hidden}.savings-progress__track span{background:var(--sax-green,var(--primary-color,#006e5c));height:100%;display:block}.savings-rows{margin:20px 0 0}.savings-rows>div{border-bottom:1px solid var(--divider-color,#e0e0e0);justify-content:space-between;gap:16px;padding:12px 0;line-height:1.5;display:flex}.savings-rows>div:last-child{border-bottom:0;padding-bottom:0}.savings-rows dd{text-align:right;font-variant-numeric:tabular-nums;margin:0}.savings-table-scroll{overflow-x:auto}.savings-table{border-collapse:collapse;font-variant-numeric:tabular-nums;width:100%;line-height:1.5}.savings-table th,.savings-table td{text-align:left;border-bottom:1px solid var(--divider-color,#e0e0e0);padding:10px 8px}.savings-table th:last-child,.savings-table td:last-child{text-align:right}.savings-dates{flex-wrap:wrap;align-items:end;gap:16px;display:flex}.savings-dates label{flex:180px;gap:8px;min-width:0;display:grid}.savings-dates input,.savings-dates button{box-sizing:border-box;font:inherit;border:1px solid var(--divider-color,#bdbdbd);background:var(--ha-card-background,var(--card-background-color,#fff));min-height:44px;color:var(--primary-text-color,#212121);border-radius:6px;padding:10px 12px}.savings-dates input{--lightningcss-light:initial;--lightningcss-dark: ;color-scheme:light dark;width:100%}@media (prefers-color-scheme:dark){.savings-dates input{--lightningcss-light: ;--lightningcss-dark:initial}}.savings-dates button{cursor:pointer;color:var(--primary-color,#0288d1)}.savings-dates button:disabled{opacity:.6;cursor:default}.savings-dates :focus-visible,.savings-card summary:focus-visible{outline:2px solid var(--primary-color,#03a9f4);outline-offset:3px}.savings-selected-dates,.savings-empty{color:var(--secondary-text-color,#666)}.savings-chart{width:100%;height:auto;display:block;overflow:visible}.savings-chart text{fill:var(--secondary-text-color,#666);font-size:12px}.savings-chart__axis{stroke:var(--primary-text-color,#212121);stroke-width:1px}.savings-chart__bar{fill:var(--sax-green,var(--primary-color,#006e5c))}.savings-chart__bar--negative{fill:var(--error-color,#db4437)}.savings-card summary{cursor:pointer;min-height:24px;font-weight:500;line-height:1.6}.savings-chart-table{margin-top:16px}.savings-status{margin:0;line-height:1.6}@container sax-content (width>=860px){.savings-card{padding:18px}.savings-card h2{margin-bottom:12px;font-size:16px}.savings-card h3{margin-top:16px;font-size:14px}.savings-card p{margin-top:10px;line-height:1.5}.savings-progress h3{margin-top:0}.savings-card .savings-large{margin-top:0;margin-bottom:8px;font-size:24px}.savings-rows{margin-top:12px}.savings-rows>div{gap:12px;padding:8px 0}.savings-rows dt{min-width:0}.savings-rows dd{flex-shrink:0;max-width:58%}.savings-table th,.savings-table td{padding:7px 8px}.savings-dates{gap:12px}.savings-dates label{flex:0 220px;gap:6px}.savings-range .savings-chart-hint{margin-top:0;margin-bottom:8px}.savings-chart-table{margin-top:12px}}@media (max-width:600px){.savings-card{padding:20px}.savings-rows>div{flex-wrap:wrap;gap:4px 16px}.savings-rows dd{margin-left:auto}}"]]]);
//#endregion
//#region src/pv-forecast.ts
function iS(e) {
	let t = In(Ss), n = X(() => t?.ready.value ?? !0), r = /* @__PURE__ */ Jt(), i = /* @__PURE__ */ I(!1), a = /* @__PURE__ */ I(!1), o = /* @__PURE__ */ I(""), s = /* @__PURE__ */ I(), c = 0, l = !1, u = !1;
	function d(t) {
		return {
			name: (e.language === "de" ? "Dach " : "Roof ") + t,
			kwp: "",
			tilt: 30,
			azimuth: 180,
			efficiency: 90
		};
	}
	function f() {
		let e = r.value;
		o.value = "", a.value = !1, s.value = e?.can_edit && e.external ? {
			internal: e.internal,
			revision: e.revision,
			plant: e.plant ? {
				inverter_kw: e.plant.inverter_kw,
				roofs: e.plant.roofs.map((e) => ({ ...e }))
			} : {
				inverter_kw: null,
				roofs: [d(1)]
			},
			external: { ...e.external }
		} : void 0;
	}
	function p() {
		a.value = !1, o.value !== "conflict" && (o.value = "");
	}
	let m = X(() => {
		let e = s.value, t = r.value;
		return !e || !t ? !1 : e.internal !== t.internal || (e.internal ? JSON.stringify({
			...e.plant,
			inverter_kw: e.plant.inverter_kw === "" ? null : e.plant.inverter_kw
		}) !== JSON.stringify({
			inverter_kw: t.plant?.inverter_kw,
			roofs: t.plant?.roofs
		}) : JSON.stringify(e.external) !== JSON.stringify(t.external));
	});
	async function h(d = !1) {
		if (!n.value || i.value || d && (!r.value?.can_edit || !m.value || o.value === "conflict")) return;
		if (l && !d) {
			u = !0;
			return;
		}
		let g = ++c;
		l = !d, i.value = d;
		let _ = s.value;
		d && p();
		try {
			if (!e.hass.callWS) throw Error();
			let n = await e.hass.callWS({
				type: "sax_power/dashboard/pv_forecast/" + (d ? "save" : "get"),
				entry_id: e.entryId,
				...d && _ && {
					revision: _.revision,
					internal: _.internal,
					..._.internal ? { plant: {
						roofs: _.plant.roofs.map((e) => ({ ...e })),
						inverter_kw: _.plant.inverter_kw === "" ? null : _.plant.inverter_kw
					} } : { external: { ..._.external } }
				}
			});
			if (g !== c) return;
			if (typeof n?.revision != "string" || typeof n.internal != "boolean" || typeof n.can_edit != "boolean") throw Error();
			let i = m.value, s = r.value?.revision !== n.revision;
			r.value = n, d || !n.can_edit || !_ || s && !i ? (f(), a.value = d, (d || s && _) && t?.loadTariff().catch(() => {})) : _.revision === n.revision ? o.value === "load" && (o.value = "") : o.value = "conflict";
		} catch (e) {
			if (g !== c) return;
			let t = e && typeof e == "object" && "code" in e ? String(e.code) : "";
			t === "forbidden" && (r.value = void 0, s.value = void 0), t === "forbidden" || d ? o.value = t || "save" : o.value !== "conflict" && (o.value = "load");
		} finally {
			g === c && (l = i.value = !1, u && (u = !1, h()));
		}
	}
	z([
		n,
		() => e.hass.connection,
		() => e.entryId
	], ([t], n) => {
		c++, l = i.value = u = !1, n && (n[1] !== e.hass.connection || n[2] !== e.entryId) && (r.value = s.value = void 0), t && h();
	}, { immediate: !0 }), z([() => r.value?.revision, () => {
		let n = t?.entity("sensor", "charging_pv_forecast")?.state, i = t?.entity("sensor", "grid_serving_forecast")?.state;
		return [
			n?.attributes.last_successful_update,
			n?.attributes.reading_status,
			n?.attributes.internal_pv,
			n?.attributes.source_entity_id,
			i?.attributes.internal_pv,
			i?.attributes.source_entity_id,
			r.value?.internal ? void 0 : i?.state,
			...(r.value?.internal ? [] : [r.value?.external?.remaining, r.value?.external?.tomorrow]).map((t) => t && e.hass.states[t]?.state)
		].join("|");
	}], ([e], [t]) => {
		r.value && e === t && (i.value ? u = !0 : h());
	});
	let g = window.setInterval(() => {
		document.hidden || h();
	}, 6e4);
	return ur(() => {
		c++, window.clearInterval(g);
	}), {
		current: r,
		draft: s,
		saving: i,
		saved: a,
		error: o,
		ready: n,
		dirty: m,
		request: h,
		newRoof: d,
		reset: f,
		change: p
	};
}
//#endregion
//#region src/components/PvChart.vue?vue&type=script&setup=true&lang.ts
var aS = { class: "sax-card pv-chart" }, oS = { class: "pv-chart-head" }, sS = { class: "card-heading" }, cS = { class: "pv-days" }, lS = ["aria-pressed", "onClick"], uS = { key: 0 }, dS = {
	class: "pv-plot",
	"aria-hidden": "true"
}, fS = { class: "pv-bars" }, pS = ["title"], mS = { class: "pv-axis" }, hS = {
	key: 0,
	class: "pv-peak"
}, gS = { class: "pv-hint" }, _S = /*#__PURE__*/ Eo(/* @__PURE__ */ B({
	__name: "PvChart",
	props: {
		data: { type: Object },
		hass: { type: Object },
		de: { type: Boolean }
	},
	setup(e) {
		let t = e, n = /* @__PURE__ */ I(0), r = X(() => t.data.forecast?.days ?? []), i = X(() => t.de ? ["Heute", "Morgen"] : ["Today", "Tomorrow"]);
		function a(e, n = !1) {
			return _s(new Date(e).toISOString(), t.hass, {
				timeZone: t.data.time_zone,
				hour: "2-digit",
				minute: "2-digit",
				hourCycle: "h23",
				...n && { timeZoneName: "shortOffset" }
			});
		}
		let o = X(() => {
			let e = Date.parse(r.value[n.value]), i = Date.parse(r.value[n.value + 1]), o = i - e, s = (t.data.forecast?.hours ?? []).flatMap((t) => {
				let n = Date.parse(t.start), r = Math.max(e, n), a = Math.min(i, n + 36e5);
				return a <= r ? [] : [{
					left: r,
					right: a,
					kw: t.kw,
					x: 100 * (r - e) / o,
					width: 100 * (a - r) / o
				}];
			}), c = s.reduce((e, t) => (t.kw ?? 0) > (e?.kw ?? 0) ? t : e, null);
			return {
				rows: s,
				peak: c,
				max: Math.max(1, Math.ceil(c?.kw ?? 0)),
				ticks: Array.from({ length: 5 }, (t, n) => a(e + n * o / 4)),
				complete: s.at(-1)?.right === i && s.every((t, n) => t.kw !== null && t.left === (n ? s[n - 1].right : e))
			};
		});
		return (t, r) => (U(), W("section", aS, [
			K("div", oS, [K("h2", sS, [q(Z, { name: "chart" }), J(F(e.de ? "PV-Leistung" : "PV power"), 1)]), K("div", cS, [(U(!0), W(H, null, V(i.value, (e, t) => (U(), W("button", {
				type: "button",
				key: t,
				"aria-pressed": n.value === t,
				onClick: (e) => n.value = t
			}, F(e), 9, lS))), 128))])]),
			o.value.complete ? (U(), W(H, { key: 1 }, [
				K("div", dS, [
					K("span", null, F(o.value.max) + " kW", 1),
					K("span", null, F(L(gs)(o.value.max / 2, e.hass, 1)), 1),
					r[0] ||= K("span", null, "0", -1),
					K("div", fS, [(U(!0), W(H, null, V(o.value.rows, (t) => (U(), W("div", {
						key: t.left,
						title: a(t.left, !0) + " · " + L(gs)(t.kw, e.hass) + " kW",
						style: oe({
							left: t.x + "%",
							width: t.width + "%",
							height: 100 * (t.kw ?? 0) / o.value.max + "%"
						})
					}, null, 12, pS))), 128))]),
					K("div", mS, [(U(!0), W(H, null, V(o.value.ticks, (e, t) => (U(), W("span", { key: t }, F(e), 1))), 128))])
				]),
				o.value.peak ? (U(), W("p", hS, [
					J(F(e.de ? "Höchste Leistung" : "Peak power") + " ", 1),
					K("strong", null, F(L(gs)(o.value.peak.kw, e.hass)) + " kW", 1),
					J(" · " + F(a(o.value.peak.left)) + " – " + F(a(o.value.peak.right)), 1)
				])) : Y("", !0),
				K("details", null, [K("summary", null, F(e.de ? "Stundenwerte" : "Hourly values"), 1), K("table", null, [K("thead", null, [K("tr", null, [
					K("th", null, F(e.de ? "Beginn" : "Start"), 1),
					K("th", null, F(e.de ? "Leistung" : "Power"), 1),
					K("th", null, F(e.de ? "Ertrag" : "Yield"), 1)
				])]), K("tbody", null, [(U(!0), W(H, null, V(o.value.rows, (t) => (U(), W("tr", { key: t.left }, [
					K("td", null, F(a(t.left, !0)), 1),
					K("td", null, F(L(gs)(t.kw, e.hass)) + " kW", 1),
					K("td", null, F(L(gs)((t.kw ?? 0) * (t.right - t.left) / 36e5, e.hass)) + " kWh ", 1)
				]))), 128))])])])
			], 64)) : (U(), W("p", uS, F(e.de ? "Für diesen Tag fehlen Stundenwerte." : "Hourly data is incomplete for this day."), 1)),
			K("p", gS, [
				J(F(e.de ? "Wetterdaten von" : "Weather data by") + " ", 1),
				r[1] ||= K("a", {
					target: "_blank",
					rel: "noopener noreferrer",
					href: "https://open-meteo.com/"
				}, "Open-Meteo", -1),
				r[2] ||= J(" · ", -1),
				r[3] ||= K("a", {
					target: "_blank",
					rel: "noopener noreferrer",
					href: "https://creativecommons.org/licenses/by/4.0/"
				}, "CC BY 4.0", -1)
			])
		]));
	}
}), [["styles", [".pv-chart-head,.pv-days,.pv-axis{align-items:center;display:flex}.pv-chart-head{flex-wrap:wrap;justify-content:space-between;gap:8px}.pv-chart-head h2{margin:0}.pv-days{gap:4px}.pv-chart .pv-days button[aria-pressed=true]{color:var(--text-primary-color);background:var(--sax-green)}.pv-plot{height:184px;color:var(--sax-muted);grid-template-rows:1fr 1fr 1fr auto;grid-template-columns:auto minmax(0,1fr);column-gap:10px;margin-top:22px;font-size:12px;display:grid}.pv-plot>span{text-align:right;grid-column:1}.pv-plot>span:nth-child(2){align-self:center}.pv-plot>span:nth-child(3){align-self:end}.pv-bars{background:linear-gradient(to bottom, transparent calc(50% - .5px), var(--sax-border) 50%, transparent calc(50% + .5px));border-block:1px solid var(--sax-border);grid-area:1/2/4;margin:7px 0;position:relative}.pv-bars>div{border-inline:1px solid var(--sax-surface);background:linear-gradient(#ffbd46,#e38819);border-radius:4px 4px 0 0;position:absolute;bottom:0}.pv-axis{grid-column:2;justify-content:space-between}.pv-chart summary{cursor:pointer;min-height:44px;color:var(--sax-green);font-weight:550;line-height:44px}.pv-chart table{text-align:right;border-collapse:collapse;width:100%;font-size:13px}.pv-chart :is(td,th){border-bottom:1px solid var(--sax-border);padding:6px 0}.pv-chart :is(td,th):first-child{text-align:left}.pv-peak{margin:16px 0 0}"]]]), vS = { class: "pv-view" }, yS = {
	key: 0,
	role: "status"
}, bS = {
	key: 1,
	role: "status"
}, xS = {
	key: 2,
	class: "status-layout"
}, SS = { class: "pv-outlook" }, CS = { class: "pv-hint" }, wS = { class: "status-metric" }, TS = { class: "status-caption" }, ES = {
	key: 1,
	class: "status-message"
}, DS = {
	key: 2,
	role: "status"
}, OS = { key: 0 }, kS = { class: "pv-hint" }, AS = { key: 4 }, jS = {
	key: 0,
	class: "status-fact"
}, MS = {
	key: 1,
	class: "status-fact"
}, NS = {
	key: 2,
	class: "status-fact"
}, PS = ["aria-busy"], FS = { class: "card-heading" }, IS = ["disabled"], LS = { class: "pv-modes" }, RS = ["value"], zS = { class: "pv-hint" }, BS = { class: "pv-fields" }, VS = ["onUpdate:modelValue", "name"], HS = ["onUpdate:modelValue", "name"], US = ["onUpdate:modelValue", "name"], WS = ["onUpdate:modelValue", "name"], GS = { class: "pv-hint" }, KS = ["onUpdate:modelValue", "name"], qS = ["onClick"], JS = ["placeholder"], YS = { class: "pv-hint" }, XS = {
	key: 0,
	class: "pv-hint"
}, ZS = {
	key: 1,
	class: "pv-hint"
}, QS = ["disabled"], $S = ["disabled"], eC = {
	key: 1,
	class: "pv-hint"
}, tC = {
	key: 2,
	role: "status"
}, nC = {
	key: 3,
	class: "pv-error",
	role: "alert"
}, rC = ["disabled"], iC = /*#__PURE__*/ Eo(/* @__PURE__ */ B({
	__name: "PvForecastView",
	props: {
		hass: { type: Object },
		entryId: { type: String },
		language: { type: String }
	},
	setup(e) {
		let t = e, n = In(Ss), { current: r, draft: i, saving: a, saved: o, error: s, ready: c, dirty: l, request: u, newRoof: d, reset: f, change: p } = iS(t), m = X(() => t.language === "de"), h = X(() => m.value ? "Interne Prognose" : "Internal forecast"), g = X(() => m.value ? "Externer Sensor" : "External sensor"), _ = X(() => c.value ? r.value?.forecast : void 0), v = X(() => r.value?.internal ? _.value?.today : _.value?.remaining ?? _.value?.tomorrow);
		function y(e, n = "kWh") {
			let r = gs(e, t.hass, 2);
			return r === null ? "—" : r + " " + n;
		}
		let b = X(() => {
			if (!c.value) return m.value ? "Verbindung unterbrochen" : "Disconnected";
			let e = r.value;
			return e?.status === "waiting" ? m.value ? "Wetterdaten werden geladen …" : "Loading weather data …" : e?.internal || e?.external?.remaining || e?.external?.tomorrow || !e?.can_edit ? m.value ? "Prognose nicht verfügbar" : "Forecast unavailable" : e.external?.bridge ? m.value ? "Solarstart eingerichtet" : "Solar start configured" : m.value ? "Keine Ertragsprognose eingerichtet" : "No yield forecast configured";
		}), x = X(() => {
			switch (s.value) {
				case "conflict": return m.value ? "Die Quelle wurde inzwischen geändert. Lade die aktuelle Auswahl, um den Entwurf zu ersetzen." : "The source changed elsewhere. Load the latest selection to replace your draft.";
				case "invalid_plant": return m.value ? "Prüfe die Dachwerte und verwende für jedes Dach einen eigenen Namen." : "Check the roof settings and use a unique name for each roof.";
				case "invalid_unit":
				case "invalid_sensor": return m.value ? "Wähle einen verfügbaren Energiesensor in Wh, kWh oder MWh." : "Choose an available energy sensor in Wh, kWh or MWh.";
				case "bridge_pv_start_required":
				case "invalid_bridge": return m.value ? "Für die Planung bis zum Solarstart brauchst du eine Zeitreihe aus pv_forecast." : "Charging until solar production starts requires a time series from pv_forecast.";
				case "forbidden": return m.value ? "Dir fehlt die Berechtigung für diese Prognose." : "You do not have permission to access this forecast.";
				case "load": return m.value ? "Prognose konnte nicht geladen werden." : "Could not load the forecast.";
				default: return m.value ? "Die Änderung konnte nicht gespeichert werden. Dein Entwurf bleibt erhalten." : "Could not save your changes. Your draft is preserved.";
			}
		});
		function S(e) {
			return !n?.ownIds.value.has(e.entity_id) && [
				"wh",
				"kwh",
				"mwh"
			].includes(String(e.attributes.unit_of_measurement).trim().toLowerCase());
		}
		function C(e) {
			return r.value?.bridge_sources?.includes(e.entity_id) ?? !1;
		}
		function w() {
			let e = i.value?.plant.roofs;
			if (!e || e.length >= 16) return;
			let t = e.length + 1;
			for (; e.some((e) => e.name === d(t).name);) t++;
			e.push(d(t)), p();
		}
		return (t, n) => (U(), W("div", vS, [
			L(c) ? !L(r) && !L(s) ? (U(), W("p", bS, F(m.value ? "Prognose wird geladen …" : "Loading forecast …"), 1)) : Y("", !0) : (U(), W("p", yS, F(m.value ? "Warte auf die Verbindung zu Home Assistant …" : "Waiting for Home Assistant …"), 1)),
			L(r) ? (U(), W("div", xS, [K("div", SS, [q(hl, {
				icon: "sun",
				title: m.value ? "PV-Prognose" : "PV forecast"
			}, pr({
				control: Nn(() => [K("span", CS, F(L(r).internal ? h.value : g.value), 1)]),
				default: Nn(() => [v.value == null ? (U(), W("strong", ES, F(b.value), 1)) : (U(), W(H, { key: 0 }, [K("strong", wS, F(y(v.value)), 1), K("p", TS, F(L(r).internal ? m.value ? "Ertrag heute" : "Today’s yield" : _.value?.remaining == null ? m.value ? "Ertrag morgen" : "Tomorrow’s yield" : m.value ? "Heute verbleibend" : "Remaining today"), 1)], 64)), L(r).internal && L(r).status === "error" ? (U(), W("p", DS, F(m.value ? "Der letzte Wetterabruf ist fehlgeschlagen oder veraltet. SAX ruft die Daten alle 30 Minuten ab." : "The last weather update failed or has expired. SAX requests data every 30 minutes."), 1)) : L(r).internal && L(r).fetched_at && L(c) ? (U(), W(H, { key: 3 }, [_.value?.now_kw == null ? Y("", !0) : (U(), W("p", OS, [J(F(m.value ? "Aktuell geschätzt" : "Estimated now") + " ", 1), K("strong", null, F(y(_.value.now_kw, "kW")), 1)])), K("p", kS, F(m.value ? "Stand" : "Updated") + " " + F(L(_s)(L(r).fetched_at, e.hass)), 1)], 64)) : !L(r).internal && !L(r).external?.remaining && !L(r).external?.tomorrow && L(r).can_edit ? (U(), W("p", AS, F(m.value ? "Wähle die interne Prognose oder einen vorhandenen Energiesensor." : "Choose the internal forecast or an existing energy sensor."), 1)) : Y("", !0)]),
				_: 2
			}, [_.value && (L(r).internal || v.value != null) ? {
				name: "facts",
				fn: Nn(() => [
					L(r).internal || _.value.remaining == null ? (U(), W("div", jS, [J(F(m.value ? "Heute verbleibend" : "Remaining today"), 1), K("strong", null, F(y(_.value.remaining)), 1)])) : Y("", !0),
					L(r).internal || _.value.remaining != null || _.value.tomorrow == null ? (U(), W("div", MS, [J(F(m.value ? "Morgen" : "Tomorrow"), 1), K("strong", null, F(y(_.value.tomorrow)), 1)])) : Y("", !0),
					L(r).internal ? (U(), W("div", NS, [J(F(m.value ? "Nächste Stunde" : "Next hour"), 1), K("strong", null, F(y(_.value.next_hour)), 1)])) : Y("", !0)
				]),
				key: "0"
			} : void 0]), 1032, ["title"]), _.value?.days ? (U(), G(_S, {
				key: 0,
				data: L(r),
				hass: e.hass,
				de: m.value
			}, null, 8, [
				"data",
				"hass",
				"de"
			])) : Y("", !0)]), K("form", {
				class: "sax-card pv-source",
				onSubmit: n[6] ||= po((e) => L(u)(!0), ["prevent"]),
				onInput: n[7] ||= (...e) => L(p) && L(p)(...e),
				"aria-busy": L(a)
			}, [
				K("h2", FS, [q(Z, {
					name: "device",
					class: "heading-icon"
				}), J(F(m.value ? "Prognosequelle" : "Forecast source"), 1)]),
				L(i) && L(r).can_edit ? (U(), W("fieldset", {
					key: 0,
					disabled: L(a) || !L(c)
				}, [
					K("div", LS, [(U(), W(H, null, V([!0, !1], (e) => K("label", {
						key: String(e),
						class: de({ selected: L(i).internal === e })
					}, [R(K("input", {
						"onUpdate:modelValue": n[0] ||= (e) => L(i).internal = e,
						name: "pv_mode",
						type: "radio",
						value: e
					}, null, 8, RS), [[io, L(i).internal]]), J(" " + F(e ? h.value : g.value), 1)], 2)), 64))]),
					L(i).internal ? (U(), W(H, { key: 0 }, [
						K("p", zS, F(m.value ? "Nach dem Speichern übermittelt SAX alle 30 Minuten den Standort aus Home Assistant und die Dachwinkel an Open-Meteo. Die Prognose gilt für Netzladung, Solarstart und Ladepause." : "Once saved, SAX sends the Home Assistant location and roof angles to Open-Meteo every 30 minutes. The forecast covers grid charging, solar start and charging pauses."), 1),
						(U(!0), W(H, null, V(L(i).plant.roofs, (e, t) => (U(), W("fieldset", {
							key: t,
							class: "pv-roof"
						}, [
							K("legend", null, F(m.value ? "Dachfläche" : "Roof") + " " + F(t + 1), 1),
							K("div", BS, [
								K("label", null, [n[9] ||= J("Name", -1), R(K("input", {
									"onUpdate:modelValue": (t) => e.name = t,
									required: "",
									maxlength: "64",
									pattern: ".*\\S.*",
									name: "pv_name_" + t
								}, null, 8, VS), [[to, e.name]])]),
								K("label", null, [J(F(m.value ? "Leistung" : "Capacity") + " (kWp)", 1), R(K("input", {
									"onUpdate:modelValue": (t) => e.kwp = t,
									type: "number",
									step: "any",
									min: "0.001",
									max: "10000",
									required: "",
									name: "pv_kwp_" + t
								}, null, 8, HS), [[
									to,
									e.kwp,
									void 0,
									{ number: !0 }
								]])]),
								K("label", null, [J(F(m.value ? "Ausrichtung" : "Azimuth") + " (°)", 1), R(K("input", {
									"onUpdate:modelValue": (t) => e.azimuth = t,
									type: "number",
									step: "any",
									min: "0",
									max: "360",
									required: "",
									name: "pv_azimuth_" + t
								}, null, 8, US), [[
									to,
									e.azimuth,
									void 0,
									{ number: !0 }
								]])]),
								K("label", null, [J(F(m.value ? "Neigung" : "Tilt") + " (°)", 1), R(K("input", {
									"onUpdate:modelValue": (t) => e.tilt = t,
									type: "number",
									step: "any",
									min: "0",
									max: "90",
									required: "",
									name: "pv_tilt_" + t
								}, null, 8, WS), [[
									to,
									e.tilt,
									void 0,
									{ number: !0 }
								]])])
							]),
							K("p", GS, F(m.value ? "Nord 0° · Ost 90° · Süd 180° · West 270°" : "North 0° · East 90° · South 180° · West 270°"), 1),
							K("label", null, [J(F(m.value ? "Systemwirkungsgrad" : "System efficiency") + " (%)", 1), R(K("input", {
								"onUpdate:modelValue": (t) => e.efficiency = t,
								type: "number",
								step: "any",
								min: "0.001",
								max: "100",
								required: "",
								name: "pv_efficiency_" + t
							}, null, 8, KS), [[
								to,
								e.efficiency,
								void 0,
								{ number: !0 }
							]])]),
							L(i).plant.roofs.length > 1 ? (U(), W("button", {
								key: 0,
								type: "button",
								onClick: (e) => {
									L(i).plant.roofs.splice(t, 1), L(p)();
								}
							}, F(m.value ? "Dachfläche entfernen" : "Remove roof"), 9, qS)) : Y("", !0)
						]))), 128)),
						L(i).plant.roofs.length < 16 ? (U(), W("button", {
							key: 0,
							type: "button",
							onClick: w
						}, [q(Z, { name: "plus" }), J(F(m.value ? "Dachfläche hinzufügen" : "Add roof"), 1)])) : Y("", !0),
						K("label", null, [J(F(m.value ? "Gemeinsames AC-Limit (kW, optional)" : "Shared AC limit (kW, optional)"), 1), R(K("input", {
							"onUpdate:modelValue": n[1] ||= (e) => L(i).plant.inverter_kw = e,
							name: "pv_limit",
							min: "0.001",
							max: "160000",
							step: "any",
							type: "number",
							placeholder: m.value ? "Ohne Begrenzung" : "No limit"
						}, null, 8, JS), [[
							to,
							L(i).plant.inverter_kw,
							void 0,
							{ number: !0 }
						]])])
					], 64)) : (U(), W(H, { key: 1 }, [
						K("p", YS, F(m.value ? "Wähle für jede genutzte Funktion den passenden Energiesensor in Wh, kWh oder MWh. Die anderen Felder kannst du leer lassen." : "Choose an energy sensor in Wh, kWh or MWh for each feature you use. Leave the other fields empty."), 1),
						q(du, {
							hass: e.hass,
							name: "pv_remaining",
							modelValue: L(i).external.remaining,
							"onUpdate:modelValue": n[2] ||= (e) => L(i).external.remaining = e,
							filter: S,
							label: m.value ? "Ladepause · Restertrag heute" : "Charging pause · Remaining today"
						}, null, 8, [
							"hass",
							"modelValue",
							"label"
						]),
						q(du, {
							hass: e.hass,
							name: "pv_tomorrow",
							modelValue: L(i).external.tomorrow,
							"onUpdate:modelValue": n[3] ||= (e) => L(i).external.tomorrow = e,
							filter: S,
							label: m.value ? "Dynamische Netzladung · Ertrag morgen" : "Dynamic grid charging · Tomorrow’s yield"
						}, null, 8, [
							"hass",
							"modelValue",
							"label"
						]),
						q(du, {
							hass: e.hass,
							name: "pv_bridge",
							invalid: L(s) === "bridge_pv_start_required" || L(s) === "invalid_bridge",
							modelValue: L(i).external.bridge,
							"onUpdate:modelValue": n[4] ||= (e) => L(i).external.bridge = e,
							filter: C,
							label: m.value ? "Bis zum Solarstart · PV-Anlage" : "Until solar production starts · PV system"
						}, null, 8, [
							"hass",
							"invalid",
							"modelValue",
							"label"
						]),
						L(r).bridge_required && !L(i).external.bridge ? (U(), W("p", XS, F(m.value ? "Die Laderegel „Bis zum Solarstrom“ ist aktiv. Wähle eine PV-Anlage aus pv_forecast oder ändere zuerst die Laderegel." : "Charging until solar production starts is enabled. Choose a system from pv_forecast or change the charging rule first."), 1)) : (U(), W("p", ZS, F(m.value ? "Für den Solarstart benötigt SAX die Zeitreihe einer Anlage aus pv_forecast. Wähle dafür einen ihrer Prognosesensoren." : "Solar start planning needs a time series from pv_forecast. Select a forecast sensor from that installation."), 1))
					], 64)),
					q(yc, null, {
						default: Nn(() => [K("button", {
							type: "submit",
							disabled: !L(l) || L(s) === "conflict"
						}, F(m.value ? "Übernehmen" : "Apply"), 9, QS), K("button", {
							type: "button",
							disabled: !L(l),
							onClick: n[5] ||= (...e) => L(f) && L(f)(...e)
						}, F(m.value ? "Abbrechen" : "Cancel"), 9, $S)]),
						_: 1
					})
				], 8, IS)) : (U(), W("p", eC, F(m.value ? "Nur Administratoren können die Prognosequelle ändern." : "Only administrators can change the forecast source."), 1)),
				L(a) || L(o) ? (U(), W("p", tC, F(L(a) ? m.value ? "Quelle wird gespeichert …" : "Saving source …" : m.value ? "Prognosequelle gespeichert." : "Forecast source saved."), 1)) : Y("", !0)
			], 40, PS)])) : Y("", !0),
			L(s) ? (U(), W("div", nC, [K("p", null, F(x.value), 1), L(s) === "conflict" || !L(r) || L(s) === "load" ? (U(), W("button", {
				key: 0,
				type: "button",
				disabled: !L(c) || L(a),
				onClick: n[8] ||= (e) => {
					L(s) === "conflict" && L(f)(), L(u)();
				}
			}, F(m.value ? "Aktuelle Auswahl laden" : "Load latest selection"), 9, rC)) : Y("", !0)])) : Y("", !0)
		]));
	}
}), [["styles", [".pv-view .status-layout{align-items:start}.pv-outlook,.pv-source,.pv-source fieldset,.pv-fields,.pv-source label{gap:16px;min-width:0;display:grid}.pv-source,.pv-chart{padding:clamp(16px,3cqw,26px);line-height:1.45}.pv-source h2,.pv-source p,.pv-chart .pv-hint{margin:0}.pv-source fieldset{border:0;margin:0;padding:0}.pv-source .pv-roof{border-block:1px solid var(--sax-border);gap:12px;padding:12px 0}.pv-roof legend{padding:0 10px 0 0;font-size:16px;font-weight:600}.pv-hint{color:var(--sax-muted);font-size:14px;line-height:1.5}.pv-source label{align-content:end;gap:6px;font-weight:500}.pv-view button,.pv-source input:not([type=radio]),.pv-source select,.pv-modes label{border:1px solid var(--sax-border);min-width:0;min-height:44px;color:inherit;background:var(--sax-surface);font:inherit;border-radius:9px;padding:8px 12px}.pv-source input:not([type=radio]),.pv-source select{width:100%;font-weight:400}.pv-view button,.pv-modes label{color:var(--sax-green);cursor:pointer;justify-content:center;align-items:center;gap:8px;font-weight:550;display:flex}.pv-view button:disabled,.pv-source fieldset:disabled{opacity:.6;cursor:default}.pv-view button:not(:disabled):hover{border-color:var(--sax-green)}.pv-modes,.pv-fields{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;display:grid}.pv-modes label{color:var(--sax-muted)}.pv-modes input{font:inherit;flex-shrink:0;width:17px;height:17px;margin:0}.pv-modes .selected{background:color-mix(in srgb, var(--sax-green) 8%, var(--sax-surface));border-color:var(--sax-green);color:var(--sax-green)}.pv-view .status-fact strong{margin-top:auto}.pv-error{color:var(--error-color,#c13628)}@container sax-content (width<=430px){.pv-modes{grid-template-columns:1fr;gap:6px}.pv-modes label{justify-content:start}.pv-view .status-fact{padding-inline:7px}.pv-view .status-fact:first-child{padding-left:0}.pv-view .status-fact strong{font-size:16px}}"]]]);
function aC(e, t) {
	return e === null ? null : e * t / 36e5;
}
function oC(e, t) {
	return e === null || t === null ? null : t - e;
}
function sC(e) {
	let t = new Map(e.rows.map((e) => [e[0], e])), { preview: n, now: r } = e, i = 0, a = 0, o = 0, s = 0, c = 0, l = 0, u = 0, d = 0, f = 0, p = e.nights.map((p) => {
		let m = [], h = 0, g = 0, _ = 0, v = 0, y = 0, b = null;
		for (let s = p.start; s < p.end; s += 900) {
			let u = t.get(s), d = u?.[1] ?? 0, f = u && d > 0 ? u[2] / 1e3 : null, x = s >= r && d === 0, S = (s - Math.floor(r / 900) * 900) / 900, C = x && e.recording && n.solar && s < n.solar, w = aC(u?.[6] ?? (C ? n.projection[S] ?? null : null), d || 900), T = aC(u?.[5] ?? (C ? n.live : null), d || 900), E = w ?? T, D = u?.[7] ?? (C ? n.solar : null);
			D !== null && D >= p.start + 43200 && D < p.end && D >= s && (b === null || s <= b) && (b = D), m.push({
				start: s,
				seconds: d,
				actual: f,
				predicted: E,
				short: T,
				seasonal: w,
				source: u?.[3] ?? null,
				issued: u?.[4] ?? (C ? r : null),
				solar: D,
				status: x ? "future" : d <= 0 ? "gap" : d < 899.99 ? "partial" : "measured"
			}), c += Math.max(0, Math.min(900, r - s)), v += d, f !== null && (g += f, E !== null && (h += f, _ += E, y += d), s + 900 <= r && w !== null && T !== null && (o++, l += d, i += Math.abs(T - f), a += Math.abs(w - f)));
		}
		return s += v, d += g, f += _, u += h, p.start <= r && r < p.end && n.solar && n.solar < p.end && (b = n.solar), {
			...p,
			slots: m,
			seconds: v,
			matched: y,
			solar: b,
			actual: y ? h : v ? g : null,
			predicted: y ? _ : null
		};
	}), m = p.some((e) => e.matched);
	return {
		nights: p,
		coverage: s,
		elapsed: c,
		paired: l,
		count: o,
		actual: m ? u : s ? d : null,
		measuredTotal: s ? d : null,
		predicted: m ? f : null,
		shortError: o ? i / o : null,
		seasonalError: o ? a / o : null
	};
}
function cC(e, t) {
	let n = e === "de" ? "de-DE" : "en-GB", r = new Intl.DateTimeFormat(n, {
		timeZone: t,
		hour: "2-digit",
		minute: "2-digit",
		hourCycle: "h23"
	}), i = new Intl.DateTimeFormat(n, {
		timeZone: t,
		month: "short",
		day: "numeric"
	}), a = new Intl.DateTimeFormat(n, {
		timeZone: "UTC",
		day: "2-digit",
		month: "2-digit",
		year: "numeric"
	}), o = new Intl.DateTimeFormat(n, {
		timeZone: t,
		hour: "2-digit",
		minute: "2-digit",
		timeZoneName: "shortOffset",
		hourCycle: "h23"
	}), s = new Intl.DateTimeFormat(n, {
		timeZone: t,
		dateStyle: "medium",
		timeStyle: "short"
	}), c = new Intl.NumberFormat(n, {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2
	}), l = new Intl.NumberFormat(n, {
		minimumFractionDigits: 3,
		maximumFractionDigits: 3
	}), u = new Intl.NumberFormat(n, {
		style: "percent",
		maximumFractionDigits: 1
	});
	return {
		clock: (e) => r.format(e * 1e3),
		solarTime: (t, n) => {
			let a = i.format(n * 1e3), o = a === i.format(t * 1e3) ? "" : a + " ", s = r.format(n * 1e3);
			return o + (e === "de" ? "um " + s + " Uhr" : "at " + s);
		},
		withZone: (e) => o.format(e * 1e3),
		stamp: (e) => s.format(e * 1e3),
		day: (e) => a.format(new Date(e)),
		kwh: (e, t = !1) => e === null ? "—" : (t ? l : c).format(e) + " kWh",
		percent: (e, t) => t > 0 ? u.format(e / t) : "—",
		number: (e) => c.format(e)
	};
}
function lC(e) {
	let t = new Intl.DateTimeFormat("en-GB", {
		timeZone: e,
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit",
		timeZoneName: "longOffset",
		hourCycle: "h23"
	});
	return (e) => {
		if (e === null) return "";
		let n = Object.fromEntries(t.formatToParts(e * 1e3).map((e) => [e.type, e.value]));
		return n.year + "-" + n.month + "-" + n.day + "T" + n.hour + ":" + n.minute + ":" + n.second + (n.timeZoneName.replace("GMT", "") || "+00:00");
	};
}
function uC(e, t, n) {
	let r = n === "de", i = lC(t), a = (e) => e === null ? "" : String(+e.toFixed(7)).replace(".", r ? "," : "."), o = [r ? "Beginn;Ende;Prognosezeitpunkt;Methode;Prognose_kWh;Ist_kWh;Prognose_minus_Ist_kWh;Gültige_Minuten;Qualität;Quelle;Saisonal_kWh;Kurzzeit_kWh;Solarstart" : "Start;End;Issued;Method;Forecast_kWh;Actual_kWh;Forecast_minus_actual_kWh;Valid_minutes;Quality;Source;Seasonal_kWh;Short_term_kWh;Solar_start"];
	for (let t of e) for (let e of t.slots) o.push([
		i(e.start),
		i(e.start + 900),
		i(e.issued),
		e.seasonal === null ? e.short === null ? "" : "short_term" : "seasonal",
		a(e.predicted),
		a(e.actual),
		a(oC(e.actual, e.predicted)),
		a(e.seconds / 60),
		e.status,
		e.source ?? "",
		a(e.seasonal),
		a(e.short),
		i(e.solar)
	].join(";"));
	return "﻿" + o.join("\r\n") + "\r\n";
}
//#endregion
//#region src/components/ConsumptionChart.vue?vue&type=script&setup=true&lang.ts
var dC = { class: "consumption-chart" }, fC = { class: "consumption-legend" }, pC = { key: 0 }, mC = [
	"aria-label",
	"aria-valuemax",
	"aria-valuenow",
	"aria-valuetext"
], hC = ["viewBox"], gC = ["id"], _C = [
	"x",
	"width",
	"height"
], vC = {
	fill: "currentColor",
	"font-size": "12"
}, yC = ["x"], bC = [
	"x2",
	"y1",
	"y2",
	"opacity"
], xC = ["x", "y"], SC = ["x"], CC = ["d", "fill"], wC = {
	fill: "none",
	"stroke-width": "2.25",
	"stroke-linejoin": "round",
	"stroke-linecap": "round"
}, TC = ["d"], EC = ["d"], DC = {
	key: 1,
	stroke: "var(--sunrise)",
	fill: "var(--sunrise)"
}, OC = [
	"x1",
	"x2",
	"y1"
], kC = ["cx"], AC = ["d"], jC = {
	key: 2,
	class: "consumption-marker"
}, MC = ["x1", "x2"], NC = [
	"cx",
	"cy",
	"r",
	"fill"
], PC = {
	key: 0,
	class: "consumption-tip"
}, FC = {
	key: 1,
	class: "consumption-empty"
}, IC = 32, LC = 54, RC = 217, zC = /*#__PURE__*/ Eo(/* @__PURE__ */ B({
	__name: "ConsumptionChart",
	props: {
		nights: { type: Array },
		language: { type: String },
		zone: { type: String }
	},
	setup(e) {
		let t = e, n = X(() => t.language === "de"), r = X(() => cC(t.language, t.zone)), i = X(() => t.nights.length === 1), a = X(() => i.value ? t.nights[0].solar : null), o = X(() => i.value ? "W" : "kWh"), s = X(() => i.value ? t.nights[0].slots.map((e) => ({
			label: r.value.clock(e.start),
			actual: e.actual === null ? null : e.actual * 36e5 / e.seconds,
			forecast: e.predicted === null ? null : e.predicted * 36e5 / (e.seconds || 900)
		})) : t.nights.map((e) => ({
			label: r.value.day(e.date),
			actual: e.actual,
			forecast: e.predicted
		}))), c = /* @__PURE__ */ I(), l = /* @__PURE__ */ I(850), u = /* @__PURE__ */ I(null), d = qn(), f = X(() => l.value - 12), p = X(() => f.value - LC);
		z(c, (e, t, n) => {
			if (e && typeof ResizeObserver < "u") {
				let t = new ResizeObserver(([e]) => {
					l.value = Math.max(245, Math.round(e.contentRect.width));
				});
				t.observe(e), n(() => t.disconnect());
			}
		}), z(s, () => u.value = null);
		let m = X(() => s.value.some((e) => e.actual !== null || e.forecast !== null)), h = X(() => {
			let e = Math.max(...s.value.map((e) => Math.max(e.actual ?? 0, e.forecast ?? 0)), i.value ? 100 : .1), t = 10 ** Math.floor(Math.log10(e / 4));
			return Math.ceil(e / 4 / t) * t;
		});
		function g(e) {
			return LC + p.value * e / s.value.length;
		}
		function _(e) {
			return RC - e * 185 / (h.value * 4);
		}
		function v(e) {
			let t = [], n;
			return s.value.forEach((r, i) => {
				let a = r[e];
				if (a === null) {
					n = void 0;
					return;
				}
				n ? n.line += " L" + g(i) + " " + _(a) : (n = {
					start: g(i),
					end: g(i),
					line: "M" + g(i) + " " + _(a)
				}, t.push(n)), n.end = g(i + 1), n.line += " H" + n.end;
			}), t;
		}
		let y = X(() => v("actual")), b = X(() => v("forecast")), x = X(() => a.value === null ? 0 : g((a.value - t.nights[0].start) / 900)), S = X(() => {
			let e = s.value.length, t = i.value ? l.value < 540 ? 24 : 12 : Math.max(1, Math.ceil(e / Math.max(2, Math.floor(p.value / 95))));
			return s.value.flatMap((n, r) => r % t === 0 && (i.value || r === e - 1 || e - r >= t / 2) ? [{
				x: i.value ? g(r) : g(r + .5),
				label: i.value ? n.label : n.label.slice(0, 5)
			}] : []);
		});
		function C(e) {
			let t = e.clientX - (c.value?.getBoundingClientRect().left ?? 0);
			u.value = Math.min(s.value.length - 1, Math.max(0, Math.floor((t - LC) / p.value * s.value.length)));
		}
		function w(e) {
			u.value = Math.min(s.value.length - 1, Math.max(0, (u.value ?? 0) + e));
		}
		let T = X(() => u.value === null ? null : s.value[u.value]), E = (e) => e === null ? "—" : i.value ? Math.round(e) + " W" : r.value.kwh(e), D = X(() => {
			let e = T.value;
			return e ? [
				e.label,
				(n.value ? "Ist " : "Actual ") + E(e.actual),
				(n.value ? "Prognose " : "Forecast ") + E(e.forecast)
			].join(" · ") : "";
		});
		return (e, t) => (U(), W("div", dC, [K("div", fC, [
			K("span", null, [t[8] ||= K("i", null, null, -1), J(F(n.value ? "Gemessen" : "Measured"), 1)]),
			K("span", null, [t[9] ||= K("i", null, null, -1), J(F(n.value ? "Prognose" : "Forecast"), 1)]),
			a.value === null ? Y("", !0) : (U(), W("span", pC, [t[10] ||= K("i", null, null, -1), J(F(n.value ? "Solarstrom ab" : "Solar power from") + " " + F(r.value.clock(a.value)), 1)]))
		]), m.value ? (U(), W("div", {
			key: 0,
			ref_key: "chart",
			ref: c,
			class: "consumption-plot",
			role: "slider",
			tabindex: "0",
			"aria-label": n.value ? "Messwerte und Prognose im Verlauf" : "Measured and forecast values over time",
			"aria-valuemin": 0,
			"aria-valuemax": s.value.length - 1,
			"aria-valuenow": u.value ?? 0,
			"aria-valuetext": D.value || s.value[0].label,
			onPointermove: C,
			onPointerdown: C,
			onPointerleave: t[0] ||= (e) => u.value = null,
			onBlur: t[1] ||= (e) => u.value = null,
			onFocus: t[2] ||= (e) => w(0),
			onKeydown: [
				t[3] ||= ho(po((e) => w(-1), ["prevent"]), ["left"]),
				t[4] ||= ho(po((e) => w(1), ["prevent"]), ["right"]),
				t[5] ||= ho(po((e) => u.value = 0, ["prevent"]), ["home"]),
				t[6] ||= ho(po((e) => u.value = s.value.length - 1, ["prevent"]), ["end"]),
				t[7] ||= ho((e) => u.value = null, ["esc"])
			]
		}, [(U(), W("svg", {
			viewBox: "0 0 " + l.value + " 249",
			width: "100%",
			"aria-hidden": "true"
		}, [
			K("defs", null, [K("linearGradient", {
				id: L(d),
				x1: "0",
				x2: "0",
				y1: "0",
				y2: "1"
			}, [...t[11] ||= [K("stop", {
				offset: "0",
				"stop-color": "var(--sax-green)",
				"stop-opacity": ".2"
			}, null, -1), K("stop", {
				offset: "1",
				"stop-color": "var(--sax-green)",
				"stop-opacity": ".015"
			}, null, -1)]], 8, gC)]),
			a.value === null ? Y("", !0) : (U(), W("rect", {
				key: 0,
				x: x.value,
				y: IC,
				width: Math.max(0, f.value - x.value),
				height: 185,
				fill: "#ecaa25",
				opacity: ".09"
			}, null, 8, _C)),
			K("g", vC, [
				K("text", {
					x: 46,
					y: "14",
					"text-anchor": "end"
				}, F(o.value), 9, yC),
				(U(), W(H, null, V([
					0,
					1,
					2,
					3,
					4
				], (e) => K("g", { key: e }, [K("line", {
					x1: LC,
					x2: f.value,
					y1: _(e * h.value),
					y2: _(e * h.value),
					stroke: "currentColor",
					opacity: e === 0 ? .34 : .14
				}, null, 8, bC), K("text", {
					x: 46,
					y: _(e * h.value) + 4,
					"text-anchor": "end"
				}, F(+(e * h.value).toFixed(3)), 9, xC)])), 64)),
				(U(!0), W(H, null, V(S.value, (e) => (U(), W("text", {
					key: e.x,
					x: e.x,
					y: "240",
					"text-anchor": "middle"
				}, F(e.label), 9, SC))), 128))
			]),
			(U(!0), W(H, null, V(y.value, (e) => (U(), W("path", {
				key: "fill" + e.start,
				d: e.line + " V217 H" + e.start + " Z",
				fill: "url(#" + L(d) + ")"
			}, null, 8, CC))), 128)),
			K("g", wC, [(U(!0), W(H, null, V(y.value, (e) => (U(), W("path", {
				key: e.start,
				d: e.line,
				stroke: "var(--sax-green)"
			}, null, 8, TC))), 128)), (U(!0), W(H, null, V(b.value, (e) => (U(), W("path", {
				key: "p" + e.start,
				d: e.line,
				stroke: "var(--forecast)",
				"stroke-dasharray": "6 5"
			}, null, 8, EC))), 128))]),
			a.value === null ? Y("", !0) : (U(), W("g", DC, [
				K("line", {
					x1: x.value,
					x2: x.value,
					y1: 28,
					y2: RC,
					"stroke-width": "1.5",
					"stroke-dasharray": "4 4"
				}, null, 8, OC),
				K("circle", {
					cx: x.value,
					cy: "16",
					r: "5"
				}, null, 8, kC),
				K("path", {
					d: "M" + x.value + " 5v3m0 16v3m-11-11h3m16 0h3m-19-8 2.5 2.5m11 11 2.5 2.5m0-16-2.5 2.5m-11 11-2.5 2.5",
					"stroke-width": "1.6"
				}, null, 8, AC)
			])),
			u.value !== null && T.value ? (U(), W("g", jC, [K("line", {
				x1: g(u.value + .5),
				x2: g(u.value + .5),
				y1: IC,
				y2: RC,
				stroke: "currentColor"
			}, null, 8, MC), (U(), W(H, null, V(["actual", "forecast"], (e) => K("circle", {
				key: e,
				cx: g(u.value + .5),
				cy: _(T.value[e] ?? 0),
				r: T.value[e] === null ? 0 : 4,
				fill: e === "actual" ? "var(--sax-green)" : "var(--forecast)"
			}, null, 8, NC)), 64))])) : Y("", !0)
		], 8, hC)), D.value ? (U(), W("div", PC, F(D.value), 1)) : Y("", !0)], 40, mC)) : (U(), W("p", FC, F(n.value ? "Für diesen Zeitraum liegen noch keine Daten vor." : "No data for this period yet."), 1))]));
	}
}), [["styles", [".consumption-chart{--forecast:color-mix(in srgb, #8b70f3 72%, var(--primary-text-color,#152e32));--sunrise:color-mix(in srgb, #ee9800 75%, var(--primary-text-color,#152e32))}.consumption-legend,.consumption-legend span{flex-wrap:wrap;align-items:center;gap:8px;display:flex}.consumption-legend{gap:10px 24px;margin:12px 0 6px;font-size:14px}.consumption-legend i{border-top:3px solid var(--sax-green);width:24px}.consumption-legend span:nth-child(2) i{border-top:3px dashed var(--forecast)}.consumption-legend span:nth-child(3) i{background:var(--sunrise);border:0;border-radius:50%;width:10px;height:10px}.consumption-plot{cursor:crosshair;color:var(--sax-muted);touch-action:pan-y;position:relative}.consumption-plot svg{display:block}.consumption-plot:focus-visible{outline:2px solid var(--sax-green);outline-offset:3px;border-radius:6px}.consumption-tip{background:var(--sax-surface);border:1px solid var(--sax-border);box-shadow:var(--sax-shadow);text-align:center;pointer-events:none;border-radius:8px;width:max-content;max-width:100%;padding:5px 10px;position:absolute;top:0;left:50%;transform:translate(-50%)}.consumption-empty{text-align:center;color:var(--sax-muted);padding:32px 0}"]]]);
//#endregion
//#region src/useConsumption.ts
function BC(e) {
	let t = In(Ss), n = /* @__PURE__ */ Jt(), r = /* @__PURE__ */ I(), i = /* @__PURE__ */ I(), a = /* @__PURE__ */ Jt({ days: 1 }), o = X(() => t?.ready.value ?? !0), s = 0;
	async function c(t = a.value, c) {
		if (!o.value || r.value) return;
		let l = ++s;
		r.value = c ?? "load", i.value = void 0;
		let u = e.entryId, d = n.value;
		try {
			if (!e.hass.callWS) throw Error();
			if (c && d) {
				let t = c === "clear" ? { confirmed: !0 } : { enabled: !d[c] };
				try {
					await e.hass.callWS({
						type: "sax_power/dashboard/consumption/change",
						entry_id: u,
						action: c,
						revision: d.revision,
						...t
					});
				} catch {
					l === s && (i.value = "save");
				}
			}
			if (l !== s) return;
			let r = await e.hass.callWS({
				type: "sax_power/dashboard/consumption/get",
				entry_id: u,
				...t
			});
			if (!r?.nights?.length) throw Error();
			if (l !== s) return;
			n.value = r, a.value = t;
		} catch {
			l === s && (n.value = void 0, "start_date" in a.value && (a.value = { days: 1 }), i.value = "get");
		} finally {
			l === s && (r.value = void 0);
		}
	}
	function l(e, t) {
		t && e !== "clear" && (t.target.checked = !!n.value?.[e]), n.value?.can_edit && c(a.value, e);
	}
	z([
		o,
		() => e.hass.connection,
		() => e.entryId,
		() => [
			"smartmeter_power",
			"charge_power",
			"discharge_power",
			"soc",
			"battery_capacity",
			"bridge_charge_plan"
		].map((e) => t?.entity("sensor", e)?.metadata.entity_id).join("|"),
		() => t?.entity("switch", "bridge_charge_enabled")?.metadata.can_control
	], () => {
		s++, n.value = void 0, r.value = void 0, o.value && c();
	}, { immediate: !0 });
	let u = window.setInterval(() => {
		o.value && !document.hidden && !i.value && "days" in a.value && c();
	}, 6e4);
	return ur(() => {
		s++, window.clearInterval(u);
	}), {
		data: n,
		pending: r,
		failure: i,
		load: c,
		change: l,
		selection: a
	};
}
//#endregion
//#region src/consumption-print.css?inline
var VC = "@page{size:A4;margin:14mm;@bottom-right{content:counter(page) \" / \" counter(pages);font:9pt system-ui,sans-serif;color:#445860}}body{color:#142f33;--sax-green:#007460;--forecast:#7550ce;--sunrise:#ce7900;-webkit-print-color-adjust:exact;-moz-print-color-adjust:exact;print-color-adjust:exact;font:10pt/1.45 system-ui,sans-serif}h1{color:var(--sax-green);margin:0;font-size:20pt;line-height:1.2}h3{margin-top:1em;font-size:13pt}.consumption-legend{flex-wrap:wrap;gap:20px;display:flex}.consumption-legend i{border-top:3px solid var(--sax-green);width:20px;margin:0 6px 3px 0;display:inline-block}.consumption-legend span:nth-child(2) i{border-top:3px dashed var(--forecast)}.consumption-legend span:nth-child(3) i{border-color:var(--sunrise)}.consumption-plot svg{max-height:60mm;display:block}.consumption-chart,.consumption-stats,.consumption-quality,tr{break-inside:avoid}.consumption-stats{background:#eef9f5;flex-wrap:wrap;gap:4mm;padding:3mm;display:flex}.consumption-stats div{white-space:nowrap;flex:1}dd{margin:0;font-size:12pt;font-weight:600}table{border-collapse:collapse;width:100%}th,td{text-align:right;border-bottom:1px solid #d5e0e0;padding:1.5mm 1mm;font-size:9pt}th:first-child{text-align:left}thead{display:table-header-group}small{display:block}.consumption-values h3{break-after:avoid}", HC = { class: "consumption-view" }, UC = { class: "consumption-heading" }, WC = ["href"], GC = ["disabled"], KC = {
	key: 0,
	role: "alert",
	class: "consumption-error"
}, qC = {
	role: "status",
	"aria-live": "polite",
	class: "consumption-progress"
}, JC = { class: "status-layout" }, YC = { class: "status-metric" }, XC = { class: "status-caption" }, ZC = { class: "status-message" }, QC = { key: 0 }, $C = { key: 1 }, ew = { class: "status-fact" }, tw = { class: "status-fact" }, nw = ["aria-busy"], rw = { class: "card-heading" }, iw = { key: 0 }, aw = { class: "status-switch" }, ow = ["checked", "disabled"], sw = { class: "status-switch" }, cw = ["checked", "disabled"], lw = { class: "consumption-info" }, uw = { key: 0 }, dw = ["disabled"], fw = { id: "delete-consumption" }, pw = { method: "dialog" }, mw = { autofocus: "" }, hw = ["disabled"], gw = { class: "sax-card consumption-analysis" }, _w = { class: "consumption-heading" }, vw = { class: "card-heading" }, yw = ["aria-label"], bw = [
	"disabled",
	"aria-pressed",
	"onClick"
], xw = ["aria-pressed", "disabled"], Sw = ["min", "max"], Cw = ["min", "max"], ww = ["disabled"], Tw = { class: "print-only" }, Ew = { class: "consumption-stats" }, Dw = { key: 0 }, Ow = { class: "consumption-quality" }, kw = { class: "print-only" }, Aw = { class: "consumption-stats" }, jw = { class: "consumption-values" }, Mw = { class: "print-only" }, Nw = { class: "consumption-scroll" }, Pw = { key: 0 }, Fw = { key: 1 }, Iw = { key: 0 }, Lw = { class: "consumption-actions" }, Rw = ["disabled"], zw = ["disabled"], Bw = {
	key: 1,
	role: "alert"
}, Vw = /*#__PURE__*/ Eo(/* @__PURE__ */ B({
	__name: "ConsumptionView",
	props: {
		hass: { type: Object },
		entryId: { type: String },
		language: { type: String },
		basePath: { type: String }
	},
	emits: ["navigate"],
	setup(e) {
		let t = e, { data: n, pending: r, failure: i, load: a, change: o, selection: s } = BC(t), c = X(() => t.language === "de"), l = X(() => cC(t.language, n.value?.zone ?? "UTC")), u = X(() => n.value ? sC(n.value) : null), d = X(() => n.value?.preview), f = /* @__PURE__ */ I(), p = /* @__PURE__ */ I(), m = /* @__PURE__ */ I(!1), h = /* @__PURE__ */ I(!1), g = X(() => n.value?.bounds), _ = /* @__PURE__ */ I(""), v = /* @__PURE__ */ I(""), y = X(() => n.value?.nights.at(-1)?.date), b = X(() => r.value === "load"), x = X(() => !!r.value && !b.value), S = X(() => c.value ? "Verbrauchsprognose" : "Consumption forecast"), C = X(() => t.basePath + "/laden"), w = X(() => !!u.value?.nights.some((e) => e.slots.some((e) => e.actual !== null || e.predicted !== null))), T = X(() => d.value ? {
			method: ["Wähle die Ladeart „Bis zum Solarstrom“, um den Bedarf bis zum Solarstart zu sehen.", "Select “Until solar starts” to see demand until solar production."],
			off: ["Kurzzeitschätzung · Aufzeichnung aus", "Short-term estimate · Recording off"],
			learning: ["Kurzzeitschätzung · Noch zu wenige Vergleichstage", "Short-term estimate · More comparable days needed"],
			storage: ["Kurzzeitschätzung · Historie nicht verfügbar", "Short-term estimate · History unavailable"],
			pv: ["Warte auf eine gültige Prognose für den Solarstart.", "Waiting for a valid solar forecast."],
			measurements: ["Warte auf aktuelle Verbrauchswerte.", "Waiting for current consumption readings."],
			seasonal: ["Saisonales Profil für neue Ladepläne", "Seasonal profile for new charging plans"],
			preview: ["Saisonale Vorschau · Planung mit Kurzzeitschätzung", "Seasonal preview · Planning uses the short-term estimate"]
		}[d.value.reason][+!c.value] : ""), E = X(() => {
			let e = {
				coverage: c.value ? "Weniger als 12 Minuten" : "Less than 12 minutes",
				season: c.value ? "Außerhalb der Saison" : "Outside the season",
				weekday: c.value ? "Anderer Tagestyp" : "Different day type"
			};
			return Object.entries(n.value?.comparison.excluded ?? {}).map(([t, n]) => ({
				name: e[t],
				dates: n.map(l.value.day)
			}));
		}), D = X(() => {
			let e = n.value?.nights;
			if (!e?.length) return "";
			let t = l.value.day;
			return e.length === 1 ? (c.value ? "Nacht zum " : "Night ending ") + t(e[0].date) : t(e[0].date) + " – " + t(e[e.length - 1].date);
		});
		function O(e) {
			h.value = !1, a({ days: e });
		}
		function k() {
			!h.value && n.value && (_.value = n.value.nights[0].date, v.value = y.value ?? ""), h.value = !0;
		}
		function A() {
			_.value && v.value && _.value <= v.value && a({
				start_date: _.value,
				end_date: v.value
			});
		}
		function j(e, t) {
			let n = oC(e, t);
			return (n !== null && n > 0 ? "+" : "") + l.value.kwh(n, !0);
		}
		function M() {
			if (!u.value || !n.value) return;
			let e = uC(u.value.nights, n.value.zone, t.language), r = document.createElement("a");
			r.download = "SAX-Power-" + n.value.nights[0].date + "-" + y.value + ".csv", r.href = URL.createObjectURL(new Blob([e], { type: "text/csv;charset=utf-8" })), r.click(), window.setTimeout(() => URL.revokeObjectURL(r.href), 1e3);
		}
		function N() {
			if (!p.value) return;
			let e = window.open("", "_blank");
			if (m.value = !e, e) try {
				e.opener = null;
				let n = e.document;
				n.documentElement.lang = t.language, n.title = "SAX Power · " + S.value + " · " + D.value;
				let r = n.createElement("style");
				r.textContent = VC, n.head.append(r);
				let i = n.createElement("h1");
				i.textContent = "SAX Power · " + S.value;
				let a = n.importNode(p.value, !0);
				a.querySelectorAll(".screen-only,.consumption-marker,.consumption-tip,summary").forEach((e) => e.remove()), a.querySelector(".consumption-values:not([open])")?.remove(), a.querySelectorAll("details").forEach((e) => {
					let t = n.createElement("section");
					t.className = e.className, t.append(...e.childNodes), e.replaceWith(t);
				});
				let o = a.querySelector("svg");
				if (o && o.viewBox.baseVal.width > 900) {
					let e = o.viewBox.baseVal;
					o.setAttribute("viewBox", "-28 -8 " + (e.width + 54) + " " + (e.height + 16)), o.querySelector("g[font-size]")?.setAttribute("font-size", "19");
				}
				n.body.replaceChildren(i, a), e.focus(), e.print();
			} catch {
				e.close(), m.value = !0;
			}
		}
		return z(n, (e, t) => {
			(!e?.can_edit || e.revision !== t?.revision) && f.value?.close();
		}), (t, y) => (U(), W("div", HC, [
			K("div", UC, [K("a", {
				href: C.value,
				class: "consumption-back",
				onClick: y[0] ||= (e) => t.$emit("navigate", e, C.value)
			}, [q(Z, { name: "next" }), J(F(c.value ? "Laden" : "Charging"), 1)], 8, WC), K("button", {
				type: "button",
				class: "consumption-refresh",
				disabled: !!L(r),
				onClick: y[1] ||= (e) => L(a)()
			}, [q(Z, { name: "cycle" }), J(F(c.value ? "Aktualisieren" : "Refresh"), 1)], 8, GC)]),
			L(i) || L(n)?.error ? (U(), W("p", KC, F(L(i) === "save" ? c.value ? "Änderung fehlgeschlagen. Prüfe die bestätigten Einstellungen." : "Update failed. Check the confirmed settings." : c.value ? "Verbrauchsdaten nicht verfügbar. Prüfe Berechtigungen und lokalen Speicher." : "Consumption data unavailable. Check permissions and local storage."), 1)) : Y("", !0),
			K("p", qC, F(x.value ? c.value ? "Änderung wird gespeichert …" : "Saving changes …" : b.value ? c.value ? "Verbrauchsdaten werden geladen …" : "Loading consumption data …" : ""), 1),
			L(n) && d.value && u.value ? (U(), W(H, { key: 1 }, [K("div", JC, [q(hl, {
				icon: "chart",
				title: S.value
			}, {
				facts: Nn(() => [K("div", ew, [K("span", null, F(c.value ? "Über dem SOC-Puffer" : "Above SOC reserve"), 1), K("strong", null, F(l.value.kwh(d.value.available)), 1)]), K("div", tw, [K("span", null, F(c.value ? "Geplante Netzladung" : "Planned grid charge"), 1), K("strong", null, F(l.value.kwh(d.value.grid)), 1)])]),
				default: Nn(() => [d.value.need !== null && d.value.solar !== null ? (U(), W(H, { key: 0 }, [
					K("strong", YC, F(l.value.kwh(d.value.need)), 1),
					K("div", XC, [q(Z, { name: "sun" }), J(F(c.value ? "Bis zum Solarstrom " : "Until solar starts ") + F(l.value.solarTime(L(n).now, d.value.solar)), 1)]),
					K("p", null, F(T.value), 1)
				], 64)) : (U(), W(H, { key: 1 }, [K("strong", ZC, F(L(n).recording ? c.value ? "Prognose ausstehend" : "Forecast pending" : c.value ? "Aufzeichnung aus" : "Recording off"), 1), d.value.reason === "off" ? (U(), W("p", $C, F(c.value ? "Starte die Aufzeichnung, um Vergleichstage zu sammeln." : "Start recording to collect comparable days."), 1)) : (U(), W("p", QC, F(T.value), 1))], 64))]),
				_: 1
			}, 8, ["title"]), K("section", {
				class: "sax-card consumption-settings",
				"aria-busy": x.value
			}, [
				K("h2", rw, [q(Z, {
					name: "clock",
					badge: ""
				}), J(F(c.value ? "Aufzeichnung & Planung" : "Recording & planning"), 1)]),
				L(n).can_edit ? Y("", !0) : (U(), W("p", iw, F(c.value ? "Du hast für diesen Speicher nur Leserechte." : "You have read-only access to this battery."), 1)),
				K("label", aw, [J(F(c.value ? "Verbrauch aufzeichnen" : "Record consumption"), 1), K("input", {
					type: "checkbox",
					role: "switch",
					checked: L(n).recording,
					disabled: !L(n).can_edit || !!L(r),
					onChange: y[2] ||= (e) => L(o)("recording", e)
				}, null, 40, ow)]),
				K("p", null, F(c.value ? "Viertelstundenwerte bleiben bis zu 24 Monate lokal gespeichert." : "Quarter-hour readings are kept locally for up to 24 months."), 1),
				K("label", sw, [J(F(c.value ? "Für Ladeplanung verwenden" : "Use for charging plans"), 1), K("input", {
					type: "checkbox",
					role: "switch",
					checked: L(n).planning,
					disabled: !L(n).can_edit || !L(n).recording || !!L(r),
					onChange: y[3] ||= (e) => L(o)("planning", e)
				}, null, 40, cw)]),
				K("p", null, F(c.value ? "Gilt bei „Bis zum Solarstrom“ für neue Pläne mit ausreichender Historie." : "Applies to new “Until solar starts” plans with sufficient history."), 1),
				K("div", lw, [K("details", null, [
					K("summary", null, F(c.value ? "Vergleichstage" : "Comparable days") + " · " + F(L(n).comparison.used.length), 1),
					K("strong", null, F(l.value.clock(L(n).comparison.start)) + " – " + F(l.value.clock(L(n).comparison.start + L(900))) + " · " + F(L(n).comparison.watts === null ? "—" : Math.round(L(n).comparison.watts) + " W"), 1),
					K("p", null, F(c.value ? "Für jede Viertelstunde zählt der Median von mindestens drei Tagen im Umkreis von 21 Kalendertagen, auch aus Vorjahren. Montag bis Freitag und Wochenenden werden getrennt betrachtet." : "Each quarter uses the median of at least three days within 21 calendar days, including previous years. Weekdays and weekends are separate."), 1),
					L(n).comparison.used.length ? (U(), W("p", uw, F(c.value ? "Passend" : "Matching") + " · " + F(L(n).comparison.used.map(l.value.day).join(", ")), 1)) : Y("", !0),
					(U(!0), W(H, null, V(E.value, (e) => (U(), W("details", { key: e.name }, [K("summary", null, F(e.name) + " · " + F(e.dates.length), 1), K("p", null, F(e.dates.join(", ")), 1)]))), 128))
				]), L(n).can_edit && L(n).has_history ? (U(), W("button", {
					key: 0,
					type: "button",
					disabled: !!L(r),
					onClick: y[4] ||= (e) => f.value?.showModal()
				}, F(c.value ? "Historie löschen" : "Clear history"), 9, dw)) : Y("", !0)]),
				K("dialog", {
					ref_key: "settings",
					ref: f,
					"aria-labelledby": "delete-consumption"
				}, [
					K("h2", fw, F(c.value ? "Verbrauchshistorie löschen?" : "Delete consumption history?"), 1),
					K("p", null, F(c.value ? "Alle Messwerte und gespeicherten Prognosen dieses Geräts werden endgültig gelöscht. Die Schalter bleiben unverändert." : "Permanently delete all readings and saved forecasts for this device. Both switches keep their settings."), 1),
					K("form", pw, [K("button", mw, F(c.value ? "Abbrechen" : "Cancel"), 1), K("button", {
						disabled: !!L(r),
						class: "consumption-delete",
						onClick: y[5] ||= (e) => L(o)("clear")
					}, F(c.value ? "Endgültig löschen" : "Delete permanently"), 9, hw)])
				], 512)
			], 8, nw)]), K("section", gw, [
				K("div", _w, [K("h2", vw, [q(Z, {
					name: "chart",
					badge: ""
				}), J(F(c.value ? "Verbrauch im Verlauf" : "Consumption over time"), 1)]), K("div", {
					class: "consumption-periods",
					role: "group",
					"aria-label": c.value ? "Zeitraum" : "Period"
				}, [(U(), W(H, null, V([
					1,
					7,
					30
				], (e) => K("button", {
					key: e,
					disabled: !!L(r),
					"aria-pressed": !h.value && "days" in L(s) && L(s).days === e,
					onClick: (t) => O(e)
				}, F(e === 1 ? c.value ? "Nacht" : "Night" : e + (c.value ? " Nächte" : " nights")), 9, bw)), 64)), K("button", {
					"aria-pressed": h.value,
					disabled: !!L(r),
					onClick: k
				}, F(c.value ? "Zeitraum" : "Custom"), 9, xw)], 8, yw)]),
				h.value ? (U(), W("form", {
					key: 0,
					class: "consumption-range",
					onSubmit: po(A, ["prevent"])
				}, [
					K("label", null, [J(F(c.value ? "Von" : "From"), 1), R(K("input", {
						type: "date",
						"onUpdate:modelValue": y[6] ||= (e) => _.value = e,
						required: "",
						min: g.value?.min,
						max: v.value || g.value?.max
					}, null, 8, Sw), [[to, _.value]])]),
					K("label", null, [J(F(c.value ? "Bis" : "To"), 1), R(K("input", {
						type: "date",
						"onUpdate:modelValue": y[7] ||= (e) => v.value = e,
						required: "",
						min: _.value || g.value?.min,
						max: g.value?.max
					}, null, 8, Cw), [[to, v.value]])]),
					K("button", { disabled: !!L(r) }, F(c.value ? "Zeitraum anzeigen" : "Show period"), 9, ww)
				], 32)) : Y("", !0),
				K("div", {
					ref_key: "printArea",
					ref: p,
					class: "consumption-report"
				}, [
					K("h3", null, F(D.value), 1),
					K("p", Tw, F(c.value ? "Stand" : "As of") + " " + F(l.value.stamp(L(n).now)) + " · " + F(L(n).zone), 1),
					q(zC, {
						language: e.language,
						zone: L(n).zone,
						nights: u.value.nights
					}, null, 8, [
						"language",
						"zone",
						"nights"
					]),
					K("dl", Ew, [
						K("div", null, [K("dt", null, F(c.value ? "Gemessen" : "Measured"), 1), K("dd", null, F(l.value.kwh(u.value.actual)), 1)]),
						K("div", null, [K("dt", null, F(c.value ? "Prognose" : "Forecast"), 1), K("dd", null, F(l.value.kwh(u.value.predicted)), 1)]),
						K("div", null, [K("dt", null, F(c.value ? "Abweichung" : "Difference"), 1), K("dd", null, F(j(u.value.actual, u.value.predicted)), 1)]),
						K("div", null, [K("dt", null, F(c.value ? "Messabdeckung" : "Coverage"), 1), K("dd", null, F(l.value.percent(u.value.coverage, u.value.elapsed)), 1)])
					]),
					u.value.measuredTotal !== null && u.value.actual !== null && u.value.measuredTotal - u.value.actual > 5e-4 ? (U(), W("p", Dw, F(c.value ? "Gesamter gemessener Restbedarf einschließlich Zeiten ohne Prognose" : "Total measured residual demand including times without a forecast") + " · " + F(l.value.kwh(u.value.measuredTotal)), 1)) : Y("", !0),
					K("p", null, F(c.value ? "Jeweils 12 Uhr am Vortag bis 12 Uhr am gewählten Datum" : "From noon on the previous day to noon on the selected date") + " · " + F(L(n).zone) + ". " + F(c.value ? "Verglichen werden nur Zeiten mit Messung und Prognose. Positive Werte bedeuten eine Überschätzung. Fehlt für eine Viertelstunde das saisonale Profil, zeigt die Kurve die Kurzzeitschätzung." : "Only periods with readings and forecasts are compared. Positive differences indicate overestimates. The chart uses the short-term estimate when a quarter has no seasonal profile."), 1),
					K("p", null, F(c.value ? "Der Speicher erfasst den Restbedarf nach direktem Solarverbrauch. Bei leerem Speicher zählt der bereinigte Netzbezug. Fehlende Messzeiten bleiben offen." : "The battery measures demand after direct solar consumption. When empty, adjusted grid import is used. Missing readings remain gaps."), 1),
					K("details", Ow, [
						K("summary", null, F(c.value ? "Prognosegüte" : "Forecast accuracy") + " · " + F(u.value.count) + " " + F(c.value ? "Viertelstunden" : "quarters"), 1),
						K("h3", kw, F(c.value ? "Prognosegüte" : "Forecast accuracy") + " · " + F(u.value.count) + " " + F(c.value ? "Viertelstunden" : "quarter hours"), 1),
						K("p", null, F(c.value ? "Mittlerer absoluter Fehler beider Schätzungen auf denselben abgeschlossenen Viertelstunden. Verglichen wird die letzte Schätzung vor Intervallbeginn." : "Mean absolute error for both methods over the same completed quarters, using the last forecast issued before each interval."), 1),
						K("dl", Aw, [
							K("div", null, [K("dt", null, F(c.value ? "Saisonal" : "Seasonal"), 1), K("dd", null, F(l.value.kwh(u.value.seasonalError, !0)), 1)]),
							K("div", null, [K("dt", null, F(c.value ? "Kurzzeit" : "Short-term"), 1), K("dd", null, F(l.value.kwh(u.value.shortError, !0)), 1)]),
							K("div", null, [K("dt", null, F(c.value ? "Vergleichsabdeckung" : "Paired coverage"), 1), K("dd", null, F(l.value.percent(u.value.paired, u.value.elapsed)), 1)])
						])
					]),
					K("details", jw, [
						K("summary", null, [J(F(c.value ? "Werte als Tabelle" : "View data table") + " ", 1), K("small", null, " · " + F(c.value ? "Aufgeklappt auch im PDF" : "Expand to include in PDF"), 1)]),
						K("h3", Mw, F(c.value ? "Messwerte und Prognosen" : "Readings and forecasts"), 1),
						K("div", Nw, [K("table", null, [K("thead", null, [K("tr", null, [
							K("th", null, F(u.value.nights.length === 1 ? c.value ? "Uhrzeit" : "Time" : c.value ? "Nacht zum" : "Night ending"), 1),
							K("th", null, F(c.value ? "Gemessen" : "Measured"), 1),
							K("th", null, F(c.value ? "Prognose" : "Forecast"), 1),
							K("th", null, F(c.value ? "Abweichung" : "Difference"), 1),
							K("th", null, F(c.value ? "Abdeckung" : "Coverage"), 1)
						])]), u.value.nights.length === 1 ? (U(), W("tbody", Pw, [(U(!0), W(H, null, V(u.value.nights[0].slots, (e) => (U(), W("tr", { key: e.start }, [
							K("th", null, [u.value.nights[0].end - u.value.nights[0].start === 86400 ? (U(), W(H, { key: 1 }, [J(F(l.value.clock(e.start)) + "–" + F(l.value.clock(e.start + L(900))), 1)], 64)) : (U(), W(H, { key: 0 }, [J(F(l.value.withZone(e.start)), 1)], 64))]),
							K("td", null, F(l.value.kwh(e.actual, !0)), 1),
							K("td", null, F(l.value.kwh(e.predicted, !0)), 1),
							K("td", null, F(j(e.actual, e.predicted)), 1),
							K("td", null, F(e.status === "future" ? "—" : l.value.percent(e.seconds, L(900))), 1)
						]))), 128))])) : (U(), W("tbody", Fw, [(U(!0), W(H, null, V(u.value.nights, (e) => (U(), W("tr", { key: e.start }, [
							K("th", null, F(l.value.day(e.date)), 1),
							K("td", null, F(l.value.kwh(e.actual)), 1),
							K("td", null, F(l.value.kwh(e.predicted)), 1),
							K("td", null, F(j(e.actual, e.predicted)), 1),
							K("td", null, [J(F(l.value.percent(e.seconds, e.end - e.start)) + " ", 1), e.seconds < e.end - e.start - .01 ? (U(), W("small", Iw, F(c.value ? "unvollständig" : "incomplete"), 1)) : Y("", !0)])
						]))), 128))]))])])
					])
				], 512),
				K("div", Lw, [K("button", {
					disabled: !w.value || !!L(r),
					onClick: N
				}, [q(Z, { name: "download" }), J(F(c.value ? "Als PDF exportieren" : "Export as PDF"), 1)], 8, Rw), K("button", {
					disabled: !w.value || !!L(r),
					onClick: M
				}, [q(Z, { name: "download" }), J(F(c.value ? "CSV herunterladen" : "Download CSV"), 1)], 8, zw)]),
				m.value ? (U(), W("p", Bw, F(c.value ? "Druckansicht konnte nicht geöffnet werden. Bitte Pop-ups zulassen." : "Unable to open the print view. Allow pop-ups to export."), 1)) : Y("", !0)
			])], 64)) : Y("", !0)
		]));
	}
}), [["styles", [".consumption-view{font-variant-numeric:tabular-nums;grid-template-columns:minmax(0,1fr);gap:16px;min-width:0;line-height:1.45;display:grid}.consumption-heading,.consumption-info,.consumption-actions,.consumption-range,.consumption-settings form{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px 18px;display:flex}.consumption-view>.consumption-heading{margin-block:-10px -8px}.consumption-view :is(button,input[type=date]),.consumption-back{min-height:44px;font:inherit;background:var(--sax-surface);color:var(--sax-green);border:1px solid var(--sax-border);cursor:pointer;border-radius:11px;justify-content:center;align-items:center;gap:7px;padding:8px 14px;font-weight:550;text-decoration:none;display:inline-flex}.consumption-view button:hover:not(:disabled){background:color-mix(in srgb, var(--sax-green) 8%, var(--sax-surface))}.consumption-view button:disabled{opacity:.55;cursor:default}.consumption-view .consumption-back,.consumption-view .consumption-refresh,.consumption-info button{background:0 0;border:0;padding:4px}.consumption-back svg{transform:rotate(180deg)}.consumption-view .consumption-progress:empty{display:none}.consumption-view .consumption-progress{color:var(--sax-green);margin:0}.consumption-view .consumption-error,.consumption-view .consumption-delete{color:var(--error-color,#b53232)}.consumption-view .consumption-settings,.consumption-analysis{padding:clamp(16px,2.4cqw,26px)}.consumption-view .card-heading{min-height:44px;margin:0}.consumption-settings .status-switch{cursor:pointer;justify-content:space-between;margin-top:8px;font-size:16px}.consumption-settings p,.consumption-report p{color:var(--sax-muted);margin:4px 0 12px}.consumption-settings .status-switch+p{margin-top:-2px}.consumption-info{border-top:1px solid var(--sax-border);align-items:flex-start;padding-top:6px}.consumption-info details{flex:1;min-width:0}.consumption-info details[open]{flex-basis:100%}.consumption-view summary{color:var(--sax-green);cursor:pointer;min-height:44px;padding:12px 0;font-weight:550}.consumption-info button{color:var(--sax-muted);font-weight:400}.consumption-settings dialog{background:var(--sax-surface);border:1px solid var(--sax-border);color:inherit;border-radius:var(--sax-radius);max-width:min(430px,90%);padding:24px}.consumption-settings dialog::backdrop{background:#071d2480}.consumption-view .consumption-periods{flex-wrap:wrap;gap:4px;display:flex}.consumption-periods button{color:inherit;border:0}.consumption-view .consumption-periods button[aria-pressed=true],.consumption-view .consumption-periods button[aria-pressed=true]:hover{color:#fff;background:#007460}.consumption-range{justify-content:flex-start;align-items:flex-end;margin:12px 0}.consumption-range label{flex:1;gap:4px;min-width:138px;max-width:230px;display:grid}.consumption-range input[type=date]{min-width:0;color:inherit;width:100%;padding-inline:8px}.consumption-report h3{margin:14px 0 4px;font-size:16px;font-weight:550}.consumption-stats{background:color-mix(in srgb, var(--sax-green) 6%, var(--sax-surface));border-radius:14px;grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr));gap:12px;padding:16px 20px;font-size:14px;display:grid}.consumption-stats dt{color:var(--sax-muted)}.consumption-stats dd{letter-spacing:-.02em;margin:4px 0 0;font-size:clamp(17px,2cqw,22px);font-weight:550}.consumption-report>details{border-top:1px solid var(--sax-border)}.consumption-report .print-only{display:none}.consumption-scroll{max-height:410px;overflow:auto}.consumption-report table{border-collapse:collapse;white-space:nowrap;width:100%;font-size:14px}.consumption-report :is(td,th){border-bottom:1px solid var(--sax-border);text-align:right;padding:8px}.consumption-report th{font-weight:550}.consumption-report th:first-child{text-align:left}.consumption-report thead{background:var(--sax-surface);color:var(--sax-muted);position:sticky;top:0}.consumption-actions{justify-content:flex-end;gap:8px;margin-top:8px}@container sax-content (width<=610px){.consumption-stats{grid-template-columns:repeat(2,minmax(0,1fr));padding:14px}.consumption-periods{width:100%}.consumption-periods button{flex:auto;padding-inline:5px;font-size:14px}.consumption-actions button{width:100%}.consumption-settings .status-switch{font-size:15px}}@container sax-content (width<=380px){.consumption-view .consumption-periods{grid-template-columns:1fr 1fr;display:grid}}"]]]), Hw = ["lang"], Uw = { class: "topbar" }, Ww = { class: "header" }, Gw = ["aria-label"], Kw = { class: "brand" }, qw = { class: "brand-icon" }, Jw = ["aria-label"], Yw = [
	"href",
	"aria-current",
	"onClick"
], Xw = {
	key: 0,
	class: "status",
	role: "alert"
}, Zw = { class: "page-title" }, Qw = {
	key: 0,
	class: "status",
	role: "status"
}, $w = {
	class: "status",
	role: "status"
}, eT = ["href"], tT = {
	key: 8,
	class: "status"
}, nT = ["href"], rT = /* @__PURE__ */ Ga(/* @__PURE__ */ Eo(/* @__PURE__ */ B({
	__name: "Panel.ce",
	props: {
		hass: { type: Object },
		narrow: { type: Boolean },
		panel: { type: Object },
		route: { type: Object }
	},
	setup(e) {
		let t = e, n = Ja(), r = Es(() => t.hass, () => t.panel?.config?.entry_id);
		Fn(Ss, r);
		let i = X(() => t.hass?.language.toLowerCase().startsWith("de") ? "de" : "en"), a = X(() => ms[i.value]), o = X(() => !t.hass?.kioskMode && (t.narrow || t.hass?.dockedSidebar === "always_hidden")), s = X(() => `/${t.panel?.url_path || "sax-power-vue"}`), c = /* @__PURE__ */ I(t.route?.path ?? window.location.pathname), l = X(() => ps(c.value, s.value)), u = X(() => ["dynamisches-laden", "ladeautomatik"].includes(l.value) ? "stromtarif" : l.value), d = X(() => u.value === "tarifvergleich");
		z([() => r.ready.value, () => {
			let e = r.entity("sensor", "economics_current_import_price")?.state?.attributes ?? {};
			return JSON.stringify([
				e.tariff_type,
				e.base_price_eur_kwh,
				e.feed_in_price_eur_kwh,
				e.windows,
				e.price_sensor_entity_id,
				e.all_low_tariffs_enabled,
				e.storage_charging,
				r.entity("sensor", "charging_pv_forecast")?.state?.attributes.internal_pv,
				r.entity("sensor", "charging_pv_forecast")?.state?.attributes.source_entity_id
			]);
		}], ([e]) => {
			e && r.loadTariff().catch(() => {});
		}, { immediate: !0 });
		let f = X(() => fs.find((e) => e.path === u.value)), p = X(() => {
			let e = f.value;
			return e && "parent" in e ? e.parent : e?.path;
		}), m = /* @__PURE__ */ I();
		z(() => t.route?.path, (e) => {
			e !== void 0 && (c.value = e);
		}), z([l, u], ([e, t]) => {
			if (e === t) return;
			let n = `${s.value}/${t}`;
			c.value = n, window.history.replaceState(null, "", n), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !0 } })), xn(() => m.value?.focus());
		}, { immediate: !0 });
		function h() {
			c.value = window.location.pathname;
		}
		cr(() => {
			window.addEventListener("popstate", h), window.addEventListener("location-changed", h);
		}), ur(() => {
			window.removeEventListener("popstate", h), window.removeEventListener("location-changed", h);
		});
		function g(e, t) {
			e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || (e.preventDefault(), window.location.pathname !== t && (window.history.pushState(null, "", t), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !1 } }))), h(), xn(() => m.value?.focus()));
		}
		function _() {
			n?.dispatchEvent(new CustomEvent("hass-toggle-menu", {
				bubbles: !0,
				composed: !0
			}));
		}
		return (t, n) => (U(), W("div", {
			class: de(["dashboard", { narrow: e.narrow }]),
			lang: i.value
		}, [K("div", Uw, [K("header", Ww, [o.value ? (U(), W("button", {
			key: 0,
			class: "menu-button",
			type: "button",
			"aria-label": a.value.menu,
			onClick: _
		}, [...n[2] ||= [K("svg", {
			viewBox: "0 0 24 24",
			"aria-hidden": "true"
		}, [K("path", { d: "M4 6h16M4 12h16M4 18h16" })], -1)]], 8, Gw)) : Y("", !0), K("div", Kw, [K("span", qw, [q(Z, { name: "battery" })]), n[3] ||= K("span", null, "SAX Power", -1)])]), K("nav", {
			class: "navigation",
			"aria-label": a.value.navigation
		}, [(U(!0), W(H, null, V(L(ds), (e) => (U(), W("a", {
			key: e.path,
			href: `${s.value}/${e.path}`,
			"aria-current": p.value === e.path ? u.value === e.path ? "page" : "location" : void 0,
			onClick: (t) => g(t, `${s.value}/${e.path}`)
		}, [q(Z, { name: e.icon }, null, 8, ["name"]), J(F(e[i.value]), 1)], 8, Yw))), 128))], 8, Jw)]), K("main", null, [L(r).error.value && !d.value ? (U(), W("p", Xw, F(L(r).error.value), 1)) : Y("", !0), (U(), W("section", {
			key: e.panel?.config?.entry_id,
			class: de(["section", { "section--overview": f.value && !d.value }]),
			"aria-labelledby": "section-heading"
		}, [
			K("div", Zw, [K("h1", {
				id: "section-heading",
				ref_key: "heading",
				ref: m,
				tabindex: "-1"
			}, [f.value?.path === "tarifvergleich" ? (U(), G(us, {
				key: 0,
				page: f.value.path
			}, null, 8, ["page"])) : Y("", !0), J(F(f.value?.[i.value] ?? a.value.notFound), 1)], 512)]),
			(U(), G(nr, null, [d.value ? (U(), G(lx, {
				key: 0,
				language: i.value,
				hass: e.hass,
				"storage-scope": e.panel?.config?.entry_id
			}, null, 8, [
				"language",
				"hass",
				"storage-scope"
			])) : Y("", !0)], 1024)),
			d.value ? Y("", !0) : (U(), W(H, { key: 0 }, [e.hass ? e.panel?.config?.entry_id ? u.value === "allgemein" ? (U(), G(uv, {
				key: 2,
				hass: e.hass,
				"entry-id": e.panel.config.entry_id,
				"base-path": s.value,
				onNavigate: g
			}, null, 8, [
				"hass",
				"entry-id",
				"base-path"
			])) : u.value === "pv-prognose" ? (U(), G(iC, {
				key: 3,
				hass: e.hass,
				"entry-id": e.panel.config.entry_id,
				language: i.value
			}, null, 8, [
				"hass",
				"entry-id",
				"language"
			])) : u.value === "verbrauchsprognose" ? (U(), G(Vw, {
				key: 4,
				hass: e.hass,
				"entry-id": e.panel.config.entry_id,
				language: i.value,
				"base-path": s.value,
				onNavigate: g
			}, null, 8, [
				"hass",
				"entry-id",
				"language",
				"base-path"
			])) : u.value === "netzdienliches-laden" ? (U(), G(Uv, {
				key: 5,
				"base-path": s.value,
				onNavigate: g,
				hass: e.hass
			}, null, 8, ["base-path", "hass"])) : u.value === "stromtarif" || u.value === "laden" ? (U(), G(jh, {
				key: 6,
				"charging-only": u.value === "laden",
				"base-path": s.value,
				onNavigate: g,
				hass: e.hass
			}, null, 8, [
				"charging-only",
				"base-path",
				"hass"
			])) : u.value === "ersparnis" ? (U(), G(rS, {
				key: 7,
				hass: e.hass,
				"entry-id": e.panel?.config?.entry_id
			}, null, 8, ["hass", "entry-id"])) : (U(), W("div", tT, [K("p", null, F(a.value.notFoundDescription), 1), K("a", {
				href: `${s.value}/allgemein`,
				onClick: n[1] ||= (e) => g(e, `${s.value}/allgemein`)
			}, F(a.value.returnToOverview), 9, nT)])) : (U(), W(H, { key: 1 }, [K("p", $w, F(a.value.missingEntry), 1), u.value === "stromtarif" ? (U(), W("a", {
				key: 0,
				class: "status-link sax-card",
				href: s.value + "/tarifvergleich",
				onClick: n[0] ||= (e) => g(e, s.value + "/tarifvergleich")
			}, F(i.value === "de" ? "Tarifvergleich" : "Tariff comparison"), 9, eT)) : Y("", !0)], 64)) : (U(), W("p", Qw, F(a.value.loading), 1))], 64))
		], 2))])], 10, Hw));
	}
}), [["styles", [".entity-control{color:var(--primary-text-color,#212121);flex-wrap:wrap;align-items:center;gap:12px 24px;padding:20px;display:flex}.entity-control__description{overflow-wrap:anywhere;flex:200px;min-width:0}.entity-control__name{font-weight:500;line-height:1.5;display:block}.entity-control__value{color:var(--secondary-text-color,#666);margin:4px 0 0;font-size:.9em;line-height:1.5}.entity-control__input{flex-wrap:wrap;align-items:center;gap:8px;max-width:100%;display:flex}.entity-control__switch-target{cursor:pointer;justify-content:center;align-items:center;min-width:44px;min-height:44px;display:flex}.entity-control__switch-target:has(:disabled){cursor:not-allowed}.entity-control input,.entity-control select,.entity-control button{border:1px solid var(--divider-color,#767676);max-width:100%;min-height:44px;color:inherit;background:var(--card-background-color,#fff);font:inherit;border-radius:6px;padding:8px 12px}.entity-control input[type=number]{width:120px}.entity-control input[type=checkbox]{width:22px;height:22px;min-height:22px;accent-color:var(--primary-color,#03a9f4);cursor:pointer;flex-shrink:0;margin:0;padding:0}.entity-control button{border-color:var(--primary-color,#03a9f4);color:var(--primary-text-color,#212121);cursor:pointer}.entity-control :disabled{cursor:not-allowed;opacity:.6}.entity-control input:focus-visible,.entity-control select:focus-visible,.entity-control button:focus-visible{outline:2px solid var(--primary-color,#03a9f4);outline-offset:2px}.entity-control__feedback{color:var(--secondary-text-color,#666);flex-basis:100%;line-height:1.5}.entity-control__feedback:empty{display:none}.entity-control__feedback p{margin:0}.entity-control__error{color:var(--error-color,#b71c1c)}.entity-control__confirmation{border:1px solid var(--divider-color,#767676);background:var(--card-background-color,#fff);width:min(440px,100vw - 32px);max-height:calc(100vh - 32px);color:var(--primary-text-color,#212121);border-radius:12px;padding:24px;overflow:auto}.entity-control__confirmation::backdrop{background:#0000008c}.entity-control__confirmation h3{margin:0;font-size:20px;line-height:1.4}.entity-control__confirmation p{margin:16px 0 24px;line-height:1.6}.entity-control__confirmation-actions{justify-content:flex-end}@container sax-content (width>=860px){.entity-control{gap:8px 12px;padding:14px}.entity-control__description{flex-basis:140px}.entity-control__value{margin-top:2px;font-size:14px}.entity-control input[type=number]{width:104px}}:host :is(input,select,textarea):is([aria-invalid=true],:user-invalid:not([aria-invalid])){border-color:var(--error-color,#db4437);box-shadow:inset 0 0 0 1px var(--error-color,#db4437)}:where(.sax-card){border:1px solid var(--sax-border,var(--divider-color,#dce5e5));border-radius:var(--sax-radius,var(--ha-card-border-radius,20px));background:var(--sax-surface,var(--card-background-color,#fff));min-width:0;box-shadow:var(--sax-shadow,var(--ha-card-box-shadow,0 2px 6px #1f383c0a))}.card-heading{overflow-wrap:break-word;align-items:center;gap:12px;min-width:0;display:flex}@container sax-content (width<=520px){.card-heading{gap:9px}}", ":host{height:100%;color:var(--primary-text-color,#152e32);background:var(--primary-background-color,#f4f7f7);font-family:var(--paper-font-body1_-_font-family,-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, sans-serif);font-size:14px;display:block}*{box-sizing:border-box}.dashboard{--primary-color:var(--sax-green);--text-primary-color:var(--sax-surface);--sax-surface:var(--card-background-color,#fff);--sax-border:var(--ha-card-border-color,var(--divider-color,#dce5e5));--sax-muted:var(--secondary-text-color,#556b70);--sax-green:color-mix(in srgb, #009978 58%, var(--primary-text-color,#152e32));--sax-radius:var(--ha-card-border-radius,20px);--sax-shadow:var(--ha-card-box-shadow,0 2px 6px #1f383c0a);min-height:100%;accent-color:var(--sax-green);container:sax-panel/inline-size}.topbar{background:var(--sax-surface);border-bottom:1px solid var(--sax-border);grid-template-columns:1fr auto 1fr;align-items:center;gap:12px;min-height:70px;padding:0 clamp(16px,3cqi,40px);display:grid}.header,.brand,.navigation,.navigation a,.section-link,.page-title{align-items:center;gap:9px;display:flex}.brand{white-space:nowrap;letter-spacing:-.04em;font-size:20px;font-weight:620}.brand-icon{color:#fff;background:#006e5c;border-radius:11px;place-items:center;width:34px;height:34px;display:grid}.brand-icon svg{width:23px;height:23px}.menu-button{width:44px;height:44px;color:inherit;cursor:pointer;background:0 0;border:0;border-radius:50%;place-items:center;margin-left:-10px;display:grid}.menu-button svg{fill:none;stroke:currentColor;stroke-width:1.75px;stroke-linecap:round;width:24px;height:24px}.navigation{align-self:stretch;gap:clamp(8px,2.2cqi,32px)}.navigation a,.section-link{min-height:44px;color:var(--sax-muted);gap:7px;padding:8px;font-size:15px;font-weight:500;text-decoration:none}.navigation a{border-bottom:3px solid #0000;align-self:stretch;padding-top:11px}.navigation a[aria-current]{border-color:var(--sax-green);color:var(--sax-green);font-weight:650}.navigation a:hover,.section-link:hover{color:var(--sax-green);background:color-mix(in srgb, var(--sax-green) 6%, transparent)}a{color:inherit;text-underline-offset:3px}a:focus-visible,button:focus-visible,summary:focus-visible{outline-offset:-3px;outline:2px solid}main{max-width:1360px;margin:0 auto;padding:22px 24px 36px}main:has(.setup-start){padding-bottom:16px}.section{overflow-wrap:anywhere;container:sax-content/inline-size}.page-title{flex-wrap:wrap;justify-content:space-between;margin-bottom:12px}.section-link{color:var(--sax-green);background:var(--sax-surface);border:1px solid var(--sax-border);border-radius:11px;padding:8px 14px}.section-link svg{width:16px}.section--overview .page-title{clip-path:inset(50%);width:1px;height:1px;margin:0;position:absolute;overflow:hidden}h1,h2{letter-spacing:-.025em;font-weight:550;line-height:1.35}h1{align-items:center;gap:12px;margin:0;font-size:26px;display:flex}h1:focus{outline:none}h2{margin:0 0 12px;font-size:18px}.status{line-height:1.6}@container sax-panel (width<=1040px){.topbar{grid-template-columns:1fr auto}.navigation{gap:6px}}@container sax-panel (width<=810px){.topbar{grid-template-columns:1fr;gap:0;padding:0 12px}.header{min-height:54px;padding:8px 2px 2px}.navigation{justify-content:space-between;gap:2px}.navigation a{flex:auto;justify-content:center;padding-inline:4px;font-size:14px}main{padding:16px 12px 32px}h1{gap:7px;font-size:22px}.brand{font-size:18px}}@container sax-panel (width<=610px){.navigation svg{display:none}.page-title:has(.section-link) h1{font-size:20px}.section-link{gap:3px;padding:8px;font-size:14px}}@container sax-panel (width<=430px){.navigation a{text-align:center;padding-inline:2px;font-size:13px}}@container sax-panel (width<=365px){.navigation{flex-wrap:wrap}.navigation a{flex:30%}}@container sax-content (width<=360px){.page-title:has(.section-link){grid-template-columns:minmax(0,1fr) auto;gap:6px;display:grid}.page-title:has(.section-link) h1{font-size:18px}}"]]]));
customElements.get("sax-power-vue-panel") || customElements.define("sax-power-vue-panel", rT);
//#endregion
export { rT as SaxPowerVuePanel };
