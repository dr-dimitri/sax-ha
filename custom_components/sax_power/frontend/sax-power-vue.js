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
}, O = /-\w/g, k = D((e) => e.replace(O, (e) => e.slice(1).toUpperCase())), A = /\B([A-Z])/g, j = D((e) => e.replace(A, "-$1").toLowerCase()), M = D((e) => e.charAt(0).toUpperCase() + e.slice(1)), ee = D((e) => e ? `on${M(e)}` : ""), N = (e, t) => !Object.is(e, t), te = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, ne = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, P = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, re = (e) => {
	let t = _(e) ? Number(e) : NaN;
	return isNaN(t) ? e : t;
}, ie, ae = () => ie ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function oe(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = _(r) ? le(r) : oe(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (_(e) || y(e)) return e;
}
var se = /;(?![^(]*\))/g, ce = /:([^]+)/, F = /\/\*[^]*?\*\//g;
function le(e) {
	let t = {};
	return e.replace(F, "").split(se).forEach((e) => {
		if (e) {
			let n = e.split(ce);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function I(e) {
	let t = "";
	if (_(e)) t = e;
	else if (d(e)) for (let n = 0; n < e.length; n++) {
		let r = I(e[n]);
		r && (t += r + " ");
	}
	else if (y(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var ue = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", de = /* @__PURE__ */ e(ue);
ue + "";
function fe(e) {
	return !!e || e === "";
}
function pe(e, t) {
	if (e.length !== t.length) return !1;
	let n = !0;
	for (let r = 0; n && r < e.length; r++) n = he(e[r], t[r]);
	return n;
}
function me(e, t) {
	if (e.size !== t.size) return !1;
	let n = Array.from(t), r = new Uint8Array(n.length);
	for (let t of e) {
		let e = -1;
		for (let i = 0; i < n.length; i++) if (!r[i] && he(t, n[i])) {
			e = i;
			break;
		}
		if (e < 0) return !1;
		r[e] = 1;
	}
	return !0;
}
function he(e, t) {
	if (e === t) return !0;
	let n = m(e), r = m(t);
	if (n || r) return n && r ? e.getTime() === t.getTime() : !1;
	if (n = v(e), r = v(t), n || r) return e === t;
	if (n = d(e), r = d(t), n || r) return n && r ? pe(e, t) : !1;
	if (n = y(e), r = y(t), n || r) {
		if (!n || !r) return !1;
		if (n = f(e), r = f(t), n || r || (n = p(e), r = p(t), n || r)) return n && r ? me(e, t) : !1;
		if (Object.keys(e).length !== Object.keys(t).length) return !1;
		for (let n in e) {
			let r = e.hasOwnProperty(n), i = t.hasOwnProperty(n);
			if (r && !i || !r && i || !he(e[n], t[n])) return !1;
		}
	}
	return String(e) === String(t);
}
function ge(e, t) {
	return e.findIndex((e) => he(e, t));
}
var _e = (e) => !!(e && e.__v_isRef === !0), L = (e) => _(e) ? e : e == null ? "" : d(e) || y(e) && (e.toString === x || !g(e.toString)) ? _e(e) ? L(e.value) : JSON.stringify(e, ve, 2) : String(e), ve = (e, t) => _e(t) ? ve(e, t.value) : f(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[ye(t, r) + " =>"] = n, e), {}) } : p(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => ye(e)) } : v(t) ? ye(t) : y(t) && !d(t) && !w(t) ? String(t) : t, ye = (e, t = "") => v(e) ? `Symbol(${e.description ?? t})` : e, R, be = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && R && (R.active ? (this.parent = R, this.index = (R.scopes || (R.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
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
			let t = R;
			try {
				return R = this, e();
			} finally {
				R = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = R, R = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (R === this) R = this.prevScope;
			else {
				let e = R;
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
function xe() {
	return R;
}
function Se(e, t = !1) {
	R && R.cleanups.push(e);
}
var Ce, we = /* @__PURE__ */ new WeakSet(), Te = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, R && (R.active ? R.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, we.has(this) && (we.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || ke(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, He(this), Me(this);
		let e = Ce, t = Re;
		Ce = this, Re = !0;
		try {
			return this.fn();
		} finally {
			Ne(this), Ce = e, Re = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) Ie(e);
			this.deps = this.depsTail = void 0, He(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? we.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		Pe(this) && this.run();
	}
	get dirty() {
		return Pe(this);
	}
}, Ee = 0, De, Oe;
function ke(e, t = !1) {
	if (e.flags |= 8, t) {
		e.next = Oe, Oe = e;
		return;
	}
	e.next = De, De = e;
}
function Ae() {
	Ee++;
}
function je() {
	if (--Ee > 0) return;
	if (Oe) {
		let e = Oe;
		for (Oe = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; De;) {
		let t = De;
		for (De = void 0; t;) {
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
function Me(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Ne(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), Ie(r), Le(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function Pe(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (Fe(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function Fe(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Ue) || (e.globalVersion = Ue, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Pe(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = Ce, r = Re;
	Ce = e, Re = !0;
	try {
		Me(e);
		let n = e.fn(e._value);
		(t.version === 0 || N(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		Ce = n, Re = r, Ne(e), e.flags &= -3;
	}
}
function Ie(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) Ie(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function Le(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var Re = !0, ze = [];
function Be() {
	ze.push(Re), Re = !1;
}
function Ve() {
	let e = ze.pop();
	Re = e === void 0 || e;
}
function He(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = Ce;
		Ce = void 0;
		try {
			t();
		} finally {
			Ce = e;
		}
	}
}
var Ue = 0, We = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, Ge = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!Ce || !Re || Ce === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== Ce) t = this.activeLink = new We(Ce, this), Ce.deps ? (t.prevDep = Ce.depsTail, Ce.depsTail.nextDep = t, Ce.depsTail = t) : Ce.deps = Ce.depsTail = t, Ke(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = Ce.depsTail, t.nextDep = void 0, Ce.depsTail.nextDep = t, Ce.depsTail = t, Ce.deps === t && (Ce.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, Ue++, this.notify(e);
	}
	notify(e) {
		Ae();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			je();
		}
	}
};
function Ke(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) Ke(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var qe = /* @__PURE__ */ new WeakMap(), Je = /* @__PURE__ */ Symbol(""), Ye = /* @__PURE__ */ Symbol(""), Xe = /* @__PURE__ */ Symbol("");
function Ze(e, t, n) {
	if (Re && Ce) {
		let t = qe.get(e);
		t || qe.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new Ge()), r.map = t, r.key = n), r.track();
	}
}
function Qe(e, t, n, r, i, a) {
	let o = qe.get(e);
	if (!o) {
		Ue++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (Ae(), t === "clear") o.forEach(s);
	else {
		let i = d(e), a = i && T(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === Xe || !v(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(Xe)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(Je)), f(e) && s(o.get(Ye)));
				break;
			case "delete":
				i || (s(o.get(Je)), f(e) && s(o.get(Ye)));
				break;
			case "set": f(e) && s(o.get(Je));
		}
	}
	je();
}
function $e(e) {
	let t = /* @__PURE__ */ Bt(e);
	return t === e ? t : (Ze(t, "iterate", Xe), /* @__PURE__ */ Rt(e) ? t : t.map(Ht));
}
function et(e) {
	return Ze(e = /* @__PURE__ */ Bt(e), "iterate", Xe), e;
}
function tt(e, t) {
	return /* @__PURE__ */ Lt(e) ? Ut(/* @__PURE__ */ It(e) ? Ht(t) : t) : Ht(t);
}
var nt = {
	__proto__: null,
	[Symbol.iterator]() {
		return rt(this, Symbol.iterator, (e) => tt(this, e));
	},
	concat(...e) {
		return $e(this).concat(...e.map((e) => d(e) ? $e(e) : e));
	},
	entries() {
		return rt(this, "entries", (e) => (e[1] = tt(this, e[1]), e));
	},
	every(e, t) {
		return at(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return at(this, "filter", e, t, (e) => e.map((e) => tt(this, e)), arguments);
	},
	find(e, t) {
		return at(this, "find", e, t, (e) => tt(this, e), arguments);
	},
	findIndex(e, t) {
		return at(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return at(this, "findLast", e, t, (e) => tt(this, e), arguments);
	},
	findLastIndex(e, t) {
		return at(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return at(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return st(this, "includes", e);
	},
	indexOf(...e) {
		return st(this, "indexOf", e);
	},
	join(e) {
		return $e(this).join(e);
	},
	lastIndexOf(...e) {
		return st(this, "lastIndexOf", e);
	},
	map(e, t) {
		return at(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return ct(this, "pop");
	},
	push(...e) {
		return ct(this, "push", e);
	},
	reduce(e, ...t) {
		return ot(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return ot(this, "reduceRight", e, t);
	},
	shift() {
		return ct(this, "shift");
	},
	some(e, t) {
		return at(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return ct(this, "splice", e);
	},
	toReversed() {
		return $e(this).toReversed();
	},
	toSorted(e) {
		return $e(this).toSorted(e);
	},
	toSpliced(...e) {
		return $e(this).toSpliced(...e);
	},
	unshift(...e) {
		return ct(this, "unshift", e);
	},
	values() {
		return rt(this, "values", (e) => tt(this, e));
	}
};
function rt(e, t, n) {
	let r = et(e), i = r[t]();
	return r !== e && !/* @__PURE__ */ Rt(e) && (i._next = i.next, i.next = () => {
		let e = i._next();
		return e.done || (e.value = n(e.value)), e;
	}), i;
}
var it = Array.prototype;
function at(e, t, n, r, i, a) {
	let o = et(e), s = o !== e && !/* @__PURE__ */ Rt(e), c = o[t];
	if (c !== it[t]) {
		let t = c.apply(e, a);
		return s ? Ht(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, tt(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function ot(e, t, n, r) {
	let i = et(e), a = i !== e && !/* @__PURE__ */ Rt(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = tt(e, t)), n.call(this, t, tt(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? tt(e, c) : c;
}
function st(e, t, n) {
	let r = /* @__PURE__ */ Bt(e);
	Ze(r, "iterate", Xe);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ zt(n[0]) ? (n[0] = /* @__PURE__ */ Bt(n[0]), r[t](...n)) : i;
}
function ct(e, t, n = []) {
	Be(), Ae();
	let r = (/* @__PURE__ */ Bt(e))[t].apply(e, n);
	return je(), Ve(), r;
}
var lt = /* @__PURE__ */ e("__proto__,__v_isRef,__isVue"), ut = new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(v));
function dt(e) {
	v(e) || (e = String(e));
	let t = /* @__PURE__ */ Bt(this);
	return Ze(t, "has", e), t.hasOwnProperty(e);
}
var ft = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? At : kt : i ? Ot : Dt).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = d(e);
		if (!r) {
			let e;
			if (a && (e = nt[t])) return e;
			if (t === "hasOwnProperty") return dt;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ Wt(e) ? e : n);
		if ((v(t) ? ut.has(t) : lt(t)) || (r || Ze(e, "get", t), i)) return o;
		if (/* @__PURE__ */ Wt(o)) {
			let e = a && T(t) ? o : o.value;
			return r && y(e) ? /* @__PURE__ */ Pt(e) : e;
		}
		return y(o) ? r ? /* @__PURE__ */ Pt(o) : /* @__PURE__ */ Mt(o) : o;
	}
}, pt = class extends ft {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = d(e) && T(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ Lt(i);
			if (!/* @__PURE__ */ Rt(n) && !/* @__PURE__ */ Lt(n) && (i = /* @__PURE__ */ Bt(i), n = /* @__PURE__ */ Bt(n)), !a && /* @__PURE__ */ Wt(i) && !/* @__PURE__ */ Wt(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : u(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ Wt(e) ? e : r);
		return e === /* @__PURE__ */ Bt(r) && s && (o ? N(n, i) && Qe(e, "set", t, n, i) : Qe(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = u(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && Qe(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return (!v(t) || !ut.has(t)) && Ze(e, "has", t), n;
	}
	ownKeys(e) {
		return Ze(e, "iterate", d(e) ? "length" : Je), Reflect.ownKeys(e);
	}
}, mt = class extends ft {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, ht = /* @__PURE__ */ new pt(), gt = /* @__PURE__ */ new mt(), _t = /* @__PURE__ */ new pt(!0), vt = (e) => e, yt = (e) => Reflect.getPrototypeOf(e);
function bt(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ Bt(i), o = f(a), c = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, u = i[e](...r), d = n ? vt : t ? Ut : Ht;
		return !t && Ze(a, "iterate", l ? Ye : Je), s(Object.create(u), { next() {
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
function xt(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function St(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ Bt(r), a = /* @__PURE__ */ Bt(n);
			e || (N(n, a) && Ze(i, "get", n), Ze(i, "get", a));
			let { has: o } = yt(i), s = t ? vt : e ? Ut : Ht;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && Ze(/* @__PURE__ */ Bt(t), "iterate", Je), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ Bt(n), i = /* @__PURE__ */ Bt(t);
			return e || (N(t, i) && Ze(r, "has", t), Ze(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ Bt(a), s = t ? vt : e ? Ut : Ht;
			return !e && Ze(o, "iterate", Je), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return s(n, e ? {
		add: xt("add"),
		set: xt("set"),
		delete: xt("delete"),
		clear: xt("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ Bt(this), r = yt(n), i = /* @__PURE__ */ Bt(e), a = !t && !/* @__PURE__ */ Rt(e) && !/* @__PURE__ */ Lt(e) ? i : e;
			return r.has.call(n, a) || N(e, a) && r.has.call(n, e) || N(i, a) && r.has.call(n, i) || (n.add(a), Qe(n, "add", a, a)), this;
		},
		set(e, n) {
			!t && !/* @__PURE__ */ Rt(n) && !/* @__PURE__ */ Lt(n) && (n = /* @__PURE__ */ Bt(n));
			let r = /* @__PURE__ */ Bt(this), { has: i, get: a } = yt(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ Bt(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? N(n, s) && Qe(r, "set", e, n, s) : Qe(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ Bt(this), { has: n, get: r } = yt(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ Bt(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && Qe(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ Bt(this), t = e.size !== 0, n = e.clear();
			return t && Qe(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = bt(r, e, t);
	}), n;
}
function Ct(e, t) {
	let n = St(e, t);
	return (t, r, i) => r === "__v_isReactive" ? !e : r === "__v_isReadonly" ? e : r === "__v_raw" ? t : Reflect.get(u(n, r) && r in t ? n : t, r, i);
}
var wt = { get: /* @__PURE__ */ Ct(!1, !1) }, Tt = { get: /* @__PURE__ */ Ct(!1, !0) }, Et = { get: /* @__PURE__ */ Ct(!0, !1) }, Dt = /* @__PURE__ */ new WeakMap(), Ot = /* @__PURE__ */ new WeakMap(), kt = /* @__PURE__ */ new WeakMap(), At = /* @__PURE__ */ new WeakMap();
function jt(e) {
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
function Mt(e) {
	return /* @__PURE__ */ Lt(e) ? e : Ft(e, !1, ht, wt, Dt);
}
// @__NO_SIDE_EFFECTS__
function Nt(e) {
	return Ft(e, !1, _t, Tt, Ot);
}
// @__NO_SIDE_EFFECTS__
function Pt(e) {
	return Ft(e, !0, gt, Et, kt);
}
function Ft(e, t, n, r, i) {
	if (!y(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = jt(C(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function It(e) {
	return /* @__PURE__ */ Lt(e) ? /* @__PURE__ */ It(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Lt(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function Rt(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function zt(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function Bt(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ Bt(t) : e;
}
function Vt(e) {
	return !u(e, "__v_skip") && Object.isExtensible(e) && ne(e, "__v_skip", !0), e;
}
var Ht = (e) => y(e) ? /* @__PURE__ */ Mt(e) : e, Ut = (e) => y(e) ? /* @__PURE__ */ Pt(e) : e;
// @__NO_SIDE_EFFECTS__
function Wt(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function z(e) {
	return Kt(e, !1);
}
// @__NO_SIDE_EFFECTS__
function Gt(e) {
	return Kt(e, !0);
}
function Kt(e, t) {
	return /* @__PURE__ */ Wt(e) ? e : new qt(e, t);
}
var qt = class {
	constructor(e, t) {
		this.dep = new Ge(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ Bt(e), this._value = t ? e : Ht(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ Rt(e) || /* @__PURE__ */ Lt(e);
		e = n ? e : /* @__PURE__ */ Bt(e), N(e, t) && (this._rawValue = e, this._value = n ? e : Ht(e), this.dep.trigger());
	}
};
function B(e) {
	return /* @__PURE__ */ Wt(e) ? e.value : e;
}
var Jt = {
	get: (e, t, n) => t === "__v_raw" ? e : B(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ Wt(i) && !/* @__PURE__ */ Wt(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function Yt(e) {
	return /* @__PURE__ */ It(e) ? e : new Proxy(e, Jt);
}
var Xt = class {
	constructor(e) {
		this.__v_isRef = !0, this._value = void 0;
		let t = this.dep = new Ge(), { get: n, set: r } = e(t.track.bind(t), t.trigger.bind(t));
		this._get = n, this._set = r;
	}
	get value() {
		return this._value = this._get();
	}
	set value(e) {
		this._set(e);
	}
};
function Zt(e) {
	return new Xt(e);
}
var Qt = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new Ge(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Ue - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && Ce !== this) return ke(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return Fe(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function $t(e, t, n = !1) {
	let r, i;
	return g(e) ? r = e : (r = e.get, i = e.set), new Qt(r, i, n);
}
var en = {}, tn = /* @__PURE__ */ new WeakMap(), nn = void 0;
function rn(e, t = !1, n = nn) {
	if (n) {
		let t = tn.get(n);
		t || tn.set(n, t = []), t.push(e);
	}
}
function an(e, n, i = t) {
	let { immediate: a, deep: o, once: s, scheduler: l, augmentJob: u, call: f } = i, p = (e) => o ? e : /* @__PURE__ */ Rt(e) || o === !1 || o === 0 ? on(e, 1) : on(e), m, h, _, v, y = !1, b = !1;
	if (/* @__PURE__ */ Wt(e) ? (h = () => e.value, y = /* @__PURE__ */ Rt(e)) : /* @__PURE__ */ It(e) ? (h = () => p(e), y = !0) : d(e) ? (b = !0, y = e.some((e) => /* @__PURE__ */ It(e) || /* @__PURE__ */ Rt(e)), h = () => e.map((e) => {
		if (/* @__PURE__ */ Wt(e)) return e.value;
		if (/* @__PURE__ */ It(e)) return p(e);
		if (g(e)) return f ? f(e, 2) : e();
	})) : h = g(e) ? n ? f ? () => f(e, 2) : e : () => {
		if (_) {
			Be();
			try {
				_();
			} finally {
				Ve();
			}
		}
		let t = nn;
		nn = m;
		try {
			return f ? f(e, 3, [v]) : e(v);
		} finally {
			nn = t;
		}
	} : r, n && o) {
		let e = h, t = o === !0 ? Infinity : o;
		h = () => on(e(), t);
	}
	let x = xe(), S = () => {
		m.stop(), x && x.active && c(x.effects, m);
	};
	if (s && n) {
		let e = n;
		n = (...t) => {
			let n = e(...t);
			return S(), n;
		};
	}
	let C = b ? Array(e.length).fill(en) : en, w = (e) => {
		if (m.flags & 1 && (m.dirty || e)) {
			if (n) {
				let t = m.run();
				if (e || o || y || (b ? t.some((e, t) => N(e, C[t])) : N(t, C))) {
					_ && _();
					let e = nn;
					nn = m;
					try {
						let e = [
							t,
							C === en ? void 0 : b && C[0] === en ? [] : C,
							v
						];
						C = t, f ? f(n, 3, e) : n(...e);
					} finally {
						nn = e;
					}
				}
			} else m.run();
		}
	};
	return u && u(w), m = new Te(h), m.scheduler = l ? () => l(w, !1) : w, v = (e) => rn(e, !1, m), _ = m.onStop = () => {
		let e = tn.get(m);
		if (e) {
			if (f) f(e, 4);
			else for (let t of e) t();
			tn.delete(m);
		}
	}, n ? a ? w(!0) : C = m.run() : l ? l(w.bind(null, !0), !0) : m.run(), S.pause = m.pause.bind(m), S.resume = m.resume.bind(m), S.stop = S, S;
}
function on(e, t = Infinity, n) {
	if (t <= 0 || !y(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ Wt(e)) on(e.value, t, n);
	else if (d(e)) for (let r = 0; r < e.length; r++) on(e[r], t, n);
	else if (p(e) || f(e)) e.forEach((e) => {
		on(e, t, n);
	});
	else if (w(e)) {
		for (let r in e) on(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && on(e[r], t, n);
	}
	return e;
}
//#endregion
//#region node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function sn(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		ln(e, t, n);
	}
}
function cn(e, t, n, r) {
	if (g(e)) {
		let i = sn(e, t, n, r);
		return i && b(i) && i.catch((e) => {
			ln(e, t, n);
		}), i;
	}
	if (d(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(cn(e[a], t, n, r));
		return i;
	}
}
function ln(e, n, r, i = !0) {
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
			Be(), sn(o, null, 10, [
				e,
				i,
				a
			]), Ve();
			return;
		}
	}
	un(e, r, a, i, s);
}
function un(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var dn = [], fn = -1, pn = [], mn = null, hn = 0, gn = /* @__PURE__ */ Promise.resolve(), _n = null;
function vn(e) {
	let t = _n || gn;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function yn(e) {
	let t = fn + 1, n = dn.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = dn[r], a = Tn(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function bn(e) {
	if (!(e.flags & 1)) {
		let t = Tn(e), n = dn[dn.length - 1];
		!n || !(e.flags & 2) && t >= Tn(n) ? dn.push(e) : dn.splice(yn(t), 0, e), e.flags |= 1, xn();
	}
}
function xn() {
	_n ||= gn.then(En);
}
function Sn(e) {
	if (!d(e)) mn && e.id === -1 ? mn.splice(hn + 1, 0, e) : e.flags & 1 || (pn.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) pn.push(e[t]);
	xn();
}
function Cn(e, t, n = fn + 1) {
	for (; n < dn.length; n++) {
		let t = dn[n];
		if (t && t.flags & 2) {
			if (e && t.id !== e.uid) continue;
			dn.splice(n, 1), n--, t.flags & 4 && (t.flags &= -2), t(), t.flags & 4 || (t.flags &= -2);
		}
	}
}
function wn(e) {
	if (pn.length) {
		let e = [...new Set(pn)].sort((e, t) => Tn(e) - Tn(t));
		if (pn.length = 0, mn) {
			for (let t = 0; t < e.length; t++) mn.push(e[t]);
			return;
		}
		for (mn = e, hn = 0; hn < mn.length; hn++) {
			let e = mn[hn];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		mn = null, hn = 0;
	}
}
var Tn = (e) => e.id == null ? e.flags & 2 ? -1 : Infinity : e.id;
function En(e) {
	try {
		for (fn = 0; fn < dn.length; fn++) {
			let e = dn[fn];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), sn(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; fn < dn.length; fn++) {
			let e = dn[fn];
			e && (e.flags &= -2);
		}
		fn = -1, dn.length = 0, wn(e), _n = null, (dn.length || pn.length) && En(e);
	}
}
var Dn = null, On = null;
function kn(e) {
	let t = Dn;
	return Dn = e, On = e && e.type.__scopeId || null, t;
}
function An(e, t = Dn, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && _i(-1);
		let i = kn(t), a = pi.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = pi.length; e > a; e--) hi();
			kn(i), r._d && _i(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function jn(e, n) {
	if (Dn === null) return e;
	let r = Xi(Dn), i = e.dirs ||= [];
	for (let e = 0; e < n.length; e++) {
		let [a, o, s, c = t] = n[e];
		a && (g(a) && (a = {
			mounted: a,
			updated: a
		}), a.deep && on(o), i.push({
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
function Mn(e, t, n, r) {
	let i = e.dirs, a = t && t.dirs;
	for (let o = 0; o < i.length; o++) {
		let s = i[o];
		a && (s.oldValue = a[o].value);
		let c = s.dir[r];
		c && (Be(), cn(c, n, 8, [
			e.el,
			s,
			e,
			t
		]), Ve());
	}
}
function Nn(e, t) {
	if (Ii) {
		let n = Ii.provides, r = Ii.parent && Ii.parent.provides;
		r === n && (n = Ii.provides = Object.create(r)), n[e] = t;
	}
}
function Pn(e, t, n = !1) {
	let r = Li();
	if (r || xr) {
		let i = xr ? xr._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && g(t) ? t.call(r && r.proxy) : t;
	}
}
var Fn = /* @__PURE__ */ Symbol.for("v-scx"), In = () => Pn(Fn);
function Ln(e, t) {
	return Rn(e, null, { flush: "sync" });
}
function V(e, t, n) {
	return Rn(e, t, n);
}
function Rn(e, n, i = t) {
	let { immediate: a, deep: o, flush: c, once: l } = i, u = s({}, i), d = n && a || !n && c !== "post", f;
	if (Ui) {
		if (c === "sync") {
			let e = In();
			f = e.__watcherHandles ||= [];
		} else if (!d) {
			let e = () => {};
			return e.stop = r, e.resume = r, e.pause = r, e;
		}
	}
	let p = Ii;
	u.call = (e, t, n) => cn(e, p, t, n);
	let m = !1;
	c === "post" ? u.scheduler = (e) => {
		Zr(e, p && p.suspense);
	} : c !== "sync" && (m = !0, u.scheduler = (e, t) => {
		t ? e() : bn(e);
	}), u.augmentJob = (e) => {
		n && (e.flags |= 4), m && (e.flags |= 2, p && (e.id = p.uid, e.i = p));
	};
	let h = an(e, n, u);
	return Ui && (f ? f.push(h) : d && h()), h;
}
var zn = /* @__PURE__ */ Symbol("_vte"), Bn = (e) => e.__isTeleport, Vn = /* @__PURE__ */ Symbol("_leaveCb");
function Hn(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== di) {
			t = n;
			break;
		}
	}
	return t;
}
function Un(e) {
	if (!$n(e)) return Bn(e.type) && e.children ? Hn(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && g(n.default)) return n.default();
	}
}
function Wn(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		Wn(Bn(n.type) && Un(n) || n, t);
	} else e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function Gn(e, t) {
	return g(e) ? /* @__PURE__ */ s({ name: e.name }, t, { setup: e }) : e;
}
function Kn() {
	let e = Li();
	return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function qn(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function Jn(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var Yn = /* @__PURE__ */ new WeakMap();
function Xn(e, n, r, a, o = !1) {
	if (d(e)) {
		e.forEach((e, t) => Xn(e, n && (d(n) ? n[t] : n), r, a, o));
		return;
	}
	if (Qn(a) && !o) {
		a.shapeFlag & 512 && a.type.__asyncResolved && a.component.subTree.component && Xn(e, n, r, a.component.subTree);
		return;
	}
	let s = a.shapeFlag & 4 ? Xi(a.component) : a.el, l = o ? null : s, { i: f, r: p } = e, m = n && n.r, h = f.refs === t ? f.refs = {} : f.refs, v = f.setupState, y = /* @__PURE__ */ Bt(v), b = v === t ? i : (e) => !Jn(h, e) && u(y, e), x = (e, t) => !(t && Jn(h, t));
	if (m != null && m !== p) {
		if (Zn(n), _(m)) h[m] = null, b(m) && (v[m] = null);
		else if (/* @__PURE__ */ Wt(m)) {
			let e = n;
			x(m, e.k) && (m.value = null), e.k && (h[e.k] = null);
		}
	}
	if (g(p)) sn(p, f, 12, [l, h]);
	else {
		let t = _(p), n = /* @__PURE__ */ Wt(p);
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
					i(), Yn.delete(e);
				};
				t.id = -1, Yn.set(e, t), Zr(t, r);
			} else Zn(e), i();
		}
	}
}
function Zn(e) {
	let t = Yn.get(e);
	t && (t.flags |= 8, Yn.delete(e));
}
ae().requestIdleCallback, ae().cancelIdleCallback;
var Qn = (e) => !!e.type.__asyncLoader, $n = (e) => e.type.__isKeepAlive, er = {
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
		let n = Li(), r = n.ctx;
		if (!r.renderer) return () => {
			let e = t.default && t.default();
			return e && e.length === 1 ? e[0] : e;
		};
		let i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set(), o = null, s = n.suspense, { renderer: { p: c, m: l, um: u, o: { createElement: d } } } = r, f = d("div");
		r.activate = (e, t, n, r, i) => {
			let a = e.component;
			l(e, t, n, 0, s), c(a.vnode, e, t, n, a, s, r, e.slotScopeIds, i), Zr(() => {
				a.isDeactivated = !1, a.a && te(a.a);
				let t = e.props && e.props.onVnodeMounted;
				t && Mi(t, a.parent, e);
			}, s);
		}, r.deactivate = (e) => {
			let t = e.component;
			oi(t.m), oi(t.a), l(e, f, null, 1, s), Zr(() => {
				t.da && te(t.da);
				let n = e.props && e.props.onVnodeUnmounted;
				n && Mi(n, t.parent, e), t.isDeactivated = !0;
			}, s);
		};
		function p(e) {
			nr(e), u(e, n, s, !0);
		}
		function m(e) {
			i.forEach((t, n) => {
				let r = Zi(Qn(t) ? t.type.__asyncResolved || {} : t.type);
				r && !e(r) && h(n);
			});
		}
		function h(e) {
			let t = i.get(e);
			t && (!o || !xi(t, o)) ? p(t) : o && nr(o), i.delete(e), a.delete(e);
		}
		V(() => [e.include, e.exclude], ([e, t]) => {
			e && m((t) => tr(e, t)), t && m((e) => !tr(t, e));
		}, {
			flush: "post",
			deep: !0
		});
		let g = null, _ = () => {
			g != null && (ci(n.subTree.type) ? Zr(() => {
				let e = rr(n.subTree);
				e.component && i.set(g, e);
			}, n.subTree.suspense) : i.set(g, rr(n.subTree)));
		};
		return or(_), sr(_), cr(() => {
			i.forEach((e) => {
				let { subTree: t, suspense: r } = n, i = rr(t);
				if (e.type === i.type && e.key === i.key) {
					nr(i);
					let e = i.component.da;
					e && Zr(e, r);
					return;
				}
				p(e);
			});
		}), () => {
			if (g = null, !t.default) return o = null;
			let n = t.default(), r = n[0];
			if (n.length > 1) return o = null, n;
			if (!bi(r) || !(r.shapeFlag & 4) && !(r.shapeFlag & 128)) return o = null, r;
			let s = rr(r);
			if (s.type === di) return o = null, s;
			let c = s.type, l = Zi(Qn(s) ? s.type.__asyncResolved || {} : c), { include: u, exclude: d, max: f } = e;
			if (u && (!l || !tr(u, l)) || d && l && tr(d, l)) return s.shapeFlag &= -257, o = s, r;
			let p = s.key == null ? c : s.key, m = i.get(p);
			return s.el && (s = Ei(s), r.shapeFlag & 128 && (r.ssContent = s)), g = p, m ? (s.el = m.el, s.component = m.component, s.transition && Wn(s, s.transition), s.shapeFlag |= 512, a.delete(p), a.add(p)) : (a.add(p), f && a.size > parseInt(f, 10) && h(a.values().next().value)), s.shapeFlag |= 256, o = s, ci(r.type) ? r : s;
		};
	}
};
function tr(e, t) {
	return d(e) ? e.some((e) => tr(e, t)) : _(e) ? e.split(",").includes(t) : h(e) ? (e.lastIndex = 0, e.test(t)) : !1;
}
function nr(e) {
	e.shapeFlag &= -257, e.shapeFlag &= -513;
}
function rr(e) {
	return e.shapeFlag & 128 ? e.ssContent : e;
}
function ir(e, t, n = Ii, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			Be();
			let i = Bi(n), a = cn(t, n, e, r);
			return i(), Ve(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var ar = (e) => (t, n = Ii) => {
	(!Ui || e === "sp") && ir(e, (...e) => t(...e), n);
}, or = ar("m"), sr = ar("u"), cr = ar("bum"), lr = /* @__PURE__ */ Symbol.for("v-ndc");
function H(e, t, n, r) {
	let i, a = n && n[r], o = d(e);
	if (o || _(e)) {
		let n = o && /* @__PURE__ */ It(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ Rt(e), s = /* @__PURE__ */ Lt(e), e = et(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? Ut(Ht(e[n])) : Ht(e[n]) : e[n], n, void 0, a && a[n]);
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
function ur(e, t, n, r, i, a) {
	if (n ??= {}, Dn.ce || Dn.parent && Qn(Dn.parent) && Dn.parent.ce) {
		let e = a != null && n.key == null ? s({}, n, { key: a }) : n, i = Object.keys(e).length > 0;
		return t !== "default" && (e.name = t), W(), yi(U, null, [q("slot", e, r && r())], i ? -2 : 64);
	}
	let o = e[t];
	o && o._c && (o._d = !1);
	let c = pi.length;
	W();
	let l;
	try {
		let i = o && dr(o(n)), s = n.key || a || i && i.key;
		l = yi(U, { key: (s && !v(s) ? s : `_${t}`) + (!i && r ? "_fb" : "") }, i || (r ? r() : []), i && e._ === 1 ? 64 : -2);
	} catch (e) {
		for (let e = pi.length; e > c; e--) hi();
		throw e;
	} finally {
		o && o._c && (o._d = !0);
	}
	return !i && l.scopeId && (l.slotScopeIds = [l.scopeId + "-s"]), l;
}
function dr(e) {
	return e.some((e) => !bi(e) || !(e.type === di || e.type === U && !dr(e.children))) ? e : null;
}
var fr = (e) => e ? Hi(e) ? Xi(e) : fr(e.parent) : null, pr = /* @__PURE__ */ s(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => fr(e.parent),
	$root: (e) => fr(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => e.type,
	$forceUpdate: (e) => e.f ||= () => {
		bn(e.update);
	},
	$nextTick: (e) => e.n ||= vn.bind(e.proxy),
	$watch: (e) => r
}), mr = (e, n) => e !== t && !e.__isScriptSetup && u(e, n), hr = {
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
			else if (mr(i, n)) return s[n] = 1, i[n];
			else if (u(o, n)) return s[n] = 3, o[n];
			else if (r !== t && u(r, n)) return s[n] = 4, r[n];
			else s[n] = 0;
		}
		let d = pr[n], f, p;
		if (d) return n === "$attrs" && Ze(e.attrs, "get", ""), d(e);
		if ((f = c.__cssModules) && (f = f[n])) return f;
		if (r !== t && u(r, n)) return s[n] = 4, r[n];
		if (p = l.config.globalProperties, u(p, n)) return p[n];
	},
	set({ _: e }, t, n) {
		let { data: r, setupState: i, ctx: a } = e;
		return mr(i, t) ? (i[t] = n, !0) : u(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (a[t] = n, !0);
	},
	has({ _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: i, props: a, type: o } }, s) {
		let c;
		return !!(n[s] || mr(t, s) || u(a, s) || u(r, s) || u(pr, s) || u(i.config.globalProperties, s) || (c = o.__cssModules) && c[s]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? u(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function gr(e) {
	return d(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
function _r(e, t) {
	return !e || !t ? e || t : d(e) && d(t) ? e.concat(t) : s({}, gr(e), gr(t));
}
function vr() {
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
var yr = 0;
function br(e, t) {
	return function(n, r = null) {
		g(n) || (n = s({}, n)), r != null && !y(r) && (r = null);
		let i = vr(), a = /* @__PURE__ */ new WeakSet(), o = [], c = !1, l = i.app = {
			_uid: yr++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: $i,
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
					return u.appContext = i, s === !0 ? s = "svg" : s === !1 && (s = void 0), o && t ? t(u, a) : e(u, a, s), c = !0, l._container = a, a.__vue_app__ = l, Xi(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				c && (cn(o, l._instance, 16), e(null, l._container), delete l._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, l;
			},
			runWithContext(e) {
				let t = xr;
				xr = l;
				try {
					return e();
				} finally {
					xr = t;
				}
			}
		};
		return l;
	};
}
var xr = null;
function Sr(e, n, r = t) {
	let i = Li(), a = k(n), o = j(n), s = Cr(e, a), c = Zt((s, c) => {
		let l, u = t, d;
		return Ln(() => {
			let t = e[a];
			N(l, t) && (l = t, c());
		}), {
			get() {
				return s(), r.get ? r.get(l) : l;
			},
			set(e) {
				let s = r.set ? r.set(e) : e;
				if (!N(s, l) && !(u !== t && N(e, u))) return;
				let f = i.vnode.props, p = !!(f && (n in f || a in f || o in f) && (`onUpdate:${n}` in f || `onUpdate:${a}` in f || `onUpdate:${o}` in f));
				p || (l = e, c()), i.emit(`update:${n}`, s), N(e, u) && (N(e, s) && !N(s, d) || p && u !== t && !N(s, l)) && c(), u = e, d = s;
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
var Cr = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${k(t)}Modifiers`] || e[`${j(t)}Modifiers`];
function wr(e, n, ...r) {
	if (e.isUnmounted) return;
	let i = e.vnode.props || t, a = r, o = n.startsWith("update:"), s = o && Cr(i, n.slice(7));
	s && (s.trim && (a = r.map((e) => _(e) ? e.trim() : e)), s.number && (a = a.map(P)));
	let c, l = i[c = ee(n)] || i[c = ee(k(n))];
	!l && o && (l = i[c = ee(j(n))]), l && cn(l, e, 6, a);
	let u = i[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		e.emitted[c] = !0, cn(u, e, 6, a);
	}
}
function Tr(e, t, n = !1) {
	let r = t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {};
	return a ? (d(a) ? a.forEach((e) => o[e] = null) : s(o, a), y(e) && r.set(e, o), o) : (y(e) && r.set(e, null), null);
}
function Er(e, t) {
	return !e || !a(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), u(e, t[0].toLowerCase() + t.slice(1)) || u(e, j(t)) || u(e, t));
}
function Dr(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: s, attrs: c, emit: l, render: u, renderCache: d, props: f, data: p, setupState: m, ctx: h, inheritAttrs: g } = e, _ = kn(e), v, y;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			v = Oi(u.call(t, e, d, f, m, p, h)), y = c;
		} else {
			let e = t;
			v = Oi(e.length > 1 ? e(f, {
				attrs: c,
				slots: s,
				emit: l
			}) : e(f, null)), y = t.props ? c : Or(c);
		}
	} catch (t) {
		pi.length = 0, ln(t, e, 1), v = q(di);
	}
	let b = v;
	if (y && g !== !1) {
		let e = Object.keys(y), { shapeFlag: t } = b;
		e.length && t & 7 && (a && e.some(o) && (y = kr(y, a)), b = Ei(b, y, !1, !0));
	}
	return n.dirs && (b = Ei(b, null, !1, !0), b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs), n.transition && Wn(Bn(b.type) && Un(b) || b, n.transition), v = b, kn(_), v;
}
var Or = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || a(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, kr = (e, t) => {
	let n = {};
	for (let r in e) (!o(r) || !(r.slice(9) in t)) && (n[r] = e[r]);
	return n;
};
function Ar(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? jr(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (Mr(o, r, n) && !Er(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || jr(r, o, l) : !!o;
	return !1;
}
function jr(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (Mr(t, e, a) && !Er(n, a)) return !0;
	}
	return !1;
}
function Mr(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && y(r) && y(i) ? !he(r, i) : r !== i;
}
function Nr({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var Pr = {}, Fr = () => Object.create(Pr), Ir = (e) => Object.getPrototypeOf(e) === Pr;
function Lr(e, t, n, r = !1) {
	let i = {}, a = Fr();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), zr(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ Nt(i) : e.type.props ? i : a, e.attrs = a;
}
function Rr(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ Bt(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (Er(e.emitsOptions, o)) continue;
				let d = t[o];
				if (c) {
					if (u(a, o)) d !== a[o] && (a[o] = d, l = !0);
					else {
						let t = k(o);
						i[t] = Br(c, s, t, d, e, !1);
					}
				} else d !== a[o] && (a[o] = d, l = !0);
			}
		}
	} else {
		zr(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) (!t || !u(t, a) && ((r = j(a)) === a || !u(t, r))) && (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = Br(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) (!t || !u(t, e)) && (delete a[e], l = !0);
	}
	l && Qe(e.attrs, "set", "");
}
function zr(e, n, r, i) {
	let [a, o] = e.propsOptions, s = !1, c;
	if (n) for (let t in n) {
		if (E(t)) continue;
		let l = n[t], d;
		a && u(a, d = k(t)) ? !o || !o.includes(d) ? r[d] = l : (c ||= {})[d] = l : Er(e.emitsOptions, t) || (!(t in i) || l !== i[t]) && (i[t] = l, s = !0);
	}
	if (o) {
		let n = /* @__PURE__ */ Bt(r), i = c || t;
		for (let t = 0; t < o.length; t++) {
			let s = o[t];
			r[s] = Br(a, n, s, i[s], e, !u(i, s));
		}
	}
	return s;
}
function Br(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = u(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && g(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = Bi(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === j(n)) && (r = !0));
	}
	return r;
}
function Vr(e, r, i = !1) {
	let a = r.propsCache, o = a.get(e);
	if (o) return o;
	let c = e.props, l = {}, f = [];
	if (!c) return y(e) && a.set(e, n), n;
	if (d(c)) for (let e = 0; e < c.length; e++) {
		let n = k(c[e]);
		Hr(n) && (l[n] = t);
	}
	else if (c) for (let e in c) {
		let t = k(e);
		if (Hr(t)) {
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
function Hr(e) {
	return e[0] !== "$" && !E(e);
}
var Ur = (e) => e === "_" || e === "_ctx" || e === "$stable", Wr = (e) => d(e) ? e.map(Oi) : [Oi(e)], Gr = (e, t, n) => {
	if (t._n) return t;
	let r = An((...e) => Wr(t(...e)), n);
	return r._c = !1, r;
}, Kr = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (Ur(n)) continue;
		let i = e[n];
		if (g(i)) t[n] = Gr(n, i, r);
		else if (i != null) {
			let e = Wr(i);
			t[n] = () => e;
		}
	}
}, qr = (e, t) => {
	let n = Wr(t);
	e.slots.default = () => n;
}, Jr = (e, t, n) => {
	for (let r in t) (n || !Ur(r)) && (e[r] = t[r]);
}, Yr = (e, t, n) => {
	let r = e.slots = Fr();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (Jr(r, t, n), n && ne(r, "_", e, !0)) : Kr(t, r);
	} else t && qr(e, t);
}, Xr = (e, n, r) => {
	let { vnode: i, slots: a } = e, o = !0, s = t;
	if (i.shapeFlag & 32) {
		let e = n._;
		e ? r && e === 1 ? o = !1 : Jr(a, n, r) : (o = !n.$stable, Kr(n, a)), s = n;
	} else n && (qr(e, n), s = { default: 1 });
	if (o) for (let e in a) !Ur(e) && s[e] == null && delete a[e];
}, Zr = li;
function Qr(e) {
	return $r(e);
}
function $r(e, i) {
	let a = ae();
	a.__VUE__ = !0;
	let { insert: o, remove: s, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = r, insertStaticContent: _ } = e, v = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !xi(e, t) && (r = fe(e), F(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null);
		let { type: l, ref: u, shapeFlag: d } = t;
		switch (l) {
			case ui:
				y(e, t, n, r);
				break;
			case di:
				b(e, t, n, r);
				break;
			case fi:
				e ?? x(t, n, r, o);
				break;
			case U:
				M(e, t, n, r, i, a, o, s, c);
				break;
			default: d & 1 ? w(e, t, n, r, i, a, o, s, c) : d & 6 ? ee(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, he);
		}
		u != null && i ? Xn(u, e && e.ref, a, t || e, !t) : u == null && e && e.ref != null && Xn(e.ref, null, a, e, !0);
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
		if (d = e.el = l(e.type, a, m && m.is, m), h & 8 ? p(d, e.children) : h & 16 && O(e.children, d, null, r, i, ei(e, a), s, u), _ && Mn(e, null, r, "created"), D(d, e, e.scopeId, s, r), m) {
			for (let e in m) e !== "value" && !E(e) && c(d, e, null, m[e], a, r);
			"value" in m && c(d, "value", null, m.value, a), (f = m.onVnodeBeforeMount) && Mi(f, r, e);
		}
		_ && Mn(e, null, r, "beforeMount");
		let v = ni(i, g);
		v && g.beforeEnter(d), o(d, t, n), ((f = m && m.onVnodeMounted) || v || _) && Zr(() => {
			try {
				f && Mi(f, r, e), v && g.enter(d), _ && Mn(e, null, r, "mounted");
			} finally {}
		}, i);
	}, D = (e, t, n, r, i) => {
		if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || ci(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				D(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, O = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? ki(e[l]) : Oi(e[l]);
			v(null, c, t, n, r, i, a, o, s);
		}
	}, k = (e, n, r, i, a, o, s) => {
		let l = n.el = e.el, { patchFlag: u, dynamicChildren: d, dirs: f } = n;
		u |= e.patchFlag & 16;
		let m = e.props || t, h = n.props || t, g;
		if (r && ti(r, !1), (g = h.onVnodeBeforeUpdate) && Mi(g, r, n, e), f && Mn(n, e, r, "beforeUpdate"), r && ti(r, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (u = 0, s = !1, d = null), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? A(e.dynamicChildren, d, l, r, i, ei(n, a), o) : s || ie(e, n, l, null, r, i, ei(n, a), o, !1), u > 0) {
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
		((g = h.onVnodeUpdated) || f) && Zr(() => {
			g && Mi(g, r, n, e), f && Mn(n, e, r, "updated");
		}, i);
	}, A = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el && (c.type === U || !xi(c, l) || c.shapeFlag & 198) ? m(c.el) : n;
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
		h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), O(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (A(e.dynamicChildren, m, n, i, a, s, c), (t.key != null || i && t === i.subTree) && ri(e, t, !0)) : ie(e, t, n, f, i, a, s, c, l);
	}, ee = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : N(t, n, r, i, a, o, c) : ne(e, t, c);
	}, N = (e, t, n, r, i, a, o) => {
		let s = e.component = Fi(e, r, i);
		if ($n(e) && (s.ctx.renderer = he), Wi(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, P, o), !e.el) {
				let r = s.subTree = q(di);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else P(s, e, t, n, i, a, o);
	}, ne = (e, t, n) => {
		let r = t.component = e.component;
		if (Ar(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				re(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, r.vnode = t;
	}, P = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = ai(e);
					if (n) {
						t && (t.el = c.el, re(e, t, o)), n.asyncDep.then(() => {
							Zr(() => {
								e.isUnmounted || l();
							}, i);
						});
						return;
					}
				}
				let u = t, d;
				ti(e, !1), t ? (t.el = c.el, re(e, t, o)) : t = c, n && te(n), (d = t.props && t.props.onVnodeBeforeUpdate) && Mi(d, s, t, c), ti(e, !0);
				let f = Dr(e), p = e.subTree;
				e.subTree = f, v(p, f, m(p.el), fe(p), e, i, a), t.el = f.el, u === null && Nr(e, f.el), r && Zr(r, i), (d = t.props && t.props.onVnodeUpdated) && Zr(() => Mi(d, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = Qn(t);
				if (ti(e, !1), l && te(l), !m && (o = c && c.onVnodeBeforeMount) && Mi(o, d, t), ti(e, !0), s && _e) {
					let t = () => {
						e.subTree = Dr(e), _e(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = Dr(e);
					v(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && Zr(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					Zr(() => Mi(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && Qn(d.vnode) && d.vnode.shapeFlag & 256) && e.a && Zr(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new Te(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => bn(u), ti(e, !0), l();
	}, re = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, Rr(e, t.props, r, n), Xr(e, t.children, n), Be(), Cn(e), Ve();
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
		m & 8 ? (u & 16 && de(l, i, a), d !== l && p(n, d)) : u & 16 ? m & 16 ? se(l, d, n, r, i, a, o, s, c) : de(l, i, a, !0) : (u & 8 && p(n, ""), m & 16 && O(d, n, r, i, a, o, s, c));
	}, oe = (e, t, r, i, a, o, s, c, l) => {
		e ||= n, t ||= n;
		let u = e.length, d = t.length, f = Math.min(u, d), p = 0;
		for (; p < f; p++) {
			let n = t[p] = l ? ki(t[p]) : Oi(t[p]);
			v(e[p], n, r, null, a, o, s, c, l);
		}
		u > d ? de(e, a, o, !0, !1, f) : O(t, r, i, a, o, s, c, l, f);
	}, se = (e, t, r, i, a, o, s, c, l) => {
		let u = 0, d = t.length, f = e.length - 1, p = d - 1;
		for (; u <= f && u <= p;) {
			let n = e[u], i = t[u] = l ? ki(t[u]) : Oi(t[u]);
			if (xi(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			u++;
		}
		for (; u <= f && u <= p;) {
			let n = e[f], i = t[p] = l ? ki(t[p]) : Oi(t[p]);
			if (xi(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			f--, p--;
		}
		if (u > f) {
			if (u <= p) {
				let e = p + 1, n = e < d ? t[e].el : i;
				for (; u <= p;) v(null, t[u] = l ? ki(t[u]) : Oi(t[u]), r, n, a, o, s, c, l), u++;
			}
		} else if (u > p) for (; u <= f;) F(e[u], a, o, !0), u++;
		else {
			let m = u, h = u, g = /* @__PURE__ */ new Map();
			for (u = h; u <= p; u++) {
				let e = t[u] = l ? ki(t[u]) : Oi(t[u]);
				e.key != null && g.set(e.key, u);
			}
			let _, y = 0, b = p - h + 1, x = !1, S = 0, C = Array(b);
			for (u = 0; u < b; u++) C[u] = 0;
			for (u = m; u <= f; u++) {
				let n = e[u];
				if (y >= b) {
					F(n, a, o, !0);
					continue;
				}
				let i;
				if (n.key != null) i = g.get(n.key);
				else for (_ = h; _ <= p; _++) if (C[_ - h] === 0 && xi(n, t[_])) {
					i = _;
					break;
				}
				i === void 0 ? F(n, a, o, !0) : (C[i - h] = u + 1, i >= S ? S = i : x = !0, v(n, t[i], r, null, a, o, s, c, l), y++);
			}
			let w = x ? ii(C) : n;
			for (_ = w.length - 1, u = b - 1; u >= 0; u--) {
				let e = h + u, n = t[e], f = t[e + 1], p = e + 1 < d ? f.el || si(f) : i;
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
			c.move(e, t, n, he);
			return;
		}
		if (c === U) {
			o(a, t, n);
			for (let e = 0; e < u.length; e++) ce(u[e], t, n, r);
			o(e.anchor, t, n);
			return;
		}
		if (c === fi) {
			S(e, t, n);
			return;
		}
		if (r !== 2 && d & 1 && l) {
			if (r === 0) l.persisted && !a[Vn] ? o(a, t, n) : (l.beforeEnter(a), o(a, t, n), Zr(() => l.enter(a), i));
			else {
				let { leave: r, delayLeave: i, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? s(a) : o(a, t, n);
				}, d = () => {
					let e = a._isLeaving || !!a[Vn];
					a._isLeaving && a[Vn](!0), l.persisted && !e ? u() : r(a, () => {
						u(), c && c();
					});
				};
				i ? i(a, u, d) : d();
			}
		} else o(a, t, n);
	}, F = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if (d === -2 && (i = !1), s != null && (Be(), Xn(s, null, n, e, !0), Ve()), p != null && (t.renderCache[p] = void 0), u & 256) {
			t.ctx.deactivate(e);
			return;
		}
		let h = u & 1 && f, g = !Qn(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && Mi(_, t, e), u & 6) ue(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && Mn(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, he, r) : l && !l.hasOnce && (a !== U || d > 0 && d & 64) ? de(l, t, n, !1, !0) : (a === U && d & 384 || !i && u & 16) && de(c, t, n), r && le(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && Zr(() => {
			_ && Mi(_, t, e), h && Mn(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, le = (e) => {
		let { type: t, el: n, anchor: r, transition: i } = e;
		if (t === U) {
			I(n, r);
			return;
		}
		if (t === fi) {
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
	}, I = (e, t) => {
		let n;
		for (; e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, ue = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		oi(c), oi(l), r && te(r), i.stop(), a && (a.flags |= 8, F(o, e, t, n)), s && Zr(s, t), Zr(() => {
			e.isUnmounted = !0;
		}, t);
	}, de = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) F(e[o], t, n, r, i);
	}, fe = (e) => {
		if (e.shapeFlag & 6) return fe(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[zn];
		return n ? h(n) : t;
	}, pe = !1, me = (e, t, n) => {
		let r;
		e == null ? t._vnode && (F(t._vnode, null, null, !0), r = t._vnode.component) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e, pe ||= (pe = !0, Cn(r), wn(), !1);
	}, he = {
		p: v,
		um: F,
		m: ce,
		r: le,
		mt: N,
		mc: O,
		pc: ie,
		pbc: A,
		n: fe,
		o: e
	}, ge, _e;
	return i && ([ge, _e] = i(he)), {
		render: me,
		hydrate: ge,
		createApp: br(me, ge)
	};
}
function ei({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function ti({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function ni(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function ri(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (d(r) && d(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = ki(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && ri(t, a)), a.type === ui && (a.patchFlag === -1 && (a = i[e] = ki(a)), a.el = t.el), a.type === di && !a.el && (a.el = t.el);
	}
}
function ii(e) {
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
function ai(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : ai(t);
}
function oi(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function si(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	return t ? si(t.subTree) : null;
}
var ci = (e) => e.__isSuspense;
function li(e, t) {
	t && t.pendingBranch ? d(e) ? t.effects.push(...e) : t.effects.push(e) : Sn(e);
}
var U = /* @__PURE__ */ Symbol.for("v-fgt"), ui = /* @__PURE__ */ Symbol.for("v-txt"), di = /* @__PURE__ */ Symbol.for("v-cmt"), fi = /* @__PURE__ */ Symbol.for("v-stc"), pi = [], mi = null;
function W(e = !1) {
	pi.push(mi = e ? null : []);
}
function hi() {
	pi.pop(), mi = pi[pi.length - 1] || null;
}
var gi = 1;
function _i(e, t = !1) {
	gi += e, e < 0 && mi && t && (mi.hasOnce = !0);
}
function vi(e) {
	return e.dynamicChildren = gi > 0 ? mi || n : null, hi(), gi > 0 && mi && mi.push(e), e;
}
function G(e, t, n, r, i, a) {
	return vi(K(e, t, n, r, i, a, !0));
}
function yi(e, t, n, r, i) {
	return vi(q(e, t, n, r, i, !0));
}
function bi(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function xi(e, t) {
	return e.type === t.type && e.key === t.key;
}
var Si = ({ key: e }) => e ?? null, Ci = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : _(e) || /* @__PURE__ */ Wt(e) || g(e) ? {
	i: Dn,
	r: e,
	k: t,
	f: !!n
} : e);
function K(e, t = null, n = null, r = 0, i = null, a = e === U ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && Si(t),
		ref: t && Ci(t),
		scopeId: On,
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
		ctx: Dn
	};
	return s ? (Ai(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= _(n) ? 8 : 16), gi > 0 && !o && mi && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && mi.push(c), c;
}
var q = wi;
function wi(e, t = null, n = null, r = 0, i = null, a = !1) {
	if ((!e || e === lr) && (e = di), bi(e)) {
		let r = Ei(e, t, !0);
		return n && Ai(r, n), gi > 0 && !a && mi && (r.shapeFlag & 6 ? mi[mi.indexOf(e)] = r : mi.push(r)), r.patchFlag = -2, r;
	}
	if (Qi(e) && (e = e.__vccOpts), t) {
		t = Ti(t);
		let { class: e, style: n } = t;
		e && !_(e) && (t.class = I(e)), y(n) && (/* @__PURE__ */ zt(n) && !d(n) && (n = s({}, n)), t.style = oe(n));
	}
	let o = _(e) ? 1 : ci(e) ? 128 : Bn(e) ? 64 : y(e) ? 4 : g(e) ? 2 : 0;
	return K(e, t, n, r, i, o, a, !0);
}
function Ti(e) {
	return e ? /* @__PURE__ */ zt(e) || Ir(e) ? s({}, e) : e : null;
}
function Ei(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? ji(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && Si(l),
		ref: t && t.ref ? n && a ? d(a) ? a.concat(Ci(t)) : [a, Ci(t)] : Ci(t) : a,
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
		ssContent: e.ssContent && Ei(e.ssContent),
		ssFallback: e.ssFallback && Ei(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce
	};
	return c && r && Wn(u, c.clone(u)), u;
}
function J(e = " ", t = 0) {
	return q(ui, null, e, t);
}
function Di(e, t) {
	let n = q(fi, null, e);
	return n.staticCount = t, n;
}
function Y(e = "", t = !1) {
	return t ? (W(), yi(di, null, e)) : q(di, null, e);
}
function Oi(e) {
	return e == null || typeof e == "boolean" ? q(di) : d(e) ? q(U, null, e.slice()) : bi(e) ? ki(e) : q(ui, null, String(e));
}
function ki(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : Ei(e);
}
function Ai(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (d(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), Ai(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !Ir(t) ? t._ctx = Dn : r === 3 && Dn && (Dn.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (g(t)) {
		if (r & 65) {
			Ai(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: Dn
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [J(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function ji(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = I([t.class, r.class]));
		else if (e === "style") t.style = oe([t.style, r.style]);
		else if (a(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(d(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !o(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function Mi(e, t, n, r = null) {
	cn(e, t, 7, [n, r]);
}
var Ni = vr(), Pi = 0;
function Fi(e, n, r) {
	let i = e.type, a = (n ? n.appContext : e.appContext) || Ni, o = {
		uid: Pi++,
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
		scope: new be(!0),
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
		propsOptions: Vr(i, a),
		emitsOptions: Tr(i, a),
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
	return o.ctx = { _: o }, o.root = n ? n.root : o, o.emit = wr.bind(null, o), e.ce && e.ce(o), o;
}
var Ii = null, Li = () => Ii || Dn, Ri, zi;
{
	let e = ae(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	Ri = t("__VUE_INSTANCE_SETTERS__", (e) => Ii = e), zi = t("__VUE_SSR_SETTERS__", (e) => Ui = e);
}
var Bi = (e) => {
	let t = Ii;
	return Ri(e), e.scope.on(), () => {
		e.scope.off(), Ri(t);
	};
}, Vi = () => {
	Ii && Ii.scope.off(), Ri(null);
};
function Hi(e) {
	return e.vnode.shapeFlag & 4;
}
var Ui = !1;
function Wi(e, t = !1, n = !1) {
	t && zi(t);
	let { props: r, children: i } = e.vnode, a = Hi(e);
	Lr(e, r, a, t), Yr(e, i, n || t);
	let o = a ? Gi(e, t) : void 0;
	return t && zi(!1), o;
}
function Gi(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, hr);
	let { setup: r } = n;
	if (r) {
		Be();
		let n = e.setupContext = r.length > 1 ? Yi(e) : null, i = Bi(e), a = sn(r, e, 0, [e.props, n]), o = b(a);
		if (Ve(), i(), (o || e.sp) && !Qn(e) && qn(e), o) {
			if (a.then(Vi, Vi), t) return a.then((n) => {
				zi(!0);
				try {
					Ki(e, n, t);
				} finally {
					zi(!1);
				}
			}).catch((t) => {
				ln(t, e, 0);
			});
			e.asyncDep = a;
		} else Ki(e, a, t);
	} else qi(e, t);
}
function Ki(e, t, n) {
	g(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : y(t) && (e.setupState = Yt(t)), qi(e, n);
}
function qi(e, t, n) {
	let i = e.type;
	e.render ||= i.render || r;
}
var Ji = { get(e, t) {
	return Ze(e, "get", ""), e[t];
} };
function Yi(e) {
	return {
		attrs: new Proxy(e.attrs, Ji),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function Xi(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(Yt(Vt(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in pr) return pr[n](e);
		},
		has(e, t) {
			return t in e || t in pr;
		}
	}) : e.proxy;
}
function Zi(e, t = !0) {
	return g(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Qi(e) {
	return g(e) && "__vccOpts" in e;
}
var X = (e, t) => /* @__PURE__ */ $t(e, t, Ui), $i = "3.5.42", ea = void 0, ta = typeof window < "u" && window.trustedTypes;
if (ta) try {
	ea = /* @__PURE__ */ ta.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var na = ea ? (e) => ea.createHTML(e) : (e) => e, ra = "http://www.w3.org/2000/svg", ia = "http://www.w3.org/1998/Math/MathML", aa = typeof document < "u" ? document : null, oa = aa && /* @__PURE__ */ aa.createElement("template"), sa = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? aa.createElementNS(ra, e) : t === "mathml" ? aa.createElementNS(ia, e) : n ? aa.createElement(e, { is: n }) : aa.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => aa.createTextNode(e),
	createComment: (e) => aa.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => aa.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			oa.innerHTML = na(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = oa.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, ca = /* @__PURE__ */ Symbol("_vtc");
function la(e, t, n) {
	let r = e[ca];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var ua = /* @__PURE__ */ Symbol("_vod"), da = /* @__PURE__ */ Symbol("_vsh"), fa = {
	name: "show",
	beforeMount(e, { value: t }, { transition: n }) {
		e[ua] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : pa(e, t);
	},
	mounted(e, { value: t }, { transition: n }) {
		n && t && n.enter(e);
	},
	updated(e, { value: t, oldValue: n }, { transition: r }) {
		!t != !n && (r ? t ? (r.beforeEnter(e), pa(e, !0), r.enter(e)) : r.leave(e, () => {
			pa(e, !1);
		}) : pa(e, t));
	},
	beforeUnmount(e, { value: t }) {
		pa(e, t);
	}
};
function pa(e, t) {
	e.style.display = t ? e[ua] : "none", e[da] = !t;
}
var ma = /* @__PURE__ */ Symbol(""), ha = /(?:^|;)\s*display\s*:/;
function ga(e, t, n) {
	let r = e.style, i = _(n), a = !1;
	if (n && !i) {
		if (t) {
			if (_(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? va(r, t, "");
			}
			else for (let e in t) n[e] ?? va(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? va(r, i, "") : Sa(e, i, !_(t) && t ? t[i] : void 0, o) || va(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[ma];
			e && (n += ";" + e), r.cssText = n, a = ha.test(n);
		}
	} else t && e.removeAttribute("style");
	ua in e && (e[ua] = a ? r.display : "", e[da] && (r.display = "none"));
}
var _a = /\s*!important$/;
function va(e, t, n) {
	if (d(n)) n.forEach((n) => va(e, t, n));
	else if (n ??= "", t.startsWith("--")) _a.test(n) ? e.setProperty(t, n.replace(_a, ""), "important") : e.setProperty(t, n);
	else {
		let r = xa(e, t);
		_a.test(n) ? e.setProperty(j(r), n.replace(_a, ""), "important") : e[r] = n;
	}
}
var ya = [
	"Webkit",
	"Moz",
	"ms"
], ba = {};
function xa(e, t) {
	let n = ba[t];
	if (n) return n;
	let r = k(t);
	if (r !== "filter" && r in e) return ba[t] = r;
	r = M(r);
	for (let n = 0; n < ya.length; n++) {
		let i = ya[n] + r;
		if (i in e) return ba[t] = i;
	}
	return t;
}
function Sa(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && _(r) && n === r;
}
var Ca = "http://www.w3.org/1999/xlink";
function wa(e, t, n, r, i, a = de(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Ca, t.slice(6, t.length)) : e.setAttributeNS(Ca, t, n) : n == null || a && !fe(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : v(n) ? String(n) : n);
}
function Ta(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? na(n) : n);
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
		r === "boolean" ? n = fe(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function Ea(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function Da(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var Oa = /* @__PURE__ */ Symbol("_vei");
function ka(e, t, n, r, i = null) {
	let a = e[Oa] || (e[Oa] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = Ma(t);
		r ? Ea(e, n, a[t] = Ia(r, i), s) : o && (Da(e, n, o, s), a[t] = void 0);
	}
}
var Aa = /(Once|Passive|Capture)$/, ja = /^on:?(?:Once|Passive|Capture)$/;
function Ma(e) {
	let t, n;
	for (; (n = e.match(Aa)) && !ja.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : j(e.slice(2)), t];
}
var Na = 0, Pa = /* @__PURE__ */ Promise.resolve(), Fa = () => Na ||= (Pa.then(() => Na = 0), Date.now());
function Ia(e, t) {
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
				e && cn(e, t, 5, a);
			}
		} else cn(r, t, 5, [e]);
	};
	return n.value = e, n.attached = Fa(), n;
}
var La = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Ra = (e, t, n, r, i, s) => {
	let c = i === "svg";
	t === "class" ? la(e, r, c) : t === "style" ? ga(e, n, r) : a(t) ? o(t) || ka(e, t, n, r, s) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : za(e, t, r, c)) ? (Ta(e, t, r), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && wa(e, t, r, c, s, t !== "value")) : e._isVueCE && (Ba(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !_(r))) ? Ta(e, k(t), r, s, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), wa(e, t, r, c));
};
function za(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && La(t) && g(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return La(t) && _(n) ? !1 : t in e;
}
function Ba(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = k(t);
	return Array.isArray(n) ? n.some((e) => k(e) === r) : Object.keys(n).some((e) => k(e) === r);
}
var Va = {};
// @__NO_SIDE_EFFECTS__
function Ha(e, t, n) {
	let r = /* @__PURE__ */ Gn(e, t);
	w(r) && (r = s({}, r, t));
	class i extends Wa {
		constructor(e) {
			super(r, e, n);
		}
	}
	return i.def = r, i;
}
var Ua = typeof HTMLElement < "u" ? HTMLElement : class {}, Wa = class e extends Ua {
	constructor(e, t = {}, n = _o) {
		super(), this._def = e, this._props = t, this._createApp = n, this._isVueCE = !0, this._instance = null, this._app = null, this._nonce = this._def.nonce, this._connected = !1, this._resolved = !1, this._patching = !1, this._dirty = !1, this._numberProps = null, this._styleChildren = /* @__PURE__ */ new WeakSet(), this._styleAnchors = /* @__PURE__ */ new WeakMap(), this._ob = null, this.shadowRoot && n !== _o ? this._root = this.shadowRoot : e.shadowRoot === !1 ? this._root = this : (this.attachShadow(s({}, e.shadowRootOptions, { mode: "open" })), this._root = this.shadowRoot);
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
		this._connected = !1, vn(() => {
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
				(t === Number || t && t.type === Number) && (e in this._props && (this._props[e] = re(this._props[e])), (i ||= /* @__PURE__ */ Object.create(null))[k(e)] = !0);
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
		if (t) for (let e in t) u(this, e) || Object.defineProperty(this, e, { get: () => B(t[e]) });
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
		let t = this.hasAttribute(e), n = t ? this.getAttribute(e) : Va, r = k(e);
		t && this._numberProps && this._numberProps[r] && (n = re(n)), this._setProp(r, n, !1, !0);
	}
	_getProp(e) {
		return this._props[e];
	}
	_setProp(e, t, n = !0, r = !1) {
		if (t !== this._props[e] && (this._dirty = !0, t === Va ? delete this._props[e] : (this._props[e] = t, e === "key" && this._app && (this._app._ceVNode.key = t)), r && this._instance && this._update(), n)) {
			let n = this._ob;
			n && (this._processMutations(n.takeRecords()), n.disconnect()), t === !0 ? this.setAttribute(j(e), "") : typeof t == "string" || typeof t == "number" ? this.setAttribute(j(e), t + "") : t || this.removeAttribute(j(e)), n && n.observe(this, { attributes: !0 });
		}
	}
	_update() {
		let e = this._createVNode();
		this._app && (e.appContext = this._app._context), go(e, this._root);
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
function Ga(e) {
	let t = Li();
	return t && t.ce || null;
}
var Ka = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return d(t) ? (e) => te(t, e) : t;
};
function qa(e) {
	e.target.composing = !0;
}
function Ja(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var Ya = /* @__PURE__ */ Symbol("_assign"), Xa = /* @__PURE__ */ Symbol("_initialValue");
function Za(e, t, n) {
	return t && (e = e.trim()), n && (e = P(e)), e;
}
var Qa = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e.parentNode && (e.type === "text" ? e[Xa] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[Xa] = e.defaultValue.replace(/\r\n?/g, "\n"))), e[Ya] = Ka(i);
		let a = r || i.props && i.props.type === "number";
		Ea(e, t ? "change" : "input", (t) => {
			t.target.composing || e[Ya](Za(e.value, n, a));
		}), (n || a) && Ea(e, "change", () => {
			e.value = Za(e.value, n, a);
		}), t || (Ea(e, "compositionstart", qa), Ea(e, "compositionend", Ja), Ea(e, "change", Ja));
	},
	mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
		let i = t ?? "", a = e[Xa];
		delete e[Xa], a !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== a ? e[Ya](Za(e.value, n, r)) : e.value = i;
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[Ya] = Ka(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? P(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, $a = {
	deep: !0,
	created(e, t, n) {
		e[Ya] = Ka(n), Ea(e, "change", () => {
			let t = e._modelValue, n = ao(e), r = e.checked, i = e[Ya];
			if (d(t)) {
				let e = ge(t, n), a = e !== -1;
				if (r && !a) i(t.concat(n));
				else if (!r && a) {
					let n = [...t];
					n.splice(e, 1), i(n);
				}
			} else if (p(t)) {
				let e = new Set(t);
				r ? e.add(n) : e.delete(n), i(e);
			} else i(oo(e, r));
		});
	},
	mounted: eo,
	beforeUpdate(e, t, n) {
		e[Ya] = Ka(n), eo(e, t, n);
	}
};
function eo(e, { value: t, oldValue: n }, r) {
	e._modelValue = t;
	let i;
	if (d(t)) i = ge(t, r.props.value) > -1;
	else if (p(t)) i = t.has(r.props.value);
	else {
		if (t === n) return;
		i = he(t, oo(e, !0));
	}
	e.checked !== i && (e.checked = i);
}
var to = {
	created(e, { value: t }, n) {
		e.checked = he(t, n.props.value), e[Ya] = Ka(n), Ea(e, "change", () => {
			e[Ya](ao(e));
		});
	},
	beforeUpdate(e, { value: t, oldValue: n }, r) {
		e[Ya] = Ka(r), t !== n && (e.checked = he(t, r.props.value));
	}
}, no = {
	deep: !0,
	created(e, { value: t, modifiers: { number: n } }, r) {
		e._modelValue = t, Ea(e, "change", () => {
			let t = Array.prototype.filter.call(e.options, (e) => e.selected).map((e) => n ? P(ao(e)) : ao(e)), r = e.multiple, i = r ? p(e._modelValue) ? new Set(t) : t : t[0], a = e._pendingValue = [r, r ? d(i) ? t.slice() : t : i];
			try {
				e[Ya](i);
			} finally {
				vn(() => {
					e._pendingValue === a && (e._pendingValue = void 0);
				});
			}
		}), e[Ya] = Ka(r);
	},
	mounted(e, { value: t }) {
		io(e, t);
	},
	beforeUpdate(e, { value: t }, n) {
		e._modelValue = t, e[Ya] = Ka(n);
	},
	updated(e, { value: t }) {
		let n = e._pendingValue;
		e._pendingValue = void 0, (!n || n[0] !== e.multiple || !ro(t, n[1], n[0])) && io(e, t);
	}
};
function ro(e, t, n) {
	if (!n || d(e)) return he(e, t);
	if (p(e)) {
		if (e.size !== t.length) return !1;
		for (let n of t) if (!e.has(n)) return !1;
		return !0;
	}
	return !1;
}
function io(e, t) {
	let n = e.multiple, r = d(t);
	if (!n || r || p(t)) {
		for (let i = 0, a = e.options.length; i < a; i++) {
			let a = e.options[i], o = ao(a);
			if (n) {
				if (r) {
					let e = typeof o;
					a.selected = e === "string" || e === "number" ? t.some((e) => String(e) === String(o)) : ge(t, o) > -1;
				} else a.selected = t.has(o);
			} else if (he(ao(a), t)) {
				e.selectedIndex !== i && (e.selectedIndex = i);
				return;
			}
		}
		!n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
	}
}
function ao(e) {
	return "_value" in e ? e._value : e.value;
}
function oo(e, t) {
	let n = t ? "_trueValue" : "_falseValue";
	return n in e ? e[n] : t;
}
var so = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], co = {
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
	exact: (e, t) => so.some((n) => e[`${n}Key`] && !t.includes(n))
}, lo = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = co[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, uo = {
	esc: "escape",
	space: " ",
	up: "arrow-up",
	left: "arrow-left",
	right: "arrow-right",
	down: "arrow-down",
	delete: "backspace"
}, fo = (e, t) => {
	let n = e._withKeys ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n) => {
		if (!("key" in n)) return;
		let r = j(n.key);
		if (t.some((e) => e === r || uo[e] === r)) return e(n);
	}));
}, po = /* @__PURE__ */ s({ patchProp: Ra }, sa), mo;
function ho() {
	return mo ||= Qr(po);
}
var go = ((...e) => {
	ho().render(...e);
}), _o = ((...e) => {
	let t = ho().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = yo(e);
		if (!r) return;
		let i = t._component;
		!g(i) && !i.render && !i.template && (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, vo(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function vo(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function yo(e) {
	return _(e) ? document.querySelector(e) : e;
}
//#endregion
//#region src/components/DashboardIcon.vue?vue&type=script&setup=true&lang.ts
var bo = ["d"], xo = /*@__PURE__*/ Gn({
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
			grid: "M4 20 20 4M8 4h12v12",
			temperature: "M9 13V5a3 3 0 0 1 6 0v8a5 5 0 1 1-6 0M12 17v-6"
		};
		return (n, r) => (W(), G("svg", {
			class: I(["dashboard-icon", e.badge && ["card-icon", "card-icon--" + e.name]]),
			width: "20",
			height: "20",
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			"stroke-width": "1.8",
			"stroke-linecap": "round",
			"stroke-linejoin": "round",
			"aria-hidden": "true"
		}, [K("path", { d: t[e.name] }, null, 8, bo)], 2));
	}
}), So = ".dashboard-icon{flex:none}.heading-icon{vertical-align:-.24em;color:var(--sax-green,var(--primary-color,#006e5c));margin-inline-end:7px}.card-icon{box-sizing:border-box;width:44px;height:44px;color:var(--sax-green,var(--primary-color,#006e5c));background:color-mix(in srgb, currentColor 11%, var(--sax-surface,var(--card-background-color,#fff)));border-radius:14px;padding:11px}.card-icon--tariff{color:color-mix(in srgb, #9167fe 65%, var(--primary-text-color,#152e32))}.card-icon--sun{color:color-mix(in srgb, #ef8800 65%, var(--primary-text-color,#152e32))}.card-icon--calendar,.card-icon--chart{color:color-mix(in srgb, #398bff 65%, var(--primary-text-color,#152e32))}@container sax-content (width<=679px){.card-icon{width:39px;height:39px;padding:8.5px}}", Co = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, Z = /*#__PURE__*/ Co(xo, [["styles", [So]]]), wo = {
	class: "section-art",
	viewBox: "0 0 106 86",
	fill: "none",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"aria-hidden": "true",
	focusable: "false"
}, To = ["id"], Eo = ["id"], Do = ["id"], Oo = ["id"], ko = ["id"], Ao = ["id"], jo = ["id"], Mo = ["fill"], No = { key: 0 }, Po = ["fill"], Fo = ["fill"], Io = ["fill"], Lo = ["fill"], Ro = ["fill"], zo = { transform: "rotate(18 81 30)" }, Bo = ["fill"], Vo = ["fill"], Ho = { key: 1 }, Uo = ["fill"], Wo = ["fill"], Go = ["fill"], Ko = ["fill"], qo = { key: 2 }, Jo = ["fill"], Yo = ["transform"], Xo = ["transform"], Zo = ["fill"], Qo = ["fill"], $o = { key: 3 }, es = ["transform"], ts = ["fill"], ns = { key: 0 }, rs = ["fill"], is = ["fill"], as = { key: 1 }, os = ["fill"], ss = /*#__PURE__*/ Co(/* @__PURE__ */ Gn({
	__name: "SectionArt",
	props: { page: { type: null } },
	setup(e) {
		let t = "section-" + Kn(), n = (e) => "url(#" + t + "-" + e + ")";
		return (r, i) => (W(), G("svg", wo, [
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
				]], 8, To),
				K("linearGradient", {
					id: t + "-edge",
					x1: "0",
					x2: "0",
					y2: "1"
				}, [...i[1] ||= [K("stop", { "stop-color": "#0eba9a" }, null, -1), K("stop", {
					offset: "1",
					"stop-color": "#005c59"
				}, null, -1)]], 8, Eo),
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
				]], 8, Do),
				K("linearGradient", {
					id: t + "-light",
					x2: ".45",
					y2: "1"
				}, [...i[3] ||= [K("stop", { "stop-color": "#fff" }, null, -1), K("stop", {
					offset: "1",
					"stop-color": "#b5f3ed"
				}, null, -1)]], 8, Oo),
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
				]], 8, ko),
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
				]], 8, Ao),
				K("radialGradient", { id: t + "-shadow" }, [...i[6] ||= [K("stop", {
					"stop-color": "#007466",
					"stop-opacity": ".26"
				}, null, -1), K("stop", {
					offset: "1",
					"stop-color": "#007466",
					"stop-opacity": "0"
				}, null, -1)]], 8, jo)
			]),
			K("ellipse", {
				cx: "53",
				cy: "73",
				rx: "50",
				ry: "12",
				fill: n("shadow")
			}, null, 8, Mo),
			e.page === "laden" ? (W(), G("g", No, [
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
				}, null, 8, Po),
				K("path", {
					d: "M14 22q0-6 6-4l19 8q5 2 5 8v39q0 5-6 3L18 66q-4-2-4-7Z",
					fill: n("mint")
				}, null, 8, Fo),
				K("path", {
					d: "M16 17 38 7q4-2 9 0l20 8q5 2 0 5L47 30q-4 2-9 0L17 21q-4-2-1-4Z",
					fill: n("light"),
					stroke: "#dcfff8",
					"stroke-width": "1.5"
				}, null, 8, Io),
				i[10] ||= K("path", {
					d: "m22 22 17 7q4 2 4 7v37",
					stroke: "#bffff1",
					"stroke-width": "1.5"
				}, null, -1),
				K("path", {
					d: "M33 11v7a9 4.5 0 0 0 18 0v-7",
					fill: n("edge")
				}, null, 8, Lo),
				K("ellipse", {
					cx: "42",
					cy: "11",
					rx: "9",
					ry: "4.5",
					fill: n("light"),
					stroke: "#7abaaa"
				}, null, 8, Ro),
				i[11] ||= K("path", {
					d: "m31 35-11 13 8 3-2 11 11-14-8-3Z",
					fill: "#f3fffd"
				}, null, -1),
				K("g", zo, [
					i[7] ||= K("path", {
						d: "M76 28V18m12 10V18",
						stroke: "#558783",
						"stroke-width": "4"
					}, null, -1),
					K("path", {
						d: "M72 27h20v7a10 10 0 0 1-20 0Z",
						fill: n("mint")
					}, null, 8, Bo),
					K("rect", {
						x: "69",
						y: "25",
						width: "26",
						height: "6",
						rx: "3",
						fill: n("light"),
						stroke: "#64b7a8"
					}, null, 8, Vo)
				])
			])) : e.page === "netzdienliches-laden" ? (W(), G("g", Ho, [
				K("circle", {
					cx: "69",
					cy: "29",
					r: "18",
					fill: n("gold")
				}, null, 8, Uo),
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
				}, null, 8, Wo),
				K("path", {
					d: "m10 52 24-32 60 26-34 24Z",
					fill: n("edge"),
					stroke: "#85d7ce",
					"stroke-width": "2"
				}, null, 8, Go),
				K("path", {
					d: "m12 51 22-29 54 24-28 22Z",
					fill: n("mint")
				}, null, 8, Ko),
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
			])) : e.page === "ersparnis" ? (W(), G("g", qo, [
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
				}, null, 8, Jo),
				(W(), G(U, null, H([0, 1], (e) => K("g", {
					key: e,
					transform: e ? "translate(33,8)" : "translate(69,0)"
				}, [(W(!0), G(U, null, H(e ? 2 : 4, (e) => (W(), G("g", {
					key: e,
					transform: "translate(0," + (72 - e * 10) + ")"
				}, [
					K("path", {
						d: "M-21 0v8a21 8 0 0 0 42 0V0",
						fill: n("rim"),
						stroke: "#d88a21"
					}, null, 8, Zo),
					K("ellipse", {
						rx: "21",
						ry: "8",
						fill: n("gold"),
						stroke: "#fff4af",
						"stroke-width": "1.6"
					}, null, 8, Qo),
					i[16] ||= K("ellipse", {
						rx: "15",
						ry: "5",
						stroke: "#efa631",
						"stroke-width": "1.2"
					}, null, -1)
				], 8, Xo))), 128))], 8, Yo)), 64))
			])) : (W(), G("g", $o, [(W(!0), G(U, null, H(e.page === "tarifvergleich" ? 2 : 1, (t) => (W(), G("g", {
				key: t,
				transform: e.page === "stromtarif" ? "translate(12 0)" : t === 2 ? "translate(35 3) rotate(13 40 43)" : "translate(2 3) rotate(-12 40 43)"
			}, [
				K("path", {
					d: "M16 10q0-5 5-5h32l14 14v47q0 5-5 5H21q-5 0-5-5Z",
					fill: n(t === 1 ? "violet" : "mint"),
					stroke: "#746ac8",
					"stroke-opacity": ".35"
				}, null, 8, ts),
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
			], 8, es))), 128)), e.page === "stromtarif" ? (W(), G("g", ns, [
				K("circle", {
					cx: "74",
					cy: "59",
					r: "20",
					fill: n("rim")
				}, null, 8, rs),
				K("circle", {
					cx: "71",
					cy: "57",
					r: "19",
					fill: n("gold"),
					stroke: "#fff5a9",
					"stroke-width": "2"
				}, null, 8, is),
				i[21] ||= K("path", {
					d: "M77 48a9 10 0 1 0 0 18m-16-11h13m-13 5h11",
					stroke: "#a5590e",
					"stroke-width": "3.5"
				}, null, -1)
			])) : (W(), G("g", as, [K("circle", {
				cx: "58",
				cy: "60",
				r: "18",
				fill: n("edge"),
				stroke: "#a6ffeb",
				"stroke-width": "2"
			}, null, 8, os), i[22] ||= K("path", {
				d: "m49 60 6 6 12-13",
				stroke: "white",
				"stroke-width": "4"
			}, null, -1)]))]))
		]));
	}
}), [["styles", [".section-art{pointer-events:none;flex:none;width:84px;height:auto}@container sax-content (width<=679px){.section-art{width:62px}}@container sax-content (width<=345px){.section-art{width:48px}}"]]]), cs = [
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
], ls = [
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
		path: "netzdienliches-laden",
		de: "Ladepause",
		en: "Charging pause",
		parent: "laden"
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
function us(e, t) {
	let n = e.split(/[?#]/, 1)[0].replace(/\/+$/, "");
	return (n.startsWith(`${t}/`) ? n.slice(t.length) : n === t ? "" : n).replace(/^\//, "") || cs[0].path;
}
var ds = {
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
function fs(e) {
	return {
		comma_decimal: "en-US",
		decimal_comma: "de-DE",
		space_comma: "fr-FR"
	}[e?.locale?.number_format ?? ""] ?? e?.locale?.language ?? e?.language ?? "en";
}
function ps(e, t, n = 2) {
	let r = Q(e);
	return r === null ? null : new Intl.NumberFormat(fs(t), {
		minimumFractionDigits: n,
		maximumFractionDigits: n,
		useGrouping: t?.locale?.number_format !== "none"
	}).format(r);
}
function ms(e, t, n = {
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
function hs(e, t) {
	let n = (e) => /^\d{4}-\d{2}-\d{2}$/.test(e) && Number(e.slice(0, 4)) > 0 && Number.isFinite(Date.parse(`${e}T00:00:00Z`)) && (/* @__PURE__ */ new Date(`${e}T00:00:00Z`)).toISOString().slice(0, 10) === e;
	return n(e) && n(t) && e <= t;
}
function gs(e) {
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
function _s(e, t, n) {
	let r = /* @__PURE__ */ Gt(null), i = /* @__PURE__ */ z(!1), a = /* @__PURE__ */ z(null), o, s = 0, c = !1;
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
					first_weekday: gs(u),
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
		if (!hs(e, t)) {
			a.value = "invalid";
			return;
		}
		o = {
			start_date: e,
			end_date: t
		}, l();
	}
	return V([
		() => e()?.connection,
		t,
		n,
		() => gs(e()),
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
	}, { immediate: !0 }), Se(() => {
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
var vs = {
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
}, ys = Symbol("sax-dashboard");
function bs(e) {
	return typeof e != "string" || e.length !== 5 && e.length !== 8 || !/^([01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/.test(e) ? null : e.length === 5 ? `${e}:00` : e;
}
function xs(e, t, n, r, i) {
	let a = vs[r];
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
function Ss(e, t) {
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
			let e = bs(t);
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
function Cs(e, t) {
	let n = X(() => e()?.language.toLowerCase().startsWith("de") ? "de" : "en"), r = /* @__PURE__ */ Gt(null), i = /* @__PURE__ */ z(!1), a = /* @__PURE__ */ z(!1), o = /* @__PURE__ */ z(null), s = X(() => o.value ? vs[n.value][o.value] : null), c = /* @__PURE__ */ Gt([]), l = /* @__PURE__ */ Mt(/* @__PURE__ */ new Map()), u = /* @__PURE__ */ Mt(/* @__PURE__ */ new Map()), d = (e, n) => JSON.stringify([
		t(),
		e,
		n
	]), f = 0;
	function p(e = !0) {
		e && (f += 1, r.value = null), i.value = !1, c.value = [];
		for (let [e, t] of l) t.pending ? t.error = null : l.delete(e);
	}
	let m = V([
		() => e()?.connection,
		t,
		() => e()?.language
	], ([n, r, s], u, d) => {
		if (p(n !== u?.[0] || r !== u?.[1]), o.value = null, a.value = n?.connected ?? !1, !n || !r) return;
		let f = !1, m, h = 0;
		function g(e) {
			try {
				Promise.resolve(e()).catch(() => {});
			} catch {}
		}
		function _(e = !0) {
			h += 1, p(e), m && g(m), m = void 0;
		}
		function v() {
			if (f || !n || !n.connected) return;
			_(!1), a.value = !0, o.value = null;
			let e = h;
			n.subscribeMessage((t) => {
				if (f || e !== h || !a.value) return;
				c.value = t.entities;
				let n = new Set(t.entities.map((e) => e.entity_id));
				for (let e of l.keys()) !n.has(e) && !l.get(e)?.pending && l.delete(e);
				i.value = !0, o.value = null;
			}, {
				type: "sax_power/dashboard/subscribe",
				entry_id: r,
				language: s || "en"
			}, { resubscribe: !1 }).then((t) => {
				f || e !== h ? g(t) : m = t;
			}).catch(() => {
				!f && e === h && (p(), o.value = "loadFailed");
			});
		}
		function y() {
			f || (a.value = !1, _(), o.value = "disconnected");
		}
		n.addEventListener("ready", v), n.addEventListener("disconnected", y), n.addEventListener("reconnect-error", y), n.connected ? v() : o.value = "disconnected", d(() => {
			f = !0, n.removeEventListener("ready", v), n.removeEventListener("disconnected", y), n.removeEventListener("reconnect-error", y), _(e()?.connection !== n || t() !== r);
		});
	}, {
		immediate: !0,
		flush: "sync"
	});
	Se(() => {
		m(), p(), a.value = !1;
	});
	function h(t, r) {
		let i = c.value.find((e) => e.domain === t && e.key === r);
		if (!i) return null;
		let o = e(), s = o?.states[i.entity_id], f = a.value && !!s && s.state !== "unknown" && s.state !== "unavailable", p = u.get(d(t, r)) ?? l.get(i.entity_id);
		return {
			metadata: i,
			state: s,
			available: f,
			name: i.name ?? (typeof s?.attributes.friendly_name == "string" ? s.attributes.friendly_name : i.key),
			displayValue: xs(o, i, s, n.value, a.value),
			canControl: f && i.can_control && !!o?.callService,
			pending: p?.pending ?? !1,
			error: p?.error ? vs[n.value][p.error] : null
		};
	}
	async function g(t, n, r) {
		let a = h(t, n);
		if (!a || a.pending) return !1;
		let o = /* @__PURE__ */ Mt({
			pending: !1,
			error: null
		});
		l.set(a.metadata.entity_id, o);
		let s = e();
		if (!a.canControl || !s?.callService || !i.value) return o.error = "forbidden", !1;
		let c = Ss(a, r);
		if (!c) return o.error = "invalid", !1;
		if (t === "number" && (n === "timed_charge_max_soc" || n === "timed_charge_min_soc")) {
			let e = n === "timed_charge_max_soc", t = h("number", e ? "timed_charge_min_soc" : "timed_charge_max_soc"), r = t?.available ? Q(t.state?.state) : null, i = Number(c.data.value);
			if (r !== null && (e ? i < r : i > r)) return o.error = "timedSocOrder", !1;
		}
		o.pending = !0;
		let p = d(t, n);
		u.set(p, o);
		let m = f, g = () => m === f && l.get(a.metadata.entity_id) === o && h(t, n)?.metadata.entity_id === a.metadata.entity_id;
		try {
			return await s.callService(t, c.service, c.data, { entity_id: a.metadata.entity_id }, !1), g();
		} catch (e) {
			return g() && (o.error = "failed", e && typeof e == "object" && "translation_domain" in e && e.translation_domain === "sax_power" && "translation_key" in e && (t === "number" && e.translation_key === "timed_charge_soc_order" ? o.error = "timedSocOrder" : t === "switch" && n === "bridge_charge_enabled" && (e.translation_key === "bridge_pv_start_required" ? o.error = "bridgePvRequired" : e.translation_key === "bridge_tariff_required" && (o.error = "bridgeTariffRequired")))), !1;
		} finally {
			o.pending = !1, u.get(p) === o && u.delete(p);
		}
	}
	async function _(t, n, r) {
		let a = [`${t}_start`, `${t}_end`], o = a.map((e) => h("time", e));
		if (o.some((e) => e?.pending)) return !1;
		let s = /* @__PURE__ */ Mt({
			pending: !1,
			error: null
		});
		for (let e of o) e && l.set(e.metadata.entity_id, s);
		let c = o[0]?.metadata.device_id, p = e();
		if (!i.value || !p?.callService || !c || o.some((e) => !e?.canControl || e.metadata.device_id !== c)) return s.error = "forbidden", !1;
		let m = bs(n), g = bs(r);
		if (!m || !g) return s.error = "invalid", !1;
		let _ = o.map((e) => e.metadata.entity_id), v = a.map((e) => d("time", e));
		s.pending = !0;
		for (let e of v) u.set(e, s);
		let y = f, b = () => y === f && _.every((e, t) => {
			let n = h("time", a[t]);
			return l.get(e) === s && n?.metadata.entity_id === e && n.metadata.device_id === c;
		});
		try {
			return await p.callService("sax_power", `set_${t}_window`, {
				device_id: c,
				start: m,
				end: g
			}, void 0, !1), b();
		} catch {
			return b() && (s.error = "failed"), !1;
		} finally {
			s.pending = !1;
			for (let e of v) u.get(e) === s && u.delete(e);
		}
	}
	async function v(t) {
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
		let o = a.map((e) => h("number", e));
		if (o.some((e) => e?.pending)) return !1;
		let s = /* @__PURE__ */ Mt({
			pending: !1,
			error: null
		});
		for (let e of o) e && l.set(e.metadata.entity_id, s);
		let c = o[0]?.metadata.device_id, p = e();
		if (!i.value || !p?.callService || !c || o.some((e) => !e?.canControl || e.metadata.device_id !== c)) return s.error = "forbidden", !1;
		let m = {}, g = t.max_soc === void 0 ? Q(h("number", "max_soc")?.state?.state) : Q(t.max_soc);
		for (let e = 0; e < a.length; e++) {
			let n = a[e], r = o[e], i = Ss(n === "timed_charge_max_soc" && g !== null ? {
				...r,
				state: {
					...r.state,
					attributes: {
						...r.state.attributes,
						max: g
					}
				}
			} : r, t[n]);
			if (!i) return s.error = "invalid", !1;
			m[n] = Number(i.data.value);
		}
		if (!r.value?.fixed_time_charging?.enabled && (r.value?.tariff_type !== "time_of_use" || !r.value.all_low_tariffs_enabled && h("switch", "bridge_charge_enabled")?.state?.state !== "on") && (m.timed_charge_min_soc !== void 0 || m.timed_charge_max_soc !== void 0)) {
			let e = m.timed_charge_min_soc ?? Q(h("number", "timed_charge_min_soc")?.state?.state), t = m.timed_charge_max_soc ?? Q(h("number", "timed_charge_max_soc")?.state?.state);
			if (e === null || t === null) return s.error = "invalid", !1;
			if (t < e) return s.error = "timedSocOrder", !1;
		}
		let _ = o.map((e) => e.metadata.entity_id), v = a.map((e) => d("number", e));
		s.pending = !0;
		for (let e of v) u.set(e, s);
		let y = f, b = () => y === f && _.every((e, t) => {
			let n = h("number", a[t]);
			return l.get(e) === s && n?.metadata.entity_id === e && n.metadata.device_id === c;
		});
		try {
			return await p.callService("sax_power", "set_charging_settings", {
				device_id: c,
				...m
			}, void 0, !1), b();
		} catch (e) {
			if (b()) {
				let t = e, n = t?.translation_domain === "sax_power" && t.translation_key === "invalid_charging_setting" && typeof t.translation_placeholders?.field == "string" ? t.translation_placeholders.field : null;
				if (n && a.includes(n)) {
					for (let e = 0; e < a.length; e++) l.set(_[e], /* @__PURE__ */ Mt({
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
			for (let e of v) u.get(e) === s && u.delete(e);
		}
	}
	let y = 0, b = null, x = null;
	async function S(n) {
		let o = e(), s = t();
		if (!a.value) throw { code: "disconnected" };
		if (!i.value || !o?.callWS || !s) throw { code: "forbidden" };
		let c = o.callWS.bind(o), l = f;
		if (!n && b?.generation === l) return b.promise;
		let u = ++y, d = c({
			type: `sax_power/dashboard/tariff/${n ? "tariff_type" in n ? "configure" : "save" : "get"}`,
			entry_id: s,
			...n
		});
		function p(e) {
			if (l !== f || !a.value) throw { code: "disconnected" };
			if (!e || typeof e.revision != "string") throw { code: "failed" };
			return e;
		}
		function m() {
			return b?.promise === g && b.refreshAutomation && l === f && a.value && i.value;
		}
		async function h(e) {
			for (; m();) b.refreshAutomation = !1, y++, e = p(await c({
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
					e = p(await d);
				} catch (e) {
					if (n && m()) try {
						let e;
						do
							e = await h(e);
						while (m());
						e && (y++, r.value = p(e));
					} catch {}
					throw e;
				}
				if (!n && u !== y) return b?.generation === l ? b.promise : x?.generation === l && x.sequence !== u ? x.promise : r.value ?? e;
				if (n) {
					for (; m();) e = p(await h(e));
					y++;
				}
				return r.value = e, e;
			} finally {
				b?.promise === g && (b = null), x?.promise === g && (x = null);
			}
		})(), n ? b = {
			generation: l,
			promise: g,
			refreshAutomation: !1
		} : x = {
			generation: l,
			sequence: u,
			promise: g
		}, g;
	}
	V([
		() => h("switch", "timed_charge_enabled")?.metadata.entity_id,
		() => h("switch", "timed_charge_enabled")?.state?.state,
		() => h("switch", "price_charge_enabled")?.metadata.entity_id,
		() => h("switch", "price_charge_enabled")?.state?.state
	], () => {
		a.value && i.value && (b?.generation === f ? b.refreshAutomation = !0 : r.value && S().catch(() => {}));
	}, { flush: "sync" });
	async function C(n) {
		let r = e(), o = t();
		if (!a.value) throw { code: "disconnected" };
		if (!i.value || !r?.callWS || !o) throw { code: "forbidden" };
		let s = f, c = await r.callWS({
			type: "sax_power/dashboard/tariff/series",
			entry_id: o,
			day: n
		});
		if (s !== f || !a.value) throw { code: "disconnected" };
		if (!c || !Array.isArray(c.slots) || typeof c.start != "string") throw { code: "failed" };
		return c;
	}
	async function w(n) {
		let r = e(), o = t();
		if (!a.value) throw { code: "disconnected" };
		if (!i.value || !r?.callWS || !o) throw { code: "forbidden" };
		let s = f, c = await r.callWS({
			type: `sax_power/dashboard/grid_serving/${n ? "save" : "get"}`,
			entry_id: o,
			...n
		});
		if (s !== f || !a.value) throw { code: "disconnected" };
		if (!c || typeof c.revision != "string" || typeof c.can_edit != "boolean" || c.pv_sensor !== null && typeof c.pv_sensor != "string") throw { code: "failed" };
		return c;
	}
	return {
		language: n,
		ready: /* @__PURE__ */ Pt(i),
		connected: /* @__PURE__ */ Pt(a),
		error: s,
		entity: h,
		perform: g,
		performChargingSettings: v,
		clearControlError: (e, t) => {
			let n = h(e, t), r = n && l.get(n.metadata.entity_id);
			r && !r.pending && (r.error = null);
		},
		performTimeWindow: _,
		tariff: X(() => r.value),
		loadTariff: () => S(),
		saveTariff: (e) => S(e),
		configureTariff: (e) => S(e),
		loadTariffSeries: C,
		loadGridServingForecast: () => w(),
		saveGridServingForecast: (e) => w(e)
	};
}
//#endregion
//#region src/time.ts
function ws(e) {
	let t = e.trim(), n = /^\d{4}$/.test(t) ? `${t.slice(0, 2)}:${t.slice(2)}` : t;
	return $(n) === null ? e : n;
}
function $(e) {
	if (!/^([01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/.test(e)) return null;
	let [t, n, r = 0] = e.split(":").map(Number);
	return t * 3600 + n * 60 + r;
}
//#endregion
//#region src/batteryStyle.ts
var Ts = [
	"ring",
	"glass",
	"segments"
];
function Es(e) {
	let t = X(() => "sax_power.battery_style." + (e() ?? "preview")), n = /* @__PURE__ */ z("ring"), r = /* @__PURE__ */ z(!1);
	V(t, (e) => {
		r.value = !1;
		try {
			let t = window.localStorage.getItem(e);
			n.value = Ts.find((e) => e === t) ?? "ring";
		} catch {
			n.value = "ring";
		}
	}, { immediate: !0 });
	function i() {
		n.value = Ts[(Ts.indexOf(n.value) + 1) % Ts.length];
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
//#region src/components/EntityGauge.vue?vue&type=script&setup=true&lang.ts
var Ds = [
	"role",
	"aria-label",
	"aria-valuemin",
	"aria-valuemax",
	"aria-valuenow",
	"aria-valuetext"
], Os = {
	viewBox: "0 0 240 124",
	"aria-hidden": "true"
}, ks = ["stroke-dasharray", "stroke-dashoffset"], As = ["transform"], js = {
	class: "entity-gauge__scale",
	"aria-hidden": "true"
}, Ms = {
	key: 0,
	class: "entity-gauge__range"
}, Ns = /*#__PURE__*/ Co(/* @__PURE__ */ Gn({
	__name: "EntityGauge",
	props: {
		entityKey: { type: String },
		maximum: { type: Number },
		segments: { type: Array }
	},
	setup(e) {
		let t = e, n = Pn(ys), r = X(() => n?.entity("sensor", t.entityKey)), i = X(() => {
			let e = r.value?.state?.state.trim();
			if (!r.value?.available || !e) return null;
			let t = Number(e);
			return Number.isFinite(t) ? t : null;
		}), a = X(() => i.value === null ? null : Math.max(0, Math.min(t.maximum, i.value))), o = X(() => i.value === null ? null : [...t.segments].reverse().find((e) => i.value >= e.from)?.label ?? t.segments[0]?.label), s = X(() => t.segments.map((e, n) => ({
			...e,
			offset: -(e.from / t.maximum) * 100,
			length: ((t.segments[n + 1]?.from ?? t.maximum) - e.from) / t.maximum * 100
		})));
		return (t, n) => r.value ? (W(), G("div", {
			key: 0,
			class: "entity-gauge",
			role: a.value === null ? void 0 : "meter",
			"aria-label": a.value === null ? void 0 : r.value.name,
			"aria-valuemin": a.value === null ? void 0 : 0,
			"aria-valuemax": a.value === null ? void 0 : e.maximum,
			"aria-valuenow": a.value ?? void 0,
			"aria-valuetext": a.value === null ? void 0 : `${r.value.displayValue} · ${o.value}`
		}, [(W(), G("svg", Os, [n[1] ||= K("path", {
			class: "entity-gauge__track",
			d: "M20 110 A100 100 0 0 1 220 110"
		}, null, -1), a.value === null ? Y("", !0) : (W(), G(U, { key: 0 }, [
			(W(!0), G(U, null, H(s.value, (e) => (W(), G("path", {
				key: e.from,
				class: I(["entity-gauge__segment", `entity-gauge__segment--${e.color}`]),
				d: "M20 110 A100 100 0 0 1 220 110",
				pathLength: "100",
				"stroke-dasharray": `${e.length} 100`,
				"stroke-dashoffset": e.offset
			}, null, 10, ks))), 128)),
			K("line", {
				class: "entity-gauge__needle",
				x1: "120",
				y1: "110",
				x2: "120",
				y2: "33",
				transform: `rotate(${a.value / e.maximum * 180 - 90} 120 110)`
			}, null, 8, As),
			n[0] ||= K("circle", {
				class: "entity-gauge__pivot",
				cx: "120",
				cy: "110",
				r: "5"
			}, null, -1)
		], 64))])), K("div", js, [
			n[2] ||= K("span", null, "0", -1),
			o.value ? (W(), G("span", Ms, L(o.value), 1)) : Y("", !0),
			K("span", null, L(e.maximum), 1)
		])], 8, Ds)) : Y("", !0);
	}
}), [["styles", [".entity-gauge{width:min(100%,160px);margin-top:5px}.entity-gauge svg{fill:none;width:100%;display:block}.entity-gauge__track,.entity-gauge__segment{stroke-width:15px;stroke-linecap:butt}.entity-gauge__track{stroke:var(--divider-color,#e0e0e0)}.entity-gauge__segment--red{stroke:var(--error-color,#db4437)}.entity-gauge__segment--yellow{stroke:var(--warning-color,#f4b400)}.entity-gauge__segment--green{stroke:var(--success-color,#0f9d58)}.entity-gauge__needle{stroke:var(--primary-text-color,#212121);stroke-width:3px;stroke-linecap:round}.entity-gauge__pivot{stroke:none;fill:var(--primary-text-color,#212121)}.entity-gauge__scale{color:var(--secondary-text-color,#666);justify-content:space-between;padding:2px 7px;font-size:12px;display:flex}.entity-gauge__range{font-size:14px}"]]]), Ps = ["data-variant"], Fs = ["id"], Is = ["id"], Ls = ["id"], Rs = ["id"], zs = ["id"], Bs = ["id"], Vs = ["id"], Hs = ["id"], Us = ["id"], Ws = ["id"], Gs = ["id"], Ks = ["id"], qs = ["id"], Js = ["id"], Ys = ["y"], Xs = ["id"], Zs = ["fill"], Qs = ["transform"], $s = ["transform"], ec = ["fill"], tc = { key: 0 }, nc = ["fill"], rc = ["transform"], ic = ["fill"], ac = ["fill", "fill-opacity"], oc = ["fill"], sc = {
	key: 0,
	d: "M-19 27 V172",
	fill: "none",
	stroke: "var(--sax-charge)",
	"stroke-width": "3",
	"stroke-linecap": "round"
}, cc = {
	key: 1,
	transform: "matrix(1 .4915 0 1 -59 -7)"
}, lc = [
	"height",
	"y",
	"fill"
], uc = ["d"], dc = ["transform"], fc = ["d"], pc = ["fill"], mc = ["clip-path"], hc = ["fill"], gc = { key: 0 }, _c = [
	"d",
	"transform",
	"opacity",
	"stroke-width"
], vc = ["stroke-dasharray"], yc = ["filter"], bc = ["transform"], xc = { key: 1 }, Sc = ["y"], Cc = [
	"y",
	"fill",
	"clip-path"
], wc = ["d"], Tc = ["fill"], Ec = { key: 2 }, Dc = ["transform"], Oc = ["fill"], kc = ["fill", "opacity"], Ac = ["d"], jc = ["fill"], Mc = ["stroke"], Nc = ["color", "transform"], Pc = ["href"], Fc = ["transform"], Ic = ["fill", "stroke"], Lc = {
	class: "battery-display",
	x: "0",
	y: "6",
	"text-anchor": "middle",
	fill: "#f3ffff"
}, Rc = ["width"], zc = /*#__PURE__*/ Co(/* @__PURE__ */ Gn({
	__name: "BatteryLevel",
	props: {
		value: { type: Number },
		variant: { type: null },
		display: { type: String }
	},
	setup(e) {
		let t = e, n = "battery-" + Kn(), r = (e) => "url(#" + n + "-" + e + ")", i = X(() => Math.max(0, Math.min(100, t.value))), a = X(() => t.variant === "ring"), o = X(() => t.variant === "segments"), s = {
			glass: "matrix(.96 -.12 0 .99 87 54)",
			segments: "matrix(1.055 0 0 1.055 56.5 34)",
			ring: "matrix(.96 .12 0 .99 45 30)"
		}, c = X(() => 212 - 2.08 * i.value), l = X(() => Math.min(172, Math.max(0, c.value - 22)));
		return (t, u) => (W(), G("svg", {
			class: I(["battery-level", {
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
				}, [...u[0] ||= [Di("<stop stop-color=\"#f8ffff\" stop-opacity=\".85\"></stop><stop offset=\".04\" stop-color=\"#b9e3ea\" stop-opacity=\".5\"></stop><stop offset=\".26\" stop-color=\"#f6ffff\" stop-opacity=\".75\"></stop><stop offset=\".55\" stop-color=\"#b7e5ed\" stop-opacity=\".5\"></stop><stop offset=\".92\" stop-color=\"#93b9ce\" stop-opacity=\".42\"></stop><stop offset=\"1\" stop-color=\"#daffff\" stop-opacity=\".7\"></stop>", 6)]], 8, Fs),
				K("linearGradient", {
					id: n + "-face",
					x1: "0",
					x2: ".95",
					y1: "0",
					y2: "1"
				}, [...u[1] ||= [Di("<stop stop-color=\"#f8ffff\" stop-opacity=\".68\"></stop><stop offset=\".24\" stop-color=\"#e6fffe\" stop-opacity=\".33\"></stop><stop offset=\".46\" stop-color=\"#d8f8ff\" stop-opacity=\".07\"></stop><stop offset=\".88\" stop-color=\"#bbdbec\" stop-opacity=\".21\"></stop><stop offset=\"1\" stop-color=\"#d6fafb\" stop-opacity=\".55\"></stop>", 5)]], 8, Is),
				K("linearGradient", {
					id: n + "-edge",
					x2: "1",
					y2: ".07"
				}, [...u[2] ||= [Di("<stop stop-color=\"#6792a5\"></stop><stop offset=\".055\" stop-color=\"#f6ffff\"></stop><stop offset=\".16\" stop-color=\"#83a6b0\"></stop><stop offset=\".42\" stop-color=\"#badbe0\"></stop><stop offset=\".83\" stop-color=\"#71969e\"></stop><stop offset=\".96\" stop-color=\"#defdff\"></stop><stop offset=\"1\" stop-color=\"#63818e\"></stop>", 7)]], 8, Ls),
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
				]], 8, Rs),
				K("linearGradient", {
					id: n + "-rim",
					x1: ".2",
					y1: ".1",
					x2: ".8",
					y2: "1"
				}, [...u[4] ||= [Di("<stop stop-color=\"#fff\"></stop><stop offset=\".19\" stop-color=\"#b9dbe5\"></stop><stop offset=\".32\" stop-color=\"#fff\"></stop><stop offset=\".72\" stop-color=\"#78a8af\"></stop><stop offset=\".87\" stop-color=\"#f3ffff\"></stop><stop offset=\"1\" stop-color=\"#a2cacf\"></stop>", 6)]], 8, zs),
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
				]], 8, Bs),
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
				]], 8, Vs),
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
				]], 8, Hs),
				K("linearGradient", {
					id: n + "-flash",
					x1: "0",
					y1: "0",
					x2: "1",
					y2: ".5"
				}, [...u[8] ||= [Di("<stop stop-color=\"#fff\" stop-opacity=\".35\"></stop><stop offset=\".3\" stop-color=\"#fff\" stop-opacity=\".08\"></stop><stop offset=\".31\" stop-color=\"#fff\" stop-opacity=\"0\"></stop><stop offset=\".61\" stop-color=\"#fff\" stop-opacity=\".05\"></stop><stop offset=\".63\" stop-color=\"#fff\" stop-opacity=\".18\"></stop><stop offset=\".76\" stop-color=\"#fff\" stop-opacity=\".04\"></stop><stop offset=\"1\" stop-color=\"#f1ffff\" stop-opacity=\".34\"></stop>", 7)]], 8, Us),
				K("radialGradient", { id: n + "-floor" }, [...u[9] ||= [K("stop", {
					style: { "stop-color": "var(--sax-mid)" },
					"stop-opacity": ".43"
				}, null, -1), K("stop", {
					offset: "1",
					style: { "stop-color": "var(--sax-mid)" },
					"stop-opacity": "0"
				}, null, -1)]], 8, Ws),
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
				]], 8, Gs),
				K("filter", {
					id: n + "-glow",
					x: "-.5",
					y: "-.5",
					width: "2",
					height: "2"
				}, [...u[11] ||= [K("feGaussianBlur", { stdDeviation: "4.3" }, null, -1)]], 8, Ks),
				K("clipPath", { id: n + "-window" }, [...u[12] ||= [K("rect", {
					x: "4",
					y: "4",
					width: "192",
					height: "208",
					rx: "18"
				}, null, -1)]], 8, qs),
				o.value ? (W(), G("clipPath", {
					key: 0,
					id: n + "-lit"
				}, [K("rect", {
					x: "0",
					width: "200",
					y: 204 - 1.92 * i.value,
					height: "204"
				}, null, 8, Ys)], 8, Js)) : Y("", !0),
				K("g", {
					id: n + "-monogram",
					fill: "none",
					stroke: "currentColor",
					"stroke-width": "4.7"
				}, [...u[13] ||= [K("path", { d: "M-32 -2 A9.1 9.1 0 0 1 -14 -2 M-32 2 A9.1 9.1 0 0 0 -14 2 M-9 -2 A9.1 9.1 0 0 1 9 -2 M-9 1 V11 M9 1 V11 M14 -11 A9 9 0 0 0 32 -11 M14 11 A9 9 0 0 1 32 11" }, null, -1), K("path", {
					d: "M-35 0H35",
					"stroke-width": "2.1"
				}, null, -1)]], 8, Xs)
			]),
			K("ellipse", {
				cx: "162",
				cy: "254",
				rx: "162",
				ry: "38",
				fill: r("floor")
			}, null, 8, Zs),
			K("g", { transform: s[e.variant] }, [
				K("g", { transform: o.value ? "translate(0 -18)" : a.value ? "translate(59 -29)" : "translate(-59 -29)" }, [K("rect", {
					width: "200",
					height: "216",
					rx: "22",
					fill: r("shell"),
					stroke: "#d7f0ff",
					"stroke-width": "2.4"
				}, null, 8, ec), u[14] ||= K("rect", {
					x: "8",
					y: "8",
					width: "184",
					height: "200",
					rx: "15",
					stroke: "#719aab",
					"stroke-width": "1.5",
					fill: "#6c92a5",
					"fill-opacity": ".09"
				}, null, -1)], 8, $s),
				o.value ? (W(), G("g", tc, [K("path", {
					d: "M0 22 V4 Q0 -18 22 -18 H178 Q200 -18 200 4 V22Z",
					fill: r("top"),
					stroke: "#eeffff",
					"stroke-width": "1.2"
				}, null, 8, nc), u[15] ||= K("path", {
					d: "M1 13 Q1 -9 22 -9 H178 Q199 -9 199 13",
					stroke: "#204d66",
					opacity: ".5",
					fill: "none"
				}, null, -1)])) : (W(), G("g", {
					key: 1,
					transform: a.value ? "translate(200 0) scale(-1 1)" : void 0
				}, [
					K("path", {
						d: "M-59 -7Q-59 -29 -37 -29 H119 Q130 -29 139 -24 L192 5 L20 21 L-59 30 Z",
						fill: r("top"),
						stroke: "#eeffff",
						"stroke-width": "1.2"
					}, null, 8, ic),
					K("path", {
						d: "M-59 -7Q-59 -19 -53 -23 L7 6 Q0 12 0 25 V195 Q0 208 11 214 L-48 185 Q-59 179 -59 165 Z",
						fill: r("edge"),
						"fill-opacity": a.value ? .96 : .8,
						stroke: "#eeffff",
						"stroke-width": "1.2"
					}, null, 8, ac),
					K("path", {
						d: "M-59 -7Q-59 -29 -37 -29 H119 Q130 -29 139 -24 L192 5 Q188 1 176 1 H22 Q0 1 0 23 Z",
						fill: r("shell"),
						opacity: ".66"
					}, null, 8, oc),
					a.value ? (W(), G("path", sc)) : (W(), G("g", cc, [K("rect", {
						width: "59",
						height: 172 - l.value,
						y: l.value,
						fill: r("tint"),
						opacity: ".84"
					}, null, 8, lc), l.value > 0 && l.value < 172 ? (W(), G("path", {
						key: 0,
						d: `M0 ${l.value} H59`,
						stroke: "var(--sax-bright)",
						"stroke-width": "2"
					}, null, 8, uc)) : Y("", !0)])),
					(W(), G(U, null, H(["-49 -24", "-6 -3"], (e) => K("g", {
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
					}, null, -1)]], 8, dc)), 64)),
					(W(), G(U, null, H(8, (e) => K("path", {
						key: e,
						d: `M-42 ${13 + e * 5} l25 12`,
						"stroke-linecap": "round",
						stroke: "#25475d",
						opacity: ".54",
						"stroke-width": "2.1"
					}, null, 8, fc)), 64)),
					u[17] ||= K("path", {
						d: "M-52 -22 L6 6",
						stroke: "#e5ffff",
						"stroke-width": "1.4",
						opacity: ".9"
					}, null, -1)
				], 8, rc)),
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
				}, null, 8, pc),
				K("g", { "clip-path": r("window") }, [
					K("rect", {
						width: "200",
						height: "216",
						fill: r(a.value ? "smoke" : "face"),
						opacity: ".62"
					}, null, 8, hc),
					a.value ? (W(), G("g", gc, [
						u[20] ||= K("circle", {
							cx: "100",
							cy: "123",
							r: "62",
							fill: "none",
							stroke: "#a8ccd9",
							"stroke-opacity": ".28",
							"stroke-width": "10"
						}, null, -1),
						(W(), G(U, null, H(60, (e) => K("path", {
							key: e,
							d: e % 5 == 0 ? "M100 48 v5" : "M100 50 v3",
							transform: `rotate(${e * 6} 100 123)`,
							stroke: "#e9fcff",
							opacity: e % 5 == 0 ? .75 : .34,
							"stroke-width": e % 5 == 0 ? 1.8 : 1
						}, null, 8, _c)), 64)),
						i.value > 0 ? (W(), G("g", {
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
							}, null, 8, yc),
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
						], 8, vc)) : Y("", !0),
						i.value > 0 ? (W(), G("circle", {
							key: 1,
							cx: "100",
							cy: "61",
							transform: `rotate(${i.value * 3.6} 100 123)`,
							r: "4.5",
							fill: "#f1ffff"
						}, null, 8, bc)) : Y("", !0)
					])) : o.value ? (W(), G("g", xc, [
						u[21] ||= K("rect", {
							width: "200",
							height: "216",
							fill: "#214759",
							opacity: ".27"
						}, null, -1),
						(W(), G(U, null, H(10, (e) => K("g", { key: e }, [
							K("rect", {
								x: "12",
								y: 12 + (e - 1) * 19.5,
								width: "176",
								height: "16.5",
								rx: "4",
								fill: "#264158",
								opacity: ".42"
							}, null, 8, Sc),
							K("rect", {
								x: "12",
								y: 12 + (e - 1) * 19.5,
								width: "176",
								height: "16.5",
								rx: "4",
								fill: r("tint"),
								"clip-path": r("lit")
							}, null, 8, Cc),
							K("path", {
								d: `M16 ${13 + (e - 1) * 19.5} h168`,
								stroke: "#daffff",
								"stroke-width": "1",
								opacity: ".6"
							}, null, 8, wc)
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
						}, null, 8, Tc)
					])) : (W(), G("g", Ec, [i.value > 0 ? (W(), G("g", {
						key: 0,
						transform: `translate(0 ${c.value})`
					}, [
						K("rect", {
							width: "200",
							height: "208",
							fill: r("tint")
						}, null, 8, Oc),
						K("path", {
							d: "M0 0L-59 -29 H141 L200 0Z",
							fill: r("water"),
							opacity: Math.min(.84, i.value * .09)
						}, null, 8, kc),
						u[22] ||= K("path", {
							d: "M0 0 H200",
							stroke: "#e3ffff",
							"stroke-width": "2",
							opacity: ".94"
						}, null, -1)
					], 8, Dc)) : Y("", !0), (W(), G(U, null, H(9, (e) => K("path", {
						key: e,
						d: `M15 ${212 - 20.8 * e} h${e === 5 ? 17 : 8}`,
						stroke: "#f5ffff",
						"stroke-width": "2",
						opacity: ".85",
						"stroke-linecap": "round"
					}, null, 8, Ac)), 64))])),
					K("rect", {
						width: "200",
						height: "216",
						fill: r("flash"),
						opacity: ".74"
					}, null, 8, jc)
				], 8, mc),
				K("rect", {
					x: ".5",
					y: ".5",
					width: "199",
					height: "215",
					rx: "22",
					fill: "none",
					stroke: r("rim"),
					"stroke-width": "4.5"
				}, null, 8, Mc),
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
				}, [K("use", { href: "#" + n + "-monogram" }, null, 8, Pc)], 8, Nc),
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
					}, null, 8, Ic),
					u[24] ||= Di("<rect x=\"-20.5\" y=\"-20\" width=\"41\" height=\"40\" rx=\"2\" fill=\"none\" stroke=\"#547b89\" stroke-width=\".6\"></rect><g fill=\"#c6efef\"><circle cx=\"-12\" cy=\"-14\" r=\"1.7\" style=\"fill:var(--sax-charge);\"></circle><rect x=\"-7\" y=\"-15\" width=\"12\" height=\"2\" rx=\"1\"></rect><rect x=\"8\" y=\"-15\" width=\"6\" height=\"2\" rx=\"1\"></rect></g>", 2),
					K("text", Lc, L(e.display), 1),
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
					}, null, 8, Rc)
				], 8, Fc)
			], 8, Qs)
		], 10, Ps));
	}
}), [["styles", [".battery-level{--sax-bright:#bbfff1;--sax-charge:#49f5c2;--sax-mid:#00c599;--sax-deep:#007563}.battery-level--low{--sax-bright:#ffbdc4;--sax-charge:#ff657a;--sax-mid:#e52c51;--sax-deep:#8f0f39}.battery-level--medium{--sax-bright:#fff3b4;--sax-charge:#ffdb53;--sax-mid:#f29d11;--sax-deep:#b56100}.battery-display{letter-spacing:-.7px;font:500 16px/1 -apple-system,BlinkMacSystemFont,Arial,sans-serif}"]]]), Bc = { class: "metric-reading" }, Vc = { key: 0 }, Hc = /*#__PURE__*/ Co(/* @__PURE__ */ Gn({
	__name: "MetricReading",
	props: { value: { type: String } },
	setup(e) {
		let t = e, n = X(() => t.value.match(/^(.*\d)(\s*(?:%|€|[mkM]?W|°[CF]|ct\/kWh))$/));
		return (t, r) => (W(), G("strong", Bc, [J(L(n.value?.[1] ?? e.value), 1), n.value ? (W(), G("small", Vc, L(n.value[2]), 1)) : Y("", !0)]));
	}
}), [["styles", [".metric-reading small{letter-spacing:0;font-size:max(14px,.64em);font-weight:450}"]]]), Uc = ".editor-actions{flex-wrap:nowrap;align-items:center;gap:8px;max-width:100%;display:flex}.editor-actions>button{white-space:nowrap;flex:none}.editor-actions>button:first-child:not(:only-child){background:var(--primary-color,#03a9f4);color:var(--text-primary-color,#fff)}", Wc = {}, Gc = { class: "editor-actions" };
function Kc(e, t) {
	return W(), G("div", Gc, [ur(e.$slots, "default")]);
}
var qc = /*#__PURE__*/ Co(Wc, [["render", Kc], ["styles", [Uc]]]), Jc = ["aria-busy"], Yc = { class: "entity-control__name" }, Xc = [
	"checked",
	"indeterminate",
	"disabled"
], Zc = { class: "entity-control__description" }, Qc = { key: 0 }, $c = { class: "entity-control__input" }, el = [
	"checked",
	"disabled",
	"aria-describedby"
], tl = [
	"value",
	"disabled",
	"aria-describedby"
], nl = {
	key: 0,
	value: "",
	disabled: ""
}, rl = ["value"], il = [
	"value",
	"type",
	"min",
	"max",
	"step",
	"disabled",
	"aria-describedby",
	"aria-invalid"
], al = ["disabled"], ol = ["disabled"], sl = {
	key: 0,
	class: "entity-control__error",
	role: "alert"
}, cl = {
	key: 1,
	role: "status"
}, ll = ["aria-labelledby", "aria-describedby"], ul = ["id"], dl = ["id"], fl = ["disabled"], pl = /*#__PURE__*/ Co(/* @__PURE__ */ Gn({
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
	setup(e) {
		let t = e, n = Pn(ys), r = X(() => n?.entity(t.domain, t.entityKey)), i = Kn(), a = `sax-control-${i}`, o = `sax-status-${i}`, s = `sax-value-${i}`, c = /* @__PURE__ */ z(""), l = /* @__PURE__ */ z(), u = /* @__PURE__ */ z(), d = /* @__PURE__ */ Gt(null), f = X(() => r.value?.state?.state ?? ""), p = X(() => r.value?.state?.attributes ?? {}), m = X(() => {
			let e = p.value.options;
			return Array.isArray(e) ? e.filter((e) => typeof e == "string") : [];
		}), h = X(() => n?.language.value ?? "en"), g = X(() => t.domain === "switch" ? o : `${s} ${o}`), _ = X(() => {
			let e = r.value?.displayValue;
			return t.timeUnit && t.domain === "time" && h.value === "de" && r.value?.available && /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/.test(f.value) ? `${e} Uhr` : e;
		}), v = X(() => h.value === "de" ? {
			apply: "Übernehmen",
			confirmed: "Bestätigter Wert",
			disconnected: "Keine Verbindung zu Home Assistant",
			unavailable: "Nicht verfügbar",
			readOnly: "Keine Berechtigung zum Ändern",
			pending: "Änderung wird an Home Assistant gesendet …",
			cancel: "Abbrechen",
			confirmationTitle: d.value?.desired ? "Speicher einschalten?" : "Speicher ausschalten?",
			confirmationQuestion: d.value?.desired ? "Möchten Sie den Speicher wirklich einschalten?" : "Möchten Sie den Speicher wirklich ausschalten?"
		} : {
			apply: "Apply",
			confirmed: "Confirmed value",
			disconnected: "Disconnected from Home Assistant",
			unavailable: "Unavailable",
			readOnly: "You do not have permission to change this setting",
			pending: "Sending change to Home Assistant …",
			cancel: "Cancel",
			confirmationTitle: d.value?.desired ? "Turn on the battery?" : "Turn off the battery?",
			confirmationQuestion: d.value?.desired ? "Do you really want to turn on the battery?" : "Do you really want to turn off the battery?"
		}), y = X(() => !r.value?.canControl || r.value.pending || t.monthTile && f.value !== "on" && f.value !== "off"), b = X(() => n?.connected.value ? !r.value?.available || t.monthTile && f.value !== "on" && f.value !== "off" ? v.value.unavailable : r.value.metadata.can_control ? r.value.pending ? v.value.pending : "" : v.value.readOnly : v.value.disconnected);
		function x(e) {
			return r.value?.available ? t.domain === "time" ? S(e) : e : "";
		}
		function S(e) {
			return /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/.test(e) ? e.slice(0, 5) : "";
		}
		function C(e) {
			let n = e.target;
			c.value = t.domain === "time" ? S(n.value) : n.value, t.domain === "time" && (n.value = c.value);
		}
		V([() => r.value?.metadata.entity_id, () => f.value], ([, e]) => {
			c.value = x(e);
		}, { immediate: !0 });
		function w(e) {
			let t = p.value[e];
			return typeof t == "number" && Number.isFinite(t) ? t : void 0;
		}
		function T(e) {
			return r.value?.metadata.states[e] ?? e;
		}
		function E() {
			r.value?.pending || (c.value = x(f.value), u.value && (u.value.value = c.value), n?.clearControlError(t.domain, t.entityKey));
		}
		async function D() {
			y.value || !n || t.domain !== "number" && t.domain !== "time" || await n.perform(t.domain, t.entityKey, t.domain === "time" && c.value ? `${c.value}:00` : c.value);
		}
		function O() {
			d.value = null, l.value?.open && l.value.close();
		}
		function k() {
			l.value?.open || (d.value = null);
		}
		V([
			() => r.value?.metadata.entity_id,
			f,
			y,
			() => t.domain,
			() => t.entityKey,
			() => t.confirmSwitch
		], O, { flush: "sync" }), cr(O);
		async function A() {
			let e = d.value;
			O(), e && !y.value && n && e.entityId === r.value?.metadata.entity_id && e.sourceState === f.value && e.domain === t.domain && e.key === t.entityKey && await n.perform(t.domain, t.entityKey, e.desired);
		}
		async function j(e) {
			let i = e.target, a = i.checked;
			if (i.checked = f.value === "on", !y.value && n) {
				if (t.confirmSwitch && r.value) {
					let e = {
						entityId: r.value.metadata.entity_id,
						domain: t.domain,
						key: t.entityKey,
						sourceState: f.value,
						desired: a
					};
					d.value = e, await vn(), d.value === e && !y.value && l.value?.showModal();
					return;
				}
				await n.perform(t.domain, t.entityKey, a);
			}
		}
		async function M(e) {
			let r = e.target, i = r.value;
			r.value = f.value, !y.value && n && await n.perform(t.domain, t.entityKey, i);
		}
		return (t, n) => r.value ? (W(), G("form", {
			key: 0,
			class: I(["entity-control", {
				"entity-control--month": e.monthTile,
				"entity-control--selected": e.monthTile && r.value.available && f.value === "on"
			}]),
			"aria-busy": r.value.pending,
			onSubmit: lo(D, ["prevent"])
		}, [
			e.monthTile && e.domain === "switch" ? (W(), G("label", {
				key: 0,
				for: a,
				class: "entity-control__switch-target entity-control__month-target"
			}, [K("span", Yc, L(e.label ?? r.value.name), 1), K("input", {
				id: a,
				type: "checkbox",
				role: "switch",
				checked: r.value.available && f.value === "on",
				indeterminate: !r.value.available || f.value !== "on" && f.value !== "off",
				disabled: y.value,
				"aria-describedby": o,
				onChange: j
			}, null, 40, Xc)])) : (W(), G(U, { key: 1 }, [K("div", Zc, [K("label", {
				for: a,
				class: "entity-control__name"
			}, L(e.label ?? r.value.name), 1), e.domain === "switch" ? Y("", !0) : (W(), G("p", {
				key: 0,
				id: s,
				class: "entity-control__value"
			}, [e.hideConfirmedLabel ? Y("", !0) : (W(), G("span", Qc, L(v.value.confirmed) + ":", 1)), J(" " + L(_.value), 1)]))]), K("div", $c, [e.domain === "switch" ? (W(), G("label", {
				key: 0,
				for: a,
				class: "entity-control__switch-target"
			}, [K("input", {
				id: a,
				type: "checkbox",
				role: "switch",
				checked: f.value === "on",
				disabled: y.value,
				"aria-describedby": g.value,
				onChange: j
			}, null, 40, el)])) : e.domain === "select" ? (W(), G("select", {
				key: 1,
				id: a,
				value: r.value.available ? f.value : "",
				disabled: y.value,
				"aria-describedby": g.value,
				onChange: M
			}, [r.value.available ? Y("", !0) : (W(), G("option", nl, L(v.value.unavailable), 1)), (W(!0), G(U, null, H(m.value, (e) => (W(), G("option", {
				key: e,
				value: e
			}, L(T(e)), 9, rl))), 128))], 40, tl)) : (W(), G(U, { key: 2 }, [K("input", {
				ref_key: "draftInput",
				ref: u,
				id: a,
				value: c.value,
				type: e.domain === "number" ? "number" : "time",
				min: e.domain === "number" ? w("min") : void 0,
				max: e.domain === "number" ? w("max") : void 0,
				step: e.domain === "number" ? w("step") : 60,
				disabled: y.value,
				"aria-describedby": g.value,
				"aria-invalid": !!r.value.error,
				required: "",
				onInput: C,
				onInvalid: lo(D, ["prevent"])
			}, null, 40, il), q(qc, null, {
				default: An(() => [K("button", {
					type: "submit",
					disabled: y.value || e.domain === "time" && c.value === ""
				}, L(v.value.apply), 9, al), K("button", {
					type: "button",
					disabled: r.value.pending,
					onClick: E
				}, L(v.value.cancel), 9, ol)]),
				_: 1
			})], 64))])], 64)),
			K("div", {
				id: o,
				class: "entity-control__feedback"
			}, [r.value.error ? (W(), G("p", sl, L(r.value.error), 1)) : b.value ? (W(), G("p", cl, L(b.value), 1)) : Y("", !0)]),
			e.confirmSwitch ? (W(), G("dialog", {
				key: 2,
				ref_key: "dialog",
				ref: l,
				class: "entity-control__confirmation",
				"aria-labelledby": `${B(i)}-confirmation-title`,
				"aria-describedby": `${B(i)}-confirmation-question`,
				onCancel: lo(O, ["prevent"]),
				onClose: k
			}, [
				K("h3", { id: `${B(i)}-confirmation-title` }, L(v.value.confirmationTitle), 9, ul),
				K("p", { id: `${B(i)}-confirmation-question` }, L(v.value.confirmationQuestion), 9, dl),
				q(qc, { class: "entity-control__confirmation-actions" }, {
					default: An(() => [K("button", {
						type: "button",
						disabled: y.value || !d.value,
						onClick: A
					}, L(v.value.apply), 9, fl), K("button", {
						type: "button",
						autofocus: "",
						onClick: O
					}, L(v.value.cancel), 1)]),
					_: 1
				})
			], 40, ll)) : Y("", !0)
		], 42, Jc)) : Y("", !0);
	}
}), [["styles", [".entity-control{color:var(--primary-text-color,#212121);flex-wrap:wrap;align-items:center;gap:12px 24px;padding:20px;display:flex}.entity-control__description{overflow-wrap:anywhere;flex:200px;min-width:0}.entity-control__name{font-weight:500;line-height:1.5;display:block}.entity-control__value{color:var(--secondary-text-color,#666);margin:4px 0 0;font-size:.9em;line-height:1.5}.entity-control__input{flex-wrap:wrap;align-items:center;gap:8px;max-width:100%;display:flex}.entity-control__switch-target{cursor:pointer;justify-content:center;align-items:center;min-width:44px;min-height:44px;display:flex}.entity-control__switch-target:has(:disabled){cursor:not-allowed}.entity-control input,.entity-control select,.entity-control button{border:1px solid var(--divider-color,#767676);max-width:100%;min-height:44px;color:inherit;background:var(--card-background-color,#fff);font:inherit;border-radius:6px;padding:8px 12px}.entity-control input[type=number]{width:120px}.entity-control input[type=checkbox]{width:22px;height:22px;min-height:22px;accent-color:var(--primary-color,#03a9f4);cursor:pointer;flex-shrink:0;margin:0;padding:0}.entity-control button{border-color:var(--primary-color,#03a9f4);color:var(--primary-text-color,#212121);cursor:pointer}.entity-control :disabled{cursor:not-allowed;opacity:.6}.entity-control input:focus-visible,.entity-control select:focus-visible,.entity-control button:focus-visible{outline:2px solid var(--primary-color,#03a9f4);outline-offset:2px}.entity-control__feedback{color:var(--secondary-text-color,#666);flex-basis:100%;line-height:1.5}.entity-control__feedback:empty{display:none}.entity-control__feedback p{margin:0}.entity-control__error{color:var(--error-color,#b71c1c)}.entity-control__confirmation{border:1px solid var(--divider-color,#767676);background:var(--card-background-color,#fff);width:min(440px,100vw - 32px);max-height:calc(100vh - 32px);color:var(--primary-text-color,#212121);border-radius:12px;padding:24px;overflow:auto}.entity-control__confirmation::backdrop{background:#0000008c}.entity-control__confirmation h3{margin:0;font-size:20px;line-height:1.4}.entity-control__confirmation p{margin:16px 0 24px;line-height:1.6}.entity-control__confirmation-actions{justify-content:flex-end}@container sax-content (width>=860px){.entity-control{gap:8px 12px;padding:14px}.entity-control__description{flex-basis:140px}.entity-control__value{margin-top:2px;font-size:14px}.entity-control input[type=number]{width:104px}}"]]]), ml = {
	key: 0,
	class: "overview"
}, hl = {
	key: 0,
	class: "storage-summary sax-card"
}, gl = {
	key: 0,
	class: "storage-main"
}, _l = { class: "storage-info" }, vl = {
	key: 0,
	class: "storage-soc"
}, yl = {
	key: 1,
	class: "storage-flow"
}, bl = ["aria-label", "title"], xl = {
	key: 1,
	class: "battery-warning",
	role: "status"
}, Sl = {
	key: 2,
	class: "storage-facts"
}, Cl = { key: 0 }, wl = { key: 1 }, Tl = {
	key: 1,
	class: "overview-links"
}, El = ["href", "onClick"], Dl = { class: "overview-value" }, Ol = { key: 0 }, kl = /*#__PURE__*/ Co(/* @__PURE__ */ Gn({
	__name: "OverviewCards",
	props: {
		hass: { type: Object },
		entryId: { type: String },
		basePath: { type: String }
	},
	emits: ["navigate"],
	setup(e) {
		let t = e, n = Pn(ys), { variant: r, cycle: i, temporary: a } = Es(() => t.entryId), o = X(() => n.language.value === "de"), s = X(() => o.value ? {
			change: "Speicherbild wechseln",
			styles: {
				ring: "Leuchtring",
				glass: "Glasgehäuse",
				segments: "Lichtsegmente"
			},
			temporary: "Der Browser konnte die Bildauswahl nicht speichern.",
			low: "Niedrig",
			medium: "Mittel",
			high: "Hoch",
			charging: "Lädt mit",
			discharging: "Entlädt mit",
			idle: "Weder Ladung noch Entladung",
			limit: "Ladegrenze",
			feed: "Einspeisung",
			draw: "Netzbezug",
			grid: "Netzleistung",
			temperature: "Zelltemperatur",
			tariff: "Strompreis",
			pause: "Ladepause",
			off: "Aus",
			active: "Jetzt aktiv",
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
			low: "Low",
			medium: "Medium",
			high: "High",
			charging: "Charging at",
			discharging: "Discharging at",
			idle: "No power flow",
			limit: "Charge limit",
			feed: "Grid export",
			draw: "Grid import",
			grid: "Grid power",
			temperature: "Cell temperature",
			tariff: "Electricity price",
			pause: "Charging pause",
			off: "Off",
			active: "Active now",
			today: "Net savings today",
			missing: "Unavailable",
			loading: "Loading …",
			unknown: "Unknown",
			partial: "Incomplete data",
			setup: "Set up tariff",
			disabled: "Disabled"
		}), c = X(() => s.value.change + " · " + s.value.styles[r.value]), l = (e) => X(() => n.entity("sensor", e)), u = l("soc"), d = l("smartmeter_power"), f = l("storage_max_cell_temp"), p = X(() => n.entity("number", "max_soc")), m = /* @__PURE__ */ z();
		V([m, () => p.value?.pending || p.value?.error], ([e, t]) => {
			t && e && (e.open = !0);
		});
		let h = l("charge_power"), g = l("discharge_power"), _ = l("economics_current_import_price"), v = l("economics_net_savings"), y = l("economics_status"), b = X(() => y.value?.available && y.value.state?.state === "disabled"), x = X(() => n.entity("switch", "grid_serving_enabled")), S = X(() => n.entity("binary_sensor", "grid_serving_active")), C = X(() => n.entity("time", "grid_serving_start")), w = X(() => n.entity("time", "grid_serving_end")), T = (e) => e?.available ? Q(e.state?.state) : null, E = (e) => e.available && T(e) === null ? s.value.unknown : e.displayValue, D = X(() => T(u.value)), O = X(() => {
			let e = D.value;
			return e === null || e < 0 || e > 100 ? "–" : ps(e, t.hass, +!Number.isInteger(e)) ?? "–";
		}), k = X(() => T(d.value)), A = X(() => {
			let e = k.value;
			return e === null || e === 0 ? s.value.grid : e < 0 ? s.value.feed : s.value.draw;
		});
		function j(e) {
			let n = T(e);
			if (n === null) return E(e);
			let r = e.state?.attributes.unit_of_measurement;
			if (r === "W" || r === "kW" || r === "MW") {
				let e = Math.abs(n) * (r === "MW" ? 1e6 : r === "kW" ? 1e3 : 1);
				return e >= 1e3 ? ps(e / 1e3, t.hass) + " kW" : ps(e, t.hass, Number.isInteger(e) ? 0 : 2) + " W";
			}
			return e.displayValue;
		}
		let M = X(() => {
			let e = T(h.value), t = T(g.value);
			return e !== null && e > 0 && !(t !== null && t > 0) ? s.value.charging + " " + j(h.value) : t !== null && t > 0 && !(e !== null && e > 0) ? s.value.discharging + " " + j(g.value) : e === 0 && t === 0 ? s.value.idle : [h.value, g.value].filter((e) => !!e).map((e) => e.name + " " + E(e)).join(" · ");
		});
		function ee(e) {
			let t = e?.available ? e.state?.state : void 0;
			return !t || $(t) === null ? null : t.endsWith(":00") && t.length === 8 ? t.slice(0, 5) : t;
		}
		let N = X(() => {
			let e = x.value?.available ? x.value.state?.state : null;
			if (e === "off") return s.value.off;
			if (e !== "on") return s.value.missing;
			let t = ee(C.value), n = ee(w.value);
			return t && n ? t + " – " + n : s.value.missing;
		}), te = _s(() => t.hass, () => t.entryId, () => b.value ? void 0 : v.value?.metadata.entity_id), ne = X(() => {
			if (b.value) return s.value.disabled;
			let e = te.data.value;
			if (te.loading.value) return s.value.loading;
			if (!v.value?.available || e?.status !== "ok" || e.entity_id !== v.value.metadata.entity_id) return s.value.missing;
			let n = ps(e.periods.day.change, t.hass);
			return n === null ? s.value.missing : n + " €";
		}), P = X(() => {
			let e = [];
			if (_.value) {
				let n = ps(T(_.value), t.hass);
				e.push({
					path: "stromtarif",
					icon: "tariff",
					label: s.value.tariff,
					value: n === null ? b.value ? s.value.setup : E(_.value) : n + " ct/kWh"
				});
			}
			return x.value && e.push({
				path: "netzdienliches-laden",
				icon: "sun",
				label: s.value.pause,
				value: N.value,
				note: S.value?.available && S.value.state?.state === "on" ? s.value.active : null
			}), v.value && e.push({
				path: "ersparnis",
				icon: "savings",
				label: s.value.today,
				value: ne.value,
				note: !b.value && !te.loading.value && y.value && y.value.state?.state !== "active" && ne.value !== s.value.missing ? s.value.partial : null
			}), e;
		}), re = X(() => u.value || d.value || f.value || p.value || M.value), ie = (e) => (t.basePath ?? "/sax-power-vue") + "/" + e;
		return (e, t) => re.value || P.value.length ? (W(), G("div", ml, [re.value ? (W(), G("div", hl, [
			B(u) || M.value || p.value ? (W(), G("div", gl, [K("div", _l, [
				B(u) ? (W(), G("details", vl, [K("summary", null, [K("span", null, [J(L(B(u).name), 1), q(Z, { name: "next" })]), q(Hc, {
					class: I(["storage-level", { "storage-level--missing": D.value === null }]),
					value: E(B(u))
				}, null, 8, ["class", "value"])]), q(Ns, {
					"entity-key": "soc",
					maximum: 100,
					segments: [
						{
							from: 0,
							color: "red",
							label: s.value.low
						},
						{
							from: 20,
							color: "yellow",
							label: s.value.medium
						},
						{
							from: 50,
							color: "green",
							label: s.value.high
						}
					]
				}, null, 8, ["segments"])])) : Y("", !0),
				M.value ? (W(), G("div", yl, [q(Z, { name: "power" }), J(L(M.value), 1)])) : Y("", !0),
				p.value ? (W(), G("details", {
					key: 2,
					class: "storage-limit",
					ref_key: "editor",
					ref: m
				}, [K("summary", null, [J(L(s.value.limit) + " " + L(E(p.value)), 1), q(Z, { name: "next" })]), q(pl, {
					class: "sax-card",
					domain: "number",
					"entity-key": "max_soc"
				})], 512)) : Y("", !0)
			]), D.value === null ? Y("", !0) : (W(), G(U, { key: 0 }, [q(zc, {
				value: D.value,
				variant: B(r),
				display: O.value
			}, null, 8, [
				"value",
				"variant",
				"display"
			]), K("button", {
				type: "button",
				class: "battery-cycle",
				"aria-label": c.value,
				title: c.value,
				onClick: t[0] ||= (...e) => B(i) && B(i)(...e)
			}, [q(Z, { name: "cycle" })], 8, bl)], 64))])) : Y("", !0),
			B(a) ? (W(), G("p", xl, L(s.value.temporary), 1)) : Y("", !0),
			B(d) || B(f) ? (W(), G("div", Sl, [B(d) ? (W(), G("div", Cl, [K("span", null, [q(Z, {
				name: "grid",
				class: I({ "grid-import": k.value !== null && k.value > 0 })
			}, null, 8, ["class"]), J(L(A.value), 1)]), q(Hc, { value: j(B(d)) }, null, 8, ["value"])])) : Y("", !0), B(f) ? (W(), G("div", wl, [K("span", null, [q(Z, { name: "temperature" }), J(L(s.value.temperature), 1)]), q(Hc, { value: E(B(f)) }, null, 8, ["value"])])) : Y("", !0)])) : Y("", !0)
		])) : Y("", !0), P.value.length ? (W(), G("div", Tl, [(W(!0), G(U, null, H(P.value, (t) => (W(), G("a", {
			class: "sax-card",
			key: t.path,
			href: ie(t.path),
			onClick: (n) => e.$emit("navigate", n, ie(t.path))
		}, [
			q(Z, {
				name: t.icon,
				badge: ""
			}, null, 8, ["name"]),
			K("span", Dl, [
				K("span", null, L(t.label), 1),
				q(Hc, { value: t.value }, null, 8, ["value"]),
				t.note ? (W(), G("span", Ol, L(t.note), 1)) : Y("", !0)
			]),
			q(Z, { name: "next" })
		], 8, El))), 128))])) : Y("", !0)])) : Y("", !0);
	}
}), [["styles", [".overview{--inset:clamp(18px, 3cqi, 36px);font-variant-numeric:tabular-nums;gap:18px;line-height:1.35;display:grid}.overview>*,.storage-info,.storage-facts>*,.overview-value{min-width:0}.storage-summary{background:linear-gradient(112deg, color-mix(in srgb, #00bb85 5%, var(--sax-surface)), color-mix(in srgb, #00b09c 19%, var(--sax-surface)));border-color:color-mix(in srgb, #00bb85 14%, var(--sax-border));flex-direction:column;display:flex}.storage-main{padding:18px 1% 18px var(--inset);flex:1;justify-content:space-between;align-items:center;display:flex;position:relative}.storage-main:before{content:\"\";pointer-events:none;background:repeating-linear-gradient(26deg,#0000 0 23px,#559a8e18 23px 24px),repeating-linear-gradient(-26deg,#0000 0 23px,#559a8e18 23px 24px);position:absolute;inset:0;-webkit-mask-image:linear-gradient(90deg,#0000 28%,#000);mask-image:linear-gradient(90deg,#0000 28%,#000)}.storage-info{flex-direction:column;align-items:start;gap:10px;display:flex;position:relative}.storage-soc{max-width:100%}.storage-soc summary{cursor:pointer;overflow-wrap:anywhere;list-style:none}.storage-soc summary::-webkit-details-marker{display:none}.storage-soc summary>span{align-items:center;gap:6px;margin:0;font-size:17px;font-weight:500;display:flex}.storage-soc summary svg{width:16px;transform:rotate(90deg)}.storage-soc[open] summary svg{transform:rotate(-90deg)}.storage-soc[open] .storage-level{font-size:30px}.storage-level{letter-spacing:-.06em;margin-top:8px;font-size:clamp(40px,6.8cqi,80px);font-weight:550;line-height:1.05;display:block}.storage-level--missing{letter-spacing:-.03em;font-size:23px}.storage-flow,.storage-facts span,.storage-limit summary,.device-details summary,.device-caption{align-items:center;gap:7px;display:flex}.storage-flow{overflow-wrap:anywhere;max-width:100%;color:var(--sax-green);font-size:16px;font-weight:500}.storage-flow svg{fill:currentColor;width:17px}.storage-limit{max-width:100%;margin-top:7px}.storage-limit summary,.device-details summary{cursor:pointer;min-height:44px;font-weight:500;list-style:none}.storage-limit summary::-webkit-details-marker{display:none}.device-details summary::-webkit-details-marker{display:none}.storage-limit summary{background:var(--sax-surface);border:1px solid var(--sax-border);border-radius:12px;width:-moz-fit-content;width:fit-content;padding:0 12px}.storage-limit summary svg{width:16px}.storage-limit[open] summary svg,.device-details[open] summary>svg:last-child{transform:rotate(90deg)}.storage-limit[open] .entity-control{margin-top:12px}.storage-main:has(.storage-limit[open]){padding-right:var(--inset)}.storage-main:has(.storage-limit[open]) .storage-info{width:100%}.battery-cycle{color:var(--sax-muted);cursor:pointer;width:44px;height:44px;font:inherit;background:0 0;border:0;border-radius:50%;place-items:center;padding:0;display:grid;position:absolute;top:3px;right:3px}.battery-cycle:hover,.battery-cycle:focus-visible{background:color-mix(in srgb, var(--sax-green) 10%, transparent);color:var(--sax-green)}.battery-cycle svg{width:18px;height:18px}.battery-warning{margin:0 var(--inset) 12px}.storage-main:has(.storage-limit[open]) :is(.battery-level,.battery-cycle){display:none}.battery-level{flex:none;width:49%;max-width:320px;margin-top:16px;margin-right:2%;position:relative}.storage-facts{padding:20px var(--inset);background:color-mix(in srgb, var(--sax-surface) 56%, transparent);border-top:1px solid var(--sax-border);border-radius:0 0 var(--sax-radius) var(--sax-radius);grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;display:grid}.storage-facts>div:only-child{grid-column:1/-1}.storage-facts>div+div{border-left:1px solid var(--sax-border);padding-left:var(--inset)}.storage-facts span,.overview-value span{color:var(--sax-muted);letter-spacing:0;font-size:14px}.storage-facts .dashboard-icon{width:17px}.grid-import{transform:rotate(180deg)}.storage-facts strong,.overview-value strong{letter-spacing:-.035em;margin-top:3px;font-size:clamp(22px,2.7cqi,29px);font-weight:500;display:block}.overview-links{grid-auto-rows:1fr;gap:14px;display:grid}.overview-links a{color:inherit;align-items:center;gap:clamp(12px,1.8cqi,22px);min-height:88px;padding:16px clamp(14px,2.4cqi,26px);text-decoration:none;display:flex}.overview-links a:hover,.storage-limit summary:hover,.device-details summary:hover{background:color-mix(in srgb, var(--sax-green) 5%, var(--sax-surface))}.overview-links a>svg:last-child,.device-details summary>svg:last-child{color:var(--sax-muted);margin-left:auto}@container sax-content (width>=680px){.overview:has(>:nth-child(2)){grid-template-columns:minmax(0,1.45fr) minmax(0,1fr)}}@container sax-content (width<=679px){.overview{gap:12px}.storage-main{padding-block:15px}.storage-info{gap:7px}.storage-level:not(.storage-level--missing){font-size:clamp(36px,11cqi,54px)}.storage-soc summary>span,.storage-flow{font-size:14px}.storage-limit summary{gap:3px;padding:4px 8px;font-size:14px}.storage-facts{padding:14px var(--inset);grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.storage-facts>div+div{padding-left:12px}.storage-facts span{gap:4px}.storage-facts strong{font-size:21px}.overview-links{gap:9px}.overview-links a{min-height:76px;padding:11px 16px}.overview-value strong{font-size:20px}}@container sax-content (width<=360px){.storage-facts span svg{display:none}.storage-flow{gap:4px;font-size:13px}.battery-level{width:42%;margin-right:0}}"]]]), Al = {
	key: 0,
	class: "entity-value"
}, jl = { class: "entity-value__name" }, Ml = { class: "entity-value__state" }, Nl = /*#__PURE__*/ Co(/* @__PURE__ */ Gn({
	__name: "EntityValue",
	props: {
		domain: { type: null },
		entityKey: { type: String },
		display: { type: Object }
	},
	setup(e) {
		let t = e, n = Pn(ys), r = X(() => t.display ?? n?.entity(t.domain, t.entityKey));
		return (e, t) => r.value ? (W(), G("div", Al, [K("span", jl, L(r.value.name), 1), K("span", Ml, L(r.value.displayValue), 1)])) : Y("", !0);
	}
}), [["styles", [".entity-value{color:var(--primary-text-color,#212121);overflow-wrap:anywhere;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:8px 20px;line-height:1.5;display:flex}.entity-value__name{color:var(--secondary-text-color,#666)}.entity-value__state{font-weight:500}"]]]), Pl = { class: "general-view" }, Fl = {
	key: 0,
	class: "general-view__status",
	role: "status"
}, Il = {
	key: 1,
	class: "general-view__status",
	role: "status"
}, Ll = {
	key: 0,
	class: "device-caption"
}, Rl = { class: "device-grid" }, zl = ["aria-labelledby"], Bl = ["id"], Vl = { class: "general-view__rows" }, Hl = /*#__PURE__*/ Co(/* @__PURE__ */ Gn({
	__name: "GeneralView",
	props: {
		hass: { type: Object },
		entryId: { type: String },
		basePath: { type: String }
	},
	emits: ["navigate"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Pn(ys), a = Kn(), o = X(() => i?.language.value === "de" ? {
			energy: "Speicher und Energie",
			device: "System und Betrieb",
			details: "Gerätedetails",
			batteryCycles: "Ladezyklen",
			calculated: "Errechnet",
			loading: "Die Entitäten werden geladen …",
			empty: "Für diese Ansicht sind keine Entitäten verfügbar."
		} : {
			energy: "Battery and energy",
			device: "System and operation",
			details: "Device details",
			batteryCycles: "Battery cycles",
			calculated: "Calculated",
			loading: "Loading entities …",
			empty: "No entities are available for this view."
		}), s = /* @__PURE__ */ new Map([
			["mWh", .001],
			["Wh", 1],
			["kWh", 1e3],
			["MWh", 1e6],
			["GWh", 1e9],
			["TWh", 0xe8d4a51000],
			["J", 1 / 3600],
			["kJ", 1e3 / 3600],
			["MJ", 1e6 / 3600],
			["GJ", 1e9 / 3600],
			["cal", 4.184 / 3600],
			["kcal", 4184 / 3600],
			["Mcal", 4184e3 / 3600],
			["Gcal", 4184e6 / 3600]
		]);
		function c(e) {
			let t = e?.available ? e.state : void 0, n = Q(t?.state), r = t?.attributes.unit_of_measurement, i = typeof r == "string" ? s.get(r) : void 0;
			return n === null || i === void 0 ? null : Q(n * i);
		}
		let l = X(() => {
			if (!i) return;
			let e = i.entity("sensor", "battery_cycles"), t = Q(e?.state?.state);
			if (e?.available && t !== null && t >= 0) return;
			let r = c(i.entity("sensor", "energy_charged")), a = c(i.entity("sensor", "battery_capacity"));
			if (r === null || r < 0 || a === null || a <= 0) return;
			let s = ps(r / a, n.hass, 1);
			if (s !== null) return {
				name: e?.name ?? o.value.batteryCycles,
				displayValue: `${s} (${o.value.calculated})`
			};
		}), u = [{
			title: "energy",
			entities: [
				["sensor", "battery_capacity"],
				["sensor", "energy_charged"],
				["sensor", "energy_discharged"],
				["sensor", "battery_cycles"],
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
		}], d = X(() => u.map((e) => ({
			...e,
			entities: e.entities.filter(([e, t]) => i?.entity(e, t) || t === "battery_cycles" && l.value)
		})).filter((e) => e.entities.length)), f = X(() => d.value.length > 0), p = /* @__PURE__ */ z(), m = X(() => i?.entity("switch", "storage_switch"));
		V([p, () => m.value?.pending || m.value?.error], ([e, t]) => {
			e && t && (e.open = !0);
		});
		let h = X(() => i?.entity("sensor", "storage_event_text")), g = X(() => f.value || [
			"soc",
			"storage_max_cell_temp",
			"charge_power",
			"discharge_power",
			"smartmeter_power"
		].some((e) => i?.entity("sensor", e)) || i?.entity("number", "max_soc") || i?.entity("sensor", "economics_current_import_price") || i?.entity("sensor", "economics_net_savings") || i?.entity("switch", "grid_serving_enabled"));
		return (t, n) => (W(), G("div", Pl, [
			!B(i)?.ready.value && !B(i)?.error.value ? (W(), G("p", Fl, L(o.value.loading), 1)) : B(i)?.ready.value && !g.value ? (W(), G("p", Il, L(o.value.empty), 1)) : Y("", !0),
			g.value ? (W(), yi(kl, {
				key: 2,
				hass: e.hass,
				"entry-id": e.entryId,
				"base-path": e.basePath,
				onNavigate: n[0] ||= (e, t) => r("navigate", e, t)
			}, null, 8, [
				"hass",
				"entry-id",
				"base-path"
			])) : Y("", !0),
			f.value ? (W(), G("details", {
				key: 3,
				class: "device-details sax-card",
				ref_key: "details",
				ref: p
			}, [K("summary", null, [
				q(Z, { name: "device" }),
				J(L(o.value.details), 1),
				h.value ? (W(), G("span", Ll, L(h.value.displayValue), 1)) : Y("", !0),
				q(Z, { name: "next" })
			]), K("div", Rl, [(W(!0), G(U, null, H(d.value, (e) => (W(), G("section", {
				key: e.title,
				class: I(["general-view__card", `general-view__card--${e.title}`]),
				"aria-labelledby": `${B(a)}-${e.title}`
			}, [K("h2", { id: `${B(a)}-${e.title}` }, L(o.value[e.title]), 9, Bl), K("div", Vl, [(W(!0), G(U, null, H(e.entities, ([e, t]) => (W(), G(U, { key: `${e}.${t}` }, [e === "switch" ? (W(), yi(pl, {
				key: 0,
				domain: e,
				"entity-key": t,
				"confirm-switch": e === "switch" && t === "storage_switch"
			}, null, 8, [
				"domain",
				"entity-key",
				"confirm-switch"
			])) : (W(), yi(Nl, {
				key: 1,
				domain: e,
				"entity-key": t,
				display: t === "battery_cycles" ? l.value : void 0
			}, null, 8, [
				"domain",
				"entity-key",
				"display"
			]))], 64))), 128))])], 10, zl))), 128))])], 512)) : Y("", !0)
		]));
	}
}), [["styles", [".general-view{gap:18px;min-width:0;display:grid}.device-details{min-width:0}.device-details summary{border-radius:var(--sax-radius);gap:14px;min-height:64px;padding:12px 24px}.device-caption{color:var(--sax-muted);text-align:right;margin-left:auto;font-weight:450}.device-details summary>.device-caption+svg:last-child{margin-left:0}.device-grid{border-top:1px solid var(--divider-color,#dce5e5);min-width:0;padding:16px 0;display:grid}.general-view__card{min-width:0;padding-inline:24px}.general-view__card+.general-view__card{border-inline-start:1px solid var(--sax-border)}.general-view__card h2{color:var(--sax-green,var(--primary-color));margin:0 0 6px;font-size:15px;font-weight:550;line-height:1.5}.general-view__rows>.entity-value{min-height:36px;padding-block:7px}.general-view__rows>*+*{border-top:1px solid var(--divider-color,#dce5e5)}.general-view__rows .entity-control{padding:4px 0 0}.general-view__status{color:var(--secondary-text-color,#666);margin:0;line-height:1.6}@container sax-content (width>=680px){.device-grid:has(>:nth-child(2)){grid-template-columns:repeat(2,minmax(0,1fr))}}@container sax-content (width<=679px){.general-view{gap:12px}.device-details summary{gap:8px;min-height:58px;padding:10px 14px}.general-view__card{padding-inline:14px}.general-view__card+.general-view__card{border-inline-start:0;border-top:1px solid var(--sax-border);margin-top:8px;padding-top:14px}}@container sax-content (width<=360px){.device-details summary>svg:first-child{display:none}}"]]]), Ul = ["aria-busy"], Wl = { class: "month-selection__header" }, Gl = {
	class: "month-selection__overview",
	"aria-live": "polite",
	"aria-atomic": "true"
}, Kl = { class: "month-selection__summary" }, ql = { class: "month-selection__count" }, Jl = ["aria-expanded"], Yl = { class: "month-selection__feedback" }, Xl = {
	key: 0,
	role: "status"
}, Zl = {
	key: 1,
	role: "status"
}, Ql = {
	key: 2,
	role: "status"
}, $l = {
	key: 3,
	role: "status"
}, eu = {
	key: 0,
	class: "month-selection__hint"
}, tu = { class: "month-selection__quarters" }, nu = { class: "month-selection__options" }, ru = {
	key: 1,
	class: "month-selection__missing"
}, iu = { class: "month-selection__missing-target" }, au = ["aria-describedby"], ou = ["id"], su = /*#__PURE__*/ Co(/* @__PURE__ */ Gn({
	__name: "MonthSelection",
	props: {
		entityKeys: { type: Array },
		alwaysExpanded: { type: Boolean }
	},
	setup(e) {
		let t = e, n = Pn(ys), r = /* @__PURE__ */ z(!1), i = X(() => t.alwaysExpanded || r.value), a = `sax-months-${Kn()}`, o = X(() => n?.language.value ?? "en"), s = X(() => o.value === "de" ? {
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
		return (t, o) => (W(), G("div", {
			class: "month-selection",
			"aria-busy": m.value
		}, [
			K("div", Wl, [K("div", Gl, [K("p", Kl, L(f.value), 1), K("p", ql, L(p.value), 1)]), e.alwaysExpanded ? Y("", !0) : (W(), G("button", {
				key: 0,
				type: "button",
				class: "month-selection__toggle",
				"aria-expanded": r.value,
				"aria-controls": a,
				onClick: o[0] ||= (e) => r.value = !r.value
			}, [J(L(r.value ? s.value.close : s.value.edit) + " ", 1), (W(), G("svg", {
				viewBox: "0 0 24 24",
				width: "18",
				height: "18",
				"aria-hidden": "true",
				class: I({ "month-selection__chevron--expanded": r.value })
			}, [...o[1] ||= [K("path", { d: "m6 9 6 6 6-6" }, null, -1)]], 2))], 8, Jl))]),
			K("div", Yl, [
				i.value ? Y("", !0) : (W(), G(U, { key: 0 }, [(W(!0), G(U, null, H(h.value, (e) => (W(), G("p", {
					key: e,
					class: "month-selection__error",
					role: "alert"
				}, L(e), 1))), 128)), m.value ? (W(), G("p", Xl, L(s.value.pending), 1)) : Y("", !0)], 64)),
				B(n)?.connected.value ? Y("", !0) : (W(), G("p", Zl, L(s.value.disconnected), 1)),
				d.value.length ? (W(), G("p", Ql, L(s.value.unknown) + ": " + L(d.value.map((e) => e.name).join(", ")), 1)) : Y("", !0),
				g.value.length ? (W(), G("p", $l, L(s.value.readOnly) + ": " + L(g.value.map((e) => e.name).join(", ")), 1)) : Y("", !0)
			]),
			jn(K("div", {
				id: a,
				class: "month-selection__details"
			}, [e.alwaysExpanded ? Y("", !0) : (W(), G("p", eu, L(s.value.hint), 1)), K("div", tu, [(W(!0), G(U, null, H(l.value, (e) => (W(), G("fieldset", {
				key: e.index,
				class: "month-selection__quarter"
			}, [K("legend", null, L(e.name), 1), K("div", nu, [(W(!0), G(U, null, H(e.months, (e) => (W(), G(U, { key: e.index }, [e.entity && e.key ? (W(), yi(pl, {
				key: 0,
				domain: "switch",
				"entity-key": e.key,
				label: e.name,
				"month-tile": ""
			}, null, 8, ["entity-key", "label"])) : (W(), G("div", ru, [K("label", iu, [K("span", null, L(e.name), 1), K("input", {
				type: "checkbox",
				role: "switch",
				disabled: "",
				indeterminate: !0,
				"aria-describedby": `${a}-${e.index}-missing`
			}, null, 8, au)]), K("p", { id: `${a}-${e.index}-missing` }, L(s.value.unavailable), 9, ou)]))], 64))), 128))])]))), 128))])], 512), [[fa, i.value]])
		], 8, Ul));
	}
}), [["styles", [".month-selection{min-width:0}.month-selection__header{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;display:flex}.month-selection__overview{overflow-wrap:anywhere;flex:180px;min-width:0}.month-selection__summary{margin:0;font-size:16px;font-weight:500;line-height:1.5}.month-selection__count,.month-selection__hint{color:var(--secondary-text-color,#666);margin:4px 0 0;font-size:14px;line-height:1.5}.month-selection__toggle{border:1px solid var(--divider-color,#e0e0e0);background:var(--card-background-color,#fff);min-height:44px;color:var(--primary-text-color,#212121);font:inherit;cursor:pointer;border-radius:8px;flex-shrink:0;justify-content:center;align-items:center;gap:8px;padding:8px 12px;font-size:14px;display:inline-flex}.month-selection__toggle:hover{background:var(--secondary-background-color,#f5f5f5)}:is(.month-selection__toggle:focus-visible,.month-selection .entity-control__month-target:has(input:focus-visible)){outline:2px solid var(--primary-color,#03a9f4);outline-offset:2px}.month-selection__toggle svg{fill:none;stroke:currentColor;stroke-width:2px;stroke-linecap:round;stroke-linejoin:round}.month-selection__chevron--expanded{transform:rotate(180deg)}.month-selection__details{border-top:1px solid var(--divider-color,#e0e0e0);margin-top:16px;padding-top:16px}.month-selection__hint{margin:0 0 16px}.month-selection__quarters{grid-template-columns:minmax(0,1fr);gap:16px;display:grid}.month-selection__quarter{border:0;min-width:0;margin:0;padding:0}.month-selection__quarter legend{color:var(--secondary-text-color,#666);margin-bottom:8px;padding:0;font-size:13px;font-weight:500}.month-selection__options{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;display:grid}.month-selection .entity-control.entity-control--month,.month-selection__missing{border:1px solid var(--divider-color,#e0e0e0);background:var(--card-background-color,#fff);border-radius:8px;flex-flow:column;align-items:stretch;gap:0;min-width:0;padding:0;display:flex}.month-selection .entity-control.entity-control--selected{border-color:color-mix(in srgb, var(--primary-color,#03a9f4) 55%, var(--divider-color,#e0e0e0));background:color-mix(in srgb, var(--primary-color,#03a9f4) 12%, var(--card-background-color,#fff))}.month-selection .entity-control__month-target,.month-selection__missing-target{cursor:pointer;border-radius:7px;flex-direction:column-reverse;flex:auto;justify-content:center;align-items:center;gap:8px;min-height:44px;padding:10px 6px;display:flex}.month-selection__missing-target{cursor:not-allowed}.month-selection .entity-control__month-target:has(:disabled){cursor:not-allowed}.month-selection .entity-control__name,.month-selection__missing-target span{text-align:center;overflow-wrap:anywhere;min-width:0;max-width:100%;font-size:14px;font-weight:500;line-height:1.4}.month-selection__missing input[type=checkbox]{width:22px;height:22px;min-height:22px;accent-color:var(--primary-color,#03a9f4);flex-shrink:0;margin:0;padding:0}.month-selection .entity-control__feedback,.month-selection__missing p{overflow-wrap:anywhere;min-width:0;color:var(--secondary-text-color,#666);flex:none;margin:0;padding:0 12px 10px;font-size:13px;line-height:1.5}.month-selection__feedback{color:var(--secondary-text-color,#666);overflow-wrap:anywhere;gap:8px;margin-top:12px;font-size:14px;line-height:1.5;display:grid}.month-selection__feedback:empty{display:none}.month-selection__feedback p{margin:0}.month-selection__error{color:var(--error-color,#b71c1c)}@container sax-content (width>=600px){.month-selection__quarters{grid-template-columns:repeat(2,minmax(0,1fr))}}"]]]), cu = ["aria-busy"], lu = { class: "time-window-control__inputs" }, uu = ["for"], du = [
	"id",
	"name",
	"value",
	"disabled",
	"aria-invalid",
	"aria-describedby",
	"onInput",
	"onChange",
	"onBlur"
], fu = ["disabled"], pu = ["disabled"], mu = ["id"], hu = ["id"], gu = ["aria-label"], _u = [
	"disabled",
	"aria-label",
	"aria-valuenow",
	"aria-valuetext",
	"aria-describedby",
	"onKeydown",
	"onPointerdown"
], vu = {
	class: "time-window-control__marker-label",
	"aria-hidden": "true"
}, yu = { class: "time-window-control__duration" }, bu = ["id"], xu = ["id"], Su = {
	key: 0,
	class: "time-window-control__error",
	role: "alert"
}, Cu = {
	key: 1,
	role: "status"
}, wu = /*#__PURE__*/ Co(/* @__PURE__ */ Gn({
	__name: "TimeWindowControl",
	props: { kind: { type: String } },
	setup(e) {
		let t = e, n = Pn(ys), r = X(() => n?.entity("time", `${t.kind}_start`)), i = X(() => n?.entity("time", `${t.kind}_end`)), a = `sax-window-${Kn()}`, o = X(() => n?.language.value ?? "en"), s = X(() => o.value === "de" ? {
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
		}), c = /* @__PURE__ */ z(""), l = /* @__PURE__ */ z(""), u = /* @__PURE__ */ z(!1), d = /* @__PURE__ */ z(), f = /* @__PURE__ */ z(), p = /* @__PURE__ */ z(null), m = /* @__PURE__ */ z(!1), h = /* @__PURE__ */ z(!1), g = /* @__PURE__ */ z(!1), _ = 0, v = null;
		function y(e) {
			let t = (e) => String(e).padStart(2, "0");
			return `${t(Math.floor(e / 3600))}:${t(Math.floor(e / 60) % 60)}:${t(e % 60)}`;
		}
		function b(e) {
			let t = $(e);
			if (t === null) return "—";
			let n = y(t);
			return t % 60 ? n : n.slice(0, 5);
		}
		function x(e) {
			return $(e) === null ? "" : e.slice(0, 5);
		}
		let S = X(() => r.value?.state?.state ?? ""), C = X(() => i.value?.state?.state ?? ""), w = X(() => !!r.value?.available && !!i.value?.available && $(S.value) !== null && $(C.value) !== null), T = X(() => typeof r.value?.metadata.device_id == "string" && r.value.metadata.device_id.length > 0 && r.value.metadata.device_id === i.value?.metadata.device_id), E = X(() => w.value ? `${b(S.value)} – ${b(C.value)}${s.value.unit ? ` ${s.value.unit}` : ""}` : [r.value, i.value].map((e) => e?.available && $(e.state?.state ?? "") !== null ? `${b(e.state.state)}${s.value.unit ? ` ${s.value.unit}` : ""}` : s.value.missingValue).join(" – ")), D = X(() => $(c.value) !== null && $(l.value) !== null), O = X(() => u.value && ($(c.value) !== $(S.value) || $(l.value) !== $(C.value))), k = X(() => m.value || !!r.value?.pending || !!i.value?.pending), A = X(() => !n?.ready.value || !n.connected.value || !w.value || !T.value || !r.value?.canControl || !i.value?.canControl || k.value), j = X(() => p.value ? `${P.value.find((e) => e.key === p.value).name}: ${s.value.invalid}` : r.value?.error || i.value?.error), M = X(() => n?.connected.value ? w.value ? T.value ? !r.value?.canControl || !i.value?.canControl ? s.value.readOnly : k.value ? s.value.pending : h.value ? s.value.awaiting : g.value ? s.value.changed : "" : s.value.incompatible : s.value.unavailable : s.value.disconnected), ee = X(() => u.value || !w.value ? c.value : S.value), N = X(() => u.value || !w.value ? l.value : C.value), te = X(() => {
			let e = $(ee.value), t = $(N.value);
			if (e === null || t === null) return "—";
			let n = (t - e + 86400) % 86400;
			if (!n) return s.value.empty;
			let r = Math.floor(n / 3600), i = Math.floor(n / 60) % 60, a = n % 60;
			return [
				r && `${r} ${s.value.hour}`,
				i && `${i} ${s.value.minute}`,
				a && `${a} ${s.value.second}`,
				t < e && s.value.nextDay
			].filter(Boolean).join(" · ");
		}), ne = X(() => {
			let e = $(ee.value), t = $(N.value);
			return e === null || t === null || e === t ? [] : (t > e ? [[e, t]] : [[e, 86400], [0, t]]).filter(([e, t]) => e !== t).map(([e, t]) => ({
				left: `${e / 864}%`,
				width: `${(t - e) / 864}%`
			}));
		}), P = X(() => [{
			key: "start",
			value: c.value,
			name: r.value?.name || s.value.start,
			shortName: s.value.start,
			marker: s.value.startMarker
		}, {
			key: "end",
			value: l.value,
			name: i.value?.name || s.value.end,
			shortName: s.value.end,
			marker: s.value.endMarker
		}]);
		function re() {
			let e = v;
			v = null, e?.target.hasPointerCapture?.(e.pointerId) && e.target.releasePointerCapture(e.pointerId);
		}
		V([
			() => r.value?.metadata.entity_id,
			() => i.value?.metadata.entity_id,
			S,
			C,
			w,
			T,
			() => r.value?.metadata.device_id,
			() => i.value?.metadata.device_id,
			() => t.kind
		], (e, t) => {
			let n = typeof t?.[2] == "string" ? t[2] : "", r = typeof t?.[3] == "string" ? t[3] : "", i = u.value && ($(c.value) !== $(n) || $(l.value) !== $(r)), a = k.value || h.value;
			_ += 1, re(), m.value = !1, h.value = !1, u.value = !1, p.value = null, g.value = !!t?.length && i && !a && w.value, c.value = w.value ? x(S.value) : "", l.value = w.value ? x(C.value) : "";
		}, {
			immediate: !0,
			flush: "sync"
		}), V(A, (e) => {
			e && re();
		}, { flush: "sync" }), cr(re);
		function ie(e, t) {
			A.value || (e === "start" ? c.value = t : l.value = t, p.value === e && (p.value = null), u.value = !0, h.value = !1, g.value = !1);
		}
		function ae(e, t) {
			let n = t.target;
			ie(e, n.value);
		}
		function se(e) {
			let t = ws(e);
			return $(t) === null ? e : x(t);
		}
		function ce(e) {
			let t = ["start", "end"].map((e) => ({
				boundary: e,
				input: f.value?.querySelector(`[name="${e}"]`)
			}));
			for (let { boundary: n, input: r } of t) {
				if (!r) continue;
				let t = n === "start" ? c.value : l.value, i = !e || n === e ? se(r.value) : r.value;
				(r.value !== t || i !== t) && ie(n, i), r.value = i;
			}
		}
		function F(e) {
			A.value || ce(e);
		}
		function le(e, t) {
			if (A.value) return;
			let n = $(e === "start" ? c.value : l.value);
			if (n === null) return;
			let r = {
				ArrowRight: 60,
				ArrowUp: 60,
				ArrowLeft: -60,
				ArrowDown: -60,
				PageUp: 900,
				PageDown: -900
			};
			(t.key in r || t.key === "Home" || t.key === "End") && (t.preventDefault(), ie(e, x(y(t.key === "Home" ? 0 : t.key === "End" ? 86340 : Math.max(0, Math.min(86340, Math.floor(n / 60) * 60 + r[t.key]))))));
		}
		function ue(e) {
			if (!v || v.pointerId !== e.pointerId || A.value || !d.value) return;
			let t = d.value.getBoundingClientRect();
			if (t.width <= 0 || !v.moved && e.clientX === v.originX) return;
			let n = Math.max(0, Math.min(1439, Math.round(v.originSeconds / 60 + (e.clientX - v.originX) / t.width * 1440)));
			v.moved = !0, ie(v.boundary, y(n * 60).slice(0, 5));
		}
		function de(e, t) {
			if (A.value || !D.value || t.button !== 0 || t.isPrimary === !1) return;
			let n = t.currentTarget;
			n.focus(), v = {
				boundary: e,
				pointerId: t.pointerId,
				target: n,
				moved: !1,
				originX: t.clientX,
				originSeconds: $(e === "start" ? c.value : l.value)
			}, n.setPointerCapture?.(t.pointerId), t.preventDefault();
		}
		function fe(e) {
			v?.pointerId === e.pointerId && (v.moved && ue(e), re());
		}
		function pe() {
			if (!k.value) {
				re(), u.value = !1, p.value = null, g.value = !1, c.value = w.value ? x(S.value) : "", l.value = w.value ? x(C.value) : "";
				for (let e of P.value) {
					let r = f.value?.querySelector(`[name="${e.key}"]`);
					r && (r.value = e.value), n?.clearControlError("time", `${t.kind}_${e.key}`);
				}
			}
		}
		async function me() {
			if (!n || A.value) return;
			if (ce(), p.value = $(c.value) === null ? "start" : $(l.value) === null ? "end" : null, p.value) {
				f.value?.querySelector(`[name="${p.value}"]`)?.focus();
				return;
			}
			if (!O.value) return;
			let e = _;
			m.value = !0, g.value = !1;
			let r = await n.performTimeWindow(t.kind, `${c.value}:00`, `${l.value}:00`);
			e === _ && (m.value = !1, h.value = r && O.value);
		}
		return (e, t) => r.value || i.value ? (W(), G("form", {
			key: 0,
			ref_key: "form",
			ref: f,
			class: "time-window-control",
			"aria-busy": k.value,
			onSubmit: lo(me, ["prevent"])
		}, [
			K("div", lu, [(W(!0), G(U, null, H(P.value, (e) => (W(), G("label", {
				key: e.key,
				for: `${a}-${e.key}`,
				class: "time-window-control__field"
			}, [K("span", null, [J(L(e.name), 1), s.value.unit ? (W(), G(U, { key: 0 }, [J(" (" + L(s.value.unit) + ")", 1)], 64)) : Y("", !0)]), K("input", {
				id: `${a}-${e.key}`,
				name: e.key,
				type: "text",
				inputmode: "numeric",
				autocomplete: "off",
				placeholder: "HH:MM",
				value: e.value,
				disabled: A.value,
				"aria-invalid": p.value === e.key,
				"aria-describedby": `${a}-time-hint ${a}-confirmed ${a}-status`,
				onInput: (t) => ae(e.key, t),
				onChange: (t) => F(e.key),
				onBlur: (t) => F(e.key)
			}, null, 40, du)], 8, uu))), 128)), q(qc, null, {
				default: An(() => [K("button", {
					class: "time-window-control__apply",
					type: "submit",
					disabled: A.value
				}, L(s.value.apply), 9, fu), K("button", {
					class: "time-window-control__cancel",
					type: "button",
					disabled: k.value,
					onClick: pe
				}, L(s.value.cancel), 9, pu)]),
				_: 1
			})]),
			K("p", {
				id: `${a}-time-hint`,
				class: "time-window-control__hint"
			}, L(s.value.timeHint), 9, mu),
			K("p", {
				id: `${a}-confirmed`,
				class: "time-window-control__confirmed"
			}, L(s.value.confirmed) + ": " + L(E.value), 9, hu),
			K("div", {
				class: "time-window-control__timeline",
				"aria-label": s.value.timeline,
				role: "group"
			}, [K("div", {
				ref_key: "rail",
				ref: d,
				class: I(["time-window-control__rail", { "time-window-control__rail--draft": O.value }])
			}, [(W(!0), G(U, null, H(ne.value, (e, t) => (W(), G("span", {
				key: t,
				class: "time-window-control__segment",
				style: oe(e)
			}, null, 4))), 128))], 2), (W(!0), G(U, null, H(P.value, (e) => (W(), G("button", {
				key: e.key,
				type: "button",
				role: "slider",
				class: I(["time-window-control__handle", `time-window-control__handle--${e.key}`]),
				style: oe({ left: `${(B($)(e.value) ?? 0) / 864}%` }),
				disabled: A.value || !D.value,
				"aria-label": e.marker,
				"aria-valuemin": "0",
				"aria-valuemax": "86340",
				"aria-valuenow": B($)(e.value) ?? 0,
				"aria-valuetext": `${b(e.value)}${s.value.unit ? ` ${s.value.unit}` : ""}`,
				"aria-describedby": `${a}-help ${a}-confirmed`,
				"aria-orientation": "horizontal",
				onKeydown: (t) => le(e.key, t),
				onPointerdown: (t) => de(e.key, t),
				onPointermove: ue,
				onPointerup: fe,
				onPointercancel: re,
				onLostpointercapture: re
			}, [K("span", vu, L(e.shortName), 1), t[0] ||= K("span", {
				class: "time-window-control__marker-dot",
				"aria-hidden": "true"
			}, null, -1)], 46, _u))), 128))], 8, gu),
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
			K("p", yu, [K("span", null, L(O.value ? s.value.draft : s.value.duration) + ":", 1), J(" " + L(te.value), 1)]),
			K("p", {
				id: `${a}-help`,
				class: "time-window-control__sr-only"
			}, L(s.value.help), 9, bu),
			K("div", {
				id: `${a}-status`,
				class: "time-window-control__feedback"
			}, [j.value ? (W(), G("p", Su, L(j.value), 1)) : M.value ? (W(), G("p", Cu, L(M.value), 1)) : Y("", !0)], 8, xu)
		], 40, cu)) : Y("", !0);
	}
}), [["styles", [".time-window-control{min-width:0;color:var(--primary-text-color,#212121)}.time-window-control__inputs{flex-wrap:wrap;align-items:end;gap:10px;display:flex}.time-window-control__field{flex:136px;gap:5px;min-width:0;font-size:14px;display:grid}.time-window-control__field input,.time-window-control__apply,.time-window-control__cancel{box-sizing:border-box;border:1px solid var(--divider-color,#767676);min-width:0;max-width:100%;min-height:44px;color:inherit;background:var(--card-background-color,#fff);font:inherit;border-radius:6px;padding:8px 10px;font-size:16px}.time-window-control__field input{width:100%}.time-window-control__field input[aria-invalid=true]{border-color:var(--error-color,#db4437)}.time-window-control__apply,.time-window-control__cancel{border-color:var(--primary-color,#03a9f4);cursor:pointer;flex:none;padding-inline:7px}.time-window-control__hint,.time-window-control__confirmed,.time-window-control__duration{color:var(--secondary-text-color,#666);overflow-wrap:anywhere;margin:9px 0 0;font-size:14px;line-height:1.5}.time-window-control__timeline{height:94px;margin:6px 22px 0;position:relative}.time-window-control__rail{background:var(--divider-color,#ddd);border-radius:3px;height:6px;position:absolute;top:44px;left:0;right:0;overflow:hidden}.time-window-control__segment{background:var(--primary-color,#03a9f4);height:100%;position:absolute}.time-window-control__rail--draft .time-window-control__segment{background-image:repeating-linear-gradient(135deg,#0000 0 5px,#ffffff3d 5px 8px)}.time-window-control__handle{width:44px;height:44px;min-height:0;color:inherit;font:inherit;cursor:ew-resize;touch-action:none;background:0 0;border:0;border-radius:6px;padding:0;display:block;position:absolute;transform:translate(-50%)}.time-window-control__handle--start{top:0}.time-window-control__handle--end{top:50px}.time-window-control__marker-label{white-space:nowrap;width:max-content;font-size:12px;line-height:16px;position:absolute;left:50%;transform:translate(-50%)}.time-window-control__handle--start .time-window-control__marker-label{top:0}.time-window-control__handle--end .time-window-control__marker-label{bottom:0}.time-window-control__marker-dot{box-sizing:border-box;border:2px solid var(--primary-color,#03a9f4);background:var(--card-background-color,#fff);border-radius:50%;width:18px;height:18px;position:absolute;left:13px}.time-window-control__handle--start .time-window-control__marker-dot{bottom:3px}.time-window-control__handle--end .time-window-control__marker-dot{top:3px}.time-window-control__marker-dot:after{content:\"\";background:var(--primary-color,#03a9f4);width:2px;height:6px;position:absolute;left:6px}.time-window-control__handle--start .time-window-control__marker-dot:after{top:14px}.time-window-control__handle--end .time-window-control__marker-dot:after{bottom:14px}.time-window-control__ticks{height:18px;color:var(--secondary-text-color,#666);margin:0 22px;font-size:12px;position:relative}.time-window-control__ticks span{white-space:nowrap;position:absolute;left:0}.time-window-control__ticks span:nth-child(2){left:25%;transform:translate(-50%)}.time-window-control__ticks span:nth-child(3){left:50%;transform:translate(-50%)}.time-window-control__ticks span:nth-child(4){left:75%;transform:translate(-50%)}.time-window-control__ticks span:last-child{left:auto;right:0}.time-window-control :disabled{opacity:.6;cursor:not-allowed}.time-window-control input:focus-visible,.time-window-control button:focus-visible{outline:2px solid var(--primary-color,#03a9f4);outline-offset:2px}.time-window-control__feedback{color:var(--secondary-text-color,#666);overflow-wrap:anywhere;margin-top:6px;font-size:14px;line-height:1.5}.time-window-control__feedback:empty{display:none}.time-window-control__feedback p{margin:0}.time-window-control__error{color:var(--error-color,#b71c1c)}.time-window-control__sr-only{clip-path:inset(50%);white-space:nowrap;border:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}"]]]), Tu = { class: "charging-view" }, Eu = {
	key: 0,
	class: "charging-view__status",
	role: "status"
}, Du = {
	key: 1,
	class: "charging-view__status",
	role: "status"
}, Ou = {
	key: 3,
	class: "charging-view__cards"
}, ku = ["aria-labelledby"], Au = ["id"], ju = /*#__PURE__*/ Co(/* @__PURE__ */ Gn({
	__name: "ChargingLayout",
	props: {
		switchKey: { type: String },
		cards: { type: Array }
	},
	setup(e) {
		let t = e, n = Pn(ys), r = Kn(), i = X(() => n?.language.value ?? "en"), a = X(() => t.cards.map((e) => {
			let r = e.entities.filter(([e, t]) => n?.entity(e, t)), i = e.layout === "months" && (r.length || n?.entity("switch", t.switchKey)) ? e.entities : r;
			return {
				...e,
				showTimeWindow: !!(e.timeWindow && i.some(([e]) => e === "time")),
				entities: i.filter(([t]) => !e.timeWindow || t !== "time")
			};
		}).filter((e) => e.entities.length || e.showTimeWindow)), o = X(() => !!n?.entity("switch", t.switchKey)), s = X(() => i.value === "de" ? {
			loading: "Die Entitäten werden geladen …",
			empty: "Für diese Ansicht sind keine Entitäten verfügbar."
		} : {
			loading: "Loading entities …",
			empty: "No entities are available for this view."
		});
		return (t, c) => (W(), G("div", Tu, [
			!B(n)?.ready.value && !B(n)?.error.value ? (W(), G("p", Eu, L(s.value.loading), 1)) : B(n)?.ready.value && !o.value && !a.value.length ? (W(), G("p", Du, L(s.value.empty), 1)) : Y("", !0),
			o.value ? (W(), yi(pl, {
				key: 2,
				class: "sax-card",
				domain: "switch",
				"entity-key": e.switchKey
			}, null, 8, ["entity-key"])) : Y("", !0),
			a.value.length ? (W(), G("div", Ou, [(W(!0), G(U, null, H(a.value, (e) => (W(), G("section", {
				key: e.key,
				class: "charging-view__card sax-card",
				"aria-labelledby": `${B(r)}-${e.key}`
			}, [
				K("h2", {
					class: "card-heading",
					id: `${B(r)}-${e.key}`
				}, [q(Z, {
					name: e.layout === "months" ? "calendar" : "sun",
					badge: ""
				}, null, 8, ["name"]), J(L(e.title[i.value]), 1)], 8, Au),
				e.showTimeWindow && e.timeWindow ? (W(), yi(wu, {
					key: 0,
					kind: e.timeWindow
				}, null, 8, ["kind"])) : Y("", !0),
				ur(t.$slots, `${e.key}-settings`),
				e.entities.length ? (W(), G("div", {
					key: 1,
					class: I(["charging-view__rows", {
						"charging-view__rows--columns": e.layout === "columns",
						"charging-view__rows--months": e.layout === "months"
					}])
				}, [e.layout === "months" ? (W(), yi(su, {
					key: 0,
					"entity-keys": e.entities.map(([, e]) => e)
				}, null, 8, ["entity-keys"])) : (W(!0), G(U, { key: 1 }, H(e.entities, ([e, t]) => (W(), G(U, { key: `${e}.${t}` }, [e === "switch" || e === "number" || e === "time" || e === "select" ? (W(), yi(pl, {
					key: 0,
					domain: e,
					"entity-key": t
				}, null, 8, ["domain", "entity-key"])) : (W(), yi(Nl, {
					key: 1,
					domain: e,
					"entity-key": t
				}, null, 8, ["domain", "entity-key"]))], 64))), 128))], 2)) : Y("", !0)
			], 8, ku))), 128))])) : Y("", !0)
		]));
	}
}), [["styles", [".charging-view{gap:20px;min-width:0;margin-top:12px;display:grid}.charging-view__cards{align-content:start;gap:20px;min-width:0;display:grid}.charging-view__card{min-width:0;color:var(--primary-text-color,#212121);padding:24px}.charging-view__card h2{margin:0 0 20px;font-size:18px;font-weight:500;line-height:1.5}.charging-view__rows{gap:16px;display:grid}.charging-view__card>.time-window-control+.charging-view__rows{border-top:1px solid var(--divider-color,#e0e0e0);margin-top:20px;padding-top:16px}.charging-view__rows>.entity-control{border:0;border-bottom:1px solid var(--divider-color,#e0e0e0);box-shadow:none;border-radius:0;padding:0 0 16px}.charging-view__rows>.entity-control:last-child{border-bottom:0;padding-bottom:0}.charging-view__status{color:var(--secondary-text-color,#666);margin:0;line-height:1.6}@media (max-width:600px){.charging-view,.charging-view__cards{gap:16px}.charging-view__card{padding:20px}}@container sax-content (width>=860px){.charging-view{gap:14px;margin-top:16px}.charging-view__cards{align-items:start;gap:16px}.charging-view__card{padding:18px}.charging-view__card h2{margin-bottom:12px;font-size:16px}.charging-view__rows{gap:12px}.charging-view__rows>.entity-control{gap:8px 12px;padding-bottom:12px}.charging-view__rows>.entity-control:last-child{padding-bottom:0}.charging-view__rows>.entity-control .entity-control__description{flex-basis:120px}.charging-view__rows--columns{grid-template-columns:repeat(2,minmax(0,1fr));align-items:start;column-gap:24px}.charging-view__rows--columns>:last-child:nth-child(odd){grid-column:1/-1}.charging-view__rows--columns .entity-value{min-height:44px;padding-block:8px}}"]]]), Mu = { class: "sensor-picker" }, Nu = [
	"value",
	"disabled",
	"name",
	"aria-invalid",
	"aria-describedby"
], Pu = { value: "" }, Fu = ["value"], Iu = /*#__PURE__*/ Co(/* @__PURE__ */ Gn({
	__name: "SensorPicker",
	props: {
		hass: { type: Object },
		modelValue: { type: [String, null] },
		label: { type: String },
		disabled: { type: Boolean },
		name: { type: String },
		invalid: { type: Boolean },
		describedBy: { type: String }
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = X(() => {
			let e = Object.values(n.hass?.states ?? {}).filter((e) => e.entity_id.startsWith("sensor.")).map((e) => ({
				id: e.entity_id,
				name: typeof e.attributes.friendly_name == "string" ? e.attributes.friendly_name : e.entity_id
			}));
			return n.modelValue && !e.some((e) => e.id === n.modelValue) && e.push({
				id: n.modelValue,
				name: n.modelValue
			}), e.sort((e, t) => e.name.localeCompare(t.name));
		});
		return (t, n) => (W(), G("label", Mu, [J(L(e.label), 1), K("select", {
			value: e.modelValue ?? "",
			disabled: e.disabled,
			name: e.name,
			"aria-invalid": e.invalid || void 0,
			"aria-describedby": e.describedBy,
			onChange: n[0] ||= (e) => r("update:modelValue", e.target.value || null)
		}, [K("option", Pu, L(e.hass?.language?.startsWith("de") ? "Nicht konfiguriert" : "Not configured"), 1), (W(!0), G(U, null, H(i.value, (e) => (W(), G("option", {
			key: e.id,
			value: e.id
		}, L(e.name), 9, Fu))), 128))], 40, Nu)]));
	}
}), [["styles", [".sensor-picker{flex-direction:column;gap:6px;min-width:0;font-size:14px;display:flex}.sensor-picker select{width:100%;min-width:0;max-width:100%;min-height:44px;font:inherit;color:var(--primary-text-color,#222);background:var(--card-background-color,#fff);border:1px solid var(--divider-color,#ccc);border-radius:6px;padding:10px}"]]]), Lu = ["aria-labelledby", "aria-busy"], Ru = { class: "grid-serving-source__header" }, zu = ["id"], Bu = {
	key: 0,
	class: "grid-serving-source__confirmed"
}, Vu = ["disabled"], Hu = ["id"], Uu = { key: 0 }, Wu = { key: 1 }, Gu = {
	key: 2,
	role: "status"
}, Ku = {
	key: 3,
	role: "status"
}, qu = ["id"], Ju = ["disabled"], Yu = ["disabled"], Xu = ["disabled"], Zu = /*#__PURE__*/ Co(/* @__PURE__ */ Gn({
	__name: "GridServingForecastSource",
	props: { hass: { type: Object } },
	setup(e) {
		let t = e, n = Pn(ys), r = `grid-serving-source-${Kn()}`, i = /* @__PURE__ */ z(), a = /* @__PURE__ */ z(), o = /* @__PURE__ */ z(null), s = /* @__PURE__ */ z(null), c = /* @__PURE__ */ z(""), l = /* @__PURE__ */ z(!1), u = /* @__PURE__ */ z(null), d = /* @__PURE__ */ z(null), f = /* @__PURE__ */ z(!1), p = !1, m = !1;
		cr(() => {
			p = !0;
		});
		let h = X(() => n?.connected.value ?? !1), g = X(() => n?.language.value === "de" ? {
			title: "Solarprognose für die Ladepause",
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
			title: "Solar forecast for the charging pause",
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
		}), _ = X(() => d.value ? g.value[d.value] ?? g.value.failed : null), v = X(() => {
			let e = o.value?.pv_sensor;
			if (!e) return g.value.none;
			let n = t.hass?.states[e]?.attributes.friendly_name;
			return typeof n == "string" ? n : e;
		}), y = X(() => t.hass ? {
			...t.hass,
			states: Object.fromEntries(Object.entries(t.hass.states).filter(([, e]) => e.entity_id !== n?.entity("sensor", "grid_serving_forecast")?.metadata.entity_id && [
				"wh",
				"kwh",
				"mwh"
			].includes(String(e.attributes.unit_of_measurement ?? "").trim().toLowerCase())))
		} : void 0);
		function b(e) {
			d.value = e && typeof e == "object" && "code" in e ? String(e.code) : "failed", d.value === "forbidden" && o.value && (o.value = {
				...o.value,
				can_edit: !1
			});
		}
		async function x(e = !1) {
			if (n && !u.value && h.value) {
				u.value = "loading", d.value = null, e && (f.value = !1);
				try {
					let t = await n.loadGridServingForecast();
					if (p || m) return;
					o.value?.revision !== t.revision && (f.value = !1), o.value = t, !e && l.value && t.revision !== c.value && (d.value = "conflict"), e && t.can_edit ? (s.value = t.pv_sensor, c.value = t.revision, l.value = !0) : e && (l.value = !1);
				} catch (e) {
					p || b(e);
				} finally {
					p || (u.value = null, m ? (m = !1, x(e)) : e && l.value ? (await vn(), i.value?.querySelector("select")?.focus()) : f.value && !l.value && (await vn(), a.value?.focus()));
				}
			}
		}
		async function S() {
			if (n && !u.value && l.value && o.value?.can_edit && d.value !== "conflict") {
				if (!h.value) {
					d.value = "disconnected";
					return;
				}
				u.value = "saving", d.value = null, f.value = !1;
				try {
					let e = await n.saveGridServingForecast({
						pv_sensor: s.value,
						revision: c.value
					});
					if (p || m && n.entity("sensor", "grid_serving_forecast")?.state?.attributes.source_entity_id !== e.pv_sensor) return;
					o.value = e, l.value = !1, f.value = !0;
				} catch (e) {
					p || b(e);
				} finally {
					p || (u.value = null, m ? (m = !1, x()) : f.value && (await vn(), a.value?.focus()));
				}
			}
		}
		async function C() {
			u.value || (l.value = !1, d.value = null, await vn(), a.value?.focus());
		}
		function w() {
			u.value ? m = !0 : x();
		}
		return V([h, () => n?.ready.value], ([e, t]) => {
			e && t && (!l.value || u.value) && w();
		}, { immediate: !0 }), V(() => n?.entity("sensor", "grid_serving_forecast")?.state?.attributes.source_entity_id, (e, t) => {
			e !== t && n?.ready.value && w();
		}), (e, t) => (W(), G("section", {
			ref_key: "section",
			ref: i,
			class: "grid-serving-source",
			"aria-labelledby": `${r}-title`,
			"aria-busy": !!u.value
		}, [
			K("div", Ru, [K("div", null, [K("h3", { id: `${r}-title` }, [q(Z, {
				name: "sun",
				class: "heading-icon"
			}), J(L(g.value.title), 1)], 8, zu), o.value ? (W(), G("p", Bu, L(v.value), 1)) : Y("", !0)]), o.value?.can_edit && !l.value ? (W(), G("button", {
				key: 0,
				ref_key: "editButton",
				ref: a,
				type: "button",
				disabled: !!u.value || !h.value,
				onClick: t[0] ||= (e) => x(!0)
			}, L(g.value.edit), 9, Vu)) : Y("", !0)]),
			K("p", { id: `${r}-hint` }, L(g.value.hint), 9, Hu),
			o.value && !o.value.pv_sensor && !l.value ? (W(), G("p", Uu, L(g.value.missing), 1)) : Y("", !0),
			o.value && !o.value.can_edit ? (W(), G("p", Wu, L(g.value.readonly), 1)) : Y("", !0),
			u.value ? (W(), G("p", Gu, L(u.value === "loading" ? g.value.loading : g.value.saving), 1)) : Y("", !0),
			f.value ? (W(), G("p", Ku, L(g.value.saved), 1)) : Y("", !0),
			_.value ? (W(), G("p", {
				key: 4,
				id: `${r}-error`,
				class: "grid-serving-source__error",
				role: "alert"
			}, L(_.value), 9, qu)) : Y("", !0),
			d.value === "conflict" || !o.value && _.value ? (W(), G("button", {
				key: 5,
				type: "button",
				disabled: !!u.value || !h.value,
				onClick: t[1] ||= (e) => x(l.value)
			}, L(g.value.reload), 9, Ju)) : Y("", !0),
			l.value ? (W(), G("form", {
				key: 6,
				onSubmit: lo(S, ["prevent"])
			}, [q(Iu, {
				hass: y.value,
				modelValue: s.value,
				"onUpdate:modelValue": t[2] ||= (e) => s.value = e,
				label: g.value.source,
				name: "grid_serving_pv_sensor",
				disabled: !!u.value || !h.value || !o.value?.can_edit,
				invalid: d.value === "invalid_sensor" || d.value === "invalid_unit",
				"described-by": `${r}-hint${_.value ? ` ${r}-error` : ""}`
			}, null, 8, [
				"hass",
				"modelValue",
				"label",
				"disabled",
				"invalid",
				"described-by"
			]), q(qc, null, {
				default: An(() => [K("button", {
					type: "submit",
					disabled: !!u.value || !h.value || !o.value?.can_edit || d.value === "conflict"
				}, L(g.value.save), 9, Yu), K("button", {
					type: "button",
					disabled: !!u.value,
					onClick: C
				}, L(g.value.cancel), 9, Xu)]),
				_: 1
			})], 32)) : Y("", !0)
		], 8, Lu));
	}
}), [["styles", [".grid-serving-source{border-block:1px solid var(--divider-color,#ddd);gap:12px;min-width:0;margin-block:20px;padding-block:16px;display:grid}.grid-serving-source__header{justify-content:space-between;align-items:start;gap:12px;display:flex}.grid-serving-source__header>button{flex:none}.grid-serving-source__header>div{min-width:0}.grid-serving-source h3{margin:0 0 6px;font-size:16px;font-weight:500}.grid-serving-source p{color:var(--secondary-text-color,#666);overflow-wrap:anywhere;margin:0;font-size:14px;line-height:1.6}.grid-serving-source .grid-serving-source__confirmed{color:var(--primary-text-color,#222)}.grid-serving-source .grid-serving-source__error{color:var(--error-color,#b00020)}.grid-serving-source form{gap:12px;display:grid}.grid-serving-source button{border:1px solid var(--divider-color,#ccc);min-height:44px;color:var(--primary-color,#0077a3);background:var(--card-background-color,#fff);font:inherit;cursor:pointer;border-radius:6px;padding:8px 10px}.grid-serving-source button:disabled{opacity:.5;cursor:default}.grid-serving-source button:focus-visible{outline:2px solid var(--primary-color,#0077a3);outline-offset:2px}"]]]), Qu = /* @__PURE__ */ Gn({
	__name: "GridServingView",
	props: { hass: { type: Object } },
	setup(e) {
		let t = [{
			key: "pause",
			layout: "columns",
			timeWindow: "grid_serving",
			title: {
				de: "Ladepause",
				en: "Charging pause"
			},
			entities: [
				["time", "grid_serving_start"],
				["time", "grid_serving_end"],
				["sensor", "grid_serving_forecast"],
				["number", "grid_serving_forecast_threshold"],
				["sensor", "grid_serving_pause_status"]
			]
		}, {
			key: "months",
			layout: "months",
			title: {
				de: "Aktive Monate",
				en: "Active months"
			},
			entities: Array.from({ length: 12 }, (e, t) => ["switch", `grid_serving_month_${t + 1}`])
		}];
		return (n, r) => (W(), yi(ju, {
			"switch-key": "grid_serving_enabled",
			cards: t
		}, {
			"pause-settings": An(() => [q(Zu, { hass: e.hass }, null, 8, ["hass"])]),
			_: 1
		}));
	}
});
//#endregion
//#region src/storage-prices.ts
function $u(e) {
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
function ed(e) {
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
function td(e) {
	let t = X(() => {
		let t = e?.tariff.value;
		return t?.tariff_type === "time_of_use" ? t : null;
	}), n = X(() => t.value?.storage_charging?.use_efficiency === !0 && t.value.storage_charging.only_profitable), r = (e) => {
		let n = Q(e);
		return n === null ? void 0 : t.value?.storage_prices?.find((e) => Math.abs(e.import_ct_kwh - n) < 1e-7);
	}, i = X(() => t.value ? ed($u(t.value)) : null), a = X(() => {
		let t = e?.entity("sensor", "economics_current_import_price");
		return t?.available && e?.connected.value && t.state && i.value && ed(t.state.attributes) === i.value ? r(t.state.state) : void 0;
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
//#region src/components/ChargePlan.vue?vue&type=script&setup=true&lang.ts
var nd = ["aria-labelledby"], rd = ["id"], id = { role: "status" }, ad = {
	key: 0,
	class: "charge-plan__description charge-plan__forecast"
}, od = ["aria-labelledby"], sd = ["id"], cd = {
	key: 0,
	class: "charge-plan__demand charge-plan__demand--charging",
	"aria-live": "polite"
}, ld = { class: "charge-plan__description" }, ud = { key: 0 }, dd = ["aria-labelledby"], fd = ["id"], pd = { key: 0 }, md = { key: 0 }, hd = {
	key: 1,
	class: "charge-plan__description"
}, gd = { key: 0 }, _d = { key: 2 }, vd = { key: 3 }, yd = {
	key: 4,
	class: "charge-plan__target"
}, bd = /*#__PURE__*/ Co(/* @__PURE__ */ Gn({
	__name: "ChargePlan",
	props: {
		hass: { type: Object },
		automatic: { type: [Boolean, null] }
	},
	setup(e) {
		let t = e, n = Pn(ys), r = Kn(), { status: i } = td(n), a = X(() => n?.language.value === "de"), o = X(() => n?.entity("sensor", "bridge_charge_plan")), s = X(() => {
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
				case "bridge_pv_start_required": return a.value ? "Unter „Preise & Zeiten“ eine PV-Prognosequelle auswählen." : "Select a solar forecast source under “Prices & times”.";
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
			let i = T(f.value.empty_battery_start);
			return i ? a.value ? `Akku bei 0 % – Ladestart zum Niedertarifbeginn am ${i} Uhr` : `Battery at 0% – charging planned for the start of low tariff on ${i}` : f.value.empty_battery_start_due === !0 ? a.value ? "Akku bei 0 % – Netzladung im Niedertarif freigegeben" : "Battery at 0% – grid charging permitted during this low-tariff period" : r === 0 ? a.value ? "Start im Niedertarif bei 0 % Akkustand" : "Starts during low-tariff hours at 0% battery charge" : a.value ? `Start im Niedertarif bei unter ${r} % Akkustand` : `Low-tariff charging below ${r}% battery charge`;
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
			return a !== null && a >= n && a <= r ? ps(a, t.hass, i) : null;
		}
		function w(e) {
			if (typeof e != "string" || !/^\d{4}-\d{2}-\d{2}T.+(?:Z|[+-]\d{2}:\d{2})$/.test(e)) return null;
			let t = Date.parse(e);
			return Number.isFinite(t) ? t : null;
		}
		function T(e, n, r = "short") {
			if (w(e) === null) return null;
			if (n) {
				let i = { dateStyle: "medium" };
				if (ms(e, t.hass, i) === ms(n, t.hass, i)) return ms(e, t.hass, { timeStyle: r });
			}
			return ms(e, t.hass, {
				dateStyle: "medium",
				timeStyle: r
			});
		}
		let E = X(() => new Intl.DateTimeFormat("en", {
			timeZone: t.hass?.config?.time_zone,
			timeZoneName: "shortOffset"
		}));
		function D(e, t) {
			let n = (e) => E.value.formatToParts(e).find((e) => e.type === "timeZoneName")?.value;
			return n(e) === n(t) ? Math.floor(e / 6e4) === Math.floor(t / 6e4) ? "medium" : "short" : "long";
		}
		function O(e, t, n = !1) {
			let r = T(t), i = C(e.observation_minutes, 1, 15, 0), o = C(e.average_discharge_w, Number.MIN_VALUE, Infinity, 0);
			if (!r || !i || !o && !n) return null;
			let s = a.value ? o ? `durchschnittlich ${o} W über ${i} min` : `${i} min Verbrauchsmessung` : o ? `average ${o} W over ${i} min` : `${i} min of consumption readings`;
			return {
				at: t,
				description: a.value ? `Ohne Netzladung reicht der Speicher ${n ? "laut Plan" : "voraussichtlich"} bis ${r} Uhr (${s}).` : `${n ? "The plan estimates the battery will last" : "The battery should last"} until ${r} without grid charging (${s}).`
			};
		}
		let k = X(() => {
			if (!o.value?.available || !ee.value || !("post_charge_status" in f.value)) return null;
			let e = f.value.post_charge_status;
			return e === "needed" || e === "not_needed" ? e : "unknown";
		}), A = X(() => {
			let e = f.value.post_charge_forecast_attributes;
			return e && typeof e == "object" && !Array.isArray(e) ? e : null;
		}), j = X(() => {
			if (!h.value?.available) return null;
			let e = h.value.state;
			return O(e?.attributes ?? {}, e?.state);
		}), M = X(() => {
			if (y.value) return null;
			if (k.value !== null) {
				let e = A.value;
				return e && k.value !== "unknown" ? O(e, e.discharge_at) : null;
			}
			return se.value || b.value && f.value.empty_battery_start_due === !0 ? null : j.value;
		}), ee = X(() => [
			"waiting_for_data",
			"complete",
			"insufficient"
		].includes(v.value ?? "") && T(f.value.completed_at) !== null), N = X(() => {
			if (y.value) return "charging";
			if (p.value) return "fixed-time";
			if (l.value) return "unknown";
			if (b.value) return "fixed-target";
			if (k.value !== null) return k.value === "not_needed" ? "not-needed" : k.value;
			let e = Q(f.value.shortfall_kwh), t = f.value.completed_at != null, n = ee.value && T(f.value.completion_evaluated_at) !== null && e !== null && e >= 0;
			if (t && !n) return "unknown";
			switch (v.value) {
				case "not_needed": {
					let e = w(f.value.pv_start), t = w(M.value?.at);
					return t !== null && e !== null && e - t >= 6e4 ? "conflict" : "not-needed";
				}
				case "complete": return n && e <= .001 ? "not-needed" : "unknown";
				case "planned":
				case "charging":
				case "insufficient": return "needed";
				case "paused": {
					let t = Q(f.value.target_soc);
					return e !== null && e > 0 || T(f.value.charge_start) && T(f.value.charge_end) && t !== null && t > 0 && t <= 100 ? "needed" : "unknown";
				}
				default: return "unknown";
			}
		}), te = X(() => {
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
		function ne(e) {
			let t = Math.ceil(e / 60), n = Math.floor(t / 60), r = t % 60, i = [];
			return n && i.push(`${C(n, 1, Infinity, 0)} ${a.value ? n === 1 ? "Stunde" : "Stunden" : n === 1 ? "hour" : "hours"}`), (r || !n) && i.push(`${r} ${a.value ? r === 1 ? "Minute" : "Minuten" : r === 1 ? "minute" : "minutes"}`), i.join(" ");
		}
		function P(e) {
			return C(e, 0, 100, +!Number.isInteger(Q(e)));
		}
		function re(e) {
			let n = Q(e);
			return n === null || n <= 0 ? null : n < .01 ? `${a.value ? "weniger als" : "less than"} ${ps(.01, t.hass, 2)} kWh` : `${ps(n, t.hass, 2)} kWh`;
		}
		let ie = X(() => {
			let e = f.value, t = C(e.charging_power_w, Number.MIN_VALUE, Infinity, 0), n = P(e.charging_target_soc), r = P(e.charging_max_soc), i = Q(e.charging_remaining_seconds), o = i !== null && i >= 0 ? ne(i) : null, s = a.value;
			return [
				t && (s ? `${t} W Ladeleistung` : `${t} W charging power`),
				i === 0 ? s ? "Restdauer unter 1 Minute" : "less than 1 minute remaining" : o ? s ? `noch etwa ${o}` : `about ${o} remaining` : s ? "Restdauer unbekannt" : "remaining time unknown",
				n && (s ? `Ladeziel ${n} %` : `target ${n}%`),
				r && Q(e.charging_max_soc) !== Q(e.charging_target_soc) ? s ? `Netzladegrenze ${r} %` : `grid charging limit ${r}%` : null
			].filter(Boolean).join(" · ");
		}), ae = X(() => {
			if (!ee.value) return null;
			switch (f.value.data_gap_reason) {
				case "pv_start_missing": return a.value ? "Während der Ladung fehlte zeitweise die PV-Prognose." : "The solar forecast was temporarily unavailable during charging.";
				case "measurements_missing": return a.value ? "Während der Ladung fehlten zeitweise Batteriemesswerte." : "Battery readings were temporarily unavailable during charging.";
				default: return null;
			}
		}), oe = X(() => {
			let e = T(f.value.completion_evaluated_at);
			return !ee.value || !e ? null : a.value ? `Letzte Ladung bewertet am ${e} Uhr.` : `Last charge assessed on ${e}.`;
		}), se = X(() => (b.value || !ee.value && ["planned", "insufficient"].includes(v.value ?? "")) && T(f.value.empty_battery_start)), ce = X(() => M.value ? M.value : ee.value || se.value || ![
			"planned",
			"charging",
			"insufficient",
			"not_needed"
		].includes(v.value ?? "") ? null : O(f.value, f.value.discharge_at, !0));
		function F(e, t) {
			let n = T(e, t);
			if (!n) return null;
			let r = w(t);
			return r !== null && Math.floor(w(e) / 6e4) === Math.floor(r / 6e4) ? a.value ? "Ab dann deckt PV voraussichtlich den Verbrauch." : "Solar power should cover consumption from then on." : a.value ? `PV deckt den Verbrauch voraussichtlich ab ${n} Uhr.` : `Solar power should cover consumption from ${n}.`;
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
				return [ie.value, t && le()].filter(Boolean).join(". ");
			}
			let t = ce.value, n = [t?.description];
			if (k.value !== null) n.push(k.value === "unknown" ? v.value === "waiting_for_data" ? _.value.completionPending : _.value.postChargeWaiting : F(A.value?.pv_start, t?.at));
			else if (ee.value) v.value === "waiting_for_data" ? n.push(_.value.completionPending) : (n.push(_.value.complete), v.value === "insufficient" && n.push(le()));
			else switch (v.value) {
				case "planned":
				case "charging":
				case "insufficient": {
					let r = v.value === "insufficient" || v.value === "charging" && (Q(e.shortfall_kwh) ?? 0) > 0;
					v.value === "charging" && n.push(_.value.unconfirmed);
					let i = w(e.charge_start), o = w(e.charge_end), s = i !== null && o !== null && i < o;
					if (s) {
						let s = D(i, o), c = T(e.charge_start, t?.at, s), l = T(e.charge_end, e.charge_start, s), u = r ? _.value.partial : _.value.charge;
						se.value && n.push(_.value.emptyBattery);
						let d = se.value ? _.value.firstTariff : _.value.lowTariff, f = i === w(t?.at) && s === "short";
						if (a.value) {
							let e = f ? "ab dann" : `von ${c}`;
							n.push(`${u} ${d} ${e} bis ${l}${s === "long" ? "" : " Uhr"} geplant.`);
						} else n.push(`${u} planned ${d} from ${f ? "then" : c} to ${l}.`);
					} else r && e.reason === "no_usable_window" ? n.push(_.value.noWindow) : r || n.push(_.value.incomplete);
					let c = s ? e.charge_end : t?.at;
					r ? n.push(le(T(e.pv_start, c))) : n.push(F(e.pv_start, c));
					break;
				}
				case "not_needed":
					n.push(F(e.pv_start, t?.at));
					break;
				case "waiting_for_data":
					n.push(S.value ?? (g.value ? null : _.value.waiting));
					break;
				case "paused":
					n.push(_.value.paused, S.value);
					break;
				case "complete": n.push(_.value.complete);
			}
			let r = w(k.value === "needed" ? A.value?.pv_start : e.pv_start), i = w(t?.at);
			return N.value === "needed" && (v.value === "planned" || k.value === "needed") && C(e.soc_buffer, 1, 100, 0) && r !== null && i !== null && i >= r && n.push(a.value ? "Der Ladebedarf berücksichtigt den SOC-Puffer." : "Charging demand includes the battery reserve."), n.filter(Boolean).join(" ");
		}), de = X(() => {
			if (ee.value || ![
				"planned",
				"charging",
				"insufficient",
				"paused"
			].includes(v.value ?? "")) return null;
			let e = re(f.value.charge_energy_kwh), t = !y.value && v.value !== "paused" ? P(f.value.target_soc) : null;
			return [e && (a.value ? `Geplante Lademenge ${e}` : `Planned charge ${e}`), t && (a.value ? `Ladeziel ${t} %` : `Target ${t}%`)].filter(Boolean).join(" · ");
		});
		return (t, a) => e.automatic === !0 ? s.value ? (W(), G("section", {
			key: 1,
			class: "charge-plan",
			"aria-labelledby": `${B(r)}-charge-plan`
		}, [
			K("h2", { id: `${B(r)}-charge-plan` }, [
				q(Z, {
					name: "clock",
					class: "heading-icon"
				}),
				J(L(y.value ? `${_.value.title}: ` : _.value.title), 1),
				y.value ? (W(), G("span", cd, L(_.value.charging), 1)) : Y("", !0)
			], 8, sd),
			K("p", ld, L(y.value ? ie.value : B(i) ?? _.value.allLowTariffs), 1),
			y.value && B(i) ? (W(), G("p", ud, L(B(i)), 1)) : Y("", !0)
		], 8, od)) : (o.value || c.value || M.value || l.value) && (te.value || ue.value || g.value || B(i)) ? (W(), G("section", {
			key: 2,
			class: "charge-plan",
			"aria-labelledby": `${B(r)}-charge-plan`
		}, [
			K("h2", { id: `${B(r)}-charge-plan` }, [
				q(Z, {
					name: "clock",
					class: "heading-icon"
				}),
				J(L(te.value ? `${_.value.title}: ` : _.value.title), 1),
				te.value ? (W(), G("span", {
					key: 0,
					class: I(["charge-plan__demand", `charge-plan__demand--${N.value}`]),
					"aria-live": "polite"
				}, L(te.value), 3)) : Y("", !0)
			], 8, fd),
			B(i) ? (W(), G("p", pd, L(B(i)), 1)) : Y("", !0),
			l.value ? (W(), G(U, { key: 1 }, [y.value && m.value ? (W(), G("p", md, L(m.value), 1)) : Y("", !0), y.value ? (W(), G("p", hd, L(ie.value), 1)) : Y("", !0)], 64)) : (W(), G(U, { key: 2 }, [
				g.value ? (W(), G("p", gd, L(g.value), 1)) : Y("", !0),
				ue.value ? (W(), G("p", {
					key: 1,
					class: I(["charge-plan__description", { "charge-plan__forecast": M.value }])
				}, L(ue.value), 3)) : Y("", !0),
				ae.value ? (W(), G("p", _d, L(ae.value), 1)) : Y("", !0),
				oe.value ? (W(), G("p", vd, L(oe.value), 1)) : Y("", !0),
				de.value ? (W(), G("p", yd, L(de.value), 1)) : Y("", !0)
			], 64))
		], 8, dd)) : Y("", !0) : (W(), G("section", {
			key: 0,
			class: "charge-plan",
			"aria-labelledby": `${B(r)}-charge-plan`
		}, [
			K("h3", { id: `${B(r)}-charge-plan` }, [q(Z, {
				name: "clock",
				class: "heading-icon"
			}), J(L(_.value.title), 1)], 8, rd),
			K("p", id, L(e.automatic === !1 ? _.value.automaticOff : _.value.automaticUnknown), 1),
			B(n)?.tariff.value?.tariff_type === "time_of_use" && j.value ? (W(), G("p", ad, L(j.value.description), 1)) : Y("", !0)
		], 8, nd));
	}
}), [["styles", [".charge-plan{border:var(--ha-card-border-width,1px) solid var(--ha-card-border-color,var(--divider-color,#e0e0e0));border-radius:var(--ha-card-border-radius,12px);background:var(--ha-card-background,var(--card-background-color,#fff));min-width:0;box-shadow:var(--ha-card-box-shadow,none);color:var(--primary-text-color,#212121);padding:24px}.charge-plan h2,.charge-plan h3{margin:0 0 20px;font-size:18px;font-weight:500;line-height:1.5}.charge-plan__demand--not-needed{color:color-mix(in srgb, var(--success-color,#008f35) 70%, var(--primary-text-color,#212121))}.charge-plan__demand--needed,.charge-plan__demand--fixed-time,.charge-plan__demand--charging{color:color-mix(in srgb, var(--info-color,#1475e8) 70%, var(--primary-text-color,#212121))}.charge-plan__demand--unknown,.charge-plan__demand--conflict{color:color-mix(in srgb, var(--warning-color,#ef6c00) 70%, var(--primary-text-color,#212121))}.charge-plan p{overflow-wrap:anywhere;line-height:1.6}.charge-plan p:last-child{margin-bottom:0}.charge-plan__target{color:var(--secondary-text-color,#666)}@media (max-width:600px){.charge-plan{padding:20px}}@container sax-content (width>=860px){.charge-plan{padding:18px}.charge-plan h2,.charge-plan h3{margin-bottom:12px;font-size:16px}}"]]]), xd = ["aria-labelledby"], Sd = { class: "tariff-plan__header" }, Cd = ["id"], wd = [
	"disabled",
	"aria-expanded",
	"aria-controls"
], Td = ["disabled"], Ed = {
	key: 0,
	role: "status"
}, Dd = {
	key: 1,
	class: "tariff-plan__introduction"
}, Od = {
	key: 2,
	class: "tariff-plan__price-highlights"
}, kd = { class: "tariff-plan__stored-price" }, Ad = {
	key: 0,
	class: "tariff-plan__low-status"
}, jd = {
	key: 3,
	class: "tariff-plan__compact-summary"
}, Md = {
	key: 0,
	class: "tariff-plan__periods"
}, Nd = { key: 0 }, Pd = { key: 1 }, Fd = { class: "tariff-plan__period-price" }, Id = {
	key: 0,
	class: "tariff-plan__badge"
}, Ld = { key: 1 }, Rd = { key: 1 }, zd = { class: "tariff-plan__base-row" }, Bd = { class: "tariff-plan__period-price" }, Vd = {
	key: 0,
	class: "tariff-plan__badge"
}, Hd = { key: 1 }, Ud = { class: "tariff-plan__feed-row" }, Wd = {
	key: 2,
	class: "tariff-plan__period-status"
}, Gd = {
	key: 3,
	class: "tariff-plan__period-status"
}, Kd = {
	key: 4,
	class: "tariff-plan__period-status"
}, qd = {
	key: 5,
	class: "tariff-plan__pending-status"
}, Jd = {
	key: 6,
	class: "tariff-plan__low-unavailable"
}, Yd = {
	key: 7,
	class: "tariff-plan__impact"
}, Xd = {
	key: 4,
	role: "status"
}, Zd = ["id"], Qd = ["id", "aria-busy"], $d = { key: 0 }, ef = ["disabled"], tf = { class: "tariff-plan__hint" }, nf = { class: "tariff-plan__step" }, rf = ["aria-describedby"], af = ["id"], of = { class: "tariff-plan__step" }, sf = { class: "tariff-plan__hint" }, cf = ["id"], lf = {
	key: 0,
	class: "tariff-plan__empty"
}, uf = { class: "tariff-plan__window-name" }, df = [
	"onUpdate:modelValue",
	"name",
	"aria-invalid",
	"aria-describedby",
	"onInput",
	"onChange",
	"aria-label"
], ff = [
	"onUpdate:modelValue",
	"name",
	"aria-invalid",
	"aria-describedby",
	"onInput",
	"onChange",
	"aria-label"
], pf = ["onUpdate:modelValue", "aria-label"], mf = ["aria-label", "onClick"], hf = {
	key: 2,
	class: "tariff-plan__hint"
}, gf = { class: "tariff-plan__step" }, _f = ["aria-describedby"], vf = ["id"], yf = ["open"], bf = { class: "tariff-plan__hint" }, xf = { class: "tariff-plan__impact" }, Sf = { class: "tariff-plan__actions" }, Cf = ["disabled"], wf = ["disabled"], Tf = ["disabled"], Ef = {
	key: 7,
	class: "tariff-plan__overview"
}, Df = { class: "tariff-plan__current-price" }, Of = {
	key: 0,
	class: "tariff-plan__period-status"
}, kf = {
	key: 1,
	class: "tariff-plan__low-status"
}, Af = {
	key: 2,
	class: "tariff-plan__low-unavailable"
}, jf = { key: 8 }, Mf = {
	key: 9,
	class: "tariff-plan__details tariff-plan__all-prices"
}, Nf = ["aria-label"], Pf = { class: "tariff-plan__table" }, Ff = { scope: "col" }, If = { scope: "col" }, Lf = { scope: "col" }, Rf = { scope: "col" }, zf = { colspan: "2" }, Bf = { key: 0 }, Vf = { key: 0 }, Hf = { class: "tariff-plan__details" }, Uf = /*#__PURE__*/ Co(/* @__PURE__ */ Gn({
	__name: "TariffPlan",
	props: {
		hass: { type: Object },
		compact: { type: Boolean }
	},
	emits: ["saved", "editing"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Pn(ys), a = Kn(), o = td(i), s = X(() => i?.tariff.value?.storage_charging?.use_efficiency);
		function c(e) {
			let t = Q(e);
			return o.priceFor(t === null ? null : t * 100);
		}
		function l(e) {
			let t = ps(e, n.hass, 2);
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
			priceError: "Bitte Preise mit höchstens zwei Nachkommastellen eingeben: Standardpreis und Zeitfenster von −200 bis 500 ct/kWh, Einspeisevergütung von 0 bis 200 ct/kWh.",
			timeHint: "Uhrzeiten im 24-Stunden-Format eingeben: 12:30 oder 1230.",
			startError: "Bitte eine vollständige Startzeit eingeben (z. B. 12:30).",
			endError: "Bitte eine vollständige Endzeit eingeben (z. B. 14:30).",
			equalTimeError: "Start und Ende müssen verschieden sein.",
			overlap: "Die Zeitfenster überschneiden sich. Bitte die Zeiten prüfen.",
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
			priceError: "Enter prices with up to two decimal places: standard price and windows from −200 to 500 ct/kWh, feed-in remuneration from 0 to 200 ct/kWh.",
			timeHint: "Enter times in 24-hour format: 12:30 or 1230.",
			startError: "Enter a complete start time (e.g. 12:30).",
			endError: "Enter a complete end time (e.g. 14:30).",
			equalTimeError: "Start and end must differ.",
			overlap: "The time windows overlap. Please check the times.",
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
			let t = Q(e), r = ps(t === null ? null : t * 100, n.hass, 2);
			return r === null ? f.value.unavailable : `${r} ct/kWh`;
		}, _ = X(() => {
			let e = ps(h.value?.state?.state, n.hass, 2);
			return e === null ? f.value.unavailable : `${e} ct/kWh`;
		}), v = (e) => ms(e, n.hass) ?? f.value.unavailable, y = /* @__PURE__ */ z(null), b = /* @__PURE__ */ z({});
		V(() => h.value?.state?.attributes, (e) => {
			e && (b.value = e);
		}, { immediate: !0 });
		let x = X(() => h.value?.state?.attributes ?? (i?.connected.value ? {} : b.value)), S = /* @__PURE__ */ z(null);
		function C() {
			let e = y.value, t = ed(x.value);
			e && t && (t === ed($u(e)) || t !== S.value) && (y.value = null);
		}
		V(x, C);
		let w = !1;
		cr(() => {
			w = !0;
		}), V([() => i?.ready.value, () => x.value.tariff_type], ([e, t]) => {
			e && !t && !i?.tariff.value && i?.loadTariff().catch(() => {});
		}, { immediate: !0 });
		let T = X(() => {
			let e = y.value ?? (n.compact || !x.value.tariff_type ? i?.tariff.value : null);
			if (!e) return x.value;
			let t = {
				...x.value,
				...$u(e),
				active_window: null,
				low_tariff_price_eur_kwh: null
			};
			return ed(t) === ed(x.value) ? x.value : t;
		}), E = X(() => ed(T.value) === ed(x.value)), D = X(() => T.value.tariff_type === "time_of_use"), O = X(() => Array.isArray(T.value.windows) ? T.value.windows.filter((e) => !!e && typeof e == "object" && typeof e.start == "string" && typeof e.end == "string") : []), k = X(() => T.value.unavailable_reason), A = X(() => h.value?.available === !0 && Q(h.value.state?.state) !== null && k.value == null && !y.value), j = X(() => A.value && Q(T.value.low_tariff_price_eur_kwh) !== null && typeof T.value.low_tariff_active == "boolean" && (T.value.low_tariff_active === !1 || M.value !== null) && typeof T.value.base_price_is_low_tariff == "boolean" && Array.isArray(T.value.windows) && O.value.length === T.value.windows.length && O.value.every((e) => typeof e.low_tariff == "boolean" && Q(e.price_eur_kwh) !== null)), M = X(() => ms(T.value.low_tariff_valid_until, n.hass)), ee = X(() => j.value && T.value.low_tariff_active === !0 && M.value !== null), N = (e) => {
			if (d.value) {
				let t = Q(T.value.base_price_eur_kwh), n = Q(e.price_eur_kwh);
				return t !== null && n !== null && n < t;
			}
			return j.value && e.low_tariff === !0;
		}, te = X(() => !d.value && j.value && T.value.base_price_is_low_tariff === !0), ne = (e, t) => [e ? f.value.now : "", t ? m.value : ""].filter(Boolean).join(" · "), P = X(() => {
			let e = T.value.active_window;
			return e && typeof e == "object" ? e : null;
		}), re = (e) => A.value && Q(e.price_eur_kwh) !== null && P.value?.start === e.start && P.value?.end === e.end, ie = X(() => {
			let e = O.value.filter(N);
			return A.value ? e.length ? e.some(re) ? f.value.allLowTariffsActive : f.value.allLowTariffsInactive : f.value.noAllLowTariffsWindows : f.value.awaitingTariff;
		}), ae = X(() => A.value && P.value === null && Q(T.value.base_price_eur_kwh) !== null), oe = (e) => ms(`2000-01-01T${e.length === 5 ? `${e}:00` : e}Z`, n.hass, {
			timeStyle: "short",
			timeZone: "UTC"
		}) ?? e.slice(0, 5);
		function se(e) {
			let t = $(e.start), n = $(e.end);
			if (t === null || n === null || t === n) return null;
			let r = Math.floor((n - t + 86400) % 86400 / 60), a = Math.floor(r / 60), o = r % 60, s = i?.language.value === "de";
			return [a && `${a} ${s ? a === 1 ? "Stunde" : "Stunden" : a === 1 ? "hour" : "hours"}`, (o || !a) && `${o} ${s ? o === 1 ? "Minute" : "Minuten" : o === 1 ? "minute" : "minutes"}`].filter((e) => typeof e == "string").join(" ");
		}
		let ce = /* @__PURE__ */ z(!1);
		V(ce, (e) => r("editing", e));
		let F = /* @__PURE__ */ z(!1), le = /* @__PURE__ */ z("loading"), ue = /* @__PURE__ */ z(), de = /* @__PURE__ */ z(), fe = /* @__PURE__ */ z(null), pe = /* @__PURE__ */ z(""), me = /* @__PURE__ */ z(""), he = /* @__PURE__ */ z(null), ge = X(() => i?.entity("switch", "bridge_charge_enabled")?.state?.state === "on"), _e = /* @__PURE__ */ z([]), ve = 0, ye = /* @__PURE__ */ z(null), R = /* @__PURE__ */ z(null), be = /* @__PURE__ */ z(!1), xe = /* @__PURE__ */ z(!1), Se = X(() => i?.connected.value === !0 && i.ready.value), Ce = X(() => {
			if (ye.value === "timeError" && R.value) {
				let e = _e.value.findIndex((e) => e.key === R.value.key);
				return `${f.value.window} ${e + 1}: ${f.value[R.value.reason]}`;
			}
			return ye.value ? f.value[ye.value] : null;
		});
		function we(e, t) {
			return ue.value?.querySelector(`[name="window_${e}_${t}"]`);
		}
		function Te(e, t, n) {
			let r = _e.value.find((t) => t.key === e), i = n.target;
			r && (i.value = r[t] = ws(i.value)), Ee(e);
		}
		function Ee(e) {
			(e === void 0 || R.value?.key === e) && (R.value = null, ye.value === "timeError" && (ye.value = null));
		}
		function De(e) {
			if (w) return;
			let t = e && typeof e == "object" && "code" in e ? e.code : "failed";
			be.value = t === "conflict", ye.value = t === "bridge_pv_start_required" ? "bridgePvRequired" : t === "pv_sensor_missing" ? "pvMissing" : t === "invalid_tariff" || t === "invalid_format" ? "invalid" : [
				"conflict",
				"disconnected",
				"forbidden"
			].includes(String(t)) ? String(t) : "failed";
		}
		function Oe(e) {
			return e === null ? "" : e.toFixed(2).replace(".", i?.language.value === "de" ? "," : ".");
		}
		async function ke() {
			if (i && !F.value) {
				le.value = "loading", F.value = !0, ye.value = null, Ee(), xe.value = !1;
				try {
					let e = await i.loadTariff();
					if (w) return;
					if (!e.can_edit || e.tariff_type !== "time_of_use") throw { code: "forbidden" };
					fe.value = e, pe.value = Oe(e.base_price_ct_kwh), me.value = Oe(e.feed_in_price_ct_kwh), he.value = e.profiles?.time_of_use.pv_sensor ?? null, _e.value = e.windows.map((e) => ({
						key: ve++,
						start: Pe(e.start),
						end: Pe(e.end),
						price: Oe(e.price_ct_kwh)
					})), be.value = !1, ce.value = !0;
				} catch (e) {
					De(e);
				} finally {
					F.value = !1, await vn(), ce.value && ue.value?.querySelector("input")?.focus();
				}
			}
		}
		function Ae() {
			ce.value = !1, ye.value = null, Ee(), be.value = !1, _e.value = [], vn(() => de.value?.focus());
		}
		async function je() {
			_e.value.push({
				key: ve++,
				start: "",
				end: "",
				price: ""
			}), await vn(), ue.value?.querySelector(".tariff-plan__window:last-of-type input")?.focus();
		}
		async function Me(e) {
			Ee(_e.value[e]?.key), _e.value.splice(e, 1), await vn();
			let t = ue.value?.querySelectorAll(".tariff-plan__window");
			(t?.[Math.min(e, t.length - 1)]?.querySelector("input") ?? ue.value?.querySelector(".tariff-plan__add"))?.focus();
		}
		function Ne(e, t, n) {
			if (!/^-?\d+(?:[.,]\d{1,2})?$/.test(e.trim())) return null;
			let r = Number(e.trim().replace(",", "."));
			return Number.isFinite(r) && r >= t && r <= n ? r : null;
		}
		function Pe(e) {
			return e.length === 8 && e.endsWith(":00") ? e.slice(0, 5) : e;
		}
		async function Fe() {
			if (!i || !fe.value || F.value || be.value) return;
			ye.value = null, Ee();
			for (let e of _e.value) for (let t of ["start", "end"]) {
				let n = we(e.key, t);
				n && (e[t] = ws(n.value));
			}
			let e = Ne(pe.value, -200, 500), t = Ne(me.value, 0, 200), a = _e.value.map((e) => ({
				...e,
				value: Ne(e.price, -200, 500)
			}));
			if (e === null || t === null || a.some((e) => e.value === null)) {
				ye.value = "priceError";
				return;
			}
			let o = [];
			for (let e of a) {
				let t = $(e.start), n = $(e.end);
				if (t === null || n === null || t === n) {
					let r = t === null ? "start" : "end";
					R.value = {
						key: e.key,
						field: r,
						reason: t === null ? "startError" : n === null ? "endError" : "equalTimeError"
					}, ye.value = "timeError", await vn(), we(e.key, r)?.focus();
					return;
				}
				o.push(...t < n ? [{
					start: t,
					end: n
				}] : [{
					start: t,
					end: 86400
				}, {
					start: 0,
					end: n
				}]);
			}
			let s = o.filter((e) => e.start < e.end).sort((e, t) => e.start - t.start);
			if (s.some((e, t) => t > 0 && e.start < s[t - 1].end)) {
				ye.value = "overlap";
				return;
			}
			le.value = "saving", F.value = !0;
			let c = ed(x.value);
			try {
				let o = {
					revision: fe.value.revision,
					base_price_ct_kwh: e,
					feed_in_price_ct_kwh: t,
					windows: a.map((e) => ({
						start: e.start.length === 5 ? `${e.start}:00` : e.start,
						end: e.end.length === 5 ? `${e.end}:00` : e.end,
						price_ct_kwh: e.value
					}))
				}, s = n.compact ? await i.configureTariff({
					revision: o.revision,
					tariff_type: "time_of_use",
					profile: {
						base_price_ct_kwh: o.base_price_ct_kwh,
						feed_in_price_ct_kwh: o.feed_in_price_ct_kwh,
						windows: o.windows,
						pv_sensor: he.value
					}
				}) : await i.saveTariff(o);
				if (w) return;
				y.value = s, S.value = c, C(), Ae(), xe.value = !0, r("saved");
			} catch (e) {
				De(e);
			} finally {
				F.value = !1;
			}
		}
		return V(Se, (e) => {
			!e && ce.value ? ye.value = "disconnected" : e && ye.value === "disconnected" && (ye.value = null);
		}), V(D, (e) => {
			!e && i?.ready.value && Ae();
		}), (t, n) => D.value ? (W(), G("section", {
			key: 0,
			class: I(["tariff-plan", {
				"tariff-plan--compact": e.compact,
				"sax-card": !e.compact
			}]),
			"aria-labelledby": `${B(a)}-tariff`
		}, [
			K("header", Sd, [K("h2", {
				class: "card-heading",
				id: `${B(a)}-tariff`
			}, [q(Z, {
				name: "tariff",
				badge: ""
			}), J(L(f.value.tariff), 1)], 8, Cd), q(qc, null, {
				default: An(() => [K("button", {
					ref_key: "editButton",
					ref: de,
					type: "button",
					disabled: F.value || !Se.value || ce.value && be.value,
					"aria-expanded": ce.value,
					"aria-controls": `${B(a)}-editor`,
					onClick: n[0] ||= (e) => ce.value ? Fe() : ke()
				}, L(F.value ? f.value[le.value] : ce.value ? f.value.save : f.value.edit), 9, wd), ce.value ? (W(), G("button", {
					key: 0,
					type: "button",
					disabled: F.value,
					onClick: Ae
				}, L(f.value.cancel), 9, Td)) : Y("", !0)]),
				_: 1
			})]),
			F.value ? (W(), G("p", Ed, L(f.value[le.value]), 1)) : Y("", !0),
			!ce.value && !e.compact ? (W(), G("p", Dd, L(f.value.introduction), 1)) : Y("", !0),
			e.compact ? (W(), G("div", Od, [
				ur(t.$slots, "current-price"),
				K("p", kd, [K("span", null, L(f.value.stored), 1), K("strong", null, L(l(B(o).current.value?.stored_ct_kwh)), 1)]),
				!u.value && j.value ? (W(), G("p", Ad, [K("span", null, L(f.value.lowTariffPrice), 1), K("strong", null, L(g(T.value.low_tariff_price_eur_kwh)), 1)])) : Y("", !0)
			])) : Y("", !0),
			e.compact && !ce.value ? (W(), G("div", jd, [
				O.value.length ? (W(), G("ul", Md, [(W(!0), G(U, null, H(O.value, (e, t) => (W(), G("li", { key: t }, [K("span", null, [
					J(L(f.value.everyDay) + " " + L(oe(e.start)) + " – " + L(oe(e.end)), 1),
					se(e) ? (W(), G("span", Nd, " (" + L(se(e)) + ")", 1)) : Y("", !0),
					e.end < e.start ? (W(), G("span", Pd, " (" + L(f.value.overnightLabel) + ")", 1)) : Y("", !0)
				]), K("span", Fd, [
					N(e) ? (W(), G("span", Id, L(m.value), 1)) : Y("", !0),
					K("strong", null, L(g(e.price_eur_kwh)), 1),
					s.value ? (W(), G("small", Ld, [J(L(f.value.stored) + ": " + L(l(c(e.price_eur_kwh)?.stored_ct_kwh)), 1), B(o).restricted.value && c(e.price_eur_kwh)?.profitable === !1 ? (W(), G(U, { key: 0 }, [J(" · " + L(f.value.skipped), 1)], 64)) : Y("", !0)])) : Y("", !0)
				])]))), 128))])) : (W(), G("p", Rd, L(f.value.noWindows), 1)),
				K("div", zd, [K("span", null, [J(L(f.value.base), 1), K("small", null, L(f.value.remaining), 1)]), K("span", Bd, [
					te.value ? (W(), G("span", Vd, L(f.value.low), 1)) : Y("", !0),
					K("strong", null, L(g(T.value.base_price_eur_kwh)), 1),
					s.value ? (W(), G("small", Hd, L(f.value.stored) + ": " + L(l(c(T.value.base_price_eur_kwh)?.stored_ct_kwh)), 1)) : Y("", !0)
				])]),
				K("div", Ud, [K("span", null, L(f.value.feed), 1), K("strong", null, L(g(T.value.feed_in_price_eur_kwh)), 1)]),
				B(o).status.value ? (W(), G("p", Wd, L(B(o).status.value), 1)) : d.value && !u.value ? (W(), G("p", Gd, L(ie.value), 1)) : !u.value && j.value ? (W(), G("p", Kd, [ee.value ? (W(), G(U, { key: 0 }, [J(L(f.value.lowUntil) + " " + L(M.value) + ".", 1)], 64)) : (W(), G(U, { key: 1 }, [J(L(f.value.notLow), 1)], 64))])) : !u.value && (y.value || !E.value) ? (W(), G("p", qd, L(f.value.awaitingTariff), 1)) : u.value ? Y("", !0) : (W(), G("p", Jd, L(f.value.noLowTariff), 1)),
				B(o).restricted.value ? Y("", !0) : (W(), G("p", Yd, L(p.value ?? f.value.compactImpact), 1))
			])) : Y("", !0),
			xe.value ? (W(), G("p", Xd, L(f.value.saved), 1)) : Y("", !0),
			Ce.value ? (W(), G("p", {
				key: 5,
				id: `${B(a)}-error`,
				role: "alert",
				class: "tariff-plan__error"
			}, L(Ce.value), 9, Zd)) : Y("", !0),
			ce.value ? (W(), G("form", {
				key: 6,
				id: `${B(a)}-editor`,
				ref_key: "editor",
				ref: ue,
				class: "tariff-plan__editor",
				"aria-busy": F.value,
				novalidate: "",
				onSubmit: lo(Fe, ["prevent"])
			}, [
				fe.value?.base_price_ct_kwh === null ? (W(), G("p", $d, L(f.value.first), 1)) : Y("", !0),
				K("fieldset", { disabled: F.value || !Se.value }, [
					K("p", tf, L(f.value.gross), 1),
					K("div", nf, [K("h3", null, L(f.value.baseSection), 1), K("label", null, [
						J(L(f.value.base) + " (ct/kWh)", 1),
						jn(K("input", {
							"onUpdate:modelValue": n[1] ||= (e) => pe.value = e,
							name: "base_price",
							type: "text",
							inputmode: "decimal",
							autocomplete: "off",
							"aria-describedby": `${B(a)}-base-hint`
						}, null, 8, rf), [[Qa, pe.value]]),
						K("small", { id: `${B(a)}-base-hint` }, L(f.value.baseHint), 9, af)
					])]),
					K("div", of, [
						K("h3", null, L(f.value.windowsSection), 1),
						K("p", sf, L(f.value.windowsHint), 1),
						K("p", {
							id: `${B(a)}-time-hint`,
							class: "tariff-plan__hint"
						}, L(f.value.timeHint), 9, cf),
						_e.value.length ? Y("", !0) : (W(), G("p", lf, L(f.value.noWindows), 1)),
						(W(!0), G(U, null, H(_e.value, (e, t) => (W(), G("div", {
							key: e.key,
							class: "tariff-plan__window"
						}, [
							K("span", uf, L(f.value.window) + " " + L(t + 1), 1),
							K("label", null, [J(L(f.value.from), 1), jn(K("input", {
								"onUpdate:modelValue": (t) => e.start = t,
								name: `window_${e.key}_start`,
								type: "text",
								class: "tariff-plan__time",
								inputmode: "numeric",
								autocomplete: "off",
								placeholder: "HH:MM",
								"aria-invalid": R.value?.key === e.key && R.value.field === "start",
								"aria-describedby": R.value?.key === e.key && R.value.field === "start" ? `${B(a)}-time-hint ${B(a)}-error` : `${B(a)}-time-hint`,
								onInput: (t) => Ee(e.key),
								onChange: (t) => Te(e.key, "start", t),
								"aria-label": `${f.value.window} ${t + 1}: ${f.value.from}`
							}, null, 40, df), [[Qa, e.start]])]),
							K("label", null, [J(L(f.value.to), 1), jn(K("input", {
								"onUpdate:modelValue": (t) => e.end = t,
								name: `window_${e.key}_end`,
								type: "text",
								class: "tariff-plan__time",
								inputmode: "numeric",
								autocomplete: "off",
								placeholder: "HH:MM",
								"aria-invalid": R.value?.key === e.key && R.value.field === "end",
								"aria-describedby": R.value?.key === e.key && R.value.field === "end" ? `${B(a)}-time-hint ${B(a)}-error` : `${B(a)}-time-hint`,
								onInput: (t) => Ee(e.key),
								onChange: (t) => Te(e.key, "end", t),
								"aria-label": `${f.value.window} ${t + 1}: ${f.value.to}`
							}, null, 40, ff), [[Qa, e.end]])]),
							K("label", null, [J(L(f.value.price) + " (ct/kWh)", 1), jn(K("input", {
								"onUpdate:modelValue": (t) => e.price = t,
								class: "tariff-plan__price",
								type: "text",
								inputmode: "decimal",
								autocomplete: "off",
								"aria-label": `${f.value.window} ${t + 1}: ${f.value.price} (ct/kWh)`
							}, null, 8, pf), [[Qa, e.price]])]),
							K("button", {
								type: "button",
								class: "tariff-plan__remove",
								"aria-label": `${f.value.window} ${t + 1}: ${f.value.remove}`,
								onClick: (e) => Me(t)
							}, L(f.value.remove), 9, mf)
						]))), 128)),
						_e.value.length < 8 ? (W(), G("button", {
							key: 1,
							type: "button",
							class: "tariff-plan__add",
							onClick: je
						}, L(f.value.add), 1)) : Y("", !0),
						_e.value.length ? (W(), G("p", hf, L(f.value.overnight), 1)) : Y("", !0)
					]),
					K("div", gf, [K("h3", null, L(f.value.feedSection), 1), K("label", null, [
						J(L(f.value.feed) + " (ct/kWh)", 1),
						jn(K("input", {
							"onUpdate:modelValue": n[2] ||= (e) => me.value = e,
							name: "feed_in_price",
							type: "text",
							inputmode: "decimal",
							autocomplete: "off",
							"aria-describedby": `${B(a)}-feed-hint`
						}, null, 8, _f), [[Qa, me.value]]),
						K("small", { id: `${B(a)}-feed-hint` }, L(f.value.feedHint), 9, vf)
					])]),
					e.compact ? (W(), G("details", {
						key: 0,
						class: "tariff-plan__details tariff-plan__pv-details",
						open: ge.value || ye.value === "bridgePvRequired" || ye.value === "pvMissing"
					}, [
						K("summary", null, L(f.value.pvDetails), 1),
						K("p", bf, L(f.value.pvHint), 1),
						q(Iu, {
							modelValue: he.value,
							"onUpdate:modelValue": n[3] ||= (e) => he.value = e,
							hass: e.hass,
							label: ge.value ? f.value.pvRequired : f.value.pv
						}, null, 8, [
							"modelValue",
							"hass",
							"label"
						])
					], 8, yf)) : Y("", !0),
					K("div", xf, [
						K("strong", null, L(f.value.impact), 1),
						K("p", null, L(p.value ?? f.value.impactHint), 1),
						K("p", null, L(f.value.saveHint), 1)
					])
				], 8, ef),
				K("div", Sf, [q(qc, null, {
					default: An(() => [K("button", {
						type: "submit",
						class: "tariff-plan__save",
						disabled: F.value || !Se.value || be.value
					}, L(F.value ? f.value[le.value] : f.value.save), 9, Cf), K("button", {
						type: "button",
						disabled: F.value,
						onClick: Ae
					}, L(f.value.cancel), 9, wf)]),
					_: 1
				}), be.value ? (W(), G("button", {
					key: 0,
					type: "button",
					disabled: F.value || !Se.value,
					onClick: ke
				}, L(f.value.reload), 9, Tf)) : Y("", !0)])
			], 40, Qd)) : Y("", !0),
			!ce.value && !e.compact && !y.value ? (W(), G("div", Ef, [K("p", Df, [K("span", null, L(f.value.currentPrice), 1), K("strong", null, L(A.value ? _.value : f.value.unavailable), 1)]), d.value && !u.value ? (W(), G("p", Of, L(ie.value), 1)) : !u.value && j.value ? (W(), G("p", kf, [
				K("strong", null, L(f.value.lowTariffPrice) + ":", 1),
				J(" " + L(g(T.value.low_tariff_price_eur_kwh)) + ". ", 1),
				ee.value ? (W(), G(U, { key: 0 }, [J(L(f.value.lowUntil) + " " + L(M.value) + ". ", 1)], 64)) : (W(), G(U, { key: 1 }, [J(L(f.value.notLow), 1)], 64))
			])) : u.value ? Y("", !0) : (W(), G("p", Af, L(f.value.noLowTariff), 1))])) : Y("", !0),
			!ce.value && !e.compact && A.value && T.value.next_price_change_at && !y.value ? (W(), G("p", jf, [K("strong", null, L(f.value.next) + ":", 1), J(" " + L(v(T.value.next_price_change_at)), 1)])) : Y("", !0),
			!ce.value && !e.compact ? (W(), G("details", Mf, [
				K("summary", null, L(f.value.allPrices), 1),
				K("div", {
					class: "tariff-plan__scroll",
					tabindex: "0",
					role: "region",
					"aria-label": f.value.allPrices
				}, [K("table", Pf, [K("thead", null, [K("tr", null, [
					K("th", Ff, L(f.value.status), 1),
					K("th", If, L(f.value.from), 1),
					K("th", Lf, L(f.value.to), 1),
					K("th", Rf, L(f.value.price), 1)
				])]), K("tbody", null, [(W(!0), G(U, null, H(O.value, (e, t) => (W(), G("tr", {
					key: t,
					class: I({
						"tariff-plan__current": re(e),
						"tariff-plan__low": N(e)
					})
				}, [
					K("td", null, L(ne(re(e), N(e))), 1),
					K("td", null, L(oe(e.start)), 1),
					K("td", null, L(oe(e.end)), 1),
					K("td", null, L(g(e.price_eur_kwh)), 1)
				], 2))), 128)), K("tr", { class: I({
					"tariff-plan__current": ae.value,
					"tariff-plan__low": te.value
				}) }, [
					K("td", null, L(ne(ae.value, te.value)), 1),
					K("td", zf, L(f.value.base), 1),
					K("td", null, L(g(T.value.base_price_eur_kwh)), 1)
				], 2)])])], 8, Nf),
				K("p", null, [K("strong", null, L(f.value.feed) + ":", 1), J(" " + L(g(T.value.feed_in_price_eur_kwh)), 1)]),
				!A.value && !y.value ? (W(), G("p", Bf, [J(L(f.value.noPrice), 1), typeof k.value == "string" && k.value ? (W(), G("span", Vf, L(f.value.technicalReason) + ": " + L(k.value), 1)) : Y("", !0)])) : Y("", !0)
			])) : Y("", !0),
			K("details", Hf, [
				K("summary", null, L(f.value.details), 1),
				K("p", null, L(p.value ?? f.value.rule), 1),
				K("p", null, L(f.value.configure), 1)
			])
		], 10, xd)) : Y("", !0);
	}
}), [["styles", [".tariff-plan{min-width:0;color:var(--primary-text-color,#212121);padding:24px}.tariff-plan h2{margin:0 0 20px;font-size:18px;font-weight:500;line-height:1.5}.tariff-plan__introduction{color:var(--secondary-text-color,#666);margin:0 0 16px}.tariff-plan__compact-summary{margin:0}.tariff-plan__periods{margin:12px 0;padding:0;list-style:none}.tariff-plan__periods li{border-top:1px solid var(--divider-color,#e0e0e0);flex-wrap:wrap;justify-content:space-between;gap:4px 12px;padding:10px 0;line-height:1.5;display:flex}.tariff-plan__period-price{flex-wrap:wrap;align-items:center;gap:8px;display:flex}.tariff-plan__badge{border:1px solid var(--success-color,#43a047);border-radius:6px;margin-inline-start:8px;padding:2px 7px;font-size:12px;font-weight:500;line-height:1.5;display:inline-block}.tariff-plan__periods strong{white-space:nowrap}.tariff-plan__step{margin:20px 0}.tariff-plan__step h3{margin:0 0 10px;font-size:15px;line-height:1.5}.tariff-plan__step>label{max-width:460px}.tariff-plan__step>label input{max-width:240px}.tariff-plan__step .tariff-plan__hint{margin-top:0}.tariff-plan__impact{background:var(--secondary-background-color,#f5f5f5);border-radius:8px;margin:16px 0;padding:14px;font-size:14px;line-height:1.6}.tariff-plan__impact p{margin:6px 0}.tariff-plan__empty{color:var(--secondary-text-color,#666);font-size:14px}.tariff-plan__overview{grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:12px;display:grid}.tariff-plan__overview>p{margin:0}.tariff-plan__current-price{background:var(--secondary-background-color,#f5f5f5);border-radius:8px;flex-direction:column;gap:4px;padding:12px;display:flex}.tariff-plan__current-price>span{color:var(--secondary-text-color,#666);font-size:14px}.tariff-plan__current-price>strong{font-variant-numeric:tabular-nums;font-size:26px}:is(.tariff-plan__low-status,.tariff-plan__stored-price){padding:12px 0;font-size:14px}.tariff-plan__low-unavailable{border-inline-start:3px solid var(--warning-color,#ff9800);padding-inline-start:12px;font-size:14px}.tariff-plan p{overflow-wrap:anywhere;line-height:1.6}.tariff-plan p:last-child{margin-bottom:0}.tariff-plan__scroll{overflow-x:auto}.tariff-plan__table{border-collapse:collapse;font-variant-numeric:tabular-nums;width:100%;line-height:1.5}.tariff-plan__table th,.tariff-plan__table td{text-align:left;white-space:nowrap;border-bottom:1px solid var(--divider-color,#e0e0e0);padding:10px 8px}.tariff-plan__table th:last-child,.tariff-plan__table td:last-child{text-align:right}.tariff-plan__current{background:var(--secondary-background-color,color-mix(in srgb, currentColor 8%, transparent));font-weight:600}.tariff-plan__header{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:12px;display:flex}.tariff-plan__header h2{margin:0}.tariff-plan button{font:inherit;cursor:pointer;min-height:44px;color:var(--primary-color,#03a9f4);border:1px solid var(--divider-color,#e0e0e0);background:0 0;border-radius:8px;padding:8px 12px}.tariff-plan button:disabled{cursor:default;opacity:.5}.tariff-plan button:focus-visible,.tariff-plan input:focus-visible,.tariff-plan summary:focus-visible,.tariff-plan__scroll:focus-visible{outline:2px solid var(--primary-color,#03a9f4);outline-offset:2px}.tariff-plan__editor{margin-bottom:16px}.tariff-plan__editor fieldset{border:0;min-width:0;margin:0;padding:0}.tariff-plan__editor label{flex-direction:column;gap:6px;min-width:0;font-size:14px;display:flex}.tariff-plan__editor input{box-sizing:border-box;border:1px solid var(--divider-color,#bbb);width:100%;min-width:0;min-height:44px;font:inherit;font-variant-numeric:tabular-nums;color:var(--primary-text-color,#212121);background:var(--card-background-color,#fff);border-radius:6px;padding:10px}.tariff-plan__editor small,.tariff-plan__hint{color:var(--secondary-text-color,#666);font-size:13px}.tariff-plan__window{border-top:1px solid var(--divider-color,#e0e0e0);grid-template-columns:repeat(2,minmax(0,1fr));align-items:end;gap:12px;margin-top:20px;padding-top:16px;display:grid}.tariff-plan__window-name{grid-column:1/-1;font-size:14px;font-weight:600}.tariff-plan__window label:nth-of-type(3){grid-column:1}.tariff-plan__remove{justify-self:end}.tariff-plan__add{margin-top:16px}.tariff-plan__actions{flex-wrap:wrap;gap:8px;display:flex}.tariff-plan__error{color:var(--error-color,#db4437)}.tariff-plan input[aria-invalid=true]{border-color:var(--error-color,#db4437)}.tariff-plan__details{margin-top:14px;font-size:14px}.tariff-plan__details summary{cursor:pointer;color:var(--secondary-text-color,#666);box-sizing:border-box;min-height:44px;padding:12px 0;line-height:1.5}@media (max-width:400px){.tariff-plan__window{grid-template-columns:minmax(0,1fr)}}@media (max-width:600px){.tariff-plan{padding:20px}}@container sax-content (width>=860px){.tariff-plan{padding:18px}.tariff-plan h2{margin-bottom:12px;font-size:16px}.tariff-plan p{margin-top:10px;line-height:1.5}.tariff-plan__table th,.tariff-plan__table td{padding:7px 8px}}.tariff-plan.tariff-plan--compact{box-shadow:none;background:0 0;border:0;border-radius:0;padding:0}.tariff-plan--compact .tariff-plan__header{border-bottom:1px solid var(--divider-color,#ddd);margin-bottom:14px;padding-bottom:12px}.tariff-plan--compact .tariff-plan__header h2{margin:0;font-size:18px}.tariff-plan--compact .tariff-plan__header button{flex-shrink:0}.tariff-plan__price-highlights{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px 16px;margin-bottom:12px;display:flex}.tariff-plan--compact :is(.tariff-plan__low-status,.tariff-plan__stored-price){text-align:right;margin:0;padding:0}:is(.tariff-plan__low-status,.tariff-plan__stored-price)>span{color:var(--secondary-text-color,#666);display:block}:is(.tariff-plan__low-status,.tariff-plan__stored-price)>strong{font-size:20px;font-weight:500;display:block}.tariff-plan__base-row,.tariff-plan__feed-row{border-top:1px solid var(--divider-color,#ddd);justify-content:space-between;align-items:center;gap:8px 12px;padding:10px 0;display:flex}.tariff-plan__base-row small{color:var(--secondary-text-color,#666);font-size:13px;display:block}.tariff-plan__feed-row>span{color:var(--secondary-text-color,#666)}.tariff-plan__feed-row strong{white-space:nowrap;font-weight:500}.tariff-plan--compact .tariff-plan__periods{margin:0}.tariff-plan--compact .tariff-plan__period-status{color:var(--secondary-text-color,#666);font-size:13px}.tariff-plan--compact .tariff-plan__impact{margin:10px 0 0;padding:8px 10px}.tariff-plan--compact>.tariff-plan__details{border-top:1px solid var(--divider-color,#ddd);margin-top:8px}"]]]);
//#endregion
//#region src/tariff-chart.ts
function Wf(e, t = 1e3) {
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
var Gf = ["aria-busy"], Kf = {
	key: 0,
	role: "status"
}, qf = {
	key: 1,
	class: "tariff-price-chart__empty",
	role: "status"
}, Jf = {
	key: 0,
	class: "tariff-price-chart__partial"
}, Yf = ["viewBox", "aria-label"], Xf = [
	"x2",
	"y1",
	"y2"
], Zf = ["y"], Qf = ["d"], $f = ["x1", "x2"], ep = ["x"], tp = { key: 2 }, np = [
	"x1",
	"x2",
	"y1",
	"y2"
], rp = ["x", "text-anchor"], ip = {
	class: "tariff-price-chart__detail",
	"aria-live": "polite"
}, ap = { class: "tariff-price-chart__scroll" }, op = /*#__PURE__*/ Co(/* @__PURE__ */ Gn({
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
		}), i = /* @__PURE__ */ z(), a = /* @__PURE__ */ z(620), o;
		or(() => {
			typeof ResizeObserver > "u" || !i.value || (o = new ResizeObserver((e) => {
				a.value = Math.max(180, e[0]?.contentRect.width ?? 620);
			}), o.observe(i.value));
		}), cr(() => o?.disconnect());
		let s = X(() => Wf(t.series, a.value)), c = /* @__PURE__ */ z(null);
		V(() => t.series?.start, () => {
			c.value = null;
		});
		let l = (e) => ps(e, t.hass, 2) ?? "—", u = X(() => {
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
		}), d = (e, n = !1) => ms(e, t.hass, {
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
		return (t, n) => (W(), G("div", {
			ref_key: "container",
			ref: i,
			class: "tariff-price-chart",
			"aria-busy": e.loading
		}, [e.loading && !e.series ? (W(), G("p", Kf, L(r.value.loading), 1)) : s.value.slots.length ? (W(), G(U, { key: 2 }, [
			e.series?.status === "partial" ? (W(), G("p", Jf, L(r.value.partial), 1)) : Y("", !0),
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
				K("title", null, L(r.value.title), 1),
				n[0] ||= K("text", {
					x: "48",
					y: "15"
				}, "ct/kWh", -1),
				(W(!0), G(U, null, H(s.value.ticks, (e) => (W(), G("g", { key: e }, [K("line", {
					x1: "48",
					x2: a.value - 12,
					y1: s.value.y(e),
					y2: s.value.y(e),
					class: "tariff-price-chart__grid"
				}, null, 8, Xf), K("text", {
					x: "40",
					y: s.value.y(e) + 4,
					"text-anchor": "end"
				}, L(l(e)), 9, Zf)]))), 128)),
				K("path", {
					d: s.value.path,
					class: "tariff-price-chart__line"
				}, null, 8, Qf),
				h.value ? (W(), G("line", {
					key: 0,
					x1: s.value.x(m.value),
					x2: s.value.x(m.value),
					y1: "25",
					y2: "216",
					class: "tariff-price-chart__now"
				}, null, 8, $f)) : Y("", !0),
				h.value ? (W(), G("text", {
					key: 1,
					x: Math.max(68, Math.min(a.value - 30, s.value.x(m.value))),
					y: "23",
					"text-anchor": "middle"
				}, L(r.value.now), 9, ep)) : Y("", !0),
				p.value ? (W(), G("g", tp, [K("line", {
					x1: s.value.x(p.value.from),
					x2: s.value.x(p.value.to),
					y1: s.value.y(p.value.price_ct_kwh),
					y2: s.value.y(p.value.price_ct_kwh),
					class: "tariff-price-chart__selected"
				}, null, 8, np)])) : Y("", !0),
				(W(!0), G(U, null, H(g.value, (e, t) => (W(), G("text", {
					key: e,
					x: s.value.x(e),
					y: "244",
					"text-anchor": t === 0 ? "start" : t === 2 ? "end" : "middle"
				}, L(t === 2 ? "24:00" : d(new Date(e).toISOString())), 9, rp))), 128))
			], 40, Yf)),
			K("p", ip, L(p.value ? `${d(p.value.start, !0)}–${d(p.value.end, !0)} · ${l(p.value.price_ct_kwh)} ct/kWh` : c.value === null ? r.value.hint : r.value.gap), 1),
			K("details", null, [K("summary", null, L(r.value.table), 1), K("div", ap, [K("table", null, [K("thead", null, [K("tr", null, [
				K("th", null, L(r.value.from), 1),
				K("th", null, L(r.value.to), 1),
				K("th", null, L(r.value.price), 1)
			])]), K("tbody", null, [(W(!0), G(U, null, H(s.value.slots, (e) => (W(), G("tr", { key: e.start }, [
				K("td", null, L(d(e.start, !0)), 1),
				K("td", null, L(d(e.end, !0)), 1),
				K("td", null, L(l(e.price_ct_kwh)) + " ct/kWh", 1)
			]))), 128))])])])])
		], 64)) : (W(), G("div", qf, L(r.value.empty), 1))], 8, Gf));
	}
}), [["styles", [".tariff-price-chart{min-width:0}.tariff-price-chart svg{touch-action:pan-y;width:100%;height:240px;display:block;overflow:visible}.tariff-price-chart svg text{fill:var(--secondary-text-color,#666);font-size:14px}.tariff-price-chart__line{fill:none;stroke:var(--primary-color,#03a9f4);stroke-width:3px;vector-effect:non-scaling-stroke}.tariff-price-chart__grid{stroke:var(--divider-color,#ddd);vector-effect:non-scaling-stroke}.tariff-price-chart__now{stroke:var(--secondary-text-color,#666);stroke-dasharray:4;vector-effect:non-scaling-stroke}.tariff-price-chart__selected{stroke:var(--success-color,#38964b);stroke-width:6px;vector-effect:non-scaling-stroke}.tariff-price-chart__empty{text-align:center;min-height:240px;color:var(--secondary-text-color,#666);place-items:center;display:grid}.tariff-price-chart__detail,.tariff-price-chart__partial{min-height:20px;color:var(--secondary-text-color,#666);font-size:14px}.tariff-price-chart summary{cursor:pointer;min-height:32px;padding:6px 0}.tariff-price-chart__scroll{overflow:auto}.tariff-price-chart table{border-collapse:collapse;font-variant-numeric:tabular-nums;width:100%}.tariff-price-chart th,.tariff-price-chart td{text-align:left;border-bottom:1px solid var(--divider-color,#ddd);white-space:nowrap;padding:8px}.tariff-price-chart th:last-child,.tariff-price-chart td:last-child{text-align:right}"]]]), sp = ["aria-busy"], cp = ["aria-busy"], lp = { class: "entity-control__description" }, up = ["for"], dp = ["id"], fp = ["id"], pp = { class: "entity-control__input" }, mp = [
	"id",
	"value",
	"min",
	"max",
	"step",
	"disabled",
	"aria-describedby",
	"aria-invalid",
	"onInput"
], hp = ["id"], gp = {
	key: 0,
	class: "entity-control__error",
	role: "alert"
}, _p = {
	key: 1,
	role: "status",
	"aria-live": "polite"
}, vp = /* @__PURE__ */ Gn({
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
		}
	},
	emits: ["apply"],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, a = Pn(ys), o = `sax-charging-number-${Kn()}`, s = /* @__PURE__ */ Mt({}), c = /* @__PURE__ */ Mt({}), l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ z(!1), d = 0, f = X(() => a?.language.value === "de" ? {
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
		V(() => r.fields.map(({ key: e }) => [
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
		}), cr(() => {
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
			return c[e] = t, l.get(e)?.focus(), !1;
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
			if (!t.length) {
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
			if (r.socThresholdApplies !== !1 && (o || u)) {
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
			let n = "timed_charge_min_soc", i = "timed_charge_max_soc", o = t.some(({ key: e }) => e === n), m = t.some(({ key: e }) => e === i);
			u.value = !0;
			let h = d, g = t.map(({ key: e }) => [e, s[e]?.entityId]);
			try {
				let e = await a.performChargingSettings(Object.fromEntries(t.map(({ key: e }) => [e, s[e].value])));
				if (d !== h || g.some(([e, t]) => p(e)?.metadata.entity_id !== t)) return !1;
				if (!e) {
					let e = t.some(({ key: e }) => p(e)?.error === f.value.order);
					e && o && m && (c[n] = "order", c[i] = "order");
					let r = e ? t.find(({ key: e }) => e === (m ? i : n)) ?? t[0] : t.find(({ key: e }) => p(e)?.error) ?? t[0];
					p(r.key)?.error || (c[r.key] = "failed"), u.value = !1, await vn(), d === h && l.get(r.key)?.focus();
				}
				return e;
			} catch {
				return u.value = !1, await vn(), d === h && C(t[0].key, "failed"), !1;
			} finally {
				u.value = !1;
			}
		}
		return t({
			submit: D,
			prepare: E,
			reset: T,
			pending: m
		}), (t, n) => (W(), G("div", {
			class: "charging-number-fields",
			"aria-busy": m.value
		}, [(W(!0), G(U, null, H(e.fields, (e) => (W(), G("form", {
			key: e.key,
			class: "entity-control",
			"aria-busy": m.value,
			onSubmit: lo(w, ["prevent"])
		}, [
			K("div", lp, [
				K("label", {
					for: `${o}-${e.key}`,
					class: "entity-control__name"
				}, L(e.label), 9, up),
				K("p", {
					id: `${o}-${e.key}-value`,
					class: "entity-control__value"
				}, L(p(e.key)?.displayValue ?? f.value.unavailable), 9, dp),
				e.hint ? (W(), G("p", {
					key: 0,
					id: `${o}-${e.key}-hint`,
					class: "entity-control__value"
				}, L(e.hint), 9, fp)) : Y("", !0)
			]),
			K("div", pp, [K("input", {
				id: `${o}-${e.key}`,
				ref_for: !0,
				ref: (t) => b(e.key, t),
				value: s[e.key]?.value ?? "",
				type: "number",
				min: v(e.key, "min"),
				max: v(e.key, "max"),
				step: v(e.key, "step"),
				disabled: h(e.key),
				"aria-describedby": [
					`${o}-${e.key}-value`,
					e.hint && `${o}-${e.key}-hint`,
					`${o}-${e.key}-status`
				].filter(Boolean).join(" "),
				"aria-invalid": !!x(e.key),
				required: "",
				onInput: (t) => y(e.key, t),
				onInvalid: lo(w, ["prevent"])
			}, null, 40, mp)]),
			K("div", {
				id: `${o}-${e.key}-status`,
				class: "entity-control__feedback"
			}, [x(e.key) ? (W(), G("p", gp, L(x(e.key)), 1)) : S(e.key) ? (W(), G("p", _p, L(S(e.key)), 1)) : Y("", !0)], 8, hp)
		], 40, cp))), 128))], 8, sp));
	}
});
//#endregion
//#region src/charging-months.ts
function yp(e) {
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
//#region src/components/FixedTimeChargingInput.vue?vue&type=script&setup=true&lang.ts
var bp = [
	"value",
	"disabled",
	"aria-invalid",
	"aria-describedby"
], xp = ["id"], Sp = ["id"], Cp = /*#__PURE__*/ Co(/* @__PURE__ */ Gn({
	__name: "FixedTimeChargingInput",
	props: {
		modelValue: { type: String },
		disabled: { type: Boolean },
		error: { type: [String, null] }
	},
	emits: ["update:modelValue", "apply"],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, a = Pn(ys), o = /* @__PURE__ */ z(), s = `sax-fixed-start-${Kn()}`, c = X(() => a?.language.value === "de" ? {
			start: "Täglicher Ladestart",
			hint: "Lädt ab dieser Uhrzeit unabhängig vom Ladestart-SOC und Strompreis bis zum maximalen Netzlade-SOC. Die globale Grenze Max SOC gilt weiterhin. Die automatische Netzladung muss eingeschaltet sein.",
			invalid: "Bitte eine vollständige Uhrzeit im Format HH:MM eingeben, zum Beispiel 02:00.",
			failed: "Die Änderung ist fehlgeschlagen. Dein Entwurf bleibt erhalten.",
			conflict: "Die Einstellungen wurden inzwischen geändert. Dein Entwurf bleibt erhalten. Bitte erneut übernehmen."
		} : {
			start: "Daily charging start",
			hint: "Charges from this time regardless of the start SOC and electricity price until the maximum grid charging SOC is reached. The global Max SOC limit still applies. Automatic grid charging must be on.",
			invalid: "Enter a complete time in HH:MM format, for example 02:00.",
			failed: "The change failed. Your draft is preserved.",
			conflict: "The settings have changed elsewhere. Your draft is preserved. Please apply it again."
		});
		return t({
			value: () => o.value?.value ?? r.modelValue,
			focus: () => o.value?.focus()
		}), (t, n) => (W(), G("form", {
			class: "fixed-time-charging-input",
			onSubmit: n[2] ||= lo((e) => i("apply"), ["prevent"])
		}, [
			K("label", { for: s }, L(c.value.start), 1),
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
				onChange: n[1] ||= (e) => i("update:modelValue", B(ws)(e.target.value))
			}, null, 40, bp),
			K("p", {
				id: `${s}-hint`,
				class: "electricity-muted"
			}, L(c.value.hint), 9, xp),
			e.error ? (W(), G("p", {
				key: 0,
				id: `${s}-error`,
				class: "electricity-error",
				role: "alert"
			}, L(c.value[e.error]), 9, Sp)) : Y("", !0)
		], 32));
	}
}), [["styles", [".fixed-time-charging-input{gap:8px;margin-top:16px;display:grid}.fixed-time-charging-input input{box-sizing:border-box;border:1px solid var(--divider-color,#ddd);background:var(--card-background-color,#fff);width:12ch;max-width:100%;min-height:44px;color:var(--primary-text-color,#212121);font:inherit;border-radius:6px;padding:10px}.fixed-time-charging-input p{margin:0;line-height:1.6}.fixed-time-charging-input input:focus-visible{outline:3px solid var(--primary-color,#03a9f4);outline-offset:2px}.fixed-time-charging-input input[aria-invalid=true]{border-color:var(--error-color,#b00020)}"]]]);
//#endregion
//#region src/fixed-time-charging.ts
function wp(e) {
	function t() {
		let e = n.value?.start;
		return e && /^\d{2}:\d{2}:00$/.test(e) ? e.slice(0, 5) : e ?? (r.value ? "" : "02:00");
	}
	let n = X(() => e?.tariff.value?.fixed_time_charging), r = X(() => n.value?.enabled === !0), i = /* @__PURE__ */ z(r.value), a = /* @__PURE__ */ z(t()), o = /* @__PURE__ */ z(!1), s = /* @__PURE__ */ z(!1), c = /* @__PURE__ */ z(null), l = X(() => e?.ready.value === !0 && e.connected.value === !0 && e.tariff.value?.can_configure === !0);
	V(n, (e) => {
		o.value || (i.value = e?.enabled === !0, a.value = t());
	}, { immediate: !0 });
	function u() {
		return !s.value && (o.value = !1, i.value = r.value, a.value = t(), c.value = null, !0);
	}
	function d() {
		!s.value && l.value && (i.value = !0, o.value = !0, c.value = null);
	}
	function f(e) {
		a.value = e, o.value = !0, c.value = null;
	}
	function p(e = a.value) {
		return !i.value || (a.value = ws(e), $(a.value) === null ? (c.value = "invalid", !1) : (c.value = null, !0));
	}
	async function m(n, u, d) {
		let f = e?.tariff.value;
		if (s.value || !l.value || !e || !f) return !1;
		s.value = !0, c.value = null;
		try {
			return await e.configureTariff({
				revision: f.revision,
				tariff_type: f.tariff_type,
				...d,
				...u && Object.keys(u).length ? { charging_settings: u } : {},
				...n ? { charging_method: n } : !i.value && d ? {} : { fixed_time_charging: {
					enabled: !0,
					start: a.value
				} }
			}), o.value = !1, i.value = r.value, a.value = t(), !0;
		} catch (t) {
			if (c.value = t?.code === "conflict" ? "conflict" : "failed", c.value === "conflict") try {
				await e.loadTariff();
			} catch {}
			return !1;
		} finally {
			s.value = !1;
		}
	}
	async function h(e) {
		return i.value ? p() ? (!e || !Object.keys(e).length) && r.value && $(a.value) === $(n.value?.start ?? "") ? (o.value = !1, !0) : m(void 0, e) : !1 : !0;
	}
	async function g(e, t) {
		s.value || (c.value = null, r.value ? await m(e) : (i.value = !1, o.value = !1, await t()));
	}
	return {
		active: r,
		selected: i,
		start: a,
		pending: s,
		error: c,
		canConfigure: l,
		reset: u,
		choose: d,
		edit: f,
		validate: p,
		submit: h,
		configure: m,
		leave: g
	};
}
//#endregion
//#region src/components/DynamicChargingSettings.vue?vue&type=script&setup=true&lang.ts
var Tp = { class: "dynamic-charging-settings" }, Ep = { class: "dynamic-charging-summary" }, Dp = { class: "electricity-summary-rows" }, Op = {
	key: 0,
	class: "electricity-targets"
}, kp = { class: "electricity-target" }, Ap = { class: "electricity-target" }, jp = {
	key: 1,
	class: "electricity-summary-rows fixed-time-month-summary"
}, Mp = {
	key: 0,
	class: "electricity-muted dynamic-charging-neutral-summary"
}, Np = {
	key: 1,
	class: "electricity-error",
	role: "alert"
}, Pp = {
	key: 2,
	role: "status",
	"aria-live": "polite"
}, Fp = {
	key: 3,
	class: "dynamic-charging-editor"
}, Ip = ["aria-label", "aria-busy"], Lp = [
	"data-strategy",
	"aria-pressed",
	"disabled",
	"onClick"
], Rp = ["aria-pressed", "disabled"], zp = ["title"], Bp = {
	key: 1,
	class: "electricity-error",
	role: "alert"
}, Vp = { class: "electricity-muted" }, Hp = {
	key: 0,
	class: "dynamic-charging-notice"
}, Up = /*#__PURE__*/ Co(/* @__PURE__ */ Gn({
	__name: "DynamicChargingSettings",
	props: { editing: { type: Boolean } },
	emits: ["apply"],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, a = /* @__PURE__ */ z(), o = Pn(ys), s = wp(o), c = /* @__PURE__ */ z(), l = X(() => s.pending.value || a.value?.pending || _.value?.pending || !1), u = X(() => s.pending.value || a.value?.pending || !1);
		async function d() {
			if (u.value) return !1;
			if (!s.validate(c.value?.value())) return c.value?.focus(), !1;
			if (s.selected.value) {
				let e = a.value?.prepare() ?? null;
				return e !== null && s.submit(e);
			}
			return await a.value?.submit() ?? !0;
		}
		t({
			submit: d,
			reset: () => !u.value && s.reset() && (a.value?.reset() ?? !0),
			pending: u
		});
		let { monthKeys: f, monthSummary: p } = yp(o), m = /* @__PURE__ */ z(r.editing);
		V(() => r.editing, (e) => {
			e && (m.value = !0);
		});
		let h = X(() => o?.language.value === "de"), g = X(() => h.value ? {
			mode: "Ladeweise",
			fixedTime: "Ab fester Uhrzeit",
			allLowTariffs: "In allen Niedrigtarifen",
			timeOfUseRequired: "Nur bei einem zeitvariablen Tarif verfügbar.",
			months: "Aktive Monate",
			global: "Max SOC (%)",
			globalSummary: "Max SOC",
			saved: "Ladeweise",
			targetLabel: "Netzladeziel (%)",
			targetHint: "Globale Ladegrenze · gilt auch für Solarstrom.",
			hours: "Maximale Ladezeit je 24 Stunden",
			price: "Höchster Preis zum Laden (ct/kWh)",
			noPriceLimit: "Keine feste Preisgrenze.",
			neutral: "Speicher bei günstigem Strom schonen bis (ct/kWh)",
			neutralSummary: "Speicher schonen unter",
			neutralBand: "und oberhalb der Ladepreisgrenze",
			neutralInactive: "Speicher schonen: ohne Wirkung.",
			neutralUnavailable: "Grenze zum Schonen des Speichers nicht verfügbar.",
			unavailable: "Ladeweise nicht verfügbar.",
			readonly: "Keine Berechtigung zum Ändern der Ladeweise.",
			disconnected: "Keine Verbindung zu Home Assistant.",
			pending: "Ladeweise wird übernommen …",
			targetSummary: "Netzladeziel",
			modes: {
				smart: "Bedarfsgerecht laden",
				relative: "Günstigste Stunden nutzen",
				absolute: "Bis zu einem festen Preis laden",
				off: "Keine automatische Ladung"
			}
		} : {
			mode: "Charging method",
			fixedTime: "Start at a fixed time",
			allLowTariffs: "In all low-tariff windows",
			timeOfUseRequired: "Available with a time-of-use tariff.",
			months: "Active months",
			global: "Max SOC (%)",
			globalSummary: "Max SOC",
			saved: "Charging method",
			targetLabel: "Grid charge target (%)",
			targetHint: "Global charge limit · also applies to solar charging.",
			hours: "Maximum charging time per 24 hours",
			price: "Maximum price for charging (ct/kWh)",
			noPriceLimit: "No fixed price cap.",
			neutral: "Preserve battery energy below (ct/kWh)",
			neutralSummary: "Preserve battery energy below",
			neutralBand: "and above the charging price cap",
			neutralInactive: "Preserving battery energy: no effect.",
			neutralUnavailable: "Battery preservation threshold unavailable.",
			unavailable: "Charging method unavailable.",
			readonly: "You do not have permission to change the charging method.",
			disconnected: "Disconnected from Home Assistant.",
			pending: "Applying charging method …",
			targetSummary: "Grid charge target",
			modes: {
				smart: "Charge what is needed",
				relative: "Use the cheapest hours",
				absolute: "Charge below a fixed price",
				off: "No automatic charging"
			}
		}), _ = X(() => o?.entity("select", "price_charge_strategy")), v = [
			"smart",
			"relative",
			"absolute",
			"off"
		], y = X(() => {
			if (s.active.value && o?.connected.value) return "fixed_time";
			let e = _.value?.state?.state;
			return _.value?.available && v.includes(e) ? e : null;
		}), b = X(() => s.selected.value ? "fixed_time" : y.value), x = X(() => _.value?.state?.attributes.options), S = X(() => !_.value?.canControl || l.value), C = X(() => o?.connected.value ? _.value?.available ? _.value.metadata.can_control ? s.pending.value || _.value.pending ? g.value.pending : "" : g.value.readonly : g.value.unavailable : g.value.disconnected), w = X(() => o?.entity("number", "max_soc")), T = X(() => o?.entity("number", "timed_charge_max_soc")), E = X(() => b.value === "fixed_time" ? [{
			key: "timed_charge_max_soc",
			label: g.value.targetLabel
		}, {
			key: "max_soc",
			label: g.value.global
		}] : b.value && b.value !== "off" ? [
			{
				key: "max_soc",
				label: g.value.targetLabel
			},
			b.value === "absolute" ? {
				key: "price_charge_max_price",
				label: g.value.price
			} : {
				key: "price_charge_hours",
				label: g.value.hours
			},
			{
				key: "price_charge_neutral_price",
				label: g.value.neutral
			}
		] : []), D = X(() => o?.entity("number", y.value === "absolute" ? "price_charge_max_price" : "price_charge_hours")), O = X(() => {
			let e = o?.entity("number", "price_charge_neutral_price"), t = o?.entity("number", "price_charge_max_price"), n = Q(e?.state?.state), r = Q(t?.state?.state);
			return !e?.available || n === null || y.value === "absolute" && (!t?.available || r === null) ? g.value.neutralUnavailable : y.value === "absolute" && r !== null && n <= r ? g.value.neutralInactive : `${g.value.neutralSummary} ${e.displayValue}${y.value === "absolute" ? ` ${g.value.neutralBand}` : ""}.`;
		});
		async function k(e) {
			if (!S.value && Array.isArray(x.value) && x.value.includes(e)) {
				if (y.value === e) {
					s.selected.value && s.reset();
					return;
				}
				await s.leave(e, () => o.perform("select", "price_charge_strategy", e));
			}
		}
		return (t, n) => (W(), G("div", Tp, [
			K("div", Ep, [
				K("dl", Dp, [K("div", null, [K("dt", null, L(g.value.saved), 1), K("dd", null, L(y.value === "fixed_time" ? g.value.fixedTime : y.value ? g.value.modes[y.value] : g.value.unavailable), 1)])]),
				y.value && y.value !== "off" ? (W(), G("div", Op, [K("div", kp, [K("span", null, L(g.value.targetSummary), 1), K("strong", null, L(y.value === "fixed_time" ? T.value?.available ? T.value.displayValue : "—" : w.value?.available ? w.value.displayValue : "—"), 1)]), K("div", Ap, [K("span", null, L(y.value === "fixed_time" ? g.value.globalSummary : y.value === "absolute" ? g.value.price : g.value.hours), 1), K("strong", null, L(y.value === "fixed_time" ? w.value?.available ? w.value.displayValue : "—" : D.value?.available ? D.value.displayValue : "—"), 1)])])) : Y("", !0),
				y.value === "fixed_time" ? (W(), G("dl", jp, [K("div", null, [K("dt", null, L(g.value.months), 1), K("dd", null, L(B(p)), 1)])])) : Y("", !0)
			]),
			y.value && y.value !== "off" && y.value !== "fixed_time" ? (W(), G("p", Mp, L(O.value), 1)) : Y("", !0),
			_.value?.error ? (W(), G("p", Np, L(_.value.error), 1)) : C.value ? (W(), G("p", Pp, L(C.value), 1)) : Y("", !0),
			m.value ? jn((W(), G("div", Fp, [
				K("h3", null, L(g.value.mode), 1),
				K("div", {
					class: "dynamic-charging-methods",
					role: "group",
					"aria-label": g.value.mode,
					"aria-busy": l.value
				}, [
					(W(), G(U, null, H(v, (e) => K("button", {
						key: e,
						type: "button",
						"data-strategy": e,
						"aria-pressed": b.value === e,
						disabled: S.value || !Array.isArray(x.value) || !x.value.includes(e),
						onClick: (t) => k(e)
					}, [K("strong", null, L(g.value.modes[e]), 1)], 8, Lp)), 64)),
					K("button", {
						type: "button",
						"data-strategy": "fixed_time",
						"aria-pressed": b.value === "fixed_time",
						disabled: S.value || !B(s).canConfigure.value,
						onClick: n[0] ||= (...e) => B(s).choose && B(s).choose(...e)
					}, [K("strong", null, L(g.value.fixedTime), 1)], 8, Rp),
					K("button", {
						type: "button",
						"data-strategy": "all_low_tariffs",
						title: g.value.timeOfUseRequired,
						disabled: ""
					}, [K("strong", null, L(g.value.allLowTariffs), 1)], 8, zp)
				], 8, Ip),
				b.value === "fixed_time" ? (W(), yi(Cp, {
					key: 0,
					ref_key: "timeInput",
					ref: c,
					"model-value": B(s).start.value,
					disabled: S.value || !B(s).canConfigure.value,
					error: B(s).error.value,
					"onUpdate:modelValue": B(s).edit,
					onApply: n[1] ||= (e) => i("apply")
				}, null, 8, [
					"model-value",
					"disabled",
					"error",
					"onUpdate:modelValue"
				])) : Y("", !0),
				B(s).error.value && b.value !== "fixed_time" ? (W(), G("p", Bp, L(h.value ? "Die Änderung ist fehlgeschlagen. Bitte erneut versuchen." : "The change failed. Please try again."), 1)) : Y("", !0),
				q(vp, {
					ref_key: "numbers",
					ref: a,
					fields: E.value,
					"soc-threshold-applies": b.value !== "fixed_time",
					disabled: B(s).pending.value,
					onApply: n[2] ||= (e) => i("apply")
				}, null, 8, [
					"fields",
					"soc-threshold-applies",
					"disabled"
				]),
				b.value === "fixed_time" ? (W(), G(U, { key: 2 }, [K("h3", null, L(g.value.months), 1), q(su, {
					"entity-keys": B(f),
					"always-expanded": ""
				}, null, 8, ["entity-keys"])], 64)) : Y("", !0),
				b.value && b.value !== "off" && b.value !== "fixed_time" ? (W(), G(U, { key: 3 }, [K("p", Vp, L(g.value.targetHint), 1), b.value === "absolute" ? Y("", !0) : (W(), G("p", Hp, L(g.value.noPriceLimit), 1))], 64)) : Y("", !0)
			], 512)), [[fa, e.editing]]) : Y("", !0)
		]));
	}
}), [["styles", [".dynamic-charging-methods{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:16px;display:grid}.dynamic-charging-methods button{text-align:left;color:var(--primary-text-color,#212121);padding:12px}.dynamic-charging-methods button[aria-pressed=true]{border:2px solid var(--primary-color,#03a9f4);background:var(--secondary-background-color,#f5f5f5);padding:11px}.dynamic-charging-methods strong{line-height:1.5;display:block}.dynamic-charging-editor>.entity-control{box-shadow:none;background:0 0;border:0;border-radius:0;padding:12px 0}.dynamic-charging-notice{border-left:3px solid var(--primary-color,#03a9f4);padding-left:12px}@media (max-width:700px){.dynamic-charging-methods{grid-template-columns:minmax(0,1fr)}}"]]]), Wp = { class: "tou-charging-settings" }, Gp = ["disabled"], Kp = ["checked"], qp = { key: 0 }, Jp = ["aria-invalid"], Yp = {
	key: 1,
	role: "alert"
}, Xp = ["disabled"], Zp = { class: "tou-charging-summary" }, Qp = { class: "electricity-summary-rows" }, $p = {
	key: 0,
	class: "electricity-target tou-charging-threshold"
}, em = { class: "electricity-target tou-charging-target" }, tm = { class: "electricity-target tou-charging-global" }, nm = {
	key: 1,
	class: "electricity-summary-rows"
}, rm = { class: "electricity-summary-rows tou-charging-month-summary" }, im = {
	key: 0,
	class: "tou-charging-error",
	role: "alert"
}, am = {
	key: 1,
	class: "tou-charging-error",
	role: "alert"
}, om = {
	key: 2,
	role: "status",
	"aria-live": "polite"
}, sm = {
	key: 1,
	class: "tou-charging-editor"
}, cm = ["aria-label", "aria-busy"], lm = [
	"data-method",
	"aria-pressed",
	"disabled",
	"onClick"
], um = ["aria-pressed", "disabled"], dm = ["aria-pressed", "disabled"], fm = {
	key: 1,
	class: "tou-charging-hint"
}, pm = { class: "tou-charging-limits" }, mm = /*#__PURE__*/ Co(/* @__PURE__ */ Gn({
	__name: "TimeOfUseChargingSettings",
	props: {
		editing: { type: Boolean },
		hass: { type: Object }
	},
	emits: ["apply"],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, a = /* @__PURE__ */ z(), o = Pn(ys), s = wp(o), c = /* @__PURE__ */ z(), l = /* @__PURE__ */ z(null), u = {
			use_efficiency: !1,
			efficiency_percent: 88,
			only_profitable: !1
		}, d = X(() => {
			let e = o?.tariff.value?.storage_charging ?? u;
			return !e.use_efficiency && e.only_profitable ? {
				...e,
				only_profitable: !1
			} : e;
		}), f = /* @__PURE__ */ z({ ...d.value }), p = /* @__PURE__ */ z(), m = /* @__PURE__ */ z(), h = /* @__PURE__ */ z(!1);
		function g() {
			p.value = void 0, h.value = !1, f.value = { ...d.value };
		}
		V(d, () => {
			p.value === void 0 && g();
		});
		function _() {
			p.value ??= o?.tariff.value?.revision, h.value = !1;
		}
		function v(e) {
			let t = e.target.checked;
			f.value.use_efficiency = t, t || (f.value.only_profitable = !1);
		}
		let y = X(() => s.pending.value || a.value?.pending || D.value?.pending || !1), b = X(() => s.pending.value || a.value?.pending || !1);
		async function x() {
			if (b.value) return !1;
			if (p.value !== void 0) {
				let e = { ...f.value };
				if (!(Number.isFinite(e.efficiency_percent) && e.efficiency_percent >= 1 && e.efficiency_percent <= 100)) {
					if (e.use_efficiency) return h.value = !0, m.value?.focus(), !1;
					e.efficiency_percent = d.value.efficiency_percent;
				}
				if (A.value === "fixed_time" && !s.validate(c.value?.value())) return c.value?.focus(), !1;
				let t = a.value?.prepare() ?? null;
				return t === null ? !1 : await s.configure(l.value ?? void 0, t, {
					revision: p.value,
					storage_charging: e
				}) ? (l.value = null, g(), !0) : (s.error.value === "conflict" && (p.value = o?.tariff.value?.revision), !1);
			}
			if (A.value === "all_low_tariffs") {
				if (!j.value) return !1;
				let e = a.value?.prepare() ?? null;
				return e === null || (k.value !== "all_low_tariffs" || Object.keys(e).length) && !await s.configure("all_low_tariffs", e) ? !1 : (l.value = null, !0);
			}
			if (A.value === "fixed_time") {
				if (!s.validate(c.value?.value())) return c.value?.focus(), !1;
				let e = a.value?.prepare() ?? null;
				return e !== null && s.submit(e);
			}
			return await a.value?.submit() ?? !0;
		}
		function S() {
			return b.value || !s.reset() || a.value?.reset() === !1 ? !1 : (l.value = null, g(), !0);
		}
		t({
			submit: x,
			reset: S,
			pending: b
		});
		let C = X(() => o?.language.value === "de"), w = `sax-tou-method-${Kn()}`, T = /* @__PURE__ */ z(r.editing);
		V(() => r.editing, (e) => {
			e && (T.value = !0);
		});
		let E = X(() => C.value ? {
			saved: "Ladeart",
			start: "Start nur unter",
			startAtZero: "Start bei",
			mode: "Ladeart",
			fixed: "Festes Netzladeziel",
			fixed_time: "Ab fester Uhrzeit",
			all_low_tariffs: "In allen Niedrigtarifen",
			bridge: "Nur Bedarf bis Solarstrom",
			target: "Netzladeziel",
			fixedTarget: "Netzladeziel (%)",
			bridgeTarget: "Maximales Netzladeziel (%)",
			minimumEnergy: "Mindestlademenge",
			noMinimum: "Keine",
			minimumHint: "0 kWh für reine Bedarfsladung oder mindestens 0,5 kWh.",
			socBuffer: "SOC-Puffer",
			bufferHint: "Akkustand, der bis zum PV-Start möglichst erhalten bleiben soll.",
			pvRequired: "PV-Prognose fehlt · unter „Preise & Zeiten“ ergänzen.",
			months: "Aktive Monate",
			allYear: "Ganzjährig",
			noMonths: "Keine ausgewählt · Automatische Netzladung ganzjährig inaktiv",
			unknownMonths: "Monatsauswahl nicht vollständig bekannt",
			threshold: "Ladestart unter (%)",
			maxSoc: "Max SOC",
			global: "Max SOC (%)",
			unavailable: "Ladeart nicht verfügbar.",
			valueUnavailable: "Nicht verfügbar",
			readonly: "Keine Berechtigung zum Ändern der Ladeart.",
			disconnected: "Keine Verbindung zu Home Assistant.",
			pending: "Ladeart wird übernommen …",
			failed: "Die Änderung ist fehlgeschlagen. Dein Entwurf bleibt erhalten.",
			conflict: "Der Tarif wurde inzwischen geändert. Dein Entwurf bleibt erhalten."
		} : {
			saved: "Charging method",
			start: "Start only below",
			startAtZero: "Start at",
			mode: "Charging method",
			fixed: "Fixed grid charge target",
			fixed_time: "Start at a fixed time",
			all_low_tariffs: "In all low-tariff windows",
			bridge: "Only what is needed until solar power",
			target: "Grid charge target",
			fixedTarget: "Grid charge target (%)",
			bridgeTarget: "Maximum grid charge target (%)",
			minimumEnergy: "Minimum charging energy",
			noMinimum: "None",
			minimumHint: "Enter 0 kWh to charge according to need, or at least 0.5 kWh.",
			socBuffer: "SOC buffer",
			bufferHint: "Battery level to preserve until solar production starts.",
			pvRequired: "Solar forecast missing · add it under Prices & times.",
			months: "Active months",
			allYear: "All year",
			noMonths: "None selected · Automatic grid charging inactive all year",
			unknownMonths: "Month selection is not fully known",
			threshold: "Start threshold (%)",
			maxSoc: "Max SOC",
			global: "Max SOC (%)",
			unavailable: "Charging method unavailable.",
			valueUnavailable: "Unavailable",
			readonly: "You do not have permission to change the charging method.",
			disconnected: "Disconnected from Home Assistant.",
			pending: "Applying charging method …",
			failed: "The change failed. Your draft is preserved.",
			conflict: "The tariff has changed elsewhere. Your draft is preserved."
		}), D = X(() => o?.entity("switch", "bridge_charge_enabled")), O = ["fixed", "bridge"], k = X(() => s.active.value && o?.connected.value ? "fixed_time" : o?.connected.value && o.tariff.value?.all_low_tariffs_enabled === !0 ? "all_low_tariffs" : D.value?.available ? D.value.state?.state === "off" ? "fixed" : D.value.state?.state === "on" ? "bridge" : null : null), A = X(() => l.value ?? (s.selected.value ? "fixed_time" : k.value)), j = X(() => {
			let e = o?.tariff.value;
			return s.canConfigure.value && e?.tariff_type === "time_of_use" && e.base_price_ct_kwh != null && e.feed_in_price_ct_kwh != null;
		}), M = X(() => !D.value?.canControl || y.value || k.value === null), ee = X(() => s.pending.value || D.value?.pending ? E.value.pending : o?.connected.value ? k.value ? D.value?.metadata.can_control ? "" : E.value.readonly : E.value.unavailable : E.value.disconnected), N = X(() => o?.entity("number", "timed_charge_max_soc")), te = X(() => o?.entity("number", "timed_charge_min_soc")), ne = X(() => o?.entity("number", "max_soc")), P = X(() => o?.entity("number", "bridge_charge_min_energy_kwh")), re = X(() => o?.entity("number", "bridge_charge_soc_buffer")), ie = X(() => [
			...A.value === "fixed" ? [{
				key: "timed_charge_min_soc",
				label: E.value.threshold
			}] : [],
			...A.value ? [{
				key: "timed_charge_max_soc",
				label: A.value === "bridge" ? E.value.bridgeTarget : E.value.fixedTarget
			}] : [],
			{
				key: "max_soc",
				label: E.value.global
			},
			...A.value === "bridge" ? [{
				key: "bridge_charge_min_energy_kwh",
				label: `${E.value.minimumEnergy} (kWh)`,
				hint: E.value.minimumHint
			}, {
				key: "bridge_charge_soc_buffer",
				label: `${E.value.socBuffer} (%)`,
				hint: E.value.bufferHint
			}] : []
		]), ae = X(() => k.value === "bridge" ? E.value.bridgeTarget.replace(" (%)", "") : E.value.target), oe = X(() => N.value?.available ? N.value.displayValue : E.value.valueUnavailable), se = X(() => !!o?.tariff.value?.profiles?.time_of_use.pv_sensor), { monthKeys: ce, monthSummary: F } = yp(o);
		async function le(e) {
			if (!M.value) {
				if (p.value !== void 0) {
					s.reset() && (l.value = e);
					return;
				}
				if (k.value === e) {
					s.reset() && (l.value = null);
					return;
				}
				k.value === "all_low_tariffs" ? await s.configure(e) && (l.value = null) : (l.value = null, await s.leave(e, () => o.perform("switch", "bridge_charge_enabled", e === "bridge")));
			}
		}
		function ue() {
			!M.value && s.canConfigure.value && (l.value = null, s.choose());
		}
		function de() {
			!M.value && j.value && s.reset() && (l.value = "all_low_tariffs");
		}
		return (t, n) => (W(), G("div", Wp, [
			e.editing ? (W(), G("fieldset", {
				key: 0,
				class: "tou-storage-settings",
				disabled: !B(s).canConfigure.value || y.value,
				onInput: _,
				onChange: _
			}, [
				K("legend", null, L(C.value ? "Speicherverluste" : "Storage losses"), 1),
				K("label", null, [K("input", {
					type: "checkbox",
					checked: f.value.use_efficiency,
					onChange: v
				}, null, 40, Kp), J(L(C.value ? "Speicherwirkungsgrad berücksichtigen" : "Use storage efficiency"), 1)]),
				f.value.use_efficiency ? (W(), G("label", qp, [J(L(C.value ? "Wirkungsgrad des Speichers (%)" : "Storage efficiency (%)") + " ", 1), jn(K("input", {
					type: "number",
					ref_key: "efficiencyInput",
					ref: m,
					"onUpdate:modelValue": n[0] ||= (e) => f.value.efficiency_percent = e,
					min: "1",
					max: "100",
					step: "any",
					"aria-invalid": h.value || void 0,
					onKeydown: n[1] ||= fo(lo((e) => i("apply"), ["prevent"]), ["enter"])
				}, null, 40, Jp), [[
					Qa,
					f.value.efficiency_percent,
					void 0,
					{ number: !0 }
				]])])) : Y("", !0),
				h.value ? (W(), G("p", Yp, L(C.value ? "Bitte einen Wirkungsgrad zwischen 1 und 100 % eingeben." : "Enter an efficiency between 1 and 100%."), 1)) : Y("", !0),
				K("label", null, [jn(K("input", {
					type: "checkbox",
					disabled: !f.value.use_efficiency,
					"onUpdate:modelValue": n[2] ||= (e) => f.value.only_profitable = e
				}, null, 8, Xp), [[$a, f.value.only_profitable]]), J(L(C.value ? "Nur wenn rentabel" : "Only when profitable"), 1)])
			], 40, Gp)) : Y("", !0),
			K("div", Zp, [
				K("dl", Qp, [K("div", null, [K("dt", null, L(E.value.saved), 1), K("dd", null, L(k.value ? E.value[k.value] : E.value.unavailable), 1)])]),
				k.value ? (W(), G("div", {
					key: 0,
					class: I(["electricity-targets tou-charging-soc-row", { "tou-charging-soc-row--bridge": k.value !== "fixed" }])
				}, [
					k.value === "fixed" ? (W(), G("div", $p, [K("span", null, L(B(Q)(te.value?.state?.state) === 0 ? E.value.startAtZero : E.value.start), 1), K("strong", null, L(te.value?.available ? te.value.displayValue : E.value.valueUnavailable), 1)])) : Y("", !0),
					K("div", em, [K("span", null, L(ae.value), 1), K("strong", null, L(oe.value), 1)]),
					K("div", tm, [K("span", null, L(E.value.maxSoc), 1), K("strong", null, L(ne.value?.available ? ne.value.displayValue : E.value.valueUnavailable), 1)])
				], 2)) : Y("", !0),
				k.value === "bridge" ? (W(), G("dl", nm, [K("div", null, [K("dt", null, L(E.value.minimumEnergy), 1), K("dd", null, L(P.value?.available ? B(Q)(P.value.state?.state) === 0 ? E.value.noMinimum : P.value.displayValue : E.value.valueUnavailable), 1)]), K("div", null, [K("dt", null, L(E.value.socBuffer), 1), K("dd", null, L(re.value?.available ? re.value.displayValue : E.value.valueUnavailable), 1)])])) : Y("", !0),
				K("dl", rm, [K("div", null, [K("dt", null, L(E.value.months), 1), K("dd", null, L(B(F)), 1)])])
			]),
			K("div", {
				id: w,
				class: "tou-charging-feedback"
			}, [
				B(s).error.value && A.value !== "fixed_time" ? (W(), G("p", im, L(B(s).error.value === "conflict" ? E.value.conflict : E.value.failed), 1)) : Y("", !0),
				e.editing && D.value?.error ? (W(), G("p", am, L(D.value.error), 1)) : Y("", !0),
				ee.value && (e.editing || !D.value?.pending) ? (W(), G("p", om, L(ee.value), 1)) : Y("", !0)
			]),
			T.value ? jn((W(), G("div", sm, [
				K("h3", null, L(E.value.mode), 1),
				K("div", {
					class: "tou-charging-methods",
					role: "group",
					"aria-label": E.value.mode,
					"aria-describedby": w,
					"aria-busy": y.value
				}, [
					(W(), G(U, null, H(O, (e) => K("button", {
						key: e,
						type: "button",
						"data-method": e,
						"aria-pressed": A.value === e,
						disabled: M.value,
						onClick: (t) => le(e)
					}, [K("strong", null, L(E.value[e]), 1)], 8, lm)), 64)),
					K("button", {
						type: "button",
						"data-method": "fixed_time",
						"aria-pressed": A.value === "fixed_time",
						disabled: M.value || !B(s).canConfigure.value,
						onClick: ue
					}, [K("strong", null, L(E.value.fixed_time), 1)], 8, um),
					K("button", {
						type: "button",
						"data-method": "all_low_tariffs",
						"aria-pressed": A.value === "all_low_tariffs",
						disabled: M.value || !j.value,
						onClick: de
					}, [K("strong", null, L(E.value.all_low_tariffs), 1)], 8, dm)
				], 8, cm),
				A.value === "fixed_time" ? (W(), yi(Cp, {
					key: 0,
					ref_key: "timeInput",
					ref: c,
					"model-value": B(s).start.value,
					disabled: M.value || !B(s).canConfigure.value,
					error: B(s).error.value,
					"onUpdate:modelValue": B(s).edit,
					onApply: n[3] ||= (e) => i("apply")
				}, null, 8, [
					"model-value",
					"disabled",
					"error",
					"onUpdate:modelValue"
				])) : Y("", !0),
				A.value === "bridge" && !se.value ? (W(), G("p", fm, L(E.value.pvRequired), 1)) : Y("", !0),
				K("div", pm, [q(vp, {
					ref_key: "numbers",
					ref: a,
					fields: ie.value,
					"soc-threshold-applies": A.value === "fixed",
					disabled: B(s).pending.value,
					onApply: n[4] ||= (e) => i("apply")
				}, null, 8, [
					"fields",
					"soc-threshold-applies",
					"disabled"
				])]),
				K("h3", null, L(E.value.months), 1),
				q(su, {
					"entity-keys": B(ce),
					"always-expanded": ""
				}, null, 8, ["entity-keys"])
			], 512)), [[fa, e.editing]]) : Y("", !0)
		]));
	}
}), [["styles", [".tou-storage-settings{border:0;margin:8px 0 16px;padding:0}.tou-storage-settings legend{font-weight:600}.tou-storage-settings label{align-items:center;gap:8px;min-height:44px;display:flex}.tou-storage-settings input[type=number]{width:6em;font:inherit;padding:6px}.tou-charging-settings{min-width:0}.tou-charging-settings .tou-charging-soc-row{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.tou-charging-settings .tou-charging-soc-row--bridge{grid-template-columns:repeat(2,minmax(0,1fr))}.tou-charging-soc-row>.electricity-target{padding:8px}.tou-charging-soc-row>.electricity-target>strong{margin-top:auto;font-size:clamp(18px,4cqi,24px)}.tou-charging-limits .entity-control{box-shadow:none;background:0 0;border:0;border-radius:0;padding:12px 0}.tou-charging-summary,.tou-charging-threshold,.tou-charging-month-summary{overflow-wrap:anywhere;line-height:1.5}.tou-charging-hint{color:var(--secondary-text-color,#666);font-size:14px;line-height:1.6}.tou-charging-error{color:var(--error-color,#b00020)}.tou-charging-methods{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:16px 0;display:grid}.tou-charging-methods button{border:1px solid var(--divider-color,#ddd);background:var(--card-background-color,#fff);min-width:0;min-height:44px;color:var(--primary-text-color,#212121);text-align:left;font:inherit;cursor:pointer;border-radius:8px;padding:12px}.tou-charging-methods button[aria-pressed=true]{border:2px solid var(--primary-color,#03a9f4);background:var(--secondary-background-color,#f5f5f5);padding:11px}.tou-charging-methods strong{line-height:1.5;display:block}.tou-charging-methods button:disabled{opacity:.55;cursor:not-allowed}.tou-charging-methods button:focus-visible{outline:3px solid var(--primary-color,#03a9f4);outline-offset:3px}@media (max-width:700px){.tou-charging-methods{grid-template-columns:minmax(0,1fr)}}@container sax-content (width<=360px){.tou-charging-soc-row>.electricity-target{-webkit-hyphens:auto;hyphens:auto;padding-inline:6px}.tou-charging-settings:lang(de) .tou-charging-soc-row:not(.tou-charging-soc-row--bridge){grid-template-columns:minmax(0,1fr) minmax(0,1.2fr) minmax(0,.9fr)}}"]]]), hm = { class: "electricity-tariff-view" }, gm = { class: "sax-card electricity-card electricity-tariff-bar" }, _m = { class: "electricity-tariff-bar__row" }, vm = { class: "electricity-active" }, ym = ["href"], bm = ["disabled", "aria-expanded"], xm = ["aria-busy"], Sm = ["disabled"], Cm = { class: "electricity-sr-only" }, wm = ["value"], Tm = {
	key: 0,
	role: "status"
}, Em = ["disabled"], Dm = ["disabled"], Om = {
	key: 1,
	class: "electricity-operation-status",
	role: "status",
	"aria-live": "polite"
}, km = {
	key: 2,
	role: "alert",
	class: "electricity-error"
}, Am = ["disabled"], jm = {
	key: 4,
	role: "status"
}, Mm = {
	key: 5,
	role: "status"
}, Nm = {
	key: 6,
	role: "status"
}, Pm = {
	key: 0,
	class: "electricity-columns"
}, Fm = ["aria-label"], Im = { class: "electricity-current" }, Lm = { class: "electricity-muted" }, Rm = { class: "electricity-current-price" }, zm = { key: 0 }, Bm = ["aria-busy"], Vm = { class: "card-heading" }, Hm = ["disabled", "aria-expanded"], Um = ["disabled"], Wm = { class: "electricity-current" }, Gm = { class: "electricity-muted" }, Km = { class: "electricity-current-price" }, qm = { key: 0 }, Jm = { class: "electricity-price-summary electricity-summary-rows" }, Ym = ["aria-busy"], Xm = ["id"], Zm = ["disabled"], Qm = { class: "electricity-muted" }, $m = { class: "electricity-fields" }, eh = ["aria-invalid", "aria-describedby"], th = { class: "electricity-muted" }, nh = { class: "electricity-muted" }, rh = { class: "electricity-fields" }, ih = { class: "electricity-muted" }, ah = {
	key: 0,
	class: "electricity-muted electricity-additional-settings"
}, oh = { class: "electricity-price-advanced" }, sh = { class: "electricity-fields" }, ch = ["aria-invalid", "aria-describedby"], lh = ["aria-invalid", "aria-describedby"], uh = ["value"], dh = { class: "electricity-muted" }, fh = { class: "electricity-muted" }, ph = { class: "electricity-fields" }, mh = ["aria-invalid", "aria-describedby"], hh = { class: "electricity-muted" }, gh = ["disabled"], _h = ["disabled"], vh = { class: "electricity-price-details" }, yh = ["aria-label"], bh = ["aria-pressed", "onClick"], xh = { class: "electricity-day" }, Sh = { key: 0 }, Ch = {
	key: 1,
	class: "sax-card electricity-card electricity-charging"
}, wh = { class: "card-heading" }, Th = [
	"disabled",
	"aria-busy",
	"aria-expanded"
], Eh = ["disabled"], Dh = {
	key: 0,
	class: "electricity-activation"
}, Oh = ["aria-busy"], kh = [
	"checked",
	"aria-describedby",
	"disabled"
], Ah = {
	id: "electricity-master-status",
	class: "electricity-master-status",
	role: "status",
	"aria-live": "polite"
}, jh = {
	key: 0,
	id: "electricity-activation-error",
	class: "electricity-error",
	role: "alert"
}, Mh = ["disabled"], Nh = {
	key: 2,
	class: "electricity-muted"
}, Ph = {
	key: 3,
	class: "electricity-muted"
}, Fh = {
	key: 4,
	class: "electricity-muted"
}, Ih = { key: 5 }, Lh = {
	key: 3,
	class: "electricity-charging-feedback"
}, Rh = {
	key: 0,
	class: "electricity-error",
	role: "alert"
}, zh = {
	key: 1,
	role: "status",
	"aria-live": "polite"
}, Bh = {
	key: 4,
	class: "electricity-charging-editor"
}, Vh = ["disabled"], Hh = ["disabled"], Uh = {
	key: 0,
	role: "status",
	"aria-live": "polite"
}, Wh = {
	key: 5,
	class: "electricity-charge-status"
}, Gh = ["aria-label"], Kh = { key: 0 }, qh = {
	key: 1,
	class: "electricity-summary-rows electricity-pv-summary"
}, Jh = {
	class: "electricity-dynamic-status",
	role: "status"
}, Yh = {
	key: 1,
	class: "electricity-planned-pv"
}, Xh = {
	key: 2,
	class: "sax-card electricity-card"
}, Zh = { class: "card-heading" }, Qh = {
	key: 3,
	class: "sax-card electricity-card electricity-pause"
}, $h = { class: "card-heading" }, eg = {
	key: 1,
	class: "sax-card electricity-card"
}, tg = { class: "card-heading" }, ng = {
	type: "button",
	disabled: ""
}, rg = {
	key: 2,
	class: "electricity-footnote"
}, ig = /*#__PURE__*/ Co(/* @__PURE__ */ Gn({
	__name: "ElectricityTariffView",
	props: {
		hass: { type: Object },
		chargingOnly: { type: Boolean },
		basePath: { type: String }
	},
	emits: ["navigate"],
	setup(e) {
		let t = e, n = X(() => `${t.basePath ?? "/sax-power-vue"}/stromtarif`), r = Pn(ys), i = X(() => r?.language.value === "de"), a = X(() => i.value ? {
			active: "Aktiver Tarif",
			tou: "Zeitvariabel",
			dynamic: "Dynamisch",
			unset: "Noch nicht eingerichtet",
			change: "Tarif wechseln",
			apply: "Tarif übernehmen",
			cancel: "Abbrechen",
			save: "Übernehmen",
			done: "Übernehmen",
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
			allLowTariffs: "In allen Niedrigtarifen",
			timeOfUseRequired: "Diese Ladeweise ist bei einem zeitvariablen Tarif verfügbar.",
			pvSummary: "PV-Ertragsprognose",
			pvWaiting: "Warte auf Ertragswert …",
			pvReadError: "Ertragswert derzeit nicht abrufbar",
			noPv: "Nicht eingerichtet",
			gross: "Alle Preise brutto in ct/kWh.",
			activationOff: "Keine automatische Ladung aus dem Netz.",
			activationOn: "Lädt, sobald die Ladebedingungen erfüllt sind.",
			editFirst: "Beende die Bearbeitung, um die Automatik zu schalten.",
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
			done: "Apply",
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
			allLowTariffs: "In all low-tariff windows",
			timeOfUseRequired: "This charging method is available with a time-of-use tariff.",
			pvSummary: "Solar yield forecast",
			pvWaiting: "Waiting for yield data …",
			pvReadError: "Yield data currently unavailable",
			noPv: "Not configured",
			gross: "All prices include tax and use ct/kWh.",
			activationOff: "No automatic charging from the grid.",
			activationOn: "Charges when the configured conditions are met.",
			editFirst: "Finish editing before switching automatic charging.",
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
		}), o = /* @__PURE__ */ z(null);
		V(() => r?.tariff.value, (e) => {
			e && (o.value = e);
		}, { immediate: !0 });
		let s = X(() => r?.tariff.value ?? o.value), c = X(() => s.value?.tariff_type), l = X(() => s.value?.fixed_time_charging?.enabled === !0), u = X(() => c.value === "time_of_use" && s.value?.all_low_tariffs_enabled === !0), d = X(() => c.value === "time_of_use" || c.value === "dynamic"), f = X(() => r?.connected.value === !0 && r.ready.value), p = X(() => s.value?.can_configure === !0 && f.value), m = X(() => [
			["sensor", "grid_serving_pause_status"],
			["time", "grid_serving_start"],
			["time", "grid_serving_end"],
			["sensor", "grid_serving_forecast"],
			["number", "grid_serving_forecast_threshold"]
		].filter(([e, t]) => r?.entity(e, t))), h = X(() => c.value === "dynamic" ? a.value.dynamic : c.value === "time_of_use" ? a.value.tou : a.value.unset), g = X(() => r?.entity("switch", c.value === "dynamic" ? "price_charge_enabled" : "timed_charge_enabled")), _ = X(() => {
			if (!f.value || !r?.tariff.value) return null;
			let e = r.tariff.value.automation_enabled;
			if (e !== void 0) return e;
			let t = g.value?.available && g.value.state?.state;
			return t === "on" || t !== "off" && null;
		}), v = /* @__PURE__ */ z(null), y = /* @__PURE__ */ z(!1), b = /* @__PURE__ */ z("today"), x = /* @__PURE__ */ z(null), S = /* @__PURE__ */ z(null), C = /* @__PURE__ */ z(null), w = Kn(), T = /* @__PURE__ */ z(!1), E = /* @__PURE__ */ z(!1), D = /* @__PURE__ */ z(null), O = /* @__PURE__ */ z(null), k = /* @__PURE__ */ z(!1), A = /* @__PURE__ */ z(!1), j = /* @__PURE__ */ z(!1), M = /* @__PURE__ */ z("time_of_use"), ee = /* @__PURE__ */ z(""), N = /* @__PURE__ */ z(!1), te = /* @__PURE__ */ z(!1), ne = /* @__PURE__ */ z(!1), P = /* @__PURE__ */ z({
			feed_in_price_ct_kwh: null,
			price_sensor: null,
			price_attribute: null,
			price_unit: "auto",
			pv_sensor: null,
			pv_factor: 100
		}), re = /* @__PURE__ */ z(""), ie = /* @__PURE__ */ z(""), ae = /* @__PURE__ */ z(""), oe = /* @__PURE__ */ z(), se = /* @__PURE__ */ z(), ce = /* @__PURE__ */ z(), F = /* @__PURE__ */ z(), le = /* @__PURE__ */ z(!1), I = !1, ue = 0, de = 0;
		cr(() => {
			I = !0, ue++, window.clearInterval(je);
		});
		let fe = X(() => N.value || te.value || ne.value), pe = X(() => !t.chargingOnly || N.value || te.value || j.value), me = X(() => ps(f.value ? v.value?.current_price_ct_kwh : null, t.hass, 2)), he = X(() => v.value ? ms(`${v.value.date}T12:00:00Z`, t.hass, {
			dateStyle: "medium",
			timeZone: "UTC"
		}) : null), ge = X(() => {
			let e = c.value === "dynamic" ? s.value?.profiles?.dynamic.price_sensor : r?.entity("sensor", "economics_current_import_price")?.metadata.entity_id;
			return e ? t.hass?.states[e] : void 0;
		}), _e = X(() => r?.entity("sensor", "price_charge_status_text")), ve = X(() => _e.value?.available ? _e.value.state?.state : null), ye = X(() => {
			let e = r?.entity("select", "price_charge_strategy");
			return e?.available ? e.state?.state : null;
		}), R = X(() => {
			let e = i.value;
			if (ye.value === "off") return e ? "Als Ladeweise ist „Keine automatische Ladung“ ausgewählt." : "The charging method is set to “No automatic charging”.";
			switch (ve.value) {
				case "Aus":
				case "Ladeplanung wird aktualisiert": return ve.value === "Aus" && ![
					"smart",
					"relative",
					"absolute"
				].includes(ye.value ?? "") ? null : e ? "Warte auf den aktuellen Ladeplan." : "Waiting for the current charging plan.";
				case "Keine Preisdaten": return e ? "Für die Ladeplanung fehlen Strompreise." : "The charging plan needs electricity prices.";
				case "Akkustand nicht verfügbar": return e ? "Der aktuelle Akkustand fehlt. Die Netzladung wartet auf einen neuen Messwert." : "The current battery level is unavailable. Grid charging is waiting for a new reading.";
				case "Ladung vom Speicher nicht bestätigt": return e ? "Der Speicher hat den Ladeauftrag noch nicht bestätigt." : "The battery has yet to confirm the charging command.";
				case "Steuerbefehl vom Speicher nicht bestätigt": return e ? "Der Speicher hat den letzten Steuerbefehl noch nicht bestätigt." : "The battery has yet to confirm the last control command.";
				case "Warten auf Preisabfall": return e ? "Die Automatik wartet auf ein günstiges Ladefenster." : "Waiting for a low-price charging period.";
				case "Lade aus Netz": {
					let t = r?.entity("sensor", "price_charge_active_text");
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
		}), be = X(() => R.value !== null && ye.value !== "off" && ve.value !== "Aus" && ve.value !== "Ladeplanung wird aktualisiert"), xe = X(() => {
			let e = _e.value, n = e?.state?.attributes, r = s.value?.profiles?.dynamic.pv_sensor;
			if (!e?.available || !r || n?.pv_prognose_sensor !== r) return null;
			let i = Q(n.pv_prognose_kwh);
			return i !== null && i >= 0 ? ps(i, t.hass, 1) : null;
		}), Se = Array.from({ length: 12 }, (e, t) => `timed_charge_month_${t + 1}`), Ce = X(() => {
			let e = !l.value && !u.value && r?.entity("switch", "bridge_charge_enabled")?.state?.state === "on";
			return (c.value === "dynamic" ? [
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
				...Se.map((e) => ["switch", e])
			]).map(([e, t]) => r?.entity(e, t)).filter((e) => e && (e.pending || e.error));
		}), we = X(() => {
			let e = s.value?.profiles?.dynamic;
			return e ? [
				e.price_attribute ? `${a.value.attribute}: ${e.price_attribute}` : "",
				e.price_unit === "auto" ? "" : `${a.value.unit}: ${a.value.units[e.price_unit]}`,
				e.pv_factor === 100 ? "" : `${a.value.pvFactor}: ${e.pv_factor}`
			].filter(Boolean).join(" · ") : "";
		}), Te = X(() => {
			let e = s.value?.profiles?.dynamic.price_sensor;
			return e ? t.hass?.states[e]?.attributes.friendly_name ?? e : a.value.unset;
		}), Ee = X(() => ps(s.value?.profiles?.dynamic.feed_in_price_ct_kwh, t.hass, 2)), De = X(() => {
			let e = c.value === "dynamic" ? s.value?.profiles?.dynamic.pv_sensor : s.value?.profiles?.time_of_use.pv_sensor;
			if (!e) return a.value.noPv;
			if (!r?.connected.value) return a.value.pvReadError;
			let t = r?.entity("sensor", "charging_pv_forecast");
			return t?.state?.attributes.source_entity_id === e ? t.available ? t.displayValue : t.state?.attributes.reading_status === "error" ? a.value.pvReadError : a.value.pvWaiting : a.value.pvWaiting;
		});
		function Oe(e, t) {
			x.value = t, N.value && (C.value = e, vn(() => {
				if (I) return;
				let t = oe.value?.querySelector(`[name="dynamic_${e}"]`), n = t?.closest("details");
				n && (n.open = !0), t?.focus();
			}));
		}
		function ke(e, t = null) {
			if (I) return;
			S.value = t;
			let n = e && typeof e == "object" && "code" in e ? String(e.code) : "failed";
			T.value = n === "conflict", C.value = null;
			let r = {
				price_sensor_not_configured: ["price_sensor", a.value.missingPriceSensor],
				price_sensor_missing: ["price_sensor", a.value.priceSensorMissing],
				price_unit_unsupported: ["price_unit", a.value.unsupportedPriceUnit],
				pv_sensor_missing: ["pv_sensor", a.value.pvSensorMissing],
				invalid_price_attribute: ["price_attribute", a.value.invalidAttribute],
				invalid_feed_in_price: ["feed", re.value.trim() ? a.value.invalidFeed : a.value.missingFeed],
				invalid_pv_factor: ["pv_factor", a.value.invalidPvFactor]
			}[n];
			if (r) {
				Oe(...r);
				return;
			}
			x.value = n === "bridge_pv_start_required" ? a.value.bridgePvRequired : n === "conflict" ? a.value.conflict : n === "forbidden" ? a.value.readonly : n === "disconnected" ? a.value.disconnected : n === "invalid_tariff" || n === "invalid_format" ? a.value.invalid : a.value.failed;
		}
		async function Ae() {
			let e = ++ue;
			if (!r || !f.value || !d.value || !pe.value) {
				v.value = null, y.value = !1;
				return;
			}
			let t = c.value, n = s.value?.revision, i = b.value, a = Date.now(), o = (e) => e.tariff_type === t && e.revision === n && e.day === i;
			v.value && (!o(v.value) || a >= de) && (v.value = null), y.value = !0;
			try {
				let l = await r.loadTariffSeries(i);
				if (!I && e === ue && c.value === t && s.value?.revision === n && b.value === i) {
					let e = i === "today" ? l.end : l.start;
					de = a + (Date.parse(e) - Date.parse(l.now)), v.value = o(l) && Date.now() < de ? l : null;
				}
			} catch {
				!I && e === ue && (v.value = null);
			} finally {
				!I && e === ue && (y.value = !1);
			}
		}
		V([
			() => t.hass?.connection,
			ge,
			f,
			c,
			() => s.value?.revision,
			b,
			pe
		], ([e, t], [n, r]) => {
			let i = c.value === "dynamic" && (!t?.state || t.state === "unknown" || t.state === "unavailable");
			(e !== n || !t && r || i) && (v.value = null), Ae();
		}, { immediate: !0 }), V(c, (e, t) => {
			t && e !== t && fe.value && (N.value = !1, te.value = !1, ne.value = !1, x.value = null, C.value = null, T.value = !1, A.value = !0), b.value = "today", v.value = null;
		}), V(f, (e) => {
			e && r?.loadTariff().catch(ke);
		}, { immediate: !0 });
		let je = window.setInterval(() => {
			f.value && (Ae(), E.value || r?.loadTariff().catch(() => {}));
		}, 6e4), Me = X(() => {
			let e = s.value?.profiles?.[M.value];
			return !e || e.feed_in_price_ct_kwh === null ? !0 : "price_sensor" in e ? !e.price_sensor : e.base_price_ct_kwh === null;
		});
		function Ne() {
			A.value = !1, M.value = c.value === "dynamic" ? "dynamic" : "time_of_use", ee.value = s.value?.revision ?? "", j.value = !0, x.value = null, k.value = !1;
		}
		async function Pe() {
			if (r && p.value && !E.value) {
				E.value = !0, O.value = "applying", x.value = null;
				try {
					await r.configureTariff({
						revision: ee.value,
						tariff_type: M.value,
						...Me.value ? { automation_enabled: !1 } : {}
					}), I || (j.value = !1, k.value = !0);
				} catch (e) {
					ke(e);
				} finally {
					O.value = null, E.value = !1;
				}
			}
		}
		async function Fe(e) {
			let t = e.target, n = t.checked;
			if (t.checked = _.value === !0, r && p.value && d.value && !E.value) {
				E.value = !0, D.value = n, x.value = null, k.value = !1;
				try {
					await r.configureTariff({
						revision: s.value.revision,
						tariff_type: c.value,
						automation_enabled: n
					});
				} catch (e) {
					ke(e, "activation");
				} finally {
					D.value = null, E.value = !1;
				}
			}
		}
		async function Ie() {
			if (A.value = !1, r && !E.value) {
				E.value = !0, O.value = "loading", x.value = null, C.value = null, k.value = !1;
				try {
					let e = await r.loadTariff();
					if (I) return;
					if (!e.can_configure || e.tariff_type !== "dynamic" || !e.profiles) throw { code: "forbidden" };
					P.value = { ...e.profiles.dynamic }, re.value = P.value.feed_in_price_ct_kwh === null ? "" : String(P.value.feed_in_price_ct_kwh).replace(".", i.value ? "," : "."), ie.value = String(P.value.pv_factor), ae.value = e.revision, N.value = !0, T.value = !1;
				} catch (e) {
					ke(e);
				} finally {
					O.value = null, E.value = !1, await vn(), oe.value?.querySelector("select,input")?.focus();
				}
			}
		}
		function Le() {
			N.value = !1, x.value = null, C.value = null, T.value = !1, vn(() => se.value?.focus());
		}
		async function Re() {
			if (!r || E.value || T.value) return;
			if (C.value = null, !P.value.price_sensor) {
				Oe("price_sensor", a.value.missingPriceSensor);
				return;
			}
			if (!re.value.trim()) {
				Oe("feed", a.value.missingFeed);
				return;
			}
			let e = /^\d+(?:[.,]\d{1,2})?$/.test(re.value.trim()) ? Number(re.value.trim().replace(",", ".")) : NaN;
			if (!Number.isFinite(e) || e < 0 || e > 200) {
				Oe("feed", a.value.invalidFeed);
				return;
			}
			let t = Number(ie.value);
			if (String(ie.value).trim() === "" || !Number.isInteger(t) || t < 0 || t > 100) {
				Oe("pv_factor", a.value.invalidPvFactor);
				return;
			}
			E.value = !0, O.value = "saving", x.value = null;
			try {
				await r.configureTariff({
					revision: ae.value,
					tariff_type: "dynamic",
					profile: {
						...P.value,
						price_attribute: P.value.price_attribute?.trim() || null,
						feed_in_price_ct_kwh: e,
						pv_factor: t
					}
				}), I || (Le(), k.value = !0);
			} catch (e) {
				ke(e);
			} finally {
				O.value = null, E.value = !1;
			}
		}
		async function ze() {
			if (r && !E.value) {
				E.value = !0, O.value = "loading";
				try {
					await r.loadTariff(), I || (N.value = !1, j.value = !1, x.value = null, C.value = null, T.value = !1);
				} catch (e) {
					ke(e);
				} finally {
					O.value = null, E.value = !1;
				}
			}
		}
		function Be() {
			ne.value = !1, vn(() => ce.value?.focus());
		}
		function Ve() {
			le.value || F.value?.pending || F.value?.reset() !== !1 && Be();
		}
		async function He() {
			if (le.value || F.value?.pending) return;
			let e = F.value;
			if (e) {
				le.value = !0;
				try {
					await e.submit() && Be();
				} finally {
					le.value = !1;
				}
			}
		}
		return (t, o) => (W(), G("div", hm, [
			K("section", gm, [
				K("div", _m, [K("div", vm, [
					q(Z, {
						name: "tariff",
						class: "active-tariff-icon"
					}),
					K("span", null, L(a.value.active), 1),
					K("strong", null, L(h.value), 1),
					pe.value ? (W(), G("button", {
						key: 1,
						type: "button",
						disabled: !p.value || E.value || fe.value,
						"aria-expanded": j.value,
						onClick: Ne
					}, L(a.value.change), 9, bm)) : (W(), G("a", {
						key: 0,
						class: "section-link",
						href: n.value,
						onClick: o[0] ||= (e) => t.$emit("navigate", e, n.value)
					}, [J(L(i.value ? "Zum Stromtarif" : "View tariff"), 1), q(Z, { name: "next" })], 8, ym))
				])]),
				j.value ? (W(), G("form", {
					key: 0,
					class: "electricity-choice",
					"aria-busy": O.value === "applying",
					onSubmit: lo(Pe, ["prevent"])
				}, [
					K("fieldset", { disabled: E.value || !f.value }, [K("legend", Cm, L(a.value.active), 1), (W(), G(U, null, H(["time_of_use", "dynamic"], (e) => K("label", { key: e }, [jn(K("input", {
						"onUpdate:modelValue": o[1] ||= (e) => M.value = e,
						type: "radio",
						name: "electricity-tariff",
						value: e
					}, null, 8, wm), [[to, M.value]]), K("span", null, [K("strong", null, L(e === "time_of_use" ? a.value.tou : a.value.dynamic), 1), K("small", null, L(e === "time_of_use" ? a.value.touHint : a.value.dynamicHint), 1)])])), 64))], 8, Sm),
					K("p", null, L(a.value.chooseHint), 1),
					Me.value ? (W(), G("p", Tm, L(a.value.incomplete), 1)) : Y("", !0),
					q(qc, { class: "electricity-actions" }, {
						default: An(() => [K("button", {
							type: "submit",
							disabled: E.value || !f.value || T.value
						}, L(O.value === "applying" ? a.value.applying : a.value.apply), 9, Em), K("button", {
							type: "button",
							disabled: E.value,
							onClick: o[2] ||= (e) => {
								j.value = !1, x.value = null;
							}
						}, L(a.value.cancel), 9, Dm)]),
						_: 1
					})
				], 40, xm)) : Y("", !0),
				O.value ? (W(), G("p", Om, L(a.value[O.value]), 1)) : Y("", !0),
				x.value && !C.value && S.value !== "activation" ? (W(), G("p", km, L(x.value), 1)) : Y("", !0),
				T.value && S.value !== "activation" ? (W(), G("button", {
					key: 3,
					type: "button",
					disabled: E.value || !f.value,
					onClick: ze
				}, L(a.value.reload), 9, Am)) : Y("", !0),
				k.value ? (W(), G("p", jm, L(a.value.saved), 1)) : Y("", !0),
				A.value ? (W(), G("p", Mm, L(a.value.tariffChanged), 1)) : Y("", !0),
				!s.value && !x.value ? (W(), G("p", Nm, L(a.value.loading), 1)) : Y("", !0)
			]),
			d.value || !pe.value && s.value ? (W(), G("div", Pm, [
				pe.value ? (W(), G("section", {
					key: 0,
					class: "sax-card electricity-card electricity-price-card",
					"aria-label": a.value.prices
				}, [c.value === "time_of_use" ? (W(), yi(Uf, {
					key: 0,
					hass: e.hass,
					compact: "",
					onEditing: o[3] ||= (e) => te.value = e,
					onSaved: Ae
				}, {
					"current-price": An(() => [K("div", Im, [K("span", Lm, L(a.value.price) + " · " + L(a.value.current), 1), K("p", Rm, [J(L(me.value ?? a.value.unavailable), 1), me.value === null ? Y("", !0) : (W(), G("span", zm, " ct/kWh"))])])]),
					_: 1
				}, 8, ["hass"])) : c.value === "dynamic" ? (W(), G("section", {
					key: 1,
					class: "electricity-card electricity-prices",
					"aria-busy": O.value === "loading" || O.value === "saving"
				}, [
					K("header", null, [K("div", null, [K("h2", Vm, [q(Z, {
						name: "tariff",
						badge: ""
					}), J(L(a.value.prices), 1)])]), q(qc, null, {
						default: An(() => [K("button", {
							ref_key: "priceButton",
							ref: se,
							type: "button",
							disabled: E.value || !p.value || j.value || N.value && (!f.value || T.value),
							"aria-expanded": N.value,
							onClick: o[4] ||= (e) => N.value ? Re() : Ie()
						}, L(O.value === "loading" ? a.value.loading : O.value === "saving" ? a.value.saving : N.value ? a.value.save : a.value.edit), 9, Hm), N.value ? (W(), G("button", {
							key: 0,
							type: "button",
							disabled: E.value,
							onClick: Le
						}, L(a.value.cancel), 9, Um)) : Y("", !0)]),
						_: 1
					})]),
					K("div", Wm, [K("span", Gm, L(a.value.price) + " · " + L(a.value.current), 1), K("p", Km, [J(L(me.value ?? a.value.unavailable), 1), me.value === null ? Y("", !0) : (W(), G("span", qm, " ct/kWh"))])]),
					K("dl", Jm, [K("div", null, [K("dt", null, L(a.value.sourceSummary), 1), K("dd", null, L(Te.value), 1)]), K("div", null, [K("dt", null, L(a.value.feed), 1), K("dd", null, [J(L(Ee.value ?? a.value.unavailable), 1), Ee.value === null ? Y("", !0) : (W(), G(U, { key: 0 }, [J(" ct/kWh")], 64))])])]),
					N.value ? (W(), G("form", {
						key: 0,
						ref_key: "pricesEditor",
						ref: oe,
						class: "electricity-price-editor",
						"aria-busy": O.value === "saving",
						novalidate: "",
						onSubmit: lo(Re, ["prevent"])
					}, [
						x.value && C.value ? (W(), G("p", {
							key: 0,
							id: B(w),
							role: "alert",
							class: "electricity-error"
						}, L(x.value), 9, Xm)) : Y("", !0),
						K("fieldset", { disabled: E.value || !f.value }, [
							K("p", Qm, L(a.value.priceHint), 1),
							K("div", $m, [q(Iu, {
								modelValue: P.value.price_sensor,
								"onUpdate:modelValue": o[5] ||= (e) => P.value.price_sensor = e,
								hass: e.hass,
								label: a.value.source,
								name: "dynamic_price_sensor",
								invalid: C.value === "price_sensor",
								"described-by": C.value === "price_sensor" ? B(w) : void 0
							}, null, 8, [
								"modelValue",
								"hass",
								"label",
								"invalid",
								"described-by"
							]), K("label", null, [J(L(a.value.feed) + " (ct/kWh)", 1), jn(K("input", {
								"onUpdate:modelValue": o[6] ||= (e) => re.value = e,
								type: "text",
								inputmode: "decimal",
								name: "dynamic_feed",
								autocomplete: "off",
								required: "",
								"aria-invalid": C.value === "feed" || void 0,
								"aria-describedby": C.value === "feed" ? B(w) : void 0
							}, null, 8, eh), [[Qa, re.value]])])]),
							K("p", th, L(a.value.sourceHint), 1),
							K("p", nh, L(a.value.feedHint), 1),
							K("div", rh, [q(Iu, {
								modelValue: P.value.pv_sensor,
								"onUpdate:modelValue": o[7] ||= (e) => P.value.pv_sensor = e,
								hass: e.hass,
								label: a.value.pv,
								name: "dynamic_pv_sensor",
								invalid: C.value === "pv_sensor",
								"described-by": C.value === "pv_sensor" ? B(w) : void 0
							}, null, 8, [
								"modelValue",
								"hass",
								"label",
								"invalid",
								"described-by"
							])]),
							K("p", ih, L(a.value.pvHint), 1),
							we.value ? (W(), G("p", ah, L(a.value.customSettings) + ": " + L(we.value), 1)) : Y("", !0),
							K("details", oh, [
								K("summary", null, L(a.value.advanced), 1),
								K("h3", null, L(a.value.sourceSettings), 1),
								K("div", sh, [K("label", null, [J(L(a.value.attribute), 1), jn(K("input", {
									"onUpdate:modelValue": o[8] ||= (e) => P.value.price_attribute = e,
									name: "dynamic_price_attribute",
									type: "text",
									autocomplete: "off",
									"aria-invalid": C.value === "price_attribute" || void 0,
									"aria-describedby": C.value === "price_attribute" ? B(w) : void 0
								}, null, 8, ch), [[Qa, P.value.price_attribute]])]), K("label", null, [J(L(a.value.unit), 1), jn(K("select", {
									"onUpdate:modelValue": o[9] ||= (e) => P.value.price_unit = e,
									name: "dynamic_price_unit",
									"aria-invalid": C.value === "price_unit" || void 0,
									"aria-describedby": C.value === "price_unit" ? B(w) : void 0
								}, [(W(!0), G(U, null, H(a.value.units, (e, t) => (W(), G("option", {
									key: t,
									value: t
								}, L(e), 9, uh))), 128))], 8, lh), [[no, P.value.price_unit]])])]),
								K("p", dh, L(a.value.attributeHint), 1),
								K("p", fh, L(a.value.unitHint), 1),
								K("div", ph, [K("label", null, [J(L(a.value.pvFactor), 1), jn(K("input", {
									"onUpdate:modelValue": o[10] ||= (e) => ie.value = e,
									name: "dynamic_pv_factor",
									type: "number",
									min: "0",
									max: "100",
									step: "1",
									"aria-invalid": C.value === "pv_factor" || void 0,
									"aria-describedby": C.value === "pv_factor" ? B(w) : void 0
								}, null, 8, mh), [[Qa, ie.value]])])]),
								K("p", hh, L(a.value.pvFactorHint), 1)
							])
						], 8, Zm),
						q(qc, { class: "electricity-actions" }, {
							default: An(() => [K("button", {
								type: "submit",
								disabled: E.value || !f.value || T.value
							}, L(O.value === "saving" ? a.value.saving : a.value.save), 9, gh), K("button", {
								type: "button",
								disabled: E.value,
								onClick: Le
							}, L(a.value.cancel), 9, _h)]),
							_: 1
						})
					], 40, Ym)) : Y("", !0)
				], 8, Bm)) : Y("", !0), K("details", vh, [
					K("summary", null, L(a.value.chart), 1),
					c.value === "dynamic" ? (W(), G("div", {
						key: 0,
						class: "electricity-days",
						"aria-label": a.value.price
					}, [(W(), G(U, null, H(["today", "tomorrow"], (e) => K("button", {
						key: e,
						type: "button",
						"aria-pressed": b.value === e,
						onClick: (t) => b.value = e
					}, L(e === "today" ? a.value.today : a.value.tomorrow), 9, bh)), 64))], 8, yh)) : Y("", !0),
					K("p", xh, [J(L(b.value === "today" ? a.value.today : a.value.tomorrow), 1), he.value ? (W(), G("span", Sh, " · " + L(he.value), 1)) : Y("", !0)]),
					q(op, {
						series: v.value,
						hass: e.hass,
						loading: y.value
					}, null, 8, [
						"series",
						"hass",
						"loading"
					])
				])], 8, Fm)) : Y("", !0),
				d.value ? (W(), G("section", Ch, [
					K("header", null, [K("div", null, [K("h2", wh, [q(Z, {
						name: "plug",
						badge: ""
					}), J(L(a.value.charging), 1)])]), q(qc, null, {
						default: An(() => [K("button", {
							ref_key: "chargingButton",
							ref: ce,
							type: "button",
							disabled: j.value || le.value || F.value?.pending,
							"aria-busy": le.value,
							"aria-expanded": ne.value,
							onClick: o[11] ||= (e) => ne.value ? He() : ne.value = !0
						}, L(le.value ? a.value.saving : ne.value ? a.value.done : a.value.edit), 9, Th), ne.value ? (W(), G("button", {
							key: 0,
							type: "button",
							disabled: le.value || F.value?.pending,
							onClick: Ve
						}, L(a.value.cancel), 9, Eh)) : Y("", !0)]),
						_: 1
					})]),
					d.value ? (W(), G("section", Dh, [
						K("label", {
							class: "electricity-master",
							"aria-busy": D.value !== null
						}, [K("input", {
							type: "checkbox",
							role: "switch",
							checked: _.value === !0,
							"aria-describedby": x.value && S.value === "activation" ? "electricity-master-status electricity-activation-error" : "electricity-master-status",
							disabled: !p.value || E.value || _.value === null || j.value || fe.value,
							onChange: Fe
						}, null, 40, kh), J(L(a.value.automatic), 1)], 8, Oh),
						K("p", Ah, L(D.value === null ? "" : D.value ? a.value.turningOn : a.value.turningOff), 1),
						x.value && S.value === "activation" ? (W(), G("p", jh, L(x.value), 1)) : Y("", !0),
						T.value && S.value === "activation" ? (W(), G("button", {
							key: 1,
							type: "button",
							disabled: E.value || !f.value,
							onClick: ze
						}, L(a.value.reload), 9, Mh)) : Y("", !0),
						f.value ? p.value ? fe.value || j.value ? (W(), G("p", Fh, L(a.value.editFirst), 1)) : (W(), G("p", Ih, L(_.value === null ? a.value.unavailable : _.value ? a.value.activationOn : a.value.activationOff), 1)) : (W(), G("p", Ph, L(a.value.readonly), 1)) : (W(), G("p", Nh, L(a.value.disconnected), 1))
					])) : Y("", !0),
					c.value === "dynamic" ? (W(), yi(Up, {
						key: 1,
						ref_key: "chargingSettings",
						ref: F,
						editing: ne.value,
						onApply: He
					}, null, 8, ["editing"])) : Y("", !0),
					c.value === "time_of_use" ? (W(), yi(mm, {
						key: 2,
						ref_key: "chargingSettings",
						ref: F,
						editing: ne.value,
						hass: e.hass,
						onApply: He
					}, null, 8, ["editing", "hass"])) : Y("", !0),
					ne.value ? Y("", !0) : (W(), G("div", Lh, [(W(!0), G(U, null, H(Ce.value, (e) => (W(), G(U, { key: e?.metadata.entity_id }, [e?.error ? (W(), G("p", Rh, L(e.name) + ": " + L(e.error), 1)) : e?.pending ? (W(), G("p", zh, L(e.name) + ": " + L(a.value.entityPending), 1)) : Y("", !0)], 64))), 128))])),
					ne.value ? (W(), G("div", Bh, [q(qc, {
						class: "electricity-actions",
						"aria-busy": le.value
					}, {
						default: An(() => [K("button", {
							type: "button",
							disabled: j.value || le.value || F.value?.pending,
							onClick: He
						}, L(le.value ? a.value.saving : a.value.done), 9, Vh), K("button", {
							type: "button",
							disabled: le.value || F.value?.pending,
							onClick: Ve
						}, L(a.value.cancel), 9, Hh)]),
						_: 1
					}, 8, ["aria-busy"]), le.value ? (W(), G("p", Uh, L(a.value.entityPending), 1)) : Y("", !0)])) : Y("", !0),
					l.value && _.value ? (W(), G("div", Wh, [q(Nl, {
						domain: "sensor",
						"entity-key": "timed_charge_active_text"
					})])) : Y("", !0),
					d.value ? (W(), G("section", {
						key: 6,
						class: "electricity-plan",
						"aria-label": a.value.details
					}, [
						_.value && c.value === "dynamic" && !l.value ? (W(), G("h3", Kh, [q(Z, {
							name: "clock",
							class: "heading-icon"
						}), J(L(a.value.details), 1)])) : Y("", !0),
						l.value ? Y("", !0) : (W(), G("dl", qh, [K("div", null, [K("dt", null, L(a.value.pvSummary), 1), K("dd", null, L(De.value), 1)])])),
						_.value !== !0 || c.value === "time_of_use" || l.value ? (W(), yi(bd, {
							key: 2,
							hass: e.hass,
							automatic: _.value
						}, null, 8, ["hass", "automatic"])) : (W(), G(U, { key: 3 }, [
							K("p", Jh, L(R.value ?? (i.value ? "Der aktuelle Ladestatus ist unbekannt." : "The current charging status is unknown.")), 1),
							be.value && B(r)?.entity("sensor", "price_charge_next_start")?.available ? (W(), yi(Nl, {
								key: 0,
								domain: "sensor",
								"entity-key": "price_charge_next_start"
							})) : Y("", !0),
							be.value && xe.value !== null ? (W(), G("p", Yh, [J(L(a.value.plannedPv) + ": ", 1), K("strong", null, L(xe.value) + " kWh", 1)])) : Y("", !0)
						], 64))
					], 8, Gh)) : Y("", !0)
				])) : (W(), G("section", Xh, [K("h2", Zh, [q(Z, {
					name: "plug",
					badge: ""
				}), J(L(a.value.charging), 1)]), K("p", null, L(i.value ? "Wähle unter „Tarif“ zuerst einen zeitvariablen oder dynamischen Stromtarif für die automatische Netzladung." : "Choose a time-of-use or dynamic tariff under Tariff to set up automatic grid charging."), 1)])),
				!pe.value && m.value.length ? (W(), G("section", Qh, [K("h2", $h, [q(Z, {
					name: "sun",
					badge: ""
				}), J(L(i.value ? "Ladepause" : "Charging pause"), 1)]), (W(!0), G(U, null, H(m.value, ([e, t]) => (W(), yi(Nl, {
					key: t,
					domain: e,
					"entity-key": t
				}, null, 8, ["domain", "entity-key"]))), 128))])) : Y("", !0)
			])) : s.value ? (W(), G("section", eg, [K("header", null, [K("h2", tg, [q(Z, {
				name: "plug",
				badge: ""
			}), J(L(a.value.charging), 1)]), K("button", ng, L(a.value.allLowTariffs), 1)]), K("p", null, L(a.value.timeOfUseRequired), 1)])) : Y("", !0),
			d.value && pe.value ? (W(), G("p", rg, L(a.value.gross), 1)) : Y("", !0)
		]));
	}
}), [["styles", [".electricity-pause{align-content:start;gap:18px;display:grid}.electricity-pause h2{border-bottom:1px solid var(--divider-color,#ddd);padding-bottom:12px}.active-tariff-icon{color:var(--sax-muted)}.electricity-pause .entity-value{border-bottom:1px solid var(--divider-color,#ddd);padding-bottom:14px}.electricity-pause .entity-value:last-child{border:0;padding:0}.electricity-tariff-view{gap:16px;min-width:0;margin-top:12px;display:grid}.electricity-card{min-width:0;padding:16px 18px}.electricity-card h2{margin:0;font-size:18px}.electricity-card h3{margin:20px 0 10px;font-size:16px}.electricity-card p{margin:10px 0 0;line-height:1.6}.electricity-card button{font:inherit;cursor:pointer;border:1px solid var(--divider-color,#ddd);min-height:44px;color:var(--primary-color,#03a9f4);background:0 0;border-radius:7px;padding:8px 12px}.electricity-card button:disabled{opacity:.5;cursor:default}.electricity-card header,.electricity-tariff-bar__row{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;display:flex}.electricity-card header>.editor-actions{white-space:nowrap;flex-shrink:0}.electricity-active{flex-wrap:wrap;align-items:center;gap:10px;display:flex}.electricity-active>span,.electricity-muted{color:var(--secondary-text-color,#666)}.electricity-master{cursor:pointer;align-items:center;gap:10px;min-height:44px;display:flex}.electricity-master-status:empty{display:none}.electricity-master-status{border-left:3px solid var(--primary-color,#03a9f4);background:var(--secondary-background-color,#f5f5f5);padding:10px 14px;font-weight:500}.electricity-activation .electricity-master{margin-top:0;font-weight:600}.electricity-price-details{margin-top:16px}.electricity-master[aria-busy=true]{cursor:progress}.electricity-master input{width:22px;height:22px;accent-color:var(--primary-color,#03a9f4);flex-shrink:0}.electricity-choice{border-top:1px solid var(--divider-color,#ddd);margin-top:16px;padding-top:16px}.electricity-choice fieldset{border:0;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;min-width:0;padding:0;display:grid}.electricity-choice fieldset>label{border:1px solid var(--divider-color,#ddd);cursor:pointer;border-radius:8px;gap:12px;padding:14px;display:flex}.electricity-choice input{accent-color:var(--primary-color,#03a9f4);flex-shrink:0;width:20px;height:20px}.electricity-choice strong,.electricity-choice small{display:block}.electricity-choice small{color:var(--secondary-text-color,#666);margin-top:5px;font-size:14px}.electricity-actions{margin-top:16px}.electricity-current-price{font-size:32px;font-weight:500;line-height:1.1!important}.electricity-current-price span{font-size:16px;font-weight:400}.electricity-days{gap:6px;margin-top:12px;display:flex}.electricity-days [aria-pressed=true]{background:var(--secondary-background-color,#eee);border-color:var(--primary-color,#03a9f4)}.electricity-day{margin:20px 0!important}.electricity-error{color:var(--error-color,#db4437)}.electricity-price-editor [aria-invalid=true]{border-color:var(--error-color,#db4437);outline:1px solid var(--error-color,#db4437)}.electricity-fields{grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin-top:16px;display:grid}.electricity-fields>label{flex-direction:column;gap:6px;min-width:0;font-size:14px;display:flex}.electricity-fields input,.electricity-fields select{width:100%;min-width:0;min-height:44px;font:inherit;color:var(--primary-text-color,#222);background:var(--card-background-color,#fff);border:1px solid var(--divider-color,#ccc);border-radius:6px;padding:10px}.electricity-price-editor fieldset{border:0;min-width:0;margin:0;padding:0}.electricity-price-advanced{border-top:1px solid var(--divider-color,#ddd);margin-top:16px;padding-top:12px}.electricity-price-advanced>summary{cursor:pointer;align-content:center;min-height:44px}.dynamic-charging-settings .entity-control,.electricity-charging-editor .entity-control{margin-top:12px}.electricity-price-details>summary{cursor:pointer;align-content:center;min-height:44px;font-size:14px;font-weight:500;display:list-item}.electricity-plan>.charge-plan{background:var(--sax-surface,var(--card-background-color,#fff));box-shadow:none;border:0;padding:16px 0 0}.electricity-sr-only{clip-path:inset(50%);width:1px;height:1px;position:absolute;overflow:hidden}@media (max-width:700px){.electricity-tariff-bar__row{flex-direction:column;align-items:flex-start}.electricity-fields,.electricity-choice fieldset{grid-template-columns:minmax(0,1fr)}.electricity-card{padding:16px}.electricity-card header{gap:10px}.electricity-current-price{font-size:28px}}.electricity-columns{align-items:start;gap:16px;min-width:0;display:grid}.electricity-card.electricity-tariff-bar{padding:10px 18px}.electricity-active{flex:1;width:100%}.electricity-active>:is(a,button){margin-left:auto}.electricity-tariff-bar__row{align-items:stretch}.electricity-active .section-link{font-size:14px}.electricity-active>strong{color:var(--primary-text-color,#212121)}.electricity-price-card{container:sax-tariff-prices/inline-size}.electricity-card.electricity-prices{border:0;border-radius:0;padding:0}.electricity-prices>header,.electricity-charging>header{border-bottom:1px solid var(--divider-color,#ddd);margin-bottom:14px;padding-bottom:12px}.electricity-card .electricity-current-price{margin:3px 0 0}.electricity-current{min-width:0}.electricity-prices>.electricity-current{margin:14px 0}.electricity-activation{background:var(--secondary-background-color,#f5f5f5);border-radius:8px;margin-bottom:12px;padding:8px 12px 12px}.electricity-activation>p{color:var(--secondary-text-color,#666);margin-top:2px}.electricity-summary-rows{margin:0}.electricity-summary-rows>div{border-bottom:1px solid var(--divider-color,#ddd);justify-content:space-between;align-items:center;gap:8px 16px;min-height:41px;padding:7px 0;display:flex}.electricity-summary-rows dt{color:var(--secondary-text-color,#666)}.electricity-summary-rows dd{text-align:right;overflow-wrap:anywhere;min-width:0;margin:0}.electricity-targets{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:12px 0;display:grid}.electricity-target{background:var(--secondary-background-color,#f5f5f5);border-radius:8px;flex-direction:column;gap:4px;min-width:0;padding:10px 12px;display:flex}.electricity-target>span{color:var(--secondary-text-color,#666);font-size:14px}.electricity-target>strong{overflow-wrap:anywhere;font-size:24px;font-weight:500}.electricity-charge-status .entity-value{padding:12px 0}:is(.electricity-plan:not(:has(>.electricity-pv-summary:first-child)),.electricity-price-details,.tou-charging-rules){border-top:1px solid var(--divider-color,#ddd);margin-top:10px;padding-top:0}.tou-charging-rules>summary{cursor:pointer;align-content:center;min-height:44px}.electricity-footnote{color:var(--secondary-text-color,#666);margin:0;font-size:13px}@container sax-content (width>=860px){.electricity-columns{grid-template-columns:minmax(0,1.14fr) minmax(0,1fr)}}@container sax-tariff-prices (width<=560px){.electricity-fields{grid-template-columns:minmax(0,1fr);gap:10px}}@container sax-content (width<=420px){.electricity-card.electricity-tariff-bar{padding-inline:14px}.electricity-active{grid-template-columns:auto minmax(0,1fr) auto;gap:2px 8px;display:grid}.electricity-active>.active-tariff-icon{grid-row:1/3}.electricity-active>:is(a,button){grid-area:1/3/3}}"]]]), ag = {
	key: 0,
	class: "year"
}, og = ["viewBox", "aria-label"], sg = ["x", "y"], cg = [
	"x2",
	"y1",
	"y2"
], lg = ["x", "y"], ug = [
	"x2",
	"y1",
	"y2"
], dg = ["x1", "x2"], fg = ["x", "y"], pg = ["x1", "x2"], mg = [
	"y1",
	"x2",
	"y2",
	"stroke",
	"stroke-dasharray"
], hg = [
	"cx",
	"cy",
	"fill"
], gg = {
	key: 1,
	class: "selection"
}, _g = ["for"], vg = ["for"], yg = [
	"id",
	"max",
	"aria-valuetext"
], bg = ["aria-label"], xg = {
	viewBox: "0 0 28 12",
	width: "28",
	height: "12",
	"aria-hidden": "true"
}, Sg = ["stroke", "stroke-dasharray"], Cg = 254, wg = 52, Tg = 26, Eg = 204, Dg = /*#__PURE__*/ Co(/* @__PURE__ */ Gn({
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
		], u = `sax-cost-chart-${Kn()}`, d = /* @__PURE__ */ z(!0), f = /* @__PURE__ */ z(t.annualConsumption), p = X(() => t.reportPeriod ? t.reportPeriod === "first" : d.value), m = X(() => t.reportPeriod ? t.annualConsumption : f.value), h = /* @__PURE__ */ z(), g = /* @__PURE__ */ z(620), _ = X(() => t.reportPeriod ? 680 : g.value), v;
		V(() => t.annualConsumption, (e) => {
			f.value = e;
		}), or(() => {
			let e = h.value;
			e && !t.reportPeriod && (g.value = Math.max(180, e.clientWidth), !(typeof ResizeObserver > "u") && (v = new ResizeObserver(([e]) => {
				e && (g.value = Math.max(180, Math.round(e.contentRect.width)));
			}), v.observe(e)));
		}), cr(() => v?.disconnect());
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
			return wg + e / S.value * (y.value - wg);
		}
		function O(e) {
			let { low: t, high: n, scale: r } = w.value;
			return Eg - (e / r - t) / (n - t) * 178;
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
			e.reportPeriod ? Y("", !0) : (W(), G("fieldset", ag, [
				K("legend", null, L(n.value.year), 1),
				K("label", null, [jn(K("input", {
					"onUpdate:modelValue": r[0] ||= (e) => d.value = e,
					name: u,
					type: "radio",
					value: !0
				}, null, 512), [[to, d.value]]), J(" " + L(n.value.firstYear), 1)]),
				K("label", null, [jn(K("input", {
					"onUpdate:modelValue": r[1] ||= (e) => d.value = e,
					name: u,
					type: "radio",
					value: !1
				}, null, 512), [[to, d.value]]), J(" " + L(n.value.laterYears), 1)])
			])),
			(W(), G("svg", {
				viewBox: `0 0 ${_.value} ${Cg}`,
				role: "img",
				"aria-label": n.value.title
			}, [
				K("text", {
					x: wg,
					y: "14"
				}, L(n.value.cost), 1),
				K("text", {
					x: (wg + y.value) / 2,
					y: 247,
					"text-anchor": "middle"
				}, L(n.value.consumption), 9, sg),
				(W(!0), G(U, null, H(E.value, (e, t) => (W(), G("g", { key: t }, [K("line", {
					class: "grid-line",
					x1: wg,
					x2: y.value,
					y1: O(e),
					y2: O(e)
				}, null, 8, cg), K("text", {
					x: 46,
					y: O(e) + 4,
					"text-anchor": "end"
				}, L(b(e)), 9, lg)]))), 128)),
				w.value.low < 0 && w.value.high > 0 ? (W(), G("line", {
					key: 0,
					class: "zero-line",
					x1: wg,
					x2: y.value,
					y1: O(0),
					y2: O(0)
				}, null, 8, ug)) : Y("", !0),
				(W(!0), G(U, null, H(T.value, (e) => (W(), G("g", { key: e }, [K("line", {
					class: "grid-line",
					x1: D(e),
					x2: D(e),
					y1: Tg,
					y2: Eg
				}, null, 8, dg), K("text", {
					x: D(e),
					y: 222,
					"text-anchor": "middle"
				}, L(b(e)), 9, fg)]))), 128)),
				K("line", {
					class: "cursor-line",
					x1: D(m.value),
					x2: D(m.value),
					y1: Tg,
					y2: Eg
				}, null, 8, pg),
				(W(!0), G(U, null, H(C.value, ({ tariff: e, start: t, end: n, color: r, dash: i }) => (W(), G("g", { key: e.id }, [K("line", {
					class: "tariff-line",
					x1: wg,
					y1: O(t),
					x2: y.value,
					y2: O(n),
					stroke: r,
					"stroke-dasharray": i
				}, null, 8, mg), K("circle", {
					cx: D(m.value),
					cy: O(x(e, m.value)),
					r: "3.5",
					fill: r
				}, null, 8, hg)]))), 128))
			], 8, og)),
			e.reportPeriod ? Y("", !0) : (W(), G("div", gg, [
				K("label", { for: `${u}-consumption` }, L(n.value.selection), 9, _g),
				K("output", { for: `${u}-consumption` }, L(i.value.format(m.value)) + " kWh", 9, vg),
				jn(K("input", {
					id: `${u}-consumption`,
					"onUpdate:modelValue": r[2] ||= (e) => f.value = e,
					type: "range",
					min: "0",
					max: S.value,
					step: "any",
					"aria-valuetext": `${i.value.format(m.value)} kWh`
				}, null, 8, yg), [[
					Qa,
					f.value,
					void 0,
					{ number: !0 }
				]])
			])),
			K("ul", {
				class: "selected-costs",
				role: "list",
				"aria-label": n.value.selectedCosts
			}, [(W(!0), G(U, null, H(C.value, ({ tariff: e, color: t, dash: n }) => (W(), G("li", { key: e.id }, [
				(W(), G("svg", xg, [K("line", {
					class: "tariff-line",
					x1: "1",
					y1: "6",
					x2: "27",
					y2: "6",
					stroke: t,
					"stroke-dasharray": n
				}, null, 8, Sg)])),
				K("span", null, L(e.name), 1),
				K("strong", null, L(k(e)), 1)
			]))), 128))], 8, bg)
		], 512));
	}
}), [["styles", [".cost-chart[data-v-c5c2c9c4]{gap:12px;min-width:0;display:grid}.year[data-v-c5c2c9c4]{border:0;flex-wrap:wrap;column-gap:20px;min-width:0;margin:0;padding:0;display:flex}.year legend[data-v-c5c2c9c4],.selection label[data-v-c5c2c9c4]{padding:0;font-weight:500}.year label[data-v-c5c2c9c4]{cursor:pointer;align-items:center;gap:8px;min-height:44px;display:flex}.year input[data-v-c5c2c9c4]{width:20px;height:20px;margin:0}.cost-chart>svg[data-v-c5c2c9c4]{width:100%;display:block}svg text[data-v-c5c2c9c4]{fill:var(--secondary-text-color,#666);font:inherit;font-size:11px}.grid-line[data-v-c5c2c9c4],.zero-line[data-v-c5c2c9c4],.cursor-line[data-v-c5c2c9c4]{stroke:var(--divider-color,#ddd)}.zero-line[data-v-c5c2c9c4],.cursor-line[data-v-c5c2c9c4]{stroke:var(--secondary-text-color,#666)}.cursor-line[data-v-c5c2c9c4]{stroke-dasharray:3 4}.tariff-line[data-v-c5c2c9c4]{stroke-width:2.5px;stroke-linecap:round;vector-effect:non-scaling-stroke}.selection[data-v-c5c2c9c4]{flex-wrap:wrap;justify-content:space-between;gap:4px 16px;display:flex}.selection input[data-v-c5c2c9c4]{width:100%;min-height:44px;margin:0}.selection output[data-v-c5c2c9c4]{font-variant-numeric:tabular-nums}.selected-costs[data-v-c5c2c9c4]{grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:8px 16px;margin:0;padding:0;list-style:none;display:grid}.selected-costs li[data-v-c5c2c9c4]{border-bottom:1px solid var(--divider-color,#ddd);overflow-wrap:anywhere;grid-template-columns:28px 1fr auto;align-items:center;gap:8px;padding-block:4px;display:grid}.selected-costs strong[data-v-c5c2c9c4]{font-variant-numeric:tabular-nums}"]], ["__scopeId", "data-v-c5c2c9c4"]]), Og = 86400, kg = {
	coefficient: 0n,
	scale: 0
}, Ag = {
	coefficient: 100n,
	scale: 0
};
function jg(e) {
	let t = e.trim();
	return /^(?:[01]?\d|2[0-3])$/.test(t) ? `${t.padStart(2, "0")}:00` : ws(e);
}
function Mg(e) {
	let [t, n = "0"] = e.split("e"), [r, i = ""] = t.split(".");
	return {
		coefficient: BigInt(`${r || "0"}${i}`),
		scale: i.length - Number(n)
	};
}
function Ng(e, t = !1) {
	let n = e.trim().replace(",", ".");
	return n ? n.length > 1e3 ? {
		value: null,
		error: "outOfRange"
	} : /^-?(?:\d+(?:\.\d+)?|\.\d+)$/.test(n) ? n.startsWith("-") ? {
		value: null,
		error: "negative"
	} : Number.isFinite(Number(n)) ? { value: Mg(n) } : {
		value: null,
		error: "outOfRange"
	} : {
		value: null,
		error: "invalidNumber"
	} : t ? { value: kg } : {
		value: null,
		error: "required"
	};
}
function Pg(e) {
	return Ng(e).error;
}
function Fg(e, t) {
	let n = Math.max(e.scale, t.scale);
	return {
		coefficient: e.coefficient * 10n ** BigInt(n - e.scale) + t.coefficient * 10n ** BigInt(n - t.scale),
		scale: n
	};
}
function Ig(e, t) {
	return Fg(e, {
		coefficient: -t.coefficient,
		scale: t.scale
	});
}
function Lg(e, t) {
	return {
		coefficient: e.coefficient * t.coefficient,
		scale: e.scale + t.scale
	};
}
function Rg(e) {
	return Number(`${e.coefficient}e${-e.scale}`);
}
function zg(e) {
	if (e.scale <= 2) return Rg(e);
	let t = 10n ** BigInt(e.scale - 2), n = e.coefficient < 0n ? -1n : 1n;
	return Rg({
		coefficient: (e.coefficient * n + t / 2n) / t * n,
		scale: 2
	});
}
function Bg(e, t) {
	e.sort((e, t) => e.start - t.start);
	let n;
	for (let r of e) {
		if (n && r.start < n.end) for (let e of [n.windowIndex, r.windowIndex]) t[e].start = "overlap", t[e].end = "overlap";
		(!n || r.end > n.end) && (n = r);
	}
}
function Vg(e, t) {
	let n = Ng(e), r = Ng(t.price), i = Ng(t.baseFee), a = Ng(t.bonus, !0), o = { windowFields: [] };
	n.error && (o.annualConsumption = n.error), r.error && (o.price = r.error), i.error && (o.baseFee = i.error), a.error && (o.bonus = a.error);
	let s = Ag, c = kg;
	if (t.type === "time-of-use") {
		t.windows.length === 0 && (o.windows = "missingWindow");
		let e = [];
		t.windows.forEach((t, n) => {
			let r = {};
			o.windowFields.push(r);
			let i = $(jg(t.start)), a = $(jg(t.end));
			i === null && (r.start = t.start.trim() ? "invalidTime" : "required"), a === null && (r.end = t.end.trim() ? "invalidTime" : "required"), i !== null && a !== null && (i === a ? r.end = "sameTime" : i < a ? e.push({
				start: i,
				end: a,
				windowIndex: n
			}) : (e.push({
				start: i,
				end: Og,
				windowIndex: n
			}), a > 0 && e.push({
				start: 0,
				end: a,
				windowIndex: n
			})));
			let l = Ng(t.price);
			l.error && (r.price = l.error);
			let u = Ng(t.share);
			u.error ? r.share = u.error : Ig(Ag, u.value).coefficient < 0n ? r.share = "shareTooHigh" : (s = Ig(s, u.value), l.value !== null && (c = Fg(c, Lg(l.value, u.value))));
		}), Bg(e, o.windowFields), s.coefficient < 0n && (o.windows = "totalShareTooHigh");
	}
	if (n.value === null || r.value === null || i.value === null || a.value === null || o.windows || o.windowFields.some((e) => Object.keys(e).length > 0)) return {
		valid: !1,
		errors: o
	};
	let l = Fg(Lg(r.value, s), c), u = {
		...l,
		scale: l.scale + 4
	}, d = Lg(n.value, u), f = {
		...i.value,
		coefficient: i.value.coefficient * (t.baseFeePeriod === "monthly" ? 12n : 1n)
	}, p = Fg(d, f), m = zg(d), h = zg(f), g = zg(p);
	if (Number.isFinite(m) || (o.price = "outOfRange"), Number.isFinite(h) || (o.baseFee = "outOfRange"), o.price || o.baseFee) return {
		valid: !1,
		errors: o
	};
	if (!Number.isFinite(g)) return o.price = "outOfRange", {
		valid: !1,
		errors: o
	};
	let _ = Ig(f, a.value);
	return {
		valid: !0,
		annualEnergyCost: m,
		annualBaseFee: h,
		annualCost: g,
		firstYearCost: zg(Fg(d, _)),
		bonus: zg(a.value),
		standardShare: Rg(s),
		firstYearAtZero: Rg(_),
		standardAtZero: Rg(f),
		annualCostPerKwh: Rg(u),
		costAtConsumption(e, t) {
			if (!Number.isFinite(e) || e < 0) return null;
			let n = zg(Fg(Lg(Mg(String(e)), u), t ? _ : f));
			return Number.isFinite(n) ? n : null;
		}
	};
}
//#endregion
//#region src/components/TariffComparisonField.vue?vue&type=script&setup=true&lang.ts
var Hg = { class: "field" }, Ug = ["for"], Wg = [
	"id",
	"inputmode",
	"placeholder",
	"aria-invalid",
	"aria-describedby"
], Gg = ["id"], Kg = /* @__PURE__ */ Gn({
	__name: "TariffComparisonField",
	props: /*@__PURE__*/ _r({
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
		let t = e, n = Sr(e, "modelValue"), r = /* @__PURE__ */ z(!1), i = X(() => t.error && (r.value || n.value.trim()));
		function a(e) {
			let i = e.currentTarget, a = t.time ? jg(i.value) : i.value;
			i.value !== a && (i.value = a), n.value = a, r.value = !0;
		}
		return (t, r) => (W(), G("div", Hg, [
			K("label", { for: e.id }, L(e.label), 9, Ug),
			jn(K("input", {
				id: e.id,
				"onUpdate:modelValue": r[0] ||= (e) => n.value = e,
				inputmode: e.time ? "numeric" : "decimal",
				placeholder: e.time ? "HH:MM" : void 0,
				"aria-invalid": i.value ? !0 : void 0,
				"aria-describedby": i.value ? `${e.id}-error` : void 0,
				onChange: a,
				onBlur: a
			}, null, 40, Wg), [[Qa, n.value]]),
			i.value ? (W(), G("span", {
				key: 0,
				id: `${e.id}-error`,
				class: "error"
			}, L(e.error), 9, Gg)) : Y("", !0)
		]));
	}
}), qg = ["lang"], Jg = { class: "report-header" }, Yg = {
	key: 0,
	class: "report-note"
}, Xg = { class: "report-consumption" }, Zg = { class: "report-overview" }, Qg = { scope: "col" }, $g = { scope: "col" }, e_ = { scope: "col" }, t_ = { scope: "col" }, n_ = { scope: "col" }, r_ = { scope: "col" }, i_ = { scope: "row" }, a_ = { class: "report-total" }, o_ = { class: "report-total" }, s_ = ["aria-labelledby"], c_ = ["id"], l_ = { class: "report-chart" }, u_ = { class: "report-chart" }, d_ = ["aria-labelledby"], f_ = ["id"], p_ = ["aria-labelledby"], m_ = ["id"], h_ = { class: "report-fields" }, g_ = {
	key: 0,
	class: "report-windows"
}, __ = { scope: "col" }, v_ = { scope: "col" }, y_ = { scope: "col" }, b_ = { scope: "col" }, x_ = /* @__PURE__ */ Gn({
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
		}), r = Kn(), i = X(() => t.language === "de" ? "de-DE" : "en-GB"), a = X(() => new Intl.NumberFormat(i.value, { maximumFractionDigits: 12 })), o = X(() => new Intl.NumberFormat(i.value, {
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
		return (t, i) => (W(), G("main", {
			class: "tariff-comparison-print-report",
			lang: e.language
		}, [
			K("header", Jg, [K("div", null, [K("h1", null, L(n.value.title), 1), e.incompleteCount ? (W(), G("p", Yg, L(n.value.incomplete) + ": " + L(a.value.format(e.incompleteCount)), 1)) : Y("", !0)]), K("dl", Xg, [K("dt", null, L(n.value.consumption), 1), K("dd", null, L(a.value.format(e.annualConsumption)) + " kWh", 1)])]),
			K("table", Zg, [
				K("caption", null, L(n.value.overview), 1),
				K("thead", null, [K("tr", null, [
					K("th", Qg, L(n.value.tariff), 1),
					K("th", $g, L(n.value.energyCost), 1),
					K("th", e_, L(n.value.annualBaseFee), 1),
					K("th", t_, L(n.value.bonus), 1),
					K("th", n_, L(n.value.firstYear), 1),
					K("th", r_, L(n.value.laterYears), 1)
				])]),
				K("tbody", null, [(W(!0), G(U, null, H(e.tariffs, ({ id: e, name: t, result: n }) => (W(), G("tr", { key: e }, [
					K("th", i_, L(t), 1),
					K("td", null, L(o.value.format(n.annualEnergyCost)), 1),
					K("td", null, L(o.value.format(n.annualBaseFee)), 1),
					K("td", null, L(o.value.format(n.bonus ? -n.bonus : 0)), 1),
					K("td", a_, L(o.value.format(n.firstYearCost)), 1),
					K("td", o_, L(o.value.format(n.annualCost)), 1)
				]))), 128))])
			]),
			K("section", {
				class: "report-section",
				"aria-labelledby": `${B(r)}-chart`
			}, [
				K("h2", { id: `${B(r)}-chart` }, L(n.value.costTrends), 9, c_),
				K("div", l_, [K("h3", null, L(n.value.firstYear), 1), q(Dg, {
					"report-period": "first",
					language: e.language,
					"annual-consumption": e.annualConsumption,
					tariffs: s.value
				}, null, 8, [
					"language",
					"annual-consumption",
					"tariffs"
				])]),
				K("div", u_, [K("h3", null, L(n.value.laterYears), 1), q(Dg, {
					"report-period": "later",
					language: e.language,
					"annual-consumption": e.annualConsumption,
					tariffs: s.value
				}, null, 8, [
					"language",
					"annual-consumption",
					"tariffs"
				])])
			], 8, s_),
			K("section", {
				class: "report-section",
				"aria-labelledby": `${B(r)}-details`
			}, [K("h2", { id: `${B(r)}-details` }, L(n.value.details), 9, f_), (W(!0), G(U, null, H(e.tariffs, ({ id: e, name: t, tariff: i }) => (W(), G("article", {
				key: e,
				class: "report-tariff",
				"aria-labelledby": `${B(r)}-${e}`
			}, [
				K("h3", { id: `${B(r)}-${e}` }, L(t), 9, m_),
				K("dl", h_, [
					K("div", null, [K("dt", null, L(n.value.type), 1), K("dd", null, L(i.type === "fixed" ? n.value.fixed : n.value.timeOfUse), 1)]),
					K("div", null, [K("dt", null, L(i.type === "fixed" ? n.value.price : n.value.standardPrice), 1), K("dd", null, L(c(i.price)) + " ct/kWh", 1)]),
					K("div", null, [K("dt", null, L(n.value.baseFee), 1), K("dd", null, L(c(i.baseFee)) + " " + L(i.baseFeePeriod === "monthly" ? n.value.monthly : n.value.yearly), 1)]),
					K("div", null, [K("dt", null, L(n.value.bonus), 1), K("dd", null, L(c(i.bonus)) + " €", 1)])
				]),
				i.type === "time-of-use" ? (W(), G("table", g_, [
					K("caption", null, L(n.value.windows), 1),
					K("thead", null, [K("tr", null, [
						K("th", __, L(n.value.start), 1),
						K("th", v_, L(n.value.end), 1),
						K("th", y_, L(n.value.windowPrice), 1),
						K("th", b_, L(n.value.share), 1)
					])]),
					K("tbody", null, [(W(!0), G(U, null, H(i.windows, (e) => (W(), G("tr", { key: e.start }, [
						K("td", null, L(B(jg)(e.start)), 1),
						K("td", null, L(B(jg)(e.end)), 1),
						K("td", null, L(c(e.price)), 1),
						K("td", null, L(c(e.share)), 1)
					]))), 128))])
				])) : Y("", !0)
			], 8, p_))), 128))], 8, d_)
		], 8, qg));
	}
}), S_ = "@page{size:A4;margin:12mm 13mm}:root{--lightningcss-light:initial;--lightningcss-dark: ;color-scheme:light}body{margin:0}.tariff-comparison-print-report{--report-text:#14252d;--report-muted:#405760;--report-accent:#15566b;--report-line:#c7d5db;--report-tint:#edf4f7;color:var(--report-text);overflow-wrap:anywhere;-webkit-print-color-adjust:exact;-moz-print-color-adjust:exact;print-color-adjust:exact;background:#fff;font:10pt/1.35 system-ui,sans-serif}.tariff-comparison-print-report h1,.tariff-comparison-print-report h2,.tariff-comparison-print-report h3,.tariff-comparison-print-report p,.tariff-comparison-print-report dl,.tariff-comparison-print-report dd{margin:0}.tariff-comparison-print-report h2,.tariff-comparison-print-report h3{break-after:avoid-page}.tariff-comparison-print-report h1{font-size:24pt;font-weight:700;line-height:1.15}.tariff-comparison-print-report h2,.tariff-comparison-print-report .report-overview caption{color:var(--report-accent);font-size:13pt;font-weight:700}.tariff-comparison-print-report h3{font-size:10.5pt;font-weight:650}.tariff-comparison-print-report .report-header{border-bottom:1pt solid var(--report-accent);break-inside:avoid;justify-content:space-between;align-items:start;gap:6mm;margin-bottom:4mm;padding-bottom:3mm;display:flex}.tariff-comparison-print-report .report-header .report-note{color:var(--report-muted);margin-top:1.5mm;font-size:9pt}.tariff-comparison-print-report .report-consumption{text-align:end}.tariff-comparison-print-report dt{color:var(--report-muted);font-size:8.5pt}.tariff-comparison-print-report .report-consumption dd{color:var(--report-accent);font-size:14pt;font-weight:650}.tariff-comparison-print-report table{border-collapse:collapse;table-layout:fixed;font-variant-numeric:tabular-nums;width:100%}.tariff-comparison-print-report caption{text-align:start;padding-bottom:1.5mm;font-weight:650}.tariff-comparison-print-report thead{background:var(--report-tint);display:table-header-group}.tariff-comparison-print-report tr{break-inside:avoid}.tariff-comparison-print-report th,.tariff-comparison-print-report td{border-bottom:.5pt solid var(--report-line);text-align:end;vertical-align:top;padding:1.5mm 2mm}.tariff-comparison-print-report .report-overview th:first-child{text-align:start;width:22%}.tariff-comparison-print-report .report-overview thead th{font-size:8.5pt}.tariff-comparison-print-report .report-overview th:nth-child(2){width:18%}.tariff-comparison-print-report .report-overview th,.tariff-comparison-print-report .report-overview td{padding-inline:1.5mm}.tariff-comparison-print-report .report-overview tbody{font-size:9pt}.tariff-comparison-print-report .report-total{font-weight:700}.tariff-comparison-print-report .report-section{margin-top:3.5mm}.tariff-comparison-print-report .report-chart{break-inside:avoid-page;margin-top:1.5mm}.tariff-comparison-print-report .cost-chart>svg{width:100%;height:auto;max-height:49mm;display:block}.tariff-comparison-print-report svg text{fill:var(--report-muted);font:11px system-ui,sans-serif}.tariff-comparison-print-report .grid-line{stroke:var(--report-line)}.tariff-comparison-print-report .zero-line,.tariff-comparison-print-report .cursor-line{stroke:var(--report-muted)}.tariff-comparison-print-report .cursor-line{stroke-dasharray:3 4}.tariff-comparison-print-report .tariff-line{stroke-width:2.5px;stroke-linecap:round;vector-effect:non-scaling-stroke}.tariff-comparison-print-report .selected-costs{grid-template-columns:repeat(3,minmax(0,1fr));gap:1mm 4mm;margin:0;padding:0;font-size:8.5pt;list-style:none;display:grid}.tariff-comparison-print-report .selected-costs li{border-bottom:.5pt solid var(--report-line);break-inside:avoid;grid-template-columns:28px minmax(0,1fr) auto;align-items:center;gap:1.5mm;display:grid}.tariff-comparison-print-report .selected-costs strong{font-variant-numeric:tabular-nums}.tariff-comparison-print-report .report-tariff{border-top:.5pt solid var(--report-line);break-inside:avoid-page;margin-top:2.5mm;padding-top:2mm}.tariff-comparison-print-report .report-fields{break-inside:avoid;grid-template-columns:repeat(4,minmax(0,1fr));gap:2mm;margin-top:1.5mm;display:grid}.tariff-comparison-print-report .report-windows{margin-top:2mm;font-size:9pt}.tariff-comparison-print-report .report-windows th,.tariff-comparison-print-report .report-windows td{padding-block:1.2mm}.tariff-comparison-print-report .report-windows th:nth-child(-n+2),.tariff-comparison-print-report .report-windows td:nth-child(-n+2){text-align:start}@media screen{body{background:#e5eef1;padding:12px}.tariff-comparison-print-report{max-width:184mm;margin-inline:auto;padding:clamp(12px,3vw,12mm);box-shadow:0 2px 14px #172e3926}.tariff-print-action{color:#fff;cursor:pointer;background:#15566b;border:1px solid #15566b;border-radius:6px;min-height:44px;margin:0 auto 12px;padding:6px 18px;font:600 11pt system-ui,sans-serif;display:block}}@media print{.tariff-print-action{display:none}}", C_ = 200, w_ = "sax_power/dashboard/tariff_comparison", T_ = /* @__PURE__ */ new WeakMap();
function E_(e) {
	return typeof e == "object" && !!e;
}
function D_(e) {
	return E_(e) && typeof e.start == "string" && typeof e.end == "string" && typeof e.price == "string" && typeof e.share == "string";
}
function O_(e) {
	return E_(e) && typeof e.name == "string" && typeof e.number == "number" && Number.isSafeInteger(e.number) && e.number > 0 && (e.type === "fixed" || e.type === "time-of-use") && (e.baseFeePeriod === "monthly" || e.baseFeePeriod === "yearly") && typeof e.price == "string" && typeof e.baseFee == "string" && typeof e.bonus == "string" && Array.isArray(e.windows) && e.windows.every(D_);
}
function k_(e) {
	if (!E_(e) || typeof e.revision != "string" || typeof e.annual_consumption != "string" || !Array.isArray(e.tariffs) || !e.tariffs.every(O_)) throw Error("Invalid tariff comparison response");
	return {
		revision: e.revision,
		annualConsumption: e.annual_consumption,
		tariffs: e.tariffs.slice(0, 4)
	};
}
function A_(e, t, n, r) {
	let i = X(() => !!(t && e()?.callWS)), a = /* @__PURE__ */ z(), o = X(() => i.value && a.value !== !1 && e()?.connected !== !1), s = /* @__PURE__ */ z("ready"), c = X(() => i.value ? o.value ? s.value : "offline" : "local"), l, u, d = 0, f = 0, p = !1, m = !1, h = !1, g, _;
	function v() {
		clearTimeout(_), _ = void 0;
	}
	function y() {
		if (!m) {
			if (h) {
				o.value && !u && l !== void 0 && d !== f ? x() : g?.();
				return;
			}
			o.value && (u ? s.value = u : l === void 0 ? b("initial") : d === f ? s.value !== "saved" && (s.value = "ready") : (s.value = "pending", _ = setTimeout(() => void x(), C_)));
		}
	}
	async function b(n) {
		v();
		let i = d;
		m = !0, s.value = "loading";
		try {
			let a = e(), s = T_.get(a.connection ?? a);
			if (s) {
				let e = [...s].filter((e) => e.entryId === t);
				if (e.length && await Promise.all(e.map((e) => e.done)), !o.value || h && d === f) return;
			}
			let c = k_(await a.callWS({
				type: `${w_}/get`,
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
			l = k_(await e().callWS({
				type: `${w_}/save`,
				entry_id: t,
				revision: l,
				annual_consumption: i.annualConsumption,
				tariffs: i.tariffs
			})).revision, f = r, s.value = "saved";
		} catch (e) {
			E_(e) && e.code === "conflict" ? u = "conflict" : o.value && (u = "saveError");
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
	return V(() => e()?.connection, (e, t, n) => {
		if (a.value = e?.connected, !e) return;
		let r = () => {
			a.value = !0;
		}, i = () => {
			a.value = !1;
		};
		e.addEventListener("ready", r), e.addEventListener("disconnected", i), n(() => {
			e.removeEventListener("ready", r), e.removeEventListener("disconnected", i);
		});
	}, { immediate: !0 }), V(o, (e) => {
		v(), e && (u !== "conflict" && (u = void 0), y());
	}, { immediate: !0 }), Se(() => {
		h = !0, v();
		let n = e();
		if (n && t && o.value && d !== f) {
			let e = n.connection ?? n, r = T_.get(e) ?? /* @__PURE__ */ new Set();
			T_.set(e, r);
			let i = new Promise((e) => {
				g = e;
			}), a = {
				entryId: t,
				done: i
			};
			r.add(a), i.then(() => {
				r.delete(a), r.size || T_.delete(e);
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
var j_ = { class: "comparison-tools sax-card" }, M_ = { class: "toolbar" }, N_ = { class: "actions" }, P_ = ["disabled", "aria-describedby"], F_ = [
	"aria-expanded",
	"aria-controls",
	"disabled"
], I_ = ["disabled", "aria-busy"], L_ = ["disabled"], R_ = {
	key: 0,
	class: "hint"
}, z_ = {
	key: 1,
	class: "hint"
}, B_ = ["id"], V_ = {
	key: 3,
	class: "storage"
}, H_ = ["role"], U_ = {
	key: 0,
	class: "actions"
}, W_ = {
	key: 4,
	class: "error",
	role: "alert"
}, G_ = ["id"], K_ = {
	key: 1,
	class: "hint",
	role: "status"
}, q_ = {
	key: 2,
	class: "tariffs"
}, J_ = ["aria-labelledby"], Y_ = { class: "card-header" }, X_ = ["id"], Z_ = ["onClick"], Q_ = { class: "fields" }, $_ = { class: "field" }, ev = ["for"], tv = ["id", "onUpdate:modelValue"], nv = { class: "field" }, rv = ["for"], iv = [
	"id",
	"onUpdate:modelValue",
	"onChange"
], av = { value: "fixed" }, ov = { value: "time-of-use" }, sv = {
	key: 0,
	class: "field"
}, cv = ["for"], lv = ["id", "onUpdate:modelValue"], uv = { value: "monthly" }, dv = { value: "yearly" }, fv = { class: "hint" }, pv = { class: "window-row" }, mv = { class: "fields window-fields" }, hv = { class: "actions window-actions" }, gv = ["aria-label", "onClick"], _v = ["aria-label", "onClick"], vv = {
	key: 0,
	class: "error"
}, yv = ["id", "onClick"], bv = ["aria-labelledby"], xv = ["id"], Sv = { class: "card-heading" }, Cv = { scope: "col" }, wv = { key: 0 }, Tv = { scope: "row" }, Ev = /*#__PURE__*/ Co(/* @__PURE__ */ Gn({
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
		})), s = `sax-compare-${Kn()}`, c = /* @__PURE__ */ z(), l = /* @__PURE__ */ z(), u = 0, d = 0, f = /* @__PURE__ */ z(""), p = /* @__PURE__ */ z([]), m = X(() => p.value.length >= 4), h = /* @__PURE__ */ z(!1), g = /* @__PURE__ */ z(), _ = /* @__PURE__ */ z(!1), v = /* @__PURE__ */ z();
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
		let b = A_(() => t.hass, t.storageScope, () => ({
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
		V([f, p], b.changed, {
			deep: !0,
			flush: "sync"
		});
		let C = X(() => p.value.map((e) => ({
			tariff: e,
			name: e.name.trim() || `${r.value.tariff} ${e.number}`,
			result: Vg(f.value, e)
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
		}))), E = X(() => Number(f.value.replace(",", "."))), D = `${s}-consumption`, O = X(() => M(Pg(f.value))), k = [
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
		function ee(e) {
			vn(() => c.value?.querySelector(`#${e}`)?.focus());
		}
		function N() {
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
			}), ee(`${e}-name`);
		}
		function te(e, { index: t = e.windows.length, source: n, focus: r = !0 } = {}) {
			let i = `${s}-window-${++u}`;
			e.windows.splice(t, 0, {
				id: i,
				start: "",
				end: "",
				price: n?.price ?? "",
				share: n?.share ?? ""
			}), r && ee(`${i}-start`);
		}
		function ne(e) {
			e.type === "time-of-use" && !e.windows.length && te(e, { focus: !1 });
		}
		function P(e) {
			let t = p.value.indexOf(e);
			p.value.splice(t, 1);
			let n = p.value[t] ?? p.value[t - 1];
			n ? ee(`${n.id}-name`) : (h.value = !1, v.value = void 0, l.value?.focus());
		}
		function re(e, t) {
			e.windows.splice(t, 1), ee(`${e.id}-add-window`);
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
				await vn();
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
				o.textContent = S_, i.head.append(a, o);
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
			K("div", j_, [
				K("div", M_, [q(Kg, {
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
				]), K("div", N_, [
					K("button", {
						ref_key: "addButton",
						ref: l,
						type: "button",
						class: "primary",
						disabled: m.value,
						"aria-describedby": m.value ? `${s}-limit` : void 0,
						onClick: N
					}, [q(Z, { name: "plus" }), J(L(r.value.addTariff), 1)], 8, P_),
					p.value.length ? (W(), G("button", {
						key: 0,
						type: "button",
						"aria-expanded": h.value,
						"aria-controls": `${s}-cost-chart`,
						disabled: !h.value && !T.value.length,
						onClick: n[1] ||= (e) => h.value = !h.value
					}, [q(Z, { name: "chart" }), J(L(r.value.costChart), 1)], 8, F_)) : Y("", !0),
					p.value.length ? (W(), G("button", {
						key: 1,
						type: "button",
						disabled: _.value || !w.value.length,
						"aria-busy": _.value,
						onClick: ae
					}, [q(Z, { name: "download" }), J(L(_.value ? r.value.preparingPdf : r.value.exportPdf), 1)], 8, I_)) : Y("", !0),
					K("button", {
						type: "button",
						disabled: !p.value.length,
						onClick: ie
					}, L(r.value.reset), 9, L_)
				])]),
				p.value.length ? (W(), G("p", z_, L(r.value.pricesHint), 1)) : (W(), G("p", R_, L(r.value.noTariffs), 1)),
				m.value ? (W(), G("p", {
					key: 2,
					id: `${s}-limit`,
					class: "hint",
					role: "status"
				}, L(r.value.tariffLimit(B(4))), 9, B_)) : Y("", !0),
				B(x) !== "local" && B(x) !== "ready" ? (W(), G("div", V_, [K("p", {
					class: I(S.value ? "error" : "hint"),
					role: S.value ? "alert" : "status"
				}, L(r.value.storage[B(x)]), 11, H_), S.value ? (W(), G("div", U_, [K("button", {
					type: "button",
					onClick: n[2] ||= (...e) => B(b).retry && B(b).retry(...e)
				}, L(B(x) === "conflict" ? r.value.keepDraft : r.value.retry), 1), B(x) === "conflict" ? (W(), G("button", {
					key: 0,
					type: "button",
					onClick: n[3] ||= (...e) => B(b).acceptStored && B(b).acceptStored(...e)
				}, L(r.value.loadStored), 1)) : Y("", !0)])) : Y("", !0)])) : Y("", !0),
				v.value ? (W(), G("p", W_, L(r.value[v.value]), 1)) : Y("", !0)
			]),
			_.value ? (W(), G("div", {
				key: 0,
				ref_key: "printContent",
				ref: g,
				hidden: ""
			}, [q(x_, {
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
			p.value.length ? jn((W(), G("div", {
				key: 1,
				class: "comparison-chart sax-card",
				id: `${s}-cost-chart`
			}, [h.value && T.value.length ? (W(), yi(Dg, {
				key: 0,
				language: e.language,
				"annual-consumption": E.value,
				tariffs: T.value
			}, null, 8, [
				"language",
				"annual-consumption",
				"tariffs"
			])) : h.value ? (W(), G("p", K_, L(r.value.noValidTariffs), 1)) : Y("", !0)], 8, G_)), [[fa, h.value]]) : Y("", !0),
			p.value.length ? (W(), G("div", q_, [(W(!0), G(U, null, H(C.value, ({ tariff: e, name: t, result: n }) => (W(), G("article", {
				key: e.id,
				class: "tariff sax-card",
				"aria-labelledby": `${e.id}-heading`
			}, [
				K("div", Y_, [K("h2", {
					class: "card-heading",
					id: `${e.id}-heading`
				}, [q(Z, {
					name: "tariff",
					badge: ""
				}), J(L(t), 1)], 8, X_), K("button", {
					type: "button",
					onClick: (t) => P(e)
				}, L(r.value.removeTariff), 9, Z_)]),
				K("div", Q_, [
					K("div", $_, [K("label", { for: `${e.id}-name` }, L(r.value.name), 9, ev), jn(K("input", {
						id: `${e.id}-name`,
						"onUpdate:modelValue": (t) => e.name = t
					}, null, 8, tv), [[Qa, e.name]])]),
					K("div", nv, [K("label", { for: `${e.id}-type` }, L(r.value.type), 9, rv), jn(K("select", {
						id: `${e.id}-type`,
						"onUpdate:modelValue": (t) => e.type = t,
						onChange: (t) => ne(e)
					}, [K("option", av, L(r.value.fixed), 1), K("option", ov, L(r.value.timeOfUse), 1)], 40, iv), [[no, e.type]])]),
					(W(), G(U, null, H(A, (t) => (W(), G(U, { key: t }, [q(Kg, {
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
					]), t === "baseFee" ? (W(), G("div", sv, [K("label", { for: `${e.id}-base-fee-period` }, L(r.value.baseFeePeriod), 9, cv), jn(K("select", {
						id: `${e.id}-base-fee-period`,
						"onUpdate:modelValue": (t) => e.baseFeePeriod = t
					}, [K("option", uv, L(r.value.monthly), 1), K("option", dv, L(r.value.yearly), 1)], 8, lv), [[no, e.baseFeePeriod]])])) : Y("", !0)], 64))), 64))
				]),
				e.type === "time-of-use" ? (W(), G(U, { key: 0 }, [
					K("p", fv, L(r.value.windowsHint), 1),
					(W(!0), G(U, null, H(e.windows, (t, i) => (W(), G("fieldset", {
						key: t.id,
						class: "window"
					}, [K("legend", null, L(r.value.window) + " " + L(i + 1), 1), K("div", pv, [K("div", mv, [(W(), G(U, null, H(j, (e) => q(Kg, {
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
					])), 64))]), K("div", hv, [K("button", {
						type: "button",
						"aria-label": r.value.copyWindow,
						onClick: (n) => te(e, {
							index: i + 1,
							source: t
						})
					}, L(r.value.copy), 9, gv), K("button", {
						type: "button",
						"aria-label": r.value.removeWindow,
						onClick: (t) => re(e, i)
					}, L(r.value.remove), 9, _v)])])]))), 128)),
					!n.valid && n.errors.windows ? (W(), G("p", vv, L(r.value.errors[n.errors.windows]), 1)) : Y("", !0),
					K("button", {
						id: `${e.id}-add-window`,
						type: "button",
						onClick: (t) => te(e)
					}, L(r.value.addWindow), 9, yv)
				], 64)) : Y("", !0)
			], 8, J_))), 128))])) : Y("", !0),
			p.value.length ? (W(), G("div", {
				key: 3,
				class: "comparison sax-card",
				role: "region",
				"aria-labelledby": `${s}-results`,
				tabindex: "0"
			}, [K("table", null, [
				K("caption", { id: `${s}-results` }, [K("span", Sv, [q(Z, {
					name: "balance",
					badge: ""
				}), J(L(r.value.comparison), 1)])], 8, xv),
				K("thead", null, [K("tr", null, [K("th", Cv, L(r.value.costItem), 1), (W(!0), G(U, null, H(C.value, ({ tariff: e, name: t, result: n }) => (W(), G("th", {
					key: e.id,
					scope: "col"
				}, [J(L(t) + " ", 1), n.valid ? Y("", !0) : (W(), G("small", wv, L(r.value.incomplete), 1))]))), 128))])]),
				K("tbody", null, [(W(), G(U, null, H(k, (e) => K("tr", {
					key: e,
					class: I({ total: e === "firstYearCost" || e === "annualCost" })
				}, [K("th", Tv, L(r.value[e]), 1), (W(!0), G(U, null, H(C.value, ({ tariff: t, result: n }) => (W(), G("td", { key: t.id }, [n.valid ? e === "standardShare" ? (W(), G(U, { key: 1 }, [J(L(t.type === "fixed" ? "—" : o.value.format(n.standardShare / 100)), 1)], 64)) : e === "firstYearBonus" ? (W(), G(U, { key: 2 }, [J(L(a.value.format(n.bonus ? -n.bonus : 0)), 1)], 64)) : (W(), G(U, { key: 3 }, [J(L(a.value.format(n[e])), 1)], 64)) : (W(), G(U, { key: 0 }, [J("—")], 64))]))), 128))], 2)), 64))])
			])], 8, bv)) : Y("", !0)
		], 512));
	}
}), [["styles", [".tariff-comparison-view[data-v-16fd409a]{grid-template-columns:minmax(0,1fr);gap:16px;margin-top:12px;display:grid}.comparison-tools[data-v-16fd409a]{gap:10px;display:grid}.comparison-tools[data-v-16fd409a],.comparison-chart[data-v-16fd409a],.comparison[data-v-16fd409a]{padding:16px}.toolbar button[data-v-16fd409a]{justify-content:center;align-items:center;gap:7px;display:inline-flex}.toolbar .dashboard-icon[data-v-16fd409a]{width:18px;height:18px}.storage[data-v-16fd409a]{gap:4px;display:grid}.toolbar[data-v-16fd409a],.actions[data-v-16fd409a],.card-header[data-v-16fd409a]{flex-wrap:wrap;align-items:start;gap:8px;display:flex}.toolbar[data-v-16fd409a]{justify-content:space-between;align-items:end;gap:12px}.toolbar[data-v-16fd409a]:has(.error){align-items:start}.tariffs[data-v-16fd409a],.fields[data-v-16fd409a]{grid-template-columns:repeat(auto-fit,minmax(min(100%,24rem),1fr));align-items:start;gap:12px;display:grid}.fields[data-v-16fd409a]{grid-template-columns:repeat(2,minmax(0,1fr))}.card-header[data-v-16fd409a]{justify-content:space-between;align-items:center}.card-header h2[data-v-16fd409a]{overflow-wrap:anywhere;margin:0}.tariff[data-v-16fd409a],.window[data-v-16fd409a]{gap:12px;min-width:0;margin:0;display:grid}.tariff[data-v-16fd409a]{padding:16px;container:comparison-tariff/inline-size}.window[data-v-16fd409a]{border:1px solid var(--divider-color,#ddd);border-radius:10px;padding:2px 8px 8px}.window-row[data-v-16fd409a]{gap:6px;display:grid}.window-fields[data-v-16fd409a],.window-actions[data-v-16fd409a]{gap:6px}@supports (grid-template-rows:subgrid){.window-fields[data-v-16fd409a]>.field{grid-template-rows:subgrid;grid-row:span 3}}.window-fields[data-v-16fd409a] input{padding-inline:6px}.window-actions button[data-v-16fd409a]{padding-inline:8px}.tariff button[data-v-16fd409a]{justify-self:start}.field[data-v-16fd409a]{gap:4px;min-width:0;display:grid}.field label[data-v-16fd409a],[data-v-16fd409a] .field label,legend[data-v-16fd409a]{font-weight:500}.consumption[data-v-16fd409a]{flex:0 220px}input[data-v-16fd409a],[data-v-16fd409a] .field input,select[data-v-16fd409a],button[data-v-16fd409a]{border:1px solid var(--divider-color,#aaa);max-width:100%;min-height:44px;color:inherit;background:var(--card-background-color,#fff);font:inherit;border-radius:6px;padding:6px 10px}input[data-v-16fd409a],[data-v-16fd409a] .field input,select[data-v-16fd409a]{border-color:var(--input-idle-line-color,var(--secondary-text-color,#666));width:100%;min-width:0}button[data-v-16fd409a]{cursor:pointer}button.primary[data-v-16fd409a]{border-color:var(--primary-color,#03a9f4);background:var(--primary-color,#03a9f4);color:var(--text-primary-color,#fff);font-weight:600}button[data-v-16fd409a]:disabled{cursor:default;opacity:.6}.hint[data-v-16fd409a],.error[data-v-16fd409a],[data-v-16fd409a] .field .error{margin:0;line-height:1.5}.hint[data-v-16fd409a],small[data-v-16fd409a]{color:var(--secondary-text-color,#666)}.error[data-v-16fd409a],[data-v-16fd409a] .field .error{color:var(--error-color,#a23a2d)}[data-v-16fd409a] .field input[aria-invalid=true]{border-color:var(--error-color,#a23a2d)}.comparison[data-v-16fd409a]{max-width:100%;overflow-x:auto}table[data-v-16fd409a]{border-collapse:collapse;font-variant-numeric:tabular-nums;width:100%}caption[data-v-16fd409a]{text-align:start;padding:0 0 8px;font-size:18px;font-weight:500}th[data-v-16fd409a],td[data-v-16fd409a]{border-bottom:1px solid var(--divider-color,#ddd);text-align:end;padding:8px 12px}th[data-v-16fd409a]:first-child{text-align:start;min-width:8rem}thead th[data-v-16fd409a]{min-width:8rem}td[data-v-16fd409a]{white-space:nowrap}small[data-v-16fd409a]{font-weight:400;display:block}.total[data-v-16fd409a]{background:var(--secondary-background-color,#f4f4f4);font-weight:600}@container comparison-tariff (width>=26rem){.window-fields[data-v-16fd409a]{grid-template-columns:repeat(4,minmax(0,1fr))}}@container comparison-tariff (width>=35rem){.window-row[data-v-16fd409a]{grid-template-columns:minmax(0,1fr) auto;align-items:end}}@container sax-content (width<=430px){.fields[data-v-16fd409a]:not(.window-fields){grid-template-columns:minmax(0,1fr)}th[data-v-16fd409a],td[data-v-16fd409a]{padding-inline:8px}thead th[data-v-16fd409a]{min-width:5.5rem}th[data-v-16fd409a]:first-child{min-width:8.5rem}}"]], ["__scopeId", "data-v-16fd409a"]]), Dv = { class: "savings-view" }, Ov = { class: "savings-overview" }, kv = ["aria-labelledby"], Av = ["id"], jv = ["aria-labelledby"], Mv = ["id"], Nv = {
	key: 0,
	class: "savings-progress"
}, Pv = ["id"], Fv = { class: "savings-large" }, Iv = [
	"role",
	"aria-labelledby",
	"aria-valuemin",
	"aria-valuemax",
	"aria-valuenow"
], Lv = {
	key: 1,
	class: "savings-rows"
}, Rv = { key: 0 }, zv = { key: 1 }, Bv = { key: 2 }, Vv = { key: 3 }, Hv = ["aria-label"], Uv = ["aria-labelledby"], Wv = ["id"], Gv = ["for"], Kv = ["id", "max"], qv = ["for"], Jv = ["id", "min"], Yv = { type: "submit" }, Xv = ["disabled"], Zv = {
	key: 0,
	role: "status"
}, Qv = {
	key: 1,
	role: "alert"
}, $v = { class: "savings-selected-dates" }, ey = { class: "savings-large" }, ty = ["id"], ny = { class: "savings-chart-hint" }, ry = [
	"viewBox",
	"aria-labelledby",
	"aria-describedby"
], iy = ["id"], ay = [
	"x1",
	"x2",
	"y1",
	"y2"
], oy = ["x"], sy = ["x"], cy = ["x"], ly = ["x"], uy = [
	"x",
	"y",
	"width",
	"height"
], dy = { class: "savings-chart-table" }, fy = { class: "savings-table-scroll" }, py = { class: "savings-table" }, my = {
	key: 1,
	class: "savings-empty"
}, hy = { class: "sax-card savings-card savings-explanation" }, gy = {
	key: 1,
	class: "sax-card savings-card savings-status",
	role: "status"
}, _y = /*#__PURE__*/ Co(/* @__PURE__ */ Gn({
	__name: "SavingsView",
	props: {
		hass: { type: Object },
		entryId: { type: String }
	},
	setup(e) {
		let t = e, n = Pn(ys), r = Kn(), i = X(() => n?.language.value === "de"), a = X(() => i.value ? {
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
			selected: "Netto-Ersparnis im gewählten Zeitraum",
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
			selected: "Net savings in the selected period",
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
			let n = ps(e, t.hass);
			return n === null ? a.value.unavailable : `${n} €`;
		}, h = (e) => ms(e, t.hass) ?? a.value.unavailable, g = (e) => ms(`${e}T12:00:00Z`, t.hass, {
			dateStyle: "medium",
			timeZone: "UTC"
		}) ?? e, _ = X(() => {
			let e = d.value?.available ? d.value.state?.state : void 0;
			return e === "active" || e === "storage_error" ? null : e === "disabled" || e === "price_unavailable" || e === "origin_unavailable" || e === "partial_price_coverage" ? a.value[e] : a.value.missing;
		}), v = _s(() => t.hass, () => t.entryId, () => u.value?.metadata.entity_id), y = /* @__PURE__ */ z(""), b = /* @__PURE__ */ z(""), x = null;
		V(v.data, (e) => {
			e && ((!y.value && !b.value || y.value === x?.start && b.value === x?.end) && (y.value = e.selected.start_date, b.value = e.selected.end_date), x = {
				start: e.selected.start_date,
				end: e.selected.end_date
			});
		}), V(() => t.entryId, () => {
			y.value = "", b.value = "", x = null;
		});
		let S = X(() => v.error.value === "invalid" ? a.value.invalid : v.error.value === "failed" ? a.value.failed : v.error.value === "unavailable" || v.data.value?.status === "recorder_unavailable" ? a.value.noRecorder : null), C = [
			"day",
			"week",
			"month",
			"year"
		], w = X(() => v.data.value?.selected.buckets ?? []), T = /* @__PURE__ */ z(null), E = /* @__PURE__ */ z(720);
		V(T, (e, t, n) => {
			if (!e) return;
			let r = (e) => {
				Number.isFinite(e) && e > 0 && (E.value = e);
			};
			if (r(e.getBoundingClientRect().width), typeof ResizeObserver > "u") return;
			let i = new ResizeObserver((e) => {
				for (let t of e) r(t.contentRect.width);
			});
			i.observe(e), n(() => i.disconnect());
		});
		let D = X(() => {
			let e = w.value.map((e) => Q(e.change)), n = Math.max(0, ...e.map((e) => e ?? 0)), r = Math.min(0, ...e.map((e) => e ?? 0)), i = n - r || 1, a = (e) => 20 + (n - e) / i * 180, o = v.data.value?.selected, s = Date.parse(o?.start ?? ""), c = Date.parse(o?.end ?? ""), l = c - s, u = ps(n, t.hass) ?? "", d = ps(r, t.hass) ?? "", f = Math.max(56, Math.max(u.length, d.length) * 7.1 + 12), p = E.value - 24, m = Math.max(1, p - f), g = (e) => f + Math.max(0, Math.min(1, (Date.parse(e) - s) / l)) * m;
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
				bars: w.value.map((t, n) => {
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
		}), O = X(() => w.value.some((e) => Q(e.change) !== null)), k = (e) => ms(e, t.hass, v.data.value?.selected.period === "hour" ? { timeStyle: "short" } : v.data.value?.selected.period === "month" ? {
			month: "short",
			year: "numeric"
		} : {
			day: "2-digit",
			month: "short"
		}) ?? e;
		return (t, i) => (W(), G("div", Dv, [
			K("div", Ov, [o.value?.available && o.value.state?.state === "off" ? (W(), G("section", {
				key: 0,
				class: "sax-card savings-card savings-payback",
				"aria-labelledby": `${B(r)}-investment`
			}, [K("h2", {
				class: "card-heading",
				id: `${B(r)}-investment`
			}, [q(Z, {
				name: "savings",
				badge: ""
			}), J(L(a.value.payback), 1)], 8, Av), K("p", null, L(a.value.investment), 1)], 8, kv)) : o.value?.available && o.value.state?.state === "on" && (s.value || c.value || l.value || u.value || d.value) ? (W(), G("section", {
				key: 1,
				class: "sax-card savings-card savings-payback",
				"aria-labelledby": `${B(r)}-payback`
			}, [
				K("h2", {
					class: "card-heading",
					id: `${B(r)}-payback`
				}, [q(Z, {
					name: "savings",
					badge: ""
				}), J(L(a.value.payback), 1)], 8, Mv),
				s.value ? (W(), G("div", Nv, [
					K("h3", { id: `${B(r)}-progress` }, L(s.value.name), 9, Pv),
					K("p", Fv, L(f.value === null ? a.value.unavailable : `${B(ps)(f.value, e.hass)} %`), 1),
					K("div", {
						class: "savings-progress__track",
						role: p.value === null ? void 0 : "meter",
						"aria-labelledby": `${B(r)}-progress`,
						"aria-valuemin": p.value === null ? void 0 : 0,
						"aria-valuemax": p.value === null ? void 0 : 100,
						"aria-valuenow": p.value ?? void 0
					}, [p.value === null ? Y("", !0) : (W(), G("span", {
						key: 0,
						style: oe({ width: `${p.value}%` })
					}, null, 4))], 8, Iv)
				])) : Y("", !0),
				c.value || l.value || u.value || d.value ? (W(), G("dl", Lv, [
					c.value ? (W(), G("div", Rv, [K("dt", null, L(c.value.name), 1), K("dd", null, L(m(c.value.available ? c.value.state?.state : null)), 1)])) : Y("", !0),
					l.value ? (W(), G("div", zv, [K("dt", null, L(a.value.prior), 1), K("dd", null, L(m(l.value.available ? l.value.state?.attributes.prior_result_eur ?? l.value.state?.attributes.prior_result_eur_formatted : null)), 1)])) : Y("", !0),
					u.value ? (W(), G("div", Bv, [K("dt", null, L(a.value.net), 1), K("dd", null, L(m(u.value.available ? u.value.state?.state : null)), 1)])) : Y("", !0),
					d.value ? (W(), G("div", Vv, [K("dt", null, L(a.value.started), 1), K("dd", null, L(h(d.value.available ? d.value.state?.attributes.economics_started_at : null)), 1)])) : Y("", !0)
				])) : Y("", !0)
			], 8, jv)) : Y("", !0), u.value ? (W(), G("section", {
				key: 2,
				class: "savings-periods",
				"aria-label": a.value.periods
			}, [(W(), G(U, null, H(C, (e) => K("article", {
				key: e,
				class: "sax-card savings-card"
			}, [K("h2", null, L(a.value[e]), 1), q(Hc, {
				class: "savings-large",
				value: B(v).loading.value ? "…" : m(B(v).data.value?.periods[e].change)
			}, null, 8, ["value"])])), 64))], 8, Hv)) : Y("", !0)]),
			q(Uf, {
				hass: e.hass,
				class: "savings-tariff"
			}, null, 8, ["hass"]),
			u.value ? (W(), G("section", {
				key: 0,
				class: "sax-card savings-card savings-range",
				"aria-labelledby": `${B(r)}-range`
			}, [
				K("h2", {
					class: "card-heading",
					id: `${B(r)}-range`
				}, [q(Z, {
					name: "chart",
					badge: ""
				}), J(L(a.value.range), 1)], 8, Wv),
				K("form", {
					class: "savings-dates",
					onSubmit: i[3] ||= lo((e) => B(v).select(y.value, b.value), ["prevent"])
				}, [
					K("label", { for: `${B(r)}-from` }, [J(L(a.value.from), 1), jn(K("input", {
						id: `${B(r)}-from`,
						"onUpdate:modelValue": i[0] ||= (e) => y.value = e,
						type: "date",
						required: "",
						max: b.value || void 0
					}, null, 8, Kv), [[Qa, y.value]])], 8, Gv),
					K("label", { for: `${B(r)}-to` }, [J(L(a.value.to), 1), jn(K("input", {
						id: `${B(r)}-to`,
						"onUpdate:modelValue": i[1] ||= (e) => b.value = e,
						type: "date",
						required: "",
						min: y.value || void 0
					}, null, 8, Jv), [[Qa, b.value]])], 8, qv),
					K("button", Yv, L(a.value.apply), 1),
					K("button", {
						type: "button",
						disabled: B(v).loading.value,
						onClick: i[2] ||= (...e) => B(v).refresh && B(v).refresh(...e)
					}, L(a.value.refresh), 9, Xv)
				], 32),
				B(v).loading.value ? (W(), G("p", Zv, L(a.value.loading), 1)) : S.value ? (W(), G("p", Qv, L(S.value), 1)) : B(v).data.value ? (W(), G(U, { key: 2 }, [
					K("p", $v, L(g(B(v).data.value.selected.start_date)) + " – " + L(g(B(v).data.value.selected.end_date)), 1),
					K("h3", null, L(a.value.selected), 1),
					K("p", ey, L(m(B(v).data.value.selected.change)), 1),
					K("h3", { id: `${B(r)}-chart` }, L(a.value.chart), 9, ty),
					K("p", ny, L(a.value.chartHint), 1),
					O.value ? (W(), G(U, { key: 0 }, [(W(), G("svg", {
						ref_key: "chartElement",
						ref: T,
						class: "savings-chart",
						viewBox: `0 0 ${E.value} 240`,
						role: "img",
						"aria-labelledby": `${B(r)}-chart`,
						"aria-describedby": `${B(r)}-chart-description`
					}, [
						K("desc", { id: `${B(r)}-chart-description` }, L(a.value.net) + ": " + L(m(B(v).data.value.selected.change)) + ". " + L(a.value.table) + ". ", 9, iy),
						K("line", {
							x1: D.value.left - 2,
							x2: D.value.right + 2,
							y1: D.value.zero,
							y2: D.value.zero,
							class: "savings-chart__axis"
						}, null, 8, ay),
						K("text", {
							x: D.value.left - 8,
							y: "24",
							"text-anchor": "end"
						}, L(D.value.highLabel), 9, oy),
						K("text", {
							x: D.value.left - 8,
							y: "204",
							"text-anchor": "end"
						}, L(D.value.lowLabel), 9, sy),
						i[4] ||= K("text", {
							x: "10",
							y: "226"
						}, "EUR", -1),
						w.value.length ? (W(), G("text", {
							key: 0,
							x: D.value.left,
							y: "226"
						}, L(k(D.value.start)), 9, cy)) : Y("", !0),
						w.value.length > 1 ? (W(), G("text", {
							key: 1,
							x: D.value.right,
							y: "226",
							"text-anchor": "end"
						}, L(k(D.value.end)), 9, ly)) : Y("", !0),
						(W(!0), G(U, null, H(D.value.bars, (e, t) => (W(), G("rect", {
							key: t,
							x: e.x,
							y: e.y,
							width: e.width,
							height: e.height,
							class: I(["savings-chart__bar", { "savings-chart__bar--negative": (e.value ?? 0) < 0 }])
						}, [K("title", null, L(e.label) + ": " + L(m(e.value)), 1)], 10, uy))), 128))
					], 8, ry)), K("details", dy, [K("summary", null, L(a.value.table), 1), K("div", fy, [K("table", py, [K("thead", null, [K("tr", null, [
						K("th", null, L(a.value.from), 1),
						K("th", null, L(a.value.to), 1),
						K("th", null, L(a.value.net), 1)
					])]), K("tbody", null, [(W(!0), G(U, null, H(D.value.bars, (e, t) => (W(), G("tr", { key: t }, [
						K("td", null, L(e.label), 1),
						K("td", null, L(h(e.end)), 1),
						K("td", null, L(m(e.value)), 1)
					]))), 128))])])])])], 64)) : Y("", !0),
					!O.value || B(v).data.value.selected.change === null ? (W(), G("p", my, L(B(v).data.value.selected.change === null ? a.value.noData : a.value.noChartData), 1)) : Y("", !0)
				], 64)) : Y("", !0)
			], 8, Uv)) : Y("", !0),
			K("details", hy, [
				K("summary", null, L(a.value.explain), 1),
				K("p", null, L(a.value.netHint), 1),
				K("p", null, L(a.value.calendarHint), 1),
				K("p", null, L(a.value.rangeHint), 1)
			]),
			_.value && B(n)?.ready.value ? (W(), G("p", gy, L(_.value), 1)) : Y("", !0)
		]));
	}
}), [["styles", [".savings-view{gap:20px;min-width:0;margin-top:12px;display:grid}.savings-overview{display:contents}.savings-card{min-width:0;color:var(--primary-text-color,#212121);padding:24px}.savings-card h2{margin:0 0 20px;font-size:18px;font-weight:500;line-height:1.5}.savings-card h3{margin:20px 0 8px;font-size:16px;font-weight:500}.savings-card p{overflow-wrap:anywhere;line-height:1.6}.savings-card p:last-child{margin-bottom:0}.savings-large{font-variant-numeric:tabular-nums;margin:0 0 12px;font-size:28px;font-weight:500}.savings-progress__track{background:var(--divider-color,#e0e0e0);border-radius:8px;height:16px;overflow:hidden}.savings-progress__track span{background:var(--sax-green,var(--primary-color,#006e5c));height:100%;display:block}.savings-rows{margin:20px 0 0}.savings-rows>div{border-bottom:1px solid var(--divider-color,#e0e0e0);justify-content:space-between;gap:16px;padding:12px 0;line-height:1.5;display:flex}.savings-rows>div:last-child{border-bottom:0;padding-bottom:0}.savings-rows dd{text-align:right;font-variant-numeric:tabular-nums;margin:0}.savings-periods{grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:16px;display:grid}.savings-periods .savings-large{letter-spacing:-.03em;margin-bottom:0;display:block}.savings-periods h2{color:var(--sax-muted,var(--secondary-text-color,#556b70));margin-bottom:6px;font-size:16px}.savings-table-scroll{overflow-x:auto}.savings-table{border-collapse:collapse;font-variant-numeric:tabular-nums;width:100%;line-height:1.5}.savings-table th,.savings-table td{text-align:left;border-bottom:1px solid var(--divider-color,#e0e0e0);padding:10px 8px}.savings-table th:last-child,.savings-table td:last-child{text-align:right}.savings-dates{flex-wrap:wrap;align-items:end;gap:16px;display:flex}.savings-dates label{flex:180px;gap:8px;min-width:0;display:grid}.savings-dates input,.savings-dates button{box-sizing:border-box;font:inherit;border:1px solid var(--divider-color,#bdbdbd);background:var(--ha-card-background,var(--card-background-color,#fff));min-height:44px;color:var(--primary-text-color,#212121);border-radius:6px;padding:10px 12px}.savings-dates input{--lightningcss-light:initial;--lightningcss-dark: ;color-scheme:light dark;width:100%}@media (prefers-color-scheme:dark){.savings-dates input{--lightningcss-light: ;--lightningcss-dark:initial}}.savings-dates button{cursor:pointer;color:var(--primary-color,#0288d1)}.savings-dates button:disabled{opacity:.6;cursor:default}.savings-dates :focus-visible,.savings-card summary:focus-visible{outline:2px solid var(--primary-color,#03a9f4);outline-offset:3px}.savings-selected-dates,.savings-empty{color:var(--secondary-text-color,#666)}.savings-chart{width:100%;height:auto;display:block;overflow:visible}.savings-chart text{fill:var(--secondary-text-color,#666);font-size:12px}.savings-chart__axis{stroke:var(--primary-text-color,#212121);stroke-width:1px}.savings-chart__bar{fill:var(--sax-green,var(--primary-color,#006e5c))}.savings-chart__bar--negative{fill:var(--error-color,#db4437)}.savings-card summary{cursor:pointer;min-height:24px;font-weight:500;line-height:1.6}.savings-chart-table{margin-top:16px}.savings-status{margin:0;line-height:1.6}@container sax-content (width>=860px){.savings-view{grid-template-columns:repeat(2,minmax(0,1fr));align-items:start;gap:16px;margin-top:16px}.savings-view>*{grid-column:1/-1}.savings-overview{gap:16px;min-width:0;display:grid}.savings-overview:empty{display:none}.savings-view:has(>.savings-overview>section):has(>.savings-tariff)>:is(.savings-overview,.savings-tariff){grid-column:auto}.savings-card{padding:18px}.savings-card h2{margin-bottom:12px;font-size:16px}.savings-card h3{margin-top:16px;font-size:14px}.savings-card p{margin-top:10px;line-height:1.5}.savings-progress h3{margin-top:0}.savings-card .savings-large{margin-top:0;margin-bottom:8px;font-size:24px}.savings-rows{margin-top:12px}.savings-rows>div{gap:12px;padding:8px 0}.savings-rows dt{min-width:0}.savings-rows dd{flex-shrink:0;max-width:58%}.savings-periods{grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.savings-view:has(>.savings-tariff) .savings-periods{grid-template-columns:repeat(2,minmax(0,1fr))}.savings-periods .savings-card{padding:14px 16px}.savings-periods h2{margin-bottom:6px;font-size:14px}.savings-periods .savings-large{margin-bottom:0;font-size:22px}.savings-table th,.savings-table td{padding:7px 8px}.savings-dates{gap:12px}.savings-dates label{flex:0 220px;gap:6px}.savings-range .savings-selected-dates{margin-bottom:8px}.savings-range .savings-chart-hint{margin-top:0;margin-bottom:8px}.savings-chart-table{margin-top:12px}}@media (max-width:600px){.savings-view{gap:16px}.savings-card{padding:20px}.savings-rows>div{flex-wrap:wrap;gap:4px 16px}.savings-rows dd{margin-left:auto}}"]]]), vy = ["lang"], yy = { class: "topbar" }, by = { class: "header" }, xy = ["aria-label"], Sy = { class: "brand" }, Cy = { class: "brand-icon" }, wy = ["aria-label"], Ty = [
	"href",
	"aria-current",
	"onClick"
], Ey = {
	key: 0,
	class: "status",
	role: "alert"
}, Dy = { class: "page-title" }, Oy = ["href"], ky = {
	key: 0,
	class: "status",
	role: "status"
}, Ay = {
	key: 1,
	class: "status",
	role: "status"
}, jy = {
	key: 6,
	class: "status"
}, My = ["href"], Ny = /* @__PURE__ */ Ha(/* @__PURE__ */ Co(/* @__PURE__ */ Gn({
	__name: "Panel.ce",
	props: {
		hass: { type: Object },
		narrow: { type: Boolean },
		panel: { type: Object },
		route: { type: Object }
	},
	setup(e) {
		let t = e, n = Ga(), r = Cs(() => t.hass, () => t.panel?.config?.entry_id);
		Nn(ys, r);
		let i = X(() => t.hass?.language.toLowerCase().startsWith("de") ? "de" : "en"), a = X(() => ds[i.value]), o = X(() => !t.hass?.kioskMode && (t.narrow || t.hass?.dockedSidebar === "always_hidden")), s = X(() => `/${t.panel?.url_path || "sax-power-vue"}`), c = /* @__PURE__ */ z(t.route?.path ?? window.location.pathname), l = X(() => us(c.value, s.value)), u = X(() => ["dynamisches-laden", "ladeautomatik"].includes(l.value) ? "stromtarif" : l.value), d = X(() => u.value === "tarifvergleich");
		V([() => r.ready.value, () => {
			let e = r.entity("sensor", "economics_current_import_price")?.state?.attributes ?? {};
			return JSON.stringify([
				e.tariff_type,
				e.base_price_eur_kwh,
				e.feed_in_price_eur_kwh,
				e.windows,
				e.price_sensor_entity_id,
				e.all_low_tariffs_enabled,
				e.storage_charging
			]);
		}], ([e]) => {
			e && r.loadTariff().catch(() => {});
		}, { immediate: !0 });
		let f = X(() => ls.find((e) => e.path === u.value)), p = X(() => {
			let e = f.value;
			return e && "parent" in e ? e.parent : e?.path;
		}), m = X(() => {
			let e = u.value;
			return e === "ersparnis" ? ls.find((e) => e.path === "tarifvergleich") : ls.find((t) => "parent" in t && t.parent === e);
		}), h = /* @__PURE__ */ z();
		V(() => t.route?.path, (e) => {
			e !== void 0 && (c.value = e);
		}), V([l, u], ([e, t]) => {
			if (e === t) return;
			let n = `${s.value}/${t}`;
			c.value = n, window.history.replaceState(null, "", n), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !0 } })), vn(() => h.value?.focus());
		}, { immediate: !0 });
		function g() {
			c.value = window.location.pathname;
		}
		or(() => {
			window.addEventListener("popstate", g), window.addEventListener("location-changed", g);
		}), cr(() => {
			window.removeEventListener("popstate", g), window.removeEventListener("location-changed", g);
		});
		function _(e, t) {
			e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || (e.preventDefault(), window.location.pathname !== t && (window.history.pushState(null, "", t), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !1 } }))), g(), vn(() => h.value?.focus()));
		}
		function v() {
			n?.dispatchEvent(new CustomEvent("hass-toggle-menu", {
				bubbles: !0,
				composed: !0
			}));
		}
		return (t, n) => (W(), G("div", {
			class: I(["dashboard", { narrow: e.narrow }]),
			lang: i.value
		}, [K("div", yy, [K("header", by, [o.value ? (W(), G("button", {
			key: 0,
			class: "menu-button",
			type: "button",
			"aria-label": a.value.menu,
			onClick: v
		}, [...n[2] ||= [K("svg", {
			viewBox: "0 0 24 24",
			"aria-hidden": "true"
		}, [K("path", { d: "M4 6h16M4 12h16M4 18h16" })], -1)]], 8, xy)) : Y("", !0), K("div", Sy, [K("span", Cy, [q(Z, { name: "battery" })]), n[3] ||= K("span", null, "SAX Power", -1)])]), K("nav", {
			class: "navigation",
			"aria-label": a.value.navigation
		}, [(W(!0), G(U, null, H(B(cs), (e) => (W(), G("a", {
			key: e.path,
			href: `${s.value}/${e.path}`,
			"aria-current": p.value === e.path ? u.value === e.path ? "page" : "location" : void 0,
			onClick: (t) => _(t, `${s.value}/${e.path}`)
		}, [q(Z, { name: e.icon }, null, 8, ["name"]), J(L(e[i.value]), 1)], 8, Ty))), 128))], 8, wy)]), K("main", null, [B(r).error.value && !d.value ? (W(), G("p", Ey, L(B(r).error.value), 1)) : Y("", !0), (W(), G("section", {
			key: e.panel?.config?.entry_id,
			class: I(["section", { "section--overview": u.value === "allgemein" }]),
			"aria-labelledby": "section-heading"
		}, [
			K("div", Dy, [K("h1", {
				id: "section-heading",
				ref_key: "heading",
				ref: h,
				tabindex: "-1"
			}, [f.value && f.value.path !== "allgemein" ? (W(), yi(ss, {
				key: 0,
				page: f.value.path
			}, null, 8, ["page"])) : Y("", !0), J(L(f.value?.[i.value] ?? a.value.notFound), 1)], 512), m.value ? (W(), G("a", {
				key: 0,
				class: "section-link",
				href: `${s.value}/${m.value.path}`,
				onClick: n[0] ||= (e) => _(e, `${s.value}/${m.value.path}`)
			}, [J(L(m.value[i.value]), 1), q(Z, { name: "next" })], 8, Oy)) : Y("", !0)]),
			(W(), yi(er, null, [d.value ? (W(), yi(Ev, {
				key: 0,
				language: i.value,
				hass: e.hass,
				"storage-scope": e.panel?.config?.entry_id
			}, null, 8, [
				"language",
				"hass",
				"storage-scope"
			])) : Y("", !0)], 1024)),
			d.value ? Y("", !0) : (W(), G(U, { key: 0 }, [e.hass ? e.panel?.config?.entry_id ? u.value === "allgemein" ? (W(), yi(Hl, {
				key: 2,
				hass: e.hass,
				"entry-id": e.panel.config.entry_id,
				"base-path": s.value,
				onNavigate: _
			}, null, 8, [
				"hass",
				"entry-id",
				"base-path"
			])) : u.value === "netzdienliches-laden" ? (W(), yi(Qu, {
				key: 3,
				hass: e.hass
			}, null, 8, ["hass"])) : u.value === "stromtarif" || u.value === "laden" ? (W(), yi(ig, {
				key: 4,
				"charging-only": u.value === "laden",
				"base-path": s.value,
				onNavigate: _,
				hass: e.hass
			}, null, 8, [
				"charging-only",
				"base-path",
				"hass"
			])) : u.value === "ersparnis" ? (W(), yi(_y, {
				key: 5,
				hass: e.hass,
				"entry-id": e.panel?.config?.entry_id
			}, null, 8, ["hass", "entry-id"])) : (W(), G("div", jy, [K("p", null, L(a.value.notFoundDescription), 1), K("a", {
				href: `${s.value}/allgemein`,
				onClick: n[1] ||= (e) => _(e, `${s.value}/allgemein`)
			}, L(a.value.returnToOverview), 9, My)])) : (W(), G("p", Ay, L(a.value.missingEntry), 1)) : (W(), G("p", ky, L(a.value.loading), 1))], 64))
		], 2))])], 10, vy));
	}
}), [["styles", [":where(.sax-card){border:1px solid var(--sax-border,var(--divider-color,#dce5e5));border-radius:var(--sax-radius,var(--ha-card-border-radius,20px));background:var(--sax-surface,var(--card-background-color,#fff));min-width:0;box-shadow:var(--sax-shadow,var(--ha-card-box-shadow,0 2px 6px #1f383c0a))}.card-heading{overflow-wrap:break-word;align-items:center;gap:12px;min-width:0;display:flex}@container sax-content (width<=520px){.card-heading{gap:9px}}", ":host{height:100%;color:var(--primary-text-color,#152e32);background:var(--primary-background-color,#f4f7f7);font-family:var(--paper-font-body1_-_font-family,-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, sans-serif);font-size:14px;display:block}*{box-sizing:border-box}.dashboard{--primary-color:var(--sax-green);--text-primary-color:var(--sax-surface);--sax-surface:var(--card-background-color,#fff);--sax-border:var(--ha-card-border-color,var(--divider-color,#dce5e5));--sax-muted:var(--secondary-text-color,#556b70);--sax-green:color-mix(in srgb, #009978 58%, var(--primary-text-color,#152e32));--sax-radius:var(--ha-card-border-radius,20px);--sax-shadow:var(--ha-card-box-shadow,0 2px 6px #1f383c0a);min-height:100%;accent-color:var(--sax-green);container:sax-panel/inline-size}.topbar{background:var(--sax-surface);border-bottom:1px solid var(--sax-border);grid-template-columns:1fr auto 1fr;align-items:center;gap:12px;min-height:70px;padding:0 clamp(16px,3cqi,40px);display:grid}.header,.brand,.navigation,.navigation a,.section-link,.page-title{align-items:center;gap:9px;display:flex}.brand{white-space:nowrap;letter-spacing:-.04em;font-size:20px;font-weight:620}.brand-icon{color:#fff;background:#006e5c;border-radius:11px;place-items:center;width:34px;height:34px;display:grid}.brand-icon svg{width:23px;height:23px}.menu-button{width:44px;height:44px;color:inherit;cursor:pointer;background:0 0;border:0;border-radius:50%;place-items:center;margin-left:-10px;display:grid}.menu-button svg{fill:none;stroke:currentColor;stroke-width:1.75px;stroke-linecap:round;width:24px;height:24px}.navigation{align-self:stretch;gap:clamp(8px,2.2cqi,32px)}.navigation a,.section-link{min-height:44px;color:var(--sax-muted);gap:7px;padding:8px;font-size:15px;font-weight:500;text-decoration:none}.navigation a{border-bottom:3px solid #0000;align-self:stretch;padding-top:11px}.navigation a[aria-current]{border-color:var(--sax-green);color:var(--sax-green);font-weight:650}.navigation a:hover,.section-link:hover{color:var(--sax-green);background:color-mix(in srgb, var(--sax-green) 6%, transparent)}a{color:inherit;text-underline-offset:3px}a:focus-visible,button:focus-visible,summary:focus-visible{outline-offset:-3px;outline:2px solid}main{max-width:1360px;margin:0 auto;padding:22px 24px 36px}.section{overflow-wrap:anywhere;container:sax-content/inline-size}.page-title{flex-wrap:wrap;justify-content:space-between;margin-bottom:12px}.section-link{color:var(--sax-green);background:var(--sax-surface);border:1px solid var(--sax-border);border-radius:11px;padding:8px 14px}.section-link svg{width:16px}.section--overview .page-title{clip-path:inset(50%);width:1px;height:1px;margin:0;position:absolute;overflow:hidden}h1,h2{letter-spacing:-.025em;font-weight:550;line-height:1.35}h1{align-items:center;gap:12px;margin:0;font-size:26px;display:flex}h1:focus{outline:none}h2{margin:0 0 12px;font-size:18px}.status{line-height:1.6}@container sax-panel (width<=920px){.topbar{grid-template-columns:1fr auto}.navigation{gap:6px}}@container sax-panel (width<=735px){.topbar{grid-template-columns:1fr;gap:0;padding:0 12px}.header{min-height:54px;padding:8px 2px 2px}.navigation{justify-content:space-between;gap:2px}.navigation a{flex:auto;justify-content:center;padding-inline:4px;font-size:14px}main{padding:16px 12px 32px}h1{gap:7px;font-size:22px}.brand{font-size:18px}}@container sax-panel (width<=490px){.navigation svg{display:none}.page-title:has(.section-link) h1{font-size:20px}.section-link{gap:3px;padding:8px;font-size:14px}}@container sax-content (width<=360px){.page-title:has(.section-link){grid-template-columns:minmax(0,1fr) auto;gap:6px;display:grid}.page-title:has(.section-link) h1{font-size:18px}}"]]]));
customElements.get("sax-power-vue-panel") || customElements.define("sax-power-vue-panel", Ny);
//#endregion
export { Ny as SaxPowerVuePanel };
