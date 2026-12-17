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
function F(e) {
	let t = "";
	if (_(e)) t = e;
	else if (d(e)) for (let n = 0; n < e.length; n++) {
		let r = F(e[n]);
		r && (t += r + " ");
	}
	else if (y(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var de = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", fe = /* @__PURE__ */ e(de);
de + "";
function pe(e) {
	return !!e || e === "";
}
function me(e, t) {
	if (e.length !== t.length) return !1;
	let n = !0;
	for (let r = 0; n && r < e.length; r++) n = ge(e[r], t[r]);
	return n;
}
function he(e, t) {
	if (e.size !== t.size) return !1;
	let n = Array.from(t), r = new Uint8Array(n.length);
	for (let t of e) {
		let e = -1;
		for (let i = 0; i < n.length; i++) if (!r[i] && ge(t, n[i])) {
			e = i;
			break;
		}
		if (e < 0) return !1;
		r[e] = 1;
	}
	return !0;
}
function ge(e, t) {
	if (e === t) return !0;
	let n = m(e), r = m(t);
	if (n || r) return n && r ? e.getTime() === t.getTime() : !1;
	if (n = v(e), r = v(t), n || r) return e === t;
	if (n = d(e), r = d(t), n || r) return n && r ? me(e, t) : !1;
	if (n = y(e), r = y(t), n || r) {
		if (!n || !r) return !1;
		if (n = f(e), r = f(t), n || r || (n = p(e), r = p(t), n || r)) return n && r ? he(e, t) : !1;
		if (Object.keys(e).length !== Object.keys(t).length) return !1;
		for (let n in e) {
			let r = e.hasOwnProperty(n), i = t.hasOwnProperty(n);
			if (r && !i || !r && i || !ge(e[n], t[n])) return !1;
		}
	}
	return String(e) === String(t);
}
function _e(e, t) {
	return e.findIndex((e) => ge(e, t));
}
var ve = (e) => !!(e && e.__v_isRef === !0), I = (e) => _(e) ? e : e == null ? "" : d(e) || y(e) && (e.toString === x || !g(e.toString)) ? ve(e) ? I(e.value) : JSON.stringify(e, ye, 2) : String(e), ye = (e, t) => ve(t) ? ye(e, t.value) : f(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[be(t, r) + " =>"] = n, e), {}) } : p(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => be(e)) } : v(t) ? be(t) : y(t) && !d(t) && !w(t) ? String(t) : t, be = (e, t = "") => v(e) ? `Symbol(${e.description ?? t})` : e, xe, Se = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && xe && (xe.active ? (this.parent = xe, this.index = (xe.scopes || (xe.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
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
			let t = xe;
			try {
				return xe = this, e();
			} finally {
				xe = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = xe, xe = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (xe === this) xe = this.prevScope;
			else {
				let e = xe;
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
function Ce() {
	return xe;
}
function we(e, t = !1) {
	xe && xe.cleanups.push(e);
}
var Te, Ee = /* @__PURE__ */ new WeakSet(), De = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, xe && (xe.active ? xe.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, Ee.has(this) && (Ee.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || je(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, We(this), Pe(this);
		let e = Te, t = Be;
		Te = this, Be = !0;
		try {
			return this.fn();
		} finally {
			Fe(this), Te = e, Be = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) Re(e);
			this.deps = this.depsTail = void 0, We(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? Ee.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		Ie(this) && this.run();
	}
	get dirty() {
		return Ie(this);
	}
}, Oe = 0, ke, Ae;
function je(e, t = !1) {
	if (e.flags |= 8, t) {
		e.next = Ae, Ae = e;
		return;
	}
	e.next = ke, ke = e;
}
function Me() {
	Oe++;
}
function Ne() {
	if (--Oe > 0) return;
	if (Ae) {
		let e = Ae;
		for (Ae = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; ke;) {
		let t = ke;
		for (ke = void 0; t;) {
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
function Pe(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Fe(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), Re(r), ze(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function Ie(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (Le(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function Le(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Ge) || (e.globalVersion = Ge, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Ie(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = Te, r = Be;
	Te = e, Be = !0;
	try {
		Pe(e);
		let n = e.fn(e._value);
		(t.version === 0 || ee(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		Te = n, Be = r, Fe(e), e.flags &= -3;
	}
}
function Re(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) Re(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function ze(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var Be = !0, Ve = [];
function He() {
	Ve.push(Be), Be = !1;
}
function Ue() {
	let e = Ve.pop();
	Be = e === void 0 || e;
}
function We(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = Te;
		Te = void 0;
		try {
			t();
		} finally {
			Te = e;
		}
	}
}
var Ge = 0, Ke = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, qe = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!Te || !Be || Te === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== Te) t = this.activeLink = new Ke(Te, this), Te.deps ? (t.prevDep = Te.depsTail, Te.depsTail.nextDep = t, Te.depsTail = t) : Te.deps = Te.depsTail = t, Je(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = Te.depsTail, t.nextDep = void 0, Te.depsTail.nextDep = t, Te.depsTail = t, Te.deps === t && (Te.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, Ge++, this.notify(e);
	}
	notify(e) {
		Me();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			Ne();
		}
	}
};
function Je(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) Je(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var Ye = /* @__PURE__ */ new WeakMap(), Xe = /* @__PURE__ */ Symbol(""), Ze = /* @__PURE__ */ Symbol(""), Qe = /* @__PURE__ */ Symbol("");
function $e(e, t, n) {
	if (Be && Te) {
		let t = Ye.get(e);
		t || Ye.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new qe()), r.map = t, r.key = n), r.track();
	}
}
function et(e, t, n, r, i, a) {
	let o = Ye.get(e);
	if (!o) {
		Ge++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (Me(), t === "clear") o.forEach(s);
	else {
		let i = d(e), a = i && T(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === Qe || !v(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(Qe)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(Xe)), f(e) && s(o.get(Ze)));
				break;
			case "delete":
				i || (s(o.get(Xe)), f(e) && s(o.get(Ze)));
				break;
			case "set": f(e) && s(o.get(Xe));
		}
	}
	Ne();
}
function tt(e) {
	let t = /* @__PURE__ */ Ht(e);
	return t === e ? t : ($e(t, "iterate", Qe), /* @__PURE__ */ Bt(e) ? t : t.map(Wt));
}
function nt(e) {
	return $e(e = /* @__PURE__ */ Ht(e), "iterate", Qe), e;
}
function rt(e, t) {
	return /* @__PURE__ */ zt(e) ? Gt(/* @__PURE__ */ Rt(e) ? Wt(t) : t) : Wt(t);
}
var it = {
	__proto__: null,
	[Symbol.iterator]() {
		return at(this, Symbol.iterator, (e) => rt(this, e));
	},
	concat(...e) {
		return tt(this).concat(...e.map((e) => d(e) ? tt(e) : e));
	},
	entries() {
		return at(this, "entries", (e) => (e[1] = rt(this, e[1]), e));
	},
	every(e, t) {
		return st(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return st(this, "filter", e, t, (e) => e.map((e) => rt(this, e)), arguments);
	},
	find(e, t) {
		return st(this, "find", e, t, (e) => rt(this, e), arguments);
	},
	findIndex(e, t) {
		return st(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return st(this, "findLast", e, t, (e) => rt(this, e), arguments);
	},
	findLastIndex(e, t) {
		return st(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return st(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return lt(this, "includes", e);
	},
	indexOf(...e) {
		return lt(this, "indexOf", e);
	},
	join(e) {
		return tt(this).join(e);
	},
	lastIndexOf(...e) {
		return lt(this, "lastIndexOf", e);
	},
	map(e, t) {
		return st(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return ut(this, "pop");
	},
	push(...e) {
		return ut(this, "push", e);
	},
	reduce(e, ...t) {
		return ct(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return ct(this, "reduceRight", e, t);
	},
	shift() {
		return ut(this, "shift");
	},
	some(e, t) {
		return st(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return ut(this, "splice", e);
	},
	toReversed() {
		return tt(this).toReversed();
	},
	toSorted(e) {
		return tt(this).toSorted(e);
	},
	toSpliced(...e) {
		return tt(this).toSpliced(...e);
	},
	unshift(...e) {
		return ut(this, "unshift", e);
	},
	values() {
		return at(this, "values", (e) => rt(this, e));
	}
};
function at(e, t, n) {
	let r = nt(e), i = r[t]();
	return r !== e && !/* @__PURE__ */ Bt(e) && (i._next = i.next, i.next = () => {
		let e = i._next();
		return e.done || (e.value = n(e.value)), e;
	}), i;
}
var ot = Array.prototype;
function st(e, t, n, r, i, a) {
	let o = nt(e), s = o !== e && !/* @__PURE__ */ Bt(e), c = o[t];
	if (c !== ot[t]) {
		let t = c.apply(e, a);
		return s ? Wt(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, rt(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function ct(e, t, n, r) {
	let i = nt(e), a = i !== e && !/* @__PURE__ */ Bt(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = rt(e, t)), n.call(this, t, rt(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? rt(e, c) : c;
}
function lt(e, t, n) {
	let r = /* @__PURE__ */ Ht(e);
	$e(r, "iterate", Qe);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ Vt(n[0]) ? (n[0] = /* @__PURE__ */ Ht(n[0]), r[t](...n)) : i;
}
function ut(e, t, n = []) {
	He(), Me();
	let r = (/* @__PURE__ */ Ht(e))[t].apply(e, n);
	return Ne(), Ue(), r;
}
var dt = /* @__PURE__ */ e("__proto__,__v_isRef,__isVue"), ft = new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(v));
function pt(e) {
	v(e) || (e = String(e));
	let t = /* @__PURE__ */ Ht(this);
	return $e(t, "has", e), t.hasOwnProperty(e);
}
var mt = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? Mt : jt : i ? At : kt).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = d(e);
		if (!r) {
			let e;
			if (a && (e = it[t])) return e;
			if (t === "hasOwnProperty") return pt;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ Kt(e) ? e : n);
		if ((v(t) ? ft.has(t) : dt(t)) || (r || $e(e, "get", t), i)) return o;
		if (/* @__PURE__ */ Kt(o)) {
			let e = a && T(t) ? o : o.value;
			return r && y(e) ? /* @__PURE__ */ It(e) : e;
		}
		return y(o) ? r ? /* @__PURE__ */ It(o) : /* @__PURE__ */ Pt(o) : o;
	}
}, ht = class extends mt {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = d(e) && T(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ zt(i);
			if (!/* @__PURE__ */ Bt(n) && !/* @__PURE__ */ zt(n) && (i = /* @__PURE__ */ Ht(i), n = /* @__PURE__ */ Ht(n)), !a && /* @__PURE__ */ Kt(i) && !/* @__PURE__ */ Kt(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : u(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ Kt(e) ? e : r);
		return e === /* @__PURE__ */ Ht(r) && s && (o ? ee(n, i) && et(e, "set", t, n, i) : et(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = u(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && et(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return (!v(t) || !ft.has(t)) && $e(e, "has", t), n;
	}
	ownKeys(e) {
		return $e(e, "iterate", d(e) ? "length" : Xe), Reflect.ownKeys(e);
	}
}, gt = class extends mt {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, _t = /* @__PURE__ */ new ht(), vt = /* @__PURE__ */ new gt(), yt = /* @__PURE__ */ new ht(!0), bt = (e) => e, xt = (e) => Reflect.getPrototypeOf(e);
function St(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ Ht(i), o = f(a), c = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, u = i[e](...r), d = n ? bt : t ? Gt : Wt;
		return !t && $e(a, "iterate", l ? Ze : Xe), s(Object.create(u), { next() {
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
function Ct(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function wt(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ Ht(r), a = /* @__PURE__ */ Ht(n);
			e || (ee(n, a) && $e(i, "get", n), $e(i, "get", a));
			let { has: o } = xt(i), s = t ? bt : e ? Gt : Wt;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && $e(/* @__PURE__ */ Ht(t), "iterate", Xe), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ Ht(n), i = /* @__PURE__ */ Ht(t);
			return e || (ee(t, i) && $e(r, "has", t), $e(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ Ht(a), s = t ? bt : e ? Gt : Wt;
			return !e && $e(o, "iterate", Xe), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return s(n, e ? {
		add: Ct("add"),
		set: Ct("set"),
		delete: Ct("delete"),
		clear: Ct("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ Ht(this), r = xt(n), i = /* @__PURE__ */ Ht(e), a = !t && !/* @__PURE__ */ Bt(e) && !/* @__PURE__ */ zt(e) ? i : e;
			return r.has.call(n, a) || ee(e, a) && r.has.call(n, e) || ee(i, a) && r.has.call(n, i) || (n.add(a), et(n, "add", a, a)), this;
		},
		set(e, n) {
			!t && !/* @__PURE__ */ Bt(n) && !/* @__PURE__ */ zt(n) && (n = /* @__PURE__ */ Ht(n));
			let r = /* @__PURE__ */ Ht(this), { has: i, get: a } = xt(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ Ht(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? ee(n, s) && et(r, "set", e, n, s) : et(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ Ht(this), { has: n, get: r } = xt(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ Ht(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && et(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ Ht(this), t = e.size !== 0, n = e.clear();
			return t && et(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = St(r, e, t);
	}), n;
}
function Tt(e, t) {
	let n = wt(e, t);
	return (t, r, i) => r === "__v_isReactive" ? !e : r === "__v_isReadonly" ? e : r === "__v_raw" ? t : Reflect.get(u(n, r) && r in t ? n : t, r, i);
}
var Et = { get: /* @__PURE__ */ Tt(!1, !1) }, Dt = { get: /* @__PURE__ */ Tt(!1, !0) }, Ot = { get: /* @__PURE__ */ Tt(!0, !1) }, kt = /* @__PURE__ */ new WeakMap(), At = /* @__PURE__ */ new WeakMap(), jt = /* @__PURE__ */ new WeakMap(), Mt = /* @__PURE__ */ new WeakMap();
function Nt(e) {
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
function Pt(e) {
	return /* @__PURE__ */ zt(e) ? e : Lt(e, !1, _t, Et, kt);
}
// @__NO_SIDE_EFFECTS__
function Ft(e) {
	return Lt(e, !1, yt, Dt, At);
}
// @__NO_SIDE_EFFECTS__
function It(e) {
	return Lt(e, !0, vt, Ot, jt);
}
function Lt(e, t, n, r, i) {
	if (!y(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = Nt(C(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function Rt(e) {
	return /* @__PURE__ */ zt(e) ? /* @__PURE__ */ Rt(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function zt(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function Bt(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Vt(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function Ht(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ Ht(t) : e;
}
function Ut(e) {
	return !u(e, "__v_skip") && Object.isExtensible(e) && ne(e, "__v_skip", !0), e;
}
var Wt = (e) => y(e) ? /* @__PURE__ */ Pt(e) : e, Gt = (e) => y(e) ? /* @__PURE__ */ It(e) : e;
// @__NO_SIDE_EFFECTS__
function Kt(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function L(e) {
	return Jt(e, !1);
}
// @__NO_SIDE_EFFECTS__
function qt(e) {
	return Jt(e, !0);
}
function Jt(e, t) {
	return /* @__PURE__ */ Kt(e) ? e : new Yt(e, t);
}
var Yt = class {
	constructor(e, t) {
		this.dep = new qe(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ Ht(e), this._value = t ? e : Wt(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ Bt(e) || /* @__PURE__ */ zt(e);
		e = n ? e : /* @__PURE__ */ Ht(e), ee(e, t) && (this._rawValue = e, this._value = n ? e : Wt(e), this.dep.trigger());
	}
};
function R(e) {
	return /* @__PURE__ */ Kt(e) ? e.value : e;
}
var Xt = {
	get: (e, t, n) => t === "__v_raw" ? e : R(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ Kt(i) && !/* @__PURE__ */ Kt(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function Zt(e) {
	return /* @__PURE__ */ Rt(e) ? e : new Proxy(e, Xt);
}
var Qt = class {
	constructor(e) {
		this.__v_isRef = !0, this._value = void 0;
		let t = this.dep = new qe(), { get: n, set: r } = e(t.track.bind(t), t.trigger.bind(t));
		this._get = n, this._set = r;
	}
	get value() {
		return this._value = this._get();
	}
	set value(e) {
		this._set(e);
	}
};
function $t(e) {
	return new Qt(e);
}
var en = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new qe(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Ge - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && Te !== this) return je(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return Le(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function tn(e, t, n = !1) {
	let r, i;
	return g(e) ? r = e : (r = e.get, i = e.set), new en(r, i, n);
}
var nn = {}, rn = /* @__PURE__ */ new WeakMap(), an = void 0;
function on(e, t = !1, n = an) {
	if (n) {
		let t = rn.get(n);
		t || rn.set(n, t = []), t.push(e);
	}
}
function sn(e, n, i = t) {
	let { immediate: a, deep: o, once: s, scheduler: l, augmentJob: u, call: f } = i, p = (e) => o ? e : /* @__PURE__ */ Bt(e) || o === !1 || o === 0 ? cn(e, 1) : cn(e), m, h, _, v, y = !1, b = !1;
	if (/* @__PURE__ */ Kt(e) ? (h = () => e.value, y = /* @__PURE__ */ Bt(e)) : /* @__PURE__ */ Rt(e) ? (h = () => p(e), y = !0) : d(e) ? (b = !0, y = e.some((e) => /* @__PURE__ */ Rt(e) || /* @__PURE__ */ Bt(e)), h = () => e.map((e) => {
		if (/* @__PURE__ */ Kt(e)) return e.value;
		if (/* @__PURE__ */ Rt(e)) return p(e);
		if (g(e)) return f ? f(e, 2) : e();
	})) : h = g(e) ? n ? f ? () => f(e, 2) : e : () => {
		if (_) {
			He();
			try {
				_();
			} finally {
				Ue();
			}
		}
		let t = an;
		an = m;
		try {
			return f ? f(e, 3, [v]) : e(v);
		} finally {
			an = t;
		}
	} : r, n && o) {
		let e = h, t = o === !0 ? Infinity : o;
		h = () => cn(e(), t);
	}
	let x = Ce(), S = () => {
		m.stop(), x && x.active && c(x.effects, m);
	};
	if (s && n) {
		let e = n;
		n = (...t) => {
			let n = e(...t);
			return S(), n;
		};
	}
	let C = b ? Array(e.length).fill(nn) : nn, w = (e) => {
		if (m.flags & 1 && (m.dirty || e)) {
			if (n) {
				let t = m.run();
				if (e || o || y || (b ? t.some((e, t) => ee(e, C[t])) : ee(t, C))) {
					_ && _();
					let e = an;
					an = m;
					try {
						let e = [
							t,
							C === nn ? void 0 : b && C[0] === nn ? [] : C,
							v
						];
						C = t, f ? f(n, 3, e) : n(...e);
					} finally {
						an = e;
					}
				}
			} else m.run();
		}
	};
	return u && u(w), m = new De(h), m.scheduler = l ? () => l(w, !1) : w, v = (e) => on(e, !1, m), _ = m.onStop = () => {
		let e = rn.get(m);
		if (e) {
			if (f) f(e, 4);
			else for (let t of e) t();
			rn.delete(m);
		}
	}, n ? a ? w(!0) : C = m.run() : l ? l(w.bind(null, !0), !0) : m.run(), S.pause = m.pause.bind(m), S.resume = m.resume.bind(m), S.stop = S, S;
}
function cn(e, t = Infinity, n) {
	if (t <= 0 || !y(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ Kt(e)) cn(e.value, t, n);
	else if (d(e)) for (let r = 0; r < e.length; r++) cn(e[r], t, n);
	else if (p(e) || f(e)) e.forEach((e) => {
		cn(e, t, n);
	});
	else if (w(e)) {
		for (let r in e) cn(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && cn(e[r], t, n);
	}
	return e;
}
//#endregion
//#region node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function ln(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		dn(e, t, n);
	}
}
function un(e, t, n, r) {
	if (g(e)) {
		let i = ln(e, t, n, r);
		return i && b(i) && i.catch((e) => {
			dn(e, t, n);
		}), i;
	}
	if (d(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(un(e[a], t, n, r));
		return i;
	}
}
function dn(e, n, r, i = !0) {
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
			He(), ln(o, null, 10, [
				e,
				i,
				a
			]), Ue();
			return;
		}
	}
	fn(e, r, a, i, s);
}
function fn(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var pn = [], mn = -1, hn = [], gn = null, _n = 0, vn = /* @__PURE__ */ Promise.resolve(), yn = null;
function bn(e) {
	let t = yn || vn;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function xn(e) {
	let t = mn + 1, n = pn.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = pn[r], a = Dn(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function Sn(e) {
	if (!(e.flags & 1)) {
		let t = Dn(e), n = pn[pn.length - 1];
		!n || !(e.flags & 2) && t >= Dn(n) ? pn.push(e) : pn.splice(xn(t), 0, e), e.flags |= 1, Cn();
	}
}
function Cn() {
	yn ||= vn.then(On);
}
function wn(e) {
	if (!d(e)) gn && e.id === -1 ? gn.splice(_n + 1, 0, e) : e.flags & 1 || (hn.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) hn.push(e[t]);
	Cn();
}
function Tn(e, t, n = mn + 1) {
	for (; n < pn.length; n++) {
		let t = pn[n];
		if (t && t.flags & 2) {
			if (e && t.id !== e.uid) continue;
			pn.splice(n, 1), n--, t.flags & 4 && (t.flags &= -2), t(), t.flags & 4 || (t.flags &= -2);
		}
	}
}
function En(e) {
	if (hn.length) {
		let e = [...new Set(hn)].sort((e, t) => Dn(e) - Dn(t));
		if (hn.length = 0, gn) {
			for (let t = 0; t < e.length; t++) gn.push(e[t]);
			return;
		}
		for (gn = e, _n = 0; _n < gn.length; _n++) {
			let e = gn[_n];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		gn = null, _n = 0;
	}
}
var Dn = (e) => e.id == null ? e.flags & 2 ? -1 : Infinity : e.id;
function On(e) {
	try {
		for (mn = 0; mn < pn.length; mn++) {
			let e = pn[mn];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), ln(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; mn < pn.length; mn++) {
			let e = pn[mn];
			e && (e.flags &= -2);
		}
		mn = -1, pn.length = 0, En(e), yn = null, (pn.length || hn.length) && On(e);
	}
}
var kn = null, An = null;
function jn(e) {
	let t = kn;
	return kn = e, An = e && e.type.__scopeId || null, t;
}
function Mn(e, t = kn, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && yi(-1);
		let i = jn(t), a = hi.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = hi.length; e > a; e--) _i();
			jn(i), r._d && yi(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function z(e, n) {
	if (kn === null) return e;
	let r = Zi(kn), i = e.dirs ||= [];
	for (let e = 0; e < n.length; e++) {
		let [a, o, s, c = t] = n[e];
		a && (g(a) && (a = {
			mounted: a,
			updated: a
		}), a.deep && cn(o), i.push({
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
function Nn(e, t, n, r) {
	let i = e.dirs, a = t && t.dirs;
	for (let o = 0; o < i.length; o++) {
		let s = i[o];
		a && (s.oldValue = a[o].value);
		let c = s.dir[r];
		c && (He(), un(c, n, 8, [
			e.el,
			s,
			e,
			t
		]), Ue());
	}
}
function Pn(e, t) {
	if (Li) {
		let n = Li.provides, r = Li.parent && Li.parent.provides;
		r === n && (n = Li.provides = Object.create(r)), n[e] = t;
	}
}
function Fn(e, t, n = !1) {
	let r = Ri();
	if (r || Cr) {
		let i = Cr ? Cr._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && g(t) ? t.call(r && r.proxy) : t;
	}
}
var In = /* @__PURE__ */ Symbol.for("v-scx"), Ln = () => Fn(In);
function Rn(e, t) {
	return zn(e, null, { flush: "sync" });
}
function B(e, t, n) {
	return zn(e, t, n);
}
function zn(e, n, i = t) {
	let { immediate: a, deep: o, flush: c, once: l } = i, u = s({}, i), d = n && a || !n && c !== "post", f;
	if (Wi) {
		if (c === "sync") {
			let e = Ln();
			f = e.__watcherHandles ||= [];
		} else if (!d) {
			let e = () => {};
			return e.stop = r, e.resume = r, e.pause = r, e;
		}
	}
	let p = Li;
	u.call = (e, t, n) => un(e, p, t, n);
	let m = !1;
	c === "post" ? u.scheduler = (e) => {
		$r(e, p && p.suspense);
	} : c !== "sync" && (m = !0, u.scheduler = (e, t) => {
		t ? e() : Sn(e);
	}), u.augmentJob = (e) => {
		n && (e.flags |= 4), m && (e.flags |= 2, p && (e.id = p.uid, e.i = p));
	};
	let h = sn(e, n, u);
	return Wi && (f ? f.push(h) : d && h()), h;
}
var Bn = /* @__PURE__ */ Symbol("_vte"), Vn = (e) => e.__isTeleport, Hn = /* @__PURE__ */ Symbol("_leaveCb");
function Un(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== pi) {
			t = n;
			break;
		}
	}
	return t;
}
function Wn(e) {
	if (!er(e)) return Vn(e.type) && e.children ? Un(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && g(n.default)) return n.default();
	}
}
function Gn(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		Gn(Vn(n.type) && Wn(n) || n, t);
	} else e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function V(e, t) {
	return g(e) ? /* @__PURE__ */ s({ name: e.name }, t, { setup: e }) : e;
}
function Kn() {
	let e = Ri();
	return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function qn(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function Jn(e) {
	let n = Ri(), r = /* @__PURE__ */ qt(null);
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
function Yn(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var Xn = /* @__PURE__ */ new WeakMap();
function Zn(e, n, r, a, o = !1) {
	if (d(e)) {
		e.forEach((e, t) => Zn(e, n && (d(n) ? n[t] : n), r, a, o));
		return;
	}
	if ($n(a) && !o) {
		a.shapeFlag & 512 && a.type.__asyncResolved && a.component.subTree.component && Zn(e, n, r, a.component.subTree);
		return;
	}
	let s = a.shapeFlag & 4 ? Zi(a.component) : a.el, l = o ? null : s, { i: f, r: p } = e, m = n && n.r, h = f.refs === t ? f.refs = {} : f.refs, v = f.setupState, y = /* @__PURE__ */ Ht(v), b = v === t ? i : (e) => !Yn(h, e) && u(y, e), x = (e, t) => !(t && Yn(h, t));
	if (m != null && m !== p) {
		if (Qn(n), _(m)) h[m] = null, b(m) && (v[m] = null);
		else if (/* @__PURE__ */ Kt(m)) {
			let e = n;
			x(m, e.k) && (m.value = null), e.k && (h[e.k] = null);
		}
	}
	if (g(p)) ln(p, f, 12, [l, h]);
	else {
		let t = _(p), n = /* @__PURE__ */ Kt(p);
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
					i(), Xn.delete(e);
				};
				t.id = -1, Xn.set(e, t), $r(t, r);
			} else Qn(e), i();
		}
	}
}
function Qn(e) {
	let t = Xn.get(e);
	t && (t.flags |= 8, Xn.delete(e));
}
ae().requestIdleCallback, ae().cancelIdleCallback;
var $n = (e) => !!e.type.__asyncLoader, er = (e) => e.type.__isKeepAlive, tr = {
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
		let n = Ri(), r = n.ctx;
		if (!r.renderer) return () => {
			let e = t.default && t.default();
			return e && e.length === 1 ? e[0] : e;
		};
		let i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set(), o = null, s = n.suspense, { renderer: { p: c, m: l, um: u, o: { createElement: d } } } = r, f = d("div");
		r.activate = (e, t, n, r, i) => {
			let a = e.component;
			l(e, t, n, 0, s), c(a.vnode, e, t, n, a, s, r, e.slotScopeIds, i), $r(() => {
				a.isDeactivated = !1, a.a && te(a.a);
				let t = e.props && e.props.onVnodeMounted;
				t && Ni(t, a.parent, e);
			}, s);
		}, r.deactivate = (e) => {
			let t = e.component;
			ci(t.m), ci(t.a), l(e, f, null, 1, s), $r(() => {
				t.da && te(t.da);
				let n = e.props && e.props.onVnodeUnmounted;
				n && Ni(n, t.parent, e), t.isDeactivated = !0;
			}, s);
		};
		function p(e) {
			rr(e), u(e, n, s, !0);
		}
		function m(e) {
			i.forEach((t, n) => {
				let r = Qi($n(t) ? t.type.__asyncResolved || {} : t.type);
				r && !e(r) && h(n);
			});
		}
		function h(e) {
			let t = i.get(e);
			t && (!o || !Si(t, o)) ? p(t) : o && rr(o), i.delete(e), a.delete(e);
		}
		B(() => [e.include, e.exclude], ([e, t]) => {
			e && m((t) => nr(e, t)), t && m((e) => !nr(t, e));
		}, {
			flush: "post",
			deep: !0
		});
		let g = null, _ = () => {
			g != null && (ui(n.subTree.type) ? $r(() => {
				let e = ir(n.subTree);
				e.component && i.set(g, e);
			}, n.subTree.suspense) : i.set(g, ir(n.subTree)));
		};
		return sr(_), cr(_), lr(() => {
			i.forEach((e) => {
				let { subTree: t, suspense: r } = n, i = ir(t);
				if (e.type === i.type && e.key === i.key) {
					rr(i);
					let e = i.component.da;
					e && $r(e, r);
					return;
				}
				p(e);
			});
		}), () => {
			if (g = null, !t.default) return o = null;
			let n = t.default(), r = n[0];
			if (n.length > 1) return o = null, n;
			if (!xi(r) || !(r.shapeFlag & 4) && !(r.shapeFlag & 128)) return o = null, r;
			let s = ir(r);
			if (s.type === pi) return o = null, s;
			let c = s.type, l = Qi($n(s) ? s.type.__asyncResolved || {} : c), { include: u, exclude: d, max: f } = e;
			if (u && (!l || !nr(u, l)) || d && l && nr(d, l)) return s.shapeFlag &= -257, o = s, r;
			let p = s.key == null ? c : s.key, m = i.get(p);
			return s.el && (s = Di(s), r.shapeFlag & 128 && (r.ssContent = s)), g = p, m ? (s.el = m.el, s.component = m.component, s.transition && Gn(s, s.transition), s.shapeFlag |= 512, a.delete(p), a.add(p)) : (a.add(p), f && a.size > parseInt(f, 10) && h(a.values().next().value)), s.shapeFlag |= 256, o = s, ui(r.type) ? r : s;
		};
	}
};
function nr(e, t) {
	return d(e) ? e.some((e) => nr(e, t)) : _(e) ? e.split(",").includes(t) : h(e) ? (e.lastIndex = 0, e.test(t)) : !1;
}
function rr(e) {
	e.shapeFlag &= -257, e.shapeFlag &= -513;
}
function ir(e) {
	return e.shapeFlag & 128 ? e.ssContent : e;
}
function ar(e, t, n = Li, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			He();
			let i = Vi(n), a = un(t, n, e, r);
			return i(), Ue(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var or = (e) => (t, n = Li) => {
	(!Wi || e === "sp") && ar(e, (...e) => t(...e), n);
}, sr = or("m"), cr = or("u"), lr = or("bum"), ur = /* @__PURE__ */ Symbol.for("v-ndc");
function H(e, t, n, r) {
	let i, a = n && n[r], o = d(e);
	if (o || _(e)) {
		let n = o && /* @__PURE__ */ Rt(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ Bt(e), s = /* @__PURE__ */ zt(e), e = nt(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? Gt(Wt(e[n])) : Wt(e[n]) : e[n], n, void 0, a && a[n]);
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
function dr(e, t) {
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
function fr(e, t, n, r, i, a) {
	if (n ??= {}, kn.ce || kn.parent && $n(kn.parent) && kn.parent.ce) {
		let e = a != null && n.key == null ? s({}, n, { key: a }) : n, i = Object.keys(e).length > 0;
		return t !== "default" && (e.name = t), W(), K(U, null, [J("slot", e, r && r())], i ? -2 : 64);
	}
	let o = e[t];
	o && o._c && (o._d = !1);
	let c = hi.length;
	W();
	let l;
	try {
		let i = o && pr(o(n)), s = n.key || a || i && i.key;
		l = K(U, { key: (s && !v(s) ? s : `_${t}`) + (!i && r ? "_fb" : "") }, i || (r ? r() : []), i && e._ === 1 ? 64 : -2);
	} catch (e) {
		for (let e = hi.length; e > c; e--) _i();
		throw e;
	} finally {
		o && o._c && (o._d = !0);
	}
	return !i && l.scopeId && (l.slotScopeIds = [l.scopeId + "-s"]), l;
}
function pr(e) {
	return e.some((e) => !xi(e) || !(e.type === pi || e.type === U && !pr(e.children))) ? e : null;
}
var mr = (e) => e ? Ui(e) ? Zi(e) : mr(e.parent) : null, hr = /* @__PURE__ */ s(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => mr(e.parent),
	$root: (e) => mr(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => e.type,
	$forceUpdate: (e) => e.f ||= () => {
		Sn(e.update);
	},
	$nextTick: (e) => e.n ||= bn.bind(e.proxy),
	$watch: (e) => r
}), gr = (e, n) => e !== t && !e.__isScriptSetup && u(e, n), _r = {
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
			else if (gr(i, n)) return s[n] = 1, i[n];
			else if (u(o, n)) return s[n] = 3, o[n];
			else if (r !== t && u(r, n)) return s[n] = 4, r[n];
			else s[n] = 0;
		}
		let d = hr[n], f, p;
		if (d) return n === "$attrs" && $e(e.attrs, "get", ""), d(e);
		if ((f = c.__cssModules) && (f = f[n])) return f;
		if (r !== t && u(r, n)) return s[n] = 4, r[n];
		if (p = l.config.globalProperties, u(p, n)) return p[n];
	},
	set({ _: e }, t, n) {
		let { data: r, setupState: i, ctx: a } = e;
		return gr(i, t) ? (i[t] = n, !0) : u(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (a[t] = n, !0);
	},
	has({ _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: i, props: a, type: o } }, s) {
		let c;
		return !!(n[s] || gr(t, s) || u(a, s) || u(r, s) || u(hr, s) || u(i.config.globalProperties, s) || (c = o.__cssModules) && c[s]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? u(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function vr(e) {
	return d(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
function yr(e, t) {
	return !e || !t ? e || t : d(e) && d(t) ? e.concat(t) : s({}, vr(e), vr(t));
}
function br() {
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
var xr = 0;
function Sr(e, t) {
	return function(n, r = null) {
		g(n) || (n = s({}, n)), r != null && !y(r) && (r = null);
		let i = br(), a = /* @__PURE__ */ new WeakSet(), o = [], c = !1, l = i.app = {
			_uid: xr++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: ea,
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
					let u = l._ceVNode || J(n, r);
					return u.appContext = i, s === !0 ? s = "svg" : s === !1 && (s = void 0), o && t ? t(u, a) : e(u, a, s), c = !0, l._container = a, a.__vue_app__ = l, Zi(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				c && (un(o, l._instance, 16), e(null, l._container), delete l._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, l;
			},
			runWithContext(e) {
				let t = Cr;
				Cr = l;
				try {
					return e();
				} finally {
					Cr = t;
				}
			}
		};
		return l;
	};
}
var Cr = null;
function wr(e, n, r = t) {
	let i = Ri(), a = k(n), o = j(n), s = Tr(e, a), c = $t((s, c) => {
		let l, u = t, d;
		return Rn(() => {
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
var Tr = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${k(t)}Modifiers`] || e[`${j(t)}Modifiers`];
function Er(e, n, ...r) {
	if (e.isUnmounted) return;
	let i = e.vnode.props || t, a = r, o = n.startsWith("update:"), s = o && Tr(i, n.slice(7));
	s && (s.trim && (a = r.map((e) => _(e) ? e.trim() : e)), s.number && (a = a.map(re)));
	let c, l = i[c = N(n)] || i[c = N(k(n))];
	!l && o && (l = i[c = N(j(n))]), l && un(l, e, 6, a);
	let u = i[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		e.emitted[c] = !0, un(u, e, 6, a);
	}
}
function Dr(e, t, n = !1) {
	let r = t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {};
	return a ? (d(a) ? a.forEach((e) => o[e] = null) : s(o, a), y(e) && r.set(e, o), o) : (y(e) && r.set(e, null), null);
}
function Or(e, t) {
	return !e || !a(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), u(e, t[0].toLowerCase() + t.slice(1)) || u(e, j(t)) || u(e, t));
}
function kr(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: s, attrs: c, emit: l, render: u, renderCache: d, props: f, data: p, setupState: m, ctx: h, inheritAttrs: g } = e, _ = jn(e), v, y;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			v = ki(u.call(t, e, d, f, m, p, h)), y = c;
		} else {
			let e = t;
			v = ki(e.length > 1 ? e(f, {
				attrs: c,
				slots: s,
				emit: l
			}) : e(f, null)), y = t.props ? c : Ar(c);
		}
	} catch (t) {
		hi.length = 0, dn(t, e, 1), v = J(pi);
	}
	let b = v;
	if (y && g !== !1) {
		let e = Object.keys(y), { shapeFlag: t } = b;
		e.length && t & 7 && (a && e.some(o) && (y = jr(y, a)), b = Di(b, y, !1, !0));
	}
	return n.dirs && (b = Di(b, null, !1, !0), b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs), n.transition && Gn(Vn(b.type) && Wn(b) || b, n.transition), v = b, jn(_), v;
}
var Ar = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || a(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, jr = (e, t) => {
	let n = {};
	for (let r in e) (!o(r) || !(r.slice(9) in t)) && (n[r] = e[r]);
	return n;
};
function Mr(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? Nr(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (Pr(o, r, n) && !Or(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || Nr(r, o, l) : !!o;
	return !1;
}
function Nr(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (Pr(t, e, a) && !Or(n, a)) return !0;
	}
	return !1;
}
function Pr(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && y(r) && y(i) ? !ge(r, i) : r !== i;
}
function Fr({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var Ir = {}, Lr = () => Object.create(Ir), Rr = (e) => Object.getPrototypeOf(e) === Ir;
function zr(e, t, n, r = !1) {
	let i = {}, a = Lr();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), Vr(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ Ft(i) : e.type.props ? i : a, e.attrs = a;
}
function Br(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ Ht(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (Or(e.emitsOptions, o)) continue;
				let d = t[o];
				if (c) {
					if (u(a, o)) d !== a[o] && (a[o] = d, l = !0);
					else {
						let t = k(o);
						i[t] = Hr(c, s, t, d, e, !1);
					}
				} else d !== a[o] && (a[o] = d, l = !0);
			}
		}
	} else {
		Vr(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) (!t || !u(t, a) && ((r = j(a)) === a || !u(t, r))) && (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = Hr(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) (!t || !u(t, e)) && (delete a[e], l = !0);
	}
	l && et(e.attrs, "set", "");
}
function Vr(e, n, r, i) {
	let [a, o] = e.propsOptions, s = !1, c;
	if (n) for (let t in n) {
		if (E(t)) continue;
		let l = n[t], d;
		a && u(a, d = k(t)) ? !o || !o.includes(d) ? r[d] = l : (c ||= {})[d] = l : Or(e.emitsOptions, t) || (!(t in i) || l !== i[t]) && (i[t] = l, s = !0);
	}
	if (o) {
		let n = /* @__PURE__ */ Ht(r), i = c || t;
		for (let t = 0; t < o.length; t++) {
			let s = o[t];
			r[s] = Hr(a, n, s, i[s], e, !u(i, s));
		}
	}
	return s;
}
function Hr(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = u(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && g(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = Vi(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === j(n)) && (r = !0));
	}
	return r;
}
function Ur(e, r, i = !1) {
	let a = r.propsCache, o = a.get(e);
	if (o) return o;
	let c = e.props, l = {}, f = [];
	if (!c) return y(e) && a.set(e, n), n;
	if (d(c)) for (let e = 0; e < c.length; e++) {
		let n = k(c[e]);
		Wr(n) && (l[n] = t);
	}
	else if (c) for (let e in c) {
		let t = k(e);
		if (Wr(t)) {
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
function Wr(e) {
	return e[0] !== "$" && !E(e);
}
var Gr = (e) => e === "_" || e === "_ctx" || e === "$stable", Kr = (e) => d(e) ? e.map(ki) : [ki(e)], qr = (e, t, n) => {
	if (t._n) return t;
	let r = Mn((...e) => Kr(t(...e)), n);
	return r._c = !1, r;
}, Jr = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (Gr(n)) continue;
		let i = e[n];
		if (g(i)) t[n] = qr(n, i, r);
		else if (i != null) {
			let e = Kr(i);
			t[n] = () => e;
		}
	}
}, Yr = (e, t) => {
	let n = Kr(t);
	e.slots.default = () => n;
}, Xr = (e, t, n) => {
	for (let r in t) (n || !Gr(r)) && (e[r] = t[r]);
}, Zr = (e, t, n) => {
	let r = e.slots = Lr();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (Xr(r, t, n), n && ne(r, "_", e, !0)) : Jr(t, r);
	} else t && Yr(e, t);
}, Qr = (e, n, r) => {
	let { vnode: i, slots: a } = e, o = !0, s = t;
	if (i.shapeFlag & 32) {
		let e = n._;
		e ? r && e === 1 ? o = !1 : Xr(a, n, r) : (o = !n.$stable, Jr(n, a)), s = n;
	} else n && (Yr(e, n), s = { default: 1 });
	if (o) for (let e in a) !Gr(e) && s[e] == null && delete a[e];
}, $r = di;
function ei(e) {
	return ti(e);
}
function ti(e, i) {
	let a = ae();
	a.__VUE__ = !0;
	let { insert: o, remove: s, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = r, insertStaticContent: _ } = e, v = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !Si(e, t) && (r = pe(e), le(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null);
		let { type: l, ref: u, shapeFlag: d } = t;
		switch (l) {
			case fi:
				y(e, t, n, r);
				break;
			case pi:
				b(e, t, n, r);
				break;
			case mi:
				e ?? x(t, n, r, o);
				break;
			case U:
				M(e, t, n, r, i, a, o, s, c);
				break;
			default: d & 1 ? w(e, t, n, r, i, a, o, s, c) : d & 6 ? N(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, ge);
		}
		u != null && i ? Zn(u, e && e.ref, a, t || e, !t) : u == null && e && e.ref != null && Zn(e.ref, null, a, e, !0);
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
		if (d = e.el = l(e.type, a, m && m.is, m), h & 8 ? p(d, e.children) : h & 16 && O(e.children, d, null, r, i, ni(e, a), s, u), _ && Nn(e, null, r, "created"), D(d, e, e.scopeId, s, r), m) {
			for (let e in m) e !== "value" && !E(e) && c(d, e, null, m[e], a, r);
			"value" in m && c(d, "value", null, m.value, a), (f = m.onVnodeBeforeMount) && Ni(f, r, e);
		}
		_ && Nn(e, null, r, "beforeMount");
		let v = ii(i, g);
		v && g.beforeEnter(d), o(d, t, n), ((f = m && m.onVnodeMounted) || v || _) && $r(() => {
			try {
				f && Ni(f, r, e), v && g.enter(d), _ && Nn(e, null, r, "mounted");
			} finally {}
		}, i);
	}, D = (e, t, n, r, i) => {
		if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || ui(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				D(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, O = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? Ai(e[l]) : ki(e[l]);
			v(null, c, t, n, r, i, a, o, s);
		}
	}, k = (e, n, r, i, a, o, s) => {
		let l = n.el = e.el, { patchFlag: u, dynamicChildren: d, dirs: f } = n;
		u |= e.patchFlag & 16;
		let m = e.props || t, h = n.props || t, g;
		if (r && ri(r, !1), (g = h.onVnodeBeforeUpdate) && Ni(g, r, n, e), f && Nn(n, e, r, "beforeUpdate"), r && ri(r, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (u = 0, s = !1, d = null), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? A(e.dynamicChildren, d, l, r, i, ni(n, a), o) : s || ie(e, n, l, null, r, i, ni(n, a), o, !1), u > 0) {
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
		((g = h.onVnodeUpdated) || f) && $r(() => {
			g && Ni(g, r, n, e), f && Nn(n, e, r, "updated");
		}, i);
	}, A = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el && (c.type === U || !Si(c, l) || c.shapeFlag & 198) ? m(c.el) : n;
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
		h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), O(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (A(e.dynamicChildren, m, n, i, a, s, c), (t.key != null || i && t === i.subTree) && ai(e, t, !0)) : ie(e, t, n, f, i, a, s, c, l);
	}, N = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : ee(t, n, r, i, a, o, c) : ne(e, t, c);
	}, ee = (e, t, n, r, i, a, o) => {
		let s = e.component = Ii(e, r, i);
		if (er(e) && (s.ctx.renderer = ge), Gi(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, re, o), !e.el) {
				let r = s.subTree = J(pi);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else re(s, e, t, n, i, a, o);
	}, ne = (e, t, n) => {
		let r = t.component = e.component;
		if (Mr(e, t, n)) {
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
					let n = si(e);
					if (n) {
						t && (t.el = c.el, P(e, t, o)), n.asyncDep.then(() => {
							$r(() => {
								e.isUnmounted || l();
							}, i);
						});
						return;
					}
				}
				let u = t, d;
				ri(e, !1), t ? (t.el = c.el, P(e, t, o)) : t = c, n && te(n), (d = t.props && t.props.onVnodeBeforeUpdate) && Ni(d, s, t, c), ri(e, !0);
				let f = kr(e), p = e.subTree;
				e.subTree = f, v(p, f, m(p.el), pe(p), e, i, a), t.el = f.el, u === null && Fr(e, f.el), r && $r(r, i), (d = t.props && t.props.onVnodeUpdated) && $r(() => Ni(d, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = $n(t);
				if (ri(e, !1), l && te(l), !m && (o = c && c.onVnodeBeforeMount) && Ni(o, d, t), ri(e, !0), s && ve) {
					let t = () => {
						e.subTree = kr(e), ve(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = kr(e);
					v(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && $r(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					$r(() => Ni(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && $n(d.vnode) && d.vnode.shapeFlag & 256) && e.a && $r(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new De(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => Sn(u), ri(e, !0), l();
	}, P = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, Br(e, t.props, r, n), Qr(e, t.children, n), He(), Tn(e), Ue();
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
		m & 8 ? (u & 16 && fe(l, i, a), d !== l && p(n, d)) : u & 16 ? m & 16 ? se(l, d, n, r, i, a, o, s, c) : fe(l, i, a, !0) : (u & 8 && p(n, ""), m & 16 && O(d, n, r, i, a, o, s, c));
	}, oe = (e, t, r, i, a, o, s, c, l) => {
		e ||= n, t ||= n;
		let u = e.length, d = t.length, f = Math.min(u, d), p = 0;
		for (; p < f; p++) {
			let n = t[p] = l ? Ai(t[p]) : ki(t[p]);
			v(e[p], n, r, null, a, o, s, c, l);
		}
		u > d ? fe(e, a, o, !0, !1, f) : O(t, r, i, a, o, s, c, l, f);
	}, se = (e, t, r, i, a, o, s, c, l) => {
		let u = 0, d = t.length, f = e.length - 1, p = d - 1;
		for (; u <= f && u <= p;) {
			let n = e[u], i = t[u] = l ? Ai(t[u]) : ki(t[u]);
			if (Si(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			u++;
		}
		for (; u <= f && u <= p;) {
			let n = e[f], i = t[p] = l ? Ai(t[p]) : ki(t[p]);
			if (Si(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			f--, p--;
		}
		if (u > f) {
			if (u <= p) {
				let e = p + 1, n = e < d ? t[e].el : i;
				for (; u <= p;) v(null, t[u] = l ? Ai(t[u]) : ki(t[u]), r, n, a, o, s, c, l), u++;
			}
		} else if (u > p) for (; u <= f;) le(e[u], a, o, !0), u++;
		else {
			let m = u, h = u, g = /* @__PURE__ */ new Map();
			for (u = h; u <= p; u++) {
				let e = t[u] = l ? Ai(t[u]) : ki(t[u]);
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
				else for (_ = h; _ <= p; _++) if (C[_ - h] === 0 && Si(n, t[_])) {
					i = _;
					break;
				}
				i === void 0 ? le(n, a, o, !0) : (C[i - h] = u + 1, i >= S ? S = i : x = !0, v(n, t[i], r, null, a, o, s, c, l), y++);
			}
			let w = x ? oi(C) : n;
			for (_ = w.length - 1, u = b - 1; u >= 0; u--) {
				let e = h + u, n = t[e], f = t[e + 1], p = e + 1 < d ? f.el || li(f) : i;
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
			c.move(e, t, n, ge);
			return;
		}
		if (c === U) {
			o(a, t, n);
			for (let e = 0; e < u.length; e++) ce(u[e], t, n, r);
			o(e.anchor, t, n);
			return;
		}
		if (c === mi) {
			S(e, t, n);
			return;
		}
		if (r !== 2 && d & 1 && l) {
			if (r === 0) l.persisted && !a[Hn] ? o(a, t, n) : (l.beforeEnter(a), o(a, t, n), $r(() => l.enter(a), i));
			else {
				let { leave: r, delayLeave: i, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? s(a) : o(a, t, n);
				}, d = () => {
					let e = a._isLeaving || !!a[Hn];
					a._isLeaving && a[Hn](!0), l.persisted && !e ? u() : r(a, () => {
						u(), c && c();
					});
				};
				i ? i(a, u, d) : d();
			}
		} else o(a, t, n);
	}, le = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if (d === -2 && (i = !1), s != null && (He(), Zn(s, null, n, e, !0), Ue()), p != null && (t.renderCache[p] = void 0), u & 256) {
			t.ctx.deactivate(e);
			return;
		}
		let h = u & 1 && f, g = !$n(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && Ni(_, t, e), u & 6) de(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && Nn(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, ge, r) : l && !l.hasOnce && (a !== U || d > 0 && d & 64) ? fe(l, t, n, !1, !0) : (a === U && d & 384 || !i && u & 16) && fe(c, t, n), r && ue(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && $r(() => {
			_ && Ni(_, t, e), h && Nn(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, ue = (e) => {
		let { type: t, el: n, anchor: r, transition: i } = e;
		if (t === U) {
			F(n, r);
			return;
		}
		if (t === mi) {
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
	}, F = (e, t) => {
		let n;
		for (; e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, de = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		ci(c), ci(l), r && te(r), i.stop(), a && (a.flags |= 8, le(o, e, t, n)), s && $r(s, t), $r(() => {
			e.isUnmounted = !0;
		}, t);
	}, fe = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) le(e[o], t, n, r, i);
	}, pe = (e) => {
		if (e.shapeFlag & 6) return pe(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[Bn];
		return n ? h(n) : t;
	}, me = !1, he = (e, t, n) => {
		let r;
		e == null ? t._vnode && (le(t._vnode, null, null, !0), r = t._vnode.component) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e, me ||= (me = !0, Tn(r), En(), !1);
	}, ge = {
		p: v,
		um: le,
		m: ce,
		r: ue,
		mt: ee,
		mc: O,
		pc: ie,
		pbc: A,
		n: pe,
		o: e
	}, _e, ve;
	return i && ([_e, ve] = i(ge)), {
		render: he,
		hydrate: _e,
		createApp: Sr(he, _e)
	};
}
function ni({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function ri({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function ii(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function ai(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (d(r) && d(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = Ai(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && ai(t, a)), a.type === fi && (a.patchFlag === -1 && (a = i[e] = Ai(a)), a.el = t.el), a.type === pi && !a.el && (a.el = t.el);
	}
}
function oi(e) {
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
function si(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : si(t);
}
function ci(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function li(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	return t ? li(t.subTree) : null;
}
var ui = (e) => e.__isSuspense;
function di(e, t) {
	t && t.pendingBranch ? d(e) ? t.effects.push(...e) : t.effects.push(e) : wn(e);
}
var U = /* @__PURE__ */ Symbol.for("v-fgt"), fi = /* @__PURE__ */ Symbol.for("v-txt"), pi = /* @__PURE__ */ Symbol.for("v-cmt"), mi = /* @__PURE__ */ Symbol.for("v-stc"), hi = [], gi = null;
function W(e = !1) {
	hi.push(gi = e ? null : []);
}
function _i() {
	hi.pop(), gi = hi[hi.length - 1] || null;
}
var vi = 1;
function yi(e, t = !1) {
	vi += e, e < 0 && gi && t && (gi.hasOnce = !0);
}
function bi(e) {
	return e.dynamicChildren = vi > 0 ? gi || n : null, _i(), vi > 0 && gi && gi.push(e), e;
}
function G(e, t, n, r, i, a) {
	return bi(q(e, t, n, r, i, a, !0));
}
function K(e, t, n, r, i) {
	return bi(J(e, t, n, r, i, !0));
}
function xi(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function Si(e, t) {
	return e.type === t.type && e.key === t.key;
}
var Ci = ({ key: e }) => e ?? null, wi = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : _(e) || /* @__PURE__ */ Kt(e) || g(e) ? {
	i: kn,
	r: e,
	k: t,
	f: !!n
} : e);
function q(e, t = null, n = null, r = 0, i = null, a = e === U ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && Ci(t),
		ref: t && wi(t),
		scopeId: An,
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
		ctx: kn
	};
	return s ? (ji(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= _(n) ? 8 : 16), vi > 0 && !o && gi && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && gi.push(c), c;
}
var J = Ti;
function Ti(e, t = null, n = null, r = 0, i = null, a = !1) {
	if ((!e || e === ur) && (e = pi), xi(e)) {
		let r = Di(e, t, !0);
		return n && ji(r, n), vi > 0 && !a && gi && (r.shapeFlag & 6 ? gi[gi.indexOf(e)] = r : gi.push(r)), r.patchFlag = -2, r;
	}
	if ($i(e) && (e = e.__vccOpts), t) {
		t = Ei(t);
		let { class: e, style: n } = t;
		e && !_(e) && (t.class = F(e)), y(n) && (/* @__PURE__ */ Vt(n) && !d(n) && (n = s({}, n)), t.style = oe(n));
	}
	let o = _(e) ? 1 : ui(e) ? 128 : Vn(e) ? 64 : y(e) ? 4 : g(e) ? 2 : 0;
	return q(e, t, n, r, i, o, a, !0);
}
function Ei(e) {
	return e ? /* @__PURE__ */ Vt(e) || Rr(e) ? s({}, e) : e : null;
}
function Di(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? Mi(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && Ci(l),
		ref: t && t.ref ? n && a ? d(a) ? a.concat(wi(t)) : [a, wi(t)] : wi(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== U ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && Di(e.ssContent),
		ssFallback: e.ssFallback && Di(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce
	};
	return c && r && Gn(u, c.clone(u)), u;
}
function Y(e = " ", t = 0) {
	return J(fi, null, e, t);
}
function Oi(e, t) {
	let n = J(mi, null, e);
	return n.staticCount = t, n;
}
function X(e = "", t = !1) {
	return t ? (W(), K(pi, null, e)) : J(pi, null, e);
}
function ki(e) {
	return e == null || typeof e == "boolean" ? J(pi) : d(e) ? J(U, null, e.slice()) : xi(e) ? Ai(e) : J(fi, null, String(e));
}
function Ai(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : Di(e);
}
function ji(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (d(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), ji(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !Rr(t) ? t._ctx = kn : r === 3 && kn && (kn.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (g(t)) {
		if (r & 65) {
			ji(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: kn
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [Y(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function Mi(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = F([t.class, r.class]));
		else if (e === "style") t.style = oe([t.style, r.style]);
		else if (a(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(d(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !o(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function Ni(e, t, n, r = null) {
	un(e, t, 7, [n, r]);
}
var Pi = br(), Fi = 0;
function Ii(e, n, r) {
	let i = e.type, a = (n ? n.appContext : e.appContext) || Pi, o = {
		uid: Fi++,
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
		scope: new Se(!0),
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
		propsOptions: Ur(i, a),
		emitsOptions: Dr(i, a),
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
	return o.ctx = { _: o }, o.root = n ? n.root : o, o.emit = Er.bind(null, o), e.ce && e.ce(o), o;
}
var Li = null, Ri = () => Li || kn, zi, Bi;
{
	let e = ae(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	zi = t("__VUE_INSTANCE_SETTERS__", (e) => Li = e), Bi = t("__VUE_SSR_SETTERS__", (e) => Wi = e);
}
var Vi = (e) => {
	let t = Li;
	return zi(e), e.scope.on(), () => {
		e.scope.off(), zi(t);
	};
}, Hi = () => {
	Li && Li.scope.off(), zi(null);
};
function Ui(e) {
	return e.vnode.shapeFlag & 4;
}
var Wi = !1;
function Gi(e, t = !1, n = !1) {
	t && Bi(t);
	let { props: r, children: i } = e.vnode, a = Ui(e);
	zr(e, r, a, t), Zr(e, i, n || t);
	let o = a ? Ki(e, t) : void 0;
	return t && Bi(!1), o;
}
function Ki(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, _r);
	let { setup: r } = n;
	if (r) {
		He();
		let n = e.setupContext = r.length > 1 ? Xi(e) : null, i = Vi(e), a = ln(r, e, 0, [e.props, n]), o = b(a);
		if (Ue(), i(), (o || e.sp) && !$n(e) && qn(e), o) {
			if (a.then(Hi, Hi), t) return a.then((n) => {
				Bi(!0);
				try {
					qi(e, n, t);
				} finally {
					Bi(!1);
				}
			}).catch((t) => {
				dn(t, e, 0);
			});
			e.asyncDep = a;
		} else qi(e, a, t);
	} else Ji(e, t);
}
function qi(e, t, n) {
	g(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : y(t) && (e.setupState = Zt(t)), Ji(e, n);
}
function Ji(e, t, n) {
	let i = e.type;
	e.render ||= i.render || r;
}
var Yi = { get(e, t) {
	return $e(e, "get", ""), e[t];
} };
function Xi(e) {
	return {
		attrs: new Proxy(e.attrs, Yi),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function Zi(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(Zt(Ut(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in hr) return hr[n](e);
		},
		has(e, t) {
			return t in e || t in hr;
		}
	}) : e.proxy;
}
function Qi(e, t = !0) {
	return g(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function $i(e) {
	return g(e) && "__vccOpts" in e;
}
var Z = (e, t) => /* @__PURE__ */ tn(e, t, Wi), ea = "3.5.42", ta = void 0, na = typeof window < "u" && window.trustedTypes;
if (na) try {
	ta = /* @__PURE__ */ na.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var ra = ta ? (e) => ta.createHTML(e) : (e) => e, ia = "http://www.w3.org/2000/svg", aa = "http://www.w3.org/1998/Math/MathML", oa = typeof document < "u" ? document : null, sa = oa && /* @__PURE__ */ oa.createElement("template"), ca = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? oa.createElementNS(ia, e) : t === "mathml" ? oa.createElementNS(aa, e) : n ? oa.createElement(e, { is: n }) : oa.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => oa.createTextNode(e),
	createComment: (e) => oa.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => oa.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			sa.innerHTML = ra(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = sa.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, la = /* @__PURE__ */ Symbol("_vtc");
function ua(e, t, n) {
	let r = e[la];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var da = /* @__PURE__ */ Symbol("_vod"), fa = /* @__PURE__ */ Symbol("_vsh"), pa = {
	name: "show",
	beforeMount(e, { value: t }, { transition: n }) {
		e[da] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : ma(e, t);
	},
	mounted(e, { value: t }, { transition: n }) {
		n && t && n.enter(e);
	},
	updated(e, { value: t, oldValue: n }, { transition: r }) {
		!t != !n && (r ? t ? (r.beforeEnter(e), ma(e, !0), r.enter(e)) : r.leave(e, () => {
			ma(e, !1);
		}) : ma(e, t));
	},
	beforeUnmount(e, { value: t }) {
		ma(e, t);
	}
};
function ma(e, t) {
	e.style.display = t ? e[da] : "none", e[fa] = !t;
}
var ha = /* @__PURE__ */ Symbol(""), ga = /(?:^|;)\s*display\s*:/;
function _a(e, t, n) {
	let r = e.style, i = _(n), a = !1;
	if (n && !i) {
		if (t) {
			if (_(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? ya(r, t, "");
			}
			else for (let e in t) n[e] ?? ya(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? ya(r, i, "") : Ca(e, i, !_(t) && t ? t[i] : void 0, o) || ya(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[ha];
			e && (n += ";" + e), r.cssText = n, a = ga.test(n);
		}
	} else t && e.removeAttribute("style");
	da in e && (e[da] = a ? r.display : "", e[fa] && (r.display = "none"));
}
var va = /\s*!important$/;
function ya(e, t, n) {
	if (d(n)) n.forEach((n) => ya(e, t, n));
	else if (n ??= "", t.startsWith("--")) va.test(n) ? e.setProperty(t, n.replace(va, ""), "important") : e.setProperty(t, n);
	else {
		let r = Sa(e, t);
		va.test(n) ? e.setProperty(j(r), n.replace(va, ""), "important") : e[r] = n;
	}
}
var ba = [
	"Webkit",
	"Moz",
	"ms"
], xa = {};
function Sa(e, t) {
	let n = xa[t];
	if (n) return n;
	let r = k(t);
	if (r !== "filter" && r in e) return xa[t] = r;
	r = M(r);
	for (let n = 0; n < ba.length; n++) {
		let i = ba[n] + r;
		if (i in e) return xa[t] = i;
	}
	return t;
}
function Ca(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && _(r) && n === r;
}
var wa = "http://www.w3.org/1999/xlink";
function Ta(e, t, n, r, i, a = fe(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(wa, t.slice(6, t.length)) : e.setAttributeNS(wa, t, n) : n == null || a && !pe(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : v(n) ? String(n) : n);
}
function Ea(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? ra(n) : n);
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
		r === "boolean" ? n = pe(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function Da(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function Oa(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var ka = /* @__PURE__ */ Symbol("_vei");
function Aa(e, t, n, r, i = null) {
	let a = e[ka] || (e[ka] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = Na(t);
		r ? Da(e, n, a[t] = La(r, i), s) : o && (Oa(e, n, o, s), a[t] = void 0);
	}
}
var ja = /(Once|Passive|Capture)$/, Ma = /^on:?(?:Once|Passive|Capture)$/;
function Na(e) {
	let t, n;
	for (; (n = e.match(ja)) && !Ma.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : j(e.slice(2)), t];
}
var Pa = 0, Fa = /* @__PURE__ */ Promise.resolve(), Ia = () => Pa ||= (Fa.then(() => Pa = 0), Date.now());
function La(e, t) {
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
				e && un(e, t, 5, a);
			}
		} else un(r, t, 5, [e]);
	};
	return n.value = e, n.attached = Ia(), n;
}
var Ra = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, za = (e, t, n, r, i, s) => {
	let c = i === "svg";
	t === "class" ? ua(e, r, c) : t === "style" ? _a(e, n, r) : a(t) ? o(t) || Aa(e, t, n, r, s) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : Ba(e, t, r, c)) ? (Ea(e, t, r), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Ta(e, t, r, c, s, t !== "value")) : e._isVueCE && (Va(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !_(r))) ? Ea(e, k(t), r, s, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), Ta(e, t, r, c));
};
function Ba(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && Ra(t) && g(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return Ra(t) && _(n) ? !1 : t in e;
}
function Va(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = k(t);
	return Array.isArray(n) ? n.some((e) => k(e) === r) : Object.keys(n).some((e) => k(e) === r);
}
var Ha = {};
// @__NO_SIDE_EFFECTS__
function Ua(e, t, n) {
	let r = /* @__PURE__ */ V(e, t);
	w(r) && (r = s({}, r, t));
	class i extends Ga {
		constructor(e) {
			super(r, e, n);
		}
	}
	return i.def = r, i;
}
var Wa = typeof HTMLElement < "u" ? HTMLElement : class {}, Ga = class e extends Wa {
	constructor(e, t = {}, n = vo) {
		super(), this._def = e, this._props = t, this._createApp = n, this._isVueCE = !0, this._instance = null, this._app = null, this._nonce = this._def.nonce, this._connected = !1, this._resolved = !1, this._patching = !1, this._dirty = !1, this._numberProps = null, this._styleChildren = /* @__PURE__ */ new WeakSet(), this._styleAnchors = /* @__PURE__ */ new WeakMap(), this._ob = null, this.shadowRoot && n !== vo ? this._root = this.shadowRoot : e.shadowRoot === !1 ? this._root = this : (this.attachShadow(s({}, e.shadowRootOptions, { mode: "open" })), this._root = this.shadowRoot);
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
		this._connected = !1, bn(() => {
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
		if (t) for (let e in t) u(this, e) || Object.defineProperty(this, e, { get: () => R(t[e]) });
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
		let t = this.hasAttribute(e), n = t ? this.getAttribute(e) : Ha, r = k(e);
		t && this._numberProps && this._numberProps[r] && (n = P(n)), this._setProp(r, n, !1, !0);
	}
	_getProp(e) {
		return this._props[e];
	}
	_setProp(e, t, n = !0, r = !1) {
		if (t !== this._props[e] && (this._dirty = !0, t === Ha ? delete this._props[e] : (this._props[e] = t, e === "key" && this._app && (this._app._ceVNode.key = t)), r && this._instance && this._update(), n)) {
			let n = this._ob;
			n && (this._processMutations(n.takeRecords()), n.disconnect()), t === !0 ? this.setAttribute(j(e), "") : typeof t == "string" || typeof t == "number" ? this.setAttribute(j(e), t + "") : t || this.removeAttribute(j(e)), n && n.observe(this, { attributes: !0 });
		}
	}
	_update() {
		let e = this._createVNode();
		this._app && (e.appContext = this._app._context), _o(e, this._root);
	}
	_createVNode() {
		let e = {};
		this.shadowRoot || (e.onVnodeMounted = e.onVnodeUpdated = this._renderSlots.bind(this));
		let t = J(this._def, s(e, this._props));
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
function Ka(e) {
	let t = Ri();
	return t && t.ce || null;
}
var qa = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return d(t) ? (e) => te(t, e) : t;
};
function Ja(e) {
	e.target.composing = !0;
}
function Ya(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var Xa = /* @__PURE__ */ Symbol("_assign"), Za = /* @__PURE__ */ Symbol("_initialValue");
function Qa(e, t, n) {
	return t && (e = e.trim()), n && (e = re(e)), e;
}
var $a = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e.parentNode && (e.type === "text" ? e[Za] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[Za] = e.defaultValue.replace(/\r\n?/g, "\n"))), e[Xa] = qa(i);
		let a = r || i.props && i.props.type === "number";
		Da(e, t ? "change" : "input", (t) => {
			t.target.composing || e[Xa](Qa(e.value, n, a));
		}), (n || a) && Da(e, "change", () => {
			e.value = Qa(e.value, n, a);
		}), t || (Da(e, "compositionstart", Ja), Da(e, "compositionend", Ya), Da(e, "change", Ya));
	},
	mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
		let i = t ?? "", a = e[Za];
		delete e[Za], a !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== a ? e[Xa](Qa(e.value, n, r)) : e.value = i;
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[Xa] = qa(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? re(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, eo = {
	deep: !0,
	created(e, t, n) {
		e[Xa] = qa(n), Da(e, "change", () => {
			let t = e._modelValue, n = oo(e), r = e.checked, i = e[Xa];
			if (d(t)) {
				let e = _e(t, n), a = e !== -1;
				if (r && !a) i(t.concat(n));
				else if (!r && a) {
					let n = [...t];
					n.splice(e, 1), i(n);
				}
			} else if (p(t)) {
				let e = new Set(t);
				r ? e.add(n) : e.delete(n), i(e);
			} else i(so(e, r));
		});
	},
	mounted: to,
	beforeUpdate(e, t, n) {
		e[Xa] = qa(n), to(e, t, n);
	}
};
function to(e, { value: t, oldValue: n }, r) {
	e._modelValue = t;
	let i;
	if (d(t)) i = _e(t, r.props.value) > -1;
	else if (p(t)) i = t.has(r.props.value);
	else {
		if (t === n) return;
		i = ge(t, so(e, !0));
	}
	e.checked !== i && (e.checked = i);
}
var no = {
	created(e, { value: t }, n) {
		e.checked = ge(t, n.props.value), e[Xa] = qa(n), Da(e, "change", () => {
			e[Xa](oo(e));
		});
	},
	beforeUpdate(e, { value: t, oldValue: n }, r) {
		e[Xa] = qa(r), t !== n && (e.checked = ge(t, r.props.value));
	}
}, ro = {
	deep: !0,
	created(e, { value: t, modifiers: { number: n } }, r) {
		e._modelValue = t, Da(e, "change", () => {
			let t = Array.prototype.filter.call(e.options, (e) => e.selected).map((e) => n ? re(oo(e)) : oo(e)), r = e.multiple, i = r ? p(e._modelValue) ? new Set(t) : t : t[0], a = e._pendingValue = [r, r ? d(i) ? t.slice() : t : i];
			try {
				e[Xa](i);
			} finally {
				bn(() => {
					e._pendingValue === a && (e._pendingValue = void 0);
				});
			}
		}), e[Xa] = qa(r);
	},
	mounted(e, { value: t }) {
		ao(e, t);
	},
	beforeUpdate(e, { value: t }, n) {
		e._modelValue = t, e[Xa] = qa(n);
	},
	updated(e, { value: t }) {
		let n = e._pendingValue;
		e._pendingValue = void 0, (!n || n[0] !== e.multiple || !io(t, n[1], n[0])) && ao(e, t);
	}
};
function io(e, t, n) {
	if (!n || d(e)) return ge(e, t);
	if (p(e)) {
		if (e.size !== t.length) return !1;
		for (let n of t) if (!e.has(n)) return !1;
		return !0;
	}
	return !1;
}
function ao(e, t) {
	let n = e.multiple, r = d(t);
	if (!n || r || p(t)) {
		for (let i = 0, a = e.options.length; i < a; i++) {
			let a = e.options[i], o = oo(a);
			if (n) {
				if (r) {
					let e = typeof o;
					a.selected = e === "string" || e === "number" ? t.some((e) => String(e) === String(o)) : _e(t, o) > -1;
				} else a.selected = t.has(o);
			} else if (ge(oo(a), t)) {
				e.selectedIndex !== i && (e.selectedIndex = i);
				return;
			}
		}
		!n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
	}
}
function oo(e) {
	return "_value" in e ? e._value : e.value;
}
function so(e, t) {
	let n = t ? "_trueValue" : "_falseValue";
	return n in e ? e[n] : t;
}
var co = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], lo = {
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
	exact: (e, t) => co.some((n) => e[`${n}Key`] && !t.includes(n))
}, uo = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = lo[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, fo = {
	esc: "escape",
	space: " ",
	up: "arrow-up",
	left: "arrow-left",
	right: "arrow-right",
	down: "arrow-down",
	delete: "backspace"
}, po = (e, t) => {
	let n = e._withKeys ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n) => {
		if (!("key" in n)) return;
		let r = j(n.key);
		if (t.some((e) => e === r || fo[e] === r)) return e(n);
	}));
}, mo = /* @__PURE__ */ s({ patchProp: za }, ca), ho;
function go() {
	return ho ||= ei(mo);
}
var _o = ((...e) => {
	go().render(...e);
}), vo = ((...e) => {
	let t = go().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = bo(e);
		if (!r) return;
		let i = t._component;
		!g(i) && !i.render && !i.template && (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, yo(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function yo(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function bo(e) {
	return _(e) ? document.querySelector(e) : e;
}
//#endregion
//#region src/components/DashboardIcon.vue?vue&type=script&setup=true&lang.ts
var xo = ["d"], So = /*@__PURE__*/ V({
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
			plug: "M8 3v5m8-5v5M5 8h14M6 8v3a6 6 0 0 0 12 0V8m-6 9v4",
			plus: "M12 5v14M5 12h14",
			download: "M12 3v12m-5-5 5 5 5-5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3",
			cycle: "M20 11a8 8 0 1 0-2 6.3M20 5v6h-6",
			next: "m9 6 6 6-6 6",
			device: "M5 5h14v14H5z M9 9h6v6H9z M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3",
			power: "m14 2-11 12h8l-1 8 11-13h-8z",
			temperature: "M9 13V5a3 3 0 0 1 6 0v8a5 5 0 1 1-6 0M12 17v-6"
		};
		return (n, r) => (W(), G("svg", {
			class: F(["dashboard-icon", e.badge && ["card-icon", "card-icon--" + e.name]]),
			width: "20",
			height: "20",
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			"stroke-width": "1.8",
			"stroke-linecap": "round",
			"stroke-linejoin": "round",
			"aria-hidden": "true"
		}, [q("path", { d: t[e.name] }, null, 8, xo)], 2));
	}
}), Co = ".dashboard-icon{flex:none}.heading-icon{vertical-align:-.24em;color:var(--sax-green,var(--primary-color,#006e5c));margin-inline-end:7px}.card-icon{box-sizing:border-box;width:44px;height:44px;color:var(--sax-green,var(--primary-color,#006e5c));background:color-mix(in srgb, currentColor 11%, var(--sax-surface,var(--card-background-color,#fff)));border-radius:14px;padding:11px}.card-icon--tariff{color:color-mix(in srgb, #9167fe 65%, var(--primary-text-color,#152e32))}.card-icon--sun{color:color-mix(in srgb, #ef8800 65%, var(--primary-text-color,#152e32))}.card-icon--plug,.card-icon--calendar,.card-icon--chart{color:color-mix(in srgb, #398bff 65%, var(--primary-text-color,#152e32))}@container sax-content (width<=679px){.card-icon{width:39px;height:39px;padding:8.5px}}", wo = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, Q = /*#__PURE__*/ wo(So, [["styles", [Co]]]), To = {
	class: "section-art",
	viewBox: "0 0 106 86",
	fill: "none",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"aria-hidden": "true",
	focusable: "false"
}, Eo = ["id"], Do = ["id"], Oo = ["id"], ko = ["id"], Ao = ["id"], jo = ["id"], Mo = ["id"], No = ["fill"], Po = { key: 0 }, Fo = ["fill"], Io = ["fill"], Lo = ["fill"], Ro = ["fill"], zo = ["fill"], Bo = { transform: "rotate(18 81 30)" }, Vo = ["fill"], Ho = ["fill"], Uo = { key: 1 }, Wo = ["fill"], Go = ["fill"], Ko = ["fill"], qo = ["fill"], Jo = { key: 2 }, Yo = ["fill"], Xo = ["transform"], Zo = ["transform"], Qo = ["fill"], $o = ["fill"], es = { key: 3 }, ts = ["transform"], ns = ["fill"], rs = { key: 0 }, is = ["fill"], as = ["fill"], os = { key: 1 }, ss = ["fill"], cs = /*#__PURE__*/ wo(/* @__PURE__ */ V({
	__name: "SectionArt",
	props: { page: { type: null } },
	setup(e) {
		let t = "section-" + Kn(), n = (e) => "url(#" + t + "-" + e + ")";
		return (r, i) => (W(), G("svg", To, [
			q("defs", null, [
				q("linearGradient", {
					id: t + "-mint",
					x1: "0",
					x2: ".6",
					y2: "1"
				}, [...i[0] ||= [
					q("stop", { "stop-color": "#83f4d0" }, null, -1),
					q("stop", {
						offset: ".48",
						"stop-color": "#16c89c"
					}, null, -1),
					q("stop", {
						offset: "1",
						"stop-color": "#008778"
					}, null, -1)
				]], 8, Eo),
				q("linearGradient", {
					id: t + "-edge",
					x1: "0",
					x2: "0",
					y2: "1"
				}, [...i[1] ||= [q("stop", { "stop-color": "#0eba9a" }, null, -1), q("stop", {
					offset: "1",
					"stop-color": "#005c59"
				}, null, -1)]], 8, Do),
				q("linearGradient", {
					id: t + "-violet",
					x1: "0",
					x2: ".7",
					y2: "1"
				}, [...i[2] ||= [
					q("stop", { "stop-color": "#d5cdff" }, null, -1),
					q("stop", {
						offset: ".55",
						"stop-color": "#967df7"
					}, null, -1),
					q("stop", {
						offset: "1",
						"stop-color": "#6551bf"
					}, null, -1)
				]], 8, Oo),
				q("linearGradient", {
					id: t + "-light",
					x2: ".45",
					y2: "1"
				}, [...i[3] ||= [q("stop", { "stop-color": "#fff" }, null, -1), q("stop", {
					offset: "1",
					"stop-color": "#b5f3ed"
				}, null, -1)]], 8, ko),
				q("linearGradient", {
					id: t + "-gold",
					x1: "0",
					x2: ".8",
					y2: "1"
				}, [...i[4] ||= [
					q("stop", { "stop-color": "#fff9bc" }, null, -1),
					q("stop", {
						offset: ".45",
						"stop-color": "#ffd461"
					}, null, -1),
					q("stop", {
						offset: "1",
						"stop-color": "#f49b26"
					}, null, -1)
				]], 8, Ao),
				q("linearGradient", { id: t + "-rim" }, [...i[5] ||= [
					q("stop", { "stop-color": "#e78b26" }, null, -1),
					q("stop", {
						offset: ".28",
						"stop-color": "#ffdb6f"
					}, null, -1),
					q("stop", {
						offset: ".72",
						"stop-color": "#f7a536"
					}, null, -1),
					q("stop", {
						offset: "1",
						"stop-color": "#ca6920"
					}, null, -1)
				]], 8, jo),
				q("radialGradient", { id: t + "-shadow" }, [...i[6] ||= [q("stop", {
					"stop-color": "#007466",
					"stop-opacity": ".26"
				}, null, -1), q("stop", {
					offset: "1",
					"stop-color": "#007466",
					"stop-opacity": "0"
				}, null, -1)]], 8, Mo)
			]),
			q("ellipse", {
				cx: "53",
				cy: "73",
				rx: "50",
				ry: "12",
				fill: n("shadow")
			}, null, 8, No),
			e.page === "laden" ? (W(), G("g", Po, [
				i[8] ||= q("path", {
					d: "M56 59v2c0 14 23 14 23-1V41",
					stroke: "#09665e",
					"stroke-width": "6"
				}, null, -1),
				i[9] ||= q("path", {
					d: "M56 58c0 15 22 15 22 1V41",
					stroke: "#61dbc4",
					"stroke-width": "2"
				}, null, -1),
				q("path", {
					d: "M14 23q0-5 5-7l19-9q4-2 9 0l19 8q5 2 5 7v36q0 5-5 8L47 76q-4 2-9 0L18 66q-4-2-4-7Z",
					fill: n("edge")
				}, null, 8, Fo),
				q("path", {
					d: "M14 22q0-6 6-4l19 8q5 2 5 8v39q0 5-6 3L18 66q-4-2-4-7Z",
					fill: n("mint")
				}, null, 8, Io),
				q("path", {
					d: "M16 17 38 7q4-2 9 0l20 8q5 2 0 5L47 30q-4 2-9 0L17 21q-4-2-1-4Z",
					fill: n("light"),
					stroke: "#dcfff8",
					"stroke-width": "1.5"
				}, null, 8, Lo),
				i[10] ||= q("path", {
					d: "m22 22 17 7q4 2 4 7v37",
					stroke: "#bffff1",
					"stroke-width": "1.5"
				}, null, -1),
				q("path", {
					d: "M33 11v7a9 4.5 0 0 0 18 0v-7",
					fill: n("edge")
				}, null, 8, Ro),
				q("ellipse", {
					cx: "42",
					cy: "11",
					rx: "9",
					ry: "4.5",
					fill: n("light"),
					stroke: "#7abaaa"
				}, null, 8, zo),
				i[11] ||= q("path", {
					d: "m31 35-11 13 8 3-2 11 11-14-8-3Z",
					fill: "#f3fffd"
				}, null, -1),
				q("g", Bo, [
					i[7] ||= q("path", {
						d: "M76 28V18m12 10V18",
						stroke: "#558783",
						"stroke-width": "4"
					}, null, -1),
					q("path", {
						d: "M72 27h20v7a10 10 0 0 1-20 0Z",
						fill: n("mint")
					}, null, 8, Vo),
					q("rect", {
						x: "69",
						y: "25",
						width: "26",
						height: "6",
						rx: "3",
						fill: n("light"),
						stroke: "#64b7a8"
					}, null, 8, Ho)
				])
			])) : e.page === "netzdienliches-laden" ? (W(), G("g", Uo, [
				q("circle", {
					cx: "69",
					cy: "29",
					r: "18",
					fill: n("gold")
				}, null, 8, Wo),
				i[12] ||= q("path", {
					d: "M69 3v3m13 1-2 3m12 7-3 2m7 10h-4M56 7l2 3M46 17l3 2",
					stroke: "#f8b33c",
					"stroke-width": "3.5"
				}, null, -1),
				i[13] ||= q("path", {
					d: "m29 54-3 14 26 10 25-11v-9M50 54l2 19",
					stroke: "#589f9e",
					"stroke-width": "5"
				}, null, -1),
				q("path", {
					d: "M10 52v5l50 18 34-24v-5",
					fill: n("edge")
				}, null, 8, Go),
				q("path", {
					d: "m10 52 24-32 60 26-34 24Z",
					fill: n("edge"),
					stroke: "#85d7ce",
					"stroke-width": "2"
				}, null, 8, Ko),
				q("path", {
					d: "m12 51 22-29 54 24-28 22Z",
					fill: n("mint")
				}, null, 8, qo),
				i[14] ||= q("path", {
					d: "m34 22 56 24-17 13-54-18Z",
					fill: "white",
					opacity: ".17"
				}, null, -1),
				i[15] ||= q("path", {
					d: "m23 56 25-30m-13 35 28-28m-15 33 30-26M22 36l55 22",
					stroke: "#e1fffe",
					"stroke-width": "1.6"
				}, null, -1)
			])) : e.page === "ersparnis" ? (W(), G("g", Jo, [
				i[17] ||= q("path", {
					d: "m15 43 23-22 16 11 24-22",
					stroke: "#006d5c",
					"stroke-width": "8"
				}, null, -1),
				i[18] ||= q("path", {
					d: "m15 41 23-22 16 11L78 8",
					stroke: "#33d3aa",
					"stroke-width": "7"
				}, null, -1),
				q("path", {
					d: "m62 7 21-4-3 21Z",
					fill: n("mint")
				}, null, 8, Yo),
				(W(), G(U, null, H([0, 1], (e) => q("g", {
					key: e,
					transform: e ? "translate(33,8)" : "translate(69,0)"
				}, [(W(!0), G(U, null, H(e ? 2 : 4, (e) => (W(), G("g", {
					key: e,
					transform: "translate(0," + (72 - e * 10) + ")"
				}, [
					q("path", {
						d: "M-21 0v8a21 8 0 0 0 42 0V0",
						fill: n("rim"),
						stroke: "#d88a21"
					}, null, 8, Qo),
					q("ellipse", {
						rx: "21",
						ry: "8",
						fill: n("gold"),
						stroke: "#fff4af",
						"stroke-width": "1.6"
					}, null, 8, $o),
					i[16] ||= q("ellipse", {
						rx: "15",
						ry: "5",
						stroke: "#efa631",
						"stroke-width": "1.2"
					}, null, -1)
				], 8, Zo))), 128))], 8, Xo)), 64))
			])) : (W(), G("g", es, [(W(!0), G(U, null, H(e.page === "tarifvergleich" ? 2 : 1, (t) => (W(), G("g", {
				key: t,
				transform: e.page === "stromtarif" ? "translate(12 0)" : t === 2 ? "translate(35 3) rotate(13 40 43)" : "translate(2 3) rotate(-12 40 43)"
			}, [
				q("path", {
					d: "M16 10q0-5 5-5h32l14 14v47q0 5-5 5H21q-5 0-5-5Z",
					fill: n(t === 1 ? "violet" : "mint"),
					stroke: "#746ac8",
					"stroke-opacity": ".35"
				}, null, 8, ns),
				i[19] ||= q("path", {
					d: "M53 5v10q0 4 4 4h10",
					fill: "#fff",
					opacity: ".78"
				}, null, -1),
				i[20] ||= q("path", {
					d: "M27 21h15M27 32h27M27 42h19M27 55h12",
					stroke: "white",
					"stroke-opacity": ".9",
					"stroke-width": "4"
				}, null, -1)
			], 8, ts))), 128)), e.page === "stromtarif" ? (W(), G("g", rs, [
				q("circle", {
					cx: "74",
					cy: "59",
					r: "20",
					fill: n("rim")
				}, null, 8, is),
				q("circle", {
					cx: "71",
					cy: "57",
					r: "19",
					fill: n("gold"),
					stroke: "#fff5a9",
					"stroke-width": "2"
				}, null, 8, as),
				i[21] ||= q("path", {
					d: "M77 48a9 10 0 1 0 0 18m-16-11h13m-13 5h11",
					stroke: "#a5590e",
					"stroke-width": "3.5"
				}, null, -1)
			])) : (W(), G("g", os, [q("circle", {
				cx: "58",
				cy: "60",
				r: "18",
				fill: n("edge"),
				stroke: "#a6ffeb",
				"stroke-width": "2"
			}, null, 8, ss), i[22] ||= q("path", {
				d: "m49 60 6 6 12-13",
				stroke: "white",
				"stroke-width": "4"
			}, null, -1)]))]))
		]));
	}
}), [["styles", [".section-art{pointer-events:none;flex:none;width:84px;height:auto}@container sax-content (width<=679px){.section-art{width:62px}}@container sax-content (width<=345px){.section-art{width:48px}}"]]]), ls = [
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
], us = [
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
function ds(e, t) {
	let n = e.split(/[?#]/, 1)[0].replace(/\/+$/, "");
	return (n.startsWith(`${t}/`) ? n.slice(t.length) : n === t ? "" : n).replace(/^\//, "") || ls[0].path;
}
var fs = {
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
function $(e) {
	if (typeof e != "number" && typeof e != "string" || typeof e == "string" && !e.trim()) return null;
	let t = Number(e);
	return Number.isFinite(t) ? t : null;
}
function ps(e) {
	return {
		comma_decimal: "en-US",
		decimal_comma: "de-DE",
		space_comma: "fr-FR"
	}[e?.locale?.number_format ?? ""] ?? e?.locale?.language ?? e?.language ?? "en";
}
function ms(e, t, n = 2) {
	let r = $(e);
	return r === null ? null : new Intl.NumberFormat(ps(t), {
		minimumFractionDigits: n,
		maximumFractionDigits: n,
		useGrouping: t?.locale?.number_format !== "none"
	}).format(r);
}
function hs(e, t, n = {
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
function gs(e, t) {
	let n = (e) => /^\d{4}-\d{2}-\d{2}$/.test(e) && Number(e.slice(0, 4)) > 0 && Number.isFinite(Date.parse(`${e}T00:00:00Z`)) && (/* @__PURE__ */ new Date(`${e}T00:00:00Z`)).toISOString().slice(0, 10) === e;
	return n(e) && n(t) && e <= t;
}
function _s(e) {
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
function vs(e, t, n) {
	let r = /* @__PURE__ */ qt(null), i = /* @__PURE__ */ L(!1), a = /* @__PURE__ */ L(null), o, s = 0, c = !1;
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
					first_weekday: _s(u),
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
		if (!gs(e, t)) {
			a.value = "invalid";
			return;
		}
		o = {
			start_date: e,
			end_date: t
		}, l();
	}
	return B([
		() => e()?.connection,
		t,
		n,
		() => _s(e()),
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
	}, { immediate: !0 }), we(() => {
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
var ys = {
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
}, bs = Symbol("sax-dashboard");
function xs(e) {
	return typeof e != "string" || e.length !== 5 && e.length !== 8 || !/^([01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/.test(e) ? null : e.length === 5 ? `${e}:00` : e;
}
function Ss(e, t, n, r, i) {
	let a = ys[r];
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
function Cs(e, t) {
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
			let e = xs(t);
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
function ws(e, t) {
	let n = Z(() => e()?.language.toLowerCase().startsWith("de") ? "de" : "en"), r = /* @__PURE__ */ qt(null), i = /* @__PURE__ */ L(!1), a = /* @__PURE__ */ L(!1), o = /* @__PURE__ */ L(null), s = Z(() => o.value ? ys[n.value][o.value] : null), c = /* @__PURE__ */ qt(null), l = /* @__PURE__ */ qt([]), u = /* @__PURE__ */ Pt(/* @__PURE__ */ new Map()), d = /* @__PURE__ */ Pt(/* @__PURE__ */ new Map()), f = (e, n) => JSON.stringify([
		t(),
		e,
		n
	]), p = 0;
	function m(e = !0) {
		e && (p += 1, r.value = null), i.value = !1, l.value = [];
		for (let [e, t] of u) t.pending ? t.error = null : u.delete(e);
	}
	let h = B([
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
	we(() => {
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
			displayValue: Ss(o, i, s, n.value, a.value),
			canControl: c && i.can_control && !!o?.callService,
			pending: p?.pending ?? !1,
			error: p?.error ? ys[n.value][p.error] : null
		};
	}
	async function _(t, n, r) {
		let a = g(t, n);
		if (!a || a.pending) return !1;
		let o = /* @__PURE__ */ Pt({
			pending: !1,
			error: null
		});
		u.set(a.metadata.entity_id, o);
		let s = e();
		if (!a.canControl || !s?.callService || !i.value) return o.error = "forbidden", !1;
		let c = Cs(a, r);
		if (!c) return o.error = "invalid", !1;
		if (t === "number" && (n === "timed_charge_max_soc" || n === "timed_charge_min_soc")) {
			let e = n === "timed_charge_max_soc", t = g("number", e ? "timed_charge_min_soc" : "timed_charge_max_soc"), r = t?.available ? $(t.state?.state) : null, i = Number(c.data.value);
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
		let s = /* @__PURE__ */ Pt({
			pending: !1,
			error: null
		});
		for (let e of o) e && u.set(e.metadata.entity_id, s);
		let c = o[0]?.metadata.device_id, l = e();
		if (!i.value || !l?.callService || !c || o.some((e) => !e?.canControl || e.metadata.device_id !== c)) return s.error = "forbidden", !1;
		let m = xs(n), h = xs(r);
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
		let s = /* @__PURE__ */ Pt({
			pending: !1,
			error: null
		});
		for (let e of o) e && u.set(e.metadata.entity_id, s);
		let c = o[0]?.metadata.device_id, l = e();
		if (!i.value || !l?.callService || !c || o.some((e) => !e?.canControl || e.metadata.device_id !== c)) return s.error = "forbidden", !1;
		let m = {}, h = t.max_soc === void 0 ? $(g("number", "max_soc")?.state?.state) : $(t.max_soc);
		for (let e = 0; e < a.length; e++) {
			let n = a[e], r = o[e], i = Cs(n === "timed_charge_max_soc" && h !== null ? {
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
			let e = m.timed_charge_min_soc ?? $(g("number", "timed_charge_min_soc")?.state?.state), t = m.timed_charge_max_soc ?? $(g("number", "timed_charge_max_soc")?.state?.state);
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
					for (let e = 0; e < a.length; e++) u.set(_[e], /* @__PURE__ */ Pt({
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
	B([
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
		ownIds: Z(() => new Set(l.value.map((e) => e.entity_id))),
		energy: Z(() => c.value),
		saveEnergy: E,
		ready: /* @__PURE__ */ It(i),
		connected: /* @__PURE__ */ It(a),
		error: s,
		entity: g,
		perform: _,
		performChargingSettings: y,
		clearControlError: (e, t) => {
			let n = g(e, t), r = n && u.get(n.metadata.entity_id);
			r && !r.pending && (r.error = null);
		},
		performTimeWindow: v,
		tariff: Z(() => r.value),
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
var Ts = 1e-6;
function Es(e, t) {
	return (e ?? 0) < 0 || (t ?? 0) < 0 || e && t ? null : e ? -e : t || (e === 0 && t === 0 ? 0 : null);
}
function Ds(e) {
	let { device_class: t, unit_of_measurement: n } = e.attributes;
	return e.entity_id.startsWith("sensor.") && (t == null || t === "power") && [
		"W",
		"kW",
		"MW"
	].includes(String(n));
}
function Os(e) {
	if (!e || !Ds(e)) return null;
	let t = $(e.state);
	if (t === null) return null;
	let n = e.attributes.unit_of_measurement;
	return $(t * (n === "MW" ? 1e6 : n === "kW" ? 1e3 : 1));
}
function ks(e, t) {
	let n = Math.abs(e);
	return n >= 1e3 ? ms(n / 1e3, t) + " kW" : ms(n, t, Number.isInteger(n) ? 0 : 2) + " W";
}
function As(e) {
	let t = 0;
	for (let n of e) {
		if (n === null) return null;
		t += n;
	}
	return $(t);
}
function js(e) {
	return e < -100.000001;
}
function Ms(e, t, n) {
	if (!js(n)) return null;
	let r = e.wallboxes.flatMap((e, r) => e.bidirectional || !js(n + t[r]) ? [r] : []);
	return e.pv.length + r.length === 1 ? e.pv.length ? { kind: "pv" } : {
		kind: "ev",
		index: r[0]
	} : { kind: "unclear" };
}
function Ns(e, t) {
	let n = [], r = [
		"pv",
		"ev",
		"battery",
		"grid"
	].filter((t) => e[t] > 0), i = [
		"home",
		"battery",
		"ev",
		"grid"
	].filter((t) => e[t] < 0), a = { ...e };
	for (let e of r) for (let t of i) {
		let r = Math.min(a[e], -a[t]);
		r <= Ts || (n.push({
			from: e,
			to: t,
			watts: r
		}), a[e] -= r, a[t] += r);
	}
	if (t) for (let e of ["battery", "grid"]) a[e] < -1e-6 && n.push({
		from: "unknown",
		to: e,
		watts: -a[e]
	});
	return {
		routes: n,
		estimated: r.length > 1 && i.length > 1
	};
}
function Ps(e, t, n, r, i) {
	let a = r === null || i === null ? null : Es(r, i), o = !e || e.pv_mode === "unmetered" ? null : As(e.pv.map((e) => {
		let n = Os(t[e]);
		return n === null ? null : Math.max(0, n);
	})), s = (e?.wallboxes ?? []).map((e) => {
		let n = Os(t[e.entity_id]);
		if (n === null) return null;
		let r = e.invert ? -n : n;
		return e.bidirectional ? r : Math.max(0, r);
	}), c = e ? As(s) : null, l = As([
		n,
		a,
		o,
		c === null ? null : -c
	]);
	if (!e || n === null || a === null || l === null || !s.every((e) => e !== null)) return {
		grid: n,
		battery: a,
		pv: o,
		ev: c,
		home: null,
		deviation: null,
		routes: [],
		estimated: !1
	};
	let u = Ms(e, s, l), d = u?.kind === "pv" ? null : o, f = u?.kind === "ev" ? s.length === 1 ? null : As(s.filter((e, t) => t !== u.index)) : c, p = n + a + (d ?? 0), m = p - (f ?? 0), h = d === null || js(m) ? null : Math.max(0, m);
	return {
		grid: n,
		battery: a,
		pv: d,
		ev: f,
		home: h,
		deviation: u,
		...Ns({
			grid: n,
			battery: a,
			pv: d ?? 0,
			ev: -Math.min(f ?? 0, Math.max(0, p)),
			home: -(h ?? 0)
		}, u)
	};
}
//#endregion
//#region src/components/EnergySettings.vue?vue&type=script&setup=true&lang.ts
var Fs = { class: "energy-settings sax-card" }, Is = { key: 0 }, Ls = { class: "card-heading" }, Rs = { class: "energy-configured" }, zs = ["aria-busy"], Bs = { class: "energy-fields" }, Vs = ["disabled"], Hs = { class: "card-heading" }, Us = ["value"], Ws = { key: 0 }, Gs = ["onUpdate:modelValue", "name"], Ks = { value: "" }, qs = ["value", "title"], Js = ["aria-label", "onClick"], Ys = ["disabled"], Xs = { class: "card-heading" }, Zs = { class: "energy-row" }, Qs = ["onUpdate:modelValue", "name"], $s = { value: "" }, ec = ["value", "title"], tc = ["aria-label", "onClick"], nc = { class: "energy-direction" }, rc = ["onUpdate:modelValue", "name"], ic = { value: !1 }, ac = { value: !0 }, oc = ["onUpdate:modelValue", "name"], sc = {
	key: 0,
	role: "alert"
}, cc = {
	key: 1,
	role: "alert"
}, lc = {
	key: 2,
	role: "alert"
}, uc = {
	key: 3,
	role: "alert"
}, dc = {
	key: 4,
	class: "energy-actions"
}, fc = ["disabled"], pc = ["disabled"], mc = {
	key: 2,
	role: "status"
}, hc = /*#__PURE__*/ wo(/* @__PURE__ */ V({
	__name: "EnergySettings",
	props: {
		hass: { type: Object },
		guided: { type: Boolean }
	},
	setup(e, { expose: t }) {
		let n = e, r = Fn(bs), i = Z(() => r.language.value === "de"), a = Z(() => r.energy.value), o = Z(() => a.value.sources), s = Z(() => i.value ? {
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
		}), c = /* @__PURE__ */ L({
			pv_mode: "none",
			pv: [],
			wallboxes: []
		}), l = /* @__PURE__ */ L(!!n.guided), u = /* @__PURE__ */ L(!1), d = /* @__PURE__ */ L(!1), f = /* @__PURE__ */ L(null), p = /* @__PURE__ */ L(0), m = /* @__PURE__ */ L(), h = /* @__PURE__ */ L(), g = Z(() => [...c.value.pv, ...c.value.wallboxes.map((e) => e.entity_id)]), _ = Z(() => new Set(g.value.filter(Boolean)).size !== g.value.filter(Boolean).length), v = Z(() => r.ready.value && r.connected.value), y = Z(() => {
			let { pv_mode: e, pv: t, wallboxes: n } = c.value, r = o.value;
			return e !== r.pv_mode || t.length !== r.pv.length || t.some((e, t) => e !== r.pv[t]) || n.length !== r.wallboxes.length || n.some((e, t) => e.entity_id !== r.wallboxes[t].entity_id || e.invert !== r.wallboxes[t].invert || e.bidirectional !== r.wallboxes[t].bidirectional);
		}), b = Z(() => f.value === "conflict" || p.value !== a.value.revision && !u.value), x = Z(() => u.value || !v.value), S = Z(() => {
			let e = r.ownIds.value, t = Object.values(n.hass?.states ?? {}).filter((t) => Ds(t) && !e.has(t.entity_id)).map((e) => {
				let t = Os(e), r = String(e.attributes.friendly_name || e.entity_id);
				return {
					id: e.entity_id,
					name: r + (t === null ? " · –" : " · " + (t < 0 ? "−" : "") + ks(t, n.hass)),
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
		C(), B(() => a.value?.revision, () => {
			a.value && !l.value && !u.value && C();
		}), B(c, () => {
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
			C(!0), bn(() => h.value?.querySelector("select")?.focus());
		}
		function E() {
			C(), bn(() => m.value?.focus());
		}
		async function D() {
			if (!(x.value || !y.value || b.value || _.value)) {
				u.value = !0, f.value = null, d.value = !1;
				try {
					await r.saveEnergy({
						...c.value,
						pv: [...c.value.pv],
						wallboxes: c.value.wallboxes.map((e) => ({ ...e }))
					}, p.value), C(), d.value = !0, bn(() => m.value?.focus());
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
			busy: Z(() => u.value || y.value)
		}), (t, n) => (W(), G("section", Fs, [
			e.guided ? X("", !0) : (W(), G("header", Is, [q("h2", Ls, [J(Q, {
				name: "power",
				badge: ""
			}), Y(I(s.value.title), 1)]), l.value ? X("", !0) : (W(), G(U, { key: 0 }, [q("div", Rs, [q("span", null, I(s.value[o.value.pv_mode]) + I(o.value.pv_mode === "inverters" ? " · " + o.value.pv.length : ""), 1), q("span", null, I(o.value.wallboxes.length ? s.value.boxes + " · " + o.value.wallboxes.length : s.value.empty), 1)]), q("button", {
				type: "button",
				ref_key: "editButton",
				ref: m,
				class: "energy-edit",
				onClick: T
			}, I(s.value.edit), 513)], 64))])),
			l.value ? (W(), G("form", {
				key: 1,
				ref_key: "form",
				ref: h,
				"aria-busy": u.value,
				onSubmit: uo(D, ["prevent"])
			}, [
				q("div", Bs, [q("fieldset", { disabled: x.value }, [
					q("legend", Hs, [J(Q, {
						name: "sun",
						badge: ""
					}), Y(I(s.value.pv), 1)]),
					q("label", null, [Y(I(s.value.kind) + " ", 1), z(q("select", {
						"onUpdate:modelValue": n[0] ||= (e) => c.value.pv_mode = e,
						name: "pv_mode",
						onChange: w
					}, [(W(), G(U, null, H([
						"none",
						"unmetered",
						"inverters",
						"meter"
					], (e) => q("option", {
						key: e,
						value: e
					}, I(s.value[e]), 9, Us)), 64))], 544), [[ro, c.value.pv_mode]])]),
					c.value.pv_mode === "none" ? X("", !0) : (W(), G("p", Ws, I(c.value.pv_mode === "meter" ? s.value.meterHint : c.value.pv_mode === "unmetered" ? s.value.unknownHint : s.value.inverterHint), 1)),
					(W(!0), G(U, null, H(c.value.pv, (e, t) => (W(), G("div", {
						class: "energy-row",
						key: t
					}, [q("label", null, [Y(I(c.value.pv_mode === "meter" ? s.value.meter : s.value.inverter + " " + (t + 1)) + " ", 1), z(q("select", {
						"onUpdate:modelValue": (e) => c.value.pv[t] = e,
						required: "",
						name: "pv_" + t
					}, [q("option", Ks, I(s.value.choose), 1), (W(!0), G(U, null, H(S.value, (e) => (W(), G("option", {
						key: e.id,
						value: e.id,
						title: e.title
					}, I(e.name), 9, qs))), 128))], 8, Gs), [[ro, c.value.pv[t]]])]), c.value.pv.length > 1 ? (W(), G("button", {
						key: 0,
						type: "button",
						"aria-label": s.value.inverter + " " + (t + 1) + " · " + s.value.remove,
						onClick: (e) => c.value.pv.splice(t, 1)
					}, " × ", 8, Js)) : X("", !0)]))), 128)),
					c.value.pv_mode === "inverters" ? (W(), G("button", {
						key: 1,
						type: "button",
						class: "energy-add energy-add-pv",
						onClick: n[1] ||= (e) => c.value.pv.push("")
					}, [J(Q, { name: "plus" }), Y(I(s.value.add), 1)])) : X("", !0)
				], 8, Vs), q("fieldset", { disabled: x.value }, [
					q("legend", Xs, [J(Q, {
						name: "plug",
						badge: ""
					}), Y(I(s.value.boxes), 1)]),
					q("p", null, I(s.value.hint), 1),
					(W(!0), G(U, null, H(c.value.wallboxes, (e, t) => (W(), G("div", {
						class: "energy-box",
						key: t
					}, [q("div", Zs, [q("label", null, [Y(I(s.value.box) + " " + I(t + 1) + " ", 1), z(q("select", {
						"onUpdate:modelValue": (t) => e.entity_id = t,
						required: "",
						name: "wallbox_" + t
					}, [q("option", $s, I(s.value.choose), 1), (W(!0), G(U, null, H(S.value, (e) => (W(), G("option", {
						key: e.id,
						value: e.id,
						title: e.title
					}, I(e.name), 9, ec))), 128))], 8, Qs), [[ro, e.entity_id]])]), q("button", {
						type: "button",
						"aria-label": s.value.box + " " + (t + 1) + " · " + s.value.remove,
						onClick: (e) => c.value.wallboxes.splice(t, 1)
					}, " × ", 8, tc)]), q("div", nc, [q("label", null, [Y(I(s.value.sign), 1), z(q("select", {
						"onUpdate:modelValue": (t) => e.invert = t,
						name: "invert_" + t
					}, [q("option", ic, I(s.value.positive), 1), q("option", ac, I(s.value.negative), 1)], 8, rc), [[ro, e.invert]])]), q("label", null, [z(q("input", {
						"onUpdate:modelValue": (t) => e.bidirectional = t,
						type: "checkbox",
						name: "bidirectional_" + t
					}, null, 8, oc), [[eo, e.bidirectional]]), Y(I(s.value.bidirectional), 1)])])]))), 128)),
					q("button", {
						type: "button",
						class: "energy-add energy-add-box",
						onClick: n[2] ||= (e) => c.value.wallboxes.push({
							entity_id: "",
							bidirectional: !1,
							invert: !1
						})
					}, [J(Q, { name: "plus" }), Y(I(s.value.add), 1)])
				], 8, Ys)]),
				v.value ? b.value ? (W(), G("p", cc, I(s.value.conflict), 1)) : _.value ? (W(), G("p", lc, I(s.value.duplicate), 1)) : f.value ? (W(), G("p", uc, I(s.value[f.value]), 1)) : X("", !0) : (W(), G("p", sc, I(s.value.offline), 1)),
				!e.guided || y.value || b.value ? (W(), G("div", dc, [q("button", {
					type: "button",
					disabled: u.value,
					onClick: E
				}, I(b.value ? s.value.reload : e.guided ? s.value.reset : s.value.cancel), 9, fc), q("button", {
					class: "energy-save",
					type: "submit",
					disabled: x.value || _.value || b.value || !y.value
				}, I(s.value.save), 9, pc)])) : X("", !0)
			], 40, zs)) : X("", !0),
			u.value || d.value ? (W(), G("p", mc, I(u.value ? s.value.saving : s.value.saved), 1)) : X("", !0)
		]));
	}
}), [["styles", [".energy-settings{min-width:0;padding:clamp(16px,2.4cqi,28px)}.energy-settings:has(.energy-configured){padding:12px clamp(14px,2.4cqi,24px)}.energy-settings header,.energy-configured,.energy-row,.energy-actions,.energy-direction{align-items:center;gap:12px;display:flex}.energy-settings header{flex-wrap:wrap;justify-content:space-between}.energy-configured{margin-inline:auto 8px}.energy-settings h2,.energy-settings legend{margin:0;font-size:18px;font-weight:550}.energy-settings p,.setup-guide p{color:var(--sax-muted);margin:10px 0;line-height:1.55}.energy-settings p[role=alert],.setup-guide p[role=alert]{color:var(--error-color,#b92d39)}.energy-configured,.energy-direction{flex-wrap:wrap}.energy-configured span{color:var(--sax-muted)}.energy-settings button,.setup-guide .guide-button{background:var(--sax-surface);min-height:44px;color:var(--sax-green);border:1px solid var(--sax-border);font:inherit;cursor:pointer;border-radius:12px;justify-content:center;align-items:center;gap:6px;padding:8px 14px;font-weight:550;display:inline-flex}.energy-settings .energy-save,.setup-guide .guide-next{background:var(--sax-green);color:var(--sax-surface)}.energy-settings button:disabled,.setup-guide .guide-button:disabled{opacity:.55;cursor:default}.energy-settings button:not(:disabled):hover,.setup-guide .guide-button:not(:disabled):hover{box-shadow:0 0 0 2px var(--sax-green)}.energy-fields{grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(20px,4cqi,52px);display:grid}.energy-settings header+form{margin-top:22px}.energy-settings fieldset{border:0;min-width:0;margin:0;padding:0}.energy-settings legend{margin-bottom:12px;padding:0;display:flex}.energy-settings label{flex:1;gap:6px;min-width:0;display:grid}.energy-settings select{border:1px solid var(--sax-border);width:100%;min-width:0;font:inherit;color:inherit;background:var(--sax-surface);border-radius:10px;min-height:44px;padding:10px}.energy-row,.energy-direction{align-items:end;margin:12px 0}.energy-row button{width:44px;font-size:20px}.energy-direction label:last-child{flex:none;align-items:center;min-height:44px;display:flex}.energy-direction input{width:22px;height:22px}.energy-direction label:first-child{min-width:156px}.energy-actions{border-top:1px solid var(--sax-border);flex-wrap:wrap;justify-content:end;margin-top:18px;padding-top:16px}.energy-box+.energy-box{border-top:1px solid var(--sax-border);padding-top:5px}@container sax-content (width<=740px){.energy-fields{grid-template-columns:minmax(0,1fr)}.energy-configured{flex-basis:100%;order:1;gap:8px 16px;margin:0}}@container sax-content (width<=360px){.energy-settings .energy-edit{padding-inline:8px}}"]]]), gc = ".editor-actions{flex-wrap:nowrap;align-items:center;gap:8px;max-width:100%;display:flex}.editor-actions>button{white-space:nowrap;flex:none}.editor-actions>button:first-child:not(:only-child){background:var(--primary-color,#03a9f4);color:var(--text-primary-color,#fff)}", _c = {}, vc = { class: "editor-actions" };
function yc(e, t) {
	return W(), G("div", vc, [fr(e.$slots, "default")]);
}
var bc = /*#__PURE__*/ wo(_c, [["render", yc], ["styles", [gc]]]), xc = ["aria-busy"], Sc = { class: "entity-control__name" }, Cc = [
	"checked",
	"indeterminate",
	"disabled"
], wc = { class: "entity-control__description" }, Tc = ["hidden"], Ec = { key: 0 }, Dc = { class: "entity-control__input" }, Oc = [
	"checked",
	"indeterminate",
	"disabled",
	"aria-describedby"
], kc = [
	"value",
	"disabled",
	"aria-describedby"
], Ac = {
	key: 0,
	value: "",
	disabled: ""
}, jc = ["value"], Mc = [
	"value",
	"type",
	"min",
	"max",
	"step",
	"disabled",
	"aria-describedby",
	"aria-invalid"
], Nc = ["disabled"], Pc = ["disabled"], Fc = {
	key: 0,
	class: "entity-control__error",
	role: "alert"
}, Ic = {
	key: 1,
	role: "status"
}, Lc = ["aria-labelledby", "aria-describedby"], Rc = ["id"], zc = ["id"], Bc = ["disabled"], Vc = /* @__PURE__ */ V({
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
		let n = e, r = t, i = Fn(bs), a = Z(() => i?.entity(n.domain, n.entityKey)), o = Kn(), s = `sax-control-${o}`, c = `sax-status-${o}`, l = `sax-value-${o}`, u = /* @__PURE__ */ L(""), d = /* @__PURE__ */ L(), f = /* @__PURE__ */ L(), p = /* @__PURE__ */ qt(null), m = Z(() => a.value?.state?.state ?? ""), h = Z(() => a.value?.state?.attributes ?? {}), g = Z(() => {
			let e = h.value.options;
			return Array.isArray(e) ? e.filter((e) => typeof e == "string") : [];
		}), _ = Z(() => i?.language.value ?? "en"), v = Z(() => n.domain === "switch" ? c : `${l} ${c}`), y = Z(() => {
			let e = a.value?.displayValue;
			return n.timeUnit && n.domain === "time" && _.value === "de" && a.value?.available && /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/.test(m.value) ? `${e} Uhr` : e;
		}), b = Z(() => _.value === "de" ? {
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
		}), x = Z(() => !a.value?.canControl || a.value.pending || n.monthTile && m.value !== "on" && m.value !== "off"), S = Z(() => i?.connected.value ? !a.value?.available || n.monthTile && m.value !== "on" && m.value !== "off" ? b.value.unavailable : a.value.metadata.can_control ? a.value.pending ? b.value.pending : "" : b.value.readOnly : b.value.disconnected);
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
		B([() => a.value?.metadata.entity_id, () => m.value], ([, e]) => {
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
		B([
			() => a.value?.metadata.entity_id,
			m,
			x,
			() => n.domain,
			() => n.entityKey,
			() => n.confirmSwitch
		], A, { flush: "sync" }), lr(A);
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
					p.value = e, await bn(), p.value === e && !x.value && d.value?.showModal();
					return;
				}
				await i.perform(n.domain, n.entityKey, r);
			}
		}
		async function ee(e) {
			let t = e.target, r = t.value;
			t.value = m.value, !x.value && i && await i.perform(n.domain, n.entityKey, r);
		}
		return (t, n) => a.value ? (W(), G("form", {
			key: 0,
			class: F(["entity-control", {
				"entity-control--month": e.monthTile,
				"entity-control--selected": e.monthTile && a.value.available && m.value === "on"
			}]),
			"aria-busy": a.value.pending,
			onSubmit: uo(k, ["prevent"])
		}, [
			e.monthTile && e.domain === "switch" ? (W(), G("label", {
				key: 0,
				for: s,
				class: "entity-control__switch-target entity-control__month-target"
			}, [q("span", Sc, I(e.label ?? a.value.name), 1), q("input", {
				id: s,
				type: "checkbox",
				role: "switch",
				checked: a.value.available && m.value === "on",
				indeterminate: !a.value.available || m.value !== "on" && m.value !== "off",
				disabled: x.value,
				"aria-describedby": c,
				onChange: N
			}, null, 40, Cc)])) : (W(), G(U, { key: 1 }, [q("div", wc, [q("label", {
				for: s,
				class: "entity-control__name"
			}, I(e.label ?? a.value.name), 1), e.domain === "switch" ? X("", !0) : (W(), G("p", {
				key: 0,
				id: l,
				class: "entity-control__value",
				hidden: e.entityKey === "grid_serving_forecast_threshold" && a.value.available && !a.value.pending && !a.value.error && u.value === m.value
			}, [e.hideConfirmedLabel ? X("", !0) : (W(), G("span", Ec, I(b.value.confirmed) + ":", 1)), Y(" " + I(y.value), 1)], 8, Tc))]), q("div", Dc, [e.domain === "switch" ? (W(), G("label", {
				key: 0,
				for: s,
				class: "entity-control__switch-target"
			}, [q("input", {
				id: s,
				type: "checkbox",
				role: "switch",
				checked: m.value === "on",
				indeterminate: !a.value.available || m.value !== "off" && m.value !== "on",
				disabled: x.value,
				"aria-describedby": v.value,
				onChange: N
			}, null, 40, Oc)])) : e.domain === "select" ? (W(), G("select", {
				key: 1,
				id: s,
				value: a.value.available ? m.value : "",
				disabled: x.value,
				"aria-describedby": v.value,
				onChange: ee
			}, [a.value.available ? X("", !0) : (W(), G("option", Ac, I(b.value.unavailable), 1)), (W(!0), G(U, null, H(g.value, (e) => (W(), G("option", {
				key: e,
				value: e
			}, I(D(e)), 9, jc))), 128))], 40, kc)) : (W(), G(U, { key: 2 }, [q("input", {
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
				onInvalid: uo(k, ["prevent"])
			}, null, 40, Mc), J(bc, null, {
				default: Mn(() => [q("button", {
					type: "submit",
					disabled: x.value || e.domain === "time" && u.value === ""
				}, I(b.value.apply), 9, Nc), q("button", {
					type: "button",
					disabled: a.value.pending,
					onClick: O
				}, I(b.value.cancel), 9, Pc)]),
				_: 1
			})], 64))])], 64)),
			q("div", {
				id: c,
				class: "entity-control__feedback"
			}, [a.value.error ? (W(), G("p", Fc, I(a.value.error), 1)) : S.value ? (W(), G("p", Ic, I(S.value), 1)) : X("", !0)]),
			e.confirmSwitch ? (W(), G("dialog", {
				key: 2,
				ref_key: "dialog",
				ref: d,
				class: "entity-control__confirmation",
				"aria-labelledby": `${R(o)}-confirmation-title`,
				"aria-describedby": `${R(o)}-confirmation-question`,
				onCancel: uo(A, ["prevent"]),
				onClose: j
			}, [
				q("h3", { id: `${R(o)}-confirmation-title` }, I(b.value.confirmationTitle), 9, Rc),
				q("p", { id: `${R(o)}-confirmation-question` }, I(b.value.confirmationQuestion), 9, zc),
				J(bc, { class: "entity-control__confirmation-actions" }, {
					default: Mn(() => [q("button", {
						type: "button",
						disabled: x.value || !p.value,
						onClick: M
					}, I(b.value.apply), 9, Bc), q("button", {
						type: "button",
						autofocus: "",
						onClick: A
					}, I(b.value.cancel), 1)]),
					_: 1
				})
			], 40, Lc)) : X("", !0)
		], 42, xc)) : X("", !0);
	}
});
//#endregion
//#region src/time.ts
function Hc(e) {
	if (typeof e != "string" || !/^\d{4}-\d{2}-\d{2}T.+(?:Z|[+-]\d{2}:\d{2})$/.test(e)) return null;
	let t = Date.parse(e);
	return Number.isFinite(t) ? t : null;
}
function Uc(e) {
	let t = e.trim(), n = /^\d{4}$/.test(t) ? `${t.slice(0, 2)}:${t.slice(2)}` : t;
	return Wc(n) === null ? e : n;
}
function Wc(e) {
	if (!/^([01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/.test(e)) return null;
	let [t, n, r = 0] = e.split(":").map(Number);
	return t * 3600 + n * 60 + r;
}
function Gc(e) {
	return !e || Wc(e) === null ? null : e.endsWith(":00") && e.length === 8 ? e.slice(0, 5) : e;
}
function Kc(e) {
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
var qc = ["aria-busy"], Jc = { class: "time-window-control__inputs" }, Yc = ["for"], Xc = [
	"id",
	"name",
	"value",
	"disabled",
	"aria-invalid",
	"aria-describedby",
	"onInput",
	"onChange",
	"onBlur"
], Zc = ["disabled"], Qc = ["disabled"], $c = ["id"], el = ["id"], tl = ["aria-label"], nl = [
	"disabled",
	"aria-label",
	"aria-valuenow",
	"aria-valuetext",
	"aria-describedby",
	"onKeydown",
	"onPointerdown"
], rl = {
	class: "time-window-control__marker-label",
	"aria-hidden": "true"
}, il = { class: "time-window-control__duration" }, al = ["id"], ol = ["id"], sl = {
	key: 0,
	class: "time-window-control__error",
	role: "alert"
}, cl = {
	key: 1,
	role: "status"
}, ll = /*#__PURE__*/ wo(/* @__PURE__ */ V({
	__name: "TimeWindowControl",
	props: { kind: { type: String } },
	setup(e, { expose: t }) {
		let n = e, r = Fn(bs), i = Z(() => r?.entity("time", `${n.kind}_start`)), a = Z(() => r?.entity("time", `${n.kind}_end`)), o = `sax-window-${Kn()}`, s = Z(() => r?.language.value ?? "en"), c = Z(() => s.value === "de" ? {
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
		}), l = /* @__PURE__ */ L(""), u = /* @__PURE__ */ L(""), d = /* @__PURE__ */ L(!1), f = /* @__PURE__ */ L(), p = /* @__PURE__ */ L(), m = /* @__PURE__ */ L(null), h = /* @__PURE__ */ L(!1), g = /* @__PURE__ */ L(!1), _ = /* @__PURE__ */ L(!1), v = 0, y = null;
		function b(e) {
			let t = (e) => String(e).padStart(2, "0");
			return `${t(Math.floor(e / 3600))}:${t(Math.floor(e / 60) % 60)}:${t(e % 60)}`;
		}
		function x(e) {
			let t = Wc(e);
			if (t === null) return "—";
			let n = b(t);
			return t % 60 ? n : n.slice(0, 5);
		}
		function S(e) {
			return Wc(e) === null ? "" : e.slice(0, 5);
		}
		let C = Z(() => i.value?.state?.state ?? ""), w = Z(() => a.value?.state?.state ?? ""), T = Z(() => !!i.value?.available && !!a.value?.available && Wc(C.value) !== null && Wc(w.value) !== null), E = Z(() => typeof i.value?.metadata.device_id == "string" && i.value.metadata.device_id.length > 0 && i.value.metadata.device_id === a.value?.metadata.device_id), D = Z(() => T.value ? `${x(C.value)} – ${x(w.value)}${c.value.unit ? ` ${c.value.unit}` : ""}` : [i.value, a.value].map((e) => e?.available && Wc(e.state?.state ?? "") !== null ? `${x(e.state.state)}${c.value.unit ? ` ${c.value.unit}` : ""}` : c.value.missingValue).join(" – ")), O = Z(() => Wc(l.value) !== null && Wc(u.value) !== null), k = Z(() => d.value && (Wc(l.value) !== Wc(C.value) || Wc(u.value) !== Wc(w.value))), A = Z(() => h.value || !!i.value?.pending || !!a.value?.pending), j = Z(() => !r?.ready.value || !r.connected.value || !T.value || !E.value || !i.value?.canControl || !a.value?.canControl || A.value), M = Z(() => m.value ? `${P.value.find((e) => e.key === m.value).name}: ${c.value.invalid}` : i.value?.error || a.value?.error), N = Z(() => r?.connected.value ? T.value ? E.value ? !i.value?.canControl || !a.value?.canControl ? c.value.readOnly : A.value ? c.value.pending : g.value ? c.value.awaiting : _.value ? c.value.changed : "" : c.value.incompatible : c.value.unavailable : c.value.disconnected), ee = Z(() => d.value || !T.value ? l.value : C.value), te = Z(() => d.value || !T.value ? u.value : w.value), ne = Z(() => {
			let e = Wc(ee.value), t = Wc(te.value);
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
		}), re = Z(() => {
			let e = Wc(ee.value), t = Wc(te.value);
			return e === null || t === null || e === t ? [] : (t > e ? [[e, t]] : [[e, 86400], [0, t]]).filter(([e, t]) => e !== t).map(([e, t]) => ({
				left: `${e / 864}%`,
				width: `${(t - e) / 864}%`
			}));
		}), P = Z(() => [{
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
		B([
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
			let n = typeof t?.[2] == "string" ? t[2] : "", r = typeof t?.[3] == "string" ? t[3] : "", i = d.value && (Wc(l.value) !== Wc(n) || Wc(u.value) !== Wc(r)), a = A.value || g.value;
			v += 1, ie(), h.value = !1, g.value = !1, d.value = !1, m.value = null, _.value = !!t?.length && i && !a && T.value, l.value = T.value ? S(C.value) : "", u.value = T.value ? S(w.value) : "";
		}, {
			immediate: !0,
			flush: "sync"
		}), B(j, (e) => {
			e && ie();
		}, { flush: "sync" }), lr(ie);
		function ae(e, t) {
			j.value || (e === "start" ? l.value = t : u.value = t, m.value === e && (m.value = null), d.value = !0, g.value = !1, _.value = !1);
		}
		function se(e, t) {
			let n = t.target;
			ae(e, n.value);
		}
		function ce(e) {
			let t = Uc(e);
			return Wc(t) === null ? e : S(t);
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
		function de(e, t) {
			if (j.value) return;
			let n = Wc(e === "start" ? l.value : u.value);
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
		function fe(e) {
			if (!y || y.pointerId !== e.pointerId || j.value || !f.value) return;
			let t = f.value.getBoundingClientRect();
			if (t.width <= 0 || !y.moved && e.clientX === y.originX) return;
			let n = Math.max(0, Math.min(1439, Math.round(y.originSeconds / 60 + (e.clientX - y.originX) / t.width * 1440)));
			y.moved = !0, ae(y.boundary, b(n * 60).slice(0, 5));
		}
		function pe(e, t) {
			if (j.value || !O.value || t.button !== 0 || t.isPrimary === !1) return;
			let n = t.currentTarget;
			n.focus(), y = {
				boundary: e,
				pointerId: t.pointerId,
				target: n,
				moved: !1,
				originX: t.clientX,
				originSeconds: Wc(e === "start" ? l.value : u.value)
			}, n.setPointerCapture?.(t.pointerId), t.preventDefault();
		}
		function me(e) {
			y?.pointerId === e.pointerId && (y.moved && fe(e), ie());
		}
		function he() {
			if (!A.value) {
				ie(), d.value = !1, m.value = null, _.value = !1, l.value = T.value ? S(C.value) : "", u.value = T.value ? S(w.value) : "";
				for (let e of P.value) {
					let t = p.value?.querySelector(`[name="${e.key}"]`);
					t && (t.value = e.value), r?.clearControlError("time", `${n.kind}_${e.key}`);
				}
			}
		}
		async function ge() {
			if (!r || j.value) return;
			if (le(), m.value = Wc(l.value) === null ? "start" : Wc(u.value) === null ? "end" : null, m.value) {
				p.value?.querySelector(`[name="${m.value}"]`)?.focus();
				return;
			}
			if (!k.value) return;
			let e = v;
			h.value = !0, _.value = !1;
			let t = await r.performTimeWindow(n.kind, `${l.value}:00`, `${u.value}:00`);
			e === v && (h.value = !1, g.value = t && k.value);
		}
		return t({ busy: Z(() => A.value || k.value) }), (e, t) => i.value || a.value ? (W(), G("form", {
			key: 0,
			ref_key: "form",
			ref: p,
			class: "time-window-control",
			"aria-busy": A.value,
			onSubmit: uo(ge, ["prevent"])
		}, [
			q("div", Jc, [(W(!0), G(U, null, H(P.value, (e) => (W(), G("label", {
				key: e.key,
				for: `${o}-${e.key}`,
				class: "time-window-control__field"
			}, [q("span", null, [Y(I(e.name), 1), c.value.unit ? (W(), G(U, { key: 0 }, [Y(" (" + I(c.value.unit) + ")", 1)], 64)) : X("", !0)]), q("input", {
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
			}, null, 40, Xc)], 8, Yc))), 128)), J(bc, null, {
				default: Mn(() => [q("button", {
					class: "time-window-control__apply",
					type: "submit",
					disabled: j.value
				}, I(c.value.apply), 9, Zc), q("button", {
					class: "time-window-control__cancel",
					type: "button",
					disabled: A.value,
					onClick: he
				}, I(c.value.cancel), 9, Qc)]),
				_: 1
			})]),
			q("p", {
				id: `${o}-time-hint`,
				class: "time-window-control__hint"
			}, I(c.value.timeHint), 9, $c),
			q("p", {
				id: `${o}-confirmed`,
				class: F(["time-window-control__confirmed", { "time-window-control__sr-only": T.value && !k.value && !A.value && !g.value && !D.value.match(/:\d\d:\d\d/) }])
			}, I(c.value.confirmed) + ": " + I(D.value), 11, el),
			q("div", {
				class: "time-window-control__timeline",
				"aria-label": c.value.timeline,
				role: "group"
			}, [q("div", {
				ref_key: "rail",
				ref: f,
				class: F(["time-window-control__rail", { "time-window-control__rail--draft": k.value }])
			}, [(W(!0), G(U, null, H(re.value, (e, t) => (W(), G("span", {
				key: t,
				class: "time-window-control__segment",
				style: oe(e)
			}, null, 4))), 128))], 2), (W(!0), G(U, null, H(P.value, (e) => (W(), G("button", {
				key: e.key,
				type: "button",
				role: "slider",
				class: F(["time-window-control__handle", `time-window-control__handle--${e.key}`]),
				style: oe({ left: `${(R(Wc)(e.value) ?? 0) / 864}%` }),
				disabled: j.value || !O.value,
				"aria-label": e.marker,
				"aria-valuemin": "0",
				"aria-valuemax": "86340",
				"aria-valuenow": R(Wc)(e.value) ?? 0,
				"aria-valuetext": `${x(e.value)}${c.value.unit ? ` ${c.value.unit}` : ""}`,
				"aria-describedby": `${o}-help ${o}-confirmed`,
				"aria-orientation": "horizontal",
				onKeydown: (t) => de(e.key, t),
				onPointerdown: (t) => pe(e.key, t),
				onPointermove: fe,
				onPointerup: me,
				onPointercancel: ie,
				onLostpointercapture: ie
			}, [q("span", rl, I(e.shortName), 1), t[0] ||= q("span", {
				class: "time-window-control__marker-dot",
				"aria-hidden": "true"
			}, null, -1)], 46, nl))), 128))], 8, tl),
			t[1] ||= q("div", {
				class: "time-window-control__ticks",
				"aria-hidden": "true"
			}, [
				q("span", null, "00"),
				q("span", null, "06"),
				q("span", null, "12"),
				q("span", null, "18"),
				q("span", null, "24")
			], -1),
			q("p", il, [q("span", null, I(k.value ? c.value.draft : c.value.duration) + ":", 1), Y(" " + I(ne.value), 1)]),
			q("p", {
				id: `${o}-help`,
				class: "time-window-control__sr-only"
			}, I(c.value.help), 9, al),
			q("div", {
				id: `${o}-status`,
				class: "time-window-control__feedback"
			}, [M.value ? (W(), G("p", sl, I(M.value), 1)) : N.value ? (W(), G("p", cl, I(N.value), 1)) : X("", !0)], 8, ol)
		], 40, qc)) : X("", !0);
	}
}), [["styles", [".time-window-control{min-width:0;color:var(--primary-text-color,#212121)}.time-window-control__inputs{flex-wrap:wrap;align-items:end;gap:10px;display:flex}.time-window-control__field{flex:136px;gap:5px;min-width:0;font-size:14px;display:grid}.time-window-control__field input,.time-window-control__apply,.time-window-control__cancel{box-sizing:border-box;border:1px solid var(--divider-color,#767676);min-width:0;max-width:100%;min-height:44px;color:inherit;background:var(--card-background-color,#fff);font:inherit;border-radius:6px;padding:8px 10px;font-size:16px}.time-window-control__field input{width:100%}.time-window-control__apply,.time-window-control__cancel{border-color:var(--primary-color,#03a9f4);cursor:pointer;flex:none;padding-inline:7px}.time-window-control__hint,.time-window-control__confirmed,.time-window-control__duration{color:var(--secondary-text-color,#666);overflow-wrap:anywhere;margin:9px 0 0;font-size:14px;line-height:1.5}.time-window-control__timeline{height:94px;margin:6px 22px 0;position:relative}.time-window-control__rail{background:var(--divider-color,#ddd);border-radius:3px;height:6px;position:absolute;top:44px;left:0;right:0;overflow:hidden}.time-window-control__segment{background:var(--primary-color,#03a9f4);height:100%;position:absolute}.time-window-control__rail--draft .time-window-control__segment{background-image:repeating-linear-gradient(135deg,#0000 0 5px,#ffffff3d 5px 8px)}.time-window-control__handle{width:44px;height:44px;min-height:0;color:inherit;font:inherit;cursor:ew-resize;touch-action:none;background:0 0;border:0;border-radius:6px;padding:0;display:block;position:absolute;transform:translate(-50%)}.time-window-control__handle--start{top:0}.time-window-control__handle--end{top:50px}.time-window-control__marker-label{white-space:nowrap;width:max-content;font-size:12px;line-height:16px;position:absolute;left:50%;transform:translate(-50%)}.time-window-control__handle--start .time-window-control__marker-label{top:0}.time-window-control__handle--end .time-window-control__marker-label{bottom:0}.time-window-control__marker-dot{box-sizing:border-box;border:2px solid var(--primary-color,#03a9f4);background:var(--card-background-color,#fff);border-radius:50%;width:18px;height:18px;position:absolute;left:13px}.time-window-control__handle--start .time-window-control__marker-dot{bottom:3px}.time-window-control__handle--end .time-window-control__marker-dot{top:3px}.time-window-control__marker-dot:after{content:\"\";background:var(--primary-color,#03a9f4);width:2px;height:6px;position:absolute;left:6px}.time-window-control__handle--start .time-window-control__marker-dot:after{top:14px}.time-window-control__handle--end .time-window-control__marker-dot:after{bottom:14px}.time-window-control__ticks{height:18px;color:var(--secondary-text-color,#666);margin:0 22px;font-size:12px;position:relative}.time-window-control__ticks span{white-space:nowrap;position:absolute;left:0}.time-window-control__ticks span:nth-child(2){left:25%;transform:translate(-50%)}.time-window-control__ticks span:nth-child(3){left:50%;transform:translate(-50%)}.time-window-control__ticks span:nth-child(4){left:75%;transform:translate(-50%)}.time-window-control__ticks span:last-child{left:auto;right:0}.time-window-control :disabled{opacity:.6;cursor:not-allowed}.time-window-control input:focus-visible,.time-window-control button:focus-visible{outline:2px solid var(--primary-color,#03a9f4);outline-offset:2px}.time-window-control__feedback{color:var(--secondary-text-color,#666);overflow-wrap:anywhere;margin-top:6px;font-size:14px;line-height:1.5}.time-window-control__feedback:empty{display:none}.time-window-control__feedback p{margin:0}.time-window-control__error{color:var(--error-color,#b71c1c)}.time-window-control__sr-only{clip-path:inset(50%);white-space:nowrap;border:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}"]]]), ul = ["aria-labelledby"], dl = { class: "status-card__header" }, fl = ["id"], pl = { class: "status-card__body" }, ml = { class: "status-card__reading" }, hl = {
	class: "status-card__art",
	"aria-hidden": "true"
}, gl = {
	key: 0,
	class: "status-card__facts"
}, _l = /*#__PURE__*/ wo(/* @__PURE__ */ V({
	__name: "StatusCard",
	props: {
		icon: { type: String },
		title: { type: String }
	},
	setup(e) {
		let t = Kn();
		return (n, r) => (W(), G("section", {
			class: F(["sax-card status-card", "status-card--" + e.icon]),
			"aria-labelledby": R(t)
		}, [
			q("div", dl, [q("h2", {
				id: R(t),
				class: "card-heading"
			}, [J(Q, { name: e.icon === "battery" ? "plug" : e.icon === "balance" ? "savings" : e.icon }, null, 8, ["name"]), Y(I(e.title), 1)], 8, fl), fr(n.$slots, "control")]),
			q("div", pl, [q("div", ml, [fr(n.$slots, "default")]), q("span", hl, [J(Q, { name: e.icon }, null, 8, ["name"])])]),
			n.$slots.facts ? (W(), G("div", gl, [fr(n.$slots, "facts")])) : X("", !0)
		], 10, ul));
	}
}), [["styles", [".status-layout,.status-stack{font-variant-numeric:tabular-nums;gap:16px;min-width:0;display:grid}.status-stack{grid-template-rows:1fr auto}@container sax-content (width>=860px){.status-layout:has(>:nth-child(2)){grid-template-columns:minmax(0,1.21fr) minmax(0,1fr)}}.status-card{--tone:var(--sax-green,#006e5c);--glow:#01bca0;--art:#3de0b0, #008875 53%, #07595a;--inset:clamp(16px, 4.5cqw, 32px);isolation:isolate;border-color:color-mix(in srgb, var(--tone) 24%, var(--sax-surface,#fff));background-color:var(--sax-surface,#fff);background-image:linear-gradient(112deg, color-mix(in srgb, var(--glow) 4%, var(--sax-surface,#fff)), color-mix(in srgb, var(--glow) 15%, var(--sax-surface,#fff)));flex-direction:column;display:flex;position:relative;overflow:hidden;container:status/inline-size}.status-card--tariff{--glow:#9167fe;--tone:color-mix(in srgb, #9167fe 65%, var(--primary-text-color,#152e32));--art:#c7bcff, #8c76ee 53%, #533ba5}.status-card--sun{--glow:#ffa628;--tone:color-mix(in srgb, #df7900 60%, var(--primary-text-color,#152e32));--art:#ffdc76, #efa126 53%, #b15c12}.status-card:before{content:\"\";z-index:-1;background:repeating-linear-gradient(28deg, transparent 0 23px, var(--tone) 23px 24px), repeating-linear-gradient(152deg, transparent 0 23px, var(--tone) 23px 24px);opacity:.09;position:absolute;inset:0;-webkit-mask-image:radial-gradient(at 93% 25%,#000,#0000 63%);mask-image:radial-gradient(at 93% 25%,#000,#0000 63%)}.status-card__header,.status-card__body,.status-link{justify-content:space-between;align-items:center;gap:12px;display:flex}.status-card__header{padding:var(--inset) var(--inset) 0;flex-wrap:wrap}.status-card__header h2{min-height:44px;margin:0;font-size:18px}.status-card__header svg{color:var(--tone)}.status-card__body{padding:clamp(22px, 6cqw, 48px) var(--inset);flex:auto}.status-card__reading{overflow-wrap:anywhere;flex:auto;min-width:0;line-height:1.45}.status-card__reading p{margin:8px 0 0}.status-metric{letter-spacing:-.05em;text-wrap:balance;font-size:clamp(28px,8cqw,56px);font-weight:600;line-height:1.15;display:block}.status-message{letter-spacing:-.025em;text-wrap:balance;font-size:clamp(21px,5.1cqw,34px);font-weight:550;line-height:1.24}.status-caption{color:var(--tone);align-items:center;gap:7px;margin-top:12px;font-size:16px;font-weight:500;line-height:1.45;display:flex}.status-card__art{aspect-ratio:1;color:#fff;background:linear-gradient(150deg, var(--art));width:clamp(54px,16cqw,106px);box-shadow:inset 1px 1.5px 2px #ffffffd0, inset -2px -3px 5px #0001, 2px 3px 0 var(--glow), 3px 6px 0 var(--tone), 6px 16px 21px color-mix(in srgb, var(--tone) 22%, transparent);border-radius:27%;flex:none;place-items:center;margin:0 6px 6px 0;display:grid;position:relative;transform:rotate(9deg)skewY(-2deg)}.status-card__art:before{content:\"\";background:linear-gradient(148deg,#fff3,#0000 49%);border:1px solid #fff4;border-radius:25%;position:absolute;inset:6%}.status-card__art svg{filter:drop-shadow(0 1px 1px #0002);width:60%;height:60%}.status-card__facts{background:color-mix(in srgb, var(--sax-surface,#fff) 42%, transparent);border-top:1px solid color-mix(in srgb, var(--tone) 17%, transparent);padding:18px var(--inset);flex-wrap:wrap;align-items:stretch;gap:12px 0;display:flex}.status-fact{min-width:0;color:var(--sax-muted,#556b70);flex-direction:column;flex:1;justify-content:flex-start;gap:5px;padding-right:14px;line-height:1.4;display:flex}.status-fact+.status-fact{border-left:1px solid color-mix(in srgb, var(--tone) 17%, transparent);padding:0 0 0 18px}.status-fact strong,.status-fact .entity-value__state{color:var(--primary-text-color,#152e32);letter-spacing:-.025em;font-size:clamp(17px,4cqw,24px);font-weight:550}.status-link{min-height:76px;color:inherit;padding:16px 20px;font-size:16px;font-weight:550;text-decoration:none}.status-link:hover{border-color:var(--sax-green)}.status-link>span{flex:1;min-width:0}.status-link small{color:var(--sax-muted);margin-bottom:4px;font-size:14px;font-weight:400;display:block}.status-link strong{letter-spacing:-.02em;font-size:21px;font-weight:550}.status-link>svg:last-child{color:var(--sax-muted)}:is(.status-card,.rule-footer,.consumption-settings) .status-switch{align-items:center;gap:8px;min-height:44px;margin:0;padding:0;font-weight:550;display:flex}.status-switch .entity-control__description{flex:auto}.status-switch .entity-control__feedback:empty{display:none}:is(.status-card,.rule-footer,.consumption-settings) .status-switch input[type=checkbox]{appearance:none;background:var(--sax-muted,#556b70);cursor:pointer;border:0;border-radius:18px;flex:none;width:44px;height:26px;min-height:26px;margin:0;padding:0;position:relative}:is(.status-card,.rule-footer,.consumption-settings) .status-switch input:checked{background:#007460}:is(.status-card,.rule-footer,.consumption-settings) .status-switch input:disabled{opacity:.65;cursor:default}.status-switch input:after{content:\"\";background:#fff;border-radius:50%;width:20px;height:20px;position:absolute;top:3px;left:3px;box-shadow:0 1px 3px #0002}.status-switch input:checked:after{transform:translate(18px)}.status-switch input:indeterminate:after{transform:translate(9px)}@media (forced-colors:active){:is(.status-card,.rule-footer) .status-switch input[type=checkbox]{appearance:auto}.status-switch input:after{display:none}}@container status (width<=375px){.status-card__header{gap:6px}.status-card__header h2{gap:6px;font-size:16px}.status-card__facts{padding-block:14px}.status-fact{padding-right:9px;font-size:14px}.status-fact+.status-fact{padding-left:10px}.status-caption{font-size:14px}}@container status (width<=330px){.status-card__art{display:none}}"]]]), vl = { class: "metric-reading" }, yl = { key: 0 }, bl = /*#__PURE__*/ wo(/* @__PURE__ */ V({
	__name: "MetricReading",
	props: { value: { type: String } },
	setup(e) {
		let t = e, n = Z(() => t.value.match(/^(.*\d)(\s*(?:%|€|[mkM]?W|°[CF]|ct\/kWh|kWh))$/));
		return (t, r) => (W(), G("strong", vl, [
			Y(I(n.value?.[1] ?? e.value), 1),
			n.value ? (W(), G("small", yl, I(n.value[2]), 1)) : X("", !0),
			fr(t.$slots, "default")
		]));
	}
}), [["styles", [".metric-reading small{letter-spacing:0;font-size:max(14px,.64em);font-weight:450}"]]]), xl = ["href"], Sl = /* @__PURE__ */ V({
	__name: "PauseLink",
	props: { href: { type: String } },
	setup(e) {
		let t = Fn(bs), n = Z(() => t?.language.value === "de"), r = Z(() => {
			let e = t?.entity("switch", "grid_serving_enabled"), r = t?.entity("binary_sensor", "grid_serving_active");
			if (r?.available && r.state?.state === "on") return n.value ? "Jetzt aktiv" : "Active now";
			if (e?.available && e.state?.state === "off") return n.value ? "Aus" : "Off";
			let i = (e) => {
				let n = t?.entity("time", e);
				return Gc(n?.available ? n.state?.state : void 0);
			}, a = i("grid_serving_start"), o = i("grid_serving_end");
			return !e?.available || e.state?.state !== "on" || !a || !o ? n.value ? "Nicht verfügbar" : "Unavailable" : a + " – " + o + (n.value ? " Uhr" : "");
		});
		return (t, i) => (W(), G("a", {
			class: "sax-card status-link electricity-pause",
			href: e.href
		}, [
			J(Q, {
				name: "sun",
				badge: ""
			}),
			q("span", null, [q("small", null, I(n.value ? "Ladepause" : "Charging pause"), 1), q("strong", null, I(r.value), 1)]),
			J(Q, { name: "next" })
		], 8, xl));
	}
});
//#endregion
//#region src/storage-prices.ts
function Cl(e) {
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
function wl(e) {
	if (!e.tariff_type) return null;
	let t = (e) => {
		let t = $(e);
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
function Tl(e) {
	let t = Z(() => {
		let t = e?.tariff.value;
		return t?.tariff_type === "time_of_use" ? t : null;
	}), n = Z(() => t.value?.storage_charging?.use_efficiency === !0 && t.value.storage_charging.only_profitable), r = (e) => {
		let n = $(e);
		return n === null ? void 0 : t.value?.storage_prices?.find((e) => Math.abs(e.import_ct_kwh - n) < 1e-7);
	}, i = Z(() => t.value ? wl(Cl(t.value)) : null), a = Z(() => {
		let t = e?.entity("sensor", "economics_current_import_price");
		return t?.available && e?.connected.value && t.state && i.value && wl(t.state.attributes) === i.value ? r(t.state.state) : void 0;
	});
	return {
		restricted: n,
		priceFor: r,
		current: a,
		status: Z(() => {
			if (!n.value) return null;
			let t = e?.language.value === "de";
			return a.value ? a.value.profitable ? t ? "Preisbedingung erfüllt. Mit Speicherverlusten liegt der aktuelle Preis pro nutzbarer kWh unter dem Standardpreis." : "Price condition met. After storage losses, the current cost per usable kWh is below the standard price." : t ? "Preisbedingung nicht erfüllt. Mit Speicherverlusten kostet die nutzbare kWh aktuell mindestens so viel wie zum Standardpreis." : "Price condition not met. After storage losses, each usable kWh currently costs at least as much as the standard price." : t ? "Für die Rentabilitätsprüfung fehlt der aktuelle Preisvergleich." : "Current prices are unavailable for the profitability check.";
		})
	};
}
//#endregion
//#region src/components/EntityValue.vue?vue&type=script&setup=true&lang.ts
var El = {
	key: 0,
	class: "entity-value"
}, Dl = { class: "entity-value__name" }, Ol = { class: "entity-value__state" }, kl = /*#__PURE__*/ wo(/* @__PURE__ */ V({
	__name: "EntityValue",
	props: {
		domain: { type: null },
		entityKey: { type: String },
		display: { type: Object }
	},
	setup(e) {
		let t = e, n = Fn(bs), r = Z(() => t.display ?? n?.entity(t.domain, t.entityKey));
		return (e, t) => r.value ? (W(), G("div", El, [q("span", Dl, I(r.value.name), 1), q("span", Ol, I(r.value.displayValue), 1)])) : X("", !0);
	}
}), [["styles", [".entity-value{color:var(--primary-text-color,#212121);overflow-wrap:anywhere;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:8px 20px;line-height:1.5;display:flex}.entity-value__name{color:var(--secondary-text-color,#666)}.entity-value__state{font-weight:500}"]]]), Al = ["aria-label"], jl = ["aria-labelledby"], Ml = ["id"], Nl = {
	role: "status",
	class: "status-message"
}, Pl = {
	key: 0,
	class: "charge-plan__description charge-plan__forecast"
}, Fl = ["aria-labelledby"], Il = ["id"], Ll = {
	key: 0,
	class: "charge-plan__demand charge-plan__demand--charging",
	"aria-live": "polite"
}, Rl = { class: "charge-plan__description" }, zl = { key: 0 }, Bl = {
	key: 3,
	class: "charge-plan charge-plan--scheduled",
	"aria-live": "polite"
}, Vl = { class: "status-metric" }, Hl = { class: "status-caption" }, Ul = {
	key: 0,
	class: "charge-plan__target"
}, Wl = { key: 1 }, Gl = ["aria-labelledby"], Kl = ["id"], ql = { key: 0 }, Jl = { key: 0 }, Yl = {
	key: 1,
	class: "charge-plan__description"
}, Xl = { key: 0 }, Zl = { key: 2 }, Ql = { key: 3 }, $l = {
	key: 4,
	class: "charge-plan__target"
}, eu = { class: "status-fact charge-plan__forecast" }, tu = { class: "status-fact" }, nu = /*#__PURE__*/ wo(/* @__PURE__ */ V({
	__name: "ChargePlan",
	props: {
		hass: { type: Object },
		automatic: { type: [Boolean, null] },
		title: { type: String },
		details: { type: String },
		dynamic: { type: Boolean }
	},
	setup(e) {
		let t = e, n = Fn(bs), r = Kn(), { status: i } = Tl(n), a = Z(() => n?.language.value === "de"), o = Z(() => n?.entity("sensor", "bridge_charge_plan")), s = Z(() => {
			let e = n?.tariff.value;
			return e?.tariff_type === "time_of_use" && e.all_low_tariffs_enabled === !0;
		}), c = Z(() => n?.entity("switch", "bridge_charge_enabled")), l = Z(() => n?.tariff.value?.fixed_time_charging?.enabled === !0), u = Z(() => n?.tariff.value?.tariff_type === "time_of_use" && !l.value && !s.value && c.value?.available && c.value.state?.state === "off"), d = Z(() => {
			let e = o.value?.available ? o.value.state : null;
			return u.value && e && (e.state !== "off" || e.attributes.enabled === !0);
		}), f = Z(() => d.value ? {} : o.value?.state?.attributes ?? {}), p = Z(() => {
			let e = n?.tariff.value?.fixed_time_charging;
			return !e?.enabled || !e.start || Wc(e.start) === null ? null : e.start.endsWith(":00") && e.start.length === 8 ? e.start.slice(0, 5) : e.start;
		}), m = Z(() => p.value ? a.value ? `Feste Startzeit ${p.value} Uhr` : `Scheduled start ${p.value}` : null), h = Z(() => n?.entity("sensor", "discharge_forecast")), g = Z(() => {
			if (!c.value?.available || c.value.state?.state !== "on" || y.value) return null;
			switch (c.value?.state?.attributes.configuration_error) {
				case "bridge_pv_start_required": return a.value ? "Unter „Tarif → Preise & Zeiten“ eine PV-Prognosequelle auswählen." : "Select a solar forecast source under “Tariff → Prices & times”.";
				case "bridge_tariff_required": return a.value ? "Unter „Preise & Zeiten“ einen zeitvariablen Tarif einrichten." : "Configure a time-of-use tariff under “Prices & times”.";
				default: return null;
			}
		}), _ = Z(() => a.value ? {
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
		}), v = Z(() => d.value ? "off" : o.value?.available ? o.value.state?.state : "unavailable"), y = Z(() => ["charging", "off"].includes(v.value ?? "") && f.value.charging_active === !0), b = Z(() => {
			if (!t.automatic || !u.value || v.value !== "off") return null;
			let e = n?.entity("number", "timed_charge_min_soc"), r = e?.available ? $(e.state?.state) : null;
			if (r === null || !Number.isInteger(r) || r < 0 || r > 100) return null;
			let i = w(f.value.empty_battery_start);
			return i ? a.value ? `Akku bei 0 % – Ladestart zum Niedertarifbeginn am ${i} Uhr` : `Battery at 0% – charging planned for the start of low tariff on ${i}` : f.value.empty_battery_start_due === !0 ? a.value ? "Akku bei 0 % – Netzladung im Niedertarif freigegeben" : "Battery at 0% – grid charging permitted during this low-tariff period" : a.value ? "Start im Niedertarif" : "Starts during low-tariff hours";
		}), x = Z(() => a.value ? {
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
		}), S = Z(() => {
			let e = f.value.reason;
			return g.value && e === "pv_start_missing" ? null : typeof e == "string" && Object.hasOwn(x.value, e) ? x.value[e] : null;
		});
		function C(e, n, r, i = 1) {
			let a = $(e);
			return a !== null && a >= n && a <= r ? ms(a, t.hass, i) : null;
		}
		function w(e, n, r = "short") {
			if (Hc(e) === null) return null;
			if (n) {
				let i = { dateStyle: "medium" };
				if (hs(e, t.hass, i) === hs(n, t.hass, i)) return hs(e, t.hass, { timeStyle: r });
			}
			return hs(e, t.hass, {
				dateStyle: "medium",
				timeStyle: r
			});
		}
		let T = Z(() => new Intl.DateTimeFormat("en", {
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
		let O = Z(() => {
			if (!o.value?.available || !M.value || !("post_charge_status" in f.value)) return null;
			let e = f.value.post_charge_status;
			return e === "needed" || e === "not_needed" ? e : "unknown";
		}), k = Z(() => {
			let e = f.value.post_charge_forecast_attributes;
			return e && typeof e == "object" && !Array.isArray(e) ? e : null;
		}), A = Z(() => {
			if (!h.value?.available) return null;
			let e = h.value.state;
			return D(e?.attributes ?? {}, e?.state);
		}), j = Z(() => {
			if (y.value) return null;
			if (O.value !== null) {
				let e = k.value;
				return e && O.value !== "unknown" ? D(e, e.discharge_at) : null;
			}
			return oe.value || b.value && f.value.empty_battery_start_due === !0 ? null : f.value.seasonal_forecast === !0 ? D(f.value, f.value.discharge_at, !0) : A.value;
		}), M = Z(() => [
			"waiting_for_data",
			"complete",
			"insufficient"
		].includes(v.value ?? "") && w(f.value.completed_at) !== null), N = Z(() => {
			if (y.value) return "charging";
			if (p.value) return "fixed-time";
			if (l.value) return "unknown";
			if (b.value) return "fixed-target";
			if (O.value !== null) return O.value === "not_needed" ? "not-needed" : O.value;
			let e = $(f.value.shortfall_kwh), t = f.value.completed_at != null, n = M.value && w(f.value.completion_evaluated_at) !== null && e !== null && e >= 0;
			if (t && !n) return "unknown";
			switch (v.value) {
				case "not_needed": {
					let e = Hc(f.value.pv_start), t = Hc(j.value?.at);
					return t !== null && e !== null && e - t >= 6e4 ? "conflict" : "not-needed";
				}
				case "complete": return n && e <= .001 ? "not-needed" : "unknown";
				case "planned":
				case "charging":
				case "insufficient": return "needed";
				case "paused": {
					let t = $(f.value.target_soc);
					return e !== null && e > 0 || w(f.value.charge_start) && w(f.value.charge_end) && t !== null && t > 0 && t <= 100 ? "needed" : "unknown";
				}
				default: return "unknown";
			}
		}), ee = Z(() => {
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
			return C(e, 0, 100, +!Number.isInteger($(e)));
		}
		function re(e) {
			let n = $(e);
			return n === null || n <= 0 ? null : n < .01 ? `${a.value ? "weniger als" : "less than"} ${ms(.01, t.hass, 2)} kWh` : `${ms(n, t.hass, 2)} kWh`;
		}
		let P = Z(() => {
			let e = f.value, t = C(e.charging_power_w, Number.MIN_VALUE, Infinity, 0), n = ne(e.charging_target_soc), r = ne(e.charging_max_soc), i = $(e.charging_remaining_seconds), o = i !== null && i >= 0 ? te(i) : null, s = a.value;
			return [
				t && (s ? `${t} W Ladeleistung` : `${t} W charging power`),
				i === 0 ? s ? "Restdauer unter 1 Minute" : "less than 1 minute remaining" : o ? s ? `noch etwa ${o}` : `about ${o} remaining` : s ? "Restdauer unbekannt" : "remaining time unknown",
				n && (s ? `Ladeziel ${n} %` : `target ${n}%`),
				r && $(e.charging_max_soc) !== $(e.charging_target_soc) ? s ? `Netzladegrenze ${r} %` : `grid charging limit ${r}%` : null
			].filter(Boolean).join(" · ");
		}), ie = Z(() => {
			if (!M.value) return null;
			switch (f.value.data_gap_reason) {
				case "pv_start_missing": return a.value ? "Während der Ladung fehlte zeitweise die PV-Prognose." : "The solar forecast was temporarily unavailable during charging.";
				case "measurements_missing": return a.value ? "Während der Ladung fehlten zeitweise Batteriemesswerte." : "Battery readings were temporarily unavailable during charging.";
				default: return null;
			}
		}), ae = Z(() => {
			let e = w(f.value.completion_evaluated_at);
			return !M.value || !e ? null : a.value ? `Letzte Ladung bewertet am ${e} Uhr.` : `Last charge assessed on ${e}.`;
		}), oe = Z(() => (b.value || !M.value && ["planned", "insufficient"].includes(v.value ?? "")) && w(f.value.empty_battery_start)), se = Z(() => j.value ? j.value : M.value || oe.value || ![
			"planned",
			"charging",
			"insufficient",
			"not_needed"
		].includes(v.value ?? "") ? null : D(f.value, f.value.discharge_at, !0));
		function ce(e, t) {
			let n = w(e, t);
			if (!n) return null;
			let r = Hc(t);
			return r !== null && Math.floor(Hc(e) / 6e4) === Math.floor(r / 6e4) ? a.value ? "Ab dann deckt PV voraussichtlich den Verbrauch." : "Solar power should cover consumption from then on." : a.value ? `PV deckt den Verbrauch voraussichtlich ab ${n} Uhr.` : `Solar power should cover consumption from ${n}.`;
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
		let ue = Z(() => {
			let e = f.value;
			if (y.value) {
				let t = v.value === "charging" && ($(e.shortfall_kwh) ?? 0) > 0;
				return [P.value, t && le()].filter(Boolean).join(". ");
			}
			let t = se.value, n = [t?.description];
			if (O.value !== null) n.push(O.value === "unknown" ? v.value === "waiting_for_data" ? _.value.completionPending : _.value.postChargeWaiting : ce(k.value?.pv_start, t?.at));
			else if (M.value) v.value === "waiting_for_data" ? n.push(_.value.completionPending) : (n.push(_.value.complete), v.value === "insufficient" && n.push(le()));
			else switch (v.value) {
				case "planned":
				case "charging":
				case "insufficient": {
					let r = v.value === "insufficient" || v.value === "charging" && ($(e.shortfall_kwh) ?? 0) > 0;
					v.value === "charging" && n.push(_.value.unconfirmed);
					let i = Hc(e.charge_start), o = Hc(e.charge_end), s = i !== null && o !== null && i < o;
					if (s) {
						let s = E(i, o), c = w(e.charge_start, t?.at, s), l = w(e.charge_end, e.charge_start, s), u = r ? _.value.partial : _.value.charge;
						oe.value && n.push(_.value.emptyBattery);
						let d = oe.value ? _.value.firstTariff : _.value.lowTariff, f = i === Hc(t?.at) && s === "short";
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
			let r = Hc(O.value === "needed" ? k.value?.pv_start : e.pv_start), i = Hc(t?.at);
			return N.value === "needed" && (v.value === "planned" || O.value === "needed") && C(e.soc_buffer, 1, 100, 0) && r !== null && i !== null && i >= r && n.push(a.value ? "Der Ladebedarf berücksichtigt den SOC-Puffer." : "Charging demand includes the battery reserve."), n.filter(Boolean).join(" ");
		}), de = Z(() => {
			if (M.value || ![
				"planned",
				"charging",
				"insufficient",
				"paused"
			].includes(v.value ?? "")) return null;
			let e = re(f.value.charge_energy_kwh), t = !y.value && v.value !== "paused" ? ne(f.value.target_soc) : null;
			return [e && (a.value ? `Geplante Lademenge ${e}` : `Planned charge ${e}`), t && (a.value ? `Ladeziel ${t} %` : `Target ${t}%`)].filter(Boolean).join(" · ");
		}), fe = Z(() => {
			let e = j.value, { charge_start: n, charge_end: r, pv_start: i } = f.value;
			if (!t.automatic || t.dynamic || s.value || v.value !== "planned" || N.value !== "needed" || !e || g.value || oe.value) return null;
			let o = Hc(n), c = Hc(r), l = Hc(i);
			if (o === null || c === null || o >= c || l === null || Hc(e.at) >= l || E(o, c) !== "short") return null;
			let u = (e) => hs(e, t.hass, { dateStyle: "medium" });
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
		return (t, u) => (W(), K(_l, {
			class: "electricity-activation",
			icon: "battery",
			title: e.title ?? (a.value ? "Netzladung" : "Grid charging")
		}, dr({
			control: Mn(() => [fr(t.$slots, "control")]),
			default: Mn(() => [fr(t.$slots, "feedback"), q("section", {
				class: "electricity-plan",
				"aria-label": e.details
			}, [e.dynamic ? fr(t.$slots, "dynamic", {}, void 0, void 0, 0) : e.automatic === !0 ? s.value ? (W(), G("section", {
				key: 2,
				class: "charge-plan",
				"aria-labelledby": `${R(r)}-charge-plan`
			}, [
				q("h2", { id: `${R(r)}-charge-plan` }, [
					J(Q, {
						name: "clock",
						class: "heading-icon"
					}),
					Y(I(y.value ? `${_.value.title}: ` : _.value.title), 1),
					y.value ? (W(), G("span", Ll, I(_.value.charging), 1)) : X("", !0)
				], 8, Il),
				q("p", Rl, I(y.value ? P.value : R(i) ?? _.value.allLowTariffs), 1),
				y.value && R(i) ? (W(), G("p", zl, I(R(i)), 1)) : X("", !0)
			], 8, Fl)) : fe.value ? (W(), G("section", Bl, [
				q("strong", Vl, I(fe.value.window), 1),
				q("div", Hl, [J(Q, { name: "clock" }), Y(" " + I(fe.value.date) + " · " + I(a.value ? "Im Niedertarif geplant" : "Planned at low tariff"), 1)]),
				de.value ? (W(), G("p", Ul, I(de.value), 1)) : X("", !0),
				R(i) ? (W(), G("p", Wl, I(R(i)), 1)) : X("", !0)
			])) : (o.value || c.value || j.value || l.value) && (ee.value || ue.value || g.value || R(i)) ? (W(), G("section", {
				key: 4,
				class: "charge-plan",
				"aria-labelledby": `${R(r)}-charge-plan`
			}, [
				q("h2", { id: `${R(r)}-charge-plan` }, [
					J(Q, {
						name: "clock",
						class: "heading-icon"
					}),
					Y(I(ee.value ? `${_.value.title}: ` : _.value.title), 1),
					ee.value ? (W(), G("span", {
						key: 0,
						class: F(["charge-plan__demand", `charge-plan__demand--${N.value}`]),
						"aria-live": "polite"
					}, I(ee.value), 3)) : X("", !0)
				], 8, Kl),
				R(i) ? (W(), G("p", ql, I(R(i)), 1)) : X("", !0),
				l.value ? (W(), G(U, { key: 1 }, [y.value && m.value ? (W(), G("p", Jl, I(m.value), 1)) : X("", !0), y.value ? (W(), G("p", Yl, I(P.value), 1)) : X("", !0)], 64)) : (W(), G(U, { key: 2 }, [
					g.value ? (W(), G("p", Xl, I(g.value), 1)) : X("", !0),
					ue.value ? (W(), G("p", {
						key: 1,
						class: F(["charge-plan__description", { "charge-plan__forecast": j.value }])
					}, I(ue.value), 3)) : X("", !0),
					ie.value ? (W(), G("p", Zl, I(ie.value), 1)) : X("", !0),
					ae.value ? (W(), G("p", Ql, I(ae.value), 1)) : X("", !0),
					de.value ? (W(), G("p", $l, I(de.value), 1)) : X("", !0)
				], 64))
			], 8, Gl)) : X("", !0) : (W(), G("section", {
				key: 1,
				class: "charge-plan",
				"aria-labelledby": `${R(r)}-charge-plan`
			}, [
				q("h3", { id: `${R(r)}-charge-plan` }, [J(Q, {
					name: "clock",
					class: "heading-icon"
				}), Y(I(_.value.title), 1)], 8, Ml),
				q("p", Nl, I(e.automatic === !1 ? _.value.automaticOff : _.value.automaticUnknown), 1),
				R(n)?.tariff.value?.tariff_type === "time_of_use" && A.value ? (W(), G("p", Pl, I(A.value.description), 1)) : X("", !0)
			], 8, jl))], 8, Al)]),
			_: 2
		}, [fe.value ? {
			name: "facts",
			fn: Mn(() => [q("div", eu, [
				q("span", null, I(a.value ? "Ohne Netzladung bis" : "Without grid charging until"), 1),
				q("strong", null, I(fe.value.until), 1),
				q("small", null, I(fe.value.basis), 1)
			]), q("div", tu, [
				q("span", null, I(a.value ? "Solarstrom ab" : "Solar power from"), 1),
				q("strong", null, I(fe.value.solar), 1),
				q("small", null, I(a.value ? "Voraussichtliche Bedarfsdeckung" : "Expected to cover consumption"), 1)
			])]),
			key: "0"
		} : void 0]), 1032, ["title"]));
	}
}), [["styles", [".charge-plan{border:var(--ha-card-border-width,1px) solid var(--ha-card-border-color,var(--divider-color,#e0e0e0));border-radius:var(--ha-card-border-radius,12px);background:var(--ha-card-background,var(--card-background-color,#fff));min-width:0;box-shadow:var(--ha-card-box-shadow,none);color:var(--primary-text-color,#212121);padding:24px}.charge-plan h2,.charge-plan h3{margin:0 0 20px;font-size:18px;font-weight:500;line-height:1.5}.charge-plan__demand--not-needed{color:color-mix(in srgb, var(--success-color,#008f35) 70%, var(--primary-text-color,#212121))}.charge-plan__demand--needed,.charge-plan__demand--fixed-time,.charge-plan__demand--charging{color:color-mix(in srgb, var(--info-color,#1475e8) 70%, var(--primary-text-color,#212121))}.charge-plan__demand--unknown,.charge-plan__demand--conflict{color:color-mix(in srgb, var(--warning-color,#ef6c00) 70%, var(--primary-text-color,#212121))}.charge-plan p{overflow-wrap:anywhere;line-height:1.6}.charge-plan p:last-child{margin-bottom:0}.charge-plan__target{color:var(--secondary-text-color,#666)}@media (max-width:600px){.charge-plan{padding:20px}}@container sax-content (width>=860px){.charge-plan{padding:18px}.charge-plan h2,.charge-plan h3{margin-bottom:12px;font-size:16px}}"]]]), ru = { class: "tariff-plan__field" }, iu = ["for"], au = [
	"id",
	"name",
	"inputmode",
	"placeholder",
	"aria-label",
	"aria-invalid",
	"aria-describedby"
], ou = ["id"], su = ["id"], cu = /* @__PURE__ */ V({
	__name: "TariffEditorField",
	props: /*@__PURE__*/ yr({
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
		let t = e, n = wr(e, "modelValue"), r = Kn(), i = Z(() => [
			t.timeHintId,
			t.hint && `${r}-hint`,
			t.error && `${r}-error`,
			t.overlapId
		].filter(Boolean).join(" ") || void 0);
		function a(e) {
			let r = e.target;
			t.timeHintId && (r.value = Uc(r.value)), n.value = r.value;
		}
		return (t, o) => (W(), G("div", ru, [
			q("label", { for: R(r) }, I(e.label), 9, iu),
			z(q("input", {
				id: R(r),
				"onUpdate:modelValue": o[0] ||= (e) => n.value = e,
				name: e.name,
				type: "text",
				class: F(e.timeHintId ? "tariff-plan__time" : e.windowLabel ? "tariff-plan__price" : void 0),
				inputmode: e.timeHintId ? "numeric" : "decimal",
				placeholder: e.timeHintId ? "HH:MM" : void 0,
				autocomplete: "off",
				"aria-label": e.windowLabel && `${e.windowLabel}: ${e.label}`,
				"aria-invalid": !!(e.error || e.overlapId),
				"aria-describedby": i.value,
				onChange: a
			}, null, 42, au), [[$a, n.value]]),
			e.error ? (W(), G("span", {
				key: 0,
				id: `${R(r)}-error`,
				class: "tariff-plan__error",
				role: "alert"
			}, I(e.windowLabel ? `${e.windowLabel}: ${e.error}` : e.error), 9, ou)) : X("", !0),
			e.hint ? (W(), G("small", {
				key: 1,
				id: `${R(r)}-hint`
			}, I(e.hint), 9, su)) : X("", !0)
		]));
	}
}), lu = { class: "sensor-picker" }, uu = [
	"value",
	"disabled",
	"name",
	"aria-invalid",
	"aria-describedby"
], du = { value: "" }, fu = ["value"], pu = /*#__PURE__*/ wo(/* @__PURE__ */ V({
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
		let n = e, r = t, i = Z(() => {
			let e = Object.values(n.hass?.states ?? {}).filter((e) => e.entity_id.startsWith("sensor.") && (!n.filter || n.filter(e))).map((e) => ({
				id: e.entity_id,
				name: typeof e.attributes.friendly_name == "string" ? e.attributes.friendly_name : e.entity_id
			}));
			return n.modelValue && !e.some((e) => e.id === n.modelValue) && e.push({
				id: n.modelValue,
				name: n.modelValue
			}), e.sort((e, t) => e.name.localeCompare(t.name));
		});
		return (t, n) => (W(), G("label", lu, [Y(I(e.label), 1), q("select", {
			value: e.modelValue ?? "",
			disabled: e.disabled,
			name: e.name,
			"aria-invalid": e.invalid || void 0,
			"aria-describedby": e.describedBy,
			onChange: n[0] ||= (e) => r("update:modelValue", e.target.value || null)
		}, [q("option", du, I(e.hass?.language?.startsWith("de") ? "Nicht konfiguriert" : "Not configured"), 1), (W(!0), G(U, null, H(i.value, (e) => (W(), G("option", {
			key: e.id,
			value: e.id
		}, I(e.name), 9, fu))), 128))], 40, uu)]));
	}
}), [["styles", [".sensor-picker{flex-direction:column;gap:6px;min-width:0;font-size:14px;display:flex}.sensor-picker select{width:100%;min-width:0;max-width:100%;min-height:44px;font:inherit;color:var(--primary-text-color,#222);background:var(--card-background-color,#fff);border:1px solid var(--divider-color,#ccc);border-radius:6px;padding:10px}"]]]), mu = ["aria-labelledby"], hu = { class: "tariff-plan__header" }, gu = ["id"], _u = [
	"disabled",
	"aria-expanded",
	"aria-controls"
], vu = ["disabled"], yu = {
	key: 0,
	role: "status"
}, bu = {
	key: 1,
	class: "tariff-plan__introduction"
}, xu = {
	key: 2,
	class: "tariff-plan__compact-summary"
}, Su = {
	key: 0,
	class: "tariff-plan__periods"
}, Cu = { key: 0 }, wu = { key: 1 }, Tu = { class: "tariff-plan__period-price" }, Eu = {
	key: 0,
	class: "tariff-plan__badge"
}, Du = {
	key: 1,
	class: "tariff-plan__current"
}, Ou = { key: 2 }, ku = { key: 3 }, Au = { key: 1 }, ju = {
	key: 2,
	class: "tariff-plan__base-row"
}, Mu = { class: "tariff-plan__period-price" }, Nu = {
	key: 0,
	class: "tariff-plan__badge"
}, Pu = { key: 1 }, Fu = {
	key: 3,
	class: "tariff-plan__next"
}, Iu = { key: 4 }, Lu = {
	key: 5,
	class: "tariff-plan__impact"
}, Ru = {
	key: 6,
	class: "tariff-plan__period-status"
}, zu = {
	key: 7,
	class: "tariff-plan__period-status"
}, Bu = {
	key: 8,
	class: "tariff-plan__period-status"
}, Vu = {
	key: 9,
	class: "tariff-plan__pending-status"
}, Hu = {
	key: 10,
	class: "tariff-plan__low-unavailable"
}, Uu = {
	key: 3,
	role: "status"
}, Wu = ["id"], Gu = ["id", "aria-busy"], Ku = { key: 0 }, qu = ["disabled"], Ju = { class: "tariff-plan__hint" }, Yu = { class: "tariff-plan__step" }, Xu = { class: "tariff-plan__step" }, Zu = { class: "tariff-plan__hint" }, Qu = ["id"], $u = {
	key: 0,
	class: "tariff-plan__empty"
}, ed = { class: "tariff-plan__window-name" }, td = ["id"], nd = ["aria-label", "onClick"], rd = {
	key: 2,
	class: "tariff-plan__hint"
}, id = { class: "tariff-plan__step" }, ad = ["open"], od = { class: "tariff-plan__hint" }, sd = ["id"], cd = { class: "tariff-plan__impact" }, ld = { class: "tariff-plan__actions" }, ud = ["disabled"], dd = ["disabled"], fd = ["disabled"], pd = {
	key: 6,
	class: "tariff-plan__overview"
}, md = { class: "tariff-plan__current-price" }, hd = {
	key: 0,
	class: "tariff-plan__period-status"
}, gd = {
	key: 1,
	class: "tariff-plan__low-status"
}, _d = {
	key: 2,
	class: "tariff-plan__low-unavailable"
}, vd = { key: 7 }, yd = {
	key: 8,
	class: "tariff-plan__details tariff-plan__all-prices"
}, bd = ["aria-label"], xd = { class: "tariff-plan__table" }, Sd = { scope: "col" }, Cd = { scope: "col" }, wd = { scope: "col" }, Td = { scope: "col" }, Ed = { colspan: "2" }, Dd = { key: 0 }, Od = { key: 0 }, kd = { class: "tariff-plan__details" }, Ad = /*#__PURE__*/ wo(/* @__PURE__ */ V({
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
		let n = e, r = t, i = Fn(bs), a = Kn(), o = Tl(i), s = Z(() => i?.tariff.value?.storage_charging?.use_efficiency);
		function c(e) {
			let t = $(e);
			return o.priceFor(t === null ? null : t * 100);
		}
		function l(e) {
			let t = ms(e, n.hass, 2);
			return t === null ? f.value.unavailable : `${t} ct/kWh`;
		}
		let u = Z(() => i?.tariff.value?.fixed_time_charging?.enabled === !0), d = Z(() => i?.tariff.value?.all_low_tariffs_enabled === !0), f = Z(() => i?.language.value === "de" ? {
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
		}), p = Z(() => o.restricted.value ? f.value.restrictedRule : u.value ? f.value.fixedTimeImpact : d.value ? f.value.allLowTariffsImpact : null), m = Z(() => d.value ? f.value.allLowTariffsBadge : f.value.low), h = Z(() => i?.entity("sensor", "economics_current_import_price")), g = (e) => {
			let t = $(e), r = ms(t === null ? null : t * 100, n.hass, 2);
			return r === null ? f.value.unavailable : `${r} ct/kWh`;
		}, _ = Z(() => {
			let e = ms(h.value?.state?.state, n.hass, 2);
			return e === null ? f.value.unavailable : `${e} ct/kWh`;
		}), v = (e) => hs(e, n.hass) ?? f.value.unavailable, y = /* @__PURE__ */ L(null), b = /* @__PURE__ */ L({});
		B(() => h.value?.state?.attributes, (e) => {
			e && (b.value = e);
		}, { immediate: !0 });
		let x = Z(() => h.value?.state?.attributes ?? (i?.connected.value ? {} : b.value)), S = /* @__PURE__ */ L(null);
		function C() {
			let e = y.value, t = wl(x.value);
			e && t && (t === wl(Cl(e)) || t !== S.value) && (y.value = null);
		}
		B(x, C);
		let w = !1;
		lr(() => {
			w = !0;
		}), B([() => i?.ready.value, () => x.value.tariff_type], ([e, t]) => {
			e && !t && !i?.tariff.value && i?.loadTariff().catch(() => {});
		}, { immediate: !0 });
		let T = Z(() => {
			let e = y.value ?? (n.compact || !x.value.tariff_type ? i?.tariff.value : null);
			if (!e) return x.value;
			let t = {
				...x.value,
				...Cl(e),
				active_window: null,
				low_tariff_price_eur_kwh: null
			};
			return wl(t) === wl(x.value) ? x.value : t;
		}), E = Z(() => wl(T.value) === wl(x.value)), D = Z(() => T.value.tariff_type === "time_of_use"), O = Z(() => Array.isArray(T.value.windows) ? T.value.windows.filter((e) => !!e && typeof e == "object" && typeof e.start == "string" && typeof e.end == "string") : []), k = Z(() => T.value.unavailable_reason), A = Z(() => h.value?.available === !0 && $(h.value.state?.state) !== null && k.value == null && !y.value), j = Z(() => A.value && $(T.value.low_tariff_price_eur_kwh) !== null && typeof T.value.low_tariff_active == "boolean" && (T.value.low_tariff_active === !1 || M.value !== null) && typeof T.value.base_price_is_low_tariff == "boolean" && Array.isArray(T.value.windows) && O.value.length === T.value.windows.length && O.value.every((e) => typeof e.low_tariff == "boolean" && $(e.price_eur_kwh) !== null)), M = Z(() => hs(T.value.low_tariff_valid_until, n.hass)), N = Z(() => j.value && T.value.low_tariff_active === !0 && M.value !== null), ee = (e) => {
			if (d.value) {
				let t = $(T.value.base_price_eur_kwh), n = $(e.price_eur_kwh);
				return t !== null && n !== null && n < t;
			}
			return j.value && e.low_tariff === !0;
		}, te = Z(() => !d.value && j.value && T.value.base_price_is_low_tariff === !0), ne = (e, t) => [e ? f.value.now : "", t ? m.value : ""].filter(Boolean).join(" · "), re = Z(() => {
			let e = T.value.active_window;
			return e && typeof e == "object" ? e : null;
		}), P = (e) => A.value && $(e.price_eur_kwh) !== null && re.value?.start === e.start && re.value?.end === e.end, ie = (e) => {
			let t = $(e);
			return t !== null && n.currentCents != null && E.value && Math.abs(t * 100 - n.currentCents) < 1e-7;
		}, ae = Z(() => {
			let e = O.value.filter(ee);
			return A.value ? e.length ? e.some(P) ? f.value.allLowTariffsActive : f.value.allLowTariffsInactive : f.value.noAllLowTariffsWindows : f.value.awaitingTariff;
		}), oe = Z(() => A.value && re.value === null && $(T.value.base_price_eur_kwh) !== null), se = (e) => hs(`2000-01-01T${e.length === 5 ? `${e}:00` : e}Z`, n.hass, {
			timeStyle: "short",
			timeZone: "UTC"
		}) ?? e.slice(0, 5);
		function ce(e) {
			let t = Wc(e.start), n = Wc(e.end);
			if (t === null || n === null || t === n) return null;
			let r = Math.floor((n - t + 86400) % 86400 / 60), a = Math.floor(r / 60), o = r % 60, s = i?.language.value === "de";
			return [a && `${a} ${s ? a === 1 ? "Stunde" : "Stunden" : a === 1 ? "hour" : "hours"}`, (o || !a) && `${o} ${s ? o === 1 ? "Minute" : "Minuten" : o === 1 ? "minute" : "minutes"}`].filter((e) => typeof e == "string").join(" ");
		}
		let le = /* @__PURE__ */ L(!1), ue = /* @__PURE__ */ L(!1);
		B(() => le.value || ue.value, (e) => r("editing", e));
		let de = /* @__PURE__ */ L("loading"), fe = /* @__PURE__ */ L(), pe = /* @__PURE__ */ L(), me = /* @__PURE__ */ L(null), he = /* @__PURE__ */ L(""), ge = /* @__PURE__ */ L(""), _e = /* @__PURE__ */ L(null), ve = Z(() => i?.entity("switch", "bridge_charge_enabled")?.state?.state === "on"), ye = /* @__PURE__ */ L([]), be = 0, xe = /* @__PURE__ */ L(null), Se = /* @__PURE__ */ L(!1), Ce = Z(() => xe.value === "bridgePvRequired" || xe.value === "pvMissing"), we = /* @__PURE__ */ L(!1), Te = /* @__PURE__ */ L(!1), Ee = Z(() => i?.connected.value === !0 && i.ready.value), De = Z(() => xe.value ? f.value[xe.value] : null);
		async function Oe() {
			await bn();
			let e = fe.value?.querySelector("[aria-invalid=\"true\"]"), t = e?.closest("details");
			t && (t.open = !0), e?.focus();
		}
		function ke(e) {
			if (w) return;
			let t = e && typeof e == "object" && "code" in e ? e.code : "failed";
			we.value = t === "conflict", xe.value = t === "bridge_pv_start_required" ? "bridgePvRequired" : t === "pv_sensor_missing" ? "pvMissing" : t === "invalid_tariff" || t === "invalid_format" ? "invalid" : [
				"conflict",
				"disconnected",
				"forbidden"
			].includes(String(t)) ? String(t) : "failed";
		}
		function Ae(e) {
			return e === null ? "" : e.toFixed(2).replace(".", i?.language.value === "de" ? "," : ".");
		}
		async function je() {
			if (i && !ue.value) {
				de.value = "loading", ue.value = !0, xe.value = null, Se.value = !1, Te.value = !1;
				try {
					let e = await i.loadTariff();
					if (w) return;
					if (!e.can_edit || e.tariff_type !== "time_of_use") throw { code: "forbidden" };
					me.value = e, he.value = Ae(e.base_price_ct_kwh), ge.value = Ae(e.feed_in_price_ct_kwh), _e.value = e.profiles?.time_of_use.pv_sensor ?? null, ye.value = e.windows.map((e) => ({
						key: be++,
						start: Re(e.start),
						end: Re(e.end),
						price: Ae(e.price_ct_kwh)
					})), we.value = !1, le.value = !0;
				} catch (e) {
					ke(e);
				} finally {
					ue.value = !1, await bn(), le.value && fe.value?.querySelector("input")?.focus();
				}
			}
		}
		function Me() {
			le.value = !1, xe.value = null, Se.value = !1, we.value = !1, ye.value = [], bn(() => pe.value?.focus());
		}
		async function Ne() {
			ye.value.push({
				key: be++,
				start: "",
				end: "",
				price: ""
			}), await bn(), fe.value?.querySelector(".tariff-plan__window:last-of-type input")?.focus();
		}
		async function Pe(e) {
			ye.value.splice(e, 1), await bn();
			let t = fe.value?.querySelectorAll(".tariff-plan__window");
			(t?.[Math.min(e, t.length - 1)]?.querySelector("input") ?? fe.value?.querySelector(".tariff-plan__add"))?.focus();
		}
		function Fe(e, t) {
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
		let Ie = Z(() => {
			let e = Fe(he.value, "base"), t = Fe(ge.value, "feed"), n = ye.value.map((e) => {
				let t = Wc(Uc(e.start)), n = Wc(Uc(e.end));
				return {
					start: t,
					end: n,
					startError: t === null ? f.value.startError : void 0,
					endError: n === null ? f.value.endError : n === t ? f.value.equalTimeError : void 0,
					price: Fe(e.price, "price")
				};
			});
			return {
				base: e,
				feed: t,
				windows: n,
				overlaps: Kc(n)
			};
		}), Le = Z(() => Se.value ? Ie.value : null);
		function Re(e) {
			return e.length === 8 && e.endsWith(":00") ? e.slice(0, 5) : e;
		}
		async function ze() {
			if (!i || !me.value || ue.value || we.value) return;
			xe.value = null, Se.value = !1;
			let e = (e, t) => fe.value?.querySelector(`[name="${e}"]`)?.value ?? t;
			he.value = e("base_price", he.value), ge.value = e("feed_in_price", ge.value);
			for (let t of ye.value) for (let n of [
				"start",
				"end",
				"price"
			]) {
				let r = e(`window_${t.key}_${n}`, t[n]);
				t[n] = n === "price" ? r : Uc(r);
			}
			let { base: t, feed: a, windows: o, overlaps: s } = Ie.value;
			if (t.value === null || a.value === null || o.some((e) => e.startError || e.endError || e.price.value === null) || s.size) {
				Se.value = !0, await Oe();
				return;
			}
			de.value = "saving", ue.value = !0;
			let c = wl(x.value);
			try {
				let e = {
					revision: me.value.revision,
					base_price_ct_kwh: t.value,
					feed_in_price_ct_kwh: a.value,
					windows: ye.value.map((e, t) => ({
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
						pv_sensor: _e.value
					}
				}) : await i.saveTariff(e);
				if (w) return;
				y.value = s, S.value = c, C(), Me(), Te.value = !0, r("saved");
			} catch (e) {
				ke(e);
			} finally {
				ue.value = !1, Ce.value && await Oe();
			}
		}
		return B(Ee, (e) => {
			!e && le.value ? xe.value = "disconnected" : e && xe.value === "disconnected" && (xe.value = null);
		}), B(D, (e) => {
			!e && i?.ready.value && Me();
		}), (t, n) => D.value ? (W(), G("section", {
			key: 0,
			class: F(["tariff-plan", {
				"tariff-plan--compact": e.compact,
				"sax-card": !e.compact
			}]),
			"aria-labelledby": `${R(a)}-tariff`
		}, [
			q("header", hu, [q("h2", {
				class: "card-heading",
				id: `${R(a)}-tariff`
			}, [J(Q, {
				name: "tariff",
				badge: ""
			}), Y(I(f.value.tariff), 1)], 8, gu), J(bc, null, {
				default: Mn(() => [q("button", {
					ref_key: "editButton",
					ref: pe,
					type: "button",
					disabled: e.blocked || ue.value || !Ee.value || le.value && we.value,
					"aria-expanded": le.value,
					"aria-controls": `${R(a)}-editor`,
					onClick: n[0] ||= (e) => le.value ? ze() : je()
				}, I(ue.value ? f.value[de.value] : le.value ? f.value.save : f.value.edit), 9, _u), le.value ? (W(), G("button", {
					key: 0,
					type: "button",
					disabled: ue.value,
					onClick: Me
				}, I(f.value.cancel), 9, vu)) : X("", !0)]),
				_: 1
			})]),
			ue.value ? (W(), G("p", yu, I(f.value[de.value]), 1)) : X("", !0),
			!le.value && !e.compact ? (W(), G("p", bu, I(f.value.introduction), 1)) : X("", !0),
			e.compact && !le.value ? (W(), G("div", xu, [
				O.value.length ? (W(), G("ul", Su, [(W(!0), G(U, null, H(O.value, (e, t) => (W(), G("li", { key: t }, [q("span", null, [
					Y(I(f.value.everyDay) + " " + I(se(e.start)) + " – " + I(se(e.end)), 1),
					ce(e) ? (W(), G("span", Cu, " (" + I(ce(e)) + ")", 1)) : X("", !0),
					e.end < e.start ? (W(), G("span", wu, " (" + I(f.value.overnightLabel) + ")", 1)) : X("", !0)
				]), q("span", Tu, [
					ee(e) ? (W(), G("span", Eu, I(m.value), 1)) : X("", !0),
					P(e) && ie(e.price_eur_kwh) ? (W(), G("strong", Du, I(f.value.now), 1)) : (W(), G("strong", Ou, I(g(e.price_eur_kwh)), 1)),
					s.value && !(P(e) && ie(e.price_eur_kwh)) ? (W(), G("small", ku, [Y(I(f.value.stored) + ": " + I(l(c(e.price_eur_kwh)?.stored_ct_kwh)), 1), R(o).restricted.value && c(e.price_eur_kwh)?.profitable === !1 ? (W(), G(U, { key: 0 }, [Y(" · " + I(f.value.skipped), 1)], 64)) : X("", !0)])) : X("", !0)
				])]))), 128))])) : (W(), G("p", Au, I(f.value.noWindows), 1)),
				e.standardPrice ? X("", !0) : (W(), G("div", ju, [q("span", null, [Y(I(f.value.base), 1), q("small", null, I(f.value.remaining), 1)]), q("span", Mu, [
					te.value ? (W(), G("span", Nu, I(f.value.low), 1)) : X("", !0),
					q("strong", null, I(g(T.value.base_price_eur_kwh)), 1),
					s.value ? (W(), G("small", Pu, I(f.value.stored) + ": " + I(l(c(T.value.base_price_eur_kwh)?.stored_ct_kwh)), 1)) : X("", !0)
				])])),
				A.value && E.value && T.value.next_price_change_at ? (W(), G("p", Fu, I(f.value.next) + " · " + I(v(T.value.next_price_change_at)), 1)) : X("", !0),
				!A.value && typeof k.value == "string" && k.value ? (W(), G("p", Iu, I(f.value.technicalReason) + ": " + I(k.value), 1)) : X("", !0),
				u.value ? (W(), G("p", Lu, I(f.value.fixedTimeImpact), 1)) : R(o).status.value ? (W(), G("p", Ru, I(R(o).status.value), 1)) : d.value && !u.value ? (W(), G("p", zu, I(ae.value), 1)) : !u.value && j.value ? (W(), G("p", Bu, [N.value ? (W(), G(U, { key: 0 }, [Y(I(f.value.lowUntil) + " " + I(M.value) + ".", 1)], 64)) : (W(), G(U, { key: 1 }, [Y(I(f.value.notLow), 1)], 64))])) : !u.value && (y.value || !E.value) ? (W(), G("p", Vu, I(f.value.awaitingTariff), 1)) : u.value ? X("", !0) : (W(), G("p", Hu, I(f.value.noLowTariff), 1))
			])) : X("", !0),
			Te.value ? (W(), G("p", Uu, I(f.value.saved), 1)) : X("", !0),
			De.value && !(Ce.value && e.compact && le.value) ? (W(), G("p", {
				key: 4,
				id: `${R(a)}-error`,
				role: "alert",
				class: "tariff-plan__error"
			}, I(De.value), 9, Wu)) : X("", !0),
			le.value ? (W(), G("form", {
				key: 5,
				id: `${R(a)}-editor`,
				ref_key: "editor",
				ref: fe,
				class: "tariff-plan__editor",
				"aria-busy": ue.value,
				novalidate: "",
				onSubmit: uo(ze, ["prevent"])
			}, [
				me.value?.base_price_ct_kwh === null ? (W(), G("p", Ku, I(f.value.first), 1)) : X("", !0),
				q("fieldset", { disabled: ue.value || !Ee.value }, [
					q("p", Ju, I(f.value.gross), 1),
					q("div", Yu, [q("h3", null, I(f.value.baseSection), 1), J(cu, {
						modelValue: he.value,
						"onUpdate:modelValue": n[1] ||= (e) => he.value = e,
						name: "base_price",
						label: `${f.value.base} (ct/kWh)`,
						hint: f.value.baseHint,
						error: Le.value?.base.error
					}, null, 8, [
						"modelValue",
						"label",
						"hint",
						"error"
					])]),
					q("div", Xu, [
						q("h3", null, I(f.value.windowsSection), 1),
						q("p", Zu, I(f.value.windowsHint), 1),
						q("p", {
							id: `${R(a)}-time-hint`,
							class: "tariff-plan__hint"
						}, I(f.value.timeHint), 9, Qu),
						ye.value.length ? X("", !0) : (W(), G("p", $u, I(f.value.noWindows), 1)),
						(W(!0), G(U, null, H(ye.value, (e, t) => (W(), G("div", {
							key: e.key,
							class: "tariff-plan__window"
						}, [
							q("span", ed, I(f.value.window) + " " + I(t + 1), 1),
							Le.value?.overlaps.size && t === Math.min(...Le.value.overlaps) ? (W(), G("span", {
								key: 0,
								id: `${R(a)}-overlap`,
								class: "tariff-plan__error tariff-plan__overlap",
								role: "alert"
							}, I(f.value.overlap), 9, td)) : X("", !0),
							(W(), G(U, null, H(["start", "end"], (n) => J(cu, {
								key: n,
								modelValue: e[n],
								"onUpdate:modelValue": (t) => e[n] = t,
								name: `window_${e.key}_${n}`,
								"window-label": `${f.value.window} ${t + 1}`,
								label: n === "start" ? f.value.from : f.value.to,
								"time-hint-id": `${R(a)}-time-hint`,
								error: Le.value?.windows[t][n === "start" ? "startError" : "endError"],
								"overlap-id": Le.value?.overlaps.has(t) ? `${R(a)}-overlap` : void 0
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
							J(cu, {
								modelValue: e.price,
								"onUpdate:modelValue": (t) => e.price = t,
								name: `window_${e.key}_price`,
								"window-label": `${f.value.window} ${t + 1}`,
								label: `${f.value.price} (ct/kWh)`,
								error: Le.value?.windows[t].price.error
							}, null, 8, [
								"modelValue",
								"onUpdate:modelValue",
								"name",
								"window-label",
								"label",
								"error"
							]),
							q("button", {
								type: "button",
								class: "tariff-plan__remove",
								"aria-label": `${f.value.window} ${t + 1}: ${f.value.remove}`,
								onClick: (e) => Pe(t)
							}, I(f.value.remove), 9, nd)
						]))), 128)),
						ye.value.length < 8 ? (W(), G("button", {
							key: 1,
							type: "button",
							class: "tariff-plan__add",
							onClick: Ne
						}, I(f.value.add), 1)) : X("", !0),
						ye.value.length ? (W(), G("p", rd, I(f.value.overnight), 1)) : X("", !0)
					]),
					q("div", id, [q("h3", null, I(f.value.feedSection), 1), J(cu, {
						modelValue: ge.value,
						"onUpdate:modelValue": n[2] ||= (e) => ge.value = e,
						name: "feed_in_price",
						label: `${f.value.feed} (ct/kWh)`,
						hint: f.value.feedHint,
						error: Le.value?.feed.error
					}, null, 8, [
						"modelValue",
						"label",
						"hint",
						"error"
					])]),
					e.compact && !me.value?.internal_pv ? (W(), G("details", {
						key: 0,
						class: "tariff-plan__details tariff-plan__pv-details",
						open: ve.value
					}, [
						q("summary", null, I(f.value.pvDetails), 1),
						q("p", od, I(f.value.pvHint), 1),
						J(pu, {
							modelValue: _e.value,
							"onUpdate:modelValue": [n[3] ||= (e) => _e.value = e, n[4] ||= (e) => Ce.value && (xe.value = null)],
							hass: e.hass,
							label: ve.value ? f.value.pvRequired : f.value.pv,
							invalid: Ce.value,
							"described-by": Ce.value ? `${R(a)}-error` : void 0
						}, null, 8, [
							"modelValue",
							"hass",
							"label",
							"invalid",
							"described-by"
						]),
						Ce.value ? (W(), G("p", {
							key: 0,
							id: `${R(a)}-error`,
							class: "tariff-plan__error",
							role: "alert"
						}, I(De.value), 9, sd)) : X("", !0)
					], 8, ad)) : X("", !0),
					q("div", cd, [
						q("strong", null, I(f.value.impact), 1),
						q("p", null, I(p.value ?? f.value.impactHint), 1),
						q("p", null, I(f.value.saveHint), 1)
					])
				], 8, qu),
				q("div", ld, [J(bc, null, {
					default: Mn(() => [q("button", {
						type: "submit",
						class: "tariff-plan__save",
						disabled: ue.value || !Ee.value || we.value
					}, I(ue.value ? f.value[de.value] : f.value.save), 9, ud), q("button", {
						type: "button",
						disabled: ue.value,
						onClick: Me
					}, I(f.value.cancel), 9, dd)]),
					_: 1
				}), we.value ? (W(), G("button", {
					key: 0,
					type: "button",
					disabled: ue.value || !Ee.value,
					onClick: je
				}, I(f.value.reload), 9, fd)) : X("", !0)])
			], 40, Gu)) : X("", !0),
			!le.value && !e.compact && !y.value ? (W(), G("div", pd, [q("p", md, [q("span", null, I(f.value.currentPrice), 1), q("strong", null, I(A.value ? _.value : f.value.unavailable), 1)]), d.value && !u.value ? (W(), G("p", hd, I(ae.value), 1)) : !u.value && j.value ? (W(), G("p", gd, [
				q("strong", null, I(f.value.lowTariffPrice) + ":", 1),
				Y(" " + I(g(T.value.low_tariff_price_eur_kwh)) + ". ", 1),
				N.value ? (W(), G(U, { key: 0 }, [Y(I(f.value.lowUntil) + " " + I(M.value) + ". ", 1)], 64)) : (W(), G(U, { key: 1 }, [Y(I(f.value.notLow), 1)], 64))
			])) : u.value ? X("", !0) : (W(), G("p", _d, I(f.value.noLowTariff), 1))])) : X("", !0),
			!le.value && !e.compact && A.value && T.value.next_price_change_at && !y.value ? (W(), G("p", vd, [q("strong", null, I(f.value.next) + ":", 1), Y(" " + I(v(T.value.next_price_change_at)), 1)])) : X("", !0),
			!le.value && !e.compact ? (W(), G("details", yd, [
				q("summary", null, I(f.value.allPrices), 1),
				q("div", {
					class: "tariff-plan__scroll",
					tabindex: "0",
					role: "region",
					"aria-label": f.value.allPrices
				}, [q("table", xd, [q("thead", null, [q("tr", null, [
					q("th", Sd, I(f.value.status), 1),
					q("th", Cd, I(f.value.from), 1),
					q("th", wd, I(f.value.to), 1),
					q("th", Td, I(f.value.price), 1)
				])]), q("tbody", null, [(W(!0), G(U, null, H(O.value, (e, t) => (W(), G("tr", {
					key: t,
					class: F({
						"tariff-plan__current": P(e),
						"tariff-plan__low": ee(e)
					})
				}, [
					q("td", null, I(ne(P(e), ee(e))), 1),
					q("td", null, I(se(e.start)), 1),
					q("td", null, I(se(e.end)), 1),
					q("td", null, I(g(e.price_eur_kwh)), 1)
				], 2))), 128)), q("tr", { class: F({
					"tariff-plan__current": oe.value,
					"tariff-plan__low": te.value
				}) }, [
					q("td", null, I(ne(oe.value, te.value)), 1),
					q("td", Ed, I(f.value.base), 1),
					q("td", null, I(g(T.value.base_price_eur_kwh)), 1)
				], 2)])])], 8, bd),
				q("p", null, [q("strong", null, I(f.value.feed) + ":", 1), Y(" " + I(g(T.value.feed_in_price_eur_kwh)), 1)]),
				!A.value && !y.value ? (W(), G("p", Dd, [Y(I(f.value.noPrice), 1), typeof k.value == "string" && k.value ? (W(), G("span", Od, I(f.value.technicalReason) + ": " + I(k.value), 1)) : X("", !0)])) : X("", !0)
			])) : X("", !0),
			q("details", kd, [
				q("summary", null, I(f.value.details), 1),
				q("p", null, I(p.value ?? f.value.rule), 1),
				q("p", null, I(f.value.configure), 1)
			])
		], 10, mu)) : X("", !0);
	}
}), [["styles", [".tariff-plan{min-width:0;color:var(--primary-text-color,#212121);padding:24px}.tariff-plan h2{margin:0 0 20px;font-size:18px;font-weight:500;line-height:1.5}.tariff-plan__introduction{color:var(--secondary-text-color,#666);margin:0 0 16px}.tariff-plan__compact-summary{margin:0}.tariff-plan__periods{margin:12px 0;padding:0;list-style:none}.tariff-plan__periods li{border-top:1px solid var(--divider-color,#e0e0e0);flex-wrap:wrap;justify-content:space-between;gap:4px 12px;padding:10px 0;line-height:1.5;display:flex}.tariff-plan__period-price{flex-wrap:wrap;align-items:center;gap:8px;display:flex}.tariff-plan__badge{border:1px solid var(--success-color,#43a047);border-radius:6px;margin-inline-start:8px;padding:2px 7px;font-size:12px;font-weight:500;line-height:1.5;display:inline-block}.tariff-plan__periods strong{white-space:nowrap}.tariff-plan__step{margin:20px 0}.tariff-plan__step h3{margin:0 0 10px;font-size:15px;line-height:1.5}.tariff-plan__step>.tariff-plan__field{max-width:460px}.tariff-plan__step>.tariff-plan__field input{max-width:240px}.tariff-plan__step .tariff-plan__hint{margin-top:0}.tariff-plan__impact{background:var(--secondary-background-color,#f5f5f5);border-radius:8px;margin:16px 0;padding:14px;font-size:14px;line-height:1.6}.tariff-plan__impact p{margin:6px 0}.tariff-plan__empty{color:var(--secondary-text-color,#666);font-size:14px}.tariff-plan__overview{grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:12px;display:grid}.tariff-plan__overview>p{margin:0}.tariff-plan__current-price{background:var(--secondary-background-color,#f5f5f5);border-radius:8px;flex-direction:column;gap:4px;padding:12px;display:flex}.tariff-plan__current-price>span{color:var(--secondary-text-color,#666);font-size:14px}.tariff-plan__current-price>strong{font-variant-numeric:tabular-nums;font-size:26px}.tariff-plan__low-status{padding:12px 0;font-size:14px}.tariff-plan__low-unavailable{border-inline-start:3px solid var(--warning-color,#ff9800);padding-inline-start:12px;font-size:14px}.tariff-plan p{overflow-wrap:anywhere;line-height:1.6}.tariff-plan p:last-child{margin-bottom:0}.tariff-plan__scroll{overflow-x:auto}.tariff-plan__table{border-collapse:collapse;font-variant-numeric:tabular-nums;width:100%;line-height:1.5}.tariff-plan__table th,.tariff-plan__table td{text-align:left;white-space:nowrap;border-bottom:1px solid var(--divider-color,#e0e0e0);padding:10px 8px}.tariff-plan__table th:last-child,.tariff-plan__table td:last-child{text-align:right}.tariff-plan__current{background:var(--secondary-background-color,color-mix(in srgb, currentColor 8%, transparent));font-weight:600}.tariff-plan__header{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:12px;display:flex}.tariff-plan__header h2{margin:0}.tariff-plan button{font:inherit;cursor:pointer;min-height:44px;color:var(--primary-color,#03a9f4);border:1px solid var(--divider-color,#e0e0e0);background:0 0;border-radius:8px;padding:8px 12px}.tariff-plan button:disabled{cursor:default;opacity:.5}.tariff-plan button:focus-visible,.tariff-plan input:focus-visible,.tariff-plan summary:focus-visible,.tariff-plan__scroll:focus-visible{outline:2px solid var(--primary-color,#03a9f4);outline-offset:2px}.tariff-plan__editor{margin-bottom:16px}.tariff-plan__editor fieldset{border:0;min-width:0;margin:0;padding:0}.tariff-plan__field{flex-direction:column;gap:6px;min-width:0;font-size:14px;display:flex}.tariff-plan__editor input{box-sizing:border-box;border:1px solid var(--divider-color,#bbb);width:100%;min-width:0;min-height:44px;font:inherit;font-variant-numeric:tabular-nums;color:var(--primary-text-color,#212121);background:var(--card-background-color,#fff);border-radius:6px;padding:10px}.tariff-plan__editor small,.tariff-plan__hint{color:var(--secondary-text-color,#666);font-size:13px}.tariff-plan__window{border-top:1px solid var(--divider-color,#e0e0e0);grid-template-columns:repeat(2,minmax(0,1fr));align-items:start;gap:12px;margin-top:20px;padding-top:16px;display:grid}.tariff-plan__overlap{grid-column:1/-1}.tariff-plan__window-name{grid-column:1/-1;font-size:14px;font-weight:600}.tariff-plan__window .tariff-plan__field:last-of-type{grid-column:1}.tariff-plan__remove{place-self:end}.tariff-plan__add{margin-top:16px}.tariff-plan__actions{flex-wrap:wrap;gap:8px;display:flex}.tariff-plan__error{color:var(--error-color,color-mix(in srgb, #db4437 70%, var(--primary-text-color,#212121)));overflow-wrap:anywhere;line-height:1.5}.tariff-plan__details{margin-top:14px;font-size:14px}.tariff-plan__details summary{cursor:pointer;color:var(--secondary-text-color,#666);box-sizing:border-box;min-height:44px;padding:12px 0;line-height:1.5}@media (max-width:400px){.tariff-plan__window{grid-template-columns:minmax(0,1fr)}}@media (max-width:600px){.tariff-plan{padding:20px}}@container sax-content (width>=860px){.tariff-plan{padding:18px}.tariff-plan h2{margin-bottom:12px;font-size:16px}.tariff-plan p{margin-top:10px;line-height:1.5}.tariff-plan__table th,.tariff-plan__table td{padding:7px 8px}}.tariff-plan.tariff-plan--compact{box-shadow:none;background:0 0;border:0;border-radius:0;padding:0}.tariff-plan--compact .tariff-plan__header{border-bottom:1px solid var(--divider-color,#ddd);margin-bottom:14px;padding-bottom:12px}.tariff-plan--compact .tariff-plan__header h2{margin:0;font-size:18px}.tariff-plan--compact .tariff-plan__header button{flex-shrink:0}.tariff-plan--compact .tariff-plan__low-status{text-align:right;margin:0;padding:0}.tariff-plan__low-status>span{color:var(--secondary-text-color,#666);display:block}.tariff-plan__low-status>strong{font-size:20px;font-weight:500;display:block}.tariff-plan__base-row,.tariff-plan__feed-row{border-top:1px solid var(--divider-color,#ddd);justify-content:space-between;align-items:center;gap:8px 12px;padding:10px 0;display:flex}.tariff-plan__base-row small{color:var(--secondary-text-color,#666);font-size:13px;display:block}.tariff-plan__feed-row>span{color:var(--secondary-text-color,#666)}.tariff-plan__feed-row strong{white-space:nowrap;font-weight:500}.tariff-plan--compact .tariff-plan__periods{margin:0}.tariff-plan--compact .tariff-plan__period-status{color:var(--secondary-text-color,#666);font-size:13px}.tariff-plan--compact .tariff-plan__impact{margin:10px 0 0;padding:8px 10px}.tariff-plan--compact>.tariff-plan__details{border-top:1px solid var(--divider-color,#ddd);margin-top:8px}"]]]);
//#endregion
//#region src/tariff-chart.ts
function jd(e, t = 1e3) {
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
var Md = ["aria-busy"], Nd = {
	key: 0,
	role: "status"
}, Pd = {
	key: 1,
	class: "tariff-price-chart__empty",
	role: "status"
}, Fd = {
	key: 0,
	class: "tariff-price-chart__partial"
}, Id = ["viewBox", "aria-label"], Ld = [
	"x2",
	"y1",
	"y2"
], Rd = ["y"], zd = ["d"], Bd = ["x1", "x2"], Vd = ["x"], Hd = { key: 2 }, Ud = [
	"x1",
	"x2",
	"y1",
	"y2"
], Wd = ["x", "text-anchor"], Gd = {
	class: "tariff-price-chart__detail",
	"aria-live": "polite"
}, Kd = { class: "tariff-price-chart__scroll" }, qd = /*#__PURE__*/ wo(/* @__PURE__ */ V({
	__name: "TariffPriceChart",
	props: {
		series: { type: [Object, null] },
		hass: { type: Object },
		loading: { type: Boolean }
	},
	setup(e) {
		let t = e, n = Z(() => t.hass?.language?.startsWith("de") ?? !0), r = Z(() => n.value ? {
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
		}), i = /* @__PURE__ */ L(), a = /* @__PURE__ */ L(620), o;
		sr(() => {
			typeof ResizeObserver > "u" || !i.value || (o = new ResizeObserver((e) => {
				a.value = Math.max(180, e[0]?.contentRect.width ?? 620);
			}), o.observe(i.value));
		}), lr(() => o?.disconnect());
		let s = Z(() => jd(t.series, a.value)), c = /* @__PURE__ */ L(null);
		B(() => t.series?.start, () => {
			c.value = null;
		});
		let l = (e) => ms(e, t.hass, 2) ?? "—", u = Z(() => {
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
		}), d = (e, n = !1) => hs(e, t.hass, {
			...n && u.value ? {
				hour: "2-digit",
				minute: "2-digit",
				timeZoneName: "shortOffset"
			} : { timeStyle: "short" },
			timeZone: t.series?.time_zone
		}) ?? "—", f = Z(() => {
			let e = c.value;
			return e === null ? -1 : s.value.slots.findIndex((t) => e >= t.from && e < t.to);
		}), p = Z(() => s.value.slots[f.value]), m = Z(() => Date.parse(t.series?.now ?? "")), h = Z(() => m.value >= s.value.start && m.value < s.value.end), g = Z(() => [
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
		return (t, n) => (W(), G("div", {
			ref_key: "container",
			ref: i,
			class: "tariff-price-chart",
			"aria-busy": e.loading
		}, [e.loading && !e.series ? (W(), G("p", Nd, I(r.value.loading), 1)) : s.value.slots.length ? (W(), G(U, { key: 2 }, [
			e.series?.status === "partial" ? (W(), G("p", Fd, I(r.value.partial), 1)) : X("", !0),
			(W(), G("svg", {
				viewBox: `0 0 ${a.value} 252`,
				preserveAspectRatio: "none",
				role: "img",
				"aria-label": `${r.value.title}. ${r.value.hint}`,
				tabindex: "0",
				onPointermove: _,
				onPointerdown: _,
				onKeydown: v
			}, [
				q("title", null, I(r.value.title), 1),
				n[0] ||= q("text", {
					x: "48",
					y: "15"
				}, "ct/kWh", -1),
				(W(!0), G(U, null, H(s.value.ticks, (e) => (W(), G("g", { key: e }, [q("line", {
					x1: "48",
					x2: a.value - 12,
					y1: s.value.y(e),
					y2: s.value.y(e),
					class: "tariff-price-chart__grid"
				}, null, 8, Ld), q("text", {
					x: "40",
					y: s.value.y(e) + 4,
					"text-anchor": "end"
				}, I(l(e)), 9, Rd)]))), 128)),
				q("path", {
					d: s.value.path,
					class: "tariff-price-chart__line"
				}, null, 8, zd),
				h.value ? (W(), G("line", {
					key: 0,
					x1: s.value.x(m.value),
					x2: s.value.x(m.value),
					y1: "25",
					y2: "216",
					class: "tariff-price-chart__now"
				}, null, 8, Bd)) : X("", !0),
				h.value ? (W(), G("text", {
					key: 1,
					x: Math.max(68, Math.min(a.value - 30, s.value.x(m.value))),
					y: "23",
					"text-anchor": "middle"
				}, I(r.value.now), 9, Vd)) : X("", !0),
				p.value ? (W(), G("g", Hd, [q("line", {
					x1: s.value.x(p.value.from),
					x2: s.value.x(p.value.to),
					y1: s.value.y(p.value.price_ct_kwh),
					y2: s.value.y(p.value.price_ct_kwh),
					class: "tariff-price-chart__selected"
				}, null, 8, Ud)])) : X("", !0),
				(W(!0), G(U, null, H(g.value, (e, t) => (W(), G("text", {
					key: e,
					x: s.value.x(e),
					y: "244",
					"text-anchor": t === 0 ? "start" : t === 2 ? "end" : "middle"
				}, I(t === 2 ? "24:00" : d(new Date(e).toISOString())), 9, Wd))), 128))
			], 40, Id)),
			q("p", Gd, I(p.value ? `${d(p.value.start, !0)}–${d(p.value.end, !0)} · ${l(p.value.price_ct_kwh)} ct/kWh` : c.value === null ? r.value.hint : r.value.gap), 1),
			q("details", null, [q("summary", null, I(r.value.table), 1), q("div", Kd, [q("table", null, [q("thead", null, [q("tr", null, [
				q("th", null, I(r.value.from), 1),
				q("th", null, I(r.value.to), 1),
				q("th", null, I(r.value.price), 1)
			])]), q("tbody", null, [(W(!0), G(U, null, H(s.value.slots, (e) => (W(), G("tr", { key: e.start }, [
				q("td", null, I(d(e.start, !0)), 1),
				q("td", null, I(d(e.end, !0)), 1),
				q("td", null, I(l(e.price_ct_kwh)) + " ct/kWh", 1)
			]))), 128))])])])])
		], 64)) : (W(), G("div", Pd, I(r.value.empty), 1))], 8, Md));
	}
}), [["styles", [".tariff-price-chart{min-width:0}.tariff-price-chart svg{touch-action:pan-y;width:100%;height:240px;display:block;overflow:visible}.tariff-price-chart svg text{fill:var(--secondary-text-color,#666);font-size:14px}.tariff-price-chart__line{fill:none;stroke:var(--primary-color,#03a9f4);stroke-width:3px;vector-effect:non-scaling-stroke}.tariff-price-chart__grid{stroke:var(--divider-color,#ddd);vector-effect:non-scaling-stroke}.tariff-price-chart__now{stroke:var(--secondary-text-color,#666);stroke-dasharray:4;vector-effect:non-scaling-stroke}.tariff-price-chart__selected{stroke:var(--success-color,#38964b);stroke-width:6px;vector-effect:non-scaling-stroke}.tariff-price-chart__empty{text-align:center;min-height:240px;color:var(--secondary-text-color,#666);place-items:center;display:grid}.tariff-price-chart__detail,.tariff-price-chart__partial{min-height:20px;color:var(--secondary-text-color,#666);font-size:14px}.tariff-price-chart summary{cursor:pointer;min-height:32px;padding:6px 0}.tariff-price-chart__scroll{overflow:auto}.tariff-price-chart table{border-collapse:collapse;font-variant-numeric:tabular-nums;width:100%}.tariff-price-chart th,.tariff-price-chart td{text-align:left;border-bottom:1px solid var(--divider-color,#ddd);white-space:nowrap;padding:8px}.tariff-price-chart th:last-child,.tariff-price-chart td:last-child{text-align:right}"]]]);
//#endregion
//#region src/charging-rule.ts
function Jd(e) {
	let t = Jn("editor"), n = /* @__PURE__ */ L(e());
	return B(e, (e) => {
		e && (n.value = !0);
	}), {
		visited: n,
		controls: {
			submit: () => t.value?.submit() ?? Promise.resolve(!1),
			reset: () => t.value?.reset() ?? !0,
			pending: Z(() => t.value?.pending ?? !1)
		}
	};
}
var Yd = [
	"absolute",
	"relative",
	"smart",
	"fixed_time",
	"off"
], Xd = [
	"fixed",
	"all_low_tariffs",
	"bridge",
	"fixed_time"
], Zd = {
	fixed: "battery",
	all_low_tariffs: "tariff",
	bridge: "sun",
	fixed_time: "clock",
	absolute: "tariff",
	relative: "chart",
	smart: "battery",
	off: "plug"
};
function Qd(e, t) {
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
var $d = ["aria-busy"], ef = ["data-field", "aria-busy"], tf = { class: "entity-control__description" }, nf = ["for"], rf = ["id", "hidden"], af = ["id"], of = { class: "entity-control__input" }, sf = [
	"id",
	"value",
	"min",
	"max",
	"step",
	"disabled",
	"aria-describedby",
	"aria-invalid",
	"onInput"
], cf = ["id"], lf = {
	key: 0,
	class: "entity-control__error",
	role: "alert"
}, uf = {
	key: 1,
	role: "status",
	"aria-live": "polite"
}, df = /* @__PURE__ */ V({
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
		let r = e, i = n, a = Fn(bs), o = `sax-charging-number-${Kn()}`, s = /* @__PURE__ */ Pt({}), c = /* @__PURE__ */ Pt({}), l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ L(!1), d = 0, f = Z(() => a?.language.value === "de" ? {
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
		let m = Z(() => u.value || r.fields.some((e) => p(e.key)?.pending));
		function h(e) {
			return r.disabled || m.value || !a?.ready.value || !p(e)?.canControl;
		}
		function g(e) {
			return e.trim() === "" ? null : $(e);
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
		B(() => r.fields.map(({ key: e }) => [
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
		}), lr(() => {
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
			return c[e] = t, r.fields.find((t) => t.key === e)?.extra && !r.expanded ? (i("reveal"), bn(() => l.get(e)?.focus())) : l.get(e)?.focus(), !1;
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
					p(r.key)?.error || (c[r.key] = "failed"), r.extra && i("reveal"), u.value = !1, await bn(), d === g && l.get(r.key)?.focus();
				}
				return e;
			} catch {
				return u.value = !1, await bn(), d === g && C(t[0].key, "failed"), !1;
			} finally {
				u.value = !1;
			}
		}
		return t({
			submit: D,
			prepare: E,
			reset: T,
			pending: m,
			values: Z(() => Object.fromEntries(r.fields.map(({ key: e }) => [e, p(e)?.available ? g(s[e]?.value ?? "") : null])))
		}), (t, n) => (W(), G("div", {
			class: "charging-number-fields",
			"aria-busy": m.value
		}, [(W(!0), G(U, null, H(e.fields, (n) => (W(), G(U, { key: n.key }, [n.extra ? fr(t.$slots, "before-extra", {}, void 0, void 0, 0) : X("", !0), z(q("form", {
			"data-field": n.key,
			class: "entity-control",
			"aria-busy": m.value,
			onSubmit: uo(w, ["prevent"])
		}, [
			q("div", tf, [
				q("label", {
					for: `${o}-${n.key}`,
					class: "entity-control__name"
				}, I(n.label), 9, nf),
				q("p", {
					id: `${o}-${n.key}-value`,
					class: "entity-control__value",
					hidden: !_(n.key) && p(n.key)?.available && !c[n.key] && !m.value
				}, I(p(n.key)?.displayValue ?? f.value.unavailable), 9, rf),
				n.hint ? (W(), G("p", {
					key: 0,
					id: `${o}-${n.key}-hint`,
					class: "entity-control__value"
				}, I(n.hint), 9, af)) : X("", !0)
			]),
			q("div", of, [q("input", {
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
				onInvalid: uo(w, ["prevent"])
			}, null, 40, sf)]),
			q("div", {
				id: `${o}-${n.key}-status`,
				class: "entity-control__feedback"
			}, [x(n.key) ? (W(), G("p", lf, I(x(n.key)), 1)) : S(n.key) ? (W(), G("p", uf, I(S(n.key)), 1)) : X("", !0)], 8, cf)
		], 40, ef), [[pa, !n.extra || e.expanded]])], 64))), 128))], 8, $d));
	}
}), ff = [
	"value",
	"disabled",
	"aria-invalid",
	"aria-describedby"
], pf = ["id"], mf = ["id"], hf = /*#__PURE__*/ wo(/* @__PURE__ */ V({
	__name: "FixedTimeChargingInput",
	props: {
		modelValue: { type: String },
		disabled: { type: Boolean },
		error: { type: [String, null] }
	},
	emits: ["update:modelValue", "apply"],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, a = Fn(bs), o = /* @__PURE__ */ L(), s = `sax-fixed-start-${Kn()}`, c = Z(() => a?.language.value === "de" ? {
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
		}), (t, n) => (W(), G("form", {
			class: "fixed-time-charging-input",
			onSubmit: n[2] ||= uo((e) => i("apply"), ["prevent"])
		}, [
			q("label", { for: s }, I(c.value.start), 1),
			q("input", {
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
				onChange: n[1] ||= (e) => i("update:modelValue", R(Uc)(e.target.value))
			}, null, 40, ff),
			q("p", {
				id: `${s}-hint`,
				class: "electricity-muted"
			}, I(c.value.hint), 9, pf),
			e.error ? (W(), G("p", {
				key: 0,
				id: `${s}-error`,
				class: "electricity-error",
				role: "alert"
			}, I(c.value[e.error]), 9, mf)) : X("", !0)
		], 32));
	}
}), [["styles", [".fixed-time-charging-input{gap:8px;margin-top:16px;display:grid}.fixed-time-charging-input input{box-sizing:border-box;border:1px solid var(--divider-color,#ddd);background:var(--card-background-color,#fff);width:12ch;max-width:100%;min-height:44px;color:var(--primary-text-color,#212121);font:inherit;border-radius:6px;padding:10px}.fixed-time-charging-input p{margin:0;line-height:1.6}.fixed-time-charging-input input:focus-visible{outline:3px solid var(--primary-color,#03a9f4);outline-offset:2px}"]]]), gf = ["aria-label"], _f = {
	key: 0,
	class: "rule-timing"
}, vf = { key: 1 }, yf = { key: 2 }, bf = {
	key: 0,
	class: "rule-bar",
	"aria-hidden": "true"
}, xf = { class: "rule-legend" }, Sf = { key: 0 }, Cf = { key: 1 }, wf = { key: 2 }, Tf = { key: 3 }, Ef = { key: 4 }, Df = { key: 5 }, Of = { key: 6 }, kf = {
	key: 7,
	class: "rule-warning"
}, Af = { key: 4 }, jf = {
	key: 5,
	class: "rule-warning"
}, Mf = { key: 6 }, Nf = /*#__PURE__*/ wo(/* @__PURE__ */ V({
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
		let t = e, n = Fn(bs), r = Z(() => n?.language.value === "de");
		function i(e) {
			return new Intl.NumberFormat(r.value ? "de" : "en", { maximumFractionDigits: 4 }).format(e);
		}
		function a(e) {
			return e != null && e >= 0 && e <= 100 ? e : null;
		}
		let o = Z(() => {
			let e = n?.entity("sensor", "soc");
			return e?.available ? a($(e.state?.state)) : null;
		}), s = Z(() => [
			"absolute",
			"relative",
			"smart"
		].includes(t.method)), c = Z(() => a(t.values.max_soc)), l = Z(() => {
			let e = s.value ? c.value : a(t.values.timed_charge_max_soc);
			return e === null || c.value === null ? null : Math.min(e, c.value);
		}), u = Z(() => l.value === null || c.value === null ? null : c.value - Math.max(o.value ?? 0, l.value)), d = Z(() => {
			let e = r.value, a = n?.tariff.value, { method: o, values: s } = t;
			if (o === "fixed_time") {
				let n = Gc(Uc(t.start));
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
			let c = a.base_price_ct_kwh, l = o === "all_low_tariffs", u = n?.entity("sensor", "economics_current_import_price"), d = u?.state?.attributes, f = $(d?.low_tariff_price_eur_kwh);
			if (!l && (!u?.available || f === null || !d || wl(d) !== wl(Cl(a)))) return null;
			if (!l && d?.base_price_is_low_tariff === !0) return e ? "Zum günstigsten Preis, auch in Standardzeiten" : "At the lowest rate, including standard periods";
			if (a.windows.some((e) => !Gc(e.start) || !Gc(e.end))) return null;
			let p = a.windows.filter((e) => l ? e.price_ct_kwh < c : f !== null && Math.abs(e.price_ct_kwh - f * 100) < 1e-7).map((e) => `${Gc(e.start)}–${Gc(e.end)}`);
			return p.length ? p.join(" · ") : l ? e ? "Kein Fenster unter dem Standardpreis" : "No period below the standard price" : null;
		});
		return (t, n) => (W(), G("section", {
			class: "rule-preview",
			"aria-live": "polite",
			"aria-label": r.value ? "Vorschau der Laderegel" : "Charging rule preview"
		}, [
			d.value ? (W(), G("div", _f, [q("span", null, I(e.method === "absolute" ? r.value ? "Ladepreis" : "Charging price" : s.value ? r.value ? "Zeitbudget" : "Charging time budget" : e.storage?.use_efficiency && e.storage.only_profitable ? r.value ? "Vor der Rentabilitätsprüfung" : "Before the profitability check" : r.value ? "Mögliche Ladezeiten" : "Eligible charging periods"), 1), q("strong", null, I(d.value), 1)])) : !s.value && e.method !== "fixed_time" ? (W(), G("p", vf, I(r.value ? "Tarifzeiten derzeit nicht verfügbar." : "Tariff periods currently unavailable."), 1)) : X("", !0),
			e.storage?.use_efficiency && e.storage.only_profitable ? (W(), G("p", yf, I(r.value ? "Die Automatik lädt nur, wenn der Preis nach Speicherverlusten unter dem Standardpreis liegt." : "Charging requires a price below the standard rate after storage losses."), 1)) : X("", !0),
			c.value !== null && l.value !== null ? (W(), G(U, { key: 3 }, [
				o.value === null ? X("", !0) : (W(), G("div", bf, [
					q("div", {
						class: "rule-soc",
						style: oe({ width: o.value + "%" })
					}, null, 4),
					q("div", {
						class: "rule-grid",
						style: oe({ width: Math.max(0, l.value - o.value) + "%" })
					}, null, 4),
					u.value && u.value > 0 ? (W(), G("div", {
						key: 0,
						class: "rule-solar",
						style: oe({ width: u.value + "%" })
					}, null, 4)) : X("", !0)
				])),
				q("div", xf, [
					q("span", null, [n[0] ||= q("i", { class: "rule-soc" }, null, -1), Y(I(r.value ? "Jetzt" : "Now") + " " + I(o.value === null ? "—" : i(o.value) + " %"), 1)]),
					q("span", null, [n[1] ||= q("i", { class: "rule-grid" }, null, -1), Y(I(s.value ? r.value ? "Netz & Solar" : "Grid & solar" : r.value ? "Netz bis" : "Grid up to") + " " + I(i(l.value)) + " %", 1)]),
					s.value ? X("", !0) : (W(), G("span", Sf, [n[2] ||= q("i", { class: "rule-solar" }, null, -1), Y(I(r.value ? "Gesamt bis" : "Overall up to") + " " + I(i(c.value)) + " %", 1)]))
				]),
				s.value ? (W(), G("p", Cf, I(r.value ? "Die Ladegrenze gilt gemeinsam für Netz und Solar." : "Grid and solar charging share the same limit."), 1)) : u.value !== null && u.value > 0 && o.value !== null ? (W(), G("p", wf, I(r.value ? `${i(u.value)} Prozentpunkte bleiben für Solarstrom.` : `${i(u.value)} percentage points remain for solar power.`), 1)) : X("", !0),
				o.value === null ? (W(), G("p", Tf, I(r.value ? "Aktueller Ladestand unbekannt." : "Current battery level unknown."), 1)) : o.value > c.value ? (W(), G("p", Ef, I(r.value ? "Der Ladestand liegt bereits über der Gesamtgrenze." : "The battery level already exceeds the overall limit."), 1)) : o.value >= l.value ? (W(), G("p", Df, I(r.value ? "Das Ladeziel ist bereits erreicht." : "The charge target has already been reached."), 1)) : e.method === "fixed" && o.value !== null && e.values.timed_charge_min_soc != null && o.value > 0 && o.value >= e.values.timed_charge_min_soc ? (W(), G("p", Of, I(r.value ? "Der Ladestand ist noch nicht unter die Startschwelle gefallen." : "The battery level is still at or above the start threshold."), 1)) : X("", !0),
				!s.value && e.values.timed_charge_max_soc != null && e.values.timed_charge_max_soc > c.value ? (W(), G("p", kf, I(r.value ? "Die Gesamtgrenze begrenzt auch das Netzladeziel." : "The overall limit also caps the grid target."), 1)) : X("", !0)
			], 64)) : (W(), G("p", Af, I(r.value ? "Ladegrenzen unvollständig." : "Charge limits incomplete."), 1)),
			e.empty ? (W(), G("p", jf, I(r.value ? "Kein Monat aktiv. Die Netzladung bleibt ganzjährig aus." : "No months selected. Grid charging remains off all year."), 1)) : e.automatic === !1 ? (W(), G("p", Mf, I(r.value ? "Netzautomatik aus. Die Gesamtgrenze gilt weiter für Solarstrom." : "Grid automation is off. The overall limit still applies to solar."), 1)) : X("", !0)
		], 8, gf));
	}
}), [["styles", [".rule-preview{background:var(--rule-tint);overflow-wrap:anywhere;border-radius:14px;gap:10px;padding:16px;font-size:14px;line-height:1.45;display:grid}.rule-preview p{margin:0}.rule-timing{gap:2px;display:grid}.rule-timing strong{color:var(--sax-green);font-size:18px}.rule-bar{background:var(--sax-border);border-radius:20px;height:13px;display:flex;overflow:hidden}.rule-soc{background:#00645e}.rule-grid{background:#29bb8b}.rule-solar{background:repeating-linear-gradient(120deg,#ffdf94 0 4px,#cd8f27 4px 6px)}.rule-legend{flex-wrap:wrap;gap:6px 16px;font-size:13px;display:flex}.rule-legend span{align-items:center;gap:6px;display:inline-flex}.rule-legend i{border-radius:3px;width:10px;height:10px}"]]]);
//#endregion
//#region src/charging-months.ts
function Pf(e) {
	let t = Array.from({ length: 12 }, (e, t) => `timed_charge_month_${t + 1}`);
	return {
		monthKeys: t,
		monthSummary: Z(() => {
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
var Ff = ["disabled"], If = { class: "rule-presets" }, Lf = [
	"disabled",
	"aria-pressed",
	"onClick"
], Rf = { class: "rule-calendar" }, zf = [
	"checked",
	"indeterminate",
	"disabled",
	"onChange"
], Bf = {
	key: 0,
	role: "status"
}, Vf = /*#__PURE__*/ wo(/* @__PURE__ */ V({
	__name: "ChargingRuleMonths",
	props: { disabled: { type: Boolean } },
	emits: ["edit"],
	setup(e, { expose: t, emit: n }) {
		let r = Fn(bs), i = n, { monthKeys: a } = Pf(r), o = Z(() => r?.language.value === "de"), s = /* @__PURE__ */ L({}), c = Z(() => {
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
		}), l = Z(() => c.value.every((e) => e.known)), u = Z(() => l.value && c.value.every((e) => !e.selected)), d = Z(() => {
			let e = c.value.filter((e) => e.selected).length;
			return l.value ? e === 12 ? o.value ? "Ganzjährig" : "All year" : o.value ? `${e} von 12 Monaten` : `${e} of 12 months` : o.value ? "Monate unvollständig" : "Months incomplete";
		}), f = Z(() => [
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
		}), (t, n) => (W(), G("fieldset", {
			class: "month-selection rule-months",
			disabled: e.disabled
		}, [
			q("legend", null, I(o.value ? "Aktive Monate" : "Active months"), 1),
			q("div", If, [(W(!0), G(U, null, H(f.value, (e) => (W(), G("button", {
				key: e.label,
				type: "button",
				disabled: !c.value.every((e) => e.writable),
				"aria-pressed": l.value && c.value.every((t) => t.selected === e.test(Number(t.id))),
				onClick: (t) => c.value.forEach((t) => p(t.id, e.test(Number(t.id))))
			}, I(e.label), 9, Lf))), 128))]),
			q("div", Rf, [(W(!0), G(U, null, H(c.value, (t) => (W(), G("label", { key: t.id }, [q("input", {
				type: "checkbox",
				role: "switch",
				checked: t.selected && t.known,
				indeterminate: !t.known,
				disabled: e.disabled || !t.writable,
				onChange: (e) => p(t.id, e.target.checked)
			}, null, 40, zf), Y(" " + I(t.name), 1)]))), 128))]),
			l.value ? X("", !0) : (W(), G("p", Bf, I(o.value ? "Unbekannte Monate bleiben unverändert." : "Unknown months remain unchanged."), 1))
		], 8, Ff));
	}
}), [["styles", [".rule-months.month-selection{border:0;min-width:0;margin:0;padding:0;display:block}.rule-months legend{padding:0;font-weight:600}.rule-presets,.rule-calendar{grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-block:10px;display:grid}.rule-presets button,.rule-calendar label{border:1px solid var(--sax-border);cursor:pointer;border-radius:9px;justify-content:center;align-items:center;gap:5px;min-height:44px;margin:0;padding:2px;font-size:14px;display:flex}.rule-presets button[aria-pressed=true]{background:var(--rule-tint);color:var(--sax-green);border-color:var(--sax-green)}.rule-calendar label:has(:checked){background:var(--rule-tint);color:var(--sax-green);border-color:var(--sax-green)}.rule-calendar input{accent-color:var(--sax-green);flex:none;width:22px;height:22px;margin:0}@container sax-content (width>=650px){.rule-calendar{grid-template-columns:repeat(6,minmax(0,1fr))}}"]]]), Hf = {
	key: 0,
	class: "electricity-muted"
}, Uf = ["id", "role"], Wf = [
	"value",
	"disabled",
	"aria-invalid",
	"aria-describedby"
], Gf = ["id"], Kf = /*#__PURE__*/ wo(/* @__PURE__ */ V({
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
		let r = e, i = n, a = Fn(bs), o = Z(() => a?.language.value === "de"), s = Kn(), c = /* @__PURE__ */ L(), l = /* @__PURE__ */ L(), u = Z(() => a?.tariff.value?.profiles?.[r.dynamic ? "dynamic" : "time_of_use"]), d = Z(() => a?.tariff.value?.internal_pv), f = /* @__PURE__ */ L(), p = /* @__PURE__ */ L(), m = Z(() => f.value === void 0 ? u.value?.pv_sensor : f.value), h = Z(() => a?.tariff.value?.profiles?.dynamic.pv_factor), g = /* @__PURE__ */ L(null);
		function _() {
			g.value = null, i("edit");
		}
		function v() {
			g.value = null, f.value = void 0, p.value = void 0;
		}
		function y(e) {
			return g.value = e, i("reveal"), bn(() => (e === "source" ? c.value?.querySelector("select") : l.value)?.focus()), null;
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
		}), (t, n) => (W(), G("div", {
			class: "rule-solar-source",
			ref_key: "root",
			ref: c
		}, [
			d.value ? (W(), G("p", Hf, I(o.value ? "Die interne PV-Prognose ist aktiv. Die Quelle kannst du im Reiter „PV-Prognose“ wechseln." : "The internal PV forecast is active. Change the source in the PV forecast tab."), 1)) : (W(), K(pu, {
				key: 1,
				hass: e.hass,
				"model-value": m.value ?? null,
				label: e.dynamic ? o.value ? "PV-Ertrag morgen (kWh oder Wh)" : "Solar energy tomorrow (kWh or Wh)" : o.value ? "PV-Prognose für den Solarstart" : "Forecast for the start of solar production",
				name: "rule_pv_sensor",
				disabled: e.disabled,
				invalid: g.value === "source",
				"described-by": R(s),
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
			d.value ? X("", !0) : (W(), G("p", {
				key: 2,
				id: R(s),
				class: F(g.value === "source" ? "electricity-error" : "electricity-muted"),
				role: g.value === "source" ? "alert" : void 0
			}, I(g.value === "source" || !e.dynamic && !m.value ? o.value ? "PV-Prognose fehlt. Wähle hier eine externe Quelle oder richte die interne Prognose im Reiter „PV-Prognose“ ein." : "Solar forecast missing. Choose an external source here or set up the internal forecast in the PV forecast tab." : e.dynamic ? m.value ? o.value ? "Die Planung zieht den gewählten Anteil des morgigen Ertrags vom Bedarf ab." : "The plan deducts the selected share of tomorrow’s solar yield from demand." : o.value ? "Ohne Prognose wird kein Solarertrag abgezogen." : "Without a forecast, no solar yield is deducted." : o.value ? "Verwende die Zeitreihe der PV-Leistung aus pv_forecast." : "Use the power forecast time series from pv_forecast."), 11, Uf)),
			e.dynamic && (d.value || m.value) ? (W(), G(U, { key: 3 }, [q("label", null, [Y(I(o.value ? "Anrechenbarer PV-Anteil (%)" : "PV share to account for (%)") + " ", 1), q("input", {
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
				"aria-describedby": g.value === "share" ? R(s) + "-share" : d.value ? void 0 : R(s),
				onInput: n[1] ||= (e) => {
					p.value = e.target.value, _();
				},
				onKeydown: n[2] ||= po(uo((e) => i("apply"), ["prevent"]), ["enter"])
			}, null, 40, Wf)]), g.value === "share" ? (W(), G("p", {
				key: 0,
				id: R(s) + "-share",
				role: "alert",
				class: "electricity-error"
			}, I(o.value ? "Gib einen ganzen PV-Anteil von 0 bis 100 % ein." : "Enter a whole solar share from 0 to 100%."), 9, Gf)) : X("", !0)], 64)) : X("", !0)
		], 512));
	}
}), [["styles", [".rule-solar-source{gap:6px;min-width:0;font-size:14px;display:grid}.rule-solar-source label{gap:6px;font-weight:500;display:grid}.rule-solar-source input{border:1px solid var(--sax-border);background:var(--sax-surface);max-width:100%;min-height:44px;font:inherit;color:inherit;border-radius:8px;padding:8px}"]]]), qf = ["disabled"], Jf = ["checked"], Yf = { key: 0 }, Xf = ["aria-invalid"], Zf = {
	key: 1,
	role: "alert"
}, Qf = ["disabled"], $f = /*#__PURE__*/ wo(/* @__PURE__ */ V({
	__name: "StorageEfficiencyFields",
	props: { disabled: { type: Boolean } },
	emits: ["apply", "edit"],
	setup(e, { expose: t, emit: n }) {
		let r = n, i = Fn(bs), a = Z(() => i?.language.value === "de"), o = {
			use_efficiency: !1,
			efficiency_percent: 88,
			only_profitable: !1
		}, s = Z(() => {
			let e = i?.tariff.value?.storage_charging ?? o;
			return !e.use_efficiency && e.only_profitable ? {
				...e,
				only_profitable: !1
			} : e;
		}), c = /* @__PURE__ */ L({ ...s.value }), l = /* @__PURE__ */ L(!1), u = /* @__PURE__ */ L(), d = /* @__PURE__ */ L(!1);
		function f() {
			l.value = !1, d.value = !1, c.value = { ...s.value };
		}
		B(s, () => {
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
		}), (t, n) => (W(), G("fieldset", {
			class: "tou-storage-settings",
			disabled: e.disabled,
			onInput: p,
			onChange: p
		}, [
			q("legend", null, I(a.value ? "Speicherverluste" : "Storage losses"), 1),
			q("label", null, [q("input", {
				type: "checkbox",
				checked: c.value.use_efficiency,
				onChange: m
			}, null, 40, Jf), Y(I(a.value ? "Speicherwirkungsgrad berücksichtigen" : "Use storage efficiency"), 1)]),
			c.value.use_efficiency ? (W(), G("label", Yf, [Y(I(a.value ? "Wirkungsgrad des Speichers (%)" : "Storage efficiency (%)") + " ", 1), z(q("input", {
				type: "number",
				ref_key: "efficiencyInput",
				ref: u,
				"onUpdate:modelValue": n[0] ||= (e) => c.value.efficiency_percent = e,
				min: "1",
				max: "100",
				step: "any",
				"aria-invalid": d.value || void 0,
				onKeydown: n[1] ||= po(uo((e) => r("apply"), ["prevent"]), ["enter"])
			}, null, 40, Xf), [[
				$a,
				c.value.efficiency_percent,
				void 0,
				{ number: !0 }
			]])])) : X("", !0),
			d.value ? (W(), G("p", Zf, I(a.value ? "Bitte einen Wirkungsgrad zwischen 1 und 100 % eingeben." : "Enter an efficiency between 1 and 100%."), 1)) : X("", !0),
			q("label", null, [z(q("input", {
				type: "checkbox",
				disabled: !c.value.use_efficiency,
				"onUpdate:modelValue": n[2] ||= (e) => c.value.only_profitable = e
			}, null, 8, Qf), [[eo, c.value.only_profitable]]), Y(I(a.value ? "Nur wenn rentabel" : "Only when profitable"), 1)])
		], 40, qf));
	}
}), [["styles", [".tou-storage-settings{border:0;margin:8px 0 16px;padding:0}.tou-storage-settings legend{font-weight:600}.tou-storage-settings label{align-items:center;gap:8px;min-height:44px;display:flex}.tou-storage-settings input[type=checkbox]{width:22px;height:22px;accent-color:var(--sax-green);flex:none;margin:0}.tou-storage-settings input[type=number]{width:6em;font:inherit;color:inherit;border:1px solid var(--sax-border);background:var(--sax-surface);border-radius:8px;min-height:44px;padding:6px}"]]]), ep = ["aria-busy"], tp = { class: "rule-columns" }, np = ["aria-label", "aria-busy"], rp = [
	"data-method",
	"data-strategy",
	"aria-pressed",
	"disabled",
	"onClick"
], ip = { "aria-hidden": "true" }, ap = { class: "rule-values" }, op = {
	key: 0,
	class: "rule-explanation"
}, sp = ["aria-expanded"], cp = {
	key: 5,
	class: "rule-advanced"
}, lp = ["aria-expanded", "aria-controls"], up = ["id"], dp = {
	key: 0,
	class: "electricity-muted"
}, fp = { class: "rule-footer" }, pp = { class: "status-switch" }, mp = [
	"checked",
	"indeterminate",
	"disabled"
], hp = {
	key: 1,
	class: "electricity-error",
	role: "alert"
}, gp = {
	key: 2,
	role: "status",
	"aria-live": "polite"
}, _p = /*#__PURE__*/ wo(/* @__PURE__ */ V({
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
		let r = e, i = n, a = Fn(bs), o = Z(() => a?.tariff.value), s = Z(() => a?.language.value === "de"), c = Z(() => r.tariffType === "time_of_use"), l = Z(() => Qd(s.value, o.value?.base_price_ct_kwh)), u = /* @__PURE__ */ L(), d = /* @__PURE__ */ L(), f = /* @__PURE__ */ L(), p = /* @__PURE__ */ L(), m = /* @__PURE__ */ L(), h = /* @__PURE__ */ L(!1), g = /* @__PURE__ */ L(!1), _ = Kn(), v = /* @__PURE__ */ L(), y = /* @__PURE__ */ L(), b = Z(() => y.value ?? r.selected), x = Z(() => b.value === "fixed_time"), S = Z(() => c.value || x.value), C = /* @__PURE__ */ L(S.value);
		B(S, (e) => {
			e && (C.value = !0);
		});
		let w = /* @__PURE__ */ L(), T = Z(() => w.value ?? r.automatic), E = /* @__PURE__ */ L(), D = Z(() => {
			let e = o.value?.fixed_time_charging;
			return E.value ?? Gc(e?.start ?? void 0) ?? (e?.enabled ? "" : "02:00");
		}), O = /* @__PURE__ */ L(!1), k = Z(() => O.value || !!u.value?.pending || !!r.control?.pending), A = /* @__PURE__ */ L(null), j = Z(() => !!a?.connected.value && a.ready.value && o.value?.can_configure === !0), M = (e) => {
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
		let te = Z(() => {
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
		}), ne = Z(() => {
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
			if (A.value = null, e === "fixed_time" && (E.value = Uc(d.value?.value() ?? D.value), Wc(D.value) === null)) return A.value = "invalid", d.value?.focus(), !1;
			let n = u.value?.prepare() ?? null;
			if (!n) return !1;
			let i = f.value?.prepare();
			if (i === null) return h.value = !0, await bn(), f.value?.focus(), !1;
			let s = S.value ? p.value?.prepare() : void 0;
			if (s === null) return h.value = !0, A.value = "months", !1;
			let l = s && Object.keys(s).length > 0, g = w.value !== void 0 && w.value !== r.automatic, _ = e !== r.selected || x.value && Wc(D.value) !== Wc(t.fixed_time_charging?.start ?? ""), y = Object.keys(n).length > 0, C = e === "smart" || e === "bridge" ? m.value?.prepare(e !== r.selected) : void 0;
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
		}), (t, n) => (W(), G("div", {
			class: F(["rule-editor", c.value ? "tou-charging-editor" : "dynamic-charging-editor"]),
			"aria-busy": k.value
		}, [
			q("div", tp, [q("section", null, [q("h3", null, I(s.value ? "Wann laden?" : "When to charge?"), 1), q("div", {
				class: F(["rule-choices", c.value ? "tou-charging-methods" : "dynamic-charging-methods"]),
				role: "group",
				"aria-label": s.value ? "Ladeart" : "Charging method",
				"aria-busy": k.value
			}, [(W(!0), G(U, null, H(c.value ? R(Xd) : R(Yd), (e) => (W(), G("button", {
				key: e,
				type: "button",
				"data-method": c.value ? e : void 0,
				"data-strategy": c.value ? void 0 : e,
				"aria-pressed": b.value === e,
				disabled: !M(e),
				onClick: (t) => ee(e)
			}, [
				J(Q, { name: R(Zd)[e] }, null, 8, ["name"]),
				q("span", null, [q("strong", null, I(l.value[e][0]), 1), q("small", null, I(l.value[e][1]), 1)]),
				q("i", ip, I(b.value === e ? "✓" : ""), 1)
			], 8, rp))), 128))], 10, np)]), q("section", ap, [
				q("h3", null, I(x.value ? s.value ? "Zeit & Ladeziele" : "Time & targets" : c.value ? s.value ? "Wie viel laden?" : "How much to charge?" : b.value === "off" ? s.value ? "Preisstrategie aus" : "Price strategy off" : s.value ? "Preis & Ladegrenze" : "Price & charge limit"), 1),
				b.value && !x.value ? (W(), G("p", op, I(l.value[b.value][2]), 1)) : X("", !0),
				x.value ? (W(), K(hf, {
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
				])) : X("", !0),
				c.value ? z((W(), K(Kf, {
					key: 2,
					ref_key: "solar",
					ref: m,
					hass: e.hass,
					disabled: k.value || !j.value,
					dynamic: !1,
					onEdit: N
				}, null, 8, ["hass", "disabled"])), [[pa, b.value === "bridge"]]) : X("", !0),
				q("div", {
					class: F(c.value ? "tou-charging-limits" : "dynamic-charging-limits"),
					onInput: N
				}, [J(df, {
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
					"before-extra": Mn(() => [q("button", {
						type: "button",
						class: "rule-expand",
						"aria-expanded": g.value,
						onClick: n[2] ||= (e) => g.value = !g.value
					}, [
						J(Q, { name: "savings" }),
						Y(" " + I(s.value ? "Weitere Einstellungen" : "More settings") + " ", 1),
						q("small", null, I(b.value === "smart" ? s.value ? "PV & Speicher" : "Solar & battery" : s.value ? "Speicher schonen" : "Preserve energy"), 1),
						J(Q, { name: "next" })
					], 8, sp)]),
					_: 1
				}, 8, [
					"fields",
					"soc-threshold-applies",
					"check-start-on-apply",
					"disabled",
					"expanded"
				])], 34),
				c.value ? X("", !0) : z((W(), K(Kf, {
					key: 3,
					ref_key: "solar",
					ref: m,
					hass: e.hass,
					disabled: k.value || !j.value,
					dynamic: "",
					onReveal: n[5] ||= (e) => g.value = !0,
					onEdit: N,
					onApply: n[6] ||= (e) => i("apply")
				}, null, 8, ["hass", "disabled"])), [[pa, b.value === "smart" && g.value]]),
				b.value && b.value !== "off" ? (W(), K(Nf, {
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
				])) : X("", !0),
				C.value ? z((W(), G("div", cp, [q("button", {
					type: "button",
					class: "rule-expand",
					"aria-expanded": h.value,
					"aria-controls": R(_),
					onClick: n[7] ||= (e) => h.value = !h.value
				}, [
					J(Q, { name: "calendar" }),
					Y(" " + I(c.value ? s.value ? "Monate & Wirkungsgrad" : "Months & efficiency" : s.value ? "Aktive Monate" : "Active months") + " ", 1),
					q("small", null, I(p.value?.summary), 1),
					J(Q, { name: "next" })
				], 8, lp), z(q("div", {
					id: R(_),
					class: "rule-details"
				}, [J(Vf, {
					ref_key: "months",
					ref: p,
					disabled: k.value || !j.value,
					onEdit: N
				}, null, 8, ["disabled"]), c.value ? (W(), K($f, {
					key: 0,
					ref_key: "storage",
					ref: f,
					disabled: k.value || !j.value,
					onEdit: N,
					onApply: n[8] ||= (e) => i("apply")
				}, null, 8, ["disabled"])) : X("", !0)], 8, up), [[pa, h.value]])], 512)), [[pa, S.value]]) : X("", !0)
			])]),
			e.control?.canControl && !j.value ? (W(), G("p", dp, I(s.value ? "Für die gemeinsame Übernahme, Quellen, Automatik und Monate brauchst du Administratorrechte." : "Administrator access is required for combined changes, sources, automation and months."), 1)) : X("", !0),
			q("div", fp, [q("label", pp, [q("input", {
				type: "checkbox",
				role: "switch",
				checked: T.value === !0,
				indeterminate: T.value == null,
				disabled: k.value || !j.value || T.value == null,
				onChange: n[9] ||= (e) => {
					N(), w.value = e.target.checked;
				}
			}, null, 40, mp), Y(" " + I(s.value ? "Netzautomatik" : "Grid automation"), 1)]), q("span", null, I(s.value ? "Änderungen gelten erst nach dem Übernehmen." : "Changes take effect only when applied."), 1)]),
			ne.value ? (W(), G("p", hp, I(ne.value), 1)) : X("", !0),
			O.value ? (W(), G("p", gp, I(s.value ? "Laderegel wird übernommen …" : "Applying charging rule …"), 1)) : X("", !0)
		], 10, ep));
	}
}), [["styles", [".rule-editor{--rule-tint:color-mix(in srgb, var(--sax-green) 7%, var(--sax-surface));color:var(--primary-text-color)}.rule-draft-tag{color:var(--sax-green);margin:7px 0 0;font-size:14px;font-weight:550;display:block}.rule-columns{grid-template-columns:minmax(0,1fr);gap:22px;display:grid}.rule-columns section{min-width:0}.rule-values{flex-direction:column;gap:14px;display:flex}.rule-editor .rule-columns h3{letter-spacing:-.3px;margin:0;font-size:20px}.rule-editor .rule-columns p{margin:0;line-height:1.45}.rule-choices{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:14px;display:grid}.rule-choices button[aria-pressed]{text-align:left;border:1px solid var(--sax-border);min-width:0;min-height:74px;color:inherit;overflow-wrap:anywhere;-webkit-hyphens:manual;hyphens:manual;border-radius:14px;grid-template-columns:1fr auto;align-content:start;align-items:center;gap:7px;padding:12px;line-height:1.35;display:grid}.rule-choices button svg,.rule-editor .rule-expand svg{color:var(--sax-green)}.rule-choices button span{grid-area:2/1/auto/-1}.rule-choices button strong,.rule-choices button small{display:block}.rule-choices button small,.rule-expand small,.rule-explanation,.rule-footer span{color:var(--sax-muted);font-size:14px}.rule-choices small{margin-top:3px}.rule-choices button i{border:1px solid var(--sax-border);border-radius:50%;place-content:center;width:20px;height:20px;font-size:14px;font-style:normal;display:grid}.rule-choices button[aria-pressed=true]{border-color:var(--sax-green);box-shadow:inset 0 0 0 1px var(--sax-green);background:var(--rule-tint)}.rule-choices [aria-pressed=true] i{background:var(--sax-green);color:var(--sax-surface);border-color:#0000}.rule-editor :is(button,input):focus-visible{outline:3px solid var(--primary-color);outline-offset:3px}.rule-choices button:not(:disabled):hover{border-color:var(--sax-green)}.rule-editor .charging-number-fields{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;display:grid}.rule-editor .charging-number-fields>.entity-control{min-width:0;box-shadow:none;background:0 0;border:0;flex-flow:column;align-items:stretch;gap:6px;padding:0;display:flex}.rule-editor .entity-control__description{flex:1 0 auto;min-width:0}.rule-editor .entity-control__input input[type=number]{box-sizing:border-box;background:var(--sax-surface);border-color:var(--sax-border);border-radius:10px;width:100%;font-size:18px;font-weight:550}.rule-editor .entity-control__feedback:empty{display:none}.rule-editor .entity-control__name{font-size:14px;line-height:1.3}.rule-editor .entity-control__value{font-size:13px}.rule-editor .entity-control__value[id$=-value]:not([hidden]):before{content:\"Bisher · \"}.rule-editor:lang(en) .entity-control__value[id$=-value]:not([hidden]):before{content:\"Saved · \"}.rule-editor .charging-number-fields>:is(.rule-expand,.rule-solar-source,[data-field=price_charge_neutral_price]){grid-column:1/-1}.rule-editor .fixed-time-charging-input{grid-template-columns:minmax(0,1fr) auto;align-items:center;margin:0}.rule-editor .fixed-time-charging-input p{grid-column:1/-1;font-size:14px}.rule-editor .rule-expand{text-align:left;border:0;border-block-start:1px solid var(--sax-border);width:100%;min-width:0;color:inherit;border-radius:0;align-items:center;gap:8px;padding:10px 0;font-weight:550;display:flex}.rule-expand small{margin-inline-start:auto;font-weight:400}.rule-expand[aria-expanded=true] svg:last-child{transform:rotate(90deg)}.rule-editor .rule-warning{border-inline-start:3px solid #d59a38;padding-inline-start:12px}.rule-footer{border-top:1px solid var(--sax-border);flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px 18px;margin-top:16px;padding-top:14px;display:flex}.rule-footer .status-switch{min-height:44px}@container sax-content (width>=760px){.rule-columns{grid-template-columns:minmax(0,.85fr) minmax(0,1.45fr);gap:clamp(22px,3cqw,42px)}.rule-choices{grid-template-columns:minmax(0,1fr)}.rule-choices button[aria-pressed]{grid-template-columns:auto minmax(0,1fr) auto;align-content:center;gap:12px;padding:14px}.rule-choices button span{grid-area:1/2}.rule-choices button[data-strategy=off]{min-height:54px}.rule-choices button[data-strategy=off] small{display:none}.rule-editor .charging-number-fields:has(>[data-field=timed_charge_min_soc]){grid-template-columns:repeat(3,minmax(0,1fr))}}@container sax-content (width<=759px){.rule-choices button[data-strategy=off]{grid-column:1/-1;grid-template-columns:auto 1fr auto;min-height:46px}.rule-choices button[data-strategy=off] span{grid-area:1/2}.rule-choices button[data-strategy=off] small{display:none}.rule-editor .rule-expand small{font-size:12px}.rule-editor .charging-number-fields:has(>[data-field=timed_charge_min_soc]) [data-field=max_soc]{grid-column:1/-1}.electricity-rules .editor-actions{flex-wrap:wrap}}"]]]), vp = { class: "dynamic-charging-settings" }, yp = { class: "dynamic-charging-summary" }, bp = { class: "electricity-summary-rows" }, xp = { key: 0 }, Sp = {
	key: 0,
	class: "electricity-targets"
}, Cp = { class: "electricity-target" }, wp = { class: "electricity-target" }, Tp = {
	key: 1,
	class: "electricity-summary-rows fixed-time-month-summary"
}, Ep = {
	key: 0,
	class: "electricity-muted dynamic-charging-neutral-summary"
}, Dp = {
	key: 1,
	class: "electricity-error",
	role: "alert"
}, Op = {
	key: 2,
	role: "status",
	"aria-live": "polite"
}, kp = /* @__PURE__ */ V({
	__name: "DynamicChargingSettings",
	props: {
		editing: { type: Boolean },
		hass: { type: Object },
		automatic: { type: [Boolean, null] }
	},
	emits: ["apply"],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, a = Fn(bs), { visited: o, controls: s } = Jd(() => r.editing);
		t(s);
		let { monthSummary: c } = Pf(a), l = Z(() => a?.language.value === "de"), u = Z(() => a?.tariff.value?.fixed_time_charging), d = Z(() => Qd(l.value, a?.tariff.value?.base_price_ct_kwh)), f = Z(() => l.value ? {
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
		}), p = Z(() => a?.entity("select", "price_charge_strategy")), m = [
			"smart",
			"relative",
			"absolute",
			"off"
		], h = Z(() => {
			if (u.value?.enabled && a?.connected.value) return "fixed_time";
			let e = p.value?.state?.state;
			return p.value?.available && m.includes(e) ? e : null;
		}), g = Z(() => a?.connected.value ? p.value?.available ? p.value.metadata.can_control ? p.value.pending ? f.value.pending : "" : f.value.readonly : f.value.unavailable : f.value.disconnected), _ = Z(() => a?.entity("number", "max_soc")), v = Z(() => a?.entity("number", "timed_charge_max_soc")), y = Z(() => a?.entity("number", h.value === "absolute" ? "price_charge_max_price" : "price_charge_hours")), b = Z(() => {
			let e = a?.entity("number", "price_charge_neutral_price"), t = a?.entity("number", "price_charge_max_price"), n = $(e?.state?.state), r = $(t?.state?.state);
			return !e?.available || n === null || h.value === "absolute" && (!t?.available || r === null) ? f.value.neutralUnavailable : h.value === "absolute" && r !== null && n <= r ? f.value.neutralInactive : `${f.value.neutralSummary} ${e.displayValue}${h.value === "absolute" ? ` ${f.value.neutralBand}` : ""}.`;
		});
		return (t, n) => (W(), G("div", vp, [
			z(q("div", yp, [
				q("dl", bp, [q("div", null, [q("dt", null, I(f.value.saved), 1), q("dd", null, I(h.value ? d.value[h.value][0] : f.value.unavailable), 1)]), h.value === "fixed_time" && e.automatic !== !0 ? (W(), G("div", xp, [q("dt", null, I(l.value ? "Täglicher Ladestart" : "Daily charging start"), 1), q("dd", null, I(R(Gc)(u.value?.start ?? void 0) ?? "—"), 1)])) : X("", !0)]),
				h.value && h.value !== "off" ? (W(), G("div", Sp, [q("div", Cp, [q("span", null, I(h.value === "fixed_time" ? f.value.targetSummary : l.value ? "Netz und Solar" : "Grid and solar"), 1), q("strong", null, I(h.value === "fixed_time" ? v.value?.available ? v.value.displayValue : "—" : _.value?.available ? _.value.displayValue : "—"), 1)]), q("div", wp, [q("span", null, I(h.value === "fixed_time" ? f.value.globalSummary : h.value === "absolute" ? f.value.price.replace(" (ct/kWh)", "") : f.value.hours), 1), q("strong", null, I(h.value === "fixed_time" ? _.value?.available ? _.value.displayValue : "—" : y.value?.available ? y.value.displayValue : "—"), 1)])])) : X("", !0),
				h.value === "fixed_time" ? (W(), G("dl", Tp, [q("div", null, [q("dt", null, I(f.value.months), 1), q("dd", null, I(R(c)), 1)])])) : X("", !0)
			], 512), [[pa, !e.editing]]),
			!e.editing && h.value && h.value !== "off" && h.value !== "fixed_time" ? (W(), G("p", Ep, I(b.value), 1)) : X("", !0),
			p.value?.error ? (W(), G("p", Dp, I(p.value.error), 1)) : g.value ? (W(), G("p", Op, I(g.value), 1)) : X("", !0),
			R(o) ? z((W(), K(_p, {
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
			])), [[pa, e.editing]]) : X("", !0)
		]));
	}
}), Ap = { class: "tou-charging-settings" }, jp = { class: "tou-charging-summary" }, Mp = { class: "electricity-summary-rows" }, Np = { key: 0 }, Pp = {
	key: 0,
	class: "electricity-target tou-charging-threshold"
}, Fp = { class: "electricity-target tou-charging-target" }, Ip = { class: "electricity-target tou-charging-global" }, Lp = {
	key: 1,
	class: "electricity-summary-rows"
}, Rp = { class: "electricity-summary-rows tou-charging-month-summary" }, zp = { key: 0 }, Bp = { key: 0 }, Vp = { class: "tou-charging-feedback" }, Hp = {
	key: 0,
	class: "electricity-error",
	role: "alert"
}, Up = {
	key: 1,
	role: "status",
	"aria-live": "polite"
}, Wp = /*#__PURE__*/ wo(/* @__PURE__ */ V({
	__name: "TimeOfUseChargingSettings",
	props: {
		editing: { type: Boolean },
		hass: { type: Object },
		automatic: { type: [Boolean, null] }
	},
	emits: ["apply"],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, a = Fn(bs), { visited: o, controls: s } = Jd(() => r.editing);
		t(s);
		let { monthSummary: c } = Pf(a), l = Z(() => a?.language.value === "de"), u = Z(() => a?.tariff.value?.storage_charging), d = Z(() => a?.tariff.value?.fixed_time_charging), f = Z(() => Qd(l.value, a?.tariff.value?.base_price_ct_kwh)), p = Z(() => l.value ? {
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
		}), m = Z(() => a?.entity("switch", "bridge_charge_enabled")), h = Z(() => d.value?.enabled && a?.connected.value ? "fixed_time" : a?.connected.value && a.tariff.value?.all_low_tariffs_enabled === !0 ? "all_low_tariffs" : m.value?.available ? m.value.state?.state === "off" ? "fixed" : m.value.state?.state === "on" ? "bridge" : null : null), g = Z(() => m.value?.pending ? p.value.pending : a?.connected.value ? h.value ? m.value?.metadata.can_control ? "" : p.value.readonly : p.value.unavailable : p.value.disconnected), _ = Z(() => a?.entity("number", "timed_charge_max_soc")), v = Z(() => a?.entity("number", "timed_charge_min_soc")), y = Z(() => a?.entity("number", "max_soc")), b = Z(() => a?.entity("number", "bridge_charge_min_energy_kwh")), x = Z(() => a?.entity("number", "bridge_charge_soc_buffer")), S = Z(() => h.value === "bridge" ? p.value.bridgeTarget.replace(" (%)", "") : p.value.target), C = Z(() => _.value?.available ? _.value.displayValue : p.value.valueUnavailable);
		return (t, n) => (W(), G("div", Ap, [
			z(q("div", jp, [
				q("dl", Mp, [q("div", null, [q("dt", null, I(p.value.saved), 1), q("dd", null, I(h.value ? f.value[h.value][0] : p.value.unavailable), 1)]), h.value === "fixed_time" && e.automatic !== !0 ? (W(), G("div", Np, [q("dt", null, I(l.value ? "Täglicher Ladestart" : "Daily charging start"), 1), q("dd", null, I(R(Gc)(d.value?.start ?? void 0) ?? "—"), 1)])) : X("", !0)]),
				h.value ? (W(), G("div", {
					key: 0,
					class: F(["electricity-targets tou-charging-soc-row", { "tou-charging-soc-row--bridge": h.value !== "fixed" }])
				}, [
					h.value === "fixed" ? (W(), G("div", Pp, [q("span", null, I(R($)(v.value?.state?.state) === 0 ? p.value.startAtZero : p.value.start), 1), q("strong", null, I(v.value?.available ? v.value.displayValue : p.value.valueUnavailable), 1)])) : X("", !0),
					q("div", Fp, [q("span", null, I(S.value), 1), q("strong", null, I(C.value), 1)]),
					q("div", Ip, [q("span", null, I(p.value.maxSoc), 1), q("strong", null, I(y.value?.available ? y.value.displayValue : p.value.valueUnavailable), 1)])
				], 2)) : X("", !0),
				h.value === "bridge" ? (W(), G("dl", Lp, [q("div", null, [q("dt", null, I(p.value.minimumEnergy), 1), q("dd", null, I(b.value?.available ? R($)(b.value.state?.state) === 0 ? p.value.noMinimum : b.value.displayValue : p.value.valueUnavailable), 1)]), q("div", null, [q("dt", null, I(p.value.socBuffer), 1), q("dd", null, I(x.value?.available ? x.value.displayValue : p.value.valueUnavailable), 1)])])) : X("", !0),
				q("dl", Rp, [q("div", null, [q("dt", null, I(p.value.months), 1), q("dd", null, I(R(c)), 1)]), u.value?.use_efficiency ? (W(), G("div", zp, [q("dt", null, I(l.value ? "Wirkungsgrad" : "Storage efficiency"), 1), q("dd", null, [Y(I(u.value.efficiency_percent.toLocaleString(l.value ? "de" : "en")) + " % ", 1), u.value.only_profitable ? (W(), G("span", Bp, " · " + I(l.value ? "Nur wenn rentabel" : "Only when profitable"), 1)) : X("", !0)])])) : X("", !0)])
			], 512), [[pa, !e.editing]]),
			q("div", Vp, [e.editing && m.value?.error ? (W(), G("p", Hp, I(m.value.error), 1)) : X("", !0), g.value ? (W(), G("p", Up, I(g.value), 1)) : X("", !0)]),
			R(o) ? z((W(), K(_p, {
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
			])), [[pa, e.editing]]) : X("", !0)
		]));
	}
}), [["styles", [".tou-charging-settings{min-width:0}.tou-charging-summary{overflow-wrap:anywhere;line-height:1.5}@container sax-content (width<=360px){.tou-charging-soc-row>.electricity-target{-webkit-hyphens:auto;hyphens:auto;padding-inline:6px}.tou-charging-settings:lang(de) .tou-charging-soc-row:not(.tou-charging-soc-row--bridge){grid-template-columns:minmax(0,1fr) minmax(0,1.2fr) minmax(0,.9fr)}}"]]]), Gp = { class: "electricity-tariff-view" }, Kp = {
	key: 0,
	class: "electricity-columns status-layout"
}, qp = {
	key: 0,
	class: "status-caption"
}, Jp = { class: "status-fact" }, Yp = {
	key: 0,
	class: "status-fact electricity-stored-price"
}, Xp = { class: "status-stack" }, Zp = { class: "sax-card electricity-card electricity-price-card" }, Qp = { class: "electricity-tariff-bar" }, $p = { class: "electricity-tariff-bar__row" }, em = { class: "electricity-active" }, tm = ["disabled", "aria-expanded"], nm = ["aria-busy"], rm = ["disabled"], im = { class: "electricity-sr-only" }, am = ["value"], om = {
	key: 0,
	role: "status"
}, sm = ["disabled"], cm = ["disabled"], lm = {
	key: 1,
	class: "electricity-operation-status",
	role: "status",
	"aria-live": "polite"
}, um = {
	key: 2,
	role: "alert",
	class: "electricity-error"
}, dm = ["disabled"], fm = {
	key: 4,
	role: "status"
}, pm = {
	key: 5,
	role: "status"
}, mm = {
	key: 6,
	role: "status"
}, hm = {
	key: 7,
	role: "status"
}, gm = ["aria-busy"], _m = { class: "card-heading" }, vm = ["disabled", "aria-expanded"], ym = ["disabled"], bm = {
	key: 0,
	class: "electricity-price-summary electricity-summary-rows"
}, xm = ["aria-busy"], Sm = ["id"], Cm = ["disabled"], wm = { class: "electricity-muted" }, Tm = { class: "electricity-fields" }, Em = ["aria-invalid", "aria-describedby"], Dm = { class: "electricity-muted" }, Om = { class: "electricity-muted" }, km = {
	key: 0,
	class: "electricity-muted"
}, Am = {
	key: 1,
	class: "electricity-fields"
}, jm = {
	key: 2,
	class: "electricity-muted"
}, Mm = {
	key: 3,
	class: "electricity-muted electricity-additional-settings"
}, Nm = { class: "electricity-price-advanced" }, Pm = { class: "electricity-fields" }, Fm = ["aria-invalid", "aria-describedby"], Im = ["aria-invalid", "aria-describedby"], Lm = ["value"], Rm = { class: "electricity-muted" }, zm = { class: "electricity-muted" }, Bm = { class: "electricity-fields" }, Vm = ["aria-invalid", "aria-describedby"], Hm = { class: "electricity-muted" }, Um = ["disabled"], Wm = ["disabled"], Gm = ["href"], Km = {
	key: 1,
	class: "sax-card electricity-card"
}, qm = { class: "electricity-price-details" }, Jm = ["aria-label"], Ym = ["aria-pressed", "onClick"], Xm = { class: "electricity-day" }, Zm = { key: 0 }, Qm = {
	key: 0,
	class: "electricity-footnote"
}, $m = {
	key: 2,
	class: "electricity-charging status-layout"
}, eh = {
	key: 0,
	class: "rule-confirmed"
}, th = ["aria-busy"], nh = [
	"aria-label",
	"indeterminate",
	"checked",
	"aria-describedby",
	"disabled"
], rh = {
	id: "electricity-master-status",
	class: "electricity-master-status",
	role: "status",
	"aria-live": "polite"
}, ih = {
	key: 0,
	id: "electricity-activation-error",
	class: "electricity-error",
	role: "alert"
}, ah = ["disabled"], oh = {
	key: 2,
	class: "electricity-muted"
}, sh = {
	key: 3,
	class: "electricity-muted"
}, ch = {
	key: 4,
	class: "electricity-muted"
}, lh = {
	key: 5,
	class: "electricity-charge-status"
}, uh = {
	class: "status-message electricity-dynamic-status",
	role: "status"
}, dh = {
	key: 1,
	class: "electricity-planned-pv"
}, fh = {
	key: 1,
	class: "sax-card electricity-card"
}, ph = { class: "card-heading" }, mh = {
	disabled: "",
	type: "button"
}, hh = {
	key: 2,
	role: "status"
}, gh = { class: "status-stack" }, _h = {
	key: 0,
	class: "sax-card electricity-card electricity-rules"
}, vh = { class: "card-heading" }, yh = {
	key: 0,
	class: "rule-draft-tag"
}, bh = [
	"disabled",
	"aria-busy",
	"aria-expanded"
], xh = ["disabled"], Sh = {
	key: 2,
	class: "electricity-charging-feedback"
}, Ch = {
	key: 0,
	class: "electricity-error",
	role: "alert"
}, wh = {
	key: 1,
	role: "status",
	"aria-live": "polite"
}, Th = {
	key: 3,
	class: "electricity-charging-editor"
}, Eh = ["disabled"], Dh = ["disabled"], Oh = {
	key: 0,
	role: "status",
	"aria-live": "polite"
}, kh = {
	key: 4,
	class: "electricity-summary-rows electricity-pv-summary"
}, Ah = {
	key: 1,
	class: "electricity-active"
}, jh = ["href"], Mh = ["href"], Nh = /*#__PURE__*/ wo(/* @__PURE__ */ V({
	__name: "ElectricityTariffView",
	props: {
		hass: { type: Object },
		chargingOnly: { type: Boolean },
		basePath: { type: String }
	},
	emits: ["navigate"],
	setup(e, { expose: t }) {
		let n = e, r = Z(() => `${n.basePath ?? "/sax-power-vue"}/stromtarif`), i = Fn(bs), a = Tl(i), o = Z(() => (n.basePath ?? "/sax-power-vue") + "/netzdienliches-laden"), s = Z(() => (n.basePath ?? "/sax-power-vue") + "/verbrauchsprognose"), c = Z(() => (n.basePath ?? "/sax-power-vue") + "/tarifvergleich"), l = Z(() => i?.language.value === "de"), u = Z(() => l.value ? {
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
		}), d = /* @__PURE__ */ L(null);
		B(() => i?.tariff.value, (e) => {
			e && (d.value = e);
		}, { immediate: !0 });
		let f = Z(() => i?.tariff.value ?? d.value), p = Z(() => f.value?.tariff_type), m = Z(() => f.value?.fixed_time_charging?.enabled === !0), h = Z(() => p.value === "time_of_use" && f.value?.all_low_tariffs_enabled === !0), g = Z(() => p.value === "time_of_use" || p.value === "dynamic"), _ = Z(() => i?.connected.value === !0 && i.ready.value), v = Z(() => f.value?.can_configure === !0 && _.value), y = Z(() => p.value === "dynamic" ? u.value.dynamic : p.value === "time_of_use" ? u.value.tou : u.value.unset), b = Z(() => i?.entity("switch", p.value === "dynamic" ? "price_charge_enabled" : "timed_charge_enabled")), x = Z(() => {
			if (!_.value || !i?.tariff.value) return null;
			let e = i.tariff.value.automation_enabled;
			if (e !== void 0) return e;
			let t = b.value?.available && b.value.state?.state;
			return t === "on" || t !== "off" && null;
		}), S = /* @__PURE__ */ L(null), C = /* @__PURE__ */ L(!1), w = /* @__PURE__ */ L("today"), T = /* @__PURE__ */ L(null), E = /* @__PURE__ */ L(null), D = /* @__PURE__ */ L(null), O = Kn(), k = /* @__PURE__ */ L(!1), A = /* @__PURE__ */ L(!1), j = /* @__PURE__ */ L(null), M = /* @__PURE__ */ L(null), N = /* @__PURE__ */ L(!1), ee = /* @__PURE__ */ L(!1), te = /* @__PURE__ */ L(!1), ne = /* @__PURE__ */ L("time_of_use"), re = /* @__PURE__ */ L(""), P = /* @__PURE__ */ L(!1), ie = /* @__PURE__ */ L(!1), ae = /* @__PURE__ */ L(!1), oe = /* @__PURE__ */ L({
			feed_in_price_ct_kwh: null,
			price_sensor: null,
			price_attribute: null,
			price_unit: "auto",
			pv_sensor: null,
			pv_factor: 100
		}), se = /* @__PURE__ */ L(""), ce = /* @__PURE__ */ L(""), le = /* @__PURE__ */ L(""), ue = /* @__PURE__ */ L(), F = /* @__PURE__ */ L(), de = /* @__PURE__ */ L(), fe = /* @__PURE__ */ L(), pe = /* @__PURE__ */ L(!1), me = !1, he = 0, ge = 0;
		lr(() => {
			me = !0, he++, window.clearInterval(Ve);
		});
		let _e = Z(() => P.value || ie.value || ae.value), ve = Z(() => !n.chargingOnly), ye = Z(() => P.value || ie.value || te.value || M.value !== null), be = Z(() => ms(_.value ? S.value?.current_price_ct_kwh : null, n.hass, 2)), xe = Z(() => S.value ? hs(`${S.value.date}T12:00:00Z`, n.hass, {
			dateStyle: "medium",
			timeZone: "UTC"
		}) : null), Se = Z(() => {
			let e = p.value === "dynamic" ? f.value?.profiles?.dynamic.price_sensor : i?.entity("sensor", "economics_current_import_price")?.metadata.entity_id;
			return e ? n.hass?.states[e] : void 0;
		}), Ce = Z(() => i?.entity("sensor", "price_charge_status_text")), we = Z(() => Ce.value?.available ? Ce.value.state?.state : null), Te = Z(() => {
			let e = i?.entity("select", "price_charge_strategy");
			return e?.available ? e.state?.state : null;
		}), Ee = Z(() => {
			let e = l.value;
			if (Te.value === "off") return e ? "Als Ladeweise ist „Keine automatische Ladung“ ausgewählt." : "The charging method is set to “No automatic charging”.";
			switch (we.value) {
				case "Aus":
				case "Ladeplanung wird aktualisiert": return we.value === "Aus" && ![
					"smart",
					"relative",
					"absolute"
				].includes(Te.value ?? "") ? null : e ? "Warte auf den aktuellen Ladeplan." : "Waiting for the current charging plan.";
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
		}), De = Z(() => Ee.value !== null && Te.value !== "off" && we.value !== "Aus" && we.value !== "Ladeplanung wird aktualisiert"), Oe = Z(() => {
			let e = Ce.value, t = e?.state?.attributes, r = f.value?.profiles?.dynamic.pv_sensor;
			if (!e?.available || !t || (f.value?.internal_pv ? !t.internal_pv : !r || t.pv_prognose_sensor !== r)) return null;
			let i = $(t.pv_prognose_kwh);
			return i !== null && i >= 0 ? ms(i, n.hass, 1) : null;
		}), ke = Array.from({ length: 12 }, (e, t) => `timed_charge_month_${t + 1}`), Ae = Z(() => {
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
				...ke.map((e) => ["switch", e])
			]).map(([e, t]) => i?.entity(e, t)).filter((e) => e && (e.pending || e.error));
		}), je = Z(() => {
			let e = f.value?.profiles?.dynamic;
			return e ? [
				e.price_attribute ? `${u.value.attribute}: ${e.price_attribute}` : "",
				e.price_unit === "auto" ? "" : `${u.value.unit}: ${u.value.units[e.price_unit]}`,
				e.pv_factor === 100 ? "" : `${u.value.pvFactor}: ${e.pv_factor}`
			].filter(Boolean).join(" · ") : "";
		}), Me = Z(() => {
			let e = f.value?.profiles?.dynamic.price_sensor;
			return e ? n.hass?.states[e]?.attributes.friendly_name ?? e : u.value.unset;
		}), Ne = Z(() => ms(p.value === "dynamic" ? f.value?.profiles?.dynamic.feed_in_price_ct_kwh : f.value?.feed_in_price_ct_kwh, n.hass, 2)), Pe = Z(() => {
			let e = S.value?.current_price_ct_kwh;
			return be.value !== null && p.value === "time_of_use" && e != null && f.value?.base_price_ct_kwh === e && !f.value.windows.some((t) => t.price_ct_kwh === e);
		}), Fe = Z(() => {
			let e = a.current.value;
			return e && e.import_ct_kwh === S.value?.current_price_ct_kwh ? ms(e.stored_ct_kwh, n.hass, 2) : null;
		}), Ie = Z(() => {
			let e = p.value === "dynamic" ? f.value?.profiles?.dynamic.pv_sensor : f.value?.profiles?.time_of_use.pv_sensor;
			if (!e && !f.value?.internal_pv) return u.value.noPv;
			if (!i?.connected.value) return u.value.pvReadError;
			let t = i?.entity("sensor", "charging_pv_forecast");
			return !t || (f.value?.internal_pv ? !t.state?.attributes.internal_pv : t.state?.attributes.source_entity_id !== e) ? u.value.pvWaiting : t.available ? t.displayValue : t.state?.attributes.reading_status === "error" ? u.value.pvReadError : u.value.pvWaiting;
		});
		function Le(e) {
			D.value && e.target.getAttribute("name") === `dynamic_${D.value}` && (D.value = null, T.value = null);
		}
		function Re(e, t) {
			T.value = t, P.value && (D.value = e, bn(() => {
				if (me) return;
				let t = ue.value?.querySelector(`[name="dynamic_${e}"]`), n = t?.closest("details");
				n && (n.open = !0), t?.focus();
			}));
		}
		function ze(e, t = null) {
			if (me) return;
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
				Re(...r);
				return;
			}
			T.value = n === "bridge_pv_start_required" ? u.value.bridgePvRequired : n === "conflict" ? u.value.conflict : n === "forbidden" ? u.value.readonly : n === "disconnected" ? u.value.disconnected : n === "invalid_tariff" || n === "invalid_format" ? u.value.invalid : u.value.failed;
		}
		async function Be() {
			let e = ++he;
			if (!i || !_.value || !g.value || !ve.value) {
				S.value = null, C.value = !1;
				return;
			}
			let t = p.value, n = f.value?.revision, r = w.value, a = Date.now(), o = (e) => e.tariff_type === t && e.revision === n && e.day === r;
			S.value && (!o(S.value) || a >= ge) && (S.value = null), C.value = !0;
			try {
				let s = await i.loadTariffSeries(r);
				if (!me && e === he && p.value === t && f.value?.revision === n && w.value === r) {
					let e = r === "today" ? s.end : s.start;
					ge = a + (Date.parse(e) - Date.parse(s.now)), S.value = o(s) && Date.now() < ge ? s : null;
				}
			} catch {
				!me && e === he && (S.value = null);
			} finally {
				!me && e === he && (C.value = !1);
			}
		}
		B([
			() => n.hass?.connection,
			Se,
			_,
			p,
			() => f.value?.revision,
			w,
			ve
		], ([e, t], [n, r]) => {
			let i = p.value === "dynamic" && (!t?.state || t.state === "unknown" || t.state === "unavailable");
			(e !== n || !t && r || i) && (S.value = null), Be();
		}, { immediate: !0 }), B(p, (e, t) => {
			t && e !== t && _e.value && (P.value = !1, ie.value = !1, ae.value = !1, T.value = null, D.value = null, k.value = !1, ee.value = !0), w.value = "today", S.value = null;
		}), B(_, (e) => {
			e && i?.loadTariff().catch(ze);
		}, { immediate: !0 });
		let Ve = window.setInterval(() => {
			_.value && (Be(), A.value || i?.loadTariff().catch(() => {}));
		}, 6e4), He = Z(() => {
			let e = f.value?.profiles?.[ne.value];
			return !e || e.feed_in_price_ct_kwh === null ? !0 : "price_sensor" in e ? !e.price_sensor : e.base_price_ct_kwh === null;
		});
		function Ue() {
			ee.value = !1, ne.value = p.value === "dynamic" ? "dynamic" : "time_of_use", re.value = f.value?.revision ?? "", te.value = !0, T.value = null, N.value = !1;
		}
		async function We() {
			if (i && v.value && !A.value) {
				A.value = !0, M.value = "applying", T.value = null;
				try {
					await i.configureTariff({
						revision: re.value,
						tariff_type: ne.value,
						...He.value ? { automation_enabled: !1 } : {}
					}), me || (te.value = !1, N.value = !0);
				} catch (e) {
					ze(e);
				} finally {
					M.value = null, A.value = !1;
				}
			}
		}
		async function Ge(e) {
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
					ze(e, "activation");
				} finally {
					j.value = null, A.value = !1;
				}
			}
		}
		async function Ke() {
			if (ee.value = !1, i && !A.value) {
				A.value = !0, M.value = "loading", T.value = null, D.value = null, N.value = !1;
				try {
					let e = await i.loadTariff();
					if (me) return;
					if (!e.can_configure || e.tariff_type !== "dynamic" || !e.profiles) throw { code: "forbidden" };
					oe.value = { ...e.profiles.dynamic }, se.value = oe.value.feed_in_price_ct_kwh === null ? "" : String(oe.value.feed_in_price_ct_kwh).replace(".", l.value ? "," : "."), ce.value = String(oe.value.pv_factor), le.value = e.revision, P.value = !0, k.value = !1;
				} catch (e) {
					ze(e);
				} finally {
					M.value = null, A.value = !1, await bn(), ue.value?.querySelector("select,input")?.focus();
				}
			}
		}
		function qe() {
			P.value = !1, T.value = null, D.value = null, k.value = !1, bn(() => F.value?.focus());
		}
		async function Je() {
			if (!i || A.value || k.value) return;
			if (D.value = null, !oe.value.price_sensor) {
				Re("price_sensor", u.value.missingPriceSensor);
				return;
			}
			if (!se.value.trim()) {
				Re("feed", u.value.missingFeed);
				return;
			}
			let e = /^\d+(?:[.,]\d{1,2})?$/.test(se.value.trim()) ? Number(se.value.trim().replace(",", ".")) : NaN;
			if (!Number.isFinite(e) || e < 0 || e > 200) {
				Re("feed", u.value.invalidFeed);
				return;
			}
			let t = Number(ce.value);
			if (String(ce.value).trim() === "" || !Number.isInteger(t) || t < 0 || t > 100) {
				Re("pv_factor", u.value.invalidPvFactor);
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
				}), me || (qe(), N.value = !0);
			} catch (e) {
				ze(e);
			} finally {
				M.value = null, A.value = !1;
			}
		}
		async function Ye() {
			if (i && !A.value) {
				A.value = !0, M.value = "loading";
				try {
					await i.loadTariff(), me || (P.value = !1, te.value = !1, T.value = null, D.value = null, k.value = !1);
				} catch (e) {
					ze(e);
				} finally {
					M.value = null, A.value = !1;
				}
			}
		}
		function Xe() {
			ae.value = !1, bn(() => de.value?.focus());
		}
		function Ze() {
			pe.value || fe.value?.pending || fe.value?.reset() !== !1 && Xe();
		}
		async function Qe() {
			if (pe.value || fe.value?.pending) return;
			let e = fe.value;
			if (e) {
				pe.value = !0;
				try {
					await e.submit() && Xe();
				} finally {
					pe.value = !1;
				}
			}
		}
		return t({ busy: Z(() => ye.value || ae.value || pe.value || j.value !== null) }), (t, n) => (W(), G("div", Gp, [
			ve.value || ye.value ? z((W(), G("div", Kp, [g.value ? (W(), K(_l, {
				key: 0,
				icon: "tariff",
				title: l.value ? "Strompreis jetzt" : "Electricity price now"
			}, {
				facts: Mn(() => [q("div", Jp, [q("span", null, I(u.value.feed), 1), J(bl, { value: Ne.value === null ? u.value.unavailable : Ne.value + " ct/kWh" }, null, 8, ["value"])]), p.value === "time_of_use" && f.value?.storage_charging?.use_efficiency ? (W(), G("div", Yp, [q("span", null, I(l.value ? "Nach Speicherverlusten" : "After storage losses"), 1), J(bl, { value: Fe.value === null ? u.value.unavailable : Fe.value + " ct/kWh" }, null, 8, ["value"])])) : X("", !0)]),
				default: Mn(() => [J(bl, {
					class: "status-metric electricity-current-price",
					value: be.value === null ? u.value.unavailable : be.value + " ct/kWh"
				}, null, 8, ["value"]), Pe.value ? (W(), G("div", qp, [J(Q, { name: "clock" }), Y(I(l.value ? "Standardpreis" : "Standard price"), 1)])) : X("", !0)]),
				_: 1
			}, 8, ["title"])) : X("", !0), q("div", Xp, [q("section", Zp, [q("section", Qp, [
				q("div", $p, [q("div", em, [
					J(Q, {
						name: "tariff",
						class: "active-tariff-icon"
					}),
					q("span", null, I(u.value.active), 1),
					q("strong", null, I(y.value), 1),
					q("button", {
						type: "button",
						disabled: !v.value || A.value || _e.value,
						"aria-expanded": te.value,
						onClick: Ue
					}, I(u.value.change), 9, tm)
				])]),
				te.value ? (W(), G("form", {
					key: 0,
					class: "electricity-choice",
					"aria-busy": M.value === "applying",
					onSubmit: uo(We, ["prevent"])
				}, [
					q("fieldset", { disabled: A.value || !_.value }, [q("legend", im, I(u.value.active), 1), (W(), G(U, null, H(["time_of_use", "dynamic"], (e) => q("label", { key: e }, [z(q("input", {
						"onUpdate:modelValue": n[0] ||= (e) => ne.value = e,
						type: "radio",
						name: "electricity-tariff",
						value: e
					}, null, 8, am), [[no, ne.value]]), q("span", null, [q("strong", null, I(e === "time_of_use" ? u.value.tou : u.value.dynamic), 1), q("small", null, I(e === "time_of_use" ? u.value.touHint : u.value.dynamicHint), 1)])])), 64))], 8, rm),
					q("p", null, I(u.value.chooseHint), 1),
					He.value ? (W(), G("p", om, I(u.value.incomplete), 1)) : X("", !0),
					J(bc, { class: "electricity-actions" }, {
						default: Mn(() => [q("button", {
							type: "submit",
							disabled: A.value || !_.value || k.value
						}, I(M.value === "applying" ? u.value.applying : u.value.apply), 9, sm), q("button", {
							type: "button",
							disabled: A.value,
							onClick: n[1] ||= (e) => {
								te.value = !1, T.value = null;
							}
						}, I(u.value.cancel), 9, cm)]),
						_: 1
					})
				], 40, nm)) : X("", !0),
				M.value ? (W(), G("p", lm, I(u.value[M.value]), 1)) : X("", !0),
				T.value && !D.value && E.value !== "activation" ? (W(), G("p", um, I(T.value), 1)) : X("", !0),
				k.value && E.value !== "activation" ? (W(), G("button", {
					key: 3,
					type: "button",
					disabled: A.value || !_.value,
					onClick: Ye
				}, I(u.value.reload), 9, dm)) : X("", !0),
				N.value ? (W(), G("p", fm, I(u.value.saved), 1)) : X("", !0),
				ae.value || j.value !== null ? (W(), G("p", pm, I(l.value ? "Unter „Laden“ ist noch eine Änderung offen." : "There is a pending change under Charging."), 1)) : X("", !0),
				ee.value ? (W(), G("p", mm, I(u.value.tariffChanged), 1)) : X("", !0),
				!f.value && !T.value ? (W(), G("p", hm, I(u.value.loading), 1)) : X("", !0)
			]), g.value ? (W(), G(U, { key: 0 }, [p.value === "time_of_use" ? (W(), K(Ad, {
				key: 0,
				hass: e.hass,
				compact: "",
				blocked: ae.value || j.value !== null,
				"current-cents": be.value === null ? null : S.value?.current_price_ct_kwh,
				"standard-price": Pe.value,
				onEditing: n[2] ||= (e) => ie.value = e,
				onSaved: Be
			}, null, 8, [
				"hass",
				"blocked",
				"current-cents",
				"standard-price"
			])) : p.value === "dynamic" ? (W(), G("section", {
				key: 1,
				class: "electricity-card electricity-prices",
				"aria-busy": M.value === "loading" || M.value === "saving"
			}, [
				q("header", null, [q("div", null, [q("h2", _m, [J(Q, {
					name: "tariff",
					badge: ""
				}), Y(I(u.value.prices), 1)])]), J(bc, null, {
					default: Mn(() => [q("button", {
						ref_key: "priceButton",
						ref: F,
						type: "button",
						disabled: A.value || !v.value || te.value || ae.value || j.value !== null || P.value && (!_.value || k.value),
						"aria-expanded": P.value,
						onClick: n[3] ||= (e) => P.value ? Je() : Ke()
					}, I(M.value === "loading" ? u.value.loading : M.value === "saving" ? u.value.saving : P.value ? u.value.save : u.value.edit), 9, vm), P.value ? (W(), G("button", {
						key: 0,
						type: "button",
						disabled: A.value,
						onClick: qe
					}, I(u.value.cancel), 9, ym)) : X("", !0)]),
					_: 1
				})]),
				P.value ? X("", !0) : (W(), G("dl", bm, [q("div", null, [q("dt", null, I(u.value.sourceSummary), 1), q("dd", null, I(Me.value), 1)])])),
				P.value ? (W(), G("form", {
					key: 1,
					ref_key: "pricesEditor",
					ref: ue,
					class: "electricity-price-editor",
					"aria-busy": M.value === "saving",
					novalidate: "",
					onInput: Le,
					onChange: Le,
					onSubmit: uo(Je, ["prevent"])
				}, [
					T.value && D.value ? (W(), G("p", {
						key: 0,
						id: R(O),
						role: "alert",
						class: "electricity-error"
					}, I(T.value), 9, Sm)) : X("", !0),
					q("fieldset", { disabled: A.value || !_.value }, [
						q("p", wm, I(u.value.priceHint), 1),
						q("div", Tm, [J(pu, {
							modelValue: oe.value.price_sensor,
							"onUpdate:modelValue": n[4] ||= (e) => oe.value.price_sensor = e,
							hass: e.hass,
							label: u.value.source,
							name: "dynamic_price_sensor",
							invalid: D.value === "price_sensor",
							"described-by": D.value === "price_sensor" ? R(O) : void 0
						}, null, 8, [
							"modelValue",
							"hass",
							"label",
							"invalid",
							"described-by"
						]), q("label", null, [Y(I(u.value.feed) + " (ct/kWh)", 1), z(q("input", {
							"onUpdate:modelValue": n[5] ||= (e) => se.value = e,
							type: "text",
							inputmode: "decimal",
							name: "dynamic_feed",
							autocomplete: "off",
							required: "",
							"aria-invalid": D.value === "feed" || void 0,
							"aria-describedby": D.value === "feed" ? R(O) : void 0
						}, null, 8, Em), [[$a, se.value]])])]),
						q("p", Dm, I(u.value.sourceHint), 1),
						q("p", Om, I(u.value.feedHint), 1),
						f.value?.internal_pv ? (W(), G("p", km, I(l.value ? "Die interne PV-Prognose liefert den Ertrag für morgen." : "The internal PV forecast supplies tomorrow’s yield."), 1)) : (W(), G("div", Am, [J(pu, {
							modelValue: oe.value.pv_sensor,
							"onUpdate:modelValue": n[6] ||= (e) => oe.value.pv_sensor = e,
							hass: e.hass,
							label: u.value.pv,
							name: "dynamic_pv_sensor",
							invalid: D.value === "pv_sensor",
							"described-by": D.value === "pv_sensor" ? R(O) : void 0
						}, null, 8, [
							"modelValue",
							"hass",
							"label",
							"invalid",
							"described-by"
						])])),
						f.value?.internal_pv ? X("", !0) : (W(), G("p", jm, I(u.value.pvHint), 1)),
						je.value ? (W(), G("p", Mm, I(u.value.customSettings) + ": " + I(je.value), 1)) : X("", !0),
						q("details", Nm, [
							q("summary", null, I(u.value.advanced), 1),
							q("h3", null, I(u.value.sourceSettings), 1),
							q("div", Pm, [q("label", null, [Y(I(u.value.attribute), 1), z(q("input", {
								"onUpdate:modelValue": n[7] ||= (e) => oe.value.price_attribute = e,
								name: "dynamic_price_attribute",
								type: "text",
								autocomplete: "off",
								"aria-invalid": D.value === "price_attribute" || void 0,
								"aria-describedby": D.value === "price_attribute" ? R(O) : void 0
							}, null, 8, Fm), [[$a, oe.value.price_attribute]])]), q("label", null, [Y(I(u.value.unit), 1), z(q("select", {
								"onUpdate:modelValue": n[8] ||= (e) => oe.value.price_unit = e,
								name: "dynamic_price_unit",
								"aria-invalid": D.value === "price_unit" || void 0,
								"aria-describedby": D.value === "price_unit" ? R(O) : void 0
							}, [(W(!0), G(U, null, H(u.value.units, (e, t) => (W(), G("option", {
								key: t,
								value: t
							}, I(e), 9, Lm))), 128))], 8, Im), [[ro, oe.value.price_unit]])])]),
							q("p", Rm, I(u.value.attributeHint), 1),
							q("p", zm, I(u.value.unitHint), 1),
							q("div", Bm, [q("label", null, [Y(I(u.value.pvFactor), 1), z(q("input", {
								"onUpdate:modelValue": n[9] ||= (e) => ce.value = e,
								name: "dynamic_pv_factor",
								type: "number",
								min: "0",
								max: "100",
								step: "1",
								"aria-invalid": D.value === "pv_factor" || void 0,
								"aria-describedby": D.value === "pv_factor" ? R(O) : void 0
							}, null, 8, Vm), [[$a, ce.value]])])]),
							q("p", Hm, I(u.value.pvFactorHint), 1)
						])
					], 8, Cm),
					J(bc, { class: "electricity-actions" }, {
						default: Mn(() => [q("button", {
							type: "submit",
							disabled: A.value || !_.value || k.value
						}, I(M.value === "saving" ? u.value.saving : u.value.save), 9, Um), q("button", {
							type: "button",
							disabled: A.value,
							onClick: qe
						}, I(u.value.cancel), 9, Wm)]),
						_: 1
					})
				], 40, xm)) : X("", !0)
			], 8, gm)) : X("", !0)], 64)) : X("", !0)]), q("a", {
				class: "status-link sax-card",
				href: c.value,
				onClick: n[10] ||= (e) => t.$emit("navigate", e, c.value)
			}, [
				J(Q, {
					name: "tariff",
					badge: ""
				}),
				q("span", null, I(l.value ? "Tarifvergleich" : "Tariff comparison"), 1),
				J(Q, { name: "next" })
			], 8, Gm)])], 512)), [[pa, ve.value]]) : X("", !0),
			g.value && ve.value ? (W(), G("section", Km, [q("details", qm, [
				q("summary", null, I(u.value.chart), 1),
				p.value === "dynamic" ? (W(), G("div", {
					key: 0,
					class: "electricity-days",
					"aria-label": u.value.price
				}, [(W(), G(U, null, H(["today", "tomorrow"], (e) => q("button", {
					key: e,
					type: "button",
					"aria-pressed": w.value === e,
					onClick: (t) => w.value = e
				}, I(e === "today" ? u.value.today : u.value.tomorrow), 9, Ym)), 64))], 8, Jm)) : X("", !0),
				q("p", Xm, [Y(I(w.value === "today" ? u.value.today : u.value.tomorrow), 1), xe.value ? (W(), G("span", Zm, " · " + I(xe.value), 1)) : X("", !0)]),
				J(qd, {
					series: S.value,
					hass: e.hass,
					loading: C.value
				}, null, 8, [
					"series",
					"hass",
					"loading"
				])
			]), !P.value && !ie.value ? (W(), G("p", Qm, I(u.value.gross), 1)) : X("", !0)])) : X("", !0),
			e.chargingOnly || ae.value || j.value !== null ? z((W(), G("div", $m, [g.value ? (W(), K(nu, {
				key: 0,
				hass: e.hass,
				automatic: x.value,
				title: u.value.charging,
				details: u.value.details,
				dynamic: x.value === !0 && p.value === "dynamic" && !m.value
			}, {
				control: Mn(() => [ae.value ? (W(), G("span", eh, I(l.value ? "Gespeichert" : "Saved") + " · " + I(x.value === null ? "—" : x.value ? l.value ? "Automatik ein" : "Automatic on" : l.value ? "Automatik aus" : "Automatic off"), 1)) : X("", !0), z(q("label", {
					class: "electricity-master status-switch",
					"aria-busy": j.value !== null
				}, [Y(I(l.value ? "Automatik" : "Automatic"), 1), q("input", {
					"aria-label": u.value.automatic,
					indeterminate: x.value === null,
					type: "checkbox",
					role: "switch",
					checked: x.value === !0,
					"aria-describedby": T.value && E.value === "activation" ? "electricity-master-status electricity-activation-error" : "electricity-master-status",
					disabled: !v.value || A.value || x.value === null || te.value || _e.value,
					onChange: Ge
				}, null, 40, nh)], 8, th), [[pa, !ae.value]])]),
				feedback: Mn(() => [
					q("p", rh, I(j.value === null ? "" : j.value ? u.value.turningOn : u.value.turningOff), 1),
					T.value && E.value === "activation" ? (W(), G("p", ih, I(T.value), 1)) : X("", !0),
					k.value && E.value === "activation" ? (W(), G("button", {
						key: 1,
						type: "button",
						disabled: A.value || !_.value,
						onClick: Ye
					}, I(u.value.reload), 9, ah)) : X("", !0),
					_.value ? v.value ? ye.value ? (W(), G("p", ch, I(l.value ? "Beende zuerst die Bearbeitung unter „Tarif“." : "Finish editing under Tariff first."), 1)) : X("", !0) : (W(), G("p", sh, I(u.value.readonly), 1)) : (W(), G("p", oh, I(u.value.disconnected), 1)),
					m.value && x.value ? (W(), G("div", lh, [J(kl, {
						domain: "sensor",
						"entity-key": "timed_charge_active_text"
					})])) : X("", !0)
				]),
				dynamic: Mn(() => [
					q("p", uh, I(Ee.value ?? (l.value ? "Der aktuelle Ladestatus ist unbekannt." : "The current charging status is unknown.")), 1),
					De.value && R(i)?.entity("sensor", "price_charge_next_start")?.available ? (W(), K(kl, {
						key: 0,
						domain: "sensor",
						"entity-key": "price_charge_next_start"
					})) : X("", !0),
					De.value && Oe.value !== null ? (W(), G("p", dh, [Y(I(u.value.plannedPv) + ": ", 1), q("strong", null, I(Oe.value) + " kWh", 1)])) : X("", !0)
				]),
				_: 1
			}, 8, [
				"hass",
				"automatic",
				"title",
				"details",
				"dynamic"
			])) : f.value ? (W(), G("section", fh, [
				q("h2", ph, [J(Q, {
					name: "plug",
					badge: ""
				}), Y(I(u.value.charging), 1)]),
				q("p", null, I(l.value ? "Wähle unter „Tarif“ zuerst einen zeitvariablen oder dynamischen Stromtarif für die automatische Netzladung." : "Choose a time-of-use or dynamic tariff under Tariff to set up automatic grid charging."), 1),
				q("button", mh, I(u.value.allLowTariffs), 1),
				q("p", null, I(u.value.timeOfUseRequired), 1)
			])) : (W(), G("p", hh, I(T.value || u.value.loading), 1)), q("div", gh, [
				g.value ? (W(), G("section", _h, [
					q("header", null, [q("div", null, [q("h2", vh, [J(Q, {
						name: "plug",
						badge: ""
					}), Y(I(ae.value ? l.value ? "Laderegel bearbeiten" : "Edit charging rule" : l.value ? "Laderegeln" : "Charging rules"), 1)]), ae.value ? (W(), G("span", yh, I(l.value ? "Entwurf" : "Draft") + " · " + I(y.value), 1)) : X("", !0)]), J(bc, null, {
						default: Mn(() => [q("button", {
							ref_key: "chargingButton",
							ref: de,
							type: "button",
							disabled: te.value || A.value || ye.value || pe.value || fe.value?.pending,
							"aria-busy": pe.value,
							"aria-expanded": ae.value,
							onClick: n[11] ||= (e) => ae.value ? Qe() : ae.value = !0
						}, I(pe.value ? u.value.saving : ae.value ? u.value.done : u.value.edit), 9, bh), ae.value ? (W(), G("button", {
							key: 0,
							type: "button",
							disabled: pe.value || fe.value?.pending,
							onClick: Ze
						}, I(u.value.cancel), 9, xh)) : X("", !0)]),
						_: 1
					})]),
					p.value === "dynamic" ? (W(), K(kp, {
						key: 0,
						ref_key: "chargingSettings",
						ref: fe,
						hass: e.hass,
						editing: ae.value,
						automatic: x.value,
						onApply: Qe
					}, null, 8, [
						"hass",
						"editing",
						"automatic"
					])) : X("", !0),
					p.value === "time_of_use" ? (W(), K(Wp, {
						key: 1,
						ref_key: "chargingSettings",
						ref: fe,
						hass: e.hass,
						editing: ae.value,
						automatic: x.value,
						onApply: Qe
					}, null, 8, [
						"hass",
						"editing",
						"automatic"
					])) : X("", !0),
					ae.value ? X("", !0) : (W(), G("div", Sh, [(W(!0), G(U, null, H(Ae.value, (e) => (W(), G(U, { key: e?.metadata.entity_id }, [e?.error ? (W(), G("p", Ch, I(e.name) + ": " + I(e.error), 1)) : e?.pending ? (W(), G("p", wh, I(e.name) + ": " + I(u.value.entityPending), 1)) : X("", !0)], 64))), 128))])),
					ae.value ? (W(), G("div", Th, [J(bc, {
						class: "electricity-actions",
						"aria-busy": pe.value
					}, {
						default: Mn(() => [q("button", {
							type: "button",
							disabled: te.value || pe.value || fe.value?.pending,
							onClick: Qe
						}, I(pe.value ? u.value.saving : u.value.done), 9, Eh), q("button", {
							type: "button",
							disabled: pe.value || fe.value?.pending,
							onClick: Ze
						}, I(u.value.cancel), 9, Dh)]),
						_: 1
					}, 8, ["aria-busy"]), pe.value ? (W(), G("p", Oh, I(u.value.entityPending), 1)) : X("", !0)])) : X("", !0),
					m.value ? X("", !0) : (W(), G("dl", kh, [q("div", null, [q("dt", null, I(u.value.pvSummary), 1), q("dd", null, I(Ie.value), 1)])]))
				])) : (W(), G("div", Ah, [q("a", {
					class: "section-link",
					href: r.value,
					onClick: n[12] ||= (e) => t.$emit("navigate", e, r.value)
				}, [Y(I(l.value ? "Zum Stromtarif" : "View tariff"), 1), J(Q, { name: "next" })], 8, jh)])),
				q("a", {
					class: "status-link sax-card electricity-consumption",
					href: s.value,
					onClick: n[13] ||= (e) => t.$emit("navigate", e, s.value)
				}, [
					J(Q, {
						name: "chart",
						badge: ""
					}),
					q("span", null, I(l.value ? "Verbrauchsprognose" : "Consumption forecast"), 1),
					J(Q, { name: "next" })
				], 8, Mh),
				J(Sl, {
					href: o.value,
					onClick: n[14] ||= (e) => t.$emit("navigate", e, o.value)
				}, null, 8, ["href"])
			])], 512)), [[pa, e.chargingOnly]]) : X("", !0)
		]));
	}
}), [["styles", [".active-tariff-icon{color:var(--sax-muted)}.electricity-tariff-view{gap:16px;min-width:0;display:grid}.electricity-card{min-width:0;padding:16px 18px}.electricity-card h2{margin:0;font-size:18px}.electricity-card h3{margin:20px 0 10px;font-size:16px}.electricity-card p{margin:10px 0 0;line-height:1.6}.electricity-card button{font:inherit;cursor:pointer;border:1px solid var(--divider-color,#ddd);min-height:44px;color:var(--primary-color,#03a9f4);background:0 0;border-radius:7px;padding:8px 12px}.electricity-card button:disabled{opacity:.5;cursor:default}.electricity-card header,.electricity-tariff-bar__row{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;display:flex}.electricity-card header>.editor-actions{white-space:nowrap;flex-shrink:0}.electricity-active{flex-wrap:wrap;align-items:center;gap:10px;display:flex}.electricity-active>span,.electricity-muted{color:var(--secondary-text-color,#666)}.electricity-active>strong{color:var(--primary-color,#03a9f4)}.electricity-master{cursor:pointer;align-items:center;gap:10px;min-height:44px;display:flex}.electricity-master-status:empty{display:none}.electricity-master-status{border-left:3px solid var(--primary-color,#03a9f4);background:var(--secondary-background-color,#f5f5f5);padding:10px 14px;font-weight:500}.electricity-master[aria-busy=true]{cursor:progress}.electricity-choice{border-top:1px solid var(--divider-color,#ddd);margin-top:16px;padding-top:16px}.electricity-choice fieldset{border:0;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;min-width:0;padding:0;display:grid}.electricity-choice fieldset>label{border:1px solid var(--divider-color,#ddd);cursor:pointer;border-radius:8px;gap:12px;padding:14px;display:flex}.electricity-choice input{accent-color:var(--primary-color,#03a9f4);flex-shrink:0;width:20px;height:20px}.electricity-choice strong,.electricity-choice small{display:block}.electricity-choice small{color:var(--secondary-text-color,#666);margin-top:5px;font-size:14px}.electricity-actions{margin-top:16px}.electricity-days{gap:6px;margin-top:12px;display:flex}.electricity-days [aria-pressed=true]{background:var(--secondary-background-color,#eee);border-color:var(--primary-color,#03a9f4)}.electricity-day{margin:20px 0!important}.electricity-error{color:var(--error-color,#db4437)}.electricity-fields{grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin-top:16px;display:grid}.electricity-fields>label{flex-direction:column;gap:6px;min-width:0;font-size:14px;display:flex}.electricity-fields input,.electricity-fields select{width:100%;min-width:0;min-height:44px;font:inherit;color:var(--primary-text-color,#222);background:var(--card-background-color,#fff);border:1px solid var(--divider-color,#ccc);border-radius:6px;padding:10px}.electricity-price-editor fieldset{border:0;min-width:0;margin:0;padding:0}.electricity-price-advanced{border-top:1px solid var(--divider-color,#ddd);margin-top:16px;padding-top:12px}.electricity-price-advanced>summary{cursor:pointer;align-content:center;min-height:44px}.dynamic-charging-editor .charging-number-fields{margin-top:4px}.electricity-price-details>summary{cursor:pointer;align-content:center;min-height:44px;font-size:14px;font-weight:500;display:list-item}.electricity-sr-only{clip-path:inset(50%);width:1px;height:1px;position:absolute;overflow:hidden}@media (max-width:700px){.electricity-tariff-bar__row{flex-direction:column;align-items:flex-start}.electricity-fields,.electricity-choice fieldset{grid-template-columns:minmax(0,1fr)}.electricity-card{padding:16px}.electricity-card header{gap:10px}}.electricity-active{width:100%}.electricity-active>button{margin-left:auto}.electricity-tariff-bar{margin-bottom:14px}.electricity-price-card{container:sax-tariff-prices/inline-size}.electricity-card.electricity-prices{padding:0}.electricity-prices>header,.electricity-rules>header{border-bottom:1px solid var(--divider-color,#ddd);margin-bottom:14px;padding-bottom:12px}.electricity-summary-rows{margin:0}.electricity-summary-rows>div{border-bottom:1px solid var(--divider-color,#ddd);justify-content:space-between;align-items:center;gap:8px 16px;min-height:41px;padding:7px 0;display:flex}.electricity-summary-rows dt{color:var(--secondary-text-color,#666)}.electricity-summary-rows dd{text-align:right;overflow-wrap:anywhere;min-width:0;margin:0}.electricity-target{border-bottom:1px solid var(--sax-border);justify-content:space-between;align-items:center;gap:12px;min-height:41px;display:flex}.electricity-target span{color:var(--sax-muted)}.electricity-target strong{text-align:right;font-weight:550}.electricity-charge-status .entity-value{padding-bottom:10px}.electricity-charging .electricity-summary-rows dd{font-weight:550}.electricity-rules .electricity-summary-rows:last-child>div:last-child{border:0}.electricity-plan .entity-value{margin-top:16px}.electricity-plan .charge-plan{box-shadow:none;background:0 0;border:0;padding:0}.electricity-plan .charge-plan h2,.electricity-plan .charge-plan h3{margin:0}.electricity-plan .charge-plan p{margin:10px 0 0}.electricity-plan .charge-plan__demand{letter-spacing:-.025em;font-size:clamp(20px,5cqw,35px);line-height:1.24;display:block}:is(.electricity-charging:has(.electricity-charging-editor),.electricity-columns:has(.tariff-plan__editor,.electricity-price-editor)){grid-template-columns:minmax(0,1fr)}.status-layout:has(.electricity-charging-editor,.tariff-plan__editor,.electricity-price-editor) .status-card__body{padding-block:14px}.status-layout:has(.electricity-charging-editor,.tariff-plan__editor,.electricity-price-editor) .status-card__art{display:none}.rule-confirmed{color:var(--sax-green);font-size:14px;font-weight:550}.electricity-charging:has(.electricity-charging-editor) .status-card__header{padding-top:10px}.electricity-charging:has(.electricity-charging-editor) .status-card__body{padding-block:3px 16px}.electricity-charging:has(.electricity-charging-editor) .charge-plan .status-message{margin-top:3px;font-size:18px;line-height:1.35}.electricity-charging:has(.electricity-charging-editor) .electricity-dynamic-status{margin-top:3px;font-size:18px;line-height:1.35}.electricity-charging:has(.electricity-charging-editor) .charge-plan:has(.status-message) h3{display:none}.electricity-charging:has(.electricity-charging-editor) .status-card__header h2{min-height:32px}@container sax-content (width<=380px){.electricity-rules .editor-actions>button{padding-inline:8px;font-size:14px}}.tou-charging-rules>summary{cursor:pointer;align-content:center;min-height:44px}.electricity-footnote{color:var(--secondary-text-color,#666);margin:0;font-size:13px}@container sax-tariff-prices (width<=560px){.electricity-fields{grid-template-columns:minmax(0,1fr);gap:10px}}@container sax-content (width<=420px){.electricity-card.electricity-tariff-bar{padding-inline:14px}.electricity-active{grid-template-columns:auto minmax(0,1fr) auto;gap:2px 8px;display:grid}.electricity-active>.active-tariff-icon{grid-row:1/3}.electricity-active>:is(a,button){grid-area:1/3/3}}"]]]), Ph = ["aria-labelledby", "aria-busy"], Fh = { class: "grid-serving-source__header" }, Ih = ["id"], Lh = {
	key: 0,
	class: "grid-serving-source__confirmed"
}, Rh = ["disabled"], zh = ["id"], Bh = { key: 1 }, Vh = { key: 2 }, Hh = { key: 3 }, Uh = {
	key: 4,
	role: "status"
}, Wh = {
	key: 5,
	role: "status"
}, Gh = ["id"], Kh = ["disabled"], qh = ["disabled"], Jh = ["disabled"], Yh = /*#__PURE__*/ wo(/* @__PURE__ */ V({
	__name: "GridServingForecastSource",
	props: { hass: { type: Object } },
	setup(e, { expose: t }) {
		let n = e, r = Fn(bs), i = `grid-serving-source-${Kn()}`, a = /* @__PURE__ */ L(), o = /* @__PURE__ */ L(), s = /* @__PURE__ */ L(null), c = /* @__PURE__ */ L(null), l = /* @__PURE__ */ L(""), u = /* @__PURE__ */ L(!1), d = /* @__PURE__ */ L(null), f = /* @__PURE__ */ L(null), p = Z(() => f.value === "invalid_sensor" || f.value === "invalid_unit"), m = /* @__PURE__ */ L(!1), h = !1, g = !1;
		lr(() => {
			h = !0;
		});
		let _ = Z(() => r?.connected.value ?? !1), v = Z(() => r?.language.value === "de" ? {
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
		}), y = Z(() => f.value ? v.value[f.value] ?? v.value.failed : null), b = Z(() => {
			if (s.value?.internal_pv) return r?.language.value === "de" ? "Interne PV-Prognose · Restertrag heute" : "Internal PV forecast · Remaining today";
			let e = s.value?.pv_sensor;
			if (!e) return v.value.none;
			let t = n.hass?.states[e]?.attributes.friendly_name;
			return typeof t == "string" ? t : e;
		}), x = Z(() => n.hass ? {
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
					h || (d.value = null, g ? (g = !1, C(e)) : e && u.value ? (await bn(), a.value?.querySelector("select")?.focus()) : m.value && !u.value && (await bn(), o.value?.focus()));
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
					h || (d.value = null, g ? (g = !1, C()) : m.value && (await bn(), o.value?.focus()));
				}
			}
		}
		async function T() {
			d.value || (u.value = !1, f.value = null, await bn(), o.value?.focus());
		}
		function E() {
			d.value ? g = !0 : C();
		}
		return B([_, () => r?.ready.value], ([e, t]) => {
			e && t && (!u.value || d.value) && E();
		}, { immediate: !0 }), B(() => {
			let e = r?.entity("sensor", "grid_serving_forecast")?.state?.attributes;
			return e?.internal_pv ?? e?.source_entity_id;
		}, (e, t) => {
			e !== t && r?.ready.value && E();
		}), t({ busy: Z(() => u.value || d.value === "saving") }), (e, t) => (W(), G("section", {
			ref_key: "section",
			ref: a,
			class: "grid-serving-source",
			"aria-labelledby": `${i}-title`,
			"aria-busy": !!d.value
		}, [
			q("div", Fh, [q("div", null, [q("h3", { id: `${i}-title` }, [J(Q, {
				name: "sun",
				class: "heading-icon"
			}), Y(I(v.value.title), 1)], 8, Ih), s.value ? (W(), G("p", Lh, I(b.value), 1)) : X("", !0)]), s.value?.can_edit && !u.value ? (W(), G("button", {
				key: 0,
				ref_key: "editButton",
				ref: o,
				type: "button",
				disabled: !!d.value || !_.value,
				onClick: t[0] ||= (e) => C(!0)
			}, I(v.value.edit), 9, Rh)) : X("", !0)]),
			u.value ? (W(), G("p", {
				key: 0,
				id: `${i}-hint`
			}, I(v.value.hint), 9, zh)) : X("", !0),
			s.value?.internal_pv ? (W(), G("p", Bh, I(R(r)?.language.value === "de" ? "Die Quelle kannst du im Reiter „PV-Prognose“ wechseln." : "Change the source in the PV forecast tab."), 1)) : s.value && !s.value.pv_sensor && !u.value ? (W(), G("p", Vh, I(v.value.missing), 1)) : X("", !0),
			s.value && !s.value.internal_pv && !s.value.can_edit ? (W(), G("p", Hh, I(v.value.readonly), 1)) : X("", !0),
			d.value ? (W(), G("p", Uh, I(d.value === "loading" ? v.value.loading : v.value.saving), 1)) : X("", !0),
			m.value ? (W(), G("p", Wh, I(v.value.saved), 1)) : X("", !0),
			y.value ? (W(), G("p", {
				key: 6,
				id: `${i}-error`,
				class: "grid-serving-source__error",
				role: "alert"
			}, I(y.value), 9, Gh)) : X("", !0),
			f.value === "conflict" || !s.value && y.value ? (W(), G("button", {
				key: 7,
				type: "button",
				disabled: !!d.value || !_.value,
				onClick: t[1] ||= (e) => C(u.value)
			}, I(v.value.reload), 9, Kh)) : X("", !0),
			u.value ? (W(), G("form", {
				key: 8,
				onSubmit: uo(w, ["prevent"])
			}, [J(pu, {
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
			]), J(bc, null, {
				default: Mn(() => [q("button", {
					type: "submit",
					disabled: !!d.value || !_.value || !s.value?.can_edit || f.value === "conflict"
				}, I(v.value.save), 9, qh), q("button", {
					type: "button",
					disabled: !!d.value,
					onClick: T
				}, I(v.value.cancel), 9, Jh)]),
				_: 1
			})], 32)) : X("", !0)
		], 8, Ph));
	}
}), [["styles", [".grid-serving-source{border-block:1px solid var(--divider-color,#ddd);gap:12px;min-width:0;margin-block:20px;padding-block:16px;display:grid}.grid-serving-source__header{justify-content:space-between;align-items:start;gap:12px;display:flex}.grid-serving-source__header>button{flex:none}.grid-serving-source__header>div{min-width:0}.grid-serving-source h3{margin:0 0 6px;font-size:16px;font-weight:500}.grid-serving-source p{color:var(--secondary-text-color,#666);overflow-wrap:anywhere;margin:0;font-size:14px;line-height:1.6}.grid-serving-source .grid-serving-source__confirmed{color:var(--primary-text-color,#222)}.grid-serving-source .grid-serving-source__error{color:var(--error-color,#b00020)}.grid-serving-source form{gap:12px;display:grid}.grid-serving-source button{border:1px solid var(--divider-color,#ccc);min-height:44px;color:var(--primary-color,#0077a3);background:var(--card-background-color,#fff);font:inherit;cursor:pointer;border-radius:6px;padding:8px 10px}.grid-serving-source button:disabled{opacity:.5;cursor:default}.grid-serving-source button:focus-visible{outline:2px solid var(--primary-color,#0077a3);outline-offset:2px}"]]]), Xh = { class: "setup-guide" }, Zh = { class: "guide-head sax-card" }, Qh = { class: "guide-row" }, $h = ["disabled"], eg = ["aria-label"], tg = ["aria-current"], ng = {
	key: 1,
	class: "guide-basic sax-card"
}, rg = {
	key: 3,
	class: "guide-basic sax-card"
}, ig = ["aria-busy"], ag = ["disabled"], og = {
	key: 1,
	role: "alert"
}, sg = {
	key: 2,
	role: "status"
}, cg = {
	key: 3,
	role: "status"
}, lg = ["disabled"], ug = /*#__PURE__*/ wo(/* @__PURE__ */ V({
	__name: "SetupGuide",
	props: {
		hass: { type: Object },
		basePath: { type: String }
	},
	emits: ["done", "navigate"],
	setup(e, { emit: t }) {
		let n = t, r = Fn(bs), i = Z(() => r.language.value === "de"), a = /* @__PURE__ */ L(0), o = /* @__PURE__ */ L(), s = /* @__PURE__ */ L(), c = /* @__PURE__ */ L(!1), l = /* @__PURE__ */ L(!1), u = Z(() => r.entity("switch", "timed_charge_enabled")), d = Z(() => r.tariff.value?.tariff_type), f = Z(() => d.value === "disabled" || d.value === "fixed"), p = Z(() => !!s.value?.busy || a.value === 2 && u.value?.pending), m = Z(() => i.value ? [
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
				a.value = e, await bn(), o.value?.focus({ preventScroll: !0 }), o.value?.scrollIntoView?.({ block: "start" });
			}
		}
		return (t, r) => (W(), G("div", Xh, [
			q("section", Zh, [
				q("div", Qh, [q("strong", null, [J(Q, {
					name: "battery",
					badge: ""
				}), Y(I(i.value ? "SAX Power einrichten" : "Set up SAX Power"), 1)]), q("button", {
					type: "button",
					class: "guide-button guide-close",
					disabled: p.value || c.value,
					onClick: r[0] ||= (e) => h(-1)
				}, I(i.value ? "Schließen" : "Close"), 9, $h)]),
				q("ol", { "aria-label": i.value ? "Einrichtungsschritte" : "Setup steps" }, [(W(!0), G(U, null, H(m.value, ([e], t) => (W(), G("li", {
					key: t,
					"aria-current": t === a.value ? "step" : void 0,
					class: F({ reached: t <= a.value })
				}, I(e), 11, tg))), 128))], 8, eg),
				q("h2", {
					tabindex: "-1",
					ref_key: "heading",
					ref: o
				}, [q("span", null, I(a.value + 1) + " / " + I(m.value.length), 1), Y(" " + I(m.value[a.value][0]), 1)], 512),
				q("p", null, I(m.value[a.value][1]), 1)
			]),
			a.value === 0 ? (W(), K(hc, {
				key: 0,
				ref_key: "editor",
				ref: s,
				hass: e.hass,
				guided: ""
			}, null, 8, ["hass"])) : a.value === 2 && f.value ? (W(), G("div", ng, [J(ll, {
				ref_key: "editor",
				ref: s,
				kind: "timed_charge"
			}, null, 512), u.value ? (W(), K(Vc, {
				key: 0,
				domain: "switch",
				"entity-key": "timed_charge_enabled"
			})) : X("", !0)])) : a.value === 1 || a.value === 2 ? (W(), K(Nh, {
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
			])) : (W(), G("div", rg, [J(Yh, {
				ref_key: "editor",
				ref: s,
				hass: e.hass
			}, null, 8, ["hass"])])),
			q("footer", {
				class: "guide-row",
				"aria-busy": c.value
			}, [
				a.value ? (W(), G("button", {
					key: 0,
					type: "button",
					class: "guide-button guide-back",
					disabled: p.value || c.value,
					onClick: r[2] ||= (e) => h(a.value - 1)
				}, I(i.value ? "Zurück" : "Back"), 9, ag)) : X("", !0),
				l.value ? (W(), G("p", og, I(i.value ? "Abschluss fehlgeschlagen. Bitte erneut versuchen." : "Could not finish. Please try again."), 1)) : c.value ? (W(), G("p", sg, I(i.value ? "Wird abgeschlossen …" : "Finishing …"), 1)) : p.value ? (W(), G("p", cg, I(i.value ? "Bitte schließe die Bearbeitung vor dem nächsten Schritt ab." : "Finish editing before continuing."), 1)) : X("", !0),
				q("button", {
					type: "button",
					class: "guide-button guide-next",
					disabled: p.value || c.value,
					onClick: r[3] ||= (e) => h(a.value + 1)
				}, [Y(I(a.value === m.value.length - 1 ? i.value ? "Fertig" : "Finish" : i.value ? "Weiter" : "Next"), 1), J(Q, { name: "next" })], 8, lg)
			], 8, ig)
		]));
	}
}), [["styles", [".setup-guide{gap:16px;min-width:0;display:grid}.setup-guide>*{min-width:0}.guide-head,.guide-basic{padding:clamp(16px,2.4cqi,28px)}.guide-head{background:linear-gradient(112deg, var(--sax-surface), color-mix(in srgb, #00b09c 12%, var(--sax-surface)))}.guide-row,.guide-head strong{justify-content:space-between;align-items:center;gap:12px;display:flex}.guide-row{flex-wrap:wrap}.guide-head strong{font-size:17px;font-weight:550}.guide-head ol{grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:20px 0;padding:0;list-style:none;display:grid}.guide-head li{border-top:4px solid var(--sax-border);color:var(--sax-muted);padding-top:8px}.guide-head li.reached{border-color:var(--sax-green)}.guide-head li[aria-current]{color:var(--sax-green);font-weight:600}.guide-head h2{letter-spacing:-.03em;margin:0;scroll-margin-top:155px;font-size:clamp(21px,3cqi,30px);font-weight:550}.guide-head h2 span{color:var(--sax-green);margin-right:8px;font-size:.65em}.guide-head p{max-width:84ch;margin-bottom:0}.guide-next{margin-left:auto}.guide-basic{gap:20px;display:grid}@container sax-content (width<=600px){.guide-head li{padding:0;font-size:0}.guide-head ol{margin:12px 0}.guide-head strong{gap:6px;font-size:15px}.guide-head .guide-close{padding:8px}}"]]]);
function dg(e, t) {
	return e === null ? null : e * t / 36e5;
}
function fg(e, t) {
	return e === null || t === null ? null : t - e;
}
function pg(e) {
	let t = new Map(e.rows.map((e) => [e[0], e])), { preview: n, now: r } = e, i = 0, a = 0, o = 0, s = 0, c = 0, l = 0, u = 0, d = 0, f = 0, p = e.nights.map((p) => {
		let m = [], h = 0, g = 0, _ = 0, v = 0, y = 0, b = null;
		for (let s = p.start; s < p.end; s += 900) {
			let u = t.get(s), d = u?.[1] ?? 0, f = u && d > 0 ? u[2] / 1e3 : null, x = s >= r && d === 0, S = (s - Math.floor(r / 900) * 900) / 900, C = x && e.recording && n.solar && s < n.solar, w = dg(u?.[6] ?? (C ? n.projection[S] ?? null : null), d || 900), T = dg(u?.[5] ?? (C ? n.live : null), d || 900), E = w ?? T, D = u?.[7] ?? (C ? n.solar : null);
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
function mg(e, t) {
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
function hg(e) {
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
function gg(e, t, n) {
	let r = n === "de", i = hg(t), a = (e) => e === null ? "" : String(+e.toFixed(7)).replace(".", r ? "," : "."), o = [r ? "Beginn;Ende;Prognosezeitpunkt;Methode;Prognose_kWh;Ist_kWh;Prognose_minus_Ist_kWh;Gültige_Minuten;Qualität;Quelle;Saisonal_kWh;Kurzzeit_kWh;Solarstart" : "Start;End;Issued;Method;Forecast_kWh;Actual_kWh;Forecast_minus_actual_kWh;Valid_minutes;Quality;Source;Seasonal_kWh;Short_term_kWh;Solar_start"];
	for (let t of e) for (let e of t.slots) o.push([
		i(e.start),
		i(e.start + 900),
		i(e.issued),
		e.seasonal === null ? e.short === null ? "" : "short_term" : "seasonal",
		a(e.predicted),
		a(e.actual),
		a(fg(e.actual, e.predicted)),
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
//#region src/useConsumption.ts
function _g(e) {
	let t = [
		"smartmeter_power",
		"charge_power",
		"discharge_power",
		"soc",
		"battery_capacity",
		"bridge_charge_plan"
	].map((t) => e?.entity("sensor", t)?.metadata.entity_id);
	return t.every(Boolean) ? t.join("|") : void 0;
}
function vg(e) {
	let t = Fn(bs), n = Z(() => _g(t)), r = /* @__PURE__ */ qt();
	return B([
		n,
		t.ready,
		() => e.hass?.connection,
		() => e.entryId
	], ([t, n, , i], a, o) => {
		if (r.value = void 0, !t || !n || !i) return;
		let s = !0, c = !1;
		async function l() {
			if (!(c || document.hidden)) {
				c = !0;
				try {
					let t = await e.hass?.callWS?.({
						type: "sax_power/dashboard/consumption/get",
						entry_id: i,
						preview_only: !0
					});
					s && (r.value = t);
				} catch {
					s && (r.value = void 0);
				} finally {
					c = !1;
				}
			}
		}
		l();
		let u = window.setInterval(l, 6e4);
		document.addEventListener("visibilitychange", l), o(() => {
			s = !1, window.clearInterval(u), document.removeEventListener("visibilitychange", l);
		});
	}, { immediate: !0 }), {
		sources: n,
		preview: r
	};
}
function yg(e) {
	let t = Fn(bs), n = /* @__PURE__ */ qt(), r = /* @__PURE__ */ L(), i = /* @__PURE__ */ L(), a = /* @__PURE__ */ qt({ days: 1 }), o = Z(() => t?.ready.value ?? !0), s = 0;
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
	B([
		o,
		() => e.hass.connection,
		() => e.entryId,
		() => _g(t),
		() => t?.entity("switch", "bridge_charge_enabled")?.metadata.can_control
	], () => {
		s++, n.value = void 0, r.value = void 0, o.value && c();
	}, { immediate: !0 });
	let u = window.setInterval(() => {
		o.value && !document.hidden && !i.value && "days" in a.value && c();
	}, 6e4);
	return lr(() => {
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
//#region src/batteryStyle.ts
var bg = [
	"ring",
	"glass",
	"segments"
];
function xg(e) {
	let t = Z(() => "sax_power.battery_style." + (e() ?? "preview")), n = /* @__PURE__ */ L("ring"), r = /* @__PURE__ */ L(!1);
	B(t, (e) => {
		r.value = !1;
		try {
			let t = window.localStorage.getItem(e);
			n.value = bg.find((e) => e === t) ?? "ring";
		} catch {
			n.value = "ring";
		}
	}, { immediate: !0 });
	function i() {
		n.value = bg[(bg.indexOf(n.value) + 1) % bg.length];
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
var Sg = {};
function Cg(e, t) {
	return W(), G("defs", null, [...t[0] ||= [
		q("linearGradient", {
			id: "sp-ice",
			x1: ".2",
			y1: ".1",
			x2: ".8",
			y2: "1"
		}, [
			q("stop", { "stop-color": "#f8ffff" }),
			q("stop", {
				offset: ".52",
				"stop-color": "#d0e7f2"
			}),
			q("stop", {
				offset: "1",
				"stop-color": "#8cb1c6"
			})
		], -1),
		q("linearGradient", {
			id: "sp-shell",
			x1: ".13",
			y1: "0",
			x2: ".7",
			y2: "1"
		}, [
			q("stop", { "stop-color": "#fcffff" }),
			q("stop", {
				offset: ".4",
				"stop-color": "#effaff"
			}),
			q("stop", {
				offset: "1",
				"stop-color": "#c5e0e9"
			})
		], -1),
		q("linearGradient", {
			id: "sp-wall",
			x1: "0",
			y1: ".43",
			x2: "1",
			y2: ".6"
		}, [q("stop", { "stop-color": "#7aabbc" }), q("stop", {
			offset: "1",
			"stop-color": "#d3eef6"
		})], -1),
		q("linearGradient", {
			id: "sp-roof",
			x1: ".34",
			y1: ".11",
			x2: ".55",
			y2: ".94"
		}, [
			q("stop", { "stop-color": "#55778f" }),
			q("stop", {
				offset: ".46",
				"stop-color": "#34576e"
			}),
			q("stop", {
				offset: "1",
				"stop-color": "#19374d"
			})
		], -1),
		q("linearGradient", {
			id: "sp-pane",
			x1: "0",
			y1: "0",
			x2: ".4",
			y2: "1"
		}, [
			q("stop", { "stop-color": "#1b4259" }),
			q("stop", {
				offset: ".48",
				"stop-color": "#29647b"
			}),
			q("stop", {
				offset: ".51",
				"stop-color": "#498299"
			}),
			q("stop", {
				offset: "1",
				"stop-color": "#b0e8e8"
			})
		], -1),
		q("linearGradient", {
			id: "sp-tree",
			x1: ".2",
			y1: ".1",
			x2: ".9",
			y2: ".9"
		}, [
			q("stop", { "stop-color": "#8de5b9" }),
			q("stop", {
				offset: ".44",
				"stop-color": "#35b69b"
			}),
			q("stop", {
				offset: "1",
				"stop-color": "#107364"
			})
		], -1),
		q("linearGradient", {
			id: "sp-steel",
			x1: "0",
			x2: "1",
			y1: ".1",
			y2: ".82"
		}, [
			q("stop", { "stop-color": "#5087ae" }),
			q("stop", {
				offset: ".24",
				"stop-color": "#e4faff"
			}),
			q("stop", {
				offset: ".46",
				"stop-color": "#80b3d2"
			}),
			q("stop", {
				offset: ".76",
				"stop-color": "#5883a4"
			}),
			q("stop", {
				offset: "1",
				"stop-color": "#385876"
			})
		], -1),
		q("radialGradient", { id: "sp-shadow" }, [q("stop", {
			"stop-color": "#143c4b",
			"stop-opacity": ".38"
		}), q("stop", {
			offset: "1",
			"stop-color": "#143c4b",
			"stop-opacity": "0"
		})], -1),
		q("radialGradient", {
			id: "sp-solar",
			cx: ".28",
			cy: ".2",
			r: ".83"
		}, [
			q("stop", { "stop-color": "#fffaaf" }),
			q("stop", {
				offset: ".6",
				"stop-color": "#ffd169"
			}),
			q("stop", {
				offset: "1",
				"stop-color": "#ed9318"
			})
		], -1),
		q("g", { id: "sp-shrub" }, [
			q("ellipse", {
				rx: "13",
				ry: "5",
				cy: "0",
				cx: "4",
				fill: "url(#sp-shadow)"
			}),
			q("path", {
				d: "M0 -20V0",
				stroke: "#528482",
				"stroke-width": "2.8",
				"stroke-linecap": "round"
			}),
			q("path", {
				d: "M0 -41C-8 -41 -12 -24 -11 -17Q-10 -7 0 -7Q11 -7 11 -18C11 -26 7 -41 0 -41Z",
				fill: "url(#sp-tree)"
			}),
			q("path", {
				d: "M-1 -36Q-7 -30 -7 -21",
				stroke: "#c6ffdd",
				fill: "none",
				"stroke-width": "2.1",
				opacity: ".53",
				"stroke-linecap": "round"
			})
		], -1),
		q("symbol", {
			id: "sp-home",
			viewBox: "0 0 160 148"
		}, [
			q("ellipse", {
				cx: "80",
				cy: "119",
				rx: "80",
				ry: "24",
				fill: "url(#sp-shadow)"
			}),
			q("path", {
				d: "M9 112L76 93 151 107V114Q151 117 147 118L86 139Q81 141 75 139L12 122Q9 121 9 118Z",
				fill: "url(#sp-wall)",
				stroke: "#82aebb",
				"stroke-width": ".8"
			}),
			q("path", {
				d: "M12 112L69 94Q74 92 80 93L147 105Q156 108 146 112L86 134Q81 136 74 134L13 118Q4 115 12 112Z",
				fill: "url(#sp-shell)",
				stroke: "#fff",
				"stroke-width": "1.5"
			}),
			q("path", {
				d: "M25 108L88 91 142 105 85 130Z",
				fill: "#779fa9",
				opacity: ".45"
			}),
			q("use", {
				href: "#sp-shrub",
				transform: "translate(22 106) scale(.93 1.14)"
			}),
			q("path", {
				d: "M32 62L59 24 88 68V125L32 110Z",
				fill: "url(#sp-shell)",
				stroke: "#84aecc",
				"stroke-width": "1.1"
			}),
			q("path", {
				d: "M88 68L136 52V107L88 125Z",
				fill: "url(#sp-wall)",
				stroke: "#7199aa",
				"stroke-width": "1.1"
			}),
			q("path", {
				d: "M88 68L136 51V64L88 82Z",
				fill: "#23495c",
				opacity: ".24"
			}),
			q("path", {
				d: "M30 69L59 31 88 81L90 66 59 23 30 55Z",
				fill: "#48657c",
				opacity: ".22"
			}),
			q("path", {
				d: "M23 60L59 15 112 4 80 43Z",
				fill: "url(#sp-ice)"
			}),
			q("path", {
				d: "M59 15L112 4 145 54 94 72Z",
				fill: "url(#sp-roof)",
				stroke: "#668ca3",
				"stroke-width": "1.2",
				"stroke-linejoin": "round"
			}),
			q("path", {
				d: "M70 13L104 69M80 11L114 65M91 9L125 61M102 7L135 57",
				fill: "none",
				stroke: "#bce6f6",
				"stroke-width": "1.2",
				opacity: ".36"
			}),
			q("path", {
				d: "M94 72L145 54V60L94 78Z",
				fill: "#18374e"
			}),
			q("path", {
				d: "M22 60L59 14 95 71V78L90 77 59 28 26 67 22 66Z",
				fill: "url(#sp-ice)",
				stroke: "#416077",
				"stroke-linejoin": "round",
				"stroke-width": "1.2"
			}),
			q("path", {
				d: "M23 60L59 15 94 71 145 54M59 15L112 4",
				fill: "none",
				stroke: "#f1ffff",
				"stroke-width": "2.3",
				"stroke-linejoin": "round"
			}),
			q("g", { transform: "matrix(1 .26 0 1 32 59)" }, [
				q("rect", {
					x: "17",
					y: "-13",
					width: "18",
					height: "17",
					rx: "1.3",
					fill: "url(#sp-pane)",
					stroke: "#d4edf0",
					"stroke-width": "2"
				}),
				q("path", {
					d: "M26 -12V4M17 -5H35",
					stroke: "#caeef2",
					"stroke-width": "1.5"
				}),
				q("path", {
					d: "M0 13H56V17H0Z",
					fill: "#90b5c5"
				}),
				q("path", {
					d: "M-2 12H56V15H-2Z",
					fill: "#fff"
				}),
				q("rect", {
					x: "7",
					y: "21",
					width: "16",
					height: "23",
					rx: ".8",
					fill: "url(#sp-pane)",
					stroke: "#e9f8fe",
					"stroke-width": "1"
				}),
				q("path", {
					d: "M15 22V44",
					stroke: "#dbf2ff",
					"stroke-width": "1.6"
				}),
				q("rect", {
					x: "31",
					y: "20",
					width: "16",
					height: "31.5",
					rx: ".7",
					fill: "#214358"
				}),
				q("rect", {
					x: "34",
					y: "22",
					width: "10",
					height: "18",
					rx: ".7",
					fill: "#ffe5a0"
				}),
				q("path", {
					d: "M46 40V44",
					stroke: "#effeff",
					"stroke-width": "1.6",
					"stroke-linecap": "round"
				}),
				q("path", {
					d: "M27 51H49L45 54H23Z",
					fill: "#99baca"
				})
			]),
			q("g", { transform: "matrix(1 -.36 0 1 88 74)" }, [
				q("rect", {
					x: "5",
					y: "18",
					width: "38",
					height: "29",
					fill: "url(#sp-pane)",
					stroke: "#486c7d",
					"stroke-width": "1"
				}),
				q("path", {
					d: "M5 29L15 18H26L5 39ZM25 47L43 29V36L32 47Z",
					fill: "#fff",
					opacity: ".22"
				}),
				q("path", {
					d: "M17 18V47M30 18V47",
					stroke: "#d6edf0",
					"stroke-width": "2.3"
				}),
				q("path", {
					d: "M0 13H49V16H0Z",
					fill: "#bcdce7"
				})
			]),
			q("use", {
				href: "#sp-shrub",
				transform: "translate(139 111) scale(.95 1.21)"
			}),
			q("use", {
				href: "#sp-shrub",
				transform: "translate(126 118) scale(.7 .57)"
			}),
			q("use", {
				href: "#sp-shrub",
				transform: "translate(29 115) scale(.7 .64)"
			})
		], -1),
		q("g", {
			id: "sp-isolator",
			"stroke-linecap": "round",
			"stroke-linejoin": "round"
		}, [
			q("path", {
				d: "M0 0V14",
				stroke: "#153c54",
				"stroke-width": "2.5"
			}),
			q("path", {
				d: "M-2 3H2M-2 7H2M-2 11H2",
				stroke: "#2688b6",
				"stroke-width": "3.1"
			}),
			q("path", {
				d: "M-2 2H1M-2 6H1M-2 10H1",
				stroke: "#baeaff",
				"stroke-width": "1.2"
			})
		], -1),
		q("g", {
			id: "sp-truss",
			fill: "none",
			"stroke-linejoin": "round",
			"stroke-linecap": "round"
		}, [
			q("path", {
				d: "M-31 0L-13 -6H13L31 0M-19 0L-9 -5M19 0L9 -5",
				stroke: "#496884",
				"stroke-width": "2.7"
			}),
			q("path", {
				d: "M-32 0H32",
				stroke: "#335673",
				"stroke-width": "5"
			}),
			q("path", {
				d: "M-32 -1H32",
				stroke: "url(#sp-steel)",
				"stroke-width": "2.8"
			}),
			q("use", {
				href: "#sp-isolator",
				x: "-29",
				y: "2"
			}),
			q("use", {
				href: "#sp-isolator",
				x: "29",
				y: "2"
			})
		], -1),
		q("symbol", {
			id: "sp-grid",
			viewBox: "0 0 160 148"
		}, [
			q("ellipse", {
				cx: "80",
				cy: "126",
				rx: "68",
				ry: "20",
				fill: "url(#sp-shadow)"
			}),
			q("path", {
				d: "M27 120L74 109Q79 108 84 109L133 119V126Q133 128 129 129L86 141Q81 143 75 141L31 130Q27 129 27 126Z",
				fill: "url(#sp-wall)",
				stroke: "#87acc1",
				"stroke-width": "1"
			}),
			q("path", {
				d: "M30 118L74 108Q79 107 84 108L130 117Q137 120 130 122L85 136Q80 138 75 136L30 124Q24 121 30 118Z",
				fill: "url(#sp-shell)",
				stroke: "#fff",
				"stroke-width": "1.6"
			}),
			q("path", {
				d: "M51 125L76 114 110 120 91 131Z",
				fill: "#83b9cc",
				opacity: ".6"
			}),
			q("g", {
				stroke: "#537a96",
				"stroke-width": "1.65",
				fill: "none",
				"stroke-linecap": "round"
			}, [q("path", { d: "M5 33Q26 54 49 47M111 47Q134 48 155 32M5 67Q20 82 40 77M120 77Q139 80 155 66M5 54Q26 69 44 66M116 66Q133 68 155 51" })]),
			q("g", {
				fill: "none",
				"stroke-linejoin": "round",
				"stroke-linecap": "round"
			}, [
				q("path", {
					d: "M65 118L84 10 110 120M70 89L109 119M74 63L104 89M72 91L98 64M64 118L102 92",
					stroke: "#7296ac",
					"stroke-width": "3"
				}),
				q("path", {
					d: "M56 126L83 116 102 129M56 126L67 87 75 31 80 8 86 31 93 87 102 129M69 77H91M65 97H95",
					stroke: "#33516b",
					"stroke-width": "5.25"
				}),
				q("path", {
					d: "M56 126L67 87 75 31 80 8 86 31 93 87 102 129M69 77H91M65 97H95",
					stroke: "url(#sp-steel)",
					"stroke-width": "3.4"
				}),
				q("path", {
					d: "M57 124L95 97 69 76 89 53 75 32M101 127L65 97 91 76 72 53 85 32",
					stroke: "#345470",
					"stroke-width": "3.8"
				}),
				q("path", {
					d: "M57 123L95 96 69 75 89 52 75 31M101 126L65 96 91 75 72 52 85 31",
					stroke: "#95c7e0",
					"stroke-width": "1.5"
				}),
				q("path", {
					d: "M51 125L60 128M96 128L106 130M106 119L113 120",
					stroke: "#3b637e",
					"stroke-width": "5.5"
				}),
				q("path", {
					d: "M51 123L60 126M96 126L106 128M106 117L113 118",
					stroke: "#91b9d1",
					"stroke-width": "2"
				})
			]),
			q("use", {
				href: "#sp-truss",
				transform: "translate(80 31) scale(1.05 1)"
			}),
			q("use", {
				href: "#sp-truss",
				transform: "translate(80 59) scale(1.38 1.1)"
			}),
			q("path", {
				d: "M80 9V4",
				stroke: "#374e6d",
				"stroke-width": "3",
				"stroke-linecap": "round"
			}),
			q("circle", {
				cx: "80",
				cy: "4",
				r: "2.8",
				fill: "#f0995b"
			})
		], -1),
		q("symbol", {
			id: "sp-sun",
			viewBox: "-25 -25 50 50"
		}, [q("g", {
			fill: "none",
			stroke: "#efa62e",
			"stroke-width": "3.5",
			"stroke-linecap": "round"
		}, [q("path", { d: "M0 -18V-22M0 18V22M18 0H22M-18 0H-22M12.7 12.7L15.6 15.6M-12.7 -12.7L-15.6 -15.6M-12.7 12.7L-15.6 15.6M12.7 -12.7L15.6 -15.6" })]), q("circle", {
			r: "13",
			fill: "url(#sp-solar)",
			stroke: "#f5b445"
		})], -1),
		q("linearGradient", {
			id: "sp-cells",
			x1: "0",
			x2: ".95",
			y1: "0",
			y2: ".86"
		}, [
			q("stop", { "stop-color": "#557cbb" }),
			q("stop", {
				offset: ".36",
				"stop-color": "#245998"
			}),
			q("stop", {
				offset: ".6",
				"stop-color": "#134273"
			}),
			q("stop", {
				offset: "1",
				"stop-color": "#142d52"
			})
		], -1),
		q("linearGradient", {
			id: "sp-plug",
			x1: ".2",
			x2: ".83",
			y1: "0",
			y2: "1"
		}, [
			q("stop", { "stop-color": "#536f89" }),
			q("stop", {
				offset: ".42",
				"stop-color": "#172e4b"
			}),
			q("stop", {
				offset: "1",
				"stop-color": "#0d1434"
			})
		], -1),
		q("linearGradient", {
			id: "sp-radiance",
			x1: "0",
			x2: ".64",
			y1: "0",
			y2: "1"
		}, [
			q("stop", {
				"stop-color": "#edffff",
				"stop-opacity": ".85"
			}),
			q("stop", {
				offset: ".35",
				"stop-color": "#c1e8ff",
				"stop-opacity": ".27"
			}),
			q("stop", {
				offset: "1",
				"stop-color": "#94d5ff",
				"stop-opacity": ".01"
			})
		], -1),
		q("g", { id: "sp-tile" }, [
			q("ellipse", {
				cx: "80",
				cy: "126",
				rx: "72",
				ry: "17",
				fill: "url(#sp-shadow)"
			}),
			q("path", {
				d: "M20 115L77 102 140 114V123Q140 126 136 127L87 142Q82 144 77 142L24 128Q20 127 20 124Z",
				fill: "url(#sp-wall)",
				stroke: "#82aabd"
			}),
			q("path", {
				d: "M24 113L74 100Q79 99 84 100L136 111Q144 114 136 118L86 134Q82 136 76 134L24 120Q16 117 24 113Z",
				fill: "url(#sp-shell)",
				stroke: "#f4ffff",
				"stroke-width": "2"
			})
		], -1),
		q("symbol", {
			id: "sp-pv",
			viewBox: "0 0 160 148"
		}, [
			q("use", { href: "#sp-tile" }),
			q("use", {
				href: "#sp-sun",
				x: "85",
				y: "0",
				width: "69",
				height: "69"
			}),
			q("path", {
				d: "M40 118L98 105 122 114 73 129Z",
				fill: "#739eaf",
				opacity: ".47"
			}),
			q("path", {
				d: "M51 78V113L45 117 59 120 66 116V78M96 90V122L104 124 112 121V84",
				fill: "url(#sp-steel)",
				stroke: "#3b637a",
				"stroke-width": "1.5"
			}),
			q("path", {
				d: "M11 92L41 28 150 51 149 57 118 121 11 99Z",
				fill: "url(#sp-steel)",
				stroke: "#385770",
				"stroke-width": "1.5",
				"stroke-linejoin": "round"
			}),
			q("g", { transform: "matrix(1 .204 -.51 1 43 27)" }, [
				q("rect", {
					x: "-2",
					y: "-2",
					width: "110",
					height: "69",
					rx: "3",
					fill: "url(#sp-ice)",
					stroke: "#f7ffff",
					"stroke-width": "2"
				}),
				q("rect", {
					x: "1",
					y: "1",
					width: "104",
					height: "63",
					rx: "1.5",
					fill: "url(#sp-cells)",
					stroke: "#183452",
					"stroke-width": "1.6"
				}),
				q("path", {
					d: "M14 1V64M40 1V64M66 1V64M92 1V64M1 11.5H105M1 32.5H105M1 53.5H105",
					fill: "none",
					stroke: "#90c2e9",
					"stroke-width": ".92"
				}),
				q("path", {
					d: "M27 1V64M53 1V64M79 1V64M1 22H105M1 43H105",
					fill: "none",
					stroke: "#c7e5ff",
					"stroke-width": "1.7"
				}),
				q("path", {
					d: "M1 1H70L35 64H1ZM78 1H89L55 64H44Z",
					fill: "url(#sp-radiance)",
					opacity: ".67"
				}),
				q("path", {
					d: "M0 65H105",
					stroke: "#fff",
					"stroke-width": "1.8"
				})
			])
		], -1),
		q("symbol", {
			id: "sp-ev",
			viewBox: "0 0 160 148"
		}, [
			q("use", { href: "#sp-tile" }),
			q("ellipse", {
				cx: "78",
				cy: "117",
				rx: "42",
				ry: "8",
				fill: "url(#sp-shadow)"
			}),
			q("path", {
				d: "M53 87L84 91 93 86V114L82 121 53 116Z",
				fill: "url(#sp-steel)",
				stroke: "#517b94",
				"stroke-width": "1.6"
			}),
			q("path", {
				d: "M84 91V120L93 114V86Z",
				fill: "#47647e"
			}),
			q("path", {
				d: "M38 18L60 8Q65 6 70 7L111 13Q121 15 121 26V79Q121 86 115 90L97 100Z",
				fill: "url(#sp-wall)",
				stroke: "#7193ac",
				"stroke-width": "1.8"
			}),
			q("path", {
				d: "M41 18L62 8Q65 7 70 8L110 14Q115 14 118 18L96 30Z",
				fill: "url(#sp-shell)",
				stroke: "#f0fcff",
				"stroke-width": "1.8"
			}),
			q("g", { transform: "matrix(1 .14 0 1 32 15)" }, [
				q("rect", {
					x: "0",
					y: "0",
					width: "72",
					height: "77",
					rx: "13",
					fill: "url(#sp-ice)",
					stroke: "#577e9c",
					"stroke-width": "1.6"
				}),
				q("rect", {
					x: "2",
					y: "1",
					width: "68",
					height: "73",
					rx: "12",
					fill: "url(#sp-shell)",
					stroke: "#fff",
					"stroke-width": "2"
				}),
				q("rect", {
					x: "10",
					y: "8",
					width: "52",
					height: "53",
					rx: "10",
					fill: "url(#sp-plug)",
					stroke: "#5d849d",
					"stroke-width": "1.5"
				}),
				q("path", {
					d: "M12 32V18Q12 10 20 10H54L39 26Z",
					fill: "url(#sp-radiance)",
					opacity: ".54"
				}),
				q("path", {
					d: "M38 15L23 36H34L31 52 49 29H38Z",
					fill: "#88f8df",
					stroke: "#d7fff8",
					"stroke-linejoin": "round",
					"stroke-width": "1.6"
				}),
				q("rect", {
					x: "24",
					y: "65",
					width: "24",
					height: "3",
					rx: "1.5",
					fill: "#199a9d"
				})
			]),
			q("path", {
				d: "M104 71C129 77 105 119 130 116C154 114 139 66 137 57",
				fill: "none",
				stroke: "#152c44",
				"stroke-width": "7.5",
				"stroke-linecap": "round"
			}),
			q("path", {
				d: "M104 69C129 75 105 117 130 114C154 112 139 64 137 55",
				fill: "none",
				stroke: "#56809f",
				"stroke-width": "2.1",
				"stroke-linecap": "round"
			}),
			q("path", {
				d: "M121 39L134 41Q140 42 141 49L143 62 133 65 127 54 121 55Z",
				fill: "url(#sp-plug)",
				stroke: "#0f243d",
				"stroke-width": "1"
			}),
			q("path", {
				d: "M122 39L134 41Q140 42 140 47L140 52 132 53 129 47 122 47Z",
				fill: "url(#sp-ice)",
				stroke: "#fff",
				"stroke-width": "1.3"
			})
		], -1)
	]]);
}
var wg = /*#__PURE__*/ wo(Sg, [["render", Cg]]), Tg = { class: "energy-stage" }, Eg = ["viewBox"], Dg = ["id"], Og = ["d"], kg = ["data-flow"], Ag = ["x", "y"], jg = ["d"], Mg = ["d"], Ng = ["d"], Pg = ["d"], Fg = ["d", "marker-mid"], Ig = [
	"href",
	"x",
	"y",
	"width",
	"height"
], Lg = ["transform"], Rg = { class: "energy-description" }, zg = {
	class: "energy-note",
	role: "status"
}, Bg = /*#__PURE__*/ wo(/* @__PURE__ */ V({
	__name: "EnergyFlow",
	props: {
		hass: { type: Object },
		balance: { type: null },
		gridLabel: { type: String },
		gridReading: { type: String }
	},
	setup(e) {
		let t = e, n = Fn(bs), r = Z(() => n.language.value === "de"), i = Z(() => n.energy.value?.sources), a = Z(() => t.balance), o = Z(() => !!i.value?.pv.length), s = Z(() => !!i.value?.wallboxes.length), c = Z(() => o.value || s.value), l = Z(() => {
			let e = (a.value.ev ?? 0) < 0, n = (i.value?.wallboxes.length ?? 0) > 1, o = a.value.deviation?.kind === "ev" && a.value.home !== null, s = r.value ? "Hausverbrauch" : "Home use";
			return {
				pv: r.value ? "PV-Produktion" : "Solar production",
				ev: r.value ? (n ? "Wallboxen" : "Wallbox") + (e ? " · Abgabe" : "") : (n ? "Chargers" : "Charger") + (e ? " · Supply" : ""),
				battery: r.value ? "Speicher" : "Battery",
				grid: t.gridLabel,
				unknown: r.value ? "Quelle unbekannt" : "Unknown source",
				home: o ? r.value ? "Haus + Auto" : "Home + EV" : s
			};
		}), u = Z(() => {
			let e = ["grid", "home"];
			return o.value && e.push("pv"), s.value && e.push("ev"), e.map((e) => {
				let n = e === "pv" || e === "ev", r = e === "pv" || e === "grid", i = a.value[e];
				return {
					key: e,
					top: n,
					left: r,
					x: r ? 78 : 402,
					y: n ? 122 : c.value ? 330 : 214,
					size: c.value ? 112 : 132,
					reading: e === "grid" ? t.gridReading : i === null ? "–" : ks(i, t.hass)
				};
			});
		}), d = {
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
		}, f = {
			"grid-battery": "M100 245Q172 244 197 216T221 164",
			"battery-home": "M259 164Q263 197 289 219T368 241",
			"grid-home": "M108 255H240H366"
		};
		function p(e) {
			if (e.from === "unknown") {
				let t = e.to === "grid", n = t ? 24 : c.value ? 110 : 85, r = c.value ? 224 : t ? 106 : 94;
				return {
					d: t ? `M${n + 6} ${r + 15}l14 31 14 31` : `M${n + 16} ${r}h27h32`,
					reverse: !1,
					origin: {
						x: n,
						y: r
					}
				};
			}
			let t = c.value ? d : f, n = t[e.from + "-" + e.to];
			return {
				d: n || t[e.to + "-" + e.from],
				reverse: !n,
				origin: null
			};
		}
		let m = Z(() => a.value.routes.map((e) => ({
			...e,
			...p(e)
		}))), h = Z(() => {
			let { deviation: e, estimated: t } = a.value;
			if (e) {
				let n = r.value ? "Abweichung über 100 W" : "Difference over 100 W";
				if (e.kind === "unclear") {
					if (!c.value) return n;
					let e = r.value ? "Ursache unklar" : "Cause unclear", i = r.value ? "Wege geschätzt" : "Estimated flows";
					return [
						n,
						e,
						...t ? [i] : []
					].join(" · ");
				}
				let a = (i.value?.wallboxes.length ?? 0) > 1 && e.kind === "ev" ? " " + (e.index + 1) : "", o = e.kind === "pv" ? r.value ? "PV-Wert" : "Solar reading" : (r.value ? "Wallbox" : "Charger") + a;
				return r.value ? `${o} ausgeblendet · ${n}` : `${o} hidden · ${n}`;
			}
			return t && (!a.value.pv || !a.value.home) ? r.value ? "Rechnerische Verteilung auf die Verbraucher" : "Estimated distribution among loads" : t ? r.value ? "Rechnerische Verteilung · PV zuerst für das Haus" : "Estimated distribution · Solar supplies the home first" : a.value.home === null ? !o.value && i.value && i.value.pv_mode === "unmetered" ? r.value ? "Für den Hausverbrauch fehlt die PV-Messung." : "A solar reading is needed for home use." : r.value ? "Leistungsbilanz unvollständig" : "Incomplete power readings" : "";
		});
		return (t, n) => (W(), G("div", { class: F(["energy-flow", { "energy-flow--expanded": c.value }]) }, [
			q("div", Tg, [(W(), G("svg", {
				class: "energy-diagram",
				viewBox: c.value ? "0 0 480 452" : "0 0 480 348",
				"aria-hidden": "true"
			}, [
				J(wg),
				q("defs", null, [(W(), G(U, null, H(["forward", "reverse"], (e) => q("marker", {
					key: e,
					id: "flow-" + e,
					markerUnits: "userSpaceOnUse",
					markerWidth: "20",
					markerHeight: "20",
					refX: "10",
					refY: "10",
					orient: "auto"
				}, [q("path", {
					d: e === "forward" ? "M6 3L14 10L6 17" : "M14 3L6 10L14 17",
					stroke: "currentColor",
					fill: "none",
					"stroke-width": "3.5",
					"stroke-linecap": "round",
					"stroke-linejoin": "round"
				}, null, 8, Og)], 8, Dg)), 64))]),
				(W(!0), G(U, null, H(m.value, (e) => (W(), G("g", {
					key: e.from + e.to,
					class: F(["energy-route", "energy-route--" + e.from]),
					"data-flow": e.from + "-" + e.to,
					style: oe({ "--speed": Math.max(.68, 1.66 - Math.sqrt(e.watts) * .014) + "s" })
				}, [
					e.origin ? (W(), G("text", {
						key: 0,
						x: e.origin.x,
						y: e.origin.y,
						fill: "currentColor",
						"text-anchor": "middle",
						"dominant-baseline": "central",
						stroke: "none",
						"font-size": "26",
						"font-weight": "600"
					}, " ? ", 8, Ag)) : X("", !0),
					q("path", {
						d: e.d,
						"stroke-width": "14",
						opacity: ".1"
					}, null, 8, jg),
					q("path", {
						d: e.d,
						"stroke-width": "5",
						opacity: ".68"
					}, null, 8, Mg),
					q("path", {
						d: e.d,
						"stroke-width": "1.5",
						stroke: "white",
						opacity: ".55"
					}, null, 8, Ng),
					q("path", {
						d: e.d,
						class: F(["energy-pulses", { "energy-pulses--reverse": e.reverse }])
					}, null, 10, Pg),
					q("path", {
						d: e.d,
						stroke: "none",
						"marker-mid": e.reverse ? "url(#flow-reverse)" : "url(#flow-forward)"
					}, null, 8, Fg)
				], 14, kg))), 128)),
				(W(!0), G(U, null, H(u.value, (e) => (W(), G("use", {
					key: e.key,
					href: "#sp-" + e.key,
					x: e.x - e.size / 2,
					y: e.y - e.size * .4625,
					width: e.size,
					height: e.size * .925
				}, null, 8, Ig))), 128)),
				q("g", { transform: c.value ? "translate(154 147) scale(.531)" : "translate(131 13) scale(.673)" }, [fr(t.$slots, "default")], 8, Lg)
			], 8, Eg)), (W(!0), G(U, null, H(u.value, (e) => (W(), G("div", {
				key: e.key,
				class: F(["energy-reading", ["energy-" + e.key, {
					"energy-reading--top": e.top,
					"energy-reading--left": e.left
				}]])
			}, [q("span", null, I(l.value[e.key]), 1), J(bl, { value: e.reading }, null, 8, ["value"])], 2))), 128))]),
			q("div", Rg, [(W(!0), G(U, null, H(m.value, (t) => (W(), G("span", { key: t.from + t.to }, I(l.value[t.from]) + " → " + I(l.value[t.to]) + " " + I(R(ks)(t.watts, e.hass)) + ". ", 1))), 128))]),
			q("small", zg, I(h.value), 1)
		], 2));
	}
}), [["styles", [".energy-flow{flex:1;min-width:0;max-width:540px;position:relative;container-type:inline-size}.energy-stage{position:relative}.energy-diagram{width:100%;display:block;overflow:visible}.energy-reading{text-align:center;letter-spacing:-.015em;overflow-wrap:anywhere;width:33%;font-size:clamp(12px,3.3cqi,16px);line-height:1.22;display:grid;position:absolute;bottom:1.5%;right:0}.energy-reading--top{top:2%;bottom:auto}.energy-reading--left{left:0;right:auto}.energy-reading span{color:var(--primary-text-color,#29474d)}.energy-reading strong{letter-spacing:-.04em;font-size:clamp(17px,5.1cqi,25px);font-weight:550}.energy-reading strong:not(:has(small)){font-size:clamp(13px,3.7cqi,18px)}.energy-reading .metric-reading small{font-size:.72em}.energy-note{text-align:center;min-block-size:1lh;color:var(--sax-muted);text-wrap:balance;margin-top:4px;font-size:13px;display:block}.energy-note:empty{visibility:hidden}.energy-description{clip-path:inset(50%);width:1px;height:1px;position:absolute;overflow:hidden}.energy-route{fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round}.energy-route--grid{color:#217dd5}.energy-route--battery{color:#00ab79}.energy-route--pv{color:#f2a014}.energy-route--ev{color:#9563ea}.energy-route--unknown{color:var(--sax-muted)}.energy-pulses{stroke-width:9px;stroke-dasharray:.1 62;animation:sax-flow var(--speed) linear infinite}.energy-pulses--reverse{animation-direction:reverse}@keyframes sax-flow{to{stroke-dashoffset:-62.1px}}@media (prefers-reduced-motion:reduce){.energy-pulses{display:none}}@container (width<=380px){.energy-flow--expanded .energy-note{min-block-size:2lh}.energy-reading{width:39%;right:-2%}.energy-reading--left{left:-2%;right:auto}.energy-reading--top{top:auto;bottom:84%}.energy-reading:not(.energy-reading--top){width:33.333%;font-size:clamp(11px,3.8cqi,12px);bottom:-3%}.energy-stage{margin-block:14px}}@container (width<=280px){.energy-flow--expanded .energy-stage{margin-top:24px}.energy-reading:not(.energy-reading--top){bottom:-5%}.energy-reading strong{font-size:16px}}"]]]), Vg = ["data-variant"], Hg = ["id"], Ug = ["id"], Wg = ["id"], Gg = ["id"], Kg = ["id"], qg = ["id"], Jg = ["id"], Yg = ["id"], Xg = ["id"], Zg = ["id"], Qg = ["id"], $g = ["id"], e_ = ["id"], t_ = ["id"], n_ = ["y"], r_ = ["id"], i_ = ["fill"], a_ = ["transform"], o_ = ["transform"], s_ = ["fill"], c_ = { key: 0 }, l_ = ["fill"], u_ = ["transform"], d_ = ["fill"], f_ = ["fill", "fill-opacity"], p_ = ["fill"], m_ = {
	key: 0,
	d: "M-19 27 V172",
	fill: "none",
	stroke: "var(--sax-charge)",
	"stroke-width": "3",
	"stroke-linecap": "round"
}, h_ = {
	key: 1,
	transform: "matrix(1 .4915 0 1 -59 -7)"
}, g_ = [
	"height",
	"y",
	"fill"
], __ = ["d"], v_ = ["transform"], y_ = ["d"], b_ = ["fill"], x_ = ["clip-path"], S_ = ["fill"], C_ = { key: 0 }, w_ = [
	"d",
	"transform",
	"opacity",
	"stroke-width"
], T_ = ["stroke-dasharray"], E_ = ["filter"], D_ = ["transform"], O_ = { key: 1 }, k_ = ["y"], A_ = [
	"y",
	"fill",
	"clip-path"
], j_ = ["d"], M_ = ["fill"], N_ = { key: 2 }, P_ = ["transform"], F_ = ["fill"], I_ = ["fill", "opacity"], L_ = ["d"], R_ = ["fill"], z_ = ["stroke"], B_ = ["color", "transform"], V_ = ["href"], H_ = ["transform"], U_ = ["fill", "stroke"], W_ = {
	class: "battery-display",
	x: "0",
	y: "6",
	"text-anchor": "middle",
	fill: "#f3ffff"
}, G_ = ["width"], K_ = /*#__PURE__*/ wo(/* @__PURE__ */ V({
	__name: "BatteryLevel",
	props: {
		value: { type: Number },
		variant: { type: null },
		display: { type: String }
	},
	setup(e) {
		let t = e, n = "battery-" + Kn(), r = (e) => "url(#" + n + "-" + e + ")", i = Z(() => Math.max(0, Math.min(100, t.value))), a = Z(() => t.variant === "ring"), o = Z(() => t.variant === "segments"), s = {
			glass: "matrix(.96 -.12 0 .99 87 54)",
			segments: "matrix(1.055 0 0 1.055 56.5 34)",
			ring: "matrix(.96 .12 0 .99 45 30)"
		}, c = Z(() => 212 - 2.08 * i.value), l = Z(() => Math.min(172, Math.max(0, c.value - 22)));
		return (t, u) => (W(), G("svg", {
			class: F(["battery-level", {
				"battery-level--low": i.value < 20,
				"battery-level--medium": i.value >= 20 && i.value < 50
			}]),
			"data-variant": e.variant,
			viewBox: "0 0 324 294",
			"aria-hidden": "true"
		}, [
			q("defs", null, [
				q("linearGradient", {
					id: n + "-shell",
					x2: "1",
					y2: ".33"
				}, [...u[0] ||= [Oi("<stop stop-color=\"#f8ffff\" stop-opacity=\".85\"></stop><stop offset=\".04\" stop-color=\"#b9e3ea\" stop-opacity=\".5\"></stop><stop offset=\".26\" stop-color=\"#f6ffff\" stop-opacity=\".75\"></stop><stop offset=\".55\" stop-color=\"#b7e5ed\" stop-opacity=\".5\"></stop><stop offset=\".92\" stop-color=\"#93b9ce\" stop-opacity=\".42\"></stop><stop offset=\"1\" stop-color=\"#daffff\" stop-opacity=\".7\"></stop>", 6)]], 8, Hg),
				q("linearGradient", {
					id: n + "-face",
					x1: "0",
					x2: ".95",
					y1: "0",
					y2: "1"
				}, [...u[1] ||= [Oi("<stop stop-color=\"#f8ffff\" stop-opacity=\".68\"></stop><stop offset=\".24\" stop-color=\"#e6fffe\" stop-opacity=\".33\"></stop><stop offset=\".46\" stop-color=\"#d8f8ff\" stop-opacity=\".07\"></stop><stop offset=\".88\" stop-color=\"#bbdbec\" stop-opacity=\".21\"></stop><stop offset=\"1\" stop-color=\"#d6fafb\" stop-opacity=\".55\"></stop>", 5)]], 8, Ug),
				q("linearGradient", {
					id: n + "-edge",
					x2: "1",
					y2: ".07"
				}, [...u[2] ||= [Oi("<stop stop-color=\"#6792a5\"></stop><stop offset=\".055\" stop-color=\"#f6ffff\"></stop><stop offset=\".16\" stop-color=\"#83a6b0\"></stop><stop offset=\".42\" stop-color=\"#badbe0\"></stop><stop offset=\".83\" stop-color=\"#71969e\"></stop><stop offset=\".96\" stop-color=\"#defdff\"></stop><stop offset=\"1\" stop-color=\"#63818e\"></stop>", 7)]], 8, Wg),
				q("linearGradient", {
					id: n + "-top",
					x2: ".4",
					y2: "1"
				}, [...u[3] ||= [
					q("stop", {
						"stop-color": "#e6fbff",
						"stop-opacity": ".72"
					}, null, -1),
					q("stop", {
						offset: ".54",
						"stop-color": "#a8d1dc",
						"stop-opacity": ".79"
					}, null, -1),
					q("stop", {
						offset: "1",
						"stop-color": "#efffff",
						"stop-opacity": ".88"
					}, null, -1)
				]], 8, Gg),
				q("linearGradient", {
					id: n + "-rim",
					x1: ".2",
					y1: ".1",
					x2: ".8",
					y2: "1"
				}, [...u[4] ||= [Oi("<stop stop-color=\"#fff\"></stop><stop offset=\".19\" stop-color=\"#b9dbe5\"></stop><stop offset=\".32\" stop-color=\"#fff\"></stop><stop offset=\".72\" stop-color=\"#78a8af\"></stop><stop offset=\".87\" stop-color=\"#f3ffff\"></stop><stop offset=\"1\" stop-color=\"#a2cacf\"></stop>", 6)]], 8, Kg),
				q("linearGradient", {
					id: n + "-tint",
					x1: ".1",
					y1: "0",
					x2: ".28",
					y2: "1"
				}, [...u[5] ||= [
					q("stop", { style: { "stop-color": "var(--sax-bright)" } }, null, -1),
					q("stop", {
						offset: ".15",
						style: { "stop-color": "var(--sax-charge)" }
					}, null, -1),
					q("stop", {
						offset: ".52",
						style: { "stop-color": "var(--sax-mid)" }
					}, null, -1),
					q("stop", {
						offset: "1",
						style: { "stop-color": "var(--sax-deep)" }
					}, null, -1)
				]], 8, qg),
				q("linearGradient", { id: n + "-water" }, [...u[6] ||= [
					q("stop", { style: { "stop-color": "var(--sax-charge)" } }, null, -1),
					q("stop", {
						offset: ".52",
						style: { "stop-color": "var(--sax-bright)" }
					}, null, -1),
					q("stop", {
						offset: ".98",
						style: { "stop-color": "var(--sax-charge)" }
					}, null, -1)
				]], 8, Jg),
				q("linearGradient", {
					id: n + "-screen",
					x2: ".5",
					y2: ".88"
				}, [...u[7] ||= [
					q("stop", { "stop-color": "#364a58" }, null, -1),
					q("stop", {
						offset: ".45",
						"stop-color": "#182831"
					}, null, -1),
					q("stop", {
						offset: ".46",
						"stop-color": "#0d1a26"
					}, null, -1),
					q("stop", {
						offset: "1",
						"stop-color": "#061421"
					}, null, -1)
				]], 8, Yg),
				q("linearGradient", {
					id: n + "-flash",
					x1: "0",
					y1: "0",
					x2: "1",
					y2: ".5"
				}, [...u[8] ||= [Oi("<stop stop-color=\"#fff\" stop-opacity=\".35\"></stop><stop offset=\".3\" stop-color=\"#fff\" stop-opacity=\".08\"></stop><stop offset=\".31\" stop-color=\"#fff\" stop-opacity=\"0\"></stop><stop offset=\".61\" stop-color=\"#fff\" stop-opacity=\".05\"></stop><stop offset=\".63\" stop-color=\"#fff\" stop-opacity=\".18\"></stop><stop offset=\".76\" stop-color=\"#fff\" stop-opacity=\".04\"></stop><stop offset=\"1\" stop-color=\"#f1ffff\" stop-opacity=\".34\"></stop>", 7)]], 8, Xg),
				q("radialGradient", { id: n + "-floor" }, [...u[9] ||= [q("stop", {
					style: { "stop-color": "var(--sax-mid)" },
					"stop-opacity": ".43"
				}, null, -1), q("stop", {
					offset: "1",
					style: { "stop-color": "var(--sax-mid)" },
					"stop-opacity": "0"
				}, null, -1)]], 8, Zg),
				q("radialGradient", { id: n + "-smoke" }, [...u[10] ||= [
					q("stop", {
						"stop-color": "#132f3f",
						"stop-opacity": ".91"
					}, null, -1),
					q("stop", {
						offset: ".8",
						"stop-color": "#243d52",
						"stop-opacity": ".86"
					}, null, -1),
					q("stop", {
						offset: "1",
						"stop-color": "#50717e",
						"stop-opacity": ".71"
					}, null, -1)
				]], 8, Qg),
				q("filter", {
					id: n + "-glow",
					x: "-.5",
					y: "-.5",
					width: "2",
					height: "2"
				}, [...u[11] ||= [q("feGaussianBlur", { stdDeviation: "4.3" }, null, -1)]], 8, $g),
				q("clipPath", { id: n + "-window" }, [...u[12] ||= [q("rect", {
					x: "4",
					y: "4",
					width: "192",
					height: "208",
					rx: "18"
				}, null, -1)]], 8, e_),
				o.value ? (W(), G("clipPath", {
					key: 0,
					id: n + "-lit"
				}, [q("rect", {
					x: "0",
					width: "200",
					y: 204 - 1.92 * i.value,
					height: "204"
				}, null, 8, n_)], 8, t_)) : X("", !0),
				q("g", {
					id: n + "-monogram",
					fill: "none",
					stroke: "currentColor",
					"stroke-width": "4.7"
				}, [...u[13] ||= [q("path", { d: "M-32 -2 A9.1 9.1 0 0 1 -14 -2 M-32 2 A9.1 9.1 0 0 0 -14 2 M-9 -2 A9.1 9.1 0 0 1 9 -2 M-9 1 V11 M9 1 V11 M14 -11 A9 9 0 0 0 32 -11 M14 11 A9 9 0 0 1 32 11" }, null, -1), q("path", {
					d: "M-35 0H35",
					"stroke-width": "2.1"
				}, null, -1)]], 8, r_)
			]),
			q("ellipse", {
				cx: "162",
				cy: "254",
				rx: "162",
				ry: "38",
				fill: r("floor")
			}, null, 8, i_),
			q("g", { transform: s[e.variant] }, [
				q("g", { transform: o.value ? "translate(0 -18)" : a.value ? "translate(59 -29)" : "translate(-59 -29)" }, [q("rect", {
					width: "200",
					height: "216",
					rx: "22",
					fill: r("shell"),
					stroke: "#d7f0ff",
					"stroke-width": "2.4"
				}, null, 8, s_), u[14] ||= q("rect", {
					x: "8",
					y: "8",
					width: "184",
					height: "200",
					rx: "15",
					stroke: "#719aab",
					"stroke-width": "1.5",
					fill: "#6c92a5",
					"fill-opacity": ".09"
				}, null, -1)], 8, o_),
				o.value ? (W(), G("g", c_, [q("path", {
					d: "M0 22 V4 Q0 -18 22 -18 H178 Q200 -18 200 4 V22Z",
					fill: r("top"),
					stroke: "#eeffff",
					"stroke-width": "1.2"
				}, null, 8, l_), u[15] ||= q("path", {
					d: "M1 13 Q1 -9 22 -9 H178 Q199 -9 199 13",
					stroke: "#204d66",
					opacity: ".5",
					fill: "none"
				}, null, -1)])) : (W(), G("g", {
					key: 1,
					transform: a.value ? "translate(200 0) scale(-1 1)" : void 0
				}, [
					q("path", {
						d: "M-59 -7Q-59 -29 -37 -29 H119 Q130 -29 139 -24 L192 5 L20 21 L-59 30 Z",
						fill: r("top"),
						stroke: "#eeffff",
						"stroke-width": "1.2"
					}, null, 8, d_),
					q("path", {
						d: "M-59 -7Q-59 -19 -53 -23 L7 6 Q0 12 0 25 V195 Q0 208 11 214 L-48 185 Q-59 179 -59 165 Z",
						fill: r("edge"),
						"fill-opacity": a.value ? .96 : .8,
						stroke: "#eeffff",
						"stroke-width": "1.2"
					}, null, 8, f_),
					q("path", {
						d: "M-59 -7Q-59 -29 -37 -29 H119 Q130 -29 139 -24 L192 5 Q188 1 176 1 H22 Q0 1 0 23 Z",
						fill: r("shell"),
						opacity: ".66"
					}, null, 8, p_),
					a.value ? (W(), G("path", m_)) : (W(), G("g", h_, [q("rect", {
						width: "59",
						height: 172 - l.value,
						y: l.value,
						fill: r("tint"),
						opacity: ".84"
					}, null, 8, g_), l.value > 0 && l.value < 172 ? (W(), G("path", {
						key: 0,
						d: `M0 ${l.value} H59`,
						stroke: "var(--sax-bright)",
						"stroke-width": "2"
					}, null, 8, __)) : X("", !0)])),
					(W(), G(U, null, H(["-49 -24", "-6 -3"], (e) => q("g", {
						key: e,
						transform: `translate(${e})`,
						fill: "none"
					}, [...u[16] ||= [q("path", {
						d: "M180 0H22q-22 0 -22 22v172q0 11 6 16",
						stroke: "#204d66",
						"stroke-width": "1.3",
						opacity: ".5"
					}, null, -1), q("path", {
						d: "M181 0H23q-22 0 -22 22v172q0 11 6 16",
						stroke: "#e5ffff",
						"stroke-width": "1.4",
						opacity: ".8"
					}, null, -1)]], 8, v_)), 64)),
					(W(), G(U, null, H(8, (e) => q("path", {
						key: e,
						d: `M-42 ${13 + e * 5} l25 12`,
						"stroke-linecap": "round",
						stroke: "#25475d",
						opacity: ".54",
						"stroke-width": "2.1"
					}, null, 8, y_)), 64)),
					u[17] ||= q("path", {
						d: "M-52 -22 L6 6",
						stroke: "#e5ffff",
						"stroke-width": "1.4",
						opacity: ".9"
					}, null, -1)
				], 8, u_)),
				q("rect", {
					x: "-2",
					y: "-2",
					width: "204",
					height: "220",
					rx: "25",
					fill: r("shell"),
					stroke: "#274b5d",
					"stroke-opacity": ".44",
					"stroke-width": "2"
				}, null, 8, b_),
				q("g", { "clip-path": r("window") }, [
					q("rect", {
						width: "200",
						height: "216",
						fill: r(a.value ? "smoke" : "face"),
						opacity: ".62"
					}, null, 8, S_),
					a.value ? (W(), G("g", C_, [
						u[20] ||= q("circle", {
							cx: "100",
							cy: "123",
							r: "62",
							fill: "none",
							stroke: "#a8ccd9",
							"stroke-opacity": ".28",
							"stroke-width": "10"
						}, null, -1),
						(W(), G(U, null, H(60, (e) => q("path", {
							key: e,
							d: e % 5 == 0 ? "M100 48 v5" : "M100 50 v3",
							transform: `rotate(${e * 6} 100 123)`,
							stroke: "#e9fcff",
							opacity: e % 5 == 0 ? .75 : .34,
							"stroke-width": e % 5 == 0 ? 1.8 : 1
						}, null, 8, w_)), 64)),
						i.value > 0 ? (W(), G("g", {
							key: 0,
							fill: "none",
							stroke: "var(--sax-charge)",
							transform: "rotate(-90 100 123)",
							"stroke-dasharray": `${i.value} 100`
						}, [
							q("circle", {
								cx: "100",
								cy: "123",
								r: "62",
								pathLength: "100",
								"stroke-width": "15",
								opacity: ".95",
								filter: r("glow")
							}, null, 8, E_),
							u[18] ||= q("circle", {
								cx: "100",
								cy: "123",
								r: "62",
								pathLength: "100",
								"stroke-width": "10"
							}, null, -1),
							u[19] ||= q("circle", {
								cx: "100",
								cy: "123",
								r: "62",
								pathLength: "100",
								"stroke-width": "2",
								stroke: "var(--sax-bright)",
								opacity: ".65"
							}, null, -1)
						], 8, T_)) : X("", !0),
						i.value > 0 ? (W(), G("circle", {
							key: 1,
							cx: "100",
							cy: "61",
							transform: `rotate(${i.value * 3.6} 100 123)`,
							r: "4.5",
							fill: "#f1ffff"
						}, null, 8, D_)) : X("", !0)
					])) : o.value ? (W(), G("g", O_, [
						u[21] ||= q("rect", {
							width: "200",
							height: "216",
							fill: "#214759",
							opacity: ".27"
						}, null, -1),
						(W(), G(U, null, H(10, (e) => q("g", { key: e }, [
							q("rect", {
								x: "12",
								y: 12 + (e - 1) * 19.5,
								width: "176",
								height: "16.5",
								rx: "4",
								fill: "#264158",
								opacity: ".42"
							}, null, 8, k_),
							q("rect", {
								x: "12",
								y: 12 + (e - 1) * 19.5,
								width: "176",
								height: "16.5",
								rx: "4",
								fill: r("tint"),
								"clip-path": r("lit")
							}, null, 8, A_),
							q("path", {
								d: `M16 ${13 + (e - 1) * 19.5} h168`,
								stroke: "#daffff",
								"stroke-width": "1",
								opacity: ".6"
							}, null, 8, j_)
						])), 64)),
						q("rect", {
							x: "61",
							y: "16",
							width: "78",
							height: "137",
							rx: "15",
							fill: r("shell"),
							stroke: "#e5ffff",
							"stroke-opacity": ".67"
						}, null, 8, M_)
					])) : (W(), G("g", N_, [i.value > 0 ? (W(), G("g", {
						key: 0,
						transform: `translate(0 ${c.value})`
					}, [
						q("rect", {
							width: "200",
							height: "208",
							fill: r("tint")
						}, null, 8, F_),
						q("path", {
							d: "M0 0L-59 -29 H141 L200 0Z",
							fill: r("water"),
							opacity: Math.min(.84, i.value * .09)
						}, null, 8, I_),
						u[22] ||= q("path", {
							d: "M0 0 H200",
							stroke: "#e3ffff",
							"stroke-width": "2",
							opacity: ".94"
						}, null, -1)
					], 8, P_)) : X("", !0), (W(), G(U, null, H(9, (e) => q("path", {
						key: e,
						d: `M15 ${212 - 20.8 * e} h${e === 5 ? 17 : 8}`,
						stroke: "#f5ffff",
						"stroke-width": "2",
						opacity: ".85",
						"stroke-linecap": "round"
					}, null, 8, L_)), 64))])),
					q("rect", {
						width: "200",
						height: "216",
						fill: r("flash"),
						opacity: ".74"
					}, null, 8, R_)
				], 8, x_),
				q("rect", {
					x: ".5",
					y: ".5",
					width: "199",
					height: "215",
					rx: "22",
					fill: "none",
					stroke: r("rim"),
					"stroke-width": "4.5"
				}, null, 8, z_),
				u[26] ||= q("rect", {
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
				u[27] ||= q("path", {
					d: "M2 62 V24 Q2 2 23 2 H134 M138 2 H160",
					fill: "none",
					stroke: "#fff",
					"stroke-width": "2.2",
					"stroke-linecap": "round"
				}, null, -1),
				q("g", {
					color: a.value ? "#e9fcff" : "#143958",
					transform: a.value ? "translate(100 34) scale(.71)" : "translate(100 49) scale(.85)"
				}, [q("use", { href: "#" + n + "-monogram" }, null, 8, V_)], 8, B_),
				q("g", { transform: a.value ? "translate(100 123)" : "translate(100 112)" }, [
					u[23] ||= q("rect", {
						x: "-25",
						y: "-24",
						width: "50",
						height: "50",
						rx: "4",
						fill: "#123545",
						opacity: ".34"
					}, null, -1),
					q("rect", {
						x: "-24.5",
						y: "-24.5",
						width: "49",
						height: "49",
						rx: "4",
						fill: r("screen"),
						stroke: r("rim"),
						"stroke-width": "1.3"
					}, null, 8, U_),
					u[24] ||= Oi("<rect x=\"-20.5\" y=\"-20\" width=\"41\" height=\"40\" rx=\"2\" fill=\"none\" stroke=\"#547b89\" stroke-width=\".6\"></rect><g fill=\"#c6efef\"><circle cx=\"-12\" cy=\"-14\" r=\"1.7\" style=\"fill:var(--sax-charge);\"></circle><rect x=\"-7\" y=\"-15\" width=\"12\" height=\"2\" rx=\"1\"></rect><rect x=\"8\" y=\"-15\" width=\"6\" height=\"2\" rx=\"1\"></rect></g>", 2),
					q("text", W_, I(e.display), 1),
					u[25] ||= q("rect", {
						x: "-13",
						y: "12",
						width: "26",
						height: "2",
						rx: "1",
						fill: "#516879"
					}, null, -1),
					q("rect", {
						x: "-13",
						y: "12",
						width: .26 * i.value,
						height: "2",
						rx: "1",
						style: { fill: "var(--sax-charge)" }
					}, null, 8, G_)
				], 8, H_)
			], 8, a_)
		], 10, Vg));
	}
}), [["styles", [".battery-level{--sax-bright:#bbfff1;--sax-charge:#49f5c2;--sax-mid:#00c599;--sax-deep:#007563}.battery-level--low{--sax-bright:#ffbdc4;--sax-charge:#ff657a;--sax-mid:#e52c51;--sax-deep:#8f0f39}.battery-level--medium{--sax-bright:#fff3b4;--sax-charge:#ffdb53;--sax-mid:#f29d11;--sax-deep:#b56100}.battery-display{letter-spacing:-.7px;font:500 16px/1 -apple-system,BlinkMacSystemFont,Arial,sans-serif}"]]]), q_ = {
	key: 0,
	class: "overview"
}, J_ = {
	key: 0,
	class: "storage-summary sax-card"
}, Y_ = { class: "storage-main" }, X_ = { class: "storage-info" }, Z_ = {
	key: 0,
	class: "storage-soc"
}, Q_ = {
	key: 2,
	class: "overview-output"
}, $_ = ["title"], ev = {
	key: 2,
	class: "energy-description"
}, tv = {
	key: 3,
	class: "storage-facts"
}, nv = { key: 1 }, rv = ["aria-label", "title"], iv = {
	key: 0,
	class: "battery-warning",
	role: "status"
}, av = {
	key: 1,
	class: "overview-links"
}, ov = ["href", "onClick"], sv = { class: "overview-value" }, cv = {
	key: 0,
	class: "forecast-time"
}, lv = { key: 0 }, uv = /*#__PURE__*/ wo(/* @__PURE__ */ V({
	__name: "OverviewCards",
	props: {
		hass: { type: Object },
		entryId: { type: String },
		basePath: { type: String }
	},
	emits: ["navigate"],
	setup(e) {
		let t = e, n = Fn(bs), { variant: r, cycle: i, temporary: a } = xg(() => t.entryId), o = Z(() => n.language.value === "de"), s = Z(() => o.value ? {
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
		}), c = Z(() => s.value.change + " · " + s.value.styles[r.value]), l = (e) => Z(() => n.entity("sensor", e)), u = l("soc"), d = l("smartmeter_power"), f = l("storage_max_cell_temp"), p = Z(() => n.entity("number", "max_soc")), m = /* @__PURE__ */ L();
		function h() {
			let e = m.value;
			e?.open && ((e.matches(":focus-within") || document.activeElement === document.body) && e.querySelector("summary")?.focus({ preventScroll: !0 }), e.open = !1);
		}
		B([m, () => p.value?.pending || p.value?.error], ([e, t]) => {
			t && e && (e.open = !0);
		});
		let g = l("charge_power"), _ = l("discharge_power"), v = l("economics_current_import_price"), y = l("economics_net_savings"), b = l("economics_status"), x = Z(() => b.value?.available && b.value.state?.state === "disabled"), S = (e) => e?.available ? $(e.state?.state) : null, C = (e) => e.available && S(e) === null ? s.value.unknown : e.displayValue, w = Z(() => S(u.value)), T = Z(() => {
			let e = w.value;
			return e === null || e < 0 || e > 100 ? "–" : ms(e, t.hass, +!Number.isInteger(e)) ?? "–";
		}), E = Z(() => S(d.value)), D = Z(() => {
			let e = E.value;
			return e === null || e === 0 ? s.value.grid : e < 0 ? s.value.feed : s.value.draw;
		});
		function O(e) {
			if (S(e) === null) return C(e);
			let n = Os(e.state);
			return n === null ? e.displayValue : ks(n, t.hass);
		}
		let k = Z(() => g.value?.available ? Os(g.value.state) : null), A = Z(() => _.value?.available ? Os(_.value.state) : null), j = Z(() => Es(k.value, A.value)), M = Z(() => Ps(n.energy.value?.sources, t.hass?.states ?? {}, d.value?.available ? Os(d.value.state) : null, k.value, A.value)), N = Z(() => [g.value, _.value].filter((e) => !!e).map((e) => ({
			description: e.name + " " + C(e),
			watts: e.available ? Os(e.state) : null
		}))), ee = Z(() => (k.value ?? 0) > 0 && (A.value ?? 0) > 0), te = Z(() => j.value === null ? o.value ? "Speicher" : "Battery" : j.value < 0 ? o.value ? "Lädt mit" : "Charging at" : j.value > 0 ? o.value ? "Entlädt mit" : "Discharging at" : o.value ? "Ruhezustand" : "Idle"), { sources: ne, preview: re } = vg(t), P = Z(() => {
			let e = re.value;
			if (!e || e.need === null || e.solar === null || !Number.isFinite(e.need) || !Number.isFinite(e.solar)) return { value: "–" };
			let t = mg(n.language.value, e.zone), r = t.clock(e.solar);
			return {
				value: t.kwh(e.need),
				until: o.value ? "bis " + r + " Uhr" : "until " + r
			};
		}), ie = vs(() => t.hass, () => t.entryId, () => x.value ? void 0 : y.value?.metadata.entity_id), ae = Z(() => {
			if (x.value) return s.value.disabled;
			let e = ie.data.value;
			if (ie.loading.value) return s.value.loading;
			if (!y.value?.available || e?.status !== "ok" || e.entity_id !== y.value.metadata.entity_id) return s.value.missing;
			let n = ms(e.periods.day.change, t.hass);
			return n === null ? s.value.missing : n + " €";
		}), oe = Z(() => {
			let e = [];
			if (v.value) {
				let n = ms(S(v.value), t.hass);
				e.push({
					path: "stromtarif",
					icon: "tariff",
					label: s.value.tariff,
					value: n === null ? x.value ? s.value.setup : C(v.value) : n + " ct/kWh"
				});
			}
			return ne.value && e.push({
				path: "verbrauchsprognose",
				icon: "chart",
				label: o.value ? "Verbrauchsprognose" : "Consumption forecast",
				...P.value
			}), y.value && e.push({
				path: "ersparnis",
				icon: "savings",
				label: s.value.today,
				value: ae.value,
				note: !x.value && !ie.loading.value && b.value && b.value.state?.state !== "active" && ae.value !== s.value.missing ? s.value.partial : null
			}), e;
		}), se = Z(() => u.value || d.value || f.value || p.value || g.value || _.value), ce = (e) => (t.basePath ?? "/sax-power-vue") + "/" + e;
		return (t, n) => se.value || oe.value.length ? (W(), G("div", q_, [se.value ? (W(), G("div", J_, [q("div", Y_, [
			q("div", X_, [
				R(u) ? (W(), G("div", Z_, [q("span", null, I(R(u).name), 1), J(bl, {
					class: F(["storage-level", { "storage-level--missing": w.value === null }]),
					value: C(R(u))
				}, null, 8, ["class", "value"])])) : X("", !0),
				p.value ? (W(), G("details", {
					key: 1,
					class: "storage-limit",
					ref_key: "editor",
					ref: m
				}, [q("summary", null, [Y(I(s.value.limit) + " " + I(C(p.value)), 1), J(Q, { name: "next" })]), J(Vc, {
					class: "sax-card",
					domain: "number",
					"entity-key": "max_soc",
					onApplied: h
				})], 512)) : X("", !0),
				R(g) || R(_) ? (W(), G("div", Q_, [ee.value ? (W(!0), G(U, { key: 0 }, H(N.value, (t, n) => (W(), G("span", {
					key: n,
					title: t.description,
					"aria-hidden": "true"
				}, I(n === 0 ? "↓" : "↑") + " " + I(R(ks)(t.watts, e.hass)), 9, $_))), 128)) : (W(), G(U, { key: 1 }, [q("span", null, I(te.value), 1), J(bl, { value: j.value === null ? "–" : R(ks)(j.value, e.hass) }, null, 8, ["value"])], 64)), j.value === null ? (W(), G("span", ev, I(N.value.map((e) => e.description).join(" · ")), 1)) : X("", !0)])) : X("", !0),
				R(f) ? (W(), G("div", tv, [q("span", null, [J(Q, { name: "temperature" }), Y(I(s.value.temperature), 1)]), J(bl, { value: C(R(f)) }, null, 8, ["value"])])) : X("", !0)
			]),
			R(d) || R(u) || R(g) || R(_) ? (W(), K(Bg, {
				key: 0,
				balance: M.value,
				hass: e.hass,
				"grid-label": D.value,
				"grid-reading": R(d) ? O(R(d)) : "–"
			}, {
				default: Mn(() => [w.value === null ? (W(), G("g", nv, [...n[1] ||= [q("rect", {
					x: "76",
					y: "46",
					width: "172",
					height: "203",
					rx: "26",
					fill: "var(--sax-surface)",
					stroke: "var(--sax-muted)",
					"stroke-width": "3"
				}, null, -1), q("text", {
					x: "162",
					y: "165",
					"text-anchor": "middle",
					fill: "currentColor",
					"font-size": "54"
				}, "–", -1)]])) : (W(), K(K_, {
					key: 0,
					width: "324",
					height: "294",
					value: w.value,
					variant: R(r),
					display: T.value
				}, null, 8, [
					"value",
					"variant",
					"display"
				]))]),
				_: 1
			}, 8, [
				"balance",
				"hass",
				"grid-label",
				"grid-reading"
			])) : X("", !0),
			w.value === null ? X("", !0) : (W(), G("button", {
				key: 1,
				type: "button",
				class: "battery-cycle",
				"aria-label": c.value,
				title: c.value,
				onClick: n[0] ||= (...e) => R(i) && R(i)(...e)
			}, [J(Q, { name: "cycle" })], 8, rv))
		]), R(a) ? (W(), G("p", iv, I(s.value.temporary), 1)) : X("", !0)])) : X("", !0), oe.value.length ? (W(), G("div", av, [(W(!0), G(U, null, H(oe.value, (e) => (W(), G("a", {
			class: "sax-card",
			key: e.path,
			href: ce(e.path),
			onClick: (n) => t.$emit("navigate", n, ce(e.path))
		}, [
			J(Q, {
				name: e.icon,
				badge: ""
			}, null, 8, ["name"]),
			q("span", sv, [
				q("span", null, I(e.label), 1),
				J(bl, { value: e.value }, {
					default: Mn(() => [e.until ? (W(), G("span", cv, I(" " + e.until), 1)) : X("", !0)]),
					_: 2
				}, 1032, ["value"]),
				e.note ? (W(), G("span", lv, I(e.note), 1)) : X("", !0)
			]),
			J(Q, { name: "next" })
		], 8, ov))), 128))])) : X("", !0)])) : X("", !0);
	}
}), [["styles", [".overview{--inset:clamp(18px, 3cqi, 36px);font-variant-numeric:tabular-nums;gap:18px;line-height:1.35;display:grid}.overview>*,.storage-info,.storage-facts>*,.overview-value{min-width:0}.storage-summary{background:linear-gradient(112deg, color-mix(in srgb, #00bb85 5%, var(--sax-surface)), color-mix(in srgb, #00b09c 19%, var(--sax-surface)));border-color:color-mix(in srgb, #00bb85 14%, var(--sax-border));flex-direction:column;display:flex}.storage-main{padding:8px var(--inset);flex:1;justify-content:space-between;align-items:center;gap:12px;display:flex;position:relative}.storage-main:before{content:\"\";pointer-events:none;background:repeating-linear-gradient(26deg,#0000 0 23px,#559a8e18 23px 24px),repeating-linear-gradient(-26deg,#0000 0 23px,#559a8e18 23px 24px);position:absolute;inset:0;-webkit-mask-image:linear-gradient(90deg,#0000 28%,#000);mask-image:linear-gradient(90deg,#0000 28%,#000)}.storage-info{flex-direction:column;align-items:start;gap:6px;width:34%;display:flex;position:relative}.storage-soc{max-width:100%}.storage-soc>span{font-size:17px;font-weight:500}.storage-level{letter-spacing:-.06em;margin-top:8px;font-size:clamp(40px,6.8cqi,80px);font-weight:550;line-height:1.05;display:block}.storage-level--missing{letter-spacing:-.03em;font-size:23px}.storage-facts span,.storage-limit summary,.device-details summary,.device-caption{align-items:center;gap:7px;display:flex}.storage-limit{max-width:100%}.storage-limit summary,.device-details summary{cursor:pointer;min-height:44px;font-weight:500;list-style:none}.storage-limit summary::-webkit-details-marker{display:none}.device-details summary::-webkit-details-marker{display:none}.storage-limit summary{background:var(--sax-surface);border:1px solid var(--sax-border);border-radius:12px;width:-moz-fit-content;width:fit-content;padding:0 12px}.storage-limit summary svg{width:16px}.storage-limit[open] summary svg,.device-details[open] summary>svg:last-child{transform:rotate(90deg)}.storage-limit[open] .entity-control{margin-top:12px}.storage-main:has(.storage-limit[open]){padding:18px var(--inset)}.storage-main:has(.storage-limit[open]) .storage-info{width:100%}.battery-cycle{color:var(--sax-muted);cursor:pointer;width:44px;height:44px;font:inherit;background:0 0;border:0;border-radius:50%;place-items:center;padding:0;display:grid;position:absolute;top:3px;right:3px}.battery-cycle:hover,.battery-cycle:focus-visible{background:color-mix(in srgb, var(--sax-green) 10%, transparent);color:var(--sax-green)}.battery-cycle svg{width:18px;height:18px}.battery-warning{margin:0 var(--inset) 12px}.storage-main:has(.storage-limit[open]) :is(.energy-flow,.battery-cycle){display:none}.overview-output{--label-size:clamp(20px, 2.1cqi, 24px);--power-size:clamp(32px, 4.7cqi, 58px);--power-gap:4px;max-width:100%;min-height:calc(1.26 * var(--label-size) + 1.08 * var(--power-size) + var(--power-gap));align-content:center;gap:var(--power-gap);overflow-wrap:anywhere;margin:21px 0 0;display:grid}.overview-output>span{font-size:var(--label-size);letter-spacing:-.03em;font-weight:550;line-height:1.26}.overview-output>strong{color:var(--sax-green);font-size:var(--power-size);letter-spacing:-.052em;font-weight:550;line-height:1.08;display:block}.overview-output>strong small{letter-spacing:-.02em;font-weight:500}.storage-facts{margin-top:22px}.storage-facts span,.overview-value span{color:var(--sax-muted);letter-spacing:0;font-size:14px}.storage-facts .dashboard-icon{width:17px}.storage-facts strong,.overview-value strong{letter-spacing:-.035em;margin-top:3px;font-size:clamp(22px,2.7cqi,29px);font-weight:500;display:block}.overview-value .forecast-time{white-space:nowrap;margin-left:12px;font-weight:400;display:inline-block}.overview-links{grid-auto-rows:1fr;gap:14px;display:grid}.overview-links a{color:inherit;align-items:center;gap:clamp(12px,1.8cqi,22px);min-height:88px;padding:16px clamp(14px,2.4cqi,26px);text-decoration:none;display:flex}.overview-links a:hover,.storage-limit summary:hover,.device-details summary:hover{background:color-mix(in srgb, var(--sax-green) 5%, var(--sax-surface))}.overview-links a>svg:last-child,.device-details summary>svg:last-child{color:var(--sax-muted);margin-left:auto}@container sax-content (width>=1010px){.overview:has(>:nth-child(2)){grid-template-columns:minmax(0,2fr) minmax(0,1fr)}}@container sax-content (width>=680px) and (width<=1009px){.overview-links{grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.overview-links a{gap:8px;padding:10px}.overview-value strong{font-size:20px}.overview-value .forecast-time{margin-left:0;display:block}}@container sax-content (width>=680px) and (width<=795px){.overview-links .card-icon{display:none}}@container sax-content (width<=679px){.overview{gap:12px}.storage-main{flex-direction:column;align-items:stretch;padding-top:18px}.energy-flow{flex:auto;align-self:center;width:100%}.storage-info{grid-template-columns:1fr 1fr;align-items:center;gap:6px 14px;width:100%;display:grid}.storage-info:has(.storage-limit[open]){align-items:start;display:flex}.storage-soc{grid-area:1/1;padding-right:4px}.storage-limit{grid-area:1/2;justify-self:end;margin:24px 0 0}.overview-output{--label-size:18px;--power-size:36px;--power-gap:3px;grid-area:2/1;margin-top:12px}.storage-facts{grid-area:2/2;align-content:center;place-self:stretch start;gap:5px;margin:12px 0 0;display:grid}.storage-facts span{gap:3px}.overview-value .forecast-time{margin-left:9px;font-size:13px}.storage-level:not(.storage-level--missing){font-size:clamp(36px,11cqi,54px)}.storage-soc>span{font-size:14px}.storage-limit summary{gap:3px;padding:4px 8px;font-size:14px}.storage-facts strong{margin:0;font-size:24px}.overview-links{gap:9px}.overview-links a{min-height:76px;padding:11px 16px}.overview-value strong{font-size:20px}}@container sax-content (width<=340px){.storage-info{align-items:start;display:flex}.storage-limit{margin-top:0}}@container sax-content (width<=360px){.storage-facts span svg{display:none}}"]]]), dv = {
	key: 0,
	class: "general-view__status",
	role: "status"
}, fv = {
	key: 1,
	class: "general-view__status",
	role: "status"
}, pv = {
	key: 0,
	class: "device-caption"
}, mv = { class: "device-grid" }, hv = ["aria-labelledby"], gv = ["id"], _v = { class: "general-view__rows" }, vv = /*#__PURE__*/ wo(/* @__PURE__ */ V({
	__name: "GeneralView",
	props: {
		hass: { type: Object },
		entryId: { type: String },
		basePath: { type: String }
	},
	emits: ["navigate"],
	setup(e, { emit: t }) {
		let n = t, r = Fn(bs), i = Kn(), a = Z(() => r?.language.value === "de" ? {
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
		}], s = Z(() => o.map((e) => ({
			...e,
			entities: e.entities.filter(([e, t]) => r?.entity(e, t))
		})).filter((e) => e.entities.length)), c = Z(() => r?.energy.value?.can_edit), l = /* @__PURE__ */ L(), u = /* @__PURE__ */ L(!1), d = /* @__PURE__ */ L();
		B(() => r?.energy.value?.setup_pending, (e) => {
			e && (u.value = !0);
		}, { immediate: !0 });
		function f(e) {
			u.value = e, bn(() => {
				d.value?.querySelector(e ? ".guide-head h2" : ".storage-limit summary, .battery-cycle, .energy-edit, .device-details summary")?.focus(), d.value?.scrollIntoView?.({ block: "start" });
			});
		}
		let p = /* @__PURE__ */ L(), m = Z(() => r?.entity("switch", "storage_switch"));
		B([p, () => m.value?.pending || m.value?.error], ([e, t]) => {
			e && t && (e.open = !0);
		});
		let h = Z(() => r?.entity("sensor", "storage_event_text")), g = Z(() => c.value || s.value.length > 0 || [
			"soc",
			"storage_max_cell_temp",
			"charge_power",
			"discharge_power",
			"smartmeter_power"
		].some((e) => r?.entity("sensor", e)) || r?.entity("number", "max_soc") || r?.entity("sensor", "economics_current_import_price") || r?.entity("sensor", "economics_net_savings"));
		return (t, o) => (W(), G("div", {
			class: "general-view",
			ref_key: "view",
			ref: d
		}, [u.value && c.value ? (W(), K(ug, {
			key: 0,
			hass: e.hass,
			"base-path": e.basePath,
			onDone: o[0] ||= (e) => f(!1),
			onNavigate: o[1] ||= (e, t) => n("navigate", e, t)
		}, null, 8, ["hass", "base-path"])) : (W(), G(U, { key: 1 }, [
			!R(r)?.ready.value && !R(r)?.error.value ? (W(), G("p", dv, I(a.value.loading), 1)) : R(r)?.ready.value && !g.value ? (W(), G("p", fv, I(a.value.empty), 1)) : X("", !0),
			g.value ? (W(), K(uv, {
				key: 2,
				hass: e.hass,
				"entry-id": e.entryId,
				"base-path": e.basePath,
				onNavigate: o[2] ||= (e, t) => n("navigate", e, t)
			}, null, 8, [
				"hass",
				"entry-id",
				"base-path"
			])) : X("", !0),
			c.value ? (W(), K(hc, {
				key: 3,
				ref_key: "settings",
				ref: l,
				hass: e.hass
			}, null, 8, ["hass"])) : X("", !0),
			s.value.length ? (W(), G("details", {
				key: 4,
				class: "device-details sax-card",
				ref_key: "details",
				ref: p
			}, [q("summary", null, [
				J(Q, { name: "device" }),
				Y(I(a.value.details), 1),
				h.value ? (W(), G("span", pv, I(h.value.displayValue), 1)) : X("", !0),
				J(Q, { name: "next" })
			]), q("div", mv, [(W(!0), G(U, null, H(s.value, (e) => (W(), G("section", {
				key: e.title,
				class: F(["general-view__card", `general-view__card--${e.title}`]),
				"aria-labelledby": `${R(i)}-${e.title}`
			}, [q("h2", { id: `${R(i)}-${e.title}` }, I(a.value[e.title]), 9, gv), q("div", _v, [(W(!0), G(U, null, H(e.entities, ([e, t]) => (W(), G(U, { key: `${e}.${t}` }, [e === "switch" ? (W(), K(Vc, {
				key: 0,
				domain: e,
				"entity-key": t,
				"confirm-switch": e === "switch" && t === "storage_switch"
			}, null, 8, [
				"domain",
				"entity-key",
				"confirm-switch"
			])) : (W(), K(kl, {
				key: 1,
				domain: e,
				"entity-key": t
			}, null, 8, ["domain", "entity-key"]))], 64))), 128))])], 10, hv))), 128))])], 512)) : X("", !0),
			c.value && !l.value?.editing ? (W(), G("button", {
				key: 5,
				class: "setup-start",
				type: "button",
				onClick: o[3] ||= (e) => f(!0)
			}, [Y(I(a.value.setup), 1), J(Q, { name: "next" })])) : X("", !0)
		], 64))], 512));
	}
}), [["styles", [".general-view{gap:12px;min-width:0;scroll-margin-top:130px;display:grid}.device-details{min-width:0}.setup-start{min-height:44px;color:var(--sax-green);font:inherit;cursor:pointer;background:0 0;border:0;border-radius:12px;justify-self:end;align-items:center;gap:6px;padding:8px 12px;font-weight:550;display:inline-flex}.setup-start:hover{background:var(--sax-surface)}.device-details summary{border-radius:var(--sax-radius);gap:14px;min-height:64px;padding:12px 24px}.device-caption{color:var(--sax-muted);text-align:right;margin-left:auto;font-weight:450}.device-details summary>.device-caption+svg:last-child{margin-left:0}.device-grid{border-top:1px solid var(--divider-color,#dce5e5);min-width:0;padding:16px 0;display:grid}.general-view__card{min-width:0;padding-inline:24px}.general-view__card+.general-view__card{border-inline-start:1px solid var(--sax-border)}.general-view__card h2{color:var(--sax-green,var(--primary-color));margin:0 0 6px;font-size:15px;font-weight:550;line-height:1.5}.general-view__rows>.entity-value{min-height:36px;padding-block:7px}.general-view__rows>*+*{border-top:1px solid var(--divider-color,#dce5e5)}.general-view__rows .entity-control{padding:4px 0 0}.general-view__status{color:var(--secondary-text-color,#666);margin:0;line-height:1.6}@container sax-content (width>=680px){.device-grid:has(>:nth-child(2)){grid-template-columns:repeat(2,minmax(0,1fr))}}@container sax-content (width<=679px){.device-details summary{gap:8px;min-height:58px;padding:10px 14px}.general-view__card{padding-inline:14px}.general-view__card+.general-view__card{border-inline-start:0;border-top:1px solid var(--sax-border);margin-top:8px;padding-top:14px}}@container sax-content (width<=360px){.device-details summary>svg:first-child{display:none}}"]]]), yv = ["aria-busy"], bv = { class: "month-selection__header" }, xv = {
	class: "month-selection__overview",
	"aria-live": "polite",
	"aria-atomic": "true"
}, Sv = { class: "month-selection__summary" }, Cv = {
	key: 0,
	class: "month-selection__count"
}, wv = ["aria-expanded"], Tv = { class: "month-selection__feedback" }, Ev = {
	key: 0,
	role: "status"
}, Dv = {
	key: 1,
	role: "status"
}, Ov = {
	key: 2,
	role: "status"
}, kv = {
	key: 3,
	role: "status"
}, Av = {
	key: 0,
	class: "month-selection__hint"
}, jv = { class: "month-selection__quarters" }, Mv = ["disabled"], Nv = { class: "month-selection__options" }, Pv = {
	key: 1,
	class: "month-selection__missing"
}, Fv = { class: "month-selection__missing-target" }, Iv = ["aria-describedby"], Lv = ["id"], Rv = /*#__PURE__*/ wo(/* @__PURE__ */ V({
	__name: "MonthSelection",
	props: {
		entityKeys: { type: Array },
		alwaysExpanded: { type: Boolean },
		disabled: { type: Boolean }
	},
	setup(e) {
		let t = e, n = Fn(bs), r = /* @__PURE__ */ L(!1), i = Z(() => t.alwaysExpanded || r.value), a = `sax-months-${Kn()}`, o = Z(() => n?.language.value ?? "en"), s = Z(() => o.value === "de" ? {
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
		}), c = Z(() => {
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
		}), l = Z(() => Array.from({ length: 4 }, (e, t) => ({
			index: t,
			name: o.value === "de" ? `${t + 1}. Quartal` : `Q${t + 1}`,
			months: c.value.slice(t * 3, t * 3 + 3)
		}))), u = Z(() => c.value.filter((e) => e.selected).length), d = Z(() => c.value.filter((e) => !e.known)), f = Z(() => {
			if (u.value === 12) return s.value.allYear;
			if (!u.value) return d.value.length ? s.value.incomplete : s.value.none;
			let e = [], t, n;
			function r() {
				t && n && e.push(t.index === n.index ? t.name : `${t.name}–${n.name}`), t = void 0, n = void 0;
			}
			for (let e of c.value) e.selected ? (t ??= e, n = e) : r();
			return r(), e.join(", ");
		}), p = Z(() => {
			let e = u.value, t = d.value.length;
			return t ? o.value === "de" ? `${e} ausgewählt · ${t} unklar` : `${e} selected · ${t} unknown` : o.value === "de" ? `${e} von 12 Monaten ausgewählt` : `${e} of 12 months selected`;
		}), m = Z(() => c.value.some((e) => e.entity?.pending)), h = Z(() => c.value.flatMap((e) => e.entity?.error ? [`${e.name}: ${e.entity.error}`] : [])), g = Z(() => c.value.filter((e) => e.known && !e.entity?.metadata.can_control));
		return (t, o) => (W(), G("div", {
			class: "month-selection",
			"aria-busy": m.value
		}, [
			q("div", bv, [q("div", xv, [q("p", Sv, I(f.value), 1), d.value.length || u.value > 0 && u.value < 12 ? (W(), G("p", Cv, I(p.value), 1)) : X("", !0)]), e.alwaysExpanded ? X("", !0) : (W(), G("button", {
				key: 0,
				type: "button",
				class: "month-selection__toggle",
				"aria-expanded": r.value,
				"aria-controls": a,
				onClick: o[0] ||= (e) => r.value = !r.value
			}, [Y(I(r.value ? s.value.close : s.value.edit) + " ", 1), (W(), G("svg", {
				viewBox: "0 0 24 24",
				width: "18",
				height: "18",
				"aria-hidden": "true",
				class: F({ "month-selection__chevron--expanded": r.value })
			}, [...o[1] ||= [q("path", { d: "m6 9 6 6 6-6" }, null, -1)]], 2))], 8, wv))]),
			q("div", Tv, [
				i.value ? X("", !0) : (W(), G(U, { key: 0 }, [(W(!0), G(U, null, H(h.value, (e) => (W(), G("p", {
					key: e,
					class: "month-selection__error",
					role: "alert"
				}, I(e), 1))), 128)), m.value ? (W(), G("p", Ev, I(s.value.pending), 1)) : X("", !0)], 64)),
				R(n)?.connected.value ? X("", !0) : (W(), G("p", Dv, I(s.value.disconnected), 1)),
				d.value.length ? (W(), G("p", Ov, I(s.value.unknown) + ": " + I(d.value.map((e) => e.name).join(", ")), 1)) : X("", !0),
				g.value.length ? (W(), G("p", kv, I(s.value.readOnly) + ": " + I(g.value.map((e) => e.name).join(", ")), 1)) : X("", !0)
			]),
			z(q("div", {
				id: a,
				class: "month-selection__details"
			}, [e.alwaysExpanded ? X("", !0) : (W(), G("p", Av, I(s.value.hint), 1)), q("div", jv, [(W(!0), G(U, null, H(l.value, (t) => (W(), G("fieldset", {
				key: t.index,
				disabled: e.disabled,
				class: "month-selection__quarter"
			}, [q("legend", null, I(t.name), 1), q("div", Nv, [(W(!0), G(U, null, H(t.months, (e) => (W(), G(U, { key: e.index }, [e.entity && e.key ? (W(), K(Vc, {
				key: 0,
				domain: "switch",
				"entity-key": e.key,
				label: e.name,
				"month-tile": ""
			}, null, 8, ["entity-key", "label"])) : (W(), G("div", Pv, [q("label", Fv, [q("span", null, I(e.name), 1), q("input", {
				type: "checkbox",
				role: "switch",
				disabled: "",
				indeterminate: !0,
				"aria-describedby": `${a}-${e.index}-missing`
			}, null, 8, Iv)]), q("p", { id: `${a}-${e.index}-missing` }, I(s.value.unavailable), 9, Lv)]))], 64))), 128))])], 8, Mv))), 128))])], 512), [[pa, i.value]])
		], 8, yv));
	}
}), [["styles", [".month-selection{min-width:0}.month-selection__header{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;display:flex}.month-selection__overview{overflow-wrap:anywhere;flex:180px;min-width:0}.month-selection__summary{margin:0;font-size:16px;font-weight:500;line-height:1.5}.month-selection__count,.month-selection__hint{color:var(--secondary-text-color,#666);margin:4px 0 0;font-size:14px;line-height:1.5}.month-selection__toggle{border:1px solid var(--divider-color,#e0e0e0);background:var(--card-background-color,#fff);min-height:44px;color:var(--primary-text-color,#212121);font:inherit;cursor:pointer;border-radius:8px;flex-shrink:0;justify-content:center;align-items:center;gap:8px;padding:8px 12px;font-size:14px;display:inline-flex}.month-selection__toggle:hover{background:var(--secondary-background-color,#f5f5f5)}:is(.month-selection__toggle:focus-visible,.month-selection .entity-control__month-target:has(input:focus-visible)){outline:2px solid var(--primary-color,#03a9f4);outline-offset:2px}.month-selection__toggle svg{fill:none;stroke:currentColor;stroke-width:2px;stroke-linecap:round;stroke-linejoin:round}.month-selection__chevron--expanded{transform:rotate(180deg)}.month-selection__details{border-top:1px solid var(--divider-color,#e0e0e0);margin-top:16px;padding-top:16px}.month-selection__hint{margin:0 0 16px}.month-selection__quarters{grid-template-columns:minmax(0,1fr);gap:16px;display:grid}.month-selection__quarter{border:0;min-width:0;margin:0;padding:0}.month-selection__quarter legend{color:var(--secondary-text-color,#666);margin-bottom:8px;padding:0;font-size:13px;font-weight:500}.month-selection__options{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;display:grid}.month-selection .entity-control.entity-control--month,.month-selection__missing{border:1px solid var(--divider-color,#e0e0e0);background:var(--card-background-color,#fff);border-radius:8px;flex-flow:column;align-items:stretch;gap:0;min-width:0;padding:0;display:flex}.month-selection .entity-control.entity-control--selected{border-color:color-mix(in srgb, var(--primary-color,#03a9f4) 55%, var(--divider-color,#e0e0e0));background:color-mix(in srgb, var(--primary-color,#03a9f4) 12%, var(--card-background-color,#fff))}.month-selection .entity-control__month-target,.month-selection__missing-target{cursor:pointer;border-radius:7px;flex-direction:column-reverse;flex:auto;justify-content:center;align-items:center;gap:8px;min-height:44px;padding:10px 6px;display:flex}.month-selection__missing-target{cursor:not-allowed}.month-selection .entity-control__month-target:has(:disabled){cursor:not-allowed}.month-selection .entity-control__name,.month-selection__missing-target span{text-align:center;overflow-wrap:anywhere;min-width:0;max-width:100%;font-size:14px;font-weight:500;line-height:1.4}.month-selection__missing input[type=checkbox]{width:22px;height:22px;min-height:22px;accent-color:var(--primary-color,#03a9f4);flex-shrink:0;margin:0;padding:0}.month-selection .entity-control__feedback,.month-selection__missing p{overflow-wrap:anywhere;min-width:0;color:var(--secondary-text-color,#666);flex:none;margin:0;padding:0 12px 10px;font-size:13px;line-height:1.5}.month-selection__feedback{color:var(--secondary-text-color,#666);overflow-wrap:anywhere;gap:8px;margin-top:12px;font-size:14px;line-height:1.5;display:grid}.month-selection__feedback:empty{display:none}.month-selection__feedback p{margin:0}.month-selection__error{color:var(--error-color,#b71c1c)}@container sax-content (width>=600px){.month-selection__quarters{grid-template-columns:repeat(2,minmax(0,1fr))}}"]]]), zv = { class: "charging-view" }, Bv = {
	key: 0,
	role: "status"
}, Vv = {
	key: 1,
	role: "status"
}, Hv = {
	key: 2,
	class: "status-layout"
}, Uv = {
	key: 0,
	class: "status-metric"
}, Wv = { class: "status-stack" }, Gv = { class: "charging-view__card sax-card" }, Kv = { class: "card-heading" }, qv = [
	"disabled",
	"aria-expanded",
	"aria-controls"
], Jv = ["id"], Yv = {
	key: 0,
	class: "charging-view__rows--months"
}, Xv = ["href"], Zv = /*#__PURE__*/ wo(/* @__PURE__ */ V({
	__name: "GridServingView",
	props: {
		hass: { type: Object },
		basePath: { type: String }
	},
	emits: ["navigate"],
	setup(e) {
		let t = e, n = Fn(bs), r = Z(() => n?.language.value === "de"), i = Kn(), a = /* @__PURE__ */ L(!1), o = Z(() => (t.basePath ?? "/sax-power-vue") + "/laden"), s = Z(() => n?.entity("time", "grid_serving_start")), c = Z(() => n?.entity("time", "grid_serving_end")), l = Z(() => n?.entity("switch", "grid_serving_enabled")), u = Z(() => n?.entity("number", "grid_serving_forecast_threshold")), d = Z(() => n?.entity("sensor", "grid_serving_forecast")), f = Z(() => n?.entity("binary_sensor", "grid_serving_active")), p = Z(() => n?.entity("sensor", "grid_serving_pause_status")), m = Array.from({ length: 12 }, (e, t) => "grid_serving_month_" + (t + 1)), h = Z(() => !!l.value || m.some((e) => n?.entity("switch", e))), g = Z(() => !!(s.value || c.value)), _ = Z(() => r.value ? "Nicht verfügbar" : "Unavailable"), v = Z(() => {
			let e = Gc(s.value?.available ? s.value.state?.state : void 0), t = Gc(c.value?.available ? c.value.state?.state : void 0);
			return !e && !t ? _.value : (e ?? "—") + " – " + (t ?? "—") + (r.value ? " Uhr" : "");
		}), y = Z(() => {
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
		}), b = Z(() => [
			s.value,
			c.value,
			u.value
		].some((e) => e?.pending));
		return (t, s) => (W(), G("div", zv, [!R(n)?.ready.value && !R(n)?.error.value ? (W(), G("p", Bv, I(r.value ? "Die Entitäten werden geladen …" : "Loading entities …"), 1)) : R(n)?.ready.value && !(l.value || h.value || g.value || d.value || u.value || p.value || f.value) ? (W(), G("p", Vv, I(r.value ? "Für diese Ansicht sind keine Entitäten verfügbar." : "No entities are available for this view."), 1)) : R(n)?.ready.value || a.value ? (W(), G("div", Hv, [J(_l, {
			icon: "sun",
			title: r.value ? "Ladepause" : "Charging pause"
		}, dr({
			control: Mn(() => [l.value ? (W(), K(Vc, {
				key: 0,
				class: "status-switch",
				domain: "switch",
				"entity-key": "grid_serving_enabled",
				label: r.value ? "Automatik" : "Automatic"
			}, null, 8, ["label"])) : X("", !0)]),
			default: Mn(() => [g.value && !a.value ? (W(), G("strong", Uv, I(v.value), 1)) : X("", !0), p.value || f.value ? (W(), G("div", {
				key: 1,
				role: "status",
				class: F(a.value ? "status-message" : "status-caption")
			}, [J(Q, { name: "clock" }), Y(I(y.value), 1)], 2)) : X("", !0)]),
			_: 2
		}, [d.value || !a.value && u.value ? {
			name: "facts",
			fn: Mn(() => [J(kl, {
				class: "status-fact",
				domain: "sensor",
				"entity-key": "grid_serving_forecast",
				display: d.value && !r.value ? {
					name: d.value.name.replace(/^PV-Prognose/, "PV forecast"),
					displayValue: d.value.displayValue
				} : void 0
			}, null, 8, ["display"]), a.value ? X("", !0) : (W(), K(kl, {
				key: 0,
				class: "status-fact",
				domain: "number",
				"entity-key": "grid_serving_forecast_threshold"
			}))]),
			key: "0"
		} : void 0]), 1032, ["title"]), q("div", Wv, [q("section", Gv, [
			q("header", null, [q("h2", Kv, [J(Q, {
				name: "sun",
				badge: ""
			}), Y(I(r.value ? "Pausenregel" : "Pause rule"), 1)]), g.value || u.value ? (W(), G("button", {
				key: 0,
				type: "button",
				class: "pause-edit",
				disabled: b.value,
				"aria-expanded": a.value,
				"aria-controls": R(i),
				onClick: s[0] ||= (e) => a.value = !a.value
			}, I(a.value ? r.value ? "Schließen" : "Close" : r.value ? "Bearbeiten" : "Edit"), 9, qv)) : X("", !0)]),
			z(q("div", {
				id: R(i),
				class: "pause-editor"
			}, [g.value ? (W(), K(ll, {
				key: 0,
				kind: "grid_serving"
			})) : X("", !0), u.value ? (W(), K(Vc, {
				key: 1,
				domain: "number",
				"entity-key": "grid_serving_forecast_threshold"
			})) : X("", !0)], 8, Jv), [[pa, a.value]]),
			J(Yh, { hass: e.hass }, null, 8, ["hass"]),
			h.value ? (W(), G("div", Yv, [q("h3", null, I(r.value ? "Aktive Monate" : "Active months"), 1), J(Rv, { "entity-keys": R(m) }, null, 8, ["entity-keys"])])) : X("", !0)
		]), q("a", {
			class: "status-link sax-card",
			href: o.value,
			onClick: s[1] ||= (e) => t.$emit("navigate", e, o.value)
		}, [
			J(Q, {
				name: "plug",
				badge: ""
			}),
			q("span", null, I(r.value ? "Zur Netzladung" : "Grid charging"), 1),
			J(Q, { name: "next" })
		], 8, Xv)])])) : X("", !0)]));
	}
}), [["styles", [".charging-view__card{align-self:stretch;padding:20px}.charging-view__card header{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;display:flex}.charging-view__card h2{margin:0;font-size:18px}.charging-view__card h3{margin:0 0 6px;font-size:15px;font-weight:550}.charging-view__card .grid-serving-source{gap:8px;margin:14px 0}.charging-view__card .grid-serving-source__header{align-items:center}.charging-view__card .pause-editor{margin-top:16px}.charging-view__card .pause-editor .entity-control{border-top:1px solid var(--sax-border);padding:14px 0 0}.charging-view__card .pause-edit{background:var(--sax-surface);border:1px solid var(--sax-border);min-height:44px;color:var(--sax-green);font:inherit;cursor:pointer;border-radius:10px;padding:8px 12px}.charging-view__card .pause-edit:disabled{opacity:.6;cursor:progress}.status-card__facts .entity-value.status-fact{align-items:start;gap:5px}.status-fact .entity-value__state{margin-top:auto;font-size:clamp(17px,4cqw,24px)}@container sax-content (width>=860px){.charging-view .status-layout:has(.pause-edit[aria-expanded=true]){grid-template-columns:minmax(0,1fr)}.charging-view .status-layout:has(.pause-edit[aria-expanded=true]) .status-card__body{padding-block:14px}}@container sax-content (width<=859px){.charging-view__card{padding:16px}}"]]]), Qv = {
	key: 0,
	class: "year"
}, $v = ["viewBox", "aria-label"], ey = ["x", "y"], ty = [
	"x2",
	"y1",
	"y2"
], ny = ["x", "y"], ry = [
	"x2",
	"y1",
	"y2"
], iy = ["x1", "x2"], ay = ["x", "y"], oy = ["x1", "x2"], sy = [
	"y1",
	"x2",
	"y2",
	"stroke",
	"stroke-dasharray"
], cy = [
	"cx",
	"cy",
	"fill"
], ly = {
	key: 1,
	class: "selection"
}, uy = ["for"], dy = ["for"], fy = [
	"id",
	"max",
	"aria-valuetext"
], py = ["aria-label"], my = {
	viewBox: "0 0 28 12",
	width: "28",
	height: "12",
	"aria-hidden": "true"
}, hy = ["stroke", "stroke-dasharray"], gy = 254, _y = 52, vy = 26, yy = 204, by = /*#__PURE__*/ wo(/* @__PURE__ */ V({
	__name: "TariffComparisonCostChart",
	props: {
		language: { type: String },
		annualConsumption: { type: Number },
		tariffs: { type: Array },
		reportPeriod: { type: String }
	},
	setup(e) {
		let t = e, n = Z(() => t.language === "de" ? {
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
		}), r = Z(() => t.language === "de" ? "de-DE" : "en-GB"), i = Z(() => new Intl.NumberFormat(r.value, { maximumFractionDigits: 2 })), a = Z(() => new Intl.NumberFormat(r.value, {
			notation: "compact",
			maximumFractionDigits: 1
		})), o = Z(() => new Intl.NumberFormat(r.value, {
			notation: "scientific",
			maximumFractionDigits: 1
		})), s = Z(() => new Intl.NumberFormat(r.value, {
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
		], u = `sax-cost-chart-${Kn()}`, d = /* @__PURE__ */ L(!0), f = /* @__PURE__ */ L(t.annualConsumption), p = Z(() => t.reportPeriod ? t.reportPeriod === "first" : d.value), m = Z(() => t.reportPeriod ? t.annualConsumption : f.value), h = /* @__PURE__ */ L(), g = /* @__PURE__ */ L(620), _ = Z(() => t.reportPeriod ? 680 : g.value), v;
		B(() => t.annualConsumption, (e) => {
			f.value = e;
		}), sr(() => {
			let e = h.value;
			e && !t.reportPeriod && (g.value = Math.max(180, e.clientWidth), !(typeof ResizeObserver > "u") && (v = new ResizeObserver(([e]) => {
				e && (g.value = Math.max(180, Math.round(e.contentRect.width)));
			}), v.observe(e)));
		}), lr(() => v?.disconnect());
		let y = Z(() => _.value - 22);
		function b(e) {
			let t = Math.abs(e);
			return t >= 0xe8d4a51000 ? o.value.format(e) : t >= 1e4 ? a.value.format(e) : i.value.format(e);
		}
		function x(e, t) {
			let n = p.value ? e.firstYearAtZero : e.standardAtZero, r = t === 0 ? n : n + e.annualCostPerKwh * t;
			return Math.min(Number.MAX_VALUE, Math.max(-Number.MAX_VALUE, r));
		}
		let S = Z(() => {
			if (t.annualConsumption === 0) return 6e3;
			let e = Math.min(Number.MAX_VALUE, Math.max(100, t.annualConsumption * 2)), n = 10 ** Math.floor(Math.log10(e));
			return Math.min(Number.MAX_VALUE, Math.ceil(e / n) * n);
		}), C = Z(() => t.tariffs.map((e, t) => ({
			tariff: e,
			start: x(e, 0),
			end: x(e, S.value),
			color: c[t % c.length],
			dash: l[(t + Math.floor(t / c.length)) % l.length]
		}))), w = Z(() => {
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
		}), T = Z(() => [
			0,
			.25,
			.5,
			.75,
			1
		].map((e) => S.value * e)), E = Z(() => {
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
			return _y + e / S.value * (y.value - _y);
		}
		function O(e) {
			let { low: t, high: n, scale: r } = w.value;
			return yy - (e / r - t) / (n - t) * 178;
		}
		function k(e) {
			let t = e.costAtConsumption(m.value, p.value);
			return t === null ? "—" : s.value.format(t);
		}
		return (t, r) => (W(), G("div", {
			ref_key: "container",
			ref: h,
			class: "cost-chart"
		}, [
			e.reportPeriod ? X("", !0) : (W(), G("fieldset", Qv, [
				q("legend", null, I(n.value.year), 1),
				q("label", null, [z(q("input", {
					"onUpdate:modelValue": r[0] ||= (e) => d.value = e,
					name: u,
					type: "radio",
					value: !0
				}, null, 512), [[no, d.value]]), Y(" " + I(n.value.firstYear), 1)]),
				q("label", null, [z(q("input", {
					"onUpdate:modelValue": r[1] ||= (e) => d.value = e,
					name: u,
					type: "radio",
					value: !1
				}, null, 512), [[no, d.value]]), Y(" " + I(n.value.laterYears), 1)])
			])),
			(W(), G("svg", {
				viewBox: `0 0 ${_.value} ${gy}`,
				role: "img",
				"aria-label": n.value.title
			}, [
				q("text", {
					x: _y,
					y: "14"
				}, I(n.value.cost), 1),
				q("text", {
					x: (_y + y.value) / 2,
					y: 247,
					"text-anchor": "middle"
				}, I(n.value.consumption), 9, ey),
				(W(!0), G(U, null, H(E.value, (e, t) => (W(), G("g", { key: t }, [q("line", {
					class: "grid-line",
					x1: _y,
					x2: y.value,
					y1: O(e),
					y2: O(e)
				}, null, 8, ty), q("text", {
					x: 46,
					y: O(e) + 4,
					"text-anchor": "end"
				}, I(b(e)), 9, ny)]))), 128)),
				w.value.low < 0 && w.value.high > 0 ? (W(), G("line", {
					key: 0,
					class: "zero-line",
					x1: _y,
					x2: y.value,
					y1: O(0),
					y2: O(0)
				}, null, 8, ry)) : X("", !0),
				(W(!0), G(U, null, H(T.value, (e) => (W(), G("g", { key: e }, [q("line", {
					class: "grid-line",
					x1: D(e),
					x2: D(e),
					y1: vy,
					y2: yy
				}, null, 8, iy), q("text", {
					x: D(e),
					y: 222,
					"text-anchor": "middle"
				}, I(b(e)), 9, ay)]))), 128)),
				q("line", {
					class: "cursor-line",
					x1: D(m.value),
					x2: D(m.value),
					y1: vy,
					y2: yy
				}, null, 8, oy),
				(W(!0), G(U, null, H(C.value, ({ tariff: e, start: t, end: n, color: r, dash: i }) => (W(), G("g", { key: e.id }, [q("line", {
					class: "tariff-line",
					x1: _y,
					y1: O(t),
					x2: y.value,
					y2: O(n),
					stroke: r,
					"stroke-dasharray": i
				}, null, 8, sy), q("circle", {
					cx: D(m.value),
					cy: O(x(e, m.value)),
					r: "3.5",
					fill: r
				}, null, 8, cy)]))), 128))
			], 8, $v)),
			e.reportPeriod ? X("", !0) : (W(), G("div", ly, [
				q("label", { for: `${u}-consumption` }, I(n.value.selection), 9, uy),
				q("output", { for: `${u}-consumption` }, I(i.value.format(m.value)) + " kWh", 9, dy),
				z(q("input", {
					id: `${u}-consumption`,
					"onUpdate:modelValue": r[2] ||= (e) => f.value = e,
					type: "range",
					min: "0",
					max: S.value,
					step: "any",
					"aria-valuetext": `${i.value.format(m.value)} kWh`
				}, null, 8, fy), [[
					$a,
					f.value,
					void 0,
					{ number: !0 }
				]])
			])),
			q("ul", {
				class: "selected-costs",
				role: "list",
				"aria-label": n.value.selectedCosts
			}, [(W(!0), G(U, null, H(C.value, ({ tariff: e, color: t, dash: n }) => (W(), G("li", { key: e.id }, [
				(W(), G("svg", my, [q("line", {
					class: "tariff-line",
					x1: "1",
					y1: "6",
					x2: "27",
					y2: "6",
					stroke: t,
					"stroke-dasharray": n
				}, null, 8, hy)])),
				q("span", null, I(e.name), 1),
				q("strong", null, I(k(e)), 1)
			]))), 128))], 8, py)
		], 512));
	}
}), [["styles", [".cost-chart[data-v-c5c2c9c4]{gap:12px;min-width:0;display:grid}.year[data-v-c5c2c9c4]{border:0;flex-wrap:wrap;column-gap:20px;min-width:0;margin:0;padding:0;display:flex}.year legend[data-v-c5c2c9c4],.selection label[data-v-c5c2c9c4]{padding:0;font-weight:500}.year label[data-v-c5c2c9c4]{cursor:pointer;align-items:center;gap:8px;min-height:44px;display:flex}.year input[data-v-c5c2c9c4]{width:20px;height:20px;margin:0}.cost-chart>svg[data-v-c5c2c9c4]{width:100%;display:block}svg text[data-v-c5c2c9c4]{fill:var(--secondary-text-color,#666);font:inherit;font-size:11px}.grid-line[data-v-c5c2c9c4],.zero-line[data-v-c5c2c9c4],.cursor-line[data-v-c5c2c9c4]{stroke:var(--divider-color,#ddd)}.zero-line[data-v-c5c2c9c4],.cursor-line[data-v-c5c2c9c4]{stroke:var(--secondary-text-color,#666)}.cursor-line[data-v-c5c2c9c4]{stroke-dasharray:3 4}.tariff-line[data-v-c5c2c9c4]{stroke-width:2.5px;stroke-linecap:round;vector-effect:non-scaling-stroke}.selection[data-v-c5c2c9c4]{flex-wrap:wrap;justify-content:space-between;gap:4px 16px;display:flex}.selection input[data-v-c5c2c9c4]{width:100%;min-height:44px;margin:0}.selection output[data-v-c5c2c9c4]{font-variant-numeric:tabular-nums}.selected-costs[data-v-c5c2c9c4]{grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:8px 16px;margin:0;padding:0;list-style:none;display:grid}.selected-costs li[data-v-c5c2c9c4]{border-bottom:1px solid var(--divider-color,#ddd);overflow-wrap:anywhere;grid-template-columns:28px 1fr auto;align-items:center;gap:8px;padding-block:4px;display:grid}.selected-costs strong[data-v-c5c2c9c4]{font-variant-numeric:tabular-nums}"]], ["__scopeId", "data-v-c5c2c9c4"]]), xy = {
	coefficient: 0n,
	scale: 0
}, Sy = {
	coefficient: 100n,
	scale: 0
};
function Cy(e) {
	let t = e.trim();
	return /^(?:[01]?\d|2[0-3])$/.test(t) ? `${t.padStart(2, "0")}:00` : Uc(e);
}
function wy(e) {
	let [t, n = "0"] = e.split("e"), [r, i = ""] = t.split(".");
	return {
		coefficient: BigInt(`${r || "0"}${i}`),
		scale: i.length - Number(n)
	};
}
function Ty(e, t = !1) {
	let n = e.trim().replace(",", ".");
	return n ? n.length > 1e3 ? {
		value: null,
		error: "outOfRange"
	} : /^-?(?:\d+(?:\.\d+)?|\.\d+)$/.test(n) ? n.startsWith("-") ? {
		value: null,
		error: "negative"
	} : Number.isFinite(Number(n)) ? { value: wy(n) } : {
		value: null,
		error: "outOfRange"
	} : {
		value: null,
		error: "invalidNumber"
	} : t ? { value: xy } : {
		value: null,
		error: "required"
	};
}
function Ey(e) {
	return Ty(e).error;
}
function Dy(e, t) {
	let n = Math.max(e.scale, t.scale);
	return {
		coefficient: e.coefficient * 10n ** BigInt(n - e.scale) + t.coefficient * 10n ** BigInt(n - t.scale),
		scale: n
	};
}
function Oy(e, t) {
	return Dy(e, {
		coefficient: -t.coefficient,
		scale: t.scale
	});
}
function ky(e, t) {
	return {
		coefficient: e.coefficient * t.coefficient,
		scale: e.scale + t.scale
	};
}
function Ay(e) {
	return Number(`${e.coefficient}e${-e.scale}`);
}
function jy(e) {
	if (e.scale <= 2) return Ay(e);
	let t = 10n ** BigInt(e.scale - 2), n = e.coefficient < 0n ? -1n : 1n;
	return Ay({
		coefficient: (e.coefficient * n + t / 2n) / t * n,
		scale: 2
	});
}
function My(e, t) {
	let n = Ty(e), r = Ty(t.price), i = Ty(t.baseFee), a = Ty(t.bonus, !0), o = { windowFields: [] };
	n.error && (o.annualConsumption = n.error), r.error && (o.price = r.error), i.error && (o.baseFee = i.error), a.error && (o.bonus = a.error);
	let s = Sy, c = xy;
	if (t.type === "time-of-use") {
		t.windows.length === 0 && (o.windows = "missingWindow");
		let e = t.windows.map((e) => {
			let t = {};
			o.windowFields.push(t);
			let n = Wc(Cy(e.start)), r = Wc(Cy(e.end));
			n === null && (t.start = e.start.trim() ? "invalidTime" : "required"), r === null && (t.end = e.end.trim() ? "invalidTime" : "required"), n !== null && n === r && (t.end = "sameTime");
			let i = Ty(e.price);
			i.error && (t.price = i.error);
			let a = Ty(e.share);
			return a.error ? t.share = a.error : Oy(Sy, a.value).coefficient < 0n ? t.share = "shareTooHigh" : (s = Oy(s, a.value), i.value !== null && (c = Dy(c, ky(i.value, a.value)))), {
				start: n,
				end: r
			};
		});
		for (let t of Kc(e)) o.windowFields[t].start = "overlap", o.windowFields[t].end = "overlap";
		s.coefficient < 0n && (o.windows = "totalShareTooHigh");
	}
	if (n.value === null || r.value === null || i.value === null || a.value === null || o.windows || o.windowFields.some((e) => Object.keys(e).length > 0)) return {
		valid: !1,
		errors: o
	};
	let l = Dy(ky(r.value, s), c), u = {
		...l,
		scale: l.scale + 4
	}, d = ky(n.value, u), f = {
		...i.value,
		coefficient: i.value.coefficient * (t.baseFeePeriod === "monthly" ? 12n : 1n)
	}, p = Dy(d, f), m = jy(d), h = jy(f), g = jy(p);
	if (Number.isFinite(m) || (o.price = "outOfRange"), Number.isFinite(h) || (o.baseFee = "outOfRange"), o.price || o.baseFee) return {
		valid: !1,
		errors: o
	};
	if (!Number.isFinite(g)) return o.price = "outOfRange", {
		valid: !1,
		errors: o
	};
	let _ = Oy(f, a.value);
	return {
		valid: !0,
		annualEnergyCost: m,
		annualBaseFee: h,
		annualCost: g,
		firstYearCost: jy(Dy(d, _)),
		bonus: jy(a.value),
		standardShare: Ay(s),
		firstYearAtZero: Ay(_),
		standardAtZero: Ay(f),
		annualCostPerKwh: Ay(u),
		costAtConsumption(e, t) {
			if (!Number.isFinite(e) || e < 0) return null;
			let n = jy(Dy(ky(wy(String(e)), u), t ? _ : f));
			return Number.isFinite(n) ? n : null;
		}
	};
}
//#endregion
//#region src/components/TariffComparisonField.vue?vue&type=script&setup=true&lang.ts
var Ny = { class: "field" }, Py = ["for"], Fy = [
	"id",
	"inputmode",
	"placeholder",
	"aria-invalid",
	"aria-describedby"
], Iy = ["id"], Ly = /* @__PURE__ */ V({
	__name: "TariffComparisonField",
	props: /*@__PURE__*/ yr({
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
		let t = e, n = wr(e, "modelValue"), r = /* @__PURE__ */ L(!1), i = Z(() => t.error && (r.value || n.value.trim()));
		function a(e) {
			let i = e.currentTarget, a = t.time ? Cy(i.value) : i.value;
			i.value !== a && (i.value = a), n.value = a, r.value = !0;
		}
		return (t, r) => (W(), G("div", Ny, [
			q("label", { for: e.id }, I(e.label), 9, Py),
			z(q("input", {
				id: e.id,
				"onUpdate:modelValue": r[0] ||= (e) => n.value = e,
				inputmode: e.time ? "numeric" : "decimal",
				placeholder: e.time ? "HH:MM" : void 0,
				"aria-invalid": i.value ? !0 : void 0,
				"aria-describedby": i.value ? `${e.id}-error` : void 0,
				onChange: a,
				onBlur: a
			}, null, 40, Fy), [[$a, n.value]]),
			i.value ? (W(), G("span", {
				key: 0,
				id: `${e.id}-error`,
				class: "error"
			}, I(e.error), 9, Iy)) : X("", !0)
		]));
	}
}), Ry = ["lang"], zy = { class: "report-header" }, By = {
	key: 0,
	class: "report-note"
}, Vy = { class: "report-consumption" }, Hy = { class: "report-overview" }, Uy = { scope: "col" }, Wy = { scope: "col" }, Gy = { scope: "col" }, Ky = { scope: "col" }, qy = { scope: "col" }, Jy = { scope: "col" }, Yy = { scope: "row" }, Xy = { class: "report-total" }, Zy = { class: "report-total" }, Qy = ["aria-labelledby"], $y = ["id"], eb = { class: "report-chart" }, tb = { class: "report-chart" }, nb = ["aria-labelledby"], rb = ["id"], ib = ["aria-labelledby"], ab = ["id"], ob = { class: "report-fields" }, sb = {
	key: 0,
	class: "report-windows"
}, cb = { scope: "col" }, lb = { scope: "col" }, ub = { scope: "col" }, db = { scope: "col" }, fb = /* @__PURE__ */ V({
	__name: "TariffComparisonPrintReport",
	props: {
		language: { type: String },
		annualConsumption: { type: Number },
		incompleteCount: { type: Number },
		tariffs: { type: Array }
	},
	setup(e) {
		let t = e, n = Z(() => t.language === "de" ? {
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
		}), r = Kn(), i = Z(() => t.language === "de" ? "de-DE" : "en-GB"), a = Z(() => new Intl.NumberFormat(i.value, { maximumFractionDigits: 12 })), o = Z(() => new Intl.NumberFormat(i.value, {
			style: "currency",
			currency: "EUR"
		})), s = Z(() => t.tariffs.map(({ id: e, name: t, result: n }) => ({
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
		return (t, i) => (W(), G("main", {
			class: "tariff-comparison-print-report",
			lang: e.language
		}, [
			q("header", zy, [q("div", null, [q("h1", null, I(n.value.title), 1), e.incompleteCount ? (W(), G("p", By, I(n.value.incomplete) + ": " + I(a.value.format(e.incompleteCount)), 1)) : X("", !0)]), q("dl", Vy, [q("dt", null, I(n.value.consumption), 1), q("dd", null, I(a.value.format(e.annualConsumption)) + " kWh", 1)])]),
			q("table", Hy, [
				q("caption", null, I(n.value.overview), 1),
				q("thead", null, [q("tr", null, [
					q("th", Uy, I(n.value.tariff), 1),
					q("th", Wy, I(n.value.energyCost), 1),
					q("th", Gy, I(n.value.annualBaseFee), 1),
					q("th", Ky, I(n.value.bonus), 1),
					q("th", qy, I(n.value.firstYear), 1),
					q("th", Jy, I(n.value.laterYears), 1)
				])]),
				q("tbody", null, [(W(!0), G(U, null, H(e.tariffs, ({ id: e, name: t, result: n }) => (W(), G("tr", { key: e }, [
					q("th", Yy, I(t), 1),
					q("td", null, I(o.value.format(n.annualEnergyCost)), 1),
					q("td", null, I(o.value.format(n.annualBaseFee)), 1),
					q("td", null, I(o.value.format(n.bonus ? -n.bonus : 0)), 1),
					q("td", Xy, I(o.value.format(n.firstYearCost)), 1),
					q("td", Zy, I(o.value.format(n.annualCost)), 1)
				]))), 128))])
			]),
			q("section", {
				class: "report-section",
				"aria-labelledby": `${R(r)}-chart`
			}, [
				q("h2", { id: `${R(r)}-chart` }, I(n.value.costTrends), 9, $y),
				q("div", eb, [q("h3", null, I(n.value.firstYear), 1), J(by, {
					"report-period": "first",
					language: e.language,
					"annual-consumption": e.annualConsumption,
					tariffs: s.value
				}, null, 8, [
					"language",
					"annual-consumption",
					"tariffs"
				])]),
				q("div", tb, [q("h3", null, I(n.value.laterYears), 1), J(by, {
					"report-period": "later",
					language: e.language,
					"annual-consumption": e.annualConsumption,
					tariffs: s.value
				}, null, 8, [
					"language",
					"annual-consumption",
					"tariffs"
				])])
			], 8, Qy),
			q("section", {
				class: "report-section",
				"aria-labelledby": `${R(r)}-details`
			}, [q("h2", { id: `${R(r)}-details` }, I(n.value.details), 9, rb), (W(!0), G(U, null, H(e.tariffs, ({ id: e, name: t, tariff: i }) => (W(), G("article", {
				key: e,
				class: "report-tariff",
				"aria-labelledby": `${R(r)}-${e}`
			}, [
				q("h3", { id: `${R(r)}-${e}` }, I(t), 9, ab),
				q("dl", ob, [
					q("div", null, [q("dt", null, I(n.value.type), 1), q("dd", null, I(i.type === "fixed" ? n.value.fixed : n.value.timeOfUse), 1)]),
					q("div", null, [q("dt", null, I(i.type === "fixed" ? n.value.price : n.value.standardPrice), 1), q("dd", null, I(c(i.price)) + " ct/kWh", 1)]),
					q("div", null, [q("dt", null, I(n.value.baseFee), 1), q("dd", null, I(c(i.baseFee)) + " " + I(i.baseFeePeriod === "monthly" ? n.value.monthly : n.value.yearly), 1)]),
					q("div", null, [q("dt", null, I(n.value.bonus), 1), q("dd", null, I(c(i.bonus)) + " €", 1)])
				]),
				i.type === "time-of-use" ? (W(), G("table", sb, [
					q("caption", null, I(n.value.windows), 1),
					q("thead", null, [q("tr", null, [
						q("th", cb, I(n.value.start), 1),
						q("th", lb, I(n.value.end), 1),
						q("th", ub, I(n.value.windowPrice), 1),
						q("th", db, I(n.value.share), 1)
					])]),
					q("tbody", null, [(W(!0), G(U, null, H(i.windows, (e) => (W(), G("tr", { key: e.start }, [
						q("td", null, I(R(Cy)(e.start)), 1),
						q("td", null, I(R(Cy)(e.end)), 1),
						q("td", null, I(c(e.price)), 1),
						q("td", null, I(c(e.share)), 1)
					]))), 128))])
				])) : X("", !0)
			], 8, ib))), 128))], 8, nb)
		], 8, Ry));
	}
}), pb = "@page{size:A4;margin:12mm 13mm}:root{--lightningcss-light:initial;--lightningcss-dark: ;color-scheme:light}body{margin:0}.tariff-comparison-print-report{--report-text:#14252d;--report-muted:#405760;--report-accent:#15566b;--report-line:#c7d5db;--report-tint:#edf4f7;color:var(--report-text);overflow-wrap:anywhere;-webkit-print-color-adjust:exact;-moz-print-color-adjust:exact;print-color-adjust:exact;background:#fff;font:10pt/1.35 system-ui,sans-serif}.tariff-comparison-print-report h1,.tariff-comparison-print-report h2,.tariff-comparison-print-report h3,.tariff-comparison-print-report p,.tariff-comparison-print-report dl,.tariff-comparison-print-report dd{margin:0}.tariff-comparison-print-report h2,.tariff-comparison-print-report h3{break-after:avoid-page}.tariff-comparison-print-report h1{font-size:24pt;font-weight:700;line-height:1.15}.tariff-comparison-print-report h2,.tariff-comparison-print-report .report-overview caption{color:var(--report-accent);font-size:13pt;font-weight:700}.tariff-comparison-print-report h3{font-size:10.5pt;font-weight:650}.tariff-comparison-print-report .report-header{border-bottom:1pt solid var(--report-accent);break-inside:avoid;justify-content:space-between;align-items:start;gap:6mm;margin-bottom:4mm;padding-bottom:3mm;display:flex}.tariff-comparison-print-report .report-header .report-note{color:var(--report-muted);margin-top:1.5mm;font-size:9pt}.tariff-comparison-print-report .report-consumption{text-align:end}.tariff-comparison-print-report dt{color:var(--report-muted);font-size:8.5pt}.tariff-comparison-print-report .report-consumption dd{color:var(--report-accent);font-size:14pt;font-weight:650}.tariff-comparison-print-report table{border-collapse:collapse;table-layout:fixed;font-variant-numeric:tabular-nums;width:100%}.tariff-comparison-print-report caption{text-align:start;padding-bottom:1.5mm;font-weight:650}.tariff-comparison-print-report thead{background:var(--report-tint);display:table-header-group}.tariff-comparison-print-report tr{break-inside:avoid}.tariff-comparison-print-report th,.tariff-comparison-print-report td{border-bottom:.5pt solid var(--report-line);text-align:end;vertical-align:top;padding:1.5mm 2mm}.tariff-comparison-print-report .report-overview th:first-child{text-align:start;width:22%}.tariff-comparison-print-report .report-overview thead th{font-size:8.5pt}.tariff-comparison-print-report .report-overview th:nth-child(2){width:18%}.tariff-comparison-print-report .report-overview th,.tariff-comparison-print-report .report-overview td{padding-inline:1.5mm}.tariff-comparison-print-report .report-overview tbody{font-size:9pt}.tariff-comparison-print-report .report-total{font-weight:700}.tariff-comparison-print-report .report-section{margin-top:3.5mm}.tariff-comparison-print-report .report-chart{break-inside:avoid-page;margin-top:1.5mm}.tariff-comparison-print-report .cost-chart>svg{width:100%;height:auto;max-height:49mm;display:block}.tariff-comparison-print-report svg text{fill:var(--report-muted);font:11px system-ui,sans-serif}.tariff-comparison-print-report .grid-line{stroke:var(--report-line)}.tariff-comparison-print-report .zero-line,.tariff-comparison-print-report .cursor-line{stroke:var(--report-muted)}.tariff-comparison-print-report .cursor-line{stroke-dasharray:3 4}.tariff-comparison-print-report .tariff-line{stroke-width:2.5px;stroke-linecap:round;vector-effect:non-scaling-stroke}.tariff-comparison-print-report .selected-costs{grid-template-columns:repeat(3,minmax(0,1fr));gap:1mm 4mm;margin:0;padding:0;font-size:8.5pt;list-style:none;display:grid}.tariff-comparison-print-report .selected-costs li{border-bottom:.5pt solid var(--report-line);break-inside:avoid;grid-template-columns:28px minmax(0,1fr) auto;align-items:center;gap:1.5mm;display:grid}.tariff-comparison-print-report .selected-costs strong{font-variant-numeric:tabular-nums}.tariff-comparison-print-report .report-tariff{border-top:.5pt solid var(--report-line);break-inside:avoid-page;margin-top:2.5mm;padding-top:2mm}.tariff-comparison-print-report .report-fields{break-inside:avoid;grid-template-columns:repeat(4,minmax(0,1fr));gap:2mm;margin-top:1.5mm;display:grid}.tariff-comparison-print-report .report-windows{margin-top:2mm;font-size:9pt}.tariff-comparison-print-report .report-windows th,.tariff-comparison-print-report .report-windows td{padding-block:1.2mm}.tariff-comparison-print-report .report-windows th:nth-child(-n+2),.tariff-comparison-print-report .report-windows td:nth-child(-n+2){text-align:start}@media screen{body{background:#e5eef1;padding:12px}.tariff-comparison-print-report{max-width:184mm;margin-inline:auto;padding:clamp(12px,3vw,12mm);box-shadow:0 2px 14px #172e3926}.tariff-print-action{color:#fff;cursor:pointer;background:#15566b;border:1px solid #15566b;border-radius:6px;min-height:44px;margin:0 auto 12px;padding:6px 18px;font:600 11pt system-ui,sans-serif;display:block}}@media print{.tariff-print-action{display:none}}", mb = 200, hb = "sax_power/dashboard/tariff_comparison", gb = /* @__PURE__ */ new WeakMap();
function _b(e) {
	return typeof e == "object" && !!e;
}
function vb(e) {
	return _b(e) && typeof e.start == "string" && typeof e.end == "string" && typeof e.price == "string" && typeof e.share == "string";
}
function yb(e) {
	return _b(e) && typeof e.name == "string" && typeof e.number == "number" && Number.isSafeInteger(e.number) && e.number > 0 && (e.type === "fixed" || e.type === "time-of-use") && (e.baseFeePeriod === "monthly" || e.baseFeePeriod === "yearly") && typeof e.price == "string" && typeof e.baseFee == "string" && typeof e.bonus == "string" && Array.isArray(e.windows) && e.windows.every(vb);
}
function bb(e) {
	if (!_b(e) || typeof e.revision != "string" || typeof e.annual_consumption != "string" || !Array.isArray(e.tariffs) || !e.tariffs.every(yb)) throw Error("Invalid tariff comparison response");
	return {
		revision: e.revision,
		annualConsumption: e.annual_consumption,
		tariffs: e.tariffs.slice(0, 4)
	};
}
function xb(e, t, n, r) {
	let i = Z(() => !!(t && e()?.callWS)), a = /* @__PURE__ */ L(), o = Z(() => i.value && a.value !== !1 && e()?.connected !== !1), s = /* @__PURE__ */ L("ready"), c = Z(() => i.value ? o.value ? s.value : "offline" : "local"), l, u, d = 0, f = 0, p = !1, m = !1, h = !1, g, _;
	function v() {
		clearTimeout(_), _ = void 0;
	}
	function y() {
		if (!m) {
			if (h) {
				o.value && !u && l !== void 0 && d !== f ? x() : g?.();
				return;
			}
			o.value && (u ? s.value = u : l === void 0 ? b("initial") : d === f ? s.value !== "saved" && (s.value = "ready") : (s.value = "pending", _ = setTimeout(() => void x(), mb)));
		}
	}
	async function b(n) {
		v();
		let i = d;
		m = !0, s.value = "loading";
		try {
			let a = e(), s = gb.get(a.connection ?? a);
			if (s) {
				let e = [...s].filter((e) => e.entryId === t);
				if (e.length && await Promise.all(e.map((e) => e.done)), !o.value || h && d === f) return;
			}
			let c = bb(await a.callWS({
				type: `${hb}/get`,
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
			l = bb(await e().callWS({
				type: `${hb}/save`,
				entry_id: t,
				revision: l,
				annual_consumption: i.annualConsumption,
				tariffs: i.tariffs
			})).revision, f = r, s.value = "saved";
		} catch (e) {
			_b(e) && e.code === "conflict" ? u = "conflict" : o.value && (u = "saveError");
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
	return B(() => e()?.connection, (e, t, n) => {
		if (a.value = e?.connected, !e) return;
		let r = () => {
			a.value = !0;
		}, i = () => {
			a.value = !1;
		};
		e.addEventListener("ready", r), e.addEventListener("disconnected", i), n(() => {
			e.removeEventListener("ready", r), e.removeEventListener("disconnected", i);
		});
	}, { immediate: !0 }), B(o, (e) => {
		v(), e && (u !== "conflict" && (u = void 0), y());
	}, { immediate: !0 }), we(() => {
		h = !0, v();
		let n = e();
		if (n && t && o.value && d !== f) {
			let e = n.connection ?? n, r = gb.get(e) ?? /* @__PURE__ */ new Set();
			gb.set(e, r);
			let i = new Promise((e) => {
				g = e;
			}), a = {
				entryId: t,
				done: i
			};
			r.add(a), i.then(() => {
				r.delete(a), r.size || gb.delete(e);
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
var Sb = { class: "comparison-tools sax-card" }, Cb = { class: "toolbar" }, wb = { class: "actions" }, Tb = ["disabled", "aria-describedby"], Eb = [
	"aria-expanded",
	"aria-controls",
	"disabled"
], Db = ["disabled", "aria-busy"], Ob = ["disabled"], kb = {
	key: 0,
	class: "hint"
}, Ab = {
	key: 1,
	class: "hint"
}, jb = ["id"], Mb = {
	key: 3,
	class: "storage"
}, Nb = ["role"], Pb = {
	key: 0,
	class: "actions"
}, Fb = {
	key: 4,
	class: "error",
	role: "alert"
}, Ib = ["id"], Lb = {
	key: 1,
	class: "hint",
	role: "status"
}, Rb = {
	key: 2,
	class: "tariffs"
}, zb = ["aria-labelledby"], Bb = { class: "card-header" }, Vb = ["id"], Hb = ["onClick"], Ub = { class: "fields" }, Wb = { class: "field" }, Gb = ["for"], Kb = ["id", "onUpdate:modelValue"], qb = { class: "field" }, Jb = ["for"], Yb = [
	"id",
	"onUpdate:modelValue",
	"onChange"
], Xb = { value: "fixed" }, Zb = { value: "time-of-use" }, Qb = {
	key: 0,
	class: "field"
}, $b = ["for"], ex = ["id", "onUpdate:modelValue"], tx = { value: "monthly" }, nx = { value: "yearly" }, rx = { class: "hint" }, ix = { class: "window-row" }, ax = { class: "fields window-fields" }, ox = { class: "actions window-actions" }, sx = ["aria-label", "onClick"], cx = ["aria-label", "onClick"], lx = {
	key: 0,
	class: "error"
}, ux = ["id", "onClick"], dx = ["aria-labelledby"], fx = ["id"], px = { class: "card-heading" }, mx = { scope: "col" }, hx = { key: 0 }, gx = { scope: "row" }, _x = /*#__PURE__*/ wo(/* @__PURE__ */ V({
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
		}, r = Z(() => n[t.language]), i = Z(() => t.language === "de" ? "de-DE" : "en-GB"), a = Z(() => new Intl.NumberFormat(i.value, {
			style: "currency",
			currency: "EUR"
		})), o = Z(() => new Intl.NumberFormat(i.value, {
			style: "percent",
			maximumFractionDigits: 6
		})), s = `sax-compare-${Kn()}`, c = /* @__PURE__ */ L(), l = /* @__PURE__ */ L(), u = 0, d = 0, f = /* @__PURE__ */ L(""), p = /* @__PURE__ */ L([]), m = Z(() => p.value.length >= 4), h = /* @__PURE__ */ L(!1), g = /* @__PURE__ */ L(), _ = /* @__PURE__ */ L(!1), v = /* @__PURE__ */ L();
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
		let b = xb(() => t.hass, t.storageScope, () => ({
			annualConsumption: f.value,
			tariffs: p.value.map(({ id: e, windows: t, ...n }) => ({
				...n,
				windows: t.map(({ id: e, ...t }) => t)
			}))
		}), y), x = b.status, S = Z(() => [
			"loadError",
			"saveError",
			"conflict"
		].includes(x.value));
		B([f, p], b.changed, {
			deep: !0,
			flush: "sync"
		});
		let C = Z(() => p.value.map((e) => ({
			tariff: e,
			name: e.name.trim() || `${r.value.tariff} ${e.number}`,
			result: My(f.value, e)
		}))), w = Z(() => C.value.flatMap(({ tariff: e, name: t, result: n }) => n.valid ? [{
			id: e.id,
			tariff: e,
			name: t,
			result: n
		}] : [])), T = Z(() => w.value.map(({ id: e, name: t, result: n }) => ({
			id: e,
			name: t,
			firstYearAtZero: n.firstYearAtZero,
			standardAtZero: n.standardAtZero,
			annualCostPerKwh: n.annualCostPerKwh,
			costAtConsumption: n.costAtConsumption
		}))), E = Z(() => Number(f.value.replace(",", "."))), D = `${s}-consumption`, O = Z(() => M(Ey(f.value))), k = [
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
			bn(() => c.value?.querySelector(`#${e}`)?.focus());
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
				await bn();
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
				o.textContent = pb, i.head.append(a, o);
				let s = i.createElement("button");
				s.type = "button", s.className = "tariff-print-action", s.textContent = r.value.printAction, s.addEventListener("click", () => e.print()), i.body.replaceChildren(s, i.importNode(n, !0)), e.opener = null, e.focus(), e.print();
			} catch {
				v.value = "printFailed", e.close();
			} finally {
				_.value = !1;
			}
		}
		return (t, n) => (W(), G("div", {
			ref_key: "view",
			ref: c,
			class: "tariff-comparison-view"
		}, [
			q("div", Sb, [
				q("div", Cb, [J(Ly, {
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
				]), q("div", wb, [
					q("button", {
						ref_key: "addButton",
						ref: l,
						type: "button",
						class: "primary",
						disabled: m.value,
						"aria-describedby": m.value ? `${s}-limit` : void 0,
						onClick: ee
					}, [J(Q, { name: "plus" }), Y(I(r.value.addTariff), 1)], 8, Tb),
					p.value.length ? (W(), G("button", {
						key: 0,
						type: "button",
						"aria-expanded": h.value,
						"aria-controls": `${s}-cost-chart`,
						disabled: !h.value && !T.value.length,
						onClick: n[1] ||= (e) => h.value = !h.value
					}, [J(Q, { name: "chart" }), Y(I(r.value.costChart), 1)], 8, Eb)) : X("", !0),
					p.value.length ? (W(), G("button", {
						key: 1,
						type: "button",
						disabled: _.value || !w.value.length,
						"aria-busy": _.value,
						onClick: ae
					}, [J(Q, { name: "download" }), Y(I(_.value ? r.value.preparingPdf : r.value.exportPdf), 1)], 8, Db)) : X("", !0),
					q("button", {
						type: "button",
						disabled: !p.value.length,
						onClick: ie
					}, I(r.value.reset), 9, Ob)
				])]),
				p.value.length ? (W(), G("p", Ab, I(r.value.pricesHint), 1)) : (W(), G("p", kb, I(r.value.noTariffs), 1)),
				m.value ? (W(), G("p", {
					key: 2,
					id: `${s}-limit`,
					class: "hint",
					role: "status"
				}, I(r.value.tariffLimit(R(4))), 9, jb)) : X("", !0),
				R(x) !== "local" && R(x) !== "ready" ? (W(), G("div", Mb, [q("p", {
					class: F(S.value ? "error" : "hint"),
					role: S.value ? "alert" : "status"
				}, I(r.value.storage[R(x)]), 11, Nb), S.value ? (W(), G("div", Pb, [q("button", {
					type: "button",
					onClick: n[2] ||= (...e) => R(b).retry && R(b).retry(...e)
				}, I(R(x) === "conflict" ? r.value.keepDraft : r.value.retry), 1), R(x) === "conflict" ? (W(), G("button", {
					key: 0,
					type: "button",
					onClick: n[3] ||= (...e) => R(b).acceptStored && R(b).acceptStored(...e)
				}, I(r.value.loadStored), 1)) : X("", !0)])) : X("", !0)])) : X("", !0),
				v.value ? (W(), G("p", Fb, I(r.value[v.value]), 1)) : X("", !0)
			]),
			_.value ? (W(), G("div", {
				key: 0,
				ref_key: "printContent",
				ref: g,
				hidden: ""
			}, [J(fb, {
				language: e.language,
				"annual-consumption": E.value,
				tariffs: w.value,
				"incomplete-count": p.value.length - w.value.length
			}, null, 8, [
				"language",
				"annual-consumption",
				"tariffs",
				"incomplete-count"
			])], 512)) : X("", !0),
			p.value.length ? z((W(), G("div", {
				key: 1,
				class: "comparison-chart sax-card",
				id: `${s}-cost-chart`
			}, [h.value && T.value.length ? (W(), K(by, {
				key: 0,
				language: e.language,
				"annual-consumption": E.value,
				tariffs: T.value
			}, null, 8, [
				"language",
				"annual-consumption",
				"tariffs"
			])) : h.value ? (W(), G("p", Lb, I(r.value.noValidTariffs), 1)) : X("", !0)], 8, Ib)), [[pa, h.value]]) : X("", !0),
			p.value.length ? (W(), G("div", Rb, [(W(!0), G(U, null, H(C.value, ({ tariff: e, name: t, result: n }) => (W(), G("article", {
				key: e.id,
				class: "tariff sax-card",
				"aria-labelledby": `${e.id}-heading`
			}, [
				q("div", Bb, [q("h2", {
					class: "card-heading",
					id: `${e.id}-heading`
				}, [J(Q, {
					name: "tariff",
					badge: ""
				}), Y(I(t), 1)], 8, Vb), q("button", {
					type: "button",
					onClick: (t) => re(e)
				}, I(r.value.removeTariff), 9, Hb)]),
				q("div", Ub, [
					q("div", Wb, [q("label", { for: `${e.id}-name` }, I(r.value.name), 9, Gb), z(q("input", {
						id: `${e.id}-name`,
						"onUpdate:modelValue": (t) => e.name = t
					}, null, 8, Kb), [[$a, e.name]])]),
					q("div", qb, [q("label", { for: `${e.id}-type` }, I(r.value.type), 9, Jb), z(q("select", {
						id: `${e.id}-type`,
						"onUpdate:modelValue": (t) => e.type = t,
						onChange: (t) => ne(e)
					}, [q("option", Xb, I(r.value.fixed), 1), q("option", Zb, I(r.value.timeOfUse), 1)], 40, Yb), [[ro, e.type]])]),
					(W(), G(U, null, H(A, (t) => (W(), G(U, { key: t }, [J(Ly, {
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
					]), t === "baseFee" ? (W(), G("div", Qb, [q("label", { for: `${e.id}-base-fee-period` }, I(r.value.baseFeePeriod), 9, $b), z(q("select", {
						id: `${e.id}-base-fee-period`,
						"onUpdate:modelValue": (t) => e.baseFeePeriod = t
					}, [q("option", tx, I(r.value.monthly), 1), q("option", nx, I(r.value.yearly), 1)], 8, ex), [[ro, e.baseFeePeriod]])])) : X("", !0)], 64))), 64))
				]),
				e.type === "time-of-use" ? (W(), G(U, { key: 0 }, [
					q("p", rx, I(r.value.windowsHint), 1),
					(W(!0), G(U, null, H(e.windows, (t, i) => (W(), G("fieldset", {
						key: t.id,
						class: "window"
					}, [q("legend", null, I(r.value.window) + " " + I(i + 1), 1), q("div", ix, [q("div", ax, [(W(), G(U, null, H(j, (e) => J(Ly, {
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
					])), 64))]), q("div", ox, [q("button", {
						type: "button",
						"aria-label": r.value.copyWindow,
						onClick: (n) => te(e, {
							index: i + 1,
							source: t
						})
					}, I(r.value.copy), 9, sx), q("button", {
						type: "button",
						"aria-label": r.value.removeWindow,
						onClick: (t) => P(e, i)
					}, I(r.value.remove), 9, cx)])])]))), 128)),
					!n.valid && n.errors.windows ? (W(), G("p", lx, I(r.value.errors[n.errors.windows]), 1)) : X("", !0),
					q("button", {
						id: `${e.id}-add-window`,
						type: "button",
						onClick: (t) => te(e)
					}, I(r.value.addWindow), 9, ux)
				], 64)) : X("", !0)
			], 8, zb))), 128))])) : X("", !0),
			p.value.length ? (W(), G("div", {
				key: 3,
				class: "comparison sax-card",
				role: "region",
				"aria-labelledby": `${s}-results`,
				tabindex: "0"
			}, [q("table", null, [
				q("caption", { id: `${s}-results` }, [q("span", px, [J(Q, {
					name: "balance",
					badge: ""
				}), Y(I(r.value.comparison), 1)])], 8, fx),
				q("thead", null, [q("tr", null, [q("th", mx, I(r.value.costItem), 1), (W(!0), G(U, null, H(C.value, ({ tariff: e, name: t, result: n }) => (W(), G("th", {
					key: e.id,
					scope: "col"
				}, [Y(I(t) + " ", 1), n.valid ? X("", !0) : (W(), G("small", hx, I(r.value.incomplete), 1))]))), 128))])]),
				q("tbody", null, [(W(), G(U, null, H(k, (e) => q("tr", {
					key: e,
					class: F({ total: e === "firstYearCost" || e === "annualCost" })
				}, [q("th", gx, I(r.value[e]), 1), (W(!0), G(U, null, H(C.value, ({ tariff: t, result: n }) => (W(), G("td", { key: t.id }, [n.valid ? e === "standardShare" ? (W(), G(U, { key: 1 }, [Y(I(t.type === "fixed" ? "—" : o.value.format(n.standardShare / 100)), 1)], 64)) : e === "firstYearBonus" ? (W(), G(U, { key: 2 }, [Y(I(a.value.format(n.bonus ? -n.bonus : 0)), 1)], 64)) : (W(), G(U, { key: 3 }, [Y(I(a.value.format(n[e])), 1)], 64)) : (W(), G(U, { key: 0 }, [Y("—")], 64))]))), 128))], 2)), 64))])
			])], 8, dx)) : X("", !0)
		], 512));
	}
}), [["styles", [".tariff-comparison-view[data-v-b9cab781]{grid-template-columns:minmax(0,1fr);gap:16px;margin-top:12px;display:grid}.comparison-tools[data-v-b9cab781]{gap:10px;display:grid}.comparison-tools[data-v-b9cab781],.comparison-chart[data-v-b9cab781],.comparison[data-v-b9cab781]{padding:16px}.toolbar button[data-v-b9cab781]{justify-content:center;align-items:center;gap:7px;display:inline-flex}.toolbar .dashboard-icon[data-v-b9cab781]{width:18px;height:18px}.storage[data-v-b9cab781]{gap:4px;display:grid}.toolbar[data-v-b9cab781],.actions[data-v-b9cab781],.card-header[data-v-b9cab781]{flex-wrap:wrap;align-items:start;gap:8px;display:flex}.toolbar[data-v-b9cab781]{justify-content:space-between;align-items:end;gap:12px}.toolbar[data-v-b9cab781]:has(.error){align-items:start}.tariffs[data-v-b9cab781],.fields[data-v-b9cab781]{grid-template-columns:repeat(auto-fit,minmax(min(100%,24rem),1fr));align-items:start;gap:12px;display:grid}.fields[data-v-b9cab781]{grid-template-columns:repeat(2,minmax(0,1fr))}.card-header[data-v-b9cab781]{justify-content:space-between;align-items:center}.card-header h2[data-v-b9cab781]{overflow-wrap:anywhere;margin:0}.tariff[data-v-b9cab781],.window[data-v-b9cab781]{gap:12px;min-width:0;margin:0;display:grid}.tariff[data-v-b9cab781]{padding:16px;container:comparison-tariff/inline-size}.window[data-v-b9cab781]{border:1px solid var(--divider-color,#ddd);border-radius:10px;padding:2px 8px 8px}.window-row[data-v-b9cab781]{gap:6px;display:grid}.window-fields[data-v-b9cab781],.window-actions[data-v-b9cab781]{gap:6px}@supports (grid-template-rows:subgrid){.window-fields[data-v-b9cab781]>.field{grid-template-rows:subgrid;grid-row:span 3}}.window-fields[data-v-b9cab781] input{padding-inline:6px}.window-actions button[data-v-b9cab781]{padding-inline:8px}.tariff button[data-v-b9cab781]{justify-self:start}.field[data-v-b9cab781]{gap:4px;min-width:0;display:grid}.field label[data-v-b9cab781],[data-v-b9cab781] .field label,legend[data-v-b9cab781]{font-weight:500}.consumption[data-v-b9cab781]{flex:0 220px}input[data-v-b9cab781],[data-v-b9cab781] .field input,select[data-v-b9cab781],button[data-v-b9cab781]{border:1px solid var(--divider-color,#aaa);max-width:100%;min-height:44px;color:inherit;background:var(--card-background-color,#fff);font:inherit;border-radius:6px;padding:6px 10px}input[data-v-b9cab781],[data-v-b9cab781] .field input,select[data-v-b9cab781]{border-color:var(--input-idle-line-color,var(--secondary-text-color,#666));width:100%;min-width:0}button[data-v-b9cab781]{cursor:pointer}button.primary[data-v-b9cab781]{border-color:var(--primary-color,#03a9f4);background:var(--primary-color,#03a9f4);color:var(--text-primary-color,#fff);font-weight:600}button[data-v-b9cab781]:disabled{cursor:default;opacity:.6}.hint[data-v-b9cab781],.error[data-v-b9cab781],[data-v-b9cab781] .field .error{margin:0;line-height:1.5}.hint[data-v-b9cab781],small[data-v-b9cab781]{color:var(--secondary-text-color,#666)}.error[data-v-b9cab781],[data-v-b9cab781] .field .error{color:var(--error-color,#a23a2d)}.comparison[data-v-b9cab781]{max-width:100%;overflow-x:auto}table[data-v-b9cab781]{border-collapse:collapse;font-variant-numeric:tabular-nums;width:100%}caption[data-v-b9cab781]{text-align:start;padding:0 0 8px;font-size:18px;font-weight:500}th[data-v-b9cab781],td[data-v-b9cab781]{border-bottom:1px solid var(--divider-color,#ddd);text-align:end;padding:8px 12px}th[data-v-b9cab781]:first-child{text-align:start;min-width:8rem}thead th[data-v-b9cab781]{min-width:8rem}td[data-v-b9cab781]{white-space:nowrap}small[data-v-b9cab781]{font-weight:400;display:block}.total[data-v-b9cab781]{background:var(--secondary-background-color,#f4f4f4);font-weight:600}@container comparison-tariff (width>=26rem){.window-fields[data-v-b9cab781]{grid-template-columns:repeat(4,minmax(0,1fr))}}@container comparison-tariff (width>=35rem){.window-row[data-v-b9cab781]{grid-template-columns:minmax(0,1fr) auto;align-items:end}}@container sax-content (width<=430px){.fields[data-v-b9cab781]:not(.window-fields){grid-template-columns:minmax(0,1fr)}th[data-v-b9cab781],td[data-v-b9cab781]{padding-inline:8px}thead th[data-v-b9cab781]{min-width:5.5rem}th[data-v-b9cab781]:first-child{min-width:8.5rem}}"]], ["__scopeId", "data-v-b9cab781"]]), vx = { class: "savings-view" }, yx = { class: "status-layout" }, bx = { "aria-live": "polite" }, xx = {
	key: 0,
	class: "status-caption savings-selected-dates"
}, Sx = {
	key: 1,
	role: "status"
}, Cx = {
	key: 2,
	role: "alert"
}, wx = { key: 3 }, Tx = ["aria-label"], Ex = ["aria-pressed", "onClick"], Dx = { class: "savings-overview status-stack" }, Ox = ["aria-labelledby"], kx = ["id"], Ax = ["aria-labelledby"], jx = ["id"], Mx = {
	key: 0,
	class: "savings-progress"
}, Nx = ["id"], Px = { class: "savings-large" }, Fx = [
	"role",
	"aria-labelledby",
	"aria-valuemin",
	"aria-valuemax",
	"aria-valuenow"
], Ix = {
	key: 1,
	class: "savings-rows"
}, Lx = { key: 0 }, Rx = { key: 1 }, zx = { key: 2 }, Bx = { key: 3 }, Vx = { class: "sax-card savings-card savings-explanation" }, Hx = ["aria-labelledby"], Ux = ["id"], Wx = ["for"], Gx = ["id", "max"], Kx = ["for"], qx = ["id", "min"], Jx = { type: "submit" }, Yx = ["disabled"], Xx = ["id"], Zx = { class: "savings-chart-hint" }, Qx = [
	"viewBox",
	"aria-labelledby",
	"aria-describedby"
], $x = ["id"], eS = [
	"x1",
	"x2",
	"y1",
	"y2"
], tS = ["x"], nS = ["x"], rS = ["x"], iS = ["x"], aS = [
	"x",
	"y",
	"width",
	"height"
], oS = { class: "savings-chart-table" }, sS = { class: "savings-table-scroll" }, cS = { class: "savings-table" }, lS = {
	key: 1,
	class: "savings-empty"
}, uS = {
	key: 1,
	class: "sax-card savings-card savings-status",
	role: "status"
}, dS = /*#__PURE__*/ wo(/* @__PURE__ */ V({
	__name: "SavingsView",
	props: {
		hass: { type: Object },
		entryId: { type: String }
	},
	setup(e) {
		let t = e, n = Fn(bs), r = Kn(), i = Z(() => n?.language.value === "de"), a = Z(() => i.value ? {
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
		}), o = Z(() => n?.entity("binary_sensor", "economics_investment_configured")), s = Z(() => n?.entity("sensor", "economics_amortization_progress")), c = Z(() => n?.entity("sensor", "economics_remaining_to_payback")), l = Z(() => n?.entity("sensor", "economics_roi")), u = Z(() => n?.entity("sensor", "economics_net_savings")), d = Z(() => n?.entity("sensor", "economics_status")), f = Z(() => s.value?.available ? $(s.value.state?.state) : null), p = Z(() => f.value === null ? null : Math.max(0, Math.min(100, f.value))), m = (e) => {
			let n = ms(e, t.hass);
			return n === null ? a.value.unavailable : `${n} €`;
		}, h = (e) => hs(e, t.hass) ?? a.value.unavailable, g = (e) => hs(`${e}T12:00:00Z`, t.hass, {
			dateStyle: "medium",
			timeZone: "UTC"
		}) ?? e, _ = Z(() => {
			let e = d.value?.available ? d.value.state?.state : void 0;
			return e === "active" || e === "storage_error" ? null : e === "disabled" || e === "price_unavailable" || e === "origin_unavailable" || e === "partial_price_coverage" ? a.value[e] : a.value.missing;
		}), v = vs(() => t.hass, () => t.entryId, () => u.value?.metadata.entity_id), y = /* @__PURE__ */ L(""), b = /* @__PURE__ */ L(""), x = null;
		B(v.data, (e) => {
			e && ((!y.value && !b.value || y.value === x?.start && b.value === x?.end) && (y.value = e.selected.start_date, b.value = e.selected.end_date), x = {
				start: e.selected.start_date,
				end: e.selected.end_date
			});
		}), B(() => t.entryId, () => {
			y.value = "", b.value = "", x = null;
		});
		let S = Z(() => v.error.value === "invalid" ? a.value.invalid : v.error.value === "failed" ? a.value.failed : v.error.value === "unavailable" || v.data.value?.status === "recorder_unavailable" ? a.value.noRecorder : null), C = /* @__PURE__ */ L("day"), w = Z(() => i.value ? {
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
		}), T = Z(() => {
			let e = v.data.value;
			return e ? C.value === "custom" ? e.selected.change : e.periods[C.value].change : null;
		}), E = Z(() => {
			let e = v.data.value;
			if (!e) return "";
			if (C.value === "custom") {
				let { start_date: t, end_date: n } = e.selected;
				return t === n ? g(t) : g(t) + " – " + g(n);
			}
			if (C.value === "day") return g(e.today);
			let n = hs(e.periods[C.value].start, t.hass, { dateStyle: "medium" });
			if (!n) return a.value[C.value];
			let r = g(e.today);
			return n === r ? r : n + " – " + r;
		}), D = Z(() => v.data.value?.selected.buckets ?? []), O = /* @__PURE__ */ L(null), k = /* @__PURE__ */ L(720);
		B(O, (e, t, n) => {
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
		let A = Z(() => {
			let e = D.value.map((e) => $(e.change)), n = Math.max(0, ...e.map((e) => e ?? 0)), r = Math.min(0, ...e.map((e) => e ?? 0)), i = n - r || 1, a = (e) => 20 + (n - e) / i * 180, o = v.data.value?.selected, s = Date.parse(o?.start ?? ""), c = Date.parse(o?.end ?? ""), l = c - s, u = ms(n, t.hass) ?? "", d = ms(r, t.hass) ?? "", f = Math.max(56, Math.max(u.length, d.length) * 7.1 + 12), p = k.value - 24, m = Math.max(1, p - f), g = (e) => f + Math.max(0, Math.min(1, (Date.parse(e) - s) / l)) * m;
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
		}), j = Z(() => D.value.some((e) => $(e.change) !== null)), M = (e) => hs(e, t.hass, v.data.value?.selected.period === "hour" ? { timeStyle: "short" } : v.data.value?.selected.period === "month" ? {
			month: "short",
			year: "numeric"
		} : {
			day: "2-digit",
			month: "short"
		}) ?? e;
		return (t, g) => (W(), G("div", vx, [
			q("div", yx, [u.value ? (W(), K(_l, {
				key: 0,
				icon: "balance",
				title: a.value.net
			}, {
				facts: Mn(() => [q("div", {
					class: "savings-periods",
					role: "group",
					"aria-label": a.value.periods
				}, [(W(!0), G(U, null, H(w.value, (e, t) => (W(), G("button", {
					key: t,
					type: "button",
					"aria-pressed": C.value === t,
					onClick: (e) => C.value = t
				}, I(e), 9, Ex))), 128))], 8, Tx)]),
				default: Mn(() => [q("div", bx, [
					J(bl, {
						class: F(["status-metric", { "savings-negative": T.value !== null && T.value < 0 }]),
						value: R(v).loading.value ? "…" : (T.value !== null && T.value > 0 ? "+" : "") + m(T.value)
					}, null, 8, ["class", "value"]),
					E.value ? (W(), G("div", xx, [J(Q, { name: "calendar" }), Y(I(E.value), 1)])) : X("", !0),
					R(v).loading.value ? (W(), G("p", Sx, I(a.value.loading), 1)) : S.value ? (W(), G("p", Cx, I(S.value), 1)) : T.value === null ? (W(), G("p", wx, I(a.value.noData), 1)) : X("", !0)
				])]),
				_: 1
			}, 8, ["title"])) : X("", !0), q("div", Dx, [o.value?.available && o.value.state?.state === "off" ? (W(), G("section", {
				key: 0,
				class: "sax-card savings-card savings-payback",
				"aria-labelledby": `${R(r)}-investment`
			}, [q("h2", {
				class: "card-heading",
				id: `${R(r)}-investment`
			}, [J(Q, {
				name: "savings",
				badge: ""
			}), Y(I(a.value.payback), 1)], 8, kx), q("p", null, I(a.value.investment), 1)], 8, Ox)) : o.value?.available && o.value.state?.state === "on" && (s.value || c.value || l.value || u.value || d.value) ? (W(), G("section", {
				key: 1,
				class: "sax-card savings-card savings-payback",
				"aria-labelledby": `${R(r)}-payback`
			}, [
				q("h2", {
					class: "card-heading",
					id: `${R(r)}-payback`
				}, [J(Q, {
					name: "savings",
					badge: ""
				}), Y(I(a.value.payback), 1)], 8, jx),
				s.value ? (W(), G("div", Mx, [
					q("h3", {
						class: "savings-sr-only",
						id: `${R(r)}-progress`
					}, I(s.value.name), 9, Nx),
					q("p", Px, I(f.value === null ? a.value.unavailable : `${R(ms)(f.value, e.hass)} %`), 1),
					q("div", {
						class: "savings-progress__track",
						role: p.value === null ? void 0 : "meter",
						"aria-labelledby": `${R(r)}-progress`,
						"aria-valuemin": p.value === null ? void 0 : 0,
						"aria-valuemax": p.value === null ? void 0 : 100,
						"aria-valuenow": p.value ?? void 0
					}, [p.value === null ? X("", !0) : (W(), G("span", {
						key: 0,
						style: oe({ width: `${p.value}%` })
					}, null, 4))], 8, Fx)
				])) : X("", !0),
				c.value || l.value || u.value || d.value ? (W(), G("dl", Ix, [
					c.value ? (W(), G("div", Lx, [q("dt", null, I(c.value.name), 1), q("dd", null, I(m(c.value.available ? c.value.state?.state : null)), 1)])) : X("", !0),
					l.value ? (W(), G("div", Rx, [q("dt", null, I(a.value.prior), 1), q("dd", null, I(m(l.value.available ? l.value.state?.attributes.prior_result_eur ?? l.value.state?.attributes.prior_result_eur_formatted : null)), 1)])) : X("", !0),
					u.value ? (W(), G("div", zx, [q("dt", null, I(i.value ? "Netto seit Bilanzbeginn" : "Net since accounting started"), 1), q("dd", null, I(m(u.value.available ? u.value.state?.state : null)), 1)])) : X("", !0),
					d.value ? (W(), G("div", Bx, [q("dt", null, I(a.value.started), 1), q("dd", null, I(h(d.value.available ? d.value.state?.attributes.economics_started_at : null)), 1)])) : X("", !0)
				])) : X("", !0)
			], 8, Ax)) : X("", !0), q("details", Vx, [
				q("summary", null, I(a.value.explain), 1),
				q("p", null, I(a.value.netHint), 1),
				q("p", null, I(a.value.calendarHint), 1),
				q("p", null, I(a.value.rangeHint), 1)
			])])]),
			u.value ? z((W(), G("section", {
				key: 0,
				class: "sax-card savings-card savings-range",
				"aria-labelledby": `${R(r)}-range`
			}, [
				q("h2", {
					class: "card-heading",
					id: `${R(r)}-range`
				}, [J(Q, {
					name: "chart",
					badge: ""
				}), Y(I(a.value.range), 1)], 8, Ux),
				q("form", {
					class: "savings-dates",
					onSubmit: g[3] ||= uo((e) => R(v).select(y.value, b.value), ["prevent"])
				}, [
					q("label", { for: `${R(r)}-from` }, [Y(I(a.value.from), 1), z(q("input", {
						id: `${R(r)}-from`,
						"onUpdate:modelValue": g[0] ||= (e) => y.value = e,
						type: "date",
						required: "",
						max: b.value || void 0
					}, null, 8, Gx), [[$a, y.value]])], 8, Wx),
					q("label", { for: `${R(r)}-to` }, [Y(I(a.value.to), 1), z(q("input", {
						id: `${R(r)}-to`,
						"onUpdate:modelValue": g[1] ||= (e) => b.value = e,
						type: "date",
						required: "",
						min: y.value || void 0
					}, null, 8, qx), [[$a, b.value]])], 8, Kx),
					q("button", Jx, I(a.value.apply), 1),
					q("button", {
						type: "button",
						disabled: R(v).loading.value,
						onClick: g[2] ||= (...e) => R(v).refresh && R(v).refresh(...e)
					}, I(a.value.refresh), 9, Yx)
				], 32),
				R(v).data.value ? (W(), G(U, { key: 0 }, [
					q("h3", { id: `${R(r)}-chart` }, I(a.value.chart), 9, Xx),
					q("p", Zx, I(a.value.chartHint), 1),
					j.value ? (W(), G(U, { key: 0 }, [(W(), G("svg", {
						ref_key: "chartElement",
						ref: O,
						class: "savings-chart",
						viewBox: `0 0 ${k.value} 240`,
						role: "img",
						"aria-labelledby": `${R(r)}-chart`,
						"aria-describedby": `${R(r)}-chart-description`
					}, [
						q("desc", { id: `${R(r)}-chart-description` }, I(a.value.net) + ": " + I(m(R(v).data.value.selected.change)) + ". " + I(a.value.table) + ". ", 9, $x),
						q("line", {
							x1: A.value.left - 2,
							x2: A.value.right + 2,
							y1: A.value.zero,
							y2: A.value.zero,
							class: "savings-chart__axis"
						}, null, 8, eS),
						q("text", {
							x: A.value.left - 8,
							y: "24",
							"text-anchor": "end"
						}, I(A.value.highLabel), 9, tS),
						q("text", {
							x: A.value.left - 8,
							y: "204",
							"text-anchor": "end"
						}, I(A.value.lowLabel), 9, nS),
						g[4] ||= q("text", {
							x: "10",
							y: "226"
						}, "EUR", -1),
						D.value.length ? (W(), G("text", {
							key: 0,
							x: A.value.left,
							y: "226"
						}, I(M(A.value.start)), 9, rS)) : X("", !0),
						D.value.length > 1 ? (W(), G("text", {
							key: 1,
							x: A.value.right,
							y: "226",
							"text-anchor": "end"
						}, I(M(A.value.end)), 9, iS)) : X("", !0),
						(W(!0), G(U, null, H(A.value.bars, (e, t) => (W(), G("rect", {
							key: t,
							x: e.x,
							y: e.y,
							width: e.width,
							height: e.height,
							class: F(["savings-chart__bar", { "savings-chart__bar--negative": (e.value ?? 0) < 0 }])
						}, [q("title", null, I(e.label) + ": " + I(m(e.value)), 1)], 10, aS))), 128))
					], 8, Qx)), q("details", oS, [q("summary", null, I(a.value.table), 1), q("div", sS, [q("table", cS, [q("thead", null, [q("tr", null, [
						q("th", null, I(a.value.from), 1),
						q("th", null, I(a.value.to), 1),
						q("th", null, I(a.value.net), 1)
					])]), q("tbody", null, [(W(!0), G(U, null, H(A.value.bars, (e, t) => (W(), G("tr", { key: t }, [
						q("td", null, I(e.label), 1),
						q("td", null, I(h(e.end)), 1),
						q("td", null, I(m(e.value)), 1)
					]))), 128))])])])])], 64)) : X("", !0),
					!j.value && R(v).data.value.selected.change !== null ? (W(), G("p", lS, I(a.value.noChartData), 1)) : X("", !0)
				], 64)) : X("", !0)
			], 8, Hx)), [[pa, C.value === "custom"]]) : X("", !0),
			_.value && R(n)?.ready.value ? (W(), G("p", uS, I(_.value), 1)) : X("", !0)
		]));
	}
}), [["styles", [".savings-view{grid-template-columns:minmax(0,1fr);gap:16px;min-width:0;display:grid}.savings-sr-only{clip-path:inset(50%);width:1px;height:1px;position:absolute;overflow:hidden}.savings-negative{color:var(--error-color,#b53525)}.savings-card.savings-explanation{padding:10px 18px}.savings-periods{flex-wrap:wrap;gap:3px;width:100%;display:flex}.savings-periods button{min-width:44px;min-height:44px;color:inherit;cursor:pointer;font:inherit;background:0 0;border:0;border-radius:10px;flex:auto;padding:6px;font-weight:550}.savings-periods button:hover{background:var(--sax-surface)}.savings-periods button[aria-pressed=true]{color:#fff;background:#006e5c}@container status (width<=380px){.status-card--balance .status-card__facts{padding:9px}.savings-periods button{padding:3px;font-size:14px}}.savings-card{min-width:0;color:var(--primary-text-color,#212121);padding:24px}.savings-card h2{margin:0 0 20px;font-size:18px;font-weight:500;line-height:1.5}.savings-card h3{margin:20px 0 8px;font-size:16px;font-weight:500}.savings-card p{overflow-wrap:anywhere;line-height:1.6}.savings-card p:last-child{margin-bottom:0}.savings-large{font-variant-numeric:tabular-nums;margin:0 0 12px;font-size:28px;font-weight:500}.savings-progress__track{background:var(--divider-color,#e0e0e0);border-radius:8px;height:16px;overflow:hidden}.savings-progress__track span{background:var(--sax-green,var(--primary-color,#006e5c));height:100%;display:block}.savings-rows{margin:20px 0 0}.savings-rows>div{border-bottom:1px solid var(--divider-color,#e0e0e0);justify-content:space-between;gap:16px;padding:12px 0;line-height:1.5;display:flex}.savings-rows>div:last-child{border-bottom:0;padding-bottom:0}.savings-rows dd{text-align:right;font-variant-numeric:tabular-nums;margin:0}.savings-table-scroll{overflow-x:auto}.savings-table{border-collapse:collapse;font-variant-numeric:tabular-nums;width:100%;line-height:1.5}.savings-table th,.savings-table td{text-align:left;border-bottom:1px solid var(--divider-color,#e0e0e0);padding:10px 8px}.savings-table th:last-child,.savings-table td:last-child{text-align:right}.savings-dates{flex-wrap:wrap;align-items:end;gap:16px;display:flex}.savings-dates label{flex:180px;gap:8px;min-width:0;display:grid}.savings-dates input,.savings-dates button{box-sizing:border-box;font:inherit;border:1px solid var(--divider-color,#bdbdbd);background:var(--ha-card-background,var(--card-background-color,#fff));min-height:44px;color:var(--primary-text-color,#212121);border-radius:6px;padding:10px 12px}.savings-dates input{--lightningcss-light:initial;--lightningcss-dark: ;color-scheme:light dark;width:100%}@media (prefers-color-scheme:dark){.savings-dates input{--lightningcss-light: ;--lightningcss-dark:initial}}.savings-dates button{cursor:pointer;color:var(--primary-color,#0288d1)}.savings-dates button:disabled{opacity:.6;cursor:default}.savings-dates :focus-visible,.savings-card summary:focus-visible{outline:2px solid var(--primary-color,#03a9f4);outline-offset:3px}.savings-selected-dates,.savings-empty{color:var(--secondary-text-color,#666)}.savings-chart{width:100%;height:auto;display:block;overflow:visible}.savings-chart text{fill:var(--secondary-text-color,#666);font-size:12px}.savings-chart__axis{stroke:var(--primary-text-color,#212121);stroke-width:1px}.savings-chart__bar{fill:var(--sax-green,var(--primary-color,#006e5c))}.savings-chart__bar--negative{fill:var(--error-color,#db4437)}.savings-card summary{cursor:pointer;min-height:24px;font-weight:500;line-height:1.6}.savings-chart-table{margin-top:16px}.savings-status{margin:0;line-height:1.6}@container sax-content (width>=860px){.savings-card{padding:18px}.savings-card h2{margin-bottom:12px;font-size:16px}.savings-card h3{margin-top:16px;font-size:14px}.savings-card p{margin-top:10px;line-height:1.5}.savings-progress h3{margin-top:0}.savings-card .savings-large{margin-top:0;margin-bottom:8px;font-size:24px}.savings-rows{margin-top:12px}.savings-rows>div{gap:12px;padding:8px 0}.savings-rows dt{min-width:0}.savings-rows dd{flex-shrink:0;max-width:58%}.savings-table th,.savings-table td{padding:7px 8px}.savings-dates{gap:12px}.savings-dates label{flex:0 220px;gap:6px}.savings-range .savings-chart-hint{margin-top:0;margin-bottom:8px}.savings-chart-table{margin-top:12px}}@media (max-width:600px){.savings-card{padding:20px}.savings-rows>div{flex-wrap:wrap;gap:4px 16px}.savings-rows dd{margin-left:auto}}"]]]);
//#endregion
//#region src/pv-forecast.ts
function fS(e) {
	let t = Fn(bs), n = Z(() => t?.ready.value ?? !0), r = /* @__PURE__ */ qt(), i = /* @__PURE__ */ L(!1), a = /* @__PURE__ */ L(!1), o = /* @__PURE__ */ L(""), s = /* @__PURE__ */ L(), c = 0, l = !1, u = !1;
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
	let m = Z(() => {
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
	B([
		n,
		() => e.hass.connection,
		() => e.entryId
	], ([t], n) => {
		c++, l = i.value = u = !1, n && (n[1] !== e.hass.connection || n[2] !== e.entryId) && (r.value = s.value = void 0), t && h();
	}, { immediate: !0 }), B([() => r.value?.revision, () => {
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
	return lr(() => {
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
var pS = { class: "sax-card pv-chart" }, mS = { class: "pv-chart-head" }, hS = { class: "card-heading" }, gS = { class: "pv-days" }, _S = ["aria-pressed", "onClick"], vS = { key: 0 }, yS = {
	class: "pv-plot",
	"aria-hidden": "true"
}, bS = { class: "pv-bars" }, xS = ["title"], SS = { class: "pv-axis" }, CS = {
	key: 0,
	class: "pv-peak"
}, wS = { class: "pv-hint" }, TS = /*#__PURE__*/ wo(/* @__PURE__ */ V({
	__name: "PvChart",
	props: {
		data: { type: Object },
		hass: { type: Object },
		de: { type: Boolean }
	},
	setup(e) {
		let t = e, n = /* @__PURE__ */ L(0), r = Z(() => t.data.forecast?.days ?? []), i = Z(() => t.de ? ["Heute", "Morgen"] : ["Today", "Tomorrow"]);
		function a(e, n = !1) {
			return hs(new Date(e).toISOString(), t.hass, {
				timeZone: t.data.time_zone,
				hour: "2-digit",
				minute: "2-digit",
				hourCycle: "h23",
				...n && { timeZoneName: "shortOffset" }
			});
		}
		let o = Z(() => {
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
		return (t, r) => (W(), G("section", pS, [
			q("div", mS, [q("h2", hS, [J(Q, { name: "chart" }), Y(I(e.de ? "PV-Leistung" : "PV power"), 1)]), q("div", gS, [(W(!0), G(U, null, H(i.value, (e, t) => (W(), G("button", {
				type: "button",
				key: t,
				"aria-pressed": n.value === t,
				onClick: (e) => n.value = t
			}, I(e), 9, _S))), 128))])]),
			o.value.complete ? (W(), G(U, { key: 1 }, [
				q("div", yS, [
					q("span", null, I(o.value.max) + " kW", 1),
					q("span", null, I(R(ms)(o.value.max / 2, e.hass, 1)), 1),
					r[0] ||= q("span", null, "0", -1),
					q("div", bS, [(W(!0), G(U, null, H(o.value.rows, (t) => (W(), G("div", {
						key: t.left,
						title: a(t.left, !0) + " · " + R(ms)(t.kw, e.hass) + " kW",
						style: oe({
							left: t.x + "%",
							width: t.width + "%",
							height: 100 * (t.kw ?? 0) / o.value.max + "%"
						})
					}, null, 12, xS))), 128))]),
					q("div", SS, [(W(!0), G(U, null, H(o.value.ticks, (e, t) => (W(), G("span", { key: t }, I(e), 1))), 128))])
				]),
				o.value.peak ? (W(), G("p", CS, [
					Y(I(e.de ? "Höchste Leistung" : "Peak power") + " ", 1),
					q("strong", null, I(R(ms)(o.value.peak.kw, e.hass)) + " kW", 1),
					Y(" · " + I(a(o.value.peak.left)) + " – " + I(a(o.value.peak.right)), 1)
				])) : X("", !0),
				q("details", null, [q("summary", null, I(e.de ? "Stundenwerte" : "Hourly values"), 1), q("table", null, [q("thead", null, [q("tr", null, [
					q("th", null, I(e.de ? "Beginn" : "Start"), 1),
					q("th", null, I(e.de ? "Leistung" : "Power"), 1),
					q("th", null, I(e.de ? "Ertrag" : "Yield"), 1)
				])]), q("tbody", null, [(W(!0), G(U, null, H(o.value.rows, (t) => (W(), G("tr", { key: t.left }, [
					q("td", null, I(a(t.left, !0)), 1),
					q("td", null, I(R(ms)(t.kw, e.hass)) + " kW", 1),
					q("td", null, I(R(ms)((t.kw ?? 0) * (t.right - t.left) / 36e5, e.hass)) + " kWh ", 1)
				]))), 128))])])])
			], 64)) : (W(), G("p", vS, I(e.de ? "Für diesen Tag fehlen Stundenwerte." : "Hourly data is incomplete for this day."), 1)),
			q("p", wS, [
				Y(I(e.de ? "Wetterdaten von" : "Weather data by") + " ", 1),
				r[1] ||= q("a", {
					target: "_blank",
					rel: "noopener noreferrer",
					href: "https://open-meteo.com/"
				}, "Open-Meteo", -1),
				r[2] ||= Y(" · ", -1),
				r[3] ||= q("a", {
					target: "_blank",
					rel: "noopener noreferrer",
					href: "https://creativecommons.org/licenses/by/4.0/"
				}, "CC BY 4.0", -1)
			])
		]));
	}
}), [["styles", [".pv-chart-head,.pv-days,.pv-axis{align-items:center;display:flex}.pv-chart-head{flex-wrap:wrap;justify-content:space-between;gap:8px}.pv-chart-head h2{margin:0}.pv-days{gap:4px}.pv-chart .pv-days button[aria-pressed=true]{color:var(--text-primary-color);background:var(--sax-green)}.pv-plot{height:184px;color:var(--sax-muted);grid-template-rows:1fr 1fr 1fr auto;grid-template-columns:auto minmax(0,1fr);column-gap:10px;margin-top:22px;font-size:12px;display:grid}.pv-plot>span{text-align:right;grid-column:1}.pv-plot>span:nth-child(2){align-self:center}.pv-plot>span:nth-child(3){align-self:end}.pv-bars{background:linear-gradient(to bottom, transparent calc(50% - .5px), var(--sax-border) 50%, transparent calc(50% + .5px));border-block:1px solid var(--sax-border);grid-area:1/2/4;margin:7px 0;position:relative}.pv-bars>div{border-inline:1px solid var(--sax-surface);background:linear-gradient(#ffbd46,#e38819);border-radius:4px 4px 0 0;position:absolute;bottom:0}.pv-axis{grid-column:2;justify-content:space-between}.pv-chart summary{cursor:pointer;min-height:44px;color:var(--sax-green);font-weight:550;line-height:44px}.pv-chart table{text-align:right;border-collapse:collapse;width:100%;font-size:13px}.pv-chart :is(td,th){border-bottom:1px solid var(--sax-border);padding:6px 0}.pv-chart :is(td,th):first-child{text-align:left}.pv-peak{margin:16px 0 0}"]]]), ES = { class: "pv-view" }, DS = {
	key: 0,
	role: "status"
}, OS = {
	key: 1,
	role: "status"
}, kS = {
	key: 2,
	class: "status-layout"
}, AS = { class: "pv-outlook" }, jS = { class: "pv-hint" }, MS = { class: "status-metric" }, NS = { class: "status-caption" }, PS = {
	key: 1,
	class: "status-message"
}, FS = {
	key: 2,
	role: "status"
}, IS = { key: 0 }, LS = { class: "pv-hint" }, RS = { key: 4 }, zS = {
	key: 0,
	class: "status-fact"
}, BS = {
	key: 1,
	class: "status-fact"
}, VS = {
	key: 2,
	class: "status-fact"
}, HS = ["aria-busy"], US = { class: "card-heading" }, WS = ["disabled"], GS = { class: "pv-modes" }, KS = ["value"], qS = { class: "pv-hint" }, JS = { class: "pv-fields" }, YS = ["onUpdate:modelValue", "name"], XS = ["onUpdate:modelValue", "name"], ZS = ["onUpdate:modelValue", "name"], QS = ["onUpdate:modelValue", "name"], $S = { class: "pv-hint" }, eC = ["onUpdate:modelValue", "name"], tC = ["onClick"], nC = ["placeholder"], rC = { class: "pv-hint" }, iC = {
	key: 0,
	class: "pv-hint"
}, aC = {
	key: 1,
	class: "pv-hint"
}, oC = ["disabled"], sC = ["disabled"], cC = {
	key: 1,
	class: "pv-hint"
}, lC = {
	key: 2,
	role: "status"
}, uC = {
	key: 3,
	class: "pv-error",
	role: "alert"
}, dC = ["disabled"], fC = /*#__PURE__*/ wo(/* @__PURE__ */ V({
	__name: "PvForecastView",
	props: {
		hass: { type: Object },
		entryId: { type: String },
		language: { type: String }
	},
	setup(e) {
		let t = e, n = Fn(bs), { current: r, draft: i, saving: a, saved: o, error: s, ready: c, dirty: l, request: u, newRoof: d, reset: f, change: p } = fS(t), m = Z(() => t.language === "de"), h = Z(() => m.value ? "Interne Prognose" : "Internal forecast"), g = Z(() => m.value ? "Externer Sensor" : "External sensor"), _ = Z(() => c.value ? r.value?.forecast : void 0), v = Z(() => r.value?.internal ? _.value?.today : _.value?.remaining ?? _.value?.tomorrow);
		function y(e, n = "kWh") {
			let r = ms(e, t.hass, 2);
			return r === null ? "—" : r + " " + n;
		}
		let b = Z(() => {
			if (!c.value) return m.value ? "Verbindung unterbrochen" : "Disconnected";
			let e = r.value;
			return e?.status === "waiting" ? m.value ? "Wetterdaten werden geladen …" : "Loading weather data …" : e?.internal || e?.external?.remaining || e?.external?.tomorrow || !e?.can_edit ? m.value ? "Prognose nicht verfügbar" : "Forecast unavailable" : e.external?.bridge ? m.value ? "Solarstart eingerichtet" : "Solar start configured" : m.value ? "Keine Ertragsprognose eingerichtet" : "No yield forecast configured";
		}), x = Z(() => {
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
		return (t, n) => (W(), G("div", ES, [
			R(c) ? !R(r) && !R(s) ? (W(), G("p", OS, I(m.value ? "Prognose wird geladen …" : "Loading forecast …"), 1)) : X("", !0) : (W(), G("p", DS, I(m.value ? "Warte auf die Verbindung zu Home Assistant …" : "Waiting for Home Assistant …"), 1)),
			R(r) ? (W(), G("div", kS, [q("div", AS, [J(_l, {
				icon: "sun",
				title: m.value ? "PV-Prognose" : "PV forecast"
			}, dr({
				control: Mn(() => [q("span", jS, I(R(r).internal ? h.value : g.value), 1)]),
				default: Mn(() => [v.value == null ? (W(), G("strong", PS, I(b.value), 1)) : (W(), G(U, { key: 0 }, [q("strong", MS, I(y(v.value)), 1), q("p", NS, I(R(r).internal ? m.value ? "Ertrag heute" : "Today’s yield" : _.value?.remaining == null ? m.value ? "Ertrag morgen" : "Tomorrow’s yield" : m.value ? "Heute verbleibend" : "Remaining today"), 1)], 64)), R(r).internal && R(r).status === "error" ? (W(), G("p", FS, I(m.value ? "Der letzte Wetterabruf ist fehlgeschlagen oder veraltet. SAX ruft die Daten alle 30 Minuten ab." : "The last weather update failed or has expired. SAX requests data every 30 minutes."), 1)) : R(r).internal && R(r).fetched_at && R(c) ? (W(), G(U, { key: 3 }, [_.value?.now_kw == null ? X("", !0) : (W(), G("p", IS, [Y(I(m.value ? "Aktuell geschätzt" : "Estimated now") + " ", 1), q("strong", null, I(y(_.value.now_kw, "kW")), 1)])), q("p", LS, I(m.value ? "Stand" : "Updated") + " " + I(R(hs)(R(r).fetched_at, e.hass)), 1)], 64)) : !R(r).internal && !R(r).external?.remaining && !R(r).external?.tomorrow && R(r).can_edit ? (W(), G("p", RS, I(m.value ? "Wähle die interne Prognose oder einen vorhandenen Energiesensor." : "Choose the internal forecast or an existing energy sensor."), 1)) : X("", !0)]),
				_: 2
			}, [_.value && (R(r).internal || v.value != null) ? {
				name: "facts",
				fn: Mn(() => [
					R(r).internal || _.value.remaining == null ? (W(), G("div", zS, [Y(I(m.value ? "Heute verbleibend" : "Remaining today"), 1), q("strong", null, I(y(_.value.remaining)), 1)])) : X("", !0),
					R(r).internal || _.value.remaining != null || _.value.tomorrow == null ? (W(), G("div", BS, [Y(I(m.value ? "Morgen" : "Tomorrow"), 1), q("strong", null, I(y(_.value.tomorrow)), 1)])) : X("", !0),
					R(r).internal ? (W(), G("div", VS, [Y(I(m.value ? "Nächste Stunde" : "Next hour"), 1), q("strong", null, I(y(_.value.next_hour)), 1)])) : X("", !0)
				]),
				key: "0"
			} : void 0]), 1032, ["title"]), _.value?.days ? (W(), K(TS, {
				key: 0,
				data: R(r),
				hass: e.hass,
				de: m.value
			}, null, 8, [
				"data",
				"hass",
				"de"
			])) : X("", !0)]), q("form", {
				class: "sax-card pv-source",
				onSubmit: n[6] ||= uo((e) => R(u)(!0), ["prevent"]),
				onInput: n[7] ||= (...e) => R(p) && R(p)(...e),
				"aria-busy": R(a)
			}, [
				q("h2", US, [J(Q, {
					name: "device",
					class: "heading-icon"
				}), Y(I(m.value ? "Prognosequelle" : "Forecast source"), 1)]),
				R(i) && R(r).can_edit ? (W(), G("fieldset", {
					key: 0,
					disabled: R(a) || !R(c)
				}, [
					q("div", GS, [(W(), G(U, null, H([!0, !1], (e) => q("label", {
						key: String(e),
						class: F({ selected: R(i).internal === e })
					}, [z(q("input", {
						"onUpdate:modelValue": n[0] ||= (e) => R(i).internal = e,
						name: "pv_mode",
						type: "radio",
						value: e
					}, null, 8, KS), [[no, R(i).internal]]), Y(" " + I(e ? h.value : g.value), 1)], 2)), 64))]),
					R(i).internal ? (W(), G(U, { key: 0 }, [
						q("p", qS, I(m.value ? "Nach dem Speichern übermittelt SAX alle 30 Minuten den Standort aus Home Assistant und die Dachwinkel an Open-Meteo. Die Prognose gilt für Netzladung, Solarstart und Ladepause." : "Once saved, SAX sends the Home Assistant location and roof angles to Open-Meteo every 30 minutes. The forecast covers grid charging, solar start and charging pauses."), 1),
						(W(!0), G(U, null, H(R(i).plant.roofs, (e, t) => (W(), G("fieldset", {
							key: t,
							class: "pv-roof"
						}, [
							q("legend", null, I(m.value ? "Dachfläche" : "Roof") + " " + I(t + 1), 1),
							q("div", JS, [
								q("label", null, [n[9] ||= Y("Name", -1), z(q("input", {
									"onUpdate:modelValue": (t) => e.name = t,
									required: "",
									maxlength: "64",
									pattern: ".*\\S.*",
									name: "pv_name_" + t
								}, null, 8, YS), [[$a, e.name]])]),
								q("label", null, [Y(I(m.value ? "Leistung" : "Capacity") + " (kWp)", 1), z(q("input", {
									"onUpdate:modelValue": (t) => e.kwp = t,
									type: "number",
									step: "any",
									min: "0.001",
									max: "10000",
									required: "",
									name: "pv_kwp_" + t
								}, null, 8, XS), [[
									$a,
									e.kwp,
									void 0,
									{ number: !0 }
								]])]),
								q("label", null, [Y(I(m.value ? "Ausrichtung" : "Azimuth") + " (°)", 1), z(q("input", {
									"onUpdate:modelValue": (t) => e.azimuth = t,
									type: "number",
									step: "any",
									min: "0",
									max: "360",
									required: "",
									name: "pv_azimuth_" + t
								}, null, 8, ZS), [[
									$a,
									e.azimuth,
									void 0,
									{ number: !0 }
								]])]),
								q("label", null, [Y(I(m.value ? "Neigung" : "Tilt") + " (°)", 1), z(q("input", {
									"onUpdate:modelValue": (t) => e.tilt = t,
									type: "number",
									step: "any",
									min: "0",
									max: "90",
									required: "",
									name: "pv_tilt_" + t
								}, null, 8, QS), [[
									$a,
									e.tilt,
									void 0,
									{ number: !0 }
								]])])
							]),
							q("p", $S, I(m.value ? "Nord 0° · Ost 90° · Süd 180° · West 270°" : "North 0° · East 90° · South 180° · West 270°"), 1),
							q("label", null, [Y(I(m.value ? "Systemwirkungsgrad" : "System efficiency") + " (%)", 1), z(q("input", {
								"onUpdate:modelValue": (t) => e.efficiency = t,
								type: "number",
								step: "any",
								min: "0.001",
								max: "100",
								required: "",
								name: "pv_efficiency_" + t
							}, null, 8, eC), [[
								$a,
								e.efficiency,
								void 0,
								{ number: !0 }
							]])]),
							R(i).plant.roofs.length > 1 ? (W(), G("button", {
								key: 0,
								type: "button",
								onClick: (e) => {
									R(i).plant.roofs.splice(t, 1), R(p)();
								}
							}, I(m.value ? "Dachfläche entfernen" : "Remove roof"), 9, tC)) : X("", !0)
						]))), 128)),
						R(i).plant.roofs.length < 16 ? (W(), G("button", {
							key: 0,
							type: "button",
							onClick: w
						}, [J(Q, { name: "plus" }), Y(I(m.value ? "Dachfläche hinzufügen" : "Add roof"), 1)])) : X("", !0),
						q("label", null, [Y(I(m.value ? "Gemeinsames AC-Limit (kW, optional)" : "Shared AC limit (kW, optional)"), 1), z(q("input", {
							"onUpdate:modelValue": n[1] ||= (e) => R(i).plant.inverter_kw = e,
							name: "pv_limit",
							min: "0.001",
							max: "160000",
							step: "any",
							type: "number",
							placeholder: m.value ? "Ohne Begrenzung" : "No limit"
						}, null, 8, nC), [[
							$a,
							R(i).plant.inverter_kw,
							void 0,
							{ number: !0 }
						]])])
					], 64)) : (W(), G(U, { key: 1 }, [
						q("p", rC, I(m.value ? "Wähle für jede genutzte Funktion den passenden Energiesensor in Wh, kWh oder MWh. Die anderen Felder kannst du leer lassen." : "Choose an energy sensor in Wh, kWh or MWh for each feature you use. Leave the other fields empty."), 1),
						J(pu, {
							hass: e.hass,
							name: "pv_remaining",
							modelValue: R(i).external.remaining,
							"onUpdate:modelValue": n[2] ||= (e) => R(i).external.remaining = e,
							filter: S,
							label: m.value ? "Ladepause · Restertrag heute" : "Charging pause · Remaining today"
						}, null, 8, [
							"hass",
							"modelValue",
							"label"
						]),
						J(pu, {
							hass: e.hass,
							name: "pv_tomorrow",
							modelValue: R(i).external.tomorrow,
							"onUpdate:modelValue": n[3] ||= (e) => R(i).external.tomorrow = e,
							filter: S,
							label: m.value ? "Dynamische Netzladung · Ertrag morgen" : "Dynamic grid charging · Tomorrow’s yield"
						}, null, 8, [
							"hass",
							"modelValue",
							"label"
						]),
						J(pu, {
							hass: e.hass,
							name: "pv_bridge",
							invalid: R(s) === "bridge_pv_start_required" || R(s) === "invalid_bridge",
							modelValue: R(i).external.bridge,
							"onUpdate:modelValue": n[4] ||= (e) => R(i).external.bridge = e,
							filter: C,
							label: m.value ? "Bis zum Solarstart · PV-Anlage" : "Until solar production starts · PV system"
						}, null, 8, [
							"hass",
							"invalid",
							"modelValue",
							"label"
						]),
						R(r).bridge_required && !R(i).external.bridge ? (W(), G("p", iC, I(m.value ? "Die Laderegel „Bis zum Solarstrom“ ist aktiv. Wähle eine PV-Anlage aus pv_forecast oder ändere zuerst die Laderegel." : "Charging until solar production starts is enabled. Choose a system from pv_forecast or change the charging rule first."), 1)) : (W(), G("p", aC, I(m.value ? "Für den Solarstart benötigt SAX die Zeitreihe einer Anlage aus pv_forecast. Wähle dafür einen ihrer Prognosesensoren." : "Solar start planning needs a time series from pv_forecast. Select a forecast sensor from that installation."), 1))
					], 64)),
					J(bc, null, {
						default: Mn(() => [q("button", {
							type: "submit",
							disabled: !R(l) || R(s) === "conflict"
						}, I(m.value ? "Übernehmen" : "Apply"), 9, oC), q("button", {
							type: "button",
							disabled: !R(l),
							onClick: n[5] ||= (...e) => R(f) && R(f)(...e)
						}, I(m.value ? "Abbrechen" : "Cancel"), 9, sC)]),
						_: 1
					})
				], 8, WS)) : (W(), G("p", cC, I(m.value ? "Nur Administratoren können die Prognosequelle ändern." : "Only administrators can change the forecast source."), 1)),
				R(a) || R(o) ? (W(), G("p", lC, I(R(a) ? m.value ? "Quelle wird gespeichert …" : "Saving source …" : m.value ? "Prognosequelle gespeichert." : "Forecast source saved."), 1)) : X("", !0)
			], 40, HS)])) : X("", !0),
			R(s) ? (W(), G("div", uC, [q("p", null, I(x.value), 1), R(s) === "conflict" || !R(r) || R(s) === "load" ? (W(), G("button", {
				key: 0,
				type: "button",
				disabled: !R(c) || R(a),
				onClick: n[8] ||= (e) => {
					R(s) === "conflict" && R(f)(), R(u)();
				}
			}, I(m.value ? "Aktuelle Auswahl laden" : "Load latest selection"), 9, dC)) : X("", !0)])) : X("", !0)
		]));
	}
}), [["styles", [".pv-view .status-layout{align-items:start}.pv-outlook,.pv-source,.pv-source fieldset,.pv-fields,.pv-source label{gap:16px;min-width:0;display:grid}.pv-source,.pv-chart{padding:clamp(16px,3cqw,26px);line-height:1.45}.pv-source h2,.pv-source p,.pv-chart .pv-hint{margin:0}.pv-source fieldset{border:0;margin:0;padding:0}.pv-source .pv-roof{border-block:1px solid var(--sax-border);gap:12px;padding:12px 0}.pv-roof legend{padding:0 10px 0 0;font-size:16px;font-weight:600}.pv-hint{color:var(--sax-muted);font-size:14px;line-height:1.5}.pv-source label{align-content:end;gap:6px;font-weight:500}.pv-view button,.pv-source input:not([type=radio]),.pv-source select,.pv-modes label{border:1px solid var(--sax-border);min-width:0;min-height:44px;color:inherit;background:var(--sax-surface);font:inherit;border-radius:9px;padding:8px 12px}.pv-source input:not([type=radio]),.pv-source select{width:100%;font-weight:400}.pv-view button,.pv-modes label{color:var(--sax-green);cursor:pointer;justify-content:center;align-items:center;gap:8px;font-weight:550;display:flex}.pv-view button:disabled,.pv-source fieldset:disabled{opacity:.6;cursor:default}.pv-view button:not(:disabled):hover{border-color:var(--sax-green)}.pv-modes,.pv-fields{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;display:grid}.pv-modes label{color:var(--sax-muted)}.pv-modes input{font:inherit;flex-shrink:0;width:17px;height:17px;margin:0}.pv-modes .selected{background:color-mix(in srgb, var(--sax-green) 8%, var(--sax-surface));border-color:var(--sax-green);color:var(--sax-green)}.pv-view .status-fact strong{margin-top:auto}.pv-error{color:var(--error-color,#c13628)}@container sax-content (width<=430px){.pv-modes{grid-template-columns:1fr;gap:6px}.pv-modes label{justify-content:start}.pv-view .status-fact{padding-inline:7px}.pv-view .status-fact:first-child{padding-left:0}.pv-view .status-fact strong{font-size:16px}}"]]]), pC = { class: "consumption-chart" }, mC = { class: "consumption-legend" }, hC = { key: 0 }, gC = [
	"aria-label",
	"aria-valuemax",
	"aria-valuenow",
	"aria-valuetext"
], _C = ["viewBox"], vC = ["id"], yC = [
	"x",
	"width",
	"height"
], bC = {
	fill: "currentColor",
	"font-size": "12"
}, xC = ["x"], SC = [
	"x2",
	"y1",
	"y2",
	"opacity"
], CC = ["x", "y"], wC = ["x"], TC = ["d", "fill"], EC = {
	fill: "none",
	"stroke-width": "2.25",
	"stroke-linejoin": "round",
	"stroke-linecap": "round"
}, DC = ["d"], OC = ["d"], kC = {
	key: 1,
	stroke: "var(--sunrise)",
	fill: "var(--sunrise)"
}, AC = [
	"x1",
	"x2",
	"y1"
], jC = ["cx"], MC = ["d"], NC = {
	key: 2,
	class: "consumption-marker"
}, PC = ["x1", "x2"], FC = [
	"cx",
	"cy",
	"r",
	"fill"
], IC = {
	key: 0,
	class: "consumption-tip"
}, LC = {
	key: 1,
	class: "consumption-empty"
}, RC = 32, zC = 54, BC = 217, VC = /*#__PURE__*/ wo(/* @__PURE__ */ V({
	__name: "ConsumptionChart",
	props: {
		nights: { type: Array },
		language: { type: String },
		zone: { type: String }
	},
	setup(e) {
		let t = e, n = Z(() => t.language === "de"), r = Z(() => mg(t.language, t.zone)), i = Z(() => t.nights.length === 1), a = Z(() => i.value ? t.nights[0].solar : null), o = Z(() => i.value ? "W" : "kWh"), s = Z(() => i.value ? t.nights[0].slots.map((e) => ({
			label: r.value.clock(e.start),
			actual: e.actual === null ? null : e.actual * 36e5 / e.seconds,
			forecast: e.predicted === null ? null : e.predicted * 36e5 / (e.seconds || 900)
		})) : t.nights.map((e) => ({
			label: r.value.day(e.date),
			actual: e.actual,
			forecast: e.predicted
		}))), c = /* @__PURE__ */ L(), l = /* @__PURE__ */ L(850), u = /* @__PURE__ */ L(null), d = Kn(), f = Z(() => l.value - 12), p = Z(() => f.value - zC);
		B(c, (e, t, n) => {
			if (e && typeof ResizeObserver < "u") {
				let t = new ResizeObserver(([e]) => {
					l.value = Math.max(245, Math.round(e.contentRect.width));
				});
				t.observe(e), n(() => t.disconnect());
			}
		}), B(s, () => u.value = null);
		let m = Z(() => s.value.some((e) => e.actual !== null || e.forecast !== null)), h = Z(() => {
			let e = Math.max(...s.value.map((e) => Math.max(e.actual ?? 0, e.forecast ?? 0)), i.value ? 100 : .1), t = 10 ** Math.floor(Math.log10(e / 4));
			return Math.ceil(e / 4 / t) * t;
		});
		function g(e) {
			return zC + p.value * e / s.value.length;
		}
		function _(e) {
			return BC - e * 185 / (h.value * 4);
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
		let y = Z(() => v("actual")), b = Z(() => v("forecast")), x = Z(() => a.value === null ? 0 : g((a.value - t.nights[0].start) / 900)), S = Z(() => {
			let e = s.value.length, t = i.value ? l.value < 540 ? 24 : 12 : Math.max(1, Math.ceil(e / Math.max(2, Math.floor(p.value / 95))));
			return s.value.flatMap((n, r) => r % t === 0 && (i.value || r === e - 1 || e - r >= t / 2) ? [{
				x: i.value ? g(r) : g(r + .5),
				label: i.value ? n.label : n.label.slice(0, 5)
			}] : []);
		});
		function C(e) {
			let t = e.clientX - (c.value?.getBoundingClientRect().left ?? 0);
			u.value = Math.min(s.value.length - 1, Math.max(0, Math.floor((t - zC) / p.value * s.value.length)));
		}
		function w(e) {
			u.value = Math.min(s.value.length - 1, Math.max(0, (u.value ?? 0) + e));
		}
		let T = Z(() => u.value === null ? null : s.value[u.value]), E = (e) => e === null ? "—" : i.value ? Math.round(e) + " W" : r.value.kwh(e), D = Z(() => {
			let e = T.value;
			return e ? [
				e.label,
				(n.value ? "Ist " : "Actual ") + E(e.actual),
				(n.value ? "Prognose " : "Forecast ") + E(e.forecast)
			].join(" · ") : "";
		});
		return (e, t) => (W(), G("div", pC, [q("div", mC, [
			q("span", null, [t[8] ||= q("i", null, null, -1), Y(I(n.value ? "Gemessen" : "Measured"), 1)]),
			q("span", null, [t[9] ||= q("i", null, null, -1), Y(I(n.value ? "Prognose" : "Forecast"), 1)]),
			a.value === null ? X("", !0) : (W(), G("span", hC, [t[10] ||= q("i", null, null, -1), Y(I(n.value ? "Solarstrom ab" : "Solar power from") + " " + I(r.value.clock(a.value)), 1)]))
		]), m.value ? (W(), G("div", {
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
				t[3] ||= po(uo((e) => w(-1), ["prevent"]), ["left"]),
				t[4] ||= po(uo((e) => w(1), ["prevent"]), ["right"]),
				t[5] ||= po(uo((e) => u.value = 0, ["prevent"]), ["home"]),
				t[6] ||= po(uo((e) => u.value = s.value.length - 1, ["prevent"]), ["end"]),
				t[7] ||= po((e) => u.value = null, ["esc"])
			]
		}, [(W(), G("svg", {
			viewBox: "0 0 " + l.value + " 249",
			width: "100%",
			"aria-hidden": "true"
		}, [
			q("defs", null, [q("linearGradient", {
				id: R(d),
				x1: "0",
				x2: "0",
				y1: "0",
				y2: "1"
			}, [...t[11] ||= [q("stop", {
				offset: "0",
				"stop-color": "var(--sax-green)",
				"stop-opacity": ".2"
			}, null, -1), q("stop", {
				offset: "1",
				"stop-color": "var(--sax-green)",
				"stop-opacity": ".015"
			}, null, -1)]], 8, vC)]),
			a.value === null ? X("", !0) : (W(), G("rect", {
				key: 0,
				x: x.value,
				y: RC,
				width: Math.max(0, f.value - x.value),
				height: 185,
				fill: "#ecaa25",
				opacity: ".09"
			}, null, 8, yC)),
			q("g", bC, [
				q("text", {
					x: 46,
					y: "14",
					"text-anchor": "end"
				}, I(o.value), 9, xC),
				(W(), G(U, null, H([
					0,
					1,
					2,
					3,
					4
				], (e) => q("g", { key: e }, [q("line", {
					x1: zC,
					x2: f.value,
					y1: _(e * h.value),
					y2: _(e * h.value),
					stroke: "currentColor",
					opacity: e === 0 ? .34 : .14
				}, null, 8, SC), q("text", {
					x: 46,
					y: _(e * h.value) + 4,
					"text-anchor": "end"
				}, I(+(e * h.value).toFixed(3)), 9, CC)])), 64)),
				(W(!0), G(U, null, H(S.value, (e) => (W(), G("text", {
					key: e.x,
					x: e.x,
					y: "240",
					"text-anchor": "middle"
				}, I(e.label), 9, wC))), 128))
			]),
			(W(!0), G(U, null, H(y.value, (e) => (W(), G("path", {
				key: "fill" + e.start,
				d: e.line + " V217 H" + e.start + " Z",
				fill: "url(#" + R(d) + ")"
			}, null, 8, TC))), 128)),
			q("g", EC, [(W(!0), G(U, null, H(y.value, (e) => (W(), G("path", {
				key: e.start,
				d: e.line,
				stroke: "var(--sax-green)"
			}, null, 8, DC))), 128)), (W(!0), G(U, null, H(b.value, (e) => (W(), G("path", {
				key: "p" + e.start,
				d: e.line,
				stroke: "var(--forecast)",
				"stroke-dasharray": "6 5"
			}, null, 8, OC))), 128))]),
			a.value === null ? X("", !0) : (W(), G("g", kC, [
				q("line", {
					x1: x.value,
					x2: x.value,
					y1: 28,
					y2: BC,
					"stroke-width": "1.5",
					"stroke-dasharray": "4 4"
				}, null, 8, AC),
				q("circle", {
					cx: x.value,
					cy: "16",
					r: "5"
				}, null, 8, jC),
				q("path", {
					d: "M" + x.value + " 5v3m0 16v3m-11-11h3m16 0h3m-19-8 2.5 2.5m11 11 2.5 2.5m0-16-2.5 2.5m-11 11-2.5 2.5",
					"stroke-width": "1.6"
				}, null, 8, MC)
			])),
			u.value !== null && T.value ? (W(), G("g", NC, [q("line", {
				x1: g(u.value + .5),
				x2: g(u.value + .5),
				y1: RC,
				y2: BC,
				stroke: "currentColor"
			}, null, 8, PC), (W(), G(U, null, H(["actual", "forecast"], (e) => q("circle", {
				key: e,
				cx: g(u.value + .5),
				cy: _(T.value[e] ?? 0),
				r: T.value[e] === null ? 0 : 4,
				fill: e === "actual" ? "var(--sax-green)" : "var(--forecast)"
			}, null, 8, FC)), 64))])) : X("", !0)
		], 8, _C)), D.value ? (W(), G("div", IC, I(D.value), 1)) : X("", !0)], 40, gC)) : (W(), G("p", LC, I(n.value ? "Für diesen Zeitraum liegen noch keine Daten vor." : "No data for this period yet."), 1))]));
	}
}), [["styles", [".consumption-chart{--forecast:color-mix(in srgb, #8b70f3 72%, var(--primary-text-color,#152e32));--sunrise:color-mix(in srgb, #ee9800 75%, var(--primary-text-color,#152e32))}.consumption-legend,.consumption-legend span{flex-wrap:wrap;align-items:center;gap:8px;display:flex}.consumption-legend{gap:10px 24px;margin:12px 0 6px;font-size:14px}.consumption-legend i{border-top:3px solid var(--sax-green);width:24px}.consumption-legend span:nth-child(2) i{border-top:3px dashed var(--forecast)}.consumption-legend span:nth-child(3) i{background:var(--sunrise);border:0;border-radius:50%;width:10px;height:10px}.consumption-plot{cursor:crosshair;color:var(--sax-muted);touch-action:pan-y;position:relative}.consumption-plot svg{display:block}.consumption-plot:focus-visible{outline:2px solid var(--sax-green);outline-offset:3px;border-radius:6px}.consumption-tip{background:var(--sax-surface);border:1px solid var(--sax-border);box-shadow:var(--sax-shadow);text-align:center;pointer-events:none;border-radius:8px;width:max-content;max-width:100%;padding:5px 10px;position:absolute;top:0;left:50%;transform:translate(-50%)}.consumption-empty{text-align:center;color:var(--sax-muted);padding:32px 0}"]]]), HC = "@page{size:A4;margin:14mm;@bottom-right{content:counter(page) \" / \" counter(pages);font:9pt system-ui,sans-serif;color:#445860}}body{color:#142f33;--sax-green:#007460;--forecast:#7550ce;--sunrise:#ce7900;-webkit-print-color-adjust:exact;-moz-print-color-adjust:exact;print-color-adjust:exact;font:10pt/1.45 system-ui,sans-serif}h1{color:var(--sax-green);margin:0;font-size:20pt;line-height:1.2}h3{margin-top:1em;font-size:13pt}.consumption-legend{flex-wrap:wrap;gap:20px;display:flex}.consumption-legend i{border-top:3px solid var(--sax-green);width:20px;margin:0 6px 3px 0;display:inline-block}.consumption-legend span:nth-child(2) i{border-top:3px dashed var(--forecast)}.consumption-legend span:nth-child(3) i{border-color:var(--sunrise)}.consumption-plot svg{max-height:60mm;display:block}.consumption-chart,.consumption-stats,.consumption-quality,tr{break-inside:avoid}.consumption-stats{background:#eef9f5;flex-wrap:wrap;gap:4mm;padding:3mm;display:flex}.consumption-stats div{white-space:nowrap;flex:1}dd{margin:0;font-size:12pt;font-weight:600}table{border-collapse:collapse;width:100%}th,td{text-align:right;border-bottom:1px solid #d5e0e0;padding:1.5mm 1mm;font-size:9pt}th:first-child{text-align:left}thead{display:table-header-group}small{display:block}.consumption-values h3{break-after:avoid}", UC = { class: "consumption-view" }, WC = { class: "consumption-heading" }, GC = ["href"], KC = ["disabled"], qC = {
	key: 0,
	role: "alert",
	class: "consumption-error"
}, JC = {
	role: "status",
	"aria-live": "polite",
	class: "consumption-progress"
}, YC = { class: "status-layout" }, XC = { class: "status-metric" }, ZC = { class: "status-caption" }, QC = { class: "status-message" }, $C = { key: 0 }, ew = { key: 1 }, tw = { class: "status-fact" }, nw = { class: "status-fact" }, rw = ["aria-busy"], iw = { class: "card-heading" }, aw = { key: 0 }, ow = { class: "status-switch" }, sw = ["checked", "disabled"], cw = { class: "status-switch" }, lw = ["checked", "disabled"], uw = { class: "consumption-info" }, dw = { key: 0 }, fw = ["disabled"], pw = { id: "delete-consumption" }, mw = { method: "dialog" }, hw = { autofocus: "" }, gw = ["disabled"], _w = { class: "sax-card consumption-analysis" }, vw = { class: "consumption-heading" }, yw = { class: "card-heading" }, bw = ["aria-label"], xw = [
	"disabled",
	"aria-pressed",
	"onClick"
], Sw = ["aria-pressed", "disabled"], Cw = ["min", "max"], ww = ["min", "max"], Tw = ["disabled"], Ew = { class: "print-only" }, Dw = { class: "consumption-stats" }, Ow = { key: 0 }, kw = { class: "consumption-quality" }, Aw = { class: "print-only" }, jw = { class: "consumption-stats" }, Mw = { class: "consumption-values" }, Nw = { class: "print-only" }, Pw = { class: "consumption-scroll" }, Fw = { key: 0 }, Iw = { key: 1 }, Lw = { key: 0 }, Rw = { class: "consumption-actions" }, zw = ["disabled"], Bw = ["disabled"], Vw = {
	key: 1,
	role: "alert"
}, Hw = /*#__PURE__*/ wo(/* @__PURE__ */ V({
	__name: "ConsumptionView",
	props: {
		hass: { type: Object },
		entryId: { type: String },
		language: { type: String },
		basePath: { type: String }
	},
	emits: ["navigate"],
	setup(e) {
		let t = e, { data: n, pending: r, failure: i, load: a, change: o, selection: s } = yg(t), c = Z(() => t.language === "de"), l = Z(() => mg(t.language, n.value?.zone ?? "UTC")), u = Z(() => n.value ? pg(n.value) : null), d = Z(() => n.value?.preview), f = /* @__PURE__ */ L(), p = /* @__PURE__ */ L(), m = /* @__PURE__ */ L(!1), h = /* @__PURE__ */ L(!1), g = Z(() => n.value?.bounds), _ = /* @__PURE__ */ L(""), v = /* @__PURE__ */ L(""), y = Z(() => n.value?.nights.at(-1)?.date), b = Z(() => r.value === "load"), x = Z(() => !!r.value && !b.value), S = Z(() => c.value ? "Verbrauchsprognose" : "Consumption forecast"), C = Z(() => t.basePath + "/laden"), w = Z(() => !!u.value?.nights.some((e) => e.slots.some((e) => e.actual !== null || e.predicted !== null))), T = Z(() => d.value ? {
			method: ["Wähle die Ladeart „Bis zum Solarstrom“, um den Bedarf bis zum Solarstart zu sehen.", "Select “Until solar starts” to see demand until solar production."],
			off: ["Kurzzeitschätzung · Aufzeichnung aus", "Short-term estimate · Recording off"],
			learning: ["Kurzzeitschätzung · Noch zu wenige Vergleichstage", "Short-term estimate · More comparable days needed"],
			storage: ["Kurzzeitschätzung · Historie nicht verfügbar", "Short-term estimate · History unavailable"],
			pv: ["Warte auf eine gültige Prognose für den Solarstart.", "Waiting for a valid solar forecast."],
			measurements: ["Warte auf aktuelle Verbrauchswerte.", "Waiting for current consumption readings."],
			seasonal: ["Saisonales Profil für neue Ladepläne", "Seasonal profile for new charging plans"],
			preview: ["Saisonale Vorschau · Planung mit Kurzzeitschätzung", "Seasonal preview · Planning uses the short-term estimate"]
		}[d.value.reason][+!c.value] : ""), E = Z(() => {
			let e = {
				coverage: c.value ? "Weniger als 12 Minuten" : "Less than 12 minutes",
				season: c.value ? "Außerhalb der Saison" : "Outside the season",
				weekday: c.value ? "Anderer Tagestyp" : "Different day type"
			};
			return Object.entries(n.value?.comparison.excluded ?? {}).map(([t, n]) => ({
				name: e[t],
				dates: n.map(l.value.day)
			}));
		}), D = Z(() => {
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
			let n = fg(e, t);
			return (n !== null && n > 0 ? "+" : "") + l.value.kwh(n, !0);
		}
		function M() {
			if (!u.value || !n.value) return;
			let e = gg(u.value.nights, n.value.zone, t.language), r = document.createElement("a");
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
				r.textContent = HC, n.head.append(r);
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
		return B(n, (e, t) => {
			(!e?.can_edit || e.revision !== t?.revision) && f.value?.close();
		}), (t, y) => (W(), G("div", UC, [
			q("div", WC, [q("a", {
				href: C.value,
				class: "consumption-back",
				onClick: y[0] ||= (e) => t.$emit("navigate", e, C.value)
			}, [J(Q, { name: "next" }), Y(I(c.value ? "Laden" : "Charging"), 1)], 8, GC), q("button", {
				type: "button",
				class: "consumption-refresh",
				disabled: !!R(r),
				onClick: y[1] ||= (e) => R(a)()
			}, [J(Q, { name: "cycle" }), Y(I(c.value ? "Aktualisieren" : "Refresh"), 1)], 8, KC)]),
			R(i) || R(n)?.error ? (W(), G("p", qC, I(R(i) === "save" ? c.value ? "Änderung fehlgeschlagen. Prüfe die bestätigten Einstellungen." : "Update failed. Check the confirmed settings." : c.value ? "Verbrauchsdaten nicht verfügbar. Prüfe Berechtigungen und lokalen Speicher." : "Consumption data unavailable. Check permissions and local storage."), 1)) : X("", !0),
			q("p", JC, I(x.value ? c.value ? "Änderung wird gespeichert …" : "Saving changes …" : b.value ? c.value ? "Verbrauchsdaten werden geladen …" : "Loading consumption data …" : ""), 1),
			R(n) && d.value && u.value ? (W(), G(U, { key: 1 }, [q("div", YC, [J(_l, {
				icon: "chart",
				title: S.value
			}, {
				facts: Mn(() => [q("div", tw, [q("span", null, I(c.value ? "Über dem SOC-Puffer" : "Above SOC reserve"), 1), q("strong", null, I(l.value.kwh(d.value.available)), 1)]), q("div", nw, [q("span", null, I(c.value ? "Geplante Netzladung" : "Planned grid charge"), 1), q("strong", null, I(l.value.kwh(d.value.grid)), 1)])]),
				default: Mn(() => [d.value.need !== null && d.value.solar !== null ? (W(), G(U, { key: 0 }, [
					q("strong", XC, I(l.value.kwh(d.value.need)), 1),
					q("div", ZC, [J(Q, { name: "sun" }), Y(I(c.value ? "Bis zum Solarstrom " : "Until solar starts ") + I(l.value.solarTime(R(n).now, d.value.solar)), 1)]),
					q("p", null, I(T.value), 1)
				], 64)) : (W(), G(U, { key: 1 }, [q("strong", QC, I(R(n).recording ? c.value ? "Prognose ausstehend" : "Forecast pending" : c.value ? "Aufzeichnung aus" : "Recording off"), 1), d.value.reason === "off" ? (W(), G("p", ew, I(c.value ? "Starte die Aufzeichnung, um Vergleichstage zu sammeln." : "Start recording to collect comparable days."), 1)) : (W(), G("p", $C, I(T.value), 1))], 64))]),
				_: 1
			}, 8, ["title"]), q("section", {
				class: "sax-card consumption-settings",
				"aria-busy": x.value
			}, [
				q("h2", iw, [J(Q, {
					name: "clock",
					badge: ""
				}), Y(I(c.value ? "Aufzeichnung & Planung" : "Recording & planning"), 1)]),
				R(n).can_edit ? X("", !0) : (W(), G("p", aw, I(c.value ? "Du hast für diesen Speicher nur Leserechte." : "You have read-only access to this battery."), 1)),
				q("label", ow, [Y(I(c.value ? "Verbrauch aufzeichnen" : "Record consumption"), 1), q("input", {
					type: "checkbox",
					role: "switch",
					checked: R(n).recording,
					disabled: !R(n).can_edit || !!R(r),
					onChange: y[2] ||= (e) => R(o)("recording", e)
				}, null, 40, sw)]),
				q("p", null, I(c.value ? "Viertelstundenwerte bleiben bis zu 24 Monate lokal gespeichert." : "Quarter-hour readings are kept locally for up to 24 months."), 1),
				q("label", cw, [Y(I(c.value ? "Für Ladeplanung verwenden" : "Use for charging plans"), 1), q("input", {
					type: "checkbox",
					role: "switch",
					checked: R(n).planning,
					disabled: !R(n).can_edit || !R(n).recording || !!R(r),
					onChange: y[3] ||= (e) => R(o)("planning", e)
				}, null, 40, lw)]),
				q("p", null, I(c.value ? "Gilt bei „Bis zum Solarstrom“ für neue Pläne mit ausreichender Historie." : "Applies to new “Until solar starts” plans with sufficient history."), 1),
				q("div", uw, [q("details", null, [
					q("summary", null, I(c.value ? "Vergleichstage" : "Comparable days") + " · " + I(R(n).comparison.used.length), 1),
					q("strong", null, I(l.value.clock(R(n).comparison.start)) + " – " + I(l.value.clock(R(n).comparison.start + R(900))) + " · " + I(R(n).comparison.watts === null ? "—" : Math.round(R(n).comparison.watts) + " W"), 1),
					q("p", null, I(c.value ? "Für jede Viertelstunde zählt der Median von mindestens drei Tagen im Umkreis von 21 Kalendertagen, auch aus Vorjahren. Montag bis Freitag und Wochenenden werden getrennt betrachtet." : "Each quarter uses the median of at least three days within 21 calendar days, including previous years. Weekdays and weekends are separate."), 1),
					R(n).comparison.used.length ? (W(), G("p", dw, I(c.value ? "Passend" : "Matching") + " · " + I(R(n).comparison.used.map(l.value.day).join(", ")), 1)) : X("", !0),
					(W(!0), G(U, null, H(E.value, (e) => (W(), G("details", { key: e.name }, [q("summary", null, I(e.name) + " · " + I(e.dates.length), 1), q("p", null, I(e.dates.join(", ")), 1)]))), 128))
				]), R(n).can_edit && R(n).has_history ? (W(), G("button", {
					key: 0,
					type: "button",
					disabled: !!R(r),
					onClick: y[4] ||= (e) => f.value?.showModal()
				}, I(c.value ? "Historie löschen" : "Clear history"), 9, fw)) : X("", !0)]),
				q("dialog", {
					ref_key: "settings",
					ref: f,
					"aria-labelledby": "delete-consumption"
				}, [
					q("h2", pw, I(c.value ? "Verbrauchshistorie löschen?" : "Delete consumption history?"), 1),
					q("p", null, I(c.value ? "Alle Messwerte und gespeicherten Prognosen dieses Geräts werden endgültig gelöscht. Die Schalter bleiben unverändert." : "Permanently delete all readings and saved forecasts for this device. Both switches keep their settings."), 1),
					q("form", mw, [q("button", hw, I(c.value ? "Abbrechen" : "Cancel"), 1), q("button", {
						disabled: !!R(r),
						class: "consumption-delete",
						onClick: y[5] ||= (e) => R(o)("clear")
					}, I(c.value ? "Endgültig löschen" : "Delete permanently"), 9, gw)])
				], 512)
			], 8, rw)]), q("section", _w, [
				q("div", vw, [q("h2", yw, [J(Q, {
					name: "chart",
					badge: ""
				}), Y(I(c.value ? "Verbrauch im Verlauf" : "Consumption over time"), 1)]), q("div", {
					class: "consumption-periods",
					role: "group",
					"aria-label": c.value ? "Zeitraum" : "Period"
				}, [(W(), G(U, null, H([
					1,
					7,
					30
				], (e) => q("button", {
					key: e,
					disabled: !!R(r),
					"aria-pressed": !h.value && "days" in R(s) && R(s).days === e,
					onClick: (t) => O(e)
				}, I(e === 1 ? c.value ? "Nacht" : "Night" : e + (c.value ? " Nächte" : " nights")), 9, xw)), 64)), q("button", {
					"aria-pressed": h.value,
					disabled: !!R(r),
					onClick: k
				}, I(c.value ? "Zeitraum" : "Custom"), 9, Sw)], 8, bw)]),
				h.value ? (W(), G("form", {
					key: 0,
					class: "consumption-range",
					onSubmit: uo(A, ["prevent"])
				}, [
					q("label", null, [Y(I(c.value ? "Von" : "From"), 1), z(q("input", {
						type: "date",
						"onUpdate:modelValue": y[6] ||= (e) => _.value = e,
						required: "",
						min: g.value?.min,
						max: v.value || g.value?.max
					}, null, 8, Cw), [[$a, _.value]])]),
					q("label", null, [Y(I(c.value ? "Bis" : "To"), 1), z(q("input", {
						type: "date",
						"onUpdate:modelValue": y[7] ||= (e) => v.value = e,
						required: "",
						min: _.value || g.value?.min,
						max: g.value?.max
					}, null, 8, ww), [[$a, v.value]])]),
					q("button", { disabled: !!R(r) }, I(c.value ? "Zeitraum anzeigen" : "Show period"), 9, Tw)
				], 32)) : X("", !0),
				q("div", {
					ref_key: "printArea",
					ref: p,
					class: "consumption-report"
				}, [
					q("h3", null, I(D.value), 1),
					q("p", Ew, I(c.value ? "Stand" : "As of") + " " + I(l.value.stamp(R(n).now)) + " · " + I(R(n).zone), 1),
					J(VC, {
						language: e.language,
						zone: R(n).zone,
						nights: u.value.nights
					}, null, 8, [
						"language",
						"zone",
						"nights"
					]),
					q("dl", Dw, [
						q("div", null, [q("dt", null, I(c.value ? "Gemessen" : "Measured"), 1), q("dd", null, I(l.value.kwh(u.value.actual)), 1)]),
						q("div", null, [q("dt", null, I(c.value ? "Prognose" : "Forecast"), 1), q("dd", null, I(l.value.kwh(u.value.predicted)), 1)]),
						q("div", null, [q("dt", null, I(c.value ? "Abweichung" : "Difference"), 1), q("dd", null, I(j(u.value.actual, u.value.predicted)), 1)]),
						q("div", null, [q("dt", null, I(c.value ? "Messabdeckung" : "Coverage"), 1), q("dd", null, I(l.value.percent(u.value.coverage, u.value.elapsed)), 1)])
					]),
					u.value.measuredTotal !== null && u.value.actual !== null && u.value.measuredTotal - u.value.actual > 5e-4 ? (W(), G("p", Ow, I(c.value ? "Gesamter gemessener Restbedarf einschließlich Zeiten ohne Prognose" : "Total measured residual demand including times without a forecast") + " · " + I(l.value.kwh(u.value.measuredTotal)), 1)) : X("", !0),
					q("p", null, I(c.value ? "Jeweils 12 Uhr am Vortag bis 12 Uhr am gewählten Datum" : "From noon on the previous day to noon on the selected date") + " · " + I(R(n).zone) + ". " + I(c.value ? "Verglichen werden nur Zeiten mit Messung und Prognose. Positive Werte bedeuten eine Überschätzung. Fehlt für eine Viertelstunde das saisonale Profil, zeigt die Kurve die Kurzzeitschätzung." : "Only periods with readings and forecasts are compared. Positive differences indicate overestimates. The chart uses the short-term estimate when a quarter has no seasonal profile."), 1),
					q("p", null, I(c.value ? "Der Speicher erfasst den Restbedarf nach direktem Solarverbrauch. Bei leerem Speicher zählt der bereinigte Netzbezug. Fehlende Messzeiten bleiben offen." : "The battery measures demand after direct solar consumption. When empty, adjusted grid import is used. Missing readings remain gaps."), 1),
					q("details", kw, [
						q("summary", null, I(c.value ? "Prognosegüte" : "Forecast accuracy") + " · " + I(u.value.count) + " " + I(c.value ? "Viertelstunden" : "quarters"), 1),
						q("h3", Aw, I(c.value ? "Prognosegüte" : "Forecast accuracy") + " · " + I(u.value.count) + " " + I(c.value ? "Viertelstunden" : "quarter hours"), 1),
						q("p", null, I(c.value ? "Mittlerer absoluter Fehler beider Schätzungen auf denselben abgeschlossenen Viertelstunden. Verglichen wird die letzte Schätzung vor Intervallbeginn." : "Mean absolute error for both methods over the same completed quarters, using the last forecast issued before each interval."), 1),
						q("dl", jw, [
							q("div", null, [q("dt", null, I(c.value ? "Saisonal" : "Seasonal"), 1), q("dd", null, I(l.value.kwh(u.value.seasonalError, !0)), 1)]),
							q("div", null, [q("dt", null, I(c.value ? "Kurzzeit" : "Short-term"), 1), q("dd", null, I(l.value.kwh(u.value.shortError, !0)), 1)]),
							q("div", null, [q("dt", null, I(c.value ? "Vergleichsabdeckung" : "Paired coverage"), 1), q("dd", null, I(l.value.percent(u.value.paired, u.value.elapsed)), 1)])
						])
					]),
					q("details", Mw, [
						q("summary", null, [Y(I(c.value ? "Werte als Tabelle" : "View data table") + " ", 1), q("small", null, " · " + I(c.value ? "Aufgeklappt auch im PDF" : "Expand to include in PDF"), 1)]),
						q("h3", Nw, I(c.value ? "Messwerte und Prognosen" : "Readings and forecasts"), 1),
						q("div", Pw, [q("table", null, [q("thead", null, [q("tr", null, [
							q("th", null, I(u.value.nights.length === 1 ? c.value ? "Uhrzeit" : "Time" : c.value ? "Nacht zum" : "Night ending"), 1),
							q("th", null, I(c.value ? "Gemessen" : "Measured"), 1),
							q("th", null, I(c.value ? "Prognose" : "Forecast"), 1),
							q("th", null, I(c.value ? "Abweichung" : "Difference"), 1),
							q("th", null, I(c.value ? "Abdeckung" : "Coverage"), 1)
						])]), u.value.nights.length === 1 ? (W(), G("tbody", Fw, [(W(!0), G(U, null, H(u.value.nights[0].slots, (e) => (W(), G("tr", { key: e.start }, [
							q("th", null, [u.value.nights[0].end - u.value.nights[0].start === 86400 ? (W(), G(U, { key: 1 }, [Y(I(l.value.clock(e.start)) + "–" + I(l.value.clock(e.start + R(900))), 1)], 64)) : (W(), G(U, { key: 0 }, [Y(I(l.value.withZone(e.start)), 1)], 64))]),
							q("td", null, I(l.value.kwh(e.actual, !0)), 1),
							q("td", null, I(l.value.kwh(e.predicted, !0)), 1),
							q("td", null, I(j(e.actual, e.predicted)), 1),
							q("td", null, I(e.status === "future" ? "—" : l.value.percent(e.seconds, R(900))), 1)
						]))), 128))])) : (W(), G("tbody", Iw, [(W(!0), G(U, null, H(u.value.nights, (e) => (W(), G("tr", { key: e.start }, [
							q("th", null, I(l.value.day(e.date)), 1),
							q("td", null, I(l.value.kwh(e.actual)), 1),
							q("td", null, I(l.value.kwh(e.predicted)), 1),
							q("td", null, I(j(e.actual, e.predicted)), 1),
							q("td", null, [Y(I(l.value.percent(e.seconds, e.end - e.start)) + " ", 1), e.seconds < e.end - e.start - .01 ? (W(), G("small", Lw, I(c.value ? "unvollständig" : "incomplete"), 1)) : X("", !0)])
						]))), 128))]))])])
					])
				], 512),
				q("div", Rw, [q("button", {
					disabled: !w.value || !!R(r),
					onClick: N
				}, [J(Q, { name: "download" }), Y(I(c.value ? "Als PDF exportieren" : "Export as PDF"), 1)], 8, zw), q("button", {
					disabled: !w.value || !!R(r),
					onClick: M
				}, [J(Q, { name: "download" }), Y(I(c.value ? "CSV herunterladen" : "Download CSV"), 1)], 8, Bw)]),
				m.value ? (W(), G("p", Vw, I(c.value ? "Druckansicht konnte nicht geöffnet werden. Bitte Pop-ups zulassen." : "Unable to open the print view. Allow pop-ups to export."), 1)) : X("", !0)
			])], 64)) : X("", !0)
		]));
	}
}), [["styles", [".consumption-view{font-variant-numeric:tabular-nums;grid-template-columns:minmax(0,1fr);gap:16px;min-width:0;line-height:1.45;display:grid}.consumption-heading,.consumption-info,.consumption-actions,.consumption-range,.consumption-settings form{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px 18px;display:flex}.consumption-view>.consumption-heading{margin-block:-10px -8px}.consumption-view :is(button,input[type=date]),.consumption-back{min-height:44px;font:inherit;background:var(--sax-surface);color:var(--sax-green);border:1px solid var(--sax-border);cursor:pointer;border-radius:11px;justify-content:center;align-items:center;gap:7px;padding:8px 14px;font-weight:550;text-decoration:none;display:inline-flex}.consumption-view button:hover:not(:disabled){background:color-mix(in srgb, var(--sax-green) 8%, var(--sax-surface))}.consumption-view button:disabled{opacity:.55;cursor:default}.consumption-view .consumption-back,.consumption-view .consumption-refresh,.consumption-info button{background:0 0;border:0;padding:4px}.consumption-back svg{transform:rotate(180deg)}.consumption-view .consumption-progress:empty{display:none}.consumption-view .consumption-progress{color:var(--sax-green);margin:0}.consumption-view .consumption-error,.consumption-view .consumption-delete{color:var(--error-color,#b53232)}.consumption-view .consumption-settings,.consumption-analysis{padding:clamp(16px,2.4cqw,26px)}.consumption-view .card-heading{min-height:44px;margin:0}.consumption-settings .status-switch{cursor:pointer;justify-content:space-between;margin-top:8px;font-size:16px}.consumption-settings p,.consumption-report p{color:var(--sax-muted);margin:4px 0 12px}.consumption-settings .status-switch+p{margin-top:-2px}.consumption-info{border-top:1px solid var(--sax-border);align-items:flex-start;padding-top:6px}.consumption-info details{flex:1;min-width:0}.consumption-info details[open]{flex-basis:100%}.consumption-view summary{color:var(--sax-green);cursor:pointer;min-height:44px;padding:12px 0;font-weight:550}.consumption-info button{color:var(--sax-muted);font-weight:400}.consumption-settings dialog{background:var(--sax-surface);border:1px solid var(--sax-border);color:inherit;border-radius:var(--sax-radius);max-width:min(430px,90%);padding:24px}.consumption-settings dialog::backdrop{background:#071d2480}.consumption-view .consumption-periods{flex-wrap:wrap;gap:4px;display:flex}.consumption-periods button{color:inherit;border:0}.consumption-view .consumption-periods button[aria-pressed=true],.consumption-view .consumption-periods button[aria-pressed=true]:hover{color:#fff;background:#007460}.consumption-range{justify-content:flex-start;align-items:flex-end;margin:12px 0}.consumption-range label{flex:1;gap:4px;min-width:138px;max-width:230px;display:grid}.consumption-range input[type=date]{min-width:0;color:inherit;width:100%;padding-inline:8px}.consumption-report h3{margin:14px 0 4px;font-size:16px;font-weight:550}.consumption-stats{background:color-mix(in srgb, var(--sax-green) 6%, var(--sax-surface));border-radius:14px;grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr));gap:12px;padding:16px 20px;font-size:14px;display:grid}.consumption-stats dt{color:var(--sax-muted)}.consumption-stats dd{letter-spacing:-.02em;margin:4px 0 0;font-size:clamp(17px,2cqw,22px);font-weight:550}.consumption-report>details{border-top:1px solid var(--sax-border)}.consumption-report .print-only{display:none}.consumption-scroll{max-height:410px;overflow:auto}.consumption-report table{border-collapse:collapse;white-space:nowrap;width:100%;font-size:14px}.consumption-report :is(td,th){border-bottom:1px solid var(--sax-border);text-align:right;padding:8px}.consumption-report th{font-weight:550}.consumption-report th:first-child{text-align:left}.consumption-report thead{background:var(--sax-surface);color:var(--sax-muted);position:sticky;top:0}.consumption-actions{justify-content:flex-end;gap:8px;margin-top:8px}@container sax-content (width<=610px){.consumption-stats{grid-template-columns:repeat(2,minmax(0,1fr));padding:14px}.consumption-periods{width:100%}.consumption-periods button{flex:auto;padding-inline:5px;font-size:14px}.consumption-actions button{width:100%}.consumption-settings .status-switch{font-size:15px}}@container sax-content (width<=380px){.consumption-view .consumption-periods{grid-template-columns:1fr 1fr;display:grid}}"]]]), Uw = ["lang"], Ww = { class: "topbar" }, Gw = { class: "header" }, Kw = ["aria-label"], qw = { class: "brand" }, Jw = { class: "brand-icon" }, Yw = ["aria-label"], Xw = [
	"href",
	"aria-current",
	"onClick"
], Zw = {
	key: 0,
	class: "status",
	role: "alert"
}, Qw = { class: "page-title" }, $w = {
	key: 0,
	class: "status",
	role: "status"
}, eT = {
	class: "status",
	role: "status"
}, tT = ["href"], nT = {
	key: 8,
	class: "status"
}, rT = ["href"], iT = /* @__PURE__ */ Ua(/* @__PURE__ */ wo(/* @__PURE__ */ V({
	__name: "Panel.ce",
	props: {
		hass: { type: Object },
		narrow: { type: Boolean },
		panel: { type: Object },
		route: { type: Object }
	},
	setup(e) {
		let t = e, n = Ka(), r = ws(() => t.hass, () => t.panel?.config?.entry_id);
		Pn(bs, r);
		let i = Z(() => t.hass?.language.toLowerCase().startsWith("de") ? "de" : "en"), a = Z(() => fs[i.value]), o = Z(() => !t.hass?.kioskMode && (t.narrow || t.hass?.dockedSidebar === "always_hidden")), s = Z(() => `/${t.panel?.url_path || "sax-power-vue"}`), c = /* @__PURE__ */ L(t.route?.path ?? window.location.pathname), l = Z(() => ds(c.value, s.value)), u = Z(() => ["dynamisches-laden", "ladeautomatik"].includes(l.value) ? "stromtarif" : l.value), d = Z(() => u.value === "tarifvergleich");
		B([() => r.ready.value, () => {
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
		let f = Z(() => us.find((e) => e.path === u.value)), p = Z(() => {
			let e = f.value;
			return e && "parent" in e ? e.parent : e?.path;
		}), m = /* @__PURE__ */ L();
		B(() => t.route?.path, (e) => {
			e !== void 0 && (c.value = e);
		}), B([l, u], ([e, t]) => {
			if (e === t) return;
			let n = `${s.value}/${t}`;
			c.value = n, window.history.replaceState(null, "", n), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !0 } })), bn(() => m.value?.focus());
		}, { immediate: !0 });
		function h() {
			c.value = window.location.pathname;
		}
		sr(() => {
			window.addEventListener("popstate", h), window.addEventListener("location-changed", h);
		}), lr(() => {
			window.removeEventListener("popstate", h), window.removeEventListener("location-changed", h);
		});
		function g(e, t) {
			e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || (e.preventDefault(), window.location.pathname !== t && (window.history.pushState(null, "", t), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !1 } }))), h(), bn(() => m.value?.focus()));
		}
		function _() {
			n?.dispatchEvent(new CustomEvent("hass-toggle-menu", {
				bubbles: !0,
				composed: !0
			}));
		}
		return (t, n) => (W(), G("div", {
			class: F(["dashboard", { narrow: e.narrow }]),
			lang: i.value
		}, [q("div", Ww, [q("header", Gw, [o.value ? (W(), G("button", {
			key: 0,
			class: "menu-button",
			type: "button",
			"aria-label": a.value.menu,
			onClick: _
		}, [...n[2] ||= [q("svg", {
			viewBox: "0 0 24 24",
			"aria-hidden": "true"
		}, [q("path", { d: "M4 6h16M4 12h16M4 18h16" })], -1)]], 8, Kw)) : X("", !0), q("div", qw, [q("span", Jw, [J(Q, { name: "battery" })]), n[3] ||= q("span", null, "SAX Power", -1)])]), q("nav", {
			class: "navigation",
			"aria-label": a.value.navigation
		}, [(W(!0), G(U, null, H(R(ls), (e) => (W(), G("a", {
			key: e.path,
			href: `${s.value}/${e.path}`,
			"aria-current": p.value === e.path ? u.value === e.path ? "page" : "location" : void 0,
			onClick: (t) => g(t, `${s.value}/${e.path}`)
		}, [J(Q, { name: e.icon }, null, 8, ["name"]), Y(I(e[i.value]), 1)], 8, Xw))), 128))], 8, Yw)]), q("main", null, [R(r).error.value && !d.value ? (W(), G("p", Zw, I(R(r).error.value), 1)) : X("", !0), (W(), G("section", {
			key: e.panel?.config?.entry_id,
			class: F(["section", { "section--overview": f.value && !d.value }]),
			"aria-labelledby": "section-heading"
		}, [
			q("div", Qw, [q("h1", {
				id: "section-heading",
				ref_key: "heading",
				ref: m,
				tabindex: "-1"
			}, [f.value?.path === "tarifvergleich" ? (W(), K(cs, {
				key: 0,
				page: f.value.path
			}, null, 8, ["page"])) : X("", !0), Y(I(f.value?.[i.value] ?? a.value.notFound), 1)], 512)]),
			(W(), K(tr, null, [d.value ? (W(), K(_x, {
				key: 0,
				language: i.value,
				hass: e.hass,
				"storage-scope": e.panel?.config?.entry_id
			}, null, 8, [
				"language",
				"hass",
				"storage-scope"
			])) : X("", !0)], 1024)),
			d.value ? X("", !0) : (W(), G(U, { key: 0 }, [e.hass ? e.panel?.config?.entry_id ? u.value === "allgemein" ? (W(), K(vv, {
				key: 2,
				hass: e.hass,
				"entry-id": e.panel.config.entry_id,
				"base-path": s.value,
				onNavigate: g
			}, null, 8, [
				"hass",
				"entry-id",
				"base-path"
			])) : u.value === "pv-prognose" ? (W(), K(fC, {
				key: 3,
				hass: e.hass,
				"entry-id": e.panel.config.entry_id,
				language: i.value
			}, null, 8, [
				"hass",
				"entry-id",
				"language"
			])) : u.value === "verbrauchsprognose" ? (W(), K(Hw, {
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
			])) : u.value === "netzdienliches-laden" ? (W(), K(Zv, {
				key: 5,
				"base-path": s.value,
				onNavigate: g,
				hass: e.hass
			}, null, 8, ["base-path", "hass"])) : u.value === "stromtarif" || u.value === "laden" ? (W(), K(Nh, {
				key: 6,
				"charging-only": u.value === "laden",
				"base-path": s.value,
				onNavigate: g,
				hass: e.hass
			}, null, 8, [
				"charging-only",
				"base-path",
				"hass"
			])) : u.value === "ersparnis" ? (W(), K(dS, {
				key: 7,
				hass: e.hass,
				"entry-id": e.panel?.config?.entry_id
			}, null, 8, ["hass", "entry-id"])) : (W(), G("div", nT, [q("p", null, I(a.value.notFoundDescription), 1), q("a", {
				href: `${s.value}/allgemein`,
				onClick: n[1] ||= (e) => g(e, `${s.value}/allgemein`)
			}, I(a.value.returnToOverview), 9, rT)])) : (W(), G(U, { key: 1 }, [q("p", eT, I(a.value.missingEntry), 1), u.value === "stromtarif" ? (W(), G("a", {
				key: 0,
				class: "status-link sax-card",
				href: s.value + "/tarifvergleich",
				onClick: n[0] ||= (e) => g(e, s.value + "/tarifvergleich")
			}, I(i.value === "de" ? "Tarifvergleich" : "Tariff comparison"), 9, tT)) : X("", !0)], 64)) : (W(), G("p", $w, I(a.value.loading), 1))], 64))
		], 2))])], 10, Uw));
	}
}), [["styles", [".entity-control{color:var(--primary-text-color,#212121);flex-wrap:wrap;align-items:center;gap:12px 24px;padding:20px;display:flex}.entity-control__description{overflow-wrap:anywhere;flex:200px;min-width:0}.entity-control__name{font-weight:500;line-height:1.5;display:block}.entity-control__value{color:var(--secondary-text-color,#666);margin:4px 0 0;font-size:.9em;line-height:1.5}.entity-control__input{flex-wrap:wrap;align-items:center;gap:8px;max-width:100%;display:flex}.entity-control__switch-target{cursor:pointer;justify-content:center;align-items:center;min-width:44px;min-height:44px;display:flex}.entity-control__switch-target:has(:disabled){cursor:not-allowed}.entity-control input,.entity-control select,.entity-control button{border:1px solid var(--divider-color,#767676);max-width:100%;min-height:44px;color:inherit;background:var(--card-background-color,#fff);font:inherit;border-radius:6px;padding:8px 12px}.entity-control input[type=number]{width:120px}.entity-control input[type=checkbox]{width:22px;height:22px;min-height:22px;accent-color:var(--primary-color,#03a9f4);cursor:pointer;flex-shrink:0;margin:0;padding:0}.entity-control button{border-color:var(--primary-color,#03a9f4);color:var(--primary-text-color,#212121);cursor:pointer}.entity-control :disabled{cursor:not-allowed;opacity:.6}.entity-control input:focus-visible,.entity-control select:focus-visible,.entity-control button:focus-visible{outline:2px solid var(--primary-color,#03a9f4);outline-offset:2px}.entity-control__feedback{color:var(--secondary-text-color,#666);flex-basis:100%;line-height:1.5}.entity-control__feedback:empty{display:none}.entity-control__feedback p{margin:0}.entity-control__error{color:var(--error-color,#b71c1c)}.entity-control__confirmation{border:1px solid var(--divider-color,#767676);background:var(--card-background-color,#fff);width:min(440px,100vw - 32px);max-height:calc(100vh - 32px);color:var(--primary-text-color,#212121);border-radius:12px;padding:24px;overflow:auto}.entity-control__confirmation::backdrop{background:#0000008c}.entity-control__confirmation h3{margin:0;font-size:20px;line-height:1.4}.entity-control__confirmation p{margin:16px 0 24px;line-height:1.6}.entity-control__confirmation-actions{justify-content:flex-end}@container sax-content (width>=860px){.entity-control{gap:8px 12px;padding:14px}.entity-control__description{flex-basis:140px}.entity-control__value{margin-top:2px;font-size:14px}.entity-control input[type=number]{width:104px}}:host :is(input,select,textarea):is([aria-invalid=true],:user-invalid:not([aria-invalid])){border-color:var(--error-color,#db4437);box-shadow:inset 0 0 0 1px var(--error-color,#db4437)}:where(.sax-card){border:1px solid var(--sax-border,var(--divider-color,#dce5e5));border-radius:var(--sax-radius,var(--ha-card-border-radius,20px));background:var(--sax-surface,var(--card-background-color,#fff));min-width:0;box-shadow:var(--sax-shadow,var(--ha-card-box-shadow,0 2px 6px #1f383c0a))}.card-heading{overflow-wrap:break-word;align-items:center;gap:12px;min-width:0;display:flex}@container sax-content (width<=520px){.card-heading{gap:9px}}", ":host{height:100%;color:var(--primary-text-color,#152e32);background:var(--primary-background-color,#f4f7f7);font-family:var(--paper-font-body1_-_font-family,-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, sans-serif);font-size:14px;display:block}*{box-sizing:border-box}.dashboard{--primary-color:var(--sax-green);--text-primary-color:var(--sax-surface);--sax-surface:var(--card-background-color,#fff);--sax-border:var(--ha-card-border-color,var(--divider-color,#dce5e5));--sax-muted:var(--secondary-text-color,#556b70);--sax-green:color-mix(in srgb, #009978 58%, var(--primary-text-color,#152e32));--sax-radius:var(--ha-card-border-radius,20px);--sax-shadow:var(--ha-card-box-shadow,0 2px 6px #1f383c0a);min-height:100%;accent-color:var(--sax-green);container:sax-panel/inline-size}.topbar{background:var(--sax-surface);border-bottom:1px solid var(--sax-border);grid-template-columns:1fr auto 1fr;align-items:center;gap:12px;min-height:70px;padding:0 clamp(16px,3cqi,40px);display:grid}.header,.brand,.navigation,.navigation a,.section-link,.page-title{align-items:center;gap:9px;display:flex}.brand{white-space:nowrap;letter-spacing:-.04em;font-size:20px;font-weight:620}.brand-icon{color:#fff;background:#006e5c;border-radius:11px;place-items:center;width:34px;height:34px;display:grid}.brand-icon svg{width:23px;height:23px}.menu-button{width:44px;height:44px;color:inherit;cursor:pointer;background:0 0;border:0;border-radius:50%;place-items:center;margin-left:-10px;display:grid}.menu-button svg{fill:none;stroke:currentColor;stroke-width:1.75px;stroke-linecap:round;width:24px;height:24px}.navigation{align-self:stretch;gap:clamp(8px,2.2cqi,32px)}.navigation a,.section-link{min-height:44px;color:var(--sax-muted);gap:7px;padding:8px;font-size:15px;font-weight:500;text-decoration:none}.navigation a{border-bottom:3px solid #0000;align-self:stretch;padding-top:11px}.navigation a[aria-current]{border-color:var(--sax-green);color:var(--sax-green);font-weight:650}.navigation a:hover,.section-link:hover{color:var(--sax-green);background:color-mix(in srgb, var(--sax-green) 6%, transparent)}a{color:inherit;text-underline-offset:3px}a:focus-visible,button:focus-visible,summary:focus-visible{outline-offset:-3px;outline:2px solid}main{max-width:1360px;margin:0 auto;padding:22px 24px 36px}main:has(.setup-start){padding-bottom:16px}.section{overflow-wrap:anywhere;container:sax-content/inline-size}.page-title{flex-wrap:wrap;justify-content:space-between;margin-bottom:12px}.section-link{color:var(--sax-green);background:var(--sax-surface);border:1px solid var(--sax-border);border-radius:11px;padding:8px 14px}.section-link svg{width:16px}.section--overview .page-title{clip-path:inset(50%);width:1px;height:1px;margin:0;position:absolute;overflow:hidden}h1,h2{letter-spacing:-.025em;font-weight:550;line-height:1.35}h1{align-items:center;gap:12px;margin:0;font-size:26px;display:flex}h1:focus{outline:none}h2{margin:0 0 12px;font-size:18px}.status{line-height:1.6}@container sax-panel (width<=1040px){.topbar{grid-template-columns:1fr auto}.navigation{gap:6px}}@container sax-panel (width<=810px){.topbar{grid-template-columns:1fr;gap:0;padding:0 12px}.header{min-height:54px;padding:8px 2px 2px}.navigation{justify-content:space-between;gap:2px}.navigation a{flex:auto;justify-content:center;padding-inline:4px;font-size:14px}main{padding:16px 12px 32px}h1{gap:7px;font-size:22px}.brand{font-size:18px}}@container sax-panel (width<=610px){.navigation svg{display:none}.page-title:has(.section-link) h1{font-size:20px}.section-link{gap:3px;padding:8px;font-size:14px}}@container sax-panel (width<=430px){.navigation a{text-align:center;padding-inline:2px;font-size:13px}}@container sax-panel (width<=365px){.navigation{flex-wrap:wrap}.navigation a{flex:30%}}@container sax-content (width<=360px){.page-title:has(.section-link){grid-template-columns:minmax(0,1fr) auto;gap:6px;display:grid}.page-title:has(.section-link) h1{font-size:18px}}"]]]));
customElements.get("sax-power-vue-panel") || customElements.define("sax-power-vue-panel", iT);
//#endregion
export { iT as SaxPowerVuePanel };
