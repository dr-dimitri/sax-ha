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
}, O = /-\w/g, k = D((e) => e.replace(O, (e) => e.slice(1).toUpperCase())), A = /\B([A-Z])/g, j = D((e) => e.replace(A, "-$1").toLowerCase()), ee = D((e) => e.charAt(0).toUpperCase() + e.slice(1)), M = D((e) => e ? `on${ee(e)}` : ""), N = (e, t) => !Object.is(e, t), te = (e, ...t) => {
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
}, F, ie = () => F ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function ae(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = _(r) ? le(r) : ae(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (_(e) || y(e)) return e;
}
var oe = /;(?![^(]*\))/g, se = /:([^]+)/, ce = /\/\*[^]*?\*\//g;
function le(e) {
	let t = {};
	return e.replace(ce, "").split(oe).forEach((e) => {
		if (e) {
			let n = e.split(se);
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
var _e = (e) => !!(e && e.__v_isRef === !0), L = (e) => _(e) ? e : e == null ? "" : d(e) || y(e) && (e.toString === x || !g(e.toString)) ? _e(e) ? L(e.value) : JSON.stringify(e, ve, 2) : String(e), ve = (e, t) => _e(t) ? ve(e, t.value) : f(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[ye(t, r) + " =>"] = n, e), {}) } : p(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => ye(e)) } : v(t) ? ye(t) : y(t) && !d(t) && !w(t) ? String(t) : t, ye = (e, t = "") => v(e) ? `Symbol(${e.description ?? t})` : e, be, xe = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && be && (be.active ? (this.parent = be, this.index = (be.scopes || (be.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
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
			let t = be;
			try {
				return be = this, e();
			} finally {
				be = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = be, be = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (be === this) be = this.prevScope;
			else {
				let e = be;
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
function Se() {
	return be;
}
function Ce(e, t = !1) {
	be && be.cleanups.push(e);
}
var we, Te = /* @__PURE__ */ new WeakSet(), Ee = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, be && (be.active ? be.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, Te.has(this) && (Te.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Ae(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, Ue(this), Ne(this);
		let e = we, t = ze;
		we = this, ze = !0;
		try {
			return this.fn();
		} finally {
			Pe(this), we = e, ze = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) Le(e);
			this.deps = this.depsTail = void 0, Ue(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? Te.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		Fe(this) && this.run();
	}
	get dirty() {
		return Fe(this);
	}
}, De = 0, Oe, ke;
function Ae(e, t = !1) {
	if (e.flags |= 8, t) {
		e.next = ke, ke = e;
		return;
	}
	e.next = Oe, Oe = e;
}
function je() {
	De++;
}
function Me() {
	if (--De > 0) return;
	if (ke) {
		let e = ke;
		for (ke = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; Oe;) {
		let t = Oe;
		for (Oe = void 0; t;) {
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
function Ne(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Pe(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), Le(r), Re(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function Fe(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (Ie(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function Ie(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === We) || (e.globalVersion = We, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Fe(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = we, r = ze;
	we = e, ze = !0;
	try {
		Ne(e);
		let n = e.fn(e._value);
		(t.version === 0 || N(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		we = n, ze = r, Pe(e), e.flags &= -3;
	}
}
function Le(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) Le(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function Re(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var ze = !0, Be = [];
function Ve() {
	Be.push(ze), ze = !1;
}
function He() {
	let e = Be.pop();
	ze = e === void 0 || e;
}
function Ue(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = we;
		we = void 0;
		try {
			t();
		} finally {
			we = e;
		}
	}
}
var We = 0, Ge = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, Ke = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!we || !ze || we === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== we) t = this.activeLink = new Ge(we, this), we.deps ? (t.prevDep = we.depsTail, we.depsTail.nextDep = t, we.depsTail = t) : we.deps = we.depsTail = t, qe(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = we.depsTail, t.nextDep = void 0, we.depsTail.nextDep = t, we.depsTail = t, we.deps === t && (we.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, We++, this.notify(e);
	}
	notify(e) {
		je();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			Me();
		}
	}
};
function qe(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) qe(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var Je = /* @__PURE__ */ new WeakMap(), Ye = /* @__PURE__ */ Symbol(""), Xe = /* @__PURE__ */ Symbol(""), Ze = /* @__PURE__ */ Symbol("");
function Qe(e, t, n) {
	if (ze && we) {
		let t = Je.get(e);
		t || Je.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new Ke()), r.map = t, r.key = n), r.track();
	}
}
function $e(e, t, n, r, i, a) {
	let o = Je.get(e);
	if (!o) {
		We++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (je(), t === "clear") o.forEach(s);
	else {
		let i = d(e), a = i && T(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === Ze || !v(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(Ze)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(Ye)), f(e) && s(o.get(Xe)));
				break;
			case "delete":
				i || (s(o.get(Ye)), f(e) && s(o.get(Xe)));
				break;
			case "set": f(e) && s(o.get(Ye));
		}
	}
	Me();
}
function et(e) {
	let t = /* @__PURE__ */ Vt(e);
	return t === e ? t : (Qe(t, "iterate", Ze), /* @__PURE__ */ zt(e) ? t : t.map(Ut));
}
function tt(e) {
	return Qe(e = /* @__PURE__ */ Vt(e), "iterate", Ze), e;
}
function nt(e, t) {
	return /* @__PURE__ */ Rt(e) ? Wt(/* @__PURE__ */ Lt(e) ? Ut(t) : t) : Ut(t);
}
var rt = {
	__proto__: null,
	[Symbol.iterator]() {
		return it(this, Symbol.iterator, (e) => nt(this, e));
	},
	concat(...e) {
		return et(this).concat(...e.map((e) => d(e) ? et(e) : e));
	},
	entries() {
		return it(this, "entries", (e) => (e[1] = nt(this, e[1]), e));
	},
	every(e, t) {
		return ot(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return ot(this, "filter", e, t, (e) => e.map((e) => nt(this, e)), arguments);
	},
	find(e, t) {
		return ot(this, "find", e, t, (e) => nt(this, e), arguments);
	},
	findIndex(e, t) {
		return ot(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return ot(this, "findLast", e, t, (e) => nt(this, e), arguments);
	},
	findLastIndex(e, t) {
		return ot(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return ot(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return ct(this, "includes", e);
	},
	indexOf(...e) {
		return ct(this, "indexOf", e);
	},
	join(e) {
		return et(this).join(e);
	},
	lastIndexOf(...e) {
		return ct(this, "lastIndexOf", e);
	},
	map(e, t) {
		return ot(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return lt(this, "pop");
	},
	push(...e) {
		return lt(this, "push", e);
	},
	reduce(e, ...t) {
		return st(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return st(this, "reduceRight", e, t);
	},
	shift() {
		return lt(this, "shift");
	},
	some(e, t) {
		return ot(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return lt(this, "splice", e);
	},
	toReversed() {
		return et(this).toReversed();
	},
	toSorted(e) {
		return et(this).toSorted(e);
	},
	toSpliced(...e) {
		return et(this).toSpliced(...e);
	},
	unshift(...e) {
		return lt(this, "unshift", e);
	},
	values() {
		return it(this, "values", (e) => nt(this, e));
	}
};
function it(e, t, n) {
	let r = tt(e), i = r[t]();
	return r !== e && !/* @__PURE__ */ zt(e) && (i._next = i.next, i.next = () => {
		let e = i._next();
		return e.done || (e.value = n(e.value)), e;
	}), i;
}
var at = Array.prototype;
function ot(e, t, n, r, i, a) {
	let o = tt(e), s = o !== e && !/* @__PURE__ */ zt(e), c = o[t];
	if (c !== at[t]) {
		let t = c.apply(e, a);
		return s ? Ut(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, nt(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function st(e, t, n, r) {
	let i = tt(e), a = i !== e && !/* @__PURE__ */ zt(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = nt(e, t)), n.call(this, t, nt(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? nt(e, c) : c;
}
function ct(e, t, n) {
	let r = /* @__PURE__ */ Vt(e);
	Qe(r, "iterate", Ze);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ Bt(n[0]) ? (n[0] = /* @__PURE__ */ Vt(n[0]), r[t](...n)) : i;
}
function lt(e, t, n = []) {
	Ve(), je();
	let r = (/* @__PURE__ */ Vt(e))[t].apply(e, n);
	return Me(), He(), r;
}
var ut = /* @__PURE__ */ e("__proto__,__v_isRef,__isVue"), dt = new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(v));
function ft(e) {
	v(e) || (e = String(e));
	let t = /* @__PURE__ */ Vt(this);
	return Qe(t, "has", e), t.hasOwnProperty(e);
}
var pt = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? jt : At : i ? kt : Ot).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = d(e);
		if (!r) {
			let e;
			if (a && (e = rt[t])) return e;
			if (t === "hasOwnProperty") return ft;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ Gt(e) ? e : n);
		if ((v(t) ? dt.has(t) : ut(t)) || (r || Qe(e, "get", t), i)) return o;
		if (/* @__PURE__ */ Gt(o)) {
			let e = a && T(t) ? o : o.value;
			return r && y(e) ? /* @__PURE__ */ Ft(e) : e;
		}
		return y(o) ? r ? /* @__PURE__ */ Ft(o) : /* @__PURE__ */ Nt(o) : o;
	}
}, mt = class extends pt {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = d(e) && T(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ Rt(i);
			if (!/* @__PURE__ */ zt(n) && !/* @__PURE__ */ Rt(n) && (i = /* @__PURE__ */ Vt(i), n = /* @__PURE__ */ Vt(n)), !a && /* @__PURE__ */ Gt(i) && !/* @__PURE__ */ Gt(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : u(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ Gt(e) ? e : r);
		return e === /* @__PURE__ */ Vt(r) && s && (o ? N(n, i) && $e(e, "set", t, n, i) : $e(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = u(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && $e(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return (!v(t) || !dt.has(t)) && Qe(e, "has", t), n;
	}
	ownKeys(e) {
		return Qe(e, "iterate", d(e) ? "length" : Ye), Reflect.ownKeys(e);
	}
}, ht = class extends pt {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, gt = /* @__PURE__ */ new mt(), _t = /* @__PURE__ */ new ht(), vt = /* @__PURE__ */ new mt(!0), yt = (e) => e, bt = (e) => Reflect.getPrototypeOf(e);
function xt(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ Vt(i), o = f(a), c = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, u = i[e](...r), d = n ? yt : t ? Wt : Ut;
		return !t && Qe(a, "iterate", l ? Xe : Ye), s(Object.create(u), { next() {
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
function St(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function Ct(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ Vt(r), a = /* @__PURE__ */ Vt(n);
			e || (N(n, a) && Qe(i, "get", n), Qe(i, "get", a));
			let { has: o } = bt(i), s = t ? yt : e ? Wt : Ut;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && Qe(/* @__PURE__ */ Vt(t), "iterate", Ye), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ Vt(n), i = /* @__PURE__ */ Vt(t);
			return e || (N(t, i) && Qe(r, "has", t), Qe(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ Vt(a), s = t ? yt : e ? Wt : Ut;
			return !e && Qe(o, "iterate", Ye), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return s(n, e ? {
		add: St("add"),
		set: St("set"),
		delete: St("delete"),
		clear: St("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ Vt(this), r = bt(n), i = /* @__PURE__ */ Vt(e), a = !t && !/* @__PURE__ */ zt(e) && !/* @__PURE__ */ Rt(e) ? i : e;
			return r.has.call(n, a) || N(e, a) && r.has.call(n, e) || N(i, a) && r.has.call(n, i) || (n.add(a), $e(n, "add", a, a)), this;
		},
		set(e, n) {
			!t && !/* @__PURE__ */ zt(n) && !/* @__PURE__ */ Rt(n) && (n = /* @__PURE__ */ Vt(n));
			let r = /* @__PURE__ */ Vt(this), { has: i, get: a } = bt(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ Vt(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? N(n, s) && $e(r, "set", e, n, s) : $e(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ Vt(this), { has: n, get: r } = bt(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ Vt(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && $e(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ Vt(this), t = e.size !== 0, n = e.clear();
			return t && $e(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = xt(r, e, t);
	}), n;
}
function wt(e, t) {
	let n = Ct(e, t);
	return (t, r, i) => r === "__v_isReactive" ? !e : r === "__v_isReadonly" ? e : r === "__v_raw" ? t : Reflect.get(u(n, r) && r in t ? n : t, r, i);
}
var Tt = { get: /* @__PURE__ */ wt(!1, !1) }, Et = { get: /* @__PURE__ */ wt(!1, !0) }, Dt = { get: /* @__PURE__ */ wt(!0, !1) }, Ot = /* @__PURE__ */ new WeakMap(), kt = /* @__PURE__ */ new WeakMap(), At = /* @__PURE__ */ new WeakMap(), jt = /* @__PURE__ */ new WeakMap();
function Mt(e) {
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
function Nt(e) {
	return /* @__PURE__ */ Rt(e) ? e : It(e, !1, gt, Tt, Ot);
}
// @__NO_SIDE_EFFECTS__
function Pt(e) {
	return It(e, !1, vt, Et, kt);
}
// @__NO_SIDE_EFFECTS__
function Ft(e) {
	return It(e, !0, _t, Dt, At);
}
function It(e, t, n, r, i) {
	if (!y(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = Mt(C(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function Lt(e) {
	return /* @__PURE__ */ Rt(e) ? /* @__PURE__ */ Lt(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Rt(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function zt(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Bt(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function Vt(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ Vt(t) : e;
}
function Ht(e) {
	return !u(e, "__v_skip") && Object.isExtensible(e) && ne(e, "__v_skip", !0), e;
}
var Ut = (e) => y(e) ? /* @__PURE__ */ Nt(e) : e, Wt = (e) => y(e) ? /* @__PURE__ */ Ft(e) : e;
// @__NO_SIDE_EFFECTS__
function Gt(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function R(e) {
	return qt(e, !1);
}
// @__NO_SIDE_EFFECTS__
function Kt(e) {
	return qt(e, !0);
}
function qt(e, t) {
	return /* @__PURE__ */ Gt(e) ? e : new Jt(e, t);
}
var Jt = class {
	constructor(e, t) {
		this.dep = new Ke(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ Vt(e), this._value = t ? e : Ut(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ zt(e) || /* @__PURE__ */ Rt(e);
		e = n ? e : /* @__PURE__ */ Vt(e), N(e, t) && (this._rawValue = e, this._value = n ? e : Ut(e), this.dep.trigger());
	}
};
function z(e) {
	return /* @__PURE__ */ Gt(e) ? e.value : e;
}
var Yt = {
	get: (e, t, n) => t === "__v_raw" ? e : z(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ Gt(i) && !/* @__PURE__ */ Gt(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function Xt(e) {
	return /* @__PURE__ */ Lt(e) ? e : new Proxy(e, Yt);
}
var Zt = class {
	constructor(e) {
		this.__v_isRef = !0, this._value = void 0;
		let t = this.dep = new Ke(), { get: n, set: r } = e(t.track.bind(t), t.trigger.bind(t));
		this._get = n, this._set = r;
	}
	get value() {
		return this._value = this._get();
	}
	set value(e) {
		this._set(e);
	}
};
function Qt(e) {
	return new Zt(e);
}
var $t = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new Ke(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = We - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && we !== this) return Ae(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return Ie(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function en(e, t, n = !1) {
	let r, i;
	return g(e) ? r = e : (r = e.get, i = e.set), new $t(r, i, n);
}
var tn = {}, nn = /* @__PURE__ */ new WeakMap(), rn = void 0;
function an(e, t = !1, n = rn) {
	if (n) {
		let t = nn.get(n);
		t || nn.set(n, t = []), t.push(e);
	}
}
function on(e, n, i = t) {
	let { immediate: a, deep: o, once: s, scheduler: l, augmentJob: u, call: f } = i, p = (e) => o ? e : /* @__PURE__ */ zt(e) || o === !1 || o === 0 ? sn(e, 1) : sn(e), m, h, _, v, y = !1, b = !1;
	if (/* @__PURE__ */ Gt(e) ? (h = () => e.value, y = /* @__PURE__ */ zt(e)) : /* @__PURE__ */ Lt(e) ? (h = () => p(e), y = !0) : d(e) ? (b = !0, y = e.some((e) => /* @__PURE__ */ Lt(e) || /* @__PURE__ */ zt(e)), h = () => e.map((e) => {
		if (/* @__PURE__ */ Gt(e)) return e.value;
		if (/* @__PURE__ */ Lt(e)) return p(e);
		if (g(e)) return f ? f(e, 2) : e();
	})) : h = g(e) ? n ? f ? () => f(e, 2) : e : () => {
		if (_) {
			Ve();
			try {
				_();
			} finally {
				He();
			}
		}
		let t = rn;
		rn = m;
		try {
			return f ? f(e, 3, [v]) : e(v);
		} finally {
			rn = t;
		}
	} : r, n && o) {
		let e = h, t = o === !0 ? Infinity : o;
		h = () => sn(e(), t);
	}
	let x = Se(), S = () => {
		m.stop(), x && x.active && c(x.effects, m);
	};
	if (s && n) {
		let e = n;
		n = (...t) => {
			let n = e(...t);
			return S(), n;
		};
	}
	let C = b ? Array(e.length).fill(tn) : tn, w = (e) => {
		if (m.flags & 1 && (m.dirty || e)) {
			if (n) {
				let t = m.run();
				if (e || o || y || (b ? t.some((e, t) => N(e, C[t])) : N(t, C))) {
					_ && _();
					let e = rn;
					rn = m;
					try {
						let e = [
							t,
							C === tn ? void 0 : b && C[0] === tn ? [] : C,
							v
						];
						C = t, f ? f(n, 3, e) : n(...e);
					} finally {
						rn = e;
					}
				}
			} else m.run();
		}
	};
	return u && u(w), m = new Ee(h), m.scheduler = l ? () => l(w, !1) : w, v = (e) => an(e, !1, m), _ = m.onStop = () => {
		let e = nn.get(m);
		if (e) {
			if (f) f(e, 4);
			else for (let t of e) t();
			nn.delete(m);
		}
	}, n ? a ? w(!0) : C = m.run() : l ? l(w.bind(null, !0), !0) : m.run(), S.pause = m.pause.bind(m), S.resume = m.resume.bind(m), S.stop = S, S;
}
function sn(e, t = Infinity, n) {
	if (t <= 0 || !y(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ Gt(e)) sn(e.value, t, n);
	else if (d(e)) for (let r = 0; r < e.length; r++) sn(e[r], t, n);
	else if (p(e) || f(e)) e.forEach((e) => {
		sn(e, t, n);
	});
	else if (w(e)) {
		for (let r in e) sn(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && sn(e[r], t, n);
	}
	return e;
}
//#endregion
//#region node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function cn(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		un(e, t, n);
	}
}
function ln(e, t, n, r) {
	if (g(e)) {
		let i = cn(e, t, n, r);
		return i && b(i) && i.catch((e) => {
			un(e, t, n);
		}), i;
	}
	if (d(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(ln(e[a], t, n, r));
		return i;
	}
}
function un(e, n, r, i = !0) {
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
			Ve(), cn(o, null, 10, [
				e,
				i,
				a
			]), He();
			return;
		}
	}
	dn(e, r, a, i, s);
}
function dn(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var fn = [], pn = -1, mn = [], hn = null, gn = 0, _n = /* @__PURE__ */ Promise.resolve(), vn = null;
function yn(e) {
	let t = vn || _n;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function bn(e) {
	let t = pn + 1, n = fn.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = fn[r], a = En(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function xn(e) {
	if (!(e.flags & 1)) {
		let t = En(e), n = fn[fn.length - 1];
		!n || !(e.flags & 2) && t >= En(n) ? fn.push(e) : fn.splice(bn(t), 0, e), e.flags |= 1, Sn();
	}
}
function Sn() {
	vn ||= _n.then(Dn);
}
function Cn(e) {
	if (!d(e)) hn && e.id === -1 ? hn.splice(gn + 1, 0, e) : e.flags & 1 || (mn.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) mn.push(e[t]);
	Sn();
}
function wn(e, t, n = pn + 1) {
	for (; n < fn.length; n++) {
		let t = fn[n];
		if (t && t.flags & 2) {
			if (e && t.id !== e.uid) continue;
			fn.splice(n, 1), n--, t.flags & 4 && (t.flags &= -2), t(), t.flags & 4 || (t.flags &= -2);
		}
	}
}
function Tn(e) {
	if (mn.length) {
		let e = [...new Set(mn)].sort((e, t) => En(e) - En(t));
		if (mn.length = 0, hn) {
			for (let t = 0; t < e.length; t++) hn.push(e[t]);
			return;
		}
		for (hn = e, gn = 0; gn < hn.length; gn++) {
			let e = hn[gn];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		hn = null, gn = 0;
	}
}
var En = (e) => e.id == null ? e.flags & 2 ? -1 : Infinity : e.id;
function Dn(e) {
	try {
		for (pn = 0; pn < fn.length; pn++) {
			let e = fn[pn];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), cn(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; pn < fn.length; pn++) {
			let e = fn[pn];
			e && (e.flags &= -2);
		}
		pn = -1, fn.length = 0, Tn(e), vn = null, (fn.length || mn.length) && Dn(e);
	}
}
var On = null, kn = null;
function An(e) {
	let t = On;
	return On = e, kn = e && e.type.__scopeId || null, t;
}
function jn(e, t = On, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && yi(-1);
		let i = An(t), a = hi.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = hi.length; e > a; e--) _i();
			An(i), r._d && yi(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function Mn(e, n) {
	if (On === null) return e;
	let r = Qi(On), i = e.dirs ||= [];
	for (let e = 0; e < n.length; e++) {
		let [a, o, s, c = t] = n[e];
		a && (g(a) && (a = {
			mounted: a,
			updated: a
		}), a.deep && sn(o), i.push({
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
		c && (Ve(), ln(c, n, 8, [
			e.el,
			s,
			e,
			t
		]), He());
	}
}
function Pn(e, t) {
	if (Ri) {
		let n = Ri.provides, r = Ri.parent && Ri.parent.provides;
		r === n && (n = Ri.provides = Object.create(r)), n[e] = t;
	}
}
function Fn(e, t, n = !1) {
	let r = zi();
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
	if (Gi) {
		if (c === "sync") {
			let e = Ln();
			f = e.__watcherHandles ||= [];
		} else if (!d) {
			let e = () => {};
			return e.stop = r, e.resume = r, e.pause = r, e;
		}
	}
	let p = Ri;
	u.call = (e, t, n) => ln(e, p, t, n);
	let m = !1;
	c === "post" ? u.scheduler = (e) => {
		$r(e, p && p.suspense);
	} : c !== "sync" && (m = !0, u.scheduler = (e, t) => {
		t ? e() : xn(e);
	}), u.augmentJob = (e) => {
		n && (e.flags |= 4), m && (e.flags |= 2, p && (e.id = p.uid, e.i = p));
	};
	let h = on(e, n, u);
	return Gi && (f ? f.push(h) : d && h()), h;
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
	let e = zi();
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
	let n = zi(), r = /* @__PURE__ */ Kt(null);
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
	let s = a.shapeFlag & 4 ? Qi(a.component) : a.el, l = o ? null : s, { i: f, r: p } = e, m = n && n.r, h = f.refs === t ? f.refs = {} : f.refs, v = f.setupState, y = /* @__PURE__ */ Vt(v), b = v === t ? i : (e) => !Yn(h, e) && u(y, e), x = (e, t) => !(t && Yn(h, t));
	if (m != null && m !== p) {
		if (Qn(n), _(m)) h[m] = null, b(m) && (v[m] = null);
		else if (/* @__PURE__ */ Gt(m)) {
			let e = n;
			x(m, e.k) && (m.value = null), e.k && (h[e.k] = null);
		}
	}
	if (g(p)) cn(p, f, 12, [l, h]);
	else {
		let t = _(p), n = /* @__PURE__ */ Gt(p);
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
ie().requestIdleCallback, ie().cancelIdleCallback;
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
		let n = zi(), r = n.ctx;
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
				t && Pi(t, a.parent, e);
			}, s);
		}, r.deactivate = (e) => {
			let t = e.component;
			ci(t.m), ci(t.a), l(e, f, null, 1, s), $r(() => {
				t.da && te(t.da);
				let n = e.props && e.props.onVnodeUnmounted;
				n && Pi(n, t.parent, e), t.isDeactivated = !0;
			}, s);
		};
		function p(e) {
			rr(e), u(e, n, s, !0);
		}
		function m(e) {
			i.forEach((t, n) => {
				let r = $i($n(t) ? t.type.__asyncResolved || {} : t.type);
				r && !e(r) && h(n);
			});
		}
		function h(e) {
			let t = i.get(e);
			t && (!o || !Ci(t, o)) ? p(t) : o && rr(o), i.delete(e), a.delete(e);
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
			if (!Si(r) || !(r.shapeFlag & 4) && !(r.shapeFlag & 128)) return o = null, r;
			let s = ir(r);
			if (s.type === pi) return o = null, s;
			let c = s.type, l = $i($n(s) ? s.type.__asyncResolved || {} : c), { include: u, exclude: d, max: f } = e;
			if (u && (!l || !nr(u, l)) || d && l && nr(d, l)) return s.shapeFlag &= -257, o = s, r;
			let p = s.key == null ? c : s.key, m = i.get(p);
			return s.el && (s = Oi(s), r.shapeFlag & 128 && (r.ssContent = s)), g = p, m ? (s.el = m.el, s.component = m.component, s.transition && Gn(s, s.transition), s.shapeFlag |= 512, a.delete(p), a.add(p)) : (a.add(p), f && a.size > parseInt(f, 10) && h(a.values().next().value)), s.shapeFlag |= 256, o = s, ui(r.type) ? r : s;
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
function ar(e, t, n = Ri, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			Ve();
			let i = Hi(n), a = ln(t, n, e, r);
			return i(), He(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var or = (e) => (t, n = Ri) => {
	(!Gi || e === "sp") && ar(e, (...e) => t(...e), n);
}, sr = or("m"), cr = or("u"), lr = or("bum"), ur = /* @__PURE__ */ Symbol.for("v-ndc");
function H(e, t, n, r) {
	let i, a = n && n[r], o = d(e);
	if (o || _(e)) {
		let n = o && /* @__PURE__ */ Lt(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ zt(e), s = /* @__PURE__ */ Rt(e), e = tt(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? Wt(Ut(e[n])) : Ut(e[n]) : e[n], n, void 0, a && a[n]);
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
	if (n ??= {}, On.ce || On.parent && $n(On.parent) && On.parent.ce) {
		let e = a != null && n.key == null ? s({}, n, { key: a }) : n, i = Object.keys(e).length > 0;
		return t !== "default" && (e.name = t), W(), xi(U, null, [q("slot", e, r && r())], i ? -2 : 64);
	}
	let o = e[t];
	o && o._c && (o._d = !1);
	let c = hi.length;
	W();
	let l;
	try {
		let i = o && pr(o(n)), s = n.key || a || i && i.key;
		l = xi(U, { key: (s && !v(s) ? s : `_${t}`) + (!i && r ? "_fb" : "") }, i || (r ? r() : []), i && e._ === 1 ? 64 : -2);
	} catch (e) {
		for (let e = hi.length; e > c; e--) _i();
		throw e;
	} finally {
		o && o._c && (o._d = !0);
	}
	return !i && l.scopeId && (l.slotScopeIds = [l.scopeId + "-s"]), l;
}
function pr(e) {
	return e.some((e) => !Si(e) || !(e.type === pi || e.type === U && !pr(e.children))) ? e : null;
}
var mr = (e) => e ? Wi(e) ? Qi(e) : mr(e.parent) : null, hr = /* @__PURE__ */ s(/* @__PURE__ */ Object.create(null), {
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
		xn(e.update);
	},
	$nextTick: (e) => e.n ||= yn.bind(e.proxy),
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
		if (d) return n === "$attrs" && Qe(e.attrs, "get", ""), d(e);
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
			version: ta,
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
					return u.appContext = i, s === !0 ? s = "svg" : s === !1 && (s = void 0), o && t ? t(u, a) : e(u, a, s), c = !0, l._container = a, a.__vue_app__ = l, Qi(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				c && (ln(o, l._instance, 16), e(null, l._container), delete l._container.__vue_app__);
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
	let i = zi(), a = k(n), o = j(n), s = Tr(e, a), c = Qt((s, c) => {
		let l, u = t, d;
		return Rn(() => {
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
var Tr = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${k(t)}Modifiers`] || e[`${j(t)}Modifiers`];
function Er(e, n, ...r) {
	if (e.isUnmounted) return;
	let i = e.vnode.props || t, a = r, o = n.startsWith("update:"), s = o && Tr(i, n.slice(7));
	s && (s.trim && (a = r.map((e) => _(e) ? e.trim() : e)), s.number && (a = a.map(P)));
	let c, l = i[c = M(n)] || i[c = M(k(n))];
	!l && o && (l = i[c = M(j(n))]), l && ln(l, e, 6, a);
	let u = i[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		e.emitted[c] = !0, ln(u, e, 6, a);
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
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: s, attrs: c, emit: l, render: u, renderCache: d, props: f, data: p, setupState: m, ctx: h, inheritAttrs: g } = e, _ = An(e), v, y;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			v = Ai(u.call(t, e, d, f, m, p, h)), y = c;
		} else {
			let e = t;
			v = Ai(e.length > 1 ? e(f, {
				attrs: c,
				slots: s,
				emit: l
			}) : e(f, null)), y = t.props ? c : Ar(c);
		}
	} catch (t) {
		hi.length = 0, un(t, e, 1), v = q(pi);
	}
	let b = v;
	if (y && g !== !1) {
		let e = Object.keys(y), { shapeFlag: t } = b;
		e.length && t & 7 && (a && e.some(o) && (y = jr(y, a)), b = Oi(b, y, !1, !0));
	}
	return n.dirs && (b = Oi(b, null, !1, !0), b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs), n.transition && Gn(Vn(b.type) && Wn(b) || b, n.transition), v = b, An(_), v;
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
	return n === "style" && y(r) && y(i) ? !he(r, i) : r !== i;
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
	e.props = n ? r ? i : /* @__PURE__ */ Pt(i) : e.type.props ? i : a, e.attrs = a;
}
function Br(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ Vt(i), [c] = e.propsOptions, l = !1;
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
	l && $e(e.attrs, "set", "");
}
function Vr(e, n, r, i) {
	let [a, o] = e.propsOptions, s = !1, c;
	if (n) for (let t in n) {
		if (E(t)) continue;
		let l = n[t], d;
		a && u(a, d = k(t)) ? !o || !o.includes(d) ? r[d] = l : (c ||= {})[d] = l : Or(e.emitsOptions, t) || (!(t in i) || l !== i[t]) && (i[t] = l, s = !0);
	}
	if (o) {
		let n = /* @__PURE__ */ Vt(r), i = c || t;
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
					let o = Hi(i);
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
var Gr = (e) => e === "_" || e === "_ctx" || e === "$stable", Kr = (e) => d(e) ? e.map(Ai) : [Ai(e)], qr = (e, t, n) => {
	if (t._n) return t;
	let r = jn((...e) => Kr(t(...e)), n);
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
	let a = ie();
	a.__VUE__ = !0;
	let { insert: o, remove: s, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = r, insertStaticContent: _ } = e, v = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !Ci(e, t) && (r = fe(e), ce(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null);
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
				ee(e, t, n, r, i, a, o, s, c);
				break;
			default: d & 1 ? w(e, t, n, r, i, a, o, s, c) : d & 6 ? M(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, he);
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
			"value" in m && c(d, "value", null, m.value, a), (f = m.onVnodeBeforeMount) && Pi(f, r, e);
		}
		_ && Nn(e, null, r, "beforeMount");
		let v = ii(i, g);
		v && g.beforeEnter(d), o(d, t, n), ((f = m && m.onVnodeMounted) || v || _) && $r(() => {
			try {
				f && Pi(f, r, e), v && g.enter(d), _ && Nn(e, null, r, "mounted");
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
			let c = e[l] = s ? ji(e[l]) : Ai(e[l]);
			v(null, c, t, n, r, i, a, o, s);
		}
	}, k = (e, n, r, i, a, o, s) => {
		let l = n.el = e.el, { patchFlag: u, dynamicChildren: d, dirs: f } = n;
		u |= e.patchFlag & 16;
		let m = e.props || t, h = n.props || t, g;
		if (r && ri(r, !1), (g = h.onVnodeBeforeUpdate) && Pi(g, r, n, e), f && Nn(n, e, r, "beforeUpdate"), r && ri(r, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (u = 0, s = !1, d = null), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? A(e.dynamicChildren, d, l, r, i, ni(n, a), o) : s || F(e, n, l, null, r, i, ni(n, a), o, !1), u > 0) {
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
			g && Pi(g, r, n, e), f && Nn(n, e, r, "updated");
		}, i);
	}, A = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el && (c.type === U || !Ci(c, l) || c.shapeFlag & 198) ? m(c.el) : n;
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
	}, ee = (e, t, n, r, i, a, s, c, l) => {
		let d = t.el = e ? e.el : u(""), f = t.anchor = e ? e.anchor : u(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), O(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (A(e.dynamicChildren, m, n, i, a, s, c), (t.key != null || i && t === i.subTree) && ai(e, t, !0)) : F(e, t, n, f, i, a, s, c, l);
	}, M = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : N(t, n, r, i, a, o, c) : ne(e, t, c);
	}, N = (e, t, n, r, i, a, o) => {
		let s = e.component = Li(e, r, i);
		if (er(e) && (s.ctx.renderer = he), Ki(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, P, o), !e.el) {
				let r = s.subTree = q(pi);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else P(s, e, t, n, i, a, o);
	}, ne = (e, t, n) => {
		let r = t.component = e.component;
		if (Mr(e, t, n)) {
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
					let n = si(e);
					if (n) {
						t && (t.el = c.el, re(e, t, o)), n.asyncDep.then(() => {
							$r(() => {
								e.isUnmounted || l();
							}, i);
						});
						return;
					}
				}
				let u = t, d;
				ri(e, !1), t ? (t.el = c.el, re(e, t, o)) : t = c, n && te(n), (d = t.props && t.props.onVnodeBeforeUpdate) && Pi(d, s, t, c), ri(e, !0);
				let f = kr(e), p = e.subTree;
				e.subTree = f, v(p, f, m(p.el), fe(p), e, i, a), t.el = f.el, u === null && Fr(e, f.el), r && $r(r, i), (d = t.props && t.props.onVnodeUpdated) && $r(() => Pi(d, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = $n(t);
				if (ri(e, !1), l && te(l), !m && (o = c && c.onVnodeBeforeMount) && Pi(o, d, t), ri(e, !0), s && _e) {
					let t = () => {
						e.subTree = kr(e), _e(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = kr(e);
					v(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && $r(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					$r(() => Pi(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && $n(d.vnode) && d.vnode.shapeFlag & 256) && e.a && $r(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new Ee(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => xn(u), ri(e, !0), l();
	}, re = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, Br(e, t.props, r, n), Qr(e, t.children, n), Ve(), wn(e), He();
	}, F = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, u = e ? e.shapeFlag : 0, d = t.children, { patchFlag: f, shapeFlag: m } = t;
		if (f > 0) {
			if (f & 128) {
				oe(l, d, n, r, i, a, o, s, c);
				return;
			}
			if (f & 256) {
				ae(l, d, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (u & 16 && de(l, i, a), d !== l && p(n, d)) : u & 16 ? m & 16 ? oe(l, d, n, r, i, a, o, s, c) : de(l, i, a, !0) : (u & 8 && p(n, ""), m & 16 && O(d, n, r, i, a, o, s, c));
	}, ae = (e, t, r, i, a, o, s, c, l) => {
		e ||= n, t ||= n;
		let u = e.length, d = t.length, f = Math.min(u, d), p = 0;
		for (; p < f; p++) {
			let n = t[p] = l ? ji(t[p]) : Ai(t[p]);
			v(e[p], n, r, null, a, o, s, c, l);
		}
		u > d ? de(e, a, o, !0, !1, f) : O(t, r, i, a, o, s, c, l, f);
	}, oe = (e, t, r, i, a, o, s, c, l) => {
		let u = 0, d = t.length, f = e.length - 1, p = d - 1;
		for (; u <= f && u <= p;) {
			let n = e[u], i = t[u] = l ? ji(t[u]) : Ai(t[u]);
			if (Ci(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			u++;
		}
		for (; u <= f && u <= p;) {
			let n = e[f], i = t[p] = l ? ji(t[p]) : Ai(t[p]);
			if (Ci(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			f--, p--;
		}
		if (u > f) {
			if (u <= p) {
				let e = p + 1, n = e < d ? t[e].el : i;
				for (; u <= p;) v(null, t[u] = l ? ji(t[u]) : Ai(t[u]), r, n, a, o, s, c, l), u++;
			}
		} else if (u > p) for (; u <= f;) ce(e[u], a, o, !0), u++;
		else {
			let m = u, h = u, g = /* @__PURE__ */ new Map();
			for (u = h; u <= p; u++) {
				let e = t[u] = l ? ji(t[u]) : Ai(t[u]);
				e.key != null && g.set(e.key, u);
			}
			let _, y = 0, b = p - h + 1, x = !1, S = 0, C = Array(b);
			for (u = 0; u < b; u++) C[u] = 0;
			for (u = m; u <= f; u++) {
				let n = e[u];
				if (y >= b) {
					ce(n, a, o, !0);
					continue;
				}
				let i;
				if (n.key != null) i = g.get(n.key);
				else for (_ = h; _ <= p; _++) if (C[_ - h] === 0 && Ci(n, t[_])) {
					i = _;
					break;
				}
				i === void 0 ? ce(n, a, o, !0) : (C[i - h] = u + 1, i >= S ? S = i : x = !0, v(n, t[i], r, null, a, o, s, c, l), y++);
			}
			let w = x ? oi(C) : n;
			for (_ = w.length - 1, u = b - 1; u >= 0; u--) {
				let e = h + u, n = t[e], f = t[e + 1], p = e + 1 < d ? f.el || li(f) : i;
				C[u] === 0 ? v(null, n, r, p, a, o, s, c, l) : x && (_ < 0 || u !== w[_] ? se(n, r, p, 2) : _--);
			}
		}
	}, se = (e, t, n, r, i = null) => {
		let { el: a, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) {
			se(e.component.subTree, t, n, r);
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
			for (let e = 0; e < u.length; e++) se(u[e], t, n, r);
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
	}, ce = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if (d === -2 && (i = !1), s != null && (Ve(), Zn(s, null, n, e, !0), He()), p != null && (t.renderCache[p] = void 0), u & 256) {
			t.ctx.deactivate(e);
			return;
		}
		let h = u & 1 && f, g = !$n(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && Pi(_, t, e), u & 6) ue(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && Nn(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, he, r) : l && !l.hasOnce && (a !== U || d > 0 && d & 64) ? de(l, t, n, !1, !0) : (a === U && d & 384 || !i && u & 16) && de(c, t, n), r && le(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && $r(() => {
			_ && Pi(_, t, e), h && Nn(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, le = (e) => {
		let { type: t, el: n, anchor: r, transition: i } = e;
		if (t === U) {
			I(n, r);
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
	}, I = (e, t) => {
		let n;
		for (; e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, ue = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		ci(c), ci(l), r && te(r), i.stop(), a && (a.flags |= 8, ce(o, e, t, n)), s && $r(s, t), $r(() => {
			e.isUnmounted = !0;
		}, t);
	}, de = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) ce(e[o], t, n, r, i);
	}, fe = (e) => {
		if (e.shapeFlag & 6) return fe(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[Bn];
		return n ? h(n) : t;
	}, pe = !1, me = (e, t, n) => {
		let r;
		e == null ? t._vnode && (ce(t._vnode, null, null, !0), r = t._vnode.component) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e, pe ||= (pe = !0, wn(r), Tn(), !1);
	}, he = {
		p: v,
		um: ce,
		m: se,
		r: le,
		mt: N,
		mc: O,
		pc: F,
		pbc: A,
		n: fe,
		o: e
	}, ge, _e;
	return i && ([ge, _e] = i(he)), {
		render: me,
		hydrate: ge,
		createApp: Sr(me, ge)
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
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = ji(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && ai(t, a)), a.type === fi && (a.patchFlag === -1 && (a = i[e] = ji(a)), a.el = t.el), a.type === pi && !a.el && (a.el = t.el);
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
	t && t.pendingBranch ? d(e) ? t.effects.push(...e) : t.effects.push(e) : Cn(e);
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
	return bi(K(e, t, n, r, i, a, !0));
}
function xi(e, t, n, r, i) {
	return bi(q(e, t, n, r, i, !0));
}
function Si(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function Ci(e, t) {
	return e.type === t.type && e.key === t.key;
}
var wi = ({ key: e }) => e ?? null, Ti = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : _(e) || /* @__PURE__ */ Gt(e) || g(e) ? {
	i: On,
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
		key: t && wi(t),
		ref: t && Ti(t),
		scopeId: kn,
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
		ctx: On
	};
	return s ? (Mi(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= _(n) ? 8 : 16), vi > 0 && !o && gi && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && gi.push(c), c;
}
var q = Ei;
function Ei(e, t = null, n = null, r = 0, i = null, a = !1) {
	if ((!e || e === ur) && (e = pi), Si(e)) {
		let r = Oi(e, t, !0);
		return n && Mi(r, n), vi > 0 && !a && gi && (r.shapeFlag & 6 ? gi[gi.indexOf(e)] = r : gi.push(r)), r.patchFlag = -2, r;
	}
	if (ea(e) && (e = e.__vccOpts), t) {
		t = Di(t);
		let { class: e, style: n } = t;
		e && !_(e) && (t.class = I(e)), y(n) && (/* @__PURE__ */ Bt(n) && !d(n) && (n = s({}, n)), t.style = ae(n));
	}
	let o = _(e) ? 1 : ui(e) ? 128 : Vn(e) ? 64 : y(e) ? 4 : g(e) ? 2 : 0;
	return K(e, t, n, r, i, o, a, !0);
}
function Di(e) {
	return e ? /* @__PURE__ */ Bt(e) || Rr(e) ? s({}, e) : e : null;
}
function Oi(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? Ni(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && wi(l),
		ref: t && t.ref ? n && a ? d(a) ? a.concat(Ti(t)) : [a, Ti(t)] : Ti(t) : a,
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
		ssContent: e.ssContent && Oi(e.ssContent),
		ssFallback: e.ssFallback && Oi(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce
	};
	return c && r && Gn(u, c.clone(u)), u;
}
function J(e = " ", t = 0) {
	return q(fi, null, e, t);
}
function ki(e, t) {
	let n = q(mi, null, e);
	return n.staticCount = t, n;
}
function Y(e = "", t = !1) {
	return t ? (W(), xi(pi, null, e)) : q(pi, null, e);
}
function Ai(e) {
	return e == null || typeof e == "boolean" ? q(pi) : d(e) ? q(U, null, e.slice()) : Si(e) ? ji(e) : q(fi, null, String(e));
}
function ji(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : Oi(e);
}
function Mi(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (d(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), Mi(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !Rr(t) ? t._ctx = On : r === 3 && On && (On.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (g(t)) {
		if (r & 65) {
			Mi(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: On
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [J(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function Ni(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = I([t.class, r.class]));
		else if (e === "style") t.style = ae([t.style, r.style]);
		else if (a(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(d(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !o(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function Pi(e, t, n, r = null) {
	ln(e, t, 7, [n, r]);
}
var Fi = br(), Ii = 0;
function Li(e, n, r) {
	let i = e.type, a = (n ? n.appContext : e.appContext) || Fi, o = {
		uid: Ii++,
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
		scope: new xe(!0),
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
var Ri = null, zi = () => Ri || On, Bi, Vi;
{
	let e = ie(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	Bi = t("__VUE_INSTANCE_SETTERS__", (e) => Ri = e), Vi = t("__VUE_SSR_SETTERS__", (e) => Gi = e);
}
var Hi = (e) => {
	let t = Ri;
	return Bi(e), e.scope.on(), () => {
		e.scope.off(), Bi(t);
	};
}, Ui = () => {
	Ri && Ri.scope.off(), Bi(null);
};
function Wi(e) {
	return e.vnode.shapeFlag & 4;
}
var Gi = !1;
function Ki(e, t = !1, n = !1) {
	t && Vi(t);
	let { props: r, children: i } = e.vnode, a = Wi(e);
	zr(e, r, a, t), Zr(e, i, n || t);
	let o = a ? qi(e, t) : void 0;
	return t && Vi(!1), o;
}
function qi(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, _r);
	let { setup: r } = n;
	if (r) {
		Ve();
		let n = e.setupContext = r.length > 1 ? Zi(e) : null, i = Hi(e), a = cn(r, e, 0, [e.props, n]), o = b(a);
		if (He(), i(), (o || e.sp) && !$n(e) && qn(e), o) {
			if (a.then(Ui, Ui), t) return a.then((n) => {
				Vi(!0);
				try {
					Ji(e, n, t);
				} finally {
					Vi(!1);
				}
			}).catch((t) => {
				un(t, e, 0);
			});
			e.asyncDep = a;
		} else Ji(e, a, t);
	} else Yi(e, t);
}
function Ji(e, t, n) {
	g(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : y(t) && (e.setupState = Xt(t)), Yi(e, n);
}
function Yi(e, t, n) {
	let i = e.type;
	e.render ||= i.render || r;
}
var Xi = { get(e, t) {
	return Qe(e, "get", ""), e[t];
} };
function Zi(e) {
	return {
		attrs: new Proxy(e.attrs, Xi),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function Qi(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(Xt(Ht(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in hr) return hr[n](e);
		},
		has(e, t) {
			return t in e || t in hr;
		}
	}) : e.proxy;
}
function $i(e, t = !0) {
	return g(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function ea(e) {
	return g(e) && "__vccOpts" in e;
}
var X = (e, t) => /* @__PURE__ */ en(e, t, Gi), ta = "3.5.42", na = void 0, ra = typeof window < "u" && window.trustedTypes;
if (ra) try {
	na = /* @__PURE__ */ ra.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var ia = na ? (e) => na.createHTML(e) : (e) => e, aa = "http://www.w3.org/2000/svg", oa = "http://www.w3.org/1998/Math/MathML", sa = typeof document < "u" ? document : null, ca = sa && /* @__PURE__ */ sa.createElement("template"), la = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? sa.createElementNS(aa, e) : t === "mathml" ? sa.createElementNS(oa, e) : n ? sa.createElement(e, { is: n }) : sa.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => sa.createTextNode(e),
	createComment: (e) => sa.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => sa.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			ca.innerHTML = ia(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = ca.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, ua = /* @__PURE__ */ Symbol("_vtc");
function da(e, t, n) {
	let r = e[ua];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var fa = /* @__PURE__ */ Symbol("_vod"), pa = /* @__PURE__ */ Symbol("_vsh"), ma = {
	name: "show",
	beforeMount(e, { value: t }, { transition: n }) {
		e[fa] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : ha(e, t);
	},
	mounted(e, { value: t }, { transition: n }) {
		n && t && n.enter(e);
	},
	updated(e, { value: t, oldValue: n }, { transition: r }) {
		!t != !n && (r ? t ? (r.beforeEnter(e), ha(e, !0), r.enter(e)) : r.leave(e, () => {
			ha(e, !1);
		}) : ha(e, t));
	},
	beforeUnmount(e, { value: t }) {
		ha(e, t);
	}
};
function ha(e, t) {
	e.style.display = t ? e[fa] : "none", e[pa] = !t;
}
var ga = /* @__PURE__ */ Symbol(""), _a = /(?:^|;)\s*display\s*:/;
function va(e, t, n) {
	let r = e.style, i = _(n), a = !1;
	if (n && !i) {
		if (t) {
			if (_(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? ba(r, t, "");
			}
			else for (let e in t) n[e] ?? ba(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? ba(r, i, "") : wa(e, i, !_(t) && t ? t[i] : void 0, o) || ba(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[ga];
			e && (n += ";" + e), r.cssText = n, a = _a.test(n);
		}
	} else t && e.removeAttribute("style");
	fa in e && (e[fa] = a ? r.display : "", e[pa] && (r.display = "none"));
}
var ya = /\s*!important$/;
function ba(e, t, n) {
	if (d(n)) n.forEach((n) => ba(e, t, n));
	else if (n ??= "", t.startsWith("--")) ya.test(n) ? e.setProperty(t, n.replace(ya, ""), "important") : e.setProperty(t, n);
	else {
		let r = Ca(e, t);
		ya.test(n) ? e.setProperty(j(r), n.replace(ya, ""), "important") : e[r] = n;
	}
}
var xa = [
	"Webkit",
	"Moz",
	"ms"
], Sa = {};
function Ca(e, t) {
	let n = Sa[t];
	if (n) return n;
	let r = k(t);
	if (r !== "filter" && r in e) return Sa[t] = r;
	r = ee(r);
	for (let n = 0; n < xa.length; n++) {
		let i = xa[n] + r;
		if (i in e) return Sa[t] = i;
	}
	return t;
}
function wa(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && _(r) && n === r;
}
var Ta = "http://www.w3.org/1999/xlink";
function Ea(e, t, n, r, i, a = de(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Ta, t.slice(6, t.length)) : e.setAttributeNS(Ta, t, n) : n == null || a && !fe(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : v(n) ? String(n) : n);
}
function Da(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? ia(n) : n);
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
function Oa(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function ka(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var Aa = /* @__PURE__ */ Symbol("_vei");
function ja(e, t, n, r, i = null) {
	let a = e[Aa] || (e[Aa] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = Pa(t);
		r ? Oa(e, n, a[t] = Ra(r, i), s) : o && (ka(e, n, o, s), a[t] = void 0);
	}
}
var Ma = /(Once|Passive|Capture)$/, Na = /^on:?(?:Once|Passive|Capture)$/;
function Pa(e) {
	let t, n;
	for (; (n = e.match(Ma)) && !Na.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : j(e.slice(2)), t];
}
var Fa = 0, Ia = /* @__PURE__ */ Promise.resolve(), La = () => Fa ||= (Ia.then(() => Fa = 0), Date.now());
function Ra(e, t) {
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
				e && ln(e, t, 5, a);
			}
		} else ln(r, t, 5, [e]);
	};
	return n.value = e, n.attached = La(), n;
}
var za = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Ba = (e, t, n, r, i, s) => {
	let c = i === "svg";
	t === "class" ? da(e, r, c) : t === "style" ? va(e, n, r) : a(t) ? o(t) || ja(e, t, n, r, s) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : Va(e, t, r, c)) ? (Da(e, t, r), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Ea(e, t, r, c, s, t !== "value")) : e._isVueCE && (Ha(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !_(r))) ? Da(e, k(t), r, s, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), Ea(e, t, r, c));
};
function Va(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && za(t) && g(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return za(t) && _(n) ? !1 : t in e;
}
function Ha(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = k(t);
	return Array.isArray(n) ? n.some((e) => k(e) === r) : Object.keys(n).some((e) => k(e) === r);
}
var Ua = {};
// @__NO_SIDE_EFFECTS__
function Wa(e, t, n) {
	let r = /* @__PURE__ */ V(e, t);
	w(r) && (r = s({}, r, t));
	class i extends Ka {
		constructor(e) {
			super(r, e, n);
		}
	}
	return i.def = r, i;
}
var Ga = typeof HTMLElement < "u" ? HTMLElement : class {}, Ka = class e extends Ga {
	constructor(e, t = {}, n = yo) {
		super(), this._def = e, this._props = t, this._createApp = n, this._isVueCE = !0, this._instance = null, this._app = null, this._nonce = this._def.nonce, this._connected = !1, this._resolved = !1, this._patching = !1, this._dirty = !1, this._numberProps = null, this._styleChildren = /* @__PURE__ */ new WeakSet(), this._styleAnchors = /* @__PURE__ */ new WeakMap(), this._ob = null, this.shadowRoot && n !== yo ? this._root = this.shadowRoot : e.shadowRoot === !1 ? this._root = this : (this.attachShadow(s({}, e.shadowRootOptions, { mode: "open" })), this._root = this.shadowRoot);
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
		this._connected = !1, yn(() => {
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
		if (t) for (let e in t) u(this, e) || Object.defineProperty(this, e, { get: () => z(t[e]) });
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
		let t = this.hasAttribute(e), n = t ? this.getAttribute(e) : Ua, r = k(e);
		t && this._numberProps && this._numberProps[r] && (n = re(n)), this._setProp(r, n, !1, !0);
	}
	_getProp(e) {
		return this._props[e];
	}
	_setProp(e, t, n = !0, r = !1) {
		if (t !== this._props[e] && (this._dirty = !0, t === Ua ? delete this._props[e] : (this._props[e] = t, e === "key" && this._app && (this._app._ceVNode.key = t)), r && this._instance && this._update(), n)) {
			let n = this._ob;
			n && (this._processMutations(n.takeRecords()), n.disconnect()), t === !0 ? this.setAttribute(j(e), "") : typeof t == "string" || typeof t == "number" ? this.setAttribute(j(e), t + "") : t || this.removeAttribute(j(e)), n && n.observe(this, { attributes: !0 });
		}
	}
	_update() {
		let e = this._createVNode();
		this._app && (e.appContext = this._app._context), vo(e, this._root);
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
function qa(e) {
	let t = zi();
	return t && t.ce || null;
}
var Ja = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return d(t) ? (e) => te(t, e) : t;
};
function Ya(e) {
	e.target.composing = !0;
}
function Xa(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var Za = /* @__PURE__ */ Symbol("_assign"), Qa = /* @__PURE__ */ Symbol("_initialValue");
function $a(e, t, n) {
	return t && (e = e.trim()), n && (e = P(e)), e;
}
var eo = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e.parentNode && (e.type === "text" ? e[Qa] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[Qa] = e.defaultValue.replace(/\r\n?/g, "\n"))), e[Za] = Ja(i);
		let a = r || i.props && i.props.type === "number";
		Oa(e, t ? "change" : "input", (t) => {
			t.target.composing || e[Za]($a(e.value, n, a));
		}), (n || a) && Oa(e, "change", () => {
			e.value = $a(e.value, n, a);
		}), t || (Oa(e, "compositionstart", Ya), Oa(e, "compositionend", Xa), Oa(e, "change", Xa));
	},
	mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
		let i = t ?? "", a = e[Qa];
		delete e[Qa], a !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== a ? e[Za]($a(e.value, n, r)) : e.value = i;
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[Za] = Ja(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? P(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, to = {
	deep: !0,
	created(e, t, n) {
		e[Za] = Ja(n), Oa(e, "change", () => {
			let t = e._modelValue, n = so(e), r = e.checked, i = e[Za];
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
			} else i(co(e, r));
		});
	},
	mounted: no,
	beforeUpdate(e, t, n) {
		e[Za] = Ja(n), no(e, t, n);
	}
};
function no(e, { value: t, oldValue: n }, r) {
	e._modelValue = t;
	let i;
	if (d(t)) i = ge(t, r.props.value) > -1;
	else if (p(t)) i = t.has(r.props.value);
	else {
		if (t === n) return;
		i = he(t, co(e, !0));
	}
	e.checked !== i && (e.checked = i);
}
var ro = {
	created(e, { value: t }, n) {
		e.checked = he(t, n.props.value), e[Za] = Ja(n), Oa(e, "change", () => {
			e[Za](so(e));
		});
	},
	beforeUpdate(e, { value: t, oldValue: n }, r) {
		e[Za] = Ja(r), t !== n && (e.checked = he(t, r.props.value));
	}
}, io = {
	deep: !0,
	created(e, { value: t, modifiers: { number: n } }, r) {
		e._modelValue = t, Oa(e, "change", () => {
			let t = Array.prototype.filter.call(e.options, (e) => e.selected).map((e) => n ? P(so(e)) : so(e)), r = e.multiple, i = r ? p(e._modelValue) ? new Set(t) : t : t[0], a = e._pendingValue = [r, r ? d(i) ? t.slice() : t : i];
			try {
				e[Za](i);
			} finally {
				yn(() => {
					e._pendingValue === a && (e._pendingValue = void 0);
				});
			}
		}), e[Za] = Ja(r);
	},
	mounted(e, { value: t }) {
		oo(e, t);
	},
	beforeUpdate(e, { value: t }, n) {
		e._modelValue = t, e[Za] = Ja(n);
	},
	updated(e, { value: t }) {
		let n = e._pendingValue;
		e._pendingValue = void 0, (!n || n[0] !== e.multiple || !ao(t, n[1], n[0])) && oo(e, t);
	}
};
function ao(e, t, n) {
	if (!n || d(e)) return he(e, t);
	if (p(e)) {
		if (e.size !== t.length) return !1;
		for (let n of t) if (!e.has(n)) return !1;
		return !0;
	}
	return !1;
}
function oo(e, t) {
	let n = e.multiple, r = d(t);
	if (!n || r || p(t)) {
		for (let i = 0, a = e.options.length; i < a; i++) {
			let a = e.options[i], o = so(a);
			if (n) {
				if (r) {
					let e = typeof o;
					a.selected = e === "string" || e === "number" ? t.some((e) => String(e) === String(o)) : ge(t, o) > -1;
				} else a.selected = t.has(o);
			} else if (he(so(a), t)) {
				e.selectedIndex !== i && (e.selectedIndex = i);
				return;
			}
		}
		!n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
	}
}
function so(e) {
	return "_value" in e ? e._value : e.value;
}
function co(e, t) {
	let n = t ? "_trueValue" : "_falseValue";
	return n in e ? e[n] : t;
}
var lo = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], uo = {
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
	exact: (e, t) => lo.some((n) => e[`${n}Key`] && !t.includes(n))
}, fo = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = uo[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, po = {
	esc: "escape",
	space: " ",
	up: "arrow-up",
	left: "arrow-left",
	right: "arrow-right",
	down: "arrow-down",
	delete: "backspace"
}, mo = (e, t) => {
	let n = e._withKeys ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n) => {
		if (!("key" in n)) return;
		let r = j(n.key);
		if (t.some((e) => e === r || po[e] === r)) return e(n);
	}));
}, ho = /* @__PURE__ */ s({ patchProp: Ba }, la), go;
function _o() {
	return go ||= ei(ho);
}
var vo = ((...e) => {
	_o().render(...e);
}), yo = ((...e) => {
	let t = _o().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = xo(e);
		if (!r) return;
		let i = t._component;
		!g(i) && !i.render && !i.template && (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, bo(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function bo(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function xo(e) {
	return _(e) ? document.querySelector(e) : e;
}
//#endregion
//#region src/components/DashboardIcon.vue?vue&type=script&setup=true&lang.ts
var So = ["d"], Co = /*@__PURE__*/ V({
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
		}, [K("path", { d: t[e.name] }, null, 8, So)], 2));
	}
}), wo = ".dashboard-icon{flex:none}.heading-icon{vertical-align:-.24em;color:var(--sax-green,var(--primary-color,#006e5c));margin-inline-end:7px}.card-icon{box-sizing:border-box;width:44px;height:44px;color:var(--sax-green,var(--primary-color,#006e5c));background:color-mix(in srgb, currentColor 11%, var(--sax-surface,var(--card-background-color,#fff)));border-radius:14px;padding:11px}.card-icon--tariff{color:color-mix(in srgb, #9167fe 65%, var(--primary-text-color,#152e32))}.card-icon--sun{color:color-mix(in srgb, #ef8800 65%, var(--primary-text-color,#152e32))}.card-icon--calendar,.card-icon--chart{color:color-mix(in srgb, #398bff 65%, var(--primary-text-color,#152e32))}@container sax-content (width<=679px){.card-icon{width:39px;height:39px;padding:8.5px}}", To = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, Z = /*#__PURE__*/ To(Co, [["styles", [wo]]]), Eo = {
	class: "section-art",
	viewBox: "0 0 106 86",
	fill: "none",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"aria-hidden": "true",
	focusable: "false"
}, Do = ["id"], Oo = ["id"], ko = ["id"], Ao = ["id"], jo = ["id"], Mo = ["id"], No = ["id"], Po = ["fill"], Fo = { key: 0 }, Io = ["fill"], Lo = ["fill"], Ro = ["fill"], zo = ["fill"], Bo = ["fill"], Vo = { transform: "rotate(18 81 30)" }, Ho = ["fill"], Uo = ["fill"], Wo = { key: 1 }, Go = ["fill"], Ko = ["fill"], qo = ["fill"], Jo = ["fill"], Yo = { key: 2 }, Xo = ["fill"], Zo = ["transform"], Qo = ["transform"], $o = ["fill"], es = ["fill"], ts = { key: 3 }, ns = ["transform"], rs = ["fill"], is = { key: 0 }, as = ["fill"], os = ["fill"], ss = { key: 1 }, cs = ["fill"], ls = /*#__PURE__*/ To(/* @__PURE__ */ V({
	__name: "SectionArt",
	props: { page: { type: null } },
	setup(e) {
		let t = "section-" + Kn(), n = (e) => "url(#" + t + "-" + e + ")";
		return (r, i) => (W(), G("svg", Eo, [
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
				]], 8, Do),
				K("linearGradient", {
					id: t + "-edge",
					x1: "0",
					x2: "0",
					y2: "1"
				}, [...i[1] ||= [K("stop", { "stop-color": "#0eba9a" }, null, -1), K("stop", {
					offset: "1",
					"stop-color": "#005c59"
				}, null, -1)]], 8, Oo),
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
				]], 8, ko),
				K("linearGradient", {
					id: t + "-light",
					x2: ".45",
					y2: "1"
				}, [...i[3] ||= [K("stop", { "stop-color": "#fff" }, null, -1), K("stop", {
					offset: "1",
					"stop-color": "#b5f3ed"
				}, null, -1)]], 8, Ao),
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
				]], 8, jo),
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
				]], 8, Mo),
				K("radialGradient", { id: t + "-shadow" }, [...i[6] ||= [K("stop", {
					"stop-color": "#007466",
					"stop-opacity": ".26"
				}, null, -1), K("stop", {
					offset: "1",
					"stop-color": "#007466",
					"stop-opacity": "0"
				}, null, -1)]], 8, No)
			]),
			K("ellipse", {
				cx: "53",
				cy: "73",
				rx: "50",
				ry: "12",
				fill: n("shadow")
			}, null, 8, Po),
			e.page === "laden" ? (W(), G("g", Fo, [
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
				}, null, 8, Io),
				K("path", {
					d: "M14 22q0-6 6-4l19 8q5 2 5 8v39q0 5-6 3L18 66q-4-2-4-7Z",
					fill: n("mint")
				}, null, 8, Lo),
				K("path", {
					d: "M16 17 38 7q4-2 9 0l20 8q5 2 0 5L47 30q-4 2-9 0L17 21q-4-2-1-4Z",
					fill: n("light"),
					stroke: "#dcfff8",
					"stroke-width": "1.5"
				}, null, 8, Ro),
				i[10] ||= K("path", {
					d: "m22 22 17 7q4 2 4 7v37",
					stroke: "#bffff1",
					"stroke-width": "1.5"
				}, null, -1),
				K("path", {
					d: "M33 11v7a9 4.5 0 0 0 18 0v-7",
					fill: n("edge")
				}, null, 8, zo),
				K("ellipse", {
					cx: "42",
					cy: "11",
					rx: "9",
					ry: "4.5",
					fill: n("light"),
					stroke: "#7abaaa"
				}, null, 8, Bo),
				i[11] ||= K("path", {
					d: "m31 35-11 13 8 3-2 11 11-14-8-3Z",
					fill: "#f3fffd"
				}, null, -1),
				K("g", Vo, [
					i[7] ||= K("path", {
						d: "M76 28V18m12 10V18",
						stroke: "#558783",
						"stroke-width": "4"
					}, null, -1),
					K("path", {
						d: "M72 27h20v7a10 10 0 0 1-20 0Z",
						fill: n("mint")
					}, null, 8, Ho),
					K("rect", {
						x: "69",
						y: "25",
						width: "26",
						height: "6",
						rx: "3",
						fill: n("light"),
						stroke: "#64b7a8"
					}, null, 8, Uo)
				])
			])) : e.page === "netzdienliches-laden" ? (W(), G("g", Wo, [
				K("circle", {
					cx: "69",
					cy: "29",
					r: "18",
					fill: n("gold")
				}, null, 8, Go),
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
				}, null, 8, Ko),
				K("path", {
					d: "m10 52 24-32 60 26-34 24Z",
					fill: n("edge"),
					stroke: "#85d7ce",
					"stroke-width": "2"
				}, null, 8, qo),
				K("path", {
					d: "m12 51 22-29 54 24-28 22Z",
					fill: n("mint")
				}, null, 8, Jo),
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
			])) : e.page === "ersparnis" ? (W(), G("g", Yo, [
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
				}, null, 8, Xo),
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
					}, null, 8, $o),
					K("ellipse", {
						rx: "21",
						ry: "8",
						fill: n("gold"),
						stroke: "#fff4af",
						"stroke-width": "1.6"
					}, null, 8, es),
					i[16] ||= K("ellipse", {
						rx: "15",
						ry: "5",
						stroke: "#efa631",
						"stroke-width": "1.2"
					}, null, -1)
				], 8, Qo))), 128))], 8, Zo)), 64))
			])) : (W(), G("g", ts, [(W(!0), G(U, null, H(e.page === "tarifvergleich" ? 2 : 1, (t) => (W(), G("g", {
				key: t,
				transform: e.page === "stromtarif" ? "translate(12 0)" : t === 2 ? "translate(35 3) rotate(13 40 43)" : "translate(2 3) rotate(-12 40 43)"
			}, [
				K("path", {
					d: "M16 10q0-5 5-5h32l14 14v47q0 5-5 5H21q-5 0-5-5Z",
					fill: n(t === 1 ? "violet" : "mint"),
					stroke: "#746ac8",
					"stroke-opacity": ".35"
				}, null, 8, rs),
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
			], 8, ns))), 128)), e.page === "stromtarif" ? (W(), G("g", is, [
				K("circle", {
					cx: "74",
					cy: "59",
					r: "20",
					fill: n("rim")
				}, null, 8, as),
				K("circle", {
					cx: "71",
					cy: "57",
					r: "19",
					fill: n("gold"),
					stroke: "#fff5a9",
					"stroke-width": "2"
				}, null, 8, os),
				i[21] ||= K("path", {
					d: "M77 48a9 10 0 1 0 0 18m-16-11h13m-13 5h11",
					stroke: "#a5590e",
					"stroke-width": "3.5"
				}, null, -1)
			])) : (W(), G("g", ss, [K("circle", {
				cx: "58",
				cy: "60",
				r: "18",
				fill: n("edge"),
				stroke: "#a6ffeb",
				"stroke-width": "2"
			}, null, 8, cs), i[22] ||= K("path", {
				d: "m49 60 6 6 12-13",
				stroke: "white",
				"stroke-width": "4"
			}, null, -1)]))]))
		]));
	}
}), [["styles", [".section-art{pointer-events:none;flex:none;width:84px;height:auto}@container sax-content (width<=679px){.section-art{width:62px}}@container sax-content (width<=345px){.section-art{width:48px}}"]]]), us = [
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
], ds = [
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
function fs(e, t) {
	let n = e.split(/[?#]/, 1)[0].replace(/\/+$/, "");
	return (n.startsWith(`${t}/`) ? n.slice(t.length) : n === t ? "" : n).replace(/^\//, "") || us[0].path;
}
var ps = {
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
function ms(e) {
	return {
		comma_decimal: "en-US",
		decimal_comma: "de-DE",
		space_comma: "fr-FR"
	}[e?.locale?.number_format ?? ""] ?? e?.locale?.language ?? e?.language ?? "en";
}
function hs(e, t, n = 2) {
	let r = Q(e);
	return r === null ? null : new Intl.NumberFormat(ms(t), {
		minimumFractionDigits: n,
		maximumFractionDigits: n,
		useGrouping: t?.locale?.number_format !== "none"
	}).format(r);
}
function gs(e, t, n = {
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
function _s(e, t) {
	let n = (e) => /^\d{4}-\d{2}-\d{2}$/.test(e) && Number(e.slice(0, 4)) > 0 && Number.isFinite(Date.parse(`${e}T00:00:00Z`)) && (/* @__PURE__ */ new Date(`${e}T00:00:00Z`)).toISOString().slice(0, 10) === e;
	return n(e) && n(t) && e <= t;
}
function vs(e) {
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
function ys(e, t, n) {
	let r = /* @__PURE__ */ Kt(null), i = /* @__PURE__ */ R(!1), a = /* @__PURE__ */ R(null), o, s = 0, c = !1;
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
					first_weekday: vs(u),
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
		if (!_s(e, t)) {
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
		() => vs(e()),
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
	}, { immediate: !0 }), Ce(() => {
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
var bs = {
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
}, xs = Symbol("sax-dashboard");
function Ss(e) {
	return typeof e != "string" || e.length !== 5 && e.length !== 8 || !/^([01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/.test(e) ? null : e.length === 5 ? `${e}:00` : e;
}
function Cs(e, t, n, r, i) {
	let a = bs[r];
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
function ws(e, t) {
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
			let e = Ss(t);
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
function Ts(e, t) {
	let n = X(() => e()?.language.toLowerCase().startsWith("de") ? "de" : "en"), r = /* @__PURE__ */ Kt(null), i = /* @__PURE__ */ R(!1), a = /* @__PURE__ */ R(!1), o = /* @__PURE__ */ R(null), s = X(() => o.value ? bs[n.value][o.value] : null), c = /* @__PURE__ */ Kt([]), l = /* @__PURE__ */ Nt(/* @__PURE__ */ new Map()), u = /* @__PURE__ */ Nt(/* @__PURE__ */ new Map()), d = (e, n) => JSON.stringify([
		t(),
		e,
		n
	]), f = 0;
	function p(e = !0) {
		e && (f += 1, r.value = null), i.value = !1, c.value = [];
		for (let [e, t] of l) t.pending ? t.error = null : l.delete(e);
	}
	let m = B([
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
	Ce(() => {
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
			displayValue: Cs(o, i, s, n.value, a.value),
			canControl: f && i.can_control && !!o?.callService,
			pending: p?.pending ?? !1,
			error: p?.error ? bs[n.value][p.error] : null
		};
	}
	async function g(t, n, r) {
		let a = h(t, n);
		if (!a || a.pending) return !1;
		let o = /* @__PURE__ */ Nt({
			pending: !1,
			error: null
		});
		l.set(a.metadata.entity_id, o);
		let s = e();
		if (!a.canControl || !s?.callService || !i.value) return o.error = "forbidden", !1;
		let c = ws(a, r);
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
		let s = /* @__PURE__ */ Nt({
			pending: !1,
			error: null
		});
		for (let e of o) e && l.set(e.metadata.entity_id, s);
		let c = o[0]?.metadata.device_id, p = e();
		if (!i.value || !p?.callService || !c || o.some((e) => !e?.canControl || e.metadata.device_id !== c)) return s.error = "forbidden", !1;
		let m = Ss(n), g = Ss(r);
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
		let s = /* @__PURE__ */ Nt({
			pending: !1,
			error: null
		});
		for (let e of o) e && l.set(e.metadata.entity_id, s);
		let c = o[0]?.metadata.device_id, p = e();
		if (!i.value || !p?.callService || !c || o.some((e) => !e?.canControl || e.metadata.device_id !== c)) return s.error = "forbidden", !1;
		let m = {}, g = t.max_soc === void 0 ? Q(h("number", "max_soc")?.state?.state) : Q(t.max_soc);
		for (let e = 0; e < a.length; e++) {
			let n = a[e], r = o[e], i = ws(n === "timed_charge_max_soc" && g !== null ? {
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
					for (let e = 0; e < a.length; e++) l.set(_[e], /* @__PURE__ */ Nt({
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
	B([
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
		ready: /* @__PURE__ */ Ft(i),
		connected: /* @__PURE__ */ Ft(a),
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
function Es(e) {
	let t = e.trim(), n = /^\d{4}$/.test(t) ? `${t.slice(0, 2)}:${t.slice(2)}` : t;
	return $(n) === null ? e : n;
}
function $(e) {
	if (!/^([01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/.test(e)) return null;
	let [t, n, r = 0] = e.split(":").map(Number);
	return t * 3600 + n * 60 + r;
}
function Ds(e) {
	return !e || $(e) === null ? null : e.endsWith(":00") && e.length === 8 ? e.slice(0, 5) : e;
}
function Os(e) {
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
//#region src/batteryStyle.ts
var ks = [
	"ring",
	"glass",
	"segments"
];
function As(e) {
	let t = X(() => "sax_power.battery_style." + (e() ?? "preview")), n = /* @__PURE__ */ R("ring"), r = /* @__PURE__ */ R(!1);
	B(t, (e) => {
		r.value = !1;
		try {
			let t = window.localStorage.getItem(e);
			n.value = ks.find((e) => e === t) ?? "ring";
		} catch {
			n.value = "ring";
		}
	}, { immediate: !0 });
	function i() {
		n.value = ks[(ks.indexOf(n.value) + 1) % ks.length];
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
var js = [
	"role",
	"aria-label",
	"aria-valuemin",
	"aria-valuemax",
	"aria-valuenow",
	"aria-valuetext"
], Ms = {
	viewBox: "0 0 240 124",
	"aria-hidden": "true"
}, Ns = ["stroke-dasharray", "stroke-dashoffset"], Ps = ["transform"], Fs = {
	class: "entity-gauge__scale",
	"aria-hidden": "true"
}, Is = {
	key: 0,
	class: "entity-gauge__range"
}, Ls = /*#__PURE__*/ To(/* @__PURE__ */ V({
	__name: "EntityGauge",
	props: {
		entityKey: { type: String },
		maximum: { type: Number },
		segments: { type: Array }
	},
	setup(e) {
		let t = e, n = Fn(xs), r = X(() => n?.entity("sensor", t.entityKey)), i = X(() => {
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
		}, [(W(), G("svg", Ms, [n[1] ||= K("path", {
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
			}, null, 10, Ns))), 128)),
			K("line", {
				class: "entity-gauge__needle",
				x1: "120",
				y1: "110",
				x2: "120",
				y2: "33",
				transform: `rotate(${a.value / e.maximum * 180 - 90} 120 110)`
			}, null, 8, Ps),
			n[0] ||= K("circle", {
				class: "entity-gauge__pivot",
				cx: "120",
				cy: "110",
				r: "5"
			}, null, -1)
		], 64))])), K("div", Fs, [
			n[2] ||= K("span", null, "0", -1),
			o.value ? (W(), G("span", Is, L(o.value), 1)) : Y("", !0),
			K("span", null, L(e.maximum), 1)
		])], 8, js)) : Y("", !0);
	}
}), [["styles", [".entity-gauge{width:min(100%,160px);margin-top:5px}.entity-gauge svg{fill:none;width:100%;display:block}.entity-gauge__track,.entity-gauge__segment{stroke-width:15px;stroke-linecap:butt}.entity-gauge__track{stroke:var(--divider-color,#e0e0e0)}.entity-gauge__segment--red{stroke:var(--error-color,#db4437)}.entity-gauge__segment--yellow{stroke:var(--warning-color,#f4b400)}.entity-gauge__segment--green{stroke:var(--success-color,#0f9d58)}.entity-gauge__needle{stroke:var(--primary-text-color,#212121);stroke-width:3px;stroke-linecap:round}.entity-gauge__pivot{stroke:none;fill:var(--primary-text-color,#212121)}.entity-gauge__scale{color:var(--secondary-text-color,#666);justify-content:space-between;padding:2px 7px;font-size:12px;display:flex}.entity-gauge__range{font-size:14px}"]]]), Rs = ["data-variant"], zs = ["id"], Bs = ["id"], Vs = ["id"], Hs = ["id"], Us = ["id"], Ws = ["id"], Gs = ["id"], Ks = ["id"], qs = ["id"], Js = ["id"], Ys = ["id"], Xs = ["id"], Zs = ["id"], Qs = ["id"], $s = ["y"], ec = ["id"], tc = ["fill"], nc = ["transform"], rc = ["transform"], ic = ["fill"], ac = { key: 0 }, oc = ["fill"], sc = ["transform"], cc = ["fill"], lc = ["fill", "fill-opacity"], uc = ["fill"], dc = {
	key: 0,
	d: "M-19 27 V172",
	fill: "none",
	stroke: "var(--sax-charge)",
	"stroke-width": "3",
	"stroke-linecap": "round"
}, fc = {
	key: 1,
	transform: "matrix(1 .4915 0 1 -59 -7)"
}, pc = [
	"height",
	"y",
	"fill"
], mc = ["d"], hc = ["transform"], gc = ["d"], _c = ["fill"], vc = ["clip-path"], yc = ["fill"], bc = { key: 0 }, xc = [
	"d",
	"transform",
	"opacity",
	"stroke-width"
], Sc = ["stroke-dasharray"], Cc = ["filter"], wc = ["transform"], Tc = { key: 1 }, Ec = ["y"], Dc = [
	"y",
	"fill",
	"clip-path"
], Oc = ["d"], kc = ["fill"], Ac = { key: 2 }, jc = ["transform"], Mc = ["fill"], Nc = ["fill", "opacity"], Pc = ["d"], Fc = ["fill"], Ic = ["stroke"], Lc = ["color", "transform"], Rc = ["href"], zc = ["transform"], Bc = ["fill", "stroke"], Vc = {
	class: "battery-display",
	x: "0",
	y: "6",
	"text-anchor": "middle",
	fill: "#f3ffff"
}, Hc = ["width"], Uc = /*#__PURE__*/ To(/* @__PURE__ */ V({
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
				}, [...u[0] ||= [ki("<stop stop-color=\"#f8ffff\" stop-opacity=\".85\"></stop><stop offset=\".04\" stop-color=\"#b9e3ea\" stop-opacity=\".5\"></stop><stop offset=\".26\" stop-color=\"#f6ffff\" stop-opacity=\".75\"></stop><stop offset=\".55\" stop-color=\"#b7e5ed\" stop-opacity=\".5\"></stop><stop offset=\".92\" stop-color=\"#93b9ce\" stop-opacity=\".42\"></stop><stop offset=\"1\" stop-color=\"#daffff\" stop-opacity=\".7\"></stop>", 6)]], 8, zs),
				K("linearGradient", {
					id: n + "-face",
					x1: "0",
					x2: ".95",
					y1: "0",
					y2: "1"
				}, [...u[1] ||= [ki("<stop stop-color=\"#f8ffff\" stop-opacity=\".68\"></stop><stop offset=\".24\" stop-color=\"#e6fffe\" stop-opacity=\".33\"></stop><stop offset=\".46\" stop-color=\"#d8f8ff\" stop-opacity=\".07\"></stop><stop offset=\".88\" stop-color=\"#bbdbec\" stop-opacity=\".21\"></stop><stop offset=\"1\" stop-color=\"#d6fafb\" stop-opacity=\".55\"></stop>", 5)]], 8, Bs),
				K("linearGradient", {
					id: n + "-edge",
					x2: "1",
					y2: ".07"
				}, [...u[2] ||= [ki("<stop stop-color=\"#6792a5\"></stop><stop offset=\".055\" stop-color=\"#f6ffff\"></stop><stop offset=\".16\" stop-color=\"#83a6b0\"></stop><stop offset=\".42\" stop-color=\"#badbe0\"></stop><stop offset=\".83\" stop-color=\"#71969e\"></stop><stop offset=\".96\" stop-color=\"#defdff\"></stop><stop offset=\"1\" stop-color=\"#63818e\"></stop>", 7)]], 8, Vs),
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
				]], 8, Hs),
				K("linearGradient", {
					id: n + "-rim",
					x1: ".2",
					y1: ".1",
					x2: ".8",
					y2: "1"
				}, [...u[4] ||= [ki("<stop stop-color=\"#fff\"></stop><stop offset=\".19\" stop-color=\"#b9dbe5\"></stop><stop offset=\".32\" stop-color=\"#fff\"></stop><stop offset=\".72\" stop-color=\"#78a8af\"></stop><stop offset=\".87\" stop-color=\"#f3ffff\"></stop><stop offset=\"1\" stop-color=\"#a2cacf\"></stop>", 6)]], 8, Us),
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
				]], 8, Ws),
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
				]], 8, Gs),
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
				]], 8, Ks),
				K("linearGradient", {
					id: n + "-flash",
					x1: "0",
					y1: "0",
					x2: "1",
					y2: ".5"
				}, [...u[8] ||= [ki("<stop stop-color=\"#fff\" stop-opacity=\".35\"></stop><stop offset=\".3\" stop-color=\"#fff\" stop-opacity=\".08\"></stop><stop offset=\".31\" stop-color=\"#fff\" stop-opacity=\"0\"></stop><stop offset=\".61\" stop-color=\"#fff\" stop-opacity=\".05\"></stop><stop offset=\".63\" stop-color=\"#fff\" stop-opacity=\".18\"></stop><stop offset=\".76\" stop-color=\"#fff\" stop-opacity=\".04\"></stop><stop offset=\"1\" stop-color=\"#f1ffff\" stop-opacity=\".34\"></stop>", 7)]], 8, qs),
				K("radialGradient", { id: n + "-floor" }, [...u[9] ||= [K("stop", {
					style: { "stop-color": "var(--sax-mid)" },
					"stop-opacity": ".43"
				}, null, -1), K("stop", {
					offset: "1",
					style: { "stop-color": "var(--sax-mid)" },
					"stop-opacity": "0"
				}, null, -1)]], 8, Js),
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
				]], 8, Ys),
				K("filter", {
					id: n + "-glow",
					x: "-.5",
					y: "-.5",
					width: "2",
					height: "2"
				}, [...u[11] ||= [K("feGaussianBlur", { stdDeviation: "4.3" }, null, -1)]], 8, Xs),
				K("clipPath", { id: n + "-window" }, [...u[12] ||= [K("rect", {
					x: "4",
					y: "4",
					width: "192",
					height: "208",
					rx: "18"
				}, null, -1)]], 8, Zs),
				o.value ? (W(), G("clipPath", {
					key: 0,
					id: n + "-lit"
				}, [K("rect", {
					x: "0",
					width: "200",
					y: 204 - 1.92 * i.value,
					height: "204"
				}, null, 8, $s)], 8, Qs)) : Y("", !0),
				K("g", {
					id: n + "-monogram",
					fill: "none",
					stroke: "currentColor",
					"stroke-width": "4.7"
				}, [...u[13] ||= [K("path", { d: "M-32 -2 A9.1 9.1 0 0 1 -14 -2 M-32 2 A9.1 9.1 0 0 0 -14 2 M-9 -2 A9.1 9.1 0 0 1 9 -2 M-9 1 V11 M9 1 V11 M14 -11 A9 9 0 0 0 32 -11 M14 11 A9 9 0 0 1 32 11" }, null, -1), K("path", {
					d: "M-35 0H35",
					"stroke-width": "2.1"
				}, null, -1)]], 8, ec)
			]),
			K("ellipse", {
				cx: "162",
				cy: "254",
				rx: "162",
				ry: "38",
				fill: r("floor")
			}, null, 8, tc),
			K("g", { transform: s[e.variant] }, [
				K("g", { transform: o.value ? "translate(0 -18)" : a.value ? "translate(59 -29)" : "translate(-59 -29)" }, [K("rect", {
					width: "200",
					height: "216",
					rx: "22",
					fill: r("shell"),
					stroke: "#d7f0ff",
					"stroke-width": "2.4"
				}, null, 8, ic), u[14] ||= K("rect", {
					x: "8",
					y: "8",
					width: "184",
					height: "200",
					rx: "15",
					stroke: "#719aab",
					"stroke-width": "1.5",
					fill: "#6c92a5",
					"fill-opacity": ".09"
				}, null, -1)], 8, rc),
				o.value ? (W(), G("g", ac, [K("path", {
					d: "M0 22 V4 Q0 -18 22 -18 H178 Q200 -18 200 4 V22Z",
					fill: r("top"),
					stroke: "#eeffff",
					"stroke-width": "1.2"
				}, null, 8, oc), u[15] ||= K("path", {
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
					}, null, 8, cc),
					K("path", {
						d: "M-59 -7Q-59 -19 -53 -23 L7 6 Q0 12 0 25 V195 Q0 208 11 214 L-48 185 Q-59 179 -59 165 Z",
						fill: r("edge"),
						"fill-opacity": a.value ? .96 : .8,
						stroke: "#eeffff",
						"stroke-width": "1.2"
					}, null, 8, lc),
					K("path", {
						d: "M-59 -7Q-59 -29 -37 -29 H119 Q130 -29 139 -24 L192 5 Q188 1 176 1 H22 Q0 1 0 23 Z",
						fill: r("shell"),
						opacity: ".66"
					}, null, 8, uc),
					a.value ? (W(), G("path", dc)) : (W(), G("g", fc, [K("rect", {
						width: "59",
						height: 172 - l.value,
						y: l.value,
						fill: r("tint"),
						opacity: ".84"
					}, null, 8, pc), l.value > 0 && l.value < 172 ? (W(), G("path", {
						key: 0,
						d: `M0 ${l.value} H59`,
						stroke: "var(--sax-bright)",
						"stroke-width": "2"
					}, null, 8, mc)) : Y("", !0)])),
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
					}, null, -1)]], 8, hc)), 64)),
					(W(), G(U, null, H(8, (e) => K("path", {
						key: e,
						d: `M-42 ${13 + e * 5} l25 12`,
						"stroke-linecap": "round",
						stroke: "#25475d",
						opacity: ".54",
						"stroke-width": "2.1"
					}, null, 8, gc)), 64)),
					u[17] ||= K("path", {
						d: "M-52 -22 L6 6",
						stroke: "#e5ffff",
						"stroke-width": "1.4",
						opacity: ".9"
					}, null, -1)
				], 8, sc)),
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
				}, null, 8, _c),
				K("g", { "clip-path": r("window") }, [
					K("rect", {
						width: "200",
						height: "216",
						fill: r(a.value ? "smoke" : "face"),
						opacity: ".62"
					}, null, 8, yc),
					a.value ? (W(), G("g", bc, [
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
						}, null, 8, xc)), 64)),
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
							}, null, 8, Cc),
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
						], 8, Sc)) : Y("", !0),
						i.value > 0 ? (W(), G("circle", {
							key: 1,
							cx: "100",
							cy: "61",
							transform: `rotate(${i.value * 3.6} 100 123)`,
							r: "4.5",
							fill: "#f1ffff"
						}, null, 8, wc)) : Y("", !0)
					])) : o.value ? (W(), G("g", Tc, [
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
							}, null, 8, Ec),
							K("rect", {
								x: "12",
								y: 12 + (e - 1) * 19.5,
								width: "176",
								height: "16.5",
								rx: "4",
								fill: r("tint"),
								"clip-path": r("lit")
							}, null, 8, Dc),
							K("path", {
								d: `M16 ${13 + (e - 1) * 19.5} h168`,
								stroke: "#daffff",
								"stroke-width": "1",
								opacity: ".6"
							}, null, 8, Oc)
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
						}, null, 8, kc)
					])) : (W(), G("g", Ac, [i.value > 0 ? (W(), G("g", {
						key: 0,
						transform: `translate(0 ${c.value})`
					}, [
						K("rect", {
							width: "200",
							height: "208",
							fill: r("tint")
						}, null, 8, Mc),
						K("path", {
							d: "M0 0L-59 -29 H141 L200 0Z",
							fill: r("water"),
							opacity: Math.min(.84, i.value * .09)
						}, null, 8, Nc),
						u[22] ||= K("path", {
							d: "M0 0 H200",
							stroke: "#e3ffff",
							"stroke-width": "2",
							opacity: ".94"
						}, null, -1)
					], 8, jc)) : Y("", !0), (W(), G(U, null, H(9, (e) => K("path", {
						key: e,
						d: `M15 ${212 - 20.8 * e} h${e === 5 ? 17 : 8}`,
						stroke: "#f5ffff",
						"stroke-width": "2",
						opacity: ".85",
						"stroke-linecap": "round"
					}, null, 8, Pc)), 64))])),
					K("rect", {
						width: "200",
						height: "216",
						fill: r("flash"),
						opacity: ".74"
					}, null, 8, Fc)
				], 8, vc),
				K("rect", {
					x: ".5",
					y: ".5",
					width: "199",
					height: "215",
					rx: "22",
					fill: "none",
					stroke: r("rim"),
					"stroke-width": "4.5"
				}, null, 8, Ic),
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
				}, [K("use", { href: "#" + n + "-monogram" }, null, 8, Rc)], 8, Lc),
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
					}, null, 8, Bc),
					u[24] ||= ki("<rect x=\"-20.5\" y=\"-20\" width=\"41\" height=\"40\" rx=\"2\" fill=\"none\" stroke=\"#547b89\" stroke-width=\".6\"></rect><g fill=\"#c6efef\"><circle cx=\"-12\" cy=\"-14\" r=\"1.7\" style=\"fill:var(--sax-charge);\"></circle><rect x=\"-7\" y=\"-15\" width=\"12\" height=\"2\" rx=\"1\"></rect><rect x=\"8\" y=\"-15\" width=\"6\" height=\"2\" rx=\"1\"></rect></g>", 2),
					K("text", Vc, L(e.display), 1),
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
					}, null, 8, Hc)
				], 8, zc)
			], 8, nc)
		], 10, Rs));
	}
}), [["styles", [".battery-level{--sax-bright:#bbfff1;--sax-charge:#49f5c2;--sax-mid:#00c599;--sax-deep:#007563}.battery-level--low{--sax-bright:#ffbdc4;--sax-charge:#ff657a;--sax-mid:#e52c51;--sax-deep:#8f0f39}.battery-level--medium{--sax-bright:#fff3b4;--sax-charge:#ffdb53;--sax-mid:#f29d11;--sax-deep:#b56100}.battery-display{letter-spacing:-.7px;font:500 16px/1 -apple-system,BlinkMacSystemFont,Arial,sans-serif}"]]]), Wc = { class: "metric-reading" }, Gc = { key: 0 }, Kc = /*#__PURE__*/ To(/* @__PURE__ */ V({
	__name: "MetricReading",
	props: { value: { type: String } },
	setup(e) {
		let t = e, n = X(() => t.value.match(/^(.*\d)(\s*(?:%|€|[mkM]?W|°[CF]|ct\/kWh))$/));
		return (t, r) => (W(), G("strong", Wc, [J(L(n.value?.[1] ?? e.value), 1), n.value ? (W(), G("small", Gc, L(n.value[2]), 1)) : Y("", !0)]));
	}
}), [["styles", [".metric-reading small{letter-spacing:0;font-size:max(14px,.64em);font-weight:450}"]]]), qc = ".editor-actions{flex-wrap:nowrap;align-items:center;gap:8px;max-width:100%;display:flex}.editor-actions>button{white-space:nowrap;flex:none}.editor-actions>button:first-child:not(:only-child){background:var(--primary-color,#03a9f4);color:var(--text-primary-color,#fff)}", Jc = {}, Yc = { class: "editor-actions" };
function Xc(e, t) {
	return W(), G("div", Yc, [fr(e.$slots, "default")]);
}
var Zc = /*#__PURE__*/ To(Jc, [["render", Xc], ["styles", [qc]]]), Qc = ["aria-busy"], $c = { class: "entity-control__name" }, el = [
	"checked",
	"indeterminate",
	"disabled"
], tl = { class: "entity-control__description" }, nl = ["hidden"], rl = { key: 0 }, il = { class: "entity-control__input" }, al = [
	"checked",
	"indeterminate",
	"disabled",
	"aria-describedby"
], ol = [
	"value",
	"disabled",
	"aria-describedby"
], sl = {
	key: 0,
	value: "",
	disabled: ""
}, cl = ["value"], ll = [
	"value",
	"type",
	"min",
	"max",
	"step",
	"disabled",
	"aria-describedby",
	"aria-invalid"
], ul = ["disabled"], dl = ["disabled"], fl = {
	key: 0,
	class: "entity-control__error",
	role: "alert"
}, pl = {
	key: 1,
	role: "status"
}, ml = ["aria-labelledby", "aria-describedby"], hl = ["id"], gl = ["id"], _l = ["disabled"], vl = /* @__PURE__ */ V({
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
		let t = e, n = Fn(xs), r = X(() => n?.entity(t.domain, t.entityKey)), i = Kn(), a = `sax-control-${i}`, o = `sax-status-${i}`, s = `sax-value-${i}`, c = /* @__PURE__ */ R(""), l = /* @__PURE__ */ R(), u = /* @__PURE__ */ R(), d = /* @__PURE__ */ Kt(null), f = X(() => r.value?.state?.state ?? ""), p = X(() => r.value?.state?.attributes ?? {}), m = X(() => {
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
		B([() => r.value?.metadata.entity_id, () => f.value], ([, e]) => {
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
		B([
			() => r.value?.metadata.entity_id,
			f,
			y,
			() => t.domain,
			() => t.entityKey,
			() => t.confirmSwitch
		], O, { flush: "sync" }), lr(O);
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
					d.value = e, await yn(), d.value === e && !y.value && l.value?.showModal();
					return;
				}
				await n.perform(t.domain, t.entityKey, a);
			}
		}
		async function ee(e) {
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
			onSubmit: fo(D, ["prevent"])
		}, [
			e.monthTile && e.domain === "switch" ? (W(), G("label", {
				key: 0,
				for: a,
				class: "entity-control__switch-target entity-control__month-target"
			}, [K("span", $c, L(e.label ?? r.value.name), 1), K("input", {
				id: a,
				type: "checkbox",
				role: "switch",
				checked: r.value.available && f.value === "on",
				indeterminate: !r.value.available || f.value !== "on" && f.value !== "off",
				disabled: y.value,
				"aria-describedby": o,
				onChange: j
			}, null, 40, el)])) : (W(), G(U, { key: 1 }, [K("div", tl, [K("label", {
				for: a,
				class: "entity-control__name"
			}, L(e.label ?? r.value.name), 1), e.domain === "switch" ? Y("", !0) : (W(), G("p", {
				key: 0,
				id: s,
				class: "entity-control__value",
				hidden: e.entityKey === "grid_serving_forecast_threshold" && r.value.available && !r.value.pending && !r.value.error && c.value === f.value
			}, [e.hideConfirmedLabel ? Y("", !0) : (W(), G("span", rl, L(v.value.confirmed) + ":", 1)), J(" " + L(_.value), 1)], 8, nl))]), K("div", il, [e.domain === "switch" ? (W(), G("label", {
				key: 0,
				for: a,
				class: "entity-control__switch-target"
			}, [K("input", {
				id: a,
				type: "checkbox",
				role: "switch",
				checked: f.value === "on",
				indeterminate: !r.value.available || f.value !== "off" && f.value !== "on",
				disabled: y.value,
				"aria-describedby": g.value,
				onChange: j
			}, null, 40, al)])) : e.domain === "select" ? (W(), G("select", {
				key: 1,
				id: a,
				value: r.value.available ? f.value : "",
				disabled: y.value,
				"aria-describedby": g.value,
				onChange: ee
			}, [r.value.available ? Y("", !0) : (W(), G("option", sl, L(v.value.unavailable), 1)), (W(!0), G(U, null, H(m.value, (e) => (W(), G("option", {
				key: e,
				value: e
			}, L(T(e)), 9, cl))), 128))], 40, ol)) : (W(), G(U, { key: 2 }, [K("input", {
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
				onInvalid: fo(D, ["prevent"])
			}, null, 40, ll), q(Zc, null, {
				default: jn(() => [K("button", {
					type: "submit",
					disabled: y.value || e.domain === "time" && c.value === ""
				}, L(v.value.apply), 9, ul), K("button", {
					type: "button",
					disabled: r.value.pending,
					onClick: E
				}, L(v.value.cancel), 9, dl)]),
				_: 1
			})], 64))])], 64)),
			K("div", {
				id: o,
				class: "entity-control__feedback"
			}, [r.value.error ? (W(), G("p", fl, L(r.value.error), 1)) : b.value ? (W(), G("p", pl, L(b.value), 1)) : Y("", !0)]),
			e.confirmSwitch ? (W(), G("dialog", {
				key: 2,
				ref_key: "dialog",
				ref: l,
				class: "entity-control__confirmation",
				"aria-labelledby": `${z(i)}-confirmation-title`,
				"aria-describedby": `${z(i)}-confirmation-question`,
				onCancel: fo(O, ["prevent"]),
				onClose: k
			}, [
				K("h3", { id: `${z(i)}-confirmation-title` }, L(v.value.confirmationTitle), 9, hl),
				K("p", { id: `${z(i)}-confirmation-question` }, L(v.value.confirmationQuestion), 9, gl),
				q(Zc, { class: "entity-control__confirmation-actions" }, {
					default: jn(() => [K("button", {
						type: "button",
						disabled: y.value || !d.value,
						onClick: A
					}, L(v.value.apply), 9, _l), K("button", {
						type: "button",
						autofocus: "",
						onClick: O
					}, L(v.value.cancel), 1)]),
					_: 1
				})
			], 40, ml)) : Y("", !0)
		], 42, Qc)) : Y("", !0);
	}
}), yl = {
	key: 0,
	class: "overview"
}, bl = {
	key: 0,
	class: "storage-summary sax-card"
}, xl = {
	key: 0,
	class: "storage-main"
}, Sl = { class: "storage-info" }, Cl = {
	key: 0,
	class: "storage-soc"
}, wl = {
	key: 1,
	class: "storage-flow"
}, Tl = ["aria-label", "title"], El = {
	key: 1,
	class: "battery-warning",
	role: "status"
}, Dl = {
	key: 2,
	class: "storage-facts"
}, Ol = { key: 0 }, kl = { key: 1 }, Al = {
	key: 1,
	class: "overview-links"
}, jl = ["href", "onClick"], Ml = { class: "overview-value" }, Nl = { key: 0 }, Pl = /*#__PURE__*/ To(/* @__PURE__ */ V({
	__name: "OverviewCards",
	props: {
		hass: { type: Object },
		entryId: { type: String },
		basePath: { type: String }
	},
	emits: ["navigate"],
	setup(e) {
		let t = e, n = Fn(xs), { variant: r, cycle: i, temporary: a } = As(() => t.entryId), o = X(() => n.language.value === "de"), s = X(() => o.value ? {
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
		}), c = X(() => s.value.change + " · " + s.value.styles[r.value]), l = (e) => X(() => n.entity("sensor", e)), u = l("soc"), d = l("smartmeter_power"), f = l("storage_max_cell_temp"), p = X(() => n.entity("number", "max_soc")), m = /* @__PURE__ */ R();
		B([m, () => p.value?.pending || p.value?.error], ([e, t]) => {
			t && e && (e.open = !0);
		});
		let h = l("charge_power"), g = l("discharge_power"), _ = l("economics_current_import_price"), v = l("economics_net_savings"), y = l("economics_status"), b = X(() => y.value?.available && y.value.state?.state === "disabled"), x = X(() => n.entity("switch", "grid_serving_enabled")), S = X(() => n.entity("binary_sensor", "grid_serving_active")), C = X(() => n.entity("time", "grid_serving_start")), w = X(() => n.entity("time", "grid_serving_end")), T = (e) => e?.available ? Q(e.state?.state) : null, E = (e) => e.available && T(e) === null ? s.value.unknown : e.displayValue, D = X(() => T(u.value)), O = X(() => {
			let e = D.value;
			return e === null || e < 0 || e > 100 ? "–" : hs(e, t.hass, +!Number.isInteger(e)) ?? "–";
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
				return e >= 1e3 ? hs(e / 1e3, t.hass) + " kW" : hs(e, t.hass, Number.isInteger(e) ? 0 : 2) + " W";
			}
			return e.displayValue;
		}
		let ee = X(() => {
			let e = T(h.value), t = T(g.value);
			return e !== null && e > 0 && !(t !== null && t > 0) ? s.value.charging + " " + j(h.value) : t !== null && t > 0 && !(e !== null && e > 0) ? s.value.discharging + " " + j(g.value) : e === 0 && t === 0 ? s.value.idle : [h.value, g.value].filter((e) => !!e).map((e) => e.name + " " + E(e)).join(" · ");
		});
		function M(e) {
			return Ds(e?.available ? e.state?.state : void 0);
		}
		let N = X(() => {
			let e = x.value?.available ? x.value.state?.state : null;
			if (e === "off") return s.value.off;
			if (e !== "on") return s.value.missing;
			let t = M(C.value), n = M(w.value);
			return t && n ? t + " – " + n : s.value.missing;
		}), te = ys(() => t.hass, () => t.entryId, () => b.value ? void 0 : v.value?.metadata.entity_id), ne = X(() => {
			if (b.value) return s.value.disabled;
			let e = te.data.value;
			if (te.loading.value) return s.value.loading;
			if (!v.value?.available || e?.status !== "ok" || e.entity_id !== v.value.metadata.entity_id) return s.value.missing;
			let n = hs(e.periods.day.change, t.hass);
			return n === null ? s.value.missing : n + " €";
		}), P = X(() => {
			let e = [];
			if (_.value) {
				let n = hs(T(_.value), t.hass);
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
		}), re = X(() => u.value || d.value || f.value || p.value || ee.value), F = (e) => (t.basePath ?? "/sax-power-vue") + "/" + e;
		return (e, t) => re.value || P.value.length ? (W(), G("div", yl, [re.value ? (W(), G("div", bl, [
			z(u) || ee.value || p.value ? (W(), G("div", xl, [K("div", Sl, [
				z(u) ? (W(), G("details", Cl, [K("summary", null, [K("span", null, [J(L(z(u).name), 1), q(Z, { name: "next" })]), q(Kc, {
					class: I(["storage-level", { "storage-level--missing": D.value === null }]),
					value: E(z(u))
				}, null, 8, ["class", "value"])]), q(Ls, {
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
				ee.value ? (W(), G("div", wl, [q(Z, { name: "power" }), J(L(ee.value), 1)])) : Y("", !0),
				p.value ? (W(), G("details", {
					key: 2,
					class: "storage-limit",
					ref_key: "editor",
					ref: m
				}, [K("summary", null, [J(L(s.value.limit) + " " + L(E(p.value)), 1), q(Z, { name: "next" })]), q(vl, {
					class: "sax-card",
					domain: "number",
					"entity-key": "max_soc"
				})], 512)) : Y("", !0)
			]), D.value === null ? Y("", !0) : (W(), G(U, { key: 0 }, [q(Uc, {
				value: D.value,
				variant: z(r),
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
				onClick: t[0] ||= (...e) => z(i) && z(i)(...e)
			}, [q(Z, { name: "cycle" })], 8, Tl)], 64))])) : Y("", !0),
			z(a) ? (W(), G("p", El, L(s.value.temporary), 1)) : Y("", !0),
			z(d) || z(f) ? (W(), G("div", Dl, [z(d) ? (W(), G("div", Ol, [K("span", null, [q(Z, {
				name: "grid",
				class: I({ "grid-import": k.value !== null && k.value > 0 })
			}, null, 8, ["class"]), J(L(A.value), 1)]), q(Kc, { value: j(z(d)) }, null, 8, ["value"])])) : Y("", !0), z(f) ? (W(), G("div", kl, [K("span", null, [q(Z, { name: "temperature" }), J(L(s.value.temperature), 1)]), q(Kc, { value: E(z(f)) }, null, 8, ["value"])])) : Y("", !0)])) : Y("", !0)
		])) : Y("", !0), P.value.length ? (W(), G("div", Al, [(W(!0), G(U, null, H(P.value, (t) => (W(), G("a", {
			class: "sax-card",
			key: t.path,
			href: F(t.path),
			onClick: (n) => e.$emit("navigate", n, F(t.path))
		}, [
			q(Z, {
				name: t.icon,
				badge: ""
			}, null, 8, ["name"]),
			K("span", Ml, [
				K("span", null, L(t.label), 1),
				q(Kc, { value: t.value }, null, 8, ["value"]),
				t.note ? (W(), G("span", Nl, L(t.note), 1)) : Y("", !0)
			]),
			q(Z, { name: "next" })
		], 8, jl))), 128))])) : Y("", !0)])) : Y("", !0);
	}
}), [["styles", [".overview{--inset:clamp(18px, 3cqi, 36px);font-variant-numeric:tabular-nums;gap:18px;line-height:1.35;display:grid}.overview>*,.storage-info,.storage-facts>*,.overview-value{min-width:0}.storage-summary{background:linear-gradient(112deg, color-mix(in srgb, #00bb85 5%, var(--sax-surface)), color-mix(in srgb, #00b09c 19%, var(--sax-surface)));border-color:color-mix(in srgb, #00bb85 14%, var(--sax-border));flex-direction:column;display:flex}.storage-main{padding:18px 1% 18px var(--inset);flex:1;justify-content:space-between;align-items:center;display:flex;position:relative}.storage-main:before{content:\"\";pointer-events:none;background:repeating-linear-gradient(26deg,#0000 0 23px,#559a8e18 23px 24px),repeating-linear-gradient(-26deg,#0000 0 23px,#559a8e18 23px 24px);position:absolute;inset:0;-webkit-mask-image:linear-gradient(90deg,#0000 28%,#000);mask-image:linear-gradient(90deg,#0000 28%,#000)}.storage-info{flex-direction:column;align-items:start;gap:10px;display:flex;position:relative}.storage-soc{max-width:100%}.storage-soc summary{cursor:pointer;overflow-wrap:anywhere;list-style:none}.storage-soc summary::-webkit-details-marker{display:none}.storage-soc summary>span{align-items:center;gap:6px;margin:0;font-size:17px;font-weight:500;display:flex}.storage-soc summary svg{width:16px;transform:rotate(90deg)}.storage-soc[open] summary svg{transform:rotate(-90deg)}.storage-soc[open] .storage-level{font-size:30px}.storage-level{letter-spacing:-.06em;margin-top:8px;font-size:clamp(40px,6.8cqi,80px);font-weight:550;line-height:1.05;display:block}.storage-level--missing{letter-spacing:-.03em;font-size:23px}.storage-flow,.storage-facts span,.storage-limit summary,.device-details summary,.device-caption{align-items:center;gap:7px;display:flex}.storage-flow{overflow-wrap:anywhere;max-width:100%;color:var(--sax-green);font-size:16px;font-weight:500}.storage-flow svg{fill:currentColor;width:17px}.storage-limit{max-width:100%;margin-top:7px}.storage-limit summary,.device-details summary{cursor:pointer;min-height:44px;font-weight:500;list-style:none}.storage-limit summary::-webkit-details-marker{display:none}.device-details summary::-webkit-details-marker{display:none}.storage-limit summary{background:var(--sax-surface);border:1px solid var(--sax-border);border-radius:12px;width:-moz-fit-content;width:fit-content;padding:0 12px}.storage-limit summary svg{width:16px}.storage-limit[open] summary svg,.device-details[open] summary>svg:last-child{transform:rotate(90deg)}.storage-limit[open] .entity-control{margin-top:12px}.storage-main:has(.storage-limit[open]){padding-right:var(--inset)}.storage-main:has(.storage-limit[open]) .storage-info{width:100%}.battery-cycle{color:var(--sax-muted);cursor:pointer;width:44px;height:44px;font:inherit;background:0 0;border:0;border-radius:50%;place-items:center;padding:0;display:grid;position:absolute;top:3px;right:3px}.battery-cycle:hover,.battery-cycle:focus-visible{background:color-mix(in srgb, var(--sax-green) 10%, transparent);color:var(--sax-green)}.battery-cycle svg{width:18px;height:18px}.battery-warning{margin:0 var(--inset) 12px}.storage-main:has(.storage-limit[open]) :is(.battery-level,.battery-cycle){display:none}.battery-level{flex:none;width:49%;max-width:320px;margin-top:16px;margin-right:2%;position:relative}.storage-facts{padding:20px var(--inset);background:color-mix(in srgb, var(--sax-surface) 56%, transparent);border-top:1px solid var(--sax-border);border-radius:0 0 var(--sax-radius) var(--sax-radius);grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;display:grid}.storage-facts>div:only-child{grid-column:1/-1}.storage-facts>div+div{border-left:1px solid var(--sax-border);padding-left:var(--inset)}.storage-facts span,.overview-value span{color:var(--sax-muted);letter-spacing:0;font-size:14px}.storage-facts .dashboard-icon{width:17px}.grid-import{transform:rotate(180deg)}.storage-facts strong,.overview-value strong{letter-spacing:-.035em;margin-top:3px;font-size:clamp(22px,2.7cqi,29px);font-weight:500;display:block}.overview-links{grid-auto-rows:1fr;gap:14px;display:grid}.overview-links a{color:inherit;align-items:center;gap:clamp(12px,1.8cqi,22px);min-height:88px;padding:16px clamp(14px,2.4cqi,26px);text-decoration:none;display:flex}.overview-links a:hover,.storage-limit summary:hover,.device-details summary:hover{background:color-mix(in srgb, var(--sax-green) 5%, var(--sax-surface))}.overview-links a>svg:last-child,.device-details summary>svg:last-child{color:var(--sax-muted);margin-left:auto}@container sax-content (width>=680px){.overview:has(>:nth-child(2)){grid-template-columns:minmax(0,1.45fr) minmax(0,1fr)}}@container sax-content (width<=679px){.overview{gap:12px}.storage-main{padding-block:15px}.storage-info{gap:7px}.storage-level:not(.storage-level--missing){font-size:clamp(36px,11cqi,54px)}.storage-soc summary>span,.storage-flow{font-size:14px}.storage-limit summary{gap:3px;padding:4px 8px;font-size:14px}.storage-facts{padding:14px var(--inset);grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.storage-facts>div+div{padding-left:12px}.storage-facts span{gap:4px}.storage-facts strong{font-size:21px}.overview-links{gap:9px}.overview-links a{min-height:76px;padding:11px 16px}.overview-value strong{font-size:20px}}@container sax-content (width<=360px){.storage-facts span svg{display:none}.storage-flow{gap:4px;font-size:13px}.battery-level{width:42%;margin-right:0}}"]]]), Fl = {
	key: 0,
	class: "entity-value"
}, Il = { class: "entity-value__name" }, Ll = { class: "entity-value__state" }, Rl = /*#__PURE__*/ To(/* @__PURE__ */ V({
	__name: "EntityValue",
	props: {
		domain: { type: null },
		entityKey: { type: String },
		display: { type: Object }
	},
	setup(e) {
		let t = e, n = Fn(xs), r = X(() => t.display ?? n?.entity(t.domain, t.entityKey));
		return (e, t) => r.value ? (W(), G("div", Fl, [K("span", Il, L(r.value.name), 1), K("span", Ll, L(r.value.displayValue), 1)])) : Y("", !0);
	}
}), [["styles", [".entity-value{color:var(--primary-text-color,#212121);overflow-wrap:anywhere;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:8px 20px;line-height:1.5;display:flex}.entity-value__name{color:var(--secondary-text-color,#666)}.entity-value__state{font-weight:500}"]]]), zl = { class: "general-view" }, Bl = {
	key: 0,
	class: "general-view__status",
	role: "status"
}, Vl = {
	key: 1,
	class: "general-view__status",
	role: "status"
}, Hl = {
	key: 0,
	class: "device-caption"
}, Ul = { class: "device-grid" }, Wl = ["aria-labelledby"], Gl = ["id"], Kl = { class: "general-view__rows" }, ql = /*#__PURE__*/ To(/* @__PURE__ */ V({
	__name: "GeneralView",
	props: {
		hass: { type: Object },
		entryId: { type: String },
		basePath: { type: String }
	},
	emits: ["navigate"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Fn(xs), a = Kn(), o = X(() => i?.language.value === "de" ? {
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
			let s = hs(r / a, n.hass, 1);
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
		})).filter((e) => e.entities.length)), f = X(() => d.value.length > 0), p = /* @__PURE__ */ R(), m = X(() => i?.entity("switch", "storage_switch"));
		B([p, () => m.value?.pending || m.value?.error], ([e, t]) => {
			e && t && (e.open = !0);
		});
		let h = X(() => i?.entity("sensor", "storage_event_text")), g = X(() => f.value || [
			"soc",
			"storage_max_cell_temp",
			"charge_power",
			"discharge_power",
			"smartmeter_power"
		].some((e) => i?.entity("sensor", e)) || i?.entity("number", "max_soc") || i?.entity("sensor", "economics_current_import_price") || i?.entity("sensor", "economics_net_savings") || i?.entity("switch", "grid_serving_enabled"));
		return (t, n) => (W(), G("div", zl, [
			!z(i)?.ready.value && !z(i)?.error.value ? (W(), G("p", Bl, L(o.value.loading), 1)) : z(i)?.ready.value && !g.value ? (W(), G("p", Vl, L(o.value.empty), 1)) : Y("", !0),
			g.value ? (W(), xi(Pl, {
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
				h.value ? (W(), G("span", Hl, L(h.value.displayValue), 1)) : Y("", !0),
				q(Z, { name: "next" })
			]), K("div", Ul, [(W(!0), G(U, null, H(d.value, (e) => (W(), G("section", {
				key: e.title,
				class: I(["general-view__card", `general-view__card--${e.title}`]),
				"aria-labelledby": `${z(a)}-${e.title}`
			}, [K("h2", { id: `${z(a)}-${e.title}` }, L(o.value[e.title]), 9, Gl), K("div", Kl, [(W(!0), G(U, null, H(e.entities, ([e, t]) => (W(), G(U, { key: `${e}.${t}` }, [e === "switch" ? (W(), xi(vl, {
				key: 0,
				domain: e,
				"entity-key": t,
				"confirm-switch": e === "switch" && t === "storage_switch"
			}, null, 8, [
				"domain",
				"entity-key",
				"confirm-switch"
			])) : (W(), xi(Rl, {
				key: 1,
				domain: e,
				"entity-key": t,
				display: t === "battery_cycles" ? l.value : void 0
			}, null, 8, [
				"domain",
				"entity-key",
				"display"
			]))], 64))), 128))])], 10, Wl))), 128))])], 512)) : Y("", !0)
		]));
	}
}), [["styles", [".general-view{gap:18px;min-width:0;display:grid}.device-details{min-width:0}.device-details summary{border-radius:var(--sax-radius);gap:14px;min-height:64px;padding:12px 24px}.device-caption{color:var(--sax-muted);text-align:right;margin-left:auto;font-weight:450}.device-details summary>.device-caption+svg:last-child{margin-left:0}.device-grid{border-top:1px solid var(--divider-color,#dce5e5);min-width:0;padding:16px 0;display:grid}.general-view__card{min-width:0;padding-inline:24px}.general-view__card+.general-view__card{border-inline-start:1px solid var(--sax-border)}.general-view__card h2{color:var(--sax-green,var(--primary-color));margin:0 0 6px;font-size:15px;font-weight:550;line-height:1.5}.general-view__rows>.entity-value{min-height:36px;padding-block:7px}.general-view__rows>*+*{border-top:1px solid var(--divider-color,#dce5e5)}.general-view__rows .entity-control{padding:4px 0 0}.general-view__status{color:var(--secondary-text-color,#666);margin:0;line-height:1.6}@container sax-content (width>=680px){.device-grid:has(>:nth-child(2)){grid-template-columns:repeat(2,minmax(0,1fr))}}@container sax-content (width<=679px){.general-view{gap:12px}.device-details summary{gap:8px;min-height:58px;padding:10px 14px}.general-view__card{padding-inline:14px}.general-view__card+.general-view__card{border-inline-start:0;border-top:1px solid var(--sax-border);margin-top:8px;padding-top:14px}}@container sax-content (width<=360px){.device-details summary>svg:first-child{display:none}}"]]]), Jl = { class: "sensor-picker" }, Yl = [
	"value",
	"disabled",
	"name",
	"aria-invalid",
	"aria-describedby"
], Xl = { value: "" }, Zl = ["value"], Ql = /*#__PURE__*/ To(/* @__PURE__ */ V({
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
		return (t, n) => (W(), G("label", Jl, [J(L(e.label), 1), K("select", {
			value: e.modelValue ?? "",
			disabled: e.disabled,
			name: e.name,
			"aria-invalid": e.invalid || void 0,
			"aria-describedby": e.describedBy,
			onChange: n[0] ||= (e) => r("update:modelValue", e.target.value || null)
		}, [K("option", Xl, L(e.hass?.language?.startsWith("de") ? "Nicht konfiguriert" : "Not configured"), 1), (W(!0), G(U, null, H(i.value, (e) => (W(), G("option", {
			key: e.id,
			value: e.id
		}, L(e.name), 9, Zl))), 128))], 40, Yl)]));
	}
}), [["styles", [".sensor-picker{flex-direction:column;gap:6px;min-width:0;font-size:14px;display:flex}.sensor-picker select{width:100%;min-width:0;max-width:100%;min-height:44px;font:inherit;color:var(--primary-text-color,#222);background:var(--card-background-color,#fff);border:1px solid var(--divider-color,#ccc);border-radius:6px;padding:10px}"]]]), $l = ["aria-labelledby", "aria-busy"], eu = { class: "grid-serving-source__header" }, tu = ["id"], nu = {
	key: 0,
	class: "grid-serving-source__confirmed"
}, ru = ["disabled"], iu = ["id"], au = { key: 1 }, ou = { key: 2 }, su = {
	key: 3,
	role: "status"
}, cu = {
	key: 4,
	role: "status"
}, lu = ["id"], uu = ["disabled"], du = ["disabled"], fu = ["disabled"], pu = /*#__PURE__*/ To(/* @__PURE__ */ V({
	__name: "GridServingForecastSource",
	props: { hass: { type: Object } },
	setup(e) {
		let t = e, n = Fn(xs), r = `grid-serving-source-${Kn()}`, i = /* @__PURE__ */ R(), a = /* @__PURE__ */ R(), o = /* @__PURE__ */ R(null), s = /* @__PURE__ */ R(null), c = /* @__PURE__ */ R(""), l = /* @__PURE__ */ R(!1), u = /* @__PURE__ */ R(null), d = /* @__PURE__ */ R(null), f = X(() => d.value === "invalid_sensor" || d.value === "invalid_unit"), p = /* @__PURE__ */ R(!1), m = !1, h = !1;
		lr(() => {
			m = !0;
		});
		let g = X(() => n?.connected.value ?? !1), _ = X(() => n?.language.value === "de" ? {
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
		}), v = X(() => d.value ? _.value[d.value] ?? _.value.failed : null), y = X(() => {
			let e = o.value?.pv_sensor;
			if (!e) return _.value.none;
			let n = t.hass?.states[e]?.attributes.friendly_name;
			return typeof n == "string" ? n : e;
		}), b = X(() => t.hass ? {
			...t.hass,
			states: Object.fromEntries(Object.entries(t.hass.states).filter(([, e]) => e.entity_id !== n?.entity("sensor", "grid_serving_forecast")?.metadata.entity_id && [
				"wh",
				"kwh",
				"mwh"
			].includes(String(e.attributes.unit_of_measurement ?? "").trim().toLowerCase())))
		} : void 0);
		function x(e) {
			d.value = e && typeof e == "object" && "code" in e ? String(e.code) : "failed", d.value === "forbidden" && o.value && (o.value = {
				...o.value,
				can_edit: !1
			});
		}
		async function S(e = !1) {
			if (n && !u.value && g.value) {
				u.value = "loading", d.value = null, e && (p.value = !1);
				try {
					let t = await n.loadGridServingForecast();
					if (m || h) return;
					o.value?.revision !== t.revision && (p.value = !1), o.value = t, !e && l.value && t.revision !== c.value && (d.value = "conflict"), e && t.can_edit ? (s.value = t.pv_sensor, c.value = t.revision, l.value = !0) : e && (l.value = !1);
				} catch (e) {
					m || x(e);
				} finally {
					m || (u.value = null, h ? (h = !1, S(e)) : e && l.value ? (await yn(), i.value?.querySelector("select")?.focus()) : p.value && !l.value && (await yn(), a.value?.focus()));
				}
			}
		}
		async function C() {
			if (n && !u.value && l.value && o.value?.can_edit && d.value !== "conflict") {
				if (!g.value) {
					d.value = "disconnected";
					return;
				}
				u.value = "saving", d.value = null, p.value = !1;
				try {
					let e = await n.saveGridServingForecast({
						pv_sensor: s.value,
						revision: c.value
					});
					if (m || h && n.entity("sensor", "grid_serving_forecast")?.state?.attributes.source_entity_id !== e.pv_sensor) return;
					o.value = e, l.value = !1, p.value = !0;
				} catch (e) {
					m || x(e);
				} finally {
					m || (u.value = null, h ? (h = !1, S()) : p.value && (await yn(), a.value?.focus()));
				}
			}
		}
		async function w() {
			u.value || (l.value = !1, d.value = null, await yn(), a.value?.focus());
		}
		function T() {
			u.value ? h = !0 : S();
		}
		return B([g, () => n?.ready.value], ([e, t]) => {
			e && t && (!l.value || u.value) && T();
		}, { immediate: !0 }), B(() => n?.entity("sensor", "grid_serving_forecast")?.state?.attributes.source_entity_id, (e, t) => {
			e !== t && n?.ready.value && T();
		}), (e, t) => (W(), G("section", {
			ref_key: "section",
			ref: i,
			class: "grid-serving-source",
			"aria-labelledby": `${r}-title`,
			"aria-busy": !!u.value
		}, [
			K("div", eu, [K("div", null, [K("h3", { id: `${r}-title` }, [q(Z, {
				name: "sun",
				class: "heading-icon"
			}), J(L(_.value.title), 1)], 8, tu), o.value ? (W(), G("p", nu, L(y.value), 1)) : Y("", !0)]), o.value?.can_edit && !l.value ? (W(), G("button", {
				key: 0,
				ref_key: "editButton",
				ref: a,
				type: "button",
				disabled: !!u.value || !g.value,
				onClick: t[0] ||= (e) => S(!0)
			}, L(_.value.edit), 9, ru)) : Y("", !0)]),
			l.value ? (W(), G("p", {
				key: 0,
				id: `${r}-hint`
			}, L(_.value.hint), 9, iu)) : Y("", !0),
			o.value && !o.value.pv_sensor && !l.value ? (W(), G("p", au, L(_.value.missing), 1)) : Y("", !0),
			o.value && !o.value.can_edit ? (W(), G("p", ou, L(_.value.readonly), 1)) : Y("", !0),
			u.value ? (W(), G("p", su, L(u.value === "loading" ? _.value.loading : _.value.saving), 1)) : Y("", !0),
			p.value ? (W(), G("p", cu, L(_.value.saved), 1)) : Y("", !0),
			v.value ? (W(), G("p", {
				key: 5,
				id: `${r}-error`,
				class: "grid-serving-source__error",
				role: "alert"
			}, L(v.value), 9, lu)) : Y("", !0),
			d.value === "conflict" || !o.value && v.value ? (W(), G("button", {
				key: 6,
				type: "button",
				disabled: !!u.value || !g.value,
				onClick: t[1] ||= (e) => S(l.value)
			}, L(_.value.reload), 9, uu)) : Y("", !0),
			l.value ? (W(), G("form", {
				key: 7,
				onSubmit: fo(C, ["prevent"])
			}, [q(Ql, {
				hass: b.value,
				modelValue: s.value,
				"onUpdate:modelValue": [t[2] ||= (e) => s.value = e, t[3] ||= (e) => f.value && (d.value = null)],
				label: _.value.source,
				name: "grid_serving_pv_sensor",
				disabled: !!u.value || !g.value || !o.value?.can_edit,
				invalid: f.value,
				"described-by": `${r}-hint${v.value ? ` ${r}-error` : ""}`
			}, null, 8, [
				"hass",
				"modelValue",
				"label",
				"disabled",
				"invalid",
				"described-by"
			]), q(Zc, null, {
				default: jn(() => [K("button", {
					type: "submit",
					disabled: !!u.value || !g.value || !o.value?.can_edit || d.value === "conflict"
				}, L(_.value.save), 9, du), K("button", {
					type: "button",
					disabled: !!u.value,
					onClick: w
				}, L(_.value.cancel), 9, fu)]),
				_: 1
			})], 32)) : Y("", !0)
		], 8, $l));
	}
}), [["styles", [".grid-serving-source{border-block:1px solid var(--divider-color,#ddd);gap:12px;min-width:0;margin-block:20px;padding-block:16px;display:grid}.grid-serving-source__header{justify-content:space-between;align-items:start;gap:12px;display:flex}.grid-serving-source__header>button{flex:none}.grid-serving-source__header>div{min-width:0}.grid-serving-source h3{margin:0 0 6px;font-size:16px;font-weight:500}.grid-serving-source p{color:var(--secondary-text-color,#666);overflow-wrap:anywhere;margin:0;font-size:14px;line-height:1.6}.grid-serving-source .grid-serving-source__confirmed{color:var(--primary-text-color,#222)}.grid-serving-source .grid-serving-source__error{color:var(--error-color,#b00020)}.grid-serving-source form{gap:12px;display:grid}.grid-serving-source button{border:1px solid var(--divider-color,#ccc);min-height:44px;color:var(--primary-color,#0077a3);background:var(--card-background-color,#fff);font:inherit;cursor:pointer;border-radius:6px;padding:8px 10px}.grid-serving-source button:disabled{opacity:.5;cursor:default}.grid-serving-source button:focus-visible{outline:2px solid var(--primary-color,#0077a3);outline-offset:2px}"]]]), mu = ["aria-busy"], hu = { class: "month-selection__header" }, gu = {
	class: "month-selection__overview",
	"aria-live": "polite",
	"aria-atomic": "true"
}, _u = { class: "month-selection__summary" }, vu = {
	key: 0,
	class: "month-selection__count"
}, yu = ["aria-expanded"], bu = { class: "month-selection__feedback" }, xu = {
	key: 0,
	role: "status"
}, Su = {
	key: 1,
	role: "status"
}, Cu = {
	key: 2,
	role: "status"
}, wu = {
	key: 3,
	role: "status"
}, Tu = {
	key: 0,
	class: "month-selection__hint"
}, Eu = { class: "month-selection__quarters" }, Du = ["disabled"], Ou = { class: "month-selection__options" }, ku = {
	key: 1,
	class: "month-selection__missing"
}, Au = { class: "month-selection__missing-target" }, ju = ["aria-describedby"], Mu = ["id"], Nu = /*#__PURE__*/ To(/* @__PURE__ */ V({
	__name: "MonthSelection",
	props: {
		entityKeys: { type: Array },
		alwaysExpanded: { type: Boolean },
		disabled: { type: Boolean }
	},
	setup(e) {
		let t = e, n = Fn(xs), r = /* @__PURE__ */ R(!1), i = X(() => t.alwaysExpanded || r.value), a = `sax-months-${Kn()}`, o = X(() => n?.language.value ?? "en"), s = X(() => o.value === "de" ? {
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
			K("div", hu, [K("div", gu, [K("p", _u, L(f.value), 1), d.value.length || u.value > 0 && u.value < 12 ? (W(), G("p", vu, L(p.value), 1)) : Y("", !0)]), e.alwaysExpanded ? Y("", !0) : (W(), G("button", {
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
			}, [...o[1] ||= [K("path", { d: "m6 9 6 6 6-6" }, null, -1)]], 2))], 8, yu))]),
			K("div", bu, [
				i.value ? Y("", !0) : (W(), G(U, { key: 0 }, [(W(!0), G(U, null, H(h.value, (e) => (W(), G("p", {
					key: e,
					class: "month-selection__error",
					role: "alert"
				}, L(e), 1))), 128)), m.value ? (W(), G("p", xu, L(s.value.pending), 1)) : Y("", !0)], 64)),
				z(n)?.connected.value ? Y("", !0) : (W(), G("p", Su, L(s.value.disconnected), 1)),
				d.value.length ? (W(), G("p", Cu, L(s.value.unknown) + ": " + L(d.value.map((e) => e.name).join(", ")), 1)) : Y("", !0),
				g.value.length ? (W(), G("p", wu, L(s.value.readOnly) + ": " + L(g.value.map((e) => e.name).join(", ")), 1)) : Y("", !0)
			]),
			Mn(K("div", {
				id: a,
				class: "month-selection__details"
			}, [e.alwaysExpanded ? Y("", !0) : (W(), G("p", Tu, L(s.value.hint), 1)), K("div", Eu, [(W(!0), G(U, null, H(l.value, (t) => (W(), G("fieldset", {
				key: t.index,
				disabled: e.disabled,
				class: "month-selection__quarter"
			}, [K("legend", null, L(t.name), 1), K("div", Ou, [(W(!0), G(U, null, H(t.months, (e) => (W(), G(U, { key: e.index }, [e.entity && e.key ? (W(), xi(vl, {
				key: 0,
				domain: "switch",
				"entity-key": e.key,
				label: e.name,
				"month-tile": ""
			}, null, 8, ["entity-key", "label"])) : (W(), G("div", ku, [K("label", Au, [K("span", null, L(e.name), 1), K("input", {
				type: "checkbox",
				role: "switch",
				disabled: "",
				indeterminate: !0,
				"aria-describedby": `${a}-${e.index}-missing`
			}, null, 8, ju)]), K("p", { id: `${a}-${e.index}-missing` }, L(s.value.unavailable), 9, Mu)]))], 64))), 128))])], 8, Du))), 128))])], 512), [[ma, i.value]])
		], 8, mu));
	}
}), [["styles", [".month-selection{min-width:0}.month-selection__header{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;display:flex}.month-selection__overview{overflow-wrap:anywhere;flex:180px;min-width:0}.month-selection__summary{margin:0;font-size:16px;font-weight:500;line-height:1.5}.month-selection__count,.month-selection__hint{color:var(--secondary-text-color,#666);margin:4px 0 0;font-size:14px;line-height:1.5}.month-selection__toggle{border:1px solid var(--divider-color,#e0e0e0);background:var(--card-background-color,#fff);min-height:44px;color:var(--primary-text-color,#212121);font:inherit;cursor:pointer;border-radius:8px;flex-shrink:0;justify-content:center;align-items:center;gap:8px;padding:8px 12px;font-size:14px;display:inline-flex}.month-selection__toggle:hover{background:var(--secondary-background-color,#f5f5f5)}:is(.month-selection__toggle:focus-visible,.month-selection .entity-control__month-target:has(input:focus-visible)){outline:2px solid var(--primary-color,#03a9f4);outline-offset:2px}.month-selection__toggle svg{fill:none;stroke:currentColor;stroke-width:2px;stroke-linecap:round;stroke-linejoin:round}.month-selection__chevron--expanded{transform:rotate(180deg)}.month-selection__details{border-top:1px solid var(--divider-color,#e0e0e0);margin-top:16px;padding-top:16px}.month-selection__hint{margin:0 0 16px}.month-selection__quarters{grid-template-columns:minmax(0,1fr);gap:16px;display:grid}.month-selection__quarter{border:0;min-width:0;margin:0;padding:0}.month-selection__quarter legend{color:var(--secondary-text-color,#666);margin-bottom:8px;padding:0;font-size:13px;font-weight:500}.month-selection__options{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;display:grid}.month-selection .entity-control.entity-control--month,.month-selection__missing{border:1px solid var(--divider-color,#e0e0e0);background:var(--card-background-color,#fff);border-radius:8px;flex-flow:column;align-items:stretch;gap:0;min-width:0;padding:0;display:flex}.month-selection .entity-control.entity-control--selected{border-color:color-mix(in srgb, var(--primary-color,#03a9f4) 55%, var(--divider-color,#e0e0e0));background:color-mix(in srgb, var(--primary-color,#03a9f4) 12%, var(--card-background-color,#fff))}.month-selection .entity-control__month-target,.month-selection__missing-target{cursor:pointer;border-radius:7px;flex-direction:column-reverse;flex:auto;justify-content:center;align-items:center;gap:8px;min-height:44px;padding:10px 6px;display:flex}.month-selection__missing-target{cursor:not-allowed}.month-selection .entity-control__month-target:has(:disabled){cursor:not-allowed}.month-selection .entity-control__name,.month-selection__missing-target span{text-align:center;overflow-wrap:anywhere;min-width:0;max-width:100%;font-size:14px;font-weight:500;line-height:1.4}.month-selection__missing input[type=checkbox]{width:22px;height:22px;min-height:22px;accent-color:var(--primary-color,#03a9f4);flex-shrink:0;margin:0;padding:0}.month-selection .entity-control__feedback,.month-selection__missing p{overflow-wrap:anywhere;min-width:0;color:var(--secondary-text-color,#666);flex:none;margin:0;padding:0 12px 10px;font-size:13px;line-height:1.5}.month-selection__feedback{color:var(--secondary-text-color,#666);overflow-wrap:anywhere;gap:8px;margin-top:12px;font-size:14px;line-height:1.5;display:grid}.month-selection__feedback:empty{display:none}.month-selection__feedback p{margin:0}.month-selection__error{color:var(--error-color,#b71c1c)}@container sax-content (width>=600px){.month-selection__quarters{grid-template-columns:repeat(2,minmax(0,1fr))}}"]]]), Pu = ["aria-labelledby"], Fu = { class: "status-card__header" }, Iu = ["id"], Lu = { class: "status-card__body" }, Ru = { class: "status-card__reading" }, zu = {
	class: "status-card__art",
	"aria-hidden": "true"
}, Bu = {
	key: 0,
	class: "status-card__facts"
}, Vu = /*#__PURE__*/ To(/* @__PURE__ */ V({
	__name: "StatusCard",
	props: {
		icon: { type: String },
		title: { type: String }
	},
	setup(e) {
		let t = Kn();
		return (n, r) => (W(), G("section", {
			class: I(["sax-card status-card", "status-card--" + e.icon]),
			"aria-labelledby": z(t)
		}, [
			K("div", Fu, [K("h2", {
				id: z(t),
				class: "card-heading"
			}, [q(Z, { name: e.icon === "battery" ? "plug" : e.icon === "balance" ? "savings" : e.icon }, null, 8, ["name"]), J(L(e.title), 1)], 8, Iu), fr(n.$slots, "control")]),
			K("div", Lu, [K("div", Ru, [fr(n.$slots, "default")]), K("span", zu, [q(Z, { name: e.icon }, null, 8, ["name"])])]),
			n.$slots.facts ? (W(), G("div", Bu, [fr(n.$slots, "facts")])) : Y("", !0)
		], 10, Pu));
	}
}), [["styles", [".status-layout,.status-stack{font-variant-numeric:tabular-nums;gap:16px;min-width:0;display:grid}.status-stack{grid-template-rows:1fr auto}@container sax-content (width>=860px){.status-layout:has(>:nth-child(2)){grid-template-columns:minmax(0,1.21fr) minmax(0,1fr)}}.status-card{--tone:var(--sax-green,#006e5c);--glow:#01bca0;--art:#3de0b0, #008875 53%, #07595a;--inset:clamp(16px, 4.5cqw, 32px);isolation:isolate;border-color:color-mix(in srgb, var(--tone) 24%, var(--sax-surface,#fff));background-color:var(--sax-surface,#fff);background-image:linear-gradient(112deg, color-mix(in srgb, var(--glow) 4%, var(--sax-surface,#fff)), color-mix(in srgb, var(--glow) 15%, var(--sax-surface,#fff)));flex-direction:column;display:flex;position:relative;overflow:hidden;container:status/inline-size}.status-card--tariff{--glow:#9167fe;--tone:color-mix(in srgb, #9167fe 65%, var(--primary-text-color,#152e32));--art:#c7bcff, #8c76ee 53%, #533ba5}.status-card--sun{--glow:#ffa628;--tone:color-mix(in srgb, #df7900 60%, var(--primary-text-color,#152e32));--art:#ffdc76, #efa126 53%, #b15c12}.status-card:before{content:\"\";z-index:-1;background:repeating-linear-gradient(28deg, transparent 0 23px, var(--tone) 23px 24px), repeating-linear-gradient(152deg, transparent 0 23px, var(--tone) 23px 24px);opacity:.09;position:absolute;inset:0;-webkit-mask-image:radial-gradient(at 93% 25%,#000,#0000 63%);mask-image:radial-gradient(at 93% 25%,#000,#0000 63%)}.status-card__header,.status-card__body,.status-link{justify-content:space-between;align-items:center;gap:12px;display:flex}.status-card__header{padding:var(--inset) var(--inset) 0;flex-wrap:wrap}.status-card__header h2{min-height:44px;margin:0;font-size:18px}.status-card__header svg{color:var(--tone)}.status-card__body{padding:clamp(22px, 6cqw, 48px) var(--inset);flex:auto}.status-card__reading{overflow-wrap:anywhere;flex:auto;min-width:0;line-height:1.45}.status-card__reading p{margin:8px 0 0}.status-metric{letter-spacing:-.05em;text-wrap:balance;font-size:clamp(28px,8cqw,56px);font-weight:600;line-height:1.15;display:block}.status-message{letter-spacing:-.025em;text-wrap:balance;font-size:clamp(21px,5.1cqw,34px);font-weight:550;line-height:1.24}.status-caption{color:var(--tone);align-items:center;gap:7px;margin-top:12px;font-size:16px;font-weight:500;line-height:1.45;display:flex}.status-card__art{aspect-ratio:1;color:#fff;background:linear-gradient(150deg, var(--art));width:clamp(54px,16cqw,106px);box-shadow:inset 1px 1.5px 2px #ffffffd0, inset -2px -3px 5px #0001, 2px 3px 0 var(--glow), 3px 6px 0 var(--tone), 6px 16px 21px color-mix(in srgb, var(--tone) 22%, transparent);border-radius:27%;flex:none;place-items:center;margin:0 6px 6px 0;display:grid;position:relative;transform:rotate(9deg)skewY(-2deg)}.status-card__art:before{content:\"\";background:linear-gradient(148deg,#fff3,#0000 49%);border:1px solid #fff4;border-radius:25%;position:absolute;inset:6%}.status-card__art svg{filter:drop-shadow(0 1px 1px #0002);width:60%;height:60%}.status-card__facts{background:color-mix(in srgb, var(--sax-surface,#fff) 42%, transparent);border-top:1px solid color-mix(in srgb, var(--tone) 17%, transparent);padding:18px var(--inset);flex-wrap:wrap;align-items:stretch;gap:12px 0;display:flex}.status-fact{min-width:0;color:var(--sax-muted,#556b70);flex-direction:column;flex:1;justify-content:flex-start;gap:5px;padding-right:14px;line-height:1.4;display:flex}.status-fact+.status-fact{border-left:1px solid color-mix(in srgb, var(--tone) 17%, transparent);padding:0 0 0 18px}.status-fact strong,.status-fact .entity-value__state{color:var(--primary-text-color,#152e32);letter-spacing:-.025em;font-size:clamp(17px,4cqw,24px);font-weight:550}.status-link{min-height:76px;color:inherit;padding:16px 20px;font-size:16px;font-weight:550;text-decoration:none}.status-link:hover{border-color:var(--sax-green)}.status-link>span{flex:1;min-width:0}.status-link small{color:var(--sax-muted);margin-bottom:4px;font-size:14px;font-weight:400;display:block}.status-link strong{letter-spacing:-.02em;font-size:21px;font-weight:550}.status-link>svg:last-child{color:var(--sax-muted)}:is(.status-card,.rule-footer,.consumption-settings) .status-switch{align-items:center;gap:8px;min-height:44px;margin:0;padding:0;font-weight:550;display:flex}.status-switch .entity-control__description{flex:auto}.status-switch .entity-control__feedback:empty{display:none}:is(.status-card,.rule-footer,.consumption-settings) .status-switch input[type=checkbox]{appearance:none;background:var(--sax-muted,#556b70);cursor:pointer;border:0;border-radius:18px;flex:none;width:44px;height:26px;min-height:26px;margin:0;padding:0;position:relative}:is(.status-card,.rule-footer,.consumption-settings) .status-switch input:checked{background:#007460}:is(.status-card,.rule-footer,.consumption-settings) .status-switch input:disabled{opacity:.65;cursor:default}.status-switch input:after{content:\"\";background:#fff;border-radius:50%;width:20px;height:20px;position:absolute;top:3px;left:3px;box-shadow:0 1px 3px #0002}.status-switch input:checked:after{transform:translate(18px)}.status-switch input:indeterminate:after{transform:translate(9px)}@media (forced-colors:active){:is(.status-card,.rule-footer) .status-switch input[type=checkbox]{appearance:auto}.status-switch input:after{display:none}}@container status (width<=375px){.status-card__header{gap:6px}.status-card__header h2{gap:6px;font-size:16px}.status-card__facts{padding-block:14px}.status-fact{padding-right:9px;font-size:14px}.status-fact+.status-fact{padding-left:10px}.status-caption{font-size:14px}}@container status (width<=330px){.status-card__art{display:none}}"]]]), Hu = ["aria-busy"], Uu = { class: "time-window-control__inputs" }, Wu = ["for"], Gu = [
	"id",
	"name",
	"value",
	"disabled",
	"aria-invalid",
	"aria-describedby",
	"onInput",
	"onChange",
	"onBlur"
], Ku = ["disabled"], qu = ["disabled"], Ju = ["id"], Yu = ["id"], Xu = ["aria-label"], Zu = [
	"disabled",
	"aria-label",
	"aria-valuenow",
	"aria-valuetext",
	"aria-describedby",
	"onKeydown",
	"onPointerdown"
], Qu = {
	class: "time-window-control__marker-label",
	"aria-hidden": "true"
}, $u = { class: "time-window-control__duration" }, ed = ["id"], td = ["id"], nd = {
	key: 0,
	class: "time-window-control__error",
	role: "alert"
}, rd = {
	key: 1,
	role: "status"
}, id = /*#__PURE__*/ To(/* @__PURE__ */ V({
	__name: "TimeWindowControl",
	props: { kind: { type: String } },
	setup(e) {
		let t = e, n = Fn(xs), r = X(() => n?.entity("time", `${t.kind}_start`)), i = X(() => n?.entity("time", `${t.kind}_end`)), a = `sax-window-${Kn()}`, o = X(() => n?.language.value ?? "en"), s = X(() => o.value === "de" ? {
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
		}), c = /* @__PURE__ */ R(""), l = /* @__PURE__ */ R(""), u = /* @__PURE__ */ R(!1), d = /* @__PURE__ */ R(), f = /* @__PURE__ */ R(), p = /* @__PURE__ */ R(null), m = /* @__PURE__ */ R(!1), h = /* @__PURE__ */ R(!1), g = /* @__PURE__ */ R(!1), _ = 0, v = null;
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
		let S = X(() => r.value?.state?.state ?? ""), C = X(() => i.value?.state?.state ?? ""), w = X(() => !!r.value?.available && !!i.value?.available && $(S.value) !== null && $(C.value) !== null), T = X(() => typeof r.value?.metadata.device_id == "string" && r.value.metadata.device_id.length > 0 && r.value.metadata.device_id === i.value?.metadata.device_id), E = X(() => w.value ? `${b(S.value)} – ${b(C.value)}${s.value.unit ? ` ${s.value.unit}` : ""}` : [r.value, i.value].map((e) => e?.available && $(e.state?.state ?? "") !== null ? `${b(e.state.state)}${s.value.unit ? ` ${s.value.unit}` : ""}` : s.value.missingValue).join(" – ")), D = X(() => $(c.value) !== null && $(l.value) !== null), O = X(() => u.value && ($(c.value) !== $(S.value) || $(l.value) !== $(C.value))), k = X(() => m.value || !!r.value?.pending || !!i.value?.pending), A = X(() => !n?.ready.value || !n.connected.value || !w.value || !T.value || !r.value?.canControl || !i.value?.canControl || k.value), j = X(() => p.value ? `${P.value.find((e) => e.key === p.value).name}: ${s.value.invalid}` : r.value?.error || i.value?.error), ee = X(() => n?.connected.value ? w.value ? T.value ? !r.value?.canControl || !i.value?.canControl ? s.value.readOnly : k.value ? s.value.pending : h.value ? s.value.awaiting : g.value ? s.value.changed : "" : s.value.incompatible : s.value.unavailable : s.value.disconnected), M = X(() => u.value || !w.value ? c.value : S.value), N = X(() => u.value || !w.value ? l.value : C.value), te = X(() => {
			let e = $(M.value), t = $(N.value);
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
			let e = $(M.value), t = $(N.value);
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
		B([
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
		}), B(A, (e) => {
			e && re();
		}, { flush: "sync" }), lr(re);
		function F(e, t) {
			A.value || (e === "start" ? c.value = t : l.value = t, p.value === e && (p.value = null), u.value = !0, h.value = !1, g.value = !1);
		}
		function ie(e, t) {
			let n = t.target;
			F(e, n.value);
		}
		function oe(e) {
			let t = Es(e);
			return $(t) === null ? e : x(t);
		}
		function se(e) {
			let t = ["start", "end"].map((e) => ({
				boundary: e,
				input: f.value?.querySelector(`[name="${e}"]`)
			}));
			for (let { boundary: n, input: r } of t) {
				if (!r) continue;
				let t = n === "start" ? c.value : l.value, i = !e || n === e ? oe(r.value) : r.value;
				(r.value !== t || i !== t) && F(n, i), r.value = i;
			}
		}
		function ce(e) {
			A.value || se(e);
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
			(t.key in r || t.key === "Home" || t.key === "End") && (t.preventDefault(), F(e, x(y(t.key === "Home" ? 0 : t.key === "End" ? 86340 : Math.max(0, Math.min(86340, Math.floor(n / 60) * 60 + r[t.key]))))));
		}
		function ue(e) {
			if (!v || v.pointerId !== e.pointerId || A.value || !d.value) return;
			let t = d.value.getBoundingClientRect();
			if (t.width <= 0 || !v.moved && e.clientX === v.originX) return;
			let n = Math.max(0, Math.min(1439, Math.round(v.originSeconds / 60 + (e.clientX - v.originX) / t.width * 1440)));
			v.moved = !0, F(v.boundary, y(n * 60).slice(0, 5));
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
			if (se(), p.value = $(c.value) === null ? "start" : $(l.value) === null ? "end" : null, p.value) {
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
			onSubmit: fo(me, ["prevent"])
		}, [
			K("div", Uu, [(W(!0), G(U, null, H(P.value, (e) => (W(), G("label", {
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
				onInput: (t) => ie(e.key, t),
				onChange: (t) => ce(e.key),
				onBlur: (t) => ce(e.key)
			}, null, 40, Gu)], 8, Wu))), 128)), q(Zc, null, {
				default: jn(() => [K("button", {
					class: "time-window-control__apply",
					type: "submit",
					disabled: A.value
				}, L(s.value.apply), 9, Ku), K("button", {
					class: "time-window-control__cancel",
					type: "button",
					disabled: k.value,
					onClick: pe
				}, L(s.value.cancel), 9, qu)]),
				_: 1
			})]),
			K("p", {
				id: `${a}-time-hint`,
				class: "time-window-control__hint"
			}, L(s.value.timeHint), 9, Ju),
			K("p", {
				id: `${a}-confirmed`,
				class: I(["time-window-control__confirmed", { "time-window-control__sr-only": w.value && !O.value && !k.value && !h.value && !E.value.match(/:\d\d:\d\d/) }])
			}, L(s.value.confirmed) + ": " + L(E.value), 11, Yu),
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
				style: ae(e)
			}, null, 4))), 128))], 2), (W(!0), G(U, null, H(P.value, (e) => (W(), G("button", {
				key: e.key,
				type: "button",
				role: "slider",
				class: I(["time-window-control__handle", `time-window-control__handle--${e.key}`]),
				style: ae({ left: `${(z($)(e.value) ?? 0) / 864}%` }),
				disabled: A.value || !D.value,
				"aria-label": e.marker,
				"aria-valuemin": "0",
				"aria-valuemax": "86340",
				"aria-valuenow": z($)(e.value) ?? 0,
				"aria-valuetext": `${b(e.value)}${s.value.unit ? ` ${s.value.unit}` : ""}`,
				"aria-describedby": `${a}-help ${a}-confirmed`,
				"aria-orientation": "horizontal",
				onKeydown: (t) => le(e.key, t),
				onPointerdown: (t) => de(e.key, t),
				onPointermove: ue,
				onPointerup: fe,
				onPointercancel: re,
				onLostpointercapture: re
			}, [K("span", Qu, L(e.shortName), 1), t[0] ||= K("span", {
				class: "time-window-control__marker-dot",
				"aria-hidden": "true"
			}, null, -1)], 46, Zu))), 128))], 8, Xu),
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
			K("p", $u, [K("span", null, L(O.value ? s.value.draft : s.value.duration) + ":", 1), J(" " + L(te.value), 1)]),
			K("p", {
				id: `${a}-help`,
				class: "time-window-control__sr-only"
			}, L(s.value.help), 9, ed),
			K("div", {
				id: `${a}-status`,
				class: "time-window-control__feedback"
			}, [j.value ? (W(), G("p", nd, L(j.value), 1)) : ee.value ? (W(), G("p", rd, L(ee.value), 1)) : Y("", !0)], 8, td)
		], 40, Hu)) : Y("", !0);
	}
}), [["styles", [".time-window-control{min-width:0;color:var(--primary-text-color,#212121)}.time-window-control__inputs{flex-wrap:wrap;align-items:end;gap:10px;display:flex}.time-window-control__field{flex:136px;gap:5px;min-width:0;font-size:14px;display:grid}.time-window-control__field input,.time-window-control__apply,.time-window-control__cancel{box-sizing:border-box;border:1px solid var(--divider-color,#767676);min-width:0;max-width:100%;min-height:44px;color:inherit;background:var(--card-background-color,#fff);font:inherit;border-radius:6px;padding:8px 10px;font-size:16px}.time-window-control__field input{width:100%}.time-window-control__apply,.time-window-control__cancel{border-color:var(--primary-color,#03a9f4);cursor:pointer;flex:none;padding-inline:7px}.time-window-control__hint,.time-window-control__confirmed,.time-window-control__duration{color:var(--secondary-text-color,#666);overflow-wrap:anywhere;margin:9px 0 0;font-size:14px;line-height:1.5}.time-window-control__timeline{height:94px;margin:6px 22px 0;position:relative}.time-window-control__rail{background:var(--divider-color,#ddd);border-radius:3px;height:6px;position:absolute;top:44px;left:0;right:0;overflow:hidden}.time-window-control__segment{background:var(--primary-color,#03a9f4);height:100%;position:absolute}.time-window-control__rail--draft .time-window-control__segment{background-image:repeating-linear-gradient(135deg,#0000 0 5px,#ffffff3d 5px 8px)}.time-window-control__handle{width:44px;height:44px;min-height:0;color:inherit;font:inherit;cursor:ew-resize;touch-action:none;background:0 0;border:0;border-radius:6px;padding:0;display:block;position:absolute;transform:translate(-50%)}.time-window-control__handle--start{top:0}.time-window-control__handle--end{top:50px}.time-window-control__marker-label{white-space:nowrap;width:max-content;font-size:12px;line-height:16px;position:absolute;left:50%;transform:translate(-50%)}.time-window-control__handle--start .time-window-control__marker-label{top:0}.time-window-control__handle--end .time-window-control__marker-label{bottom:0}.time-window-control__marker-dot{box-sizing:border-box;border:2px solid var(--primary-color,#03a9f4);background:var(--card-background-color,#fff);border-radius:50%;width:18px;height:18px;position:absolute;left:13px}.time-window-control__handle--start .time-window-control__marker-dot{bottom:3px}.time-window-control__handle--end .time-window-control__marker-dot{top:3px}.time-window-control__marker-dot:after{content:\"\";background:var(--primary-color,#03a9f4);width:2px;height:6px;position:absolute;left:6px}.time-window-control__handle--start .time-window-control__marker-dot:after{top:14px}.time-window-control__handle--end .time-window-control__marker-dot:after{bottom:14px}.time-window-control__ticks{height:18px;color:var(--secondary-text-color,#666);margin:0 22px;font-size:12px;position:relative}.time-window-control__ticks span{white-space:nowrap;position:absolute;left:0}.time-window-control__ticks span:nth-child(2){left:25%;transform:translate(-50%)}.time-window-control__ticks span:nth-child(3){left:50%;transform:translate(-50%)}.time-window-control__ticks span:nth-child(4){left:75%;transform:translate(-50%)}.time-window-control__ticks span:last-child{left:auto;right:0}.time-window-control :disabled{opacity:.6;cursor:not-allowed}.time-window-control input:focus-visible,.time-window-control button:focus-visible{outline:2px solid var(--primary-color,#03a9f4);outline-offset:2px}.time-window-control__feedback{color:var(--secondary-text-color,#666);overflow-wrap:anywhere;margin-top:6px;font-size:14px;line-height:1.5}.time-window-control__feedback:empty{display:none}.time-window-control__feedback p{margin:0}.time-window-control__error{color:var(--error-color,#b71c1c)}.time-window-control__sr-only{clip-path:inset(50%);white-space:nowrap;border:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}"]]]), ad = { class: "charging-view" }, od = {
	key: 0,
	role: "status"
}, sd = {
	key: 1,
	role: "status"
}, cd = {
	key: 2,
	class: "status-layout"
}, ld = {
	key: 0,
	class: "status-metric"
}, ud = { class: "status-stack" }, dd = { class: "charging-view__card sax-card" }, fd = { class: "card-heading" }, pd = [
	"disabled",
	"aria-expanded",
	"aria-controls"
], md = ["id"], hd = {
	key: 0,
	class: "charging-view__rows--months"
}, gd = ["href"], _d = /*#__PURE__*/ To(/* @__PURE__ */ V({
	__name: "GridServingView",
	props: {
		hass: { type: Object },
		basePath: { type: String }
	},
	emits: ["navigate"],
	setup(e) {
		let t = e, n = Fn(xs), r = X(() => n?.language.value === "de"), i = Kn(), a = /* @__PURE__ */ R(!1), o = X(() => (t.basePath ?? "/sax-power-vue") + "/laden"), s = X(() => n?.entity("time", "grid_serving_start")), c = X(() => n?.entity("time", "grid_serving_end")), l = X(() => n?.entity("switch", "grid_serving_enabled")), u = X(() => n?.entity("number", "grid_serving_forecast_threshold")), d = X(() => n?.entity("sensor", "grid_serving_forecast")), f = X(() => n?.entity("binary_sensor", "grid_serving_active")), p = X(() => n?.entity("sensor", "grid_serving_pause_status")), m = Array.from({ length: 12 }, (e, t) => "grid_serving_month_" + (t + 1)), h = X(() => !!l.value || m.some((e) => n?.entity("switch", e))), g = X(() => !!(s.value || c.value)), _ = X(() => r.value ? "Nicht verfügbar" : "Unavailable"), v = X(() => {
			let e = Ds(s.value?.available ? s.value.state?.state : void 0), t = Ds(c.value?.available ? c.value.state?.state : void 0);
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
		return (t, s) => (W(), G("div", ad, [!z(n)?.ready.value && !z(n)?.error.value ? (W(), G("p", od, L(r.value ? "Die Entitäten werden geladen …" : "Loading entities …"), 1)) : z(n)?.ready.value && !(l.value || h.value || g.value || d.value || u.value || p.value || f.value) ? (W(), G("p", sd, L(r.value ? "Für diese Ansicht sind keine Entitäten verfügbar." : "No entities are available for this view."), 1)) : z(n)?.ready.value || a.value ? (W(), G("div", cd, [q(Vu, {
			icon: "sun",
			title: r.value ? "Ladepause" : "Charging pause"
		}, dr({
			control: jn(() => [l.value ? (W(), xi(vl, {
				key: 0,
				class: "status-switch",
				domain: "switch",
				"entity-key": "grid_serving_enabled",
				label: r.value ? "Automatik" : "Automatic"
			}, null, 8, ["label"])) : Y("", !0)]),
			default: jn(() => [g.value && !a.value ? (W(), G("strong", ld, L(v.value), 1)) : Y("", !0), p.value || f.value ? (W(), G("div", {
				key: 1,
				role: "status",
				class: I(a.value ? "status-message" : "status-caption")
			}, [q(Z, { name: "clock" }), J(L(y.value), 1)], 2)) : Y("", !0)]),
			_: 2
		}, [d.value || !a.value && u.value ? {
			name: "facts",
			fn: jn(() => [q(Rl, {
				class: "status-fact",
				domain: "sensor",
				"entity-key": "grid_serving_forecast",
				display: d.value && !r.value ? {
					name: d.value.name.replace(/^PV-Prognose/, "PV forecast"),
					displayValue: d.value.displayValue
				} : void 0
			}, null, 8, ["display"]), a.value ? Y("", !0) : (W(), xi(Rl, {
				key: 0,
				class: "status-fact",
				domain: "number",
				"entity-key": "grid_serving_forecast_threshold"
			}))]),
			key: "0"
		} : void 0]), 1032, ["title"]), K("div", ud, [K("section", dd, [
			K("header", null, [K("h2", fd, [q(Z, {
				name: "sun",
				badge: ""
			}), J(L(r.value ? "Pausenregel" : "Pause rule"), 1)]), g.value || u.value ? (W(), G("button", {
				key: 0,
				type: "button",
				class: "pause-edit",
				disabled: b.value,
				"aria-expanded": a.value,
				"aria-controls": z(i),
				onClick: s[0] ||= (e) => a.value = !a.value
			}, L(a.value ? r.value ? "Schließen" : "Close" : r.value ? "Bearbeiten" : "Edit"), 9, pd)) : Y("", !0)]),
			Mn(K("div", {
				id: z(i),
				class: "pause-editor"
			}, [g.value ? (W(), xi(id, {
				key: 0,
				kind: "grid_serving"
			})) : Y("", !0), u.value ? (W(), xi(vl, {
				key: 1,
				domain: "number",
				"entity-key": "grid_serving_forecast_threshold"
			})) : Y("", !0)], 8, md), [[ma, a.value]]),
			q(pu, { hass: e.hass }, null, 8, ["hass"]),
			h.value ? (W(), G("div", hd, [K("h3", null, L(r.value ? "Aktive Monate" : "Active months"), 1), q(Nu, { "entity-keys": z(m) }, null, 8, ["entity-keys"])])) : Y("", !0)
		]), K("a", {
			class: "status-link sax-card",
			href: o.value,
			onClick: s[1] ||= (e) => t.$emit("navigate", e, o.value)
		}, [
			q(Z, {
				name: "plug",
				badge: ""
			}),
			K("span", null, L(r.value ? "Zur Netzladung" : "Grid charging"), 1),
			q(Z, { name: "next" })
		], 8, gd)])])) : Y("", !0)]));
	}
}), [["styles", [".charging-view__card{align-self:stretch;padding:20px}.charging-view__card header{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;display:flex}.charging-view__card h2{margin:0;font-size:18px}.charging-view__card h3{margin:0 0 6px;font-size:15px;font-weight:550}.charging-view__card .grid-serving-source{gap:8px;margin:14px 0}.charging-view__card .grid-serving-source__header{align-items:center}.charging-view__card .pause-editor{margin-top:16px}.charging-view__card .pause-editor .entity-control{border-top:1px solid var(--sax-border);padding:14px 0 0}.charging-view__card .pause-edit{background:var(--sax-surface);border:1px solid var(--sax-border);min-height:44px;color:var(--sax-green);font:inherit;cursor:pointer;border-radius:10px;padding:8px 12px}.charging-view__card .pause-edit:disabled{opacity:.6;cursor:progress}.status-card__facts .entity-value.status-fact{align-items:start;gap:5px}.status-fact .entity-value__state{margin-top:auto;font-size:clamp(17px,4cqw,24px)}@container sax-content (width>=860px){.charging-view .status-layout:has(.pause-edit[aria-expanded=true]){grid-template-columns:minmax(0,1fr)}.charging-view .status-layout:has(.pause-edit[aria-expanded=true]) .status-card__body{padding-block:14px}}@container sax-content (width<=859px){.charging-view__card{padding:16px}}"]]]), vd = ["href"], yd = /* @__PURE__ */ V({
	__name: "PauseLink",
	props: { href: { type: String } },
	setup(e) {
		let t = Fn(xs), n = X(() => t?.language.value === "de"), r = X(() => {
			let e = t?.entity("switch", "grid_serving_enabled"), r = t?.entity("binary_sensor", "grid_serving_active");
			if (r?.available && r.state?.state === "on") return n.value ? "Jetzt aktiv" : "Active now";
			if (e?.available && e.state?.state === "off") return n.value ? "Aus" : "Off";
			let i = (e) => {
				let n = t?.entity("time", e);
				return Ds(n?.available ? n.state?.state : void 0);
			}, a = i("grid_serving_start"), o = i("grid_serving_end");
			return !e?.available || e.state?.state !== "on" || !a || !o ? n.value ? "Nicht verfügbar" : "Unavailable" : a + " – " + o + (n.value ? " Uhr" : "");
		});
		return (t, i) => (W(), G("a", {
			class: "sax-card status-link electricity-pause",
			href: e.href
		}, [
			q(Z, {
				name: "sun",
				badge: ""
			}),
			K("span", null, [K("small", null, L(n.value ? "Ladepause" : "Charging pause"), 1), K("strong", null, L(r.value), 1)]),
			q(Z, { name: "next" })
		], 8, vd));
	}
});
//#endregion
//#region src/storage-prices.ts
function bd(e) {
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
function xd(e) {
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
function Sd(e) {
	let t = X(() => {
		let t = e?.tariff.value;
		return t?.tariff_type === "time_of_use" ? t : null;
	}), n = X(() => t.value?.storage_charging?.use_efficiency === !0 && t.value.storage_charging.only_profitable), r = (e) => {
		let n = Q(e);
		return n === null ? void 0 : t.value?.storage_prices?.find((e) => Math.abs(e.import_ct_kwh - n) < 1e-7);
	}, i = X(() => t.value ? xd(bd(t.value)) : null), a = X(() => {
		let t = e?.entity("sensor", "economics_current_import_price");
		return t?.available && e?.connected.value && t.state && i.value && xd(t.state.attributes) === i.value ? r(t.state.state) : void 0;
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
var Cd = ["aria-label"], wd = ["aria-labelledby"], Td = ["id"], Ed = {
	role: "status",
	class: "status-message"
}, Dd = {
	key: 0,
	class: "charge-plan__description charge-plan__forecast"
}, Od = ["aria-labelledby"], kd = ["id"], Ad = {
	key: 0,
	class: "charge-plan__demand charge-plan__demand--charging",
	"aria-live": "polite"
}, jd = { class: "charge-plan__description" }, Md = { key: 0 }, Nd = {
	key: 3,
	class: "charge-plan charge-plan--scheduled",
	"aria-live": "polite"
}, Pd = { class: "status-metric" }, Fd = { class: "status-caption" }, Id = {
	key: 0,
	class: "charge-plan__target"
}, Ld = { key: 1 }, Rd = ["aria-labelledby"], zd = ["id"], Bd = { key: 0 }, Vd = { key: 0 }, Hd = {
	key: 1,
	class: "charge-plan__description"
}, Ud = { key: 0 }, Wd = { key: 2 }, Gd = { key: 3 }, Kd = {
	key: 4,
	class: "charge-plan__target"
}, qd = { class: "status-fact charge-plan__forecast" }, Jd = { class: "status-fact" }, Yd = /*#__PURE__*/ To(/* @__PURE__ */ V({
	__name: "ChargePlan",
	props: {
		hass: { type: Object },
		automatic: { type: [Boolean, null] },
		title: { type: String },
		details: { type: String },
		dynamic: { type: Boolean }
	},
	setup(e) {
		let t = e, n = Fn(xs), r = Kn(), { status: i } = Sd(n), a = X(() => n?.language.value === "de"), o = X(() => n?.entity("sensor", "bridge_charge_plan")), s = X(() => {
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
			let i = T(f.value.empty_battery_start);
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
			return a !== null && a >= n && a <= r ? hs(a, t.hass, i) : null;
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
				if (gs(e, t.hass, i) === gs(n, t.hass, i)) return gs(e, t.hass, { timeStyle: r });
			}
			return gs(e, t.hass, {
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
			let s = e.seasonal_forecast === !0 ? a.value ? "Saisonales Verbrauchsprofil" : "Seasonal consumption profile" : a.value ? o ? `durchschnittlich ${o} W über ${i} min` : `${i} min Verbrauchsmessung` : o ? `average ${o} W over ${i} min` : `${i} min of consumption readings`;
			return {
				at: t,
				description: a.value ? `Ohne Netzladung reicht der Speicher ${n ? "laut Plan" : "voraussichtlich"} bis ${r} Uhr (${s}).` : `${n ? "The plan estimates the battery will last" : "The battery should last"} until ${r} without grid charging (${s}).`,
				basis: s
			};
		}
		let k = X(() => {
			if (!o.value?.available || !M.value || !("post_charge_status" in f.value)) return null;
			let e = f.value.post_charge_status;
			return e === "needed" || e === "not_needed" ? e : "unknown";
		}), A = X(() => {
			let e = f.value.post_charge_forecast_attributes;
			return e && typeof e == "object" && !Array.isArray(e) ? e : null;
		}), j = X(() => {
			if (!h.value?.available) return null;
			let e = h.value.state;
			return O(e?.attributes ?? {}, e?.state);
		}), ee = X(() => {
			if (y.value) return null;
			if (k.value !== null) {
				let e = A.value;
				return e && k.value !== "unknown" ? O(e, e.discharge_at) : null;
			}
			return oe.value || b.value && f.value.empty_battery_start_due === !0 ? null : f.value.seasonal_forecast === !0 ? O(f.value, f.value.discharge_at, !0) : j.value;
		}), M = X(() => [
			"waiting_for_data",
			"complete",
			"insufficient"
		].includes(v.value ?? "") && T(f.value.completed_at) !== null), N = X(() => {
			if (y.value) return "charging";
			if (p.value) return "fixed-time";
			if (l.value) return "unknown";
			if (b.value) return "fixed-target";
			if (k.value !== null) return k.value === "not_needed" ? "not-needed" : k.value;
			let e = Q(f.value.shortfall_kwh), t = f.value.completed_at != null, n = M.value && T(f.value.completion_evaluated_at) !== null && e !== null && e >= 0;
			if (t && !n) return "unknown";
			switch (v.value) {
				case "not_needed": {
					let e = w(f.value.pv_start), t = w(ee.value?.at);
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
			return n === null || n <= 0 ? null : n < .01 ? `${a.value ? "weniger als" : "less than"} ${hs(.01, t.hass, 2)} kWh` : `${hs(n, t.hass, 2)} kWh`;
		}
		let F = X(() => {
			let e = f.value, t = C(e.charging_power_w, Number.MIN_VALUE, Infinity, 0), n = P(e.charging_target_soc), r = P(e.charging_max_soc), i = Q(e.charging_remaining_seconds), o = i !== null && i >= 0 ? ne(i) : null, s = a.value;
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
			let e = T(f.value.completion_evaluated_at);
			return !M.value || !e ? null : a.value ? `Letzte Ladung bewertet am ${e} Uhr.` : `Last charge assessed on ${e}.`;
		}), oe = X(() => (b.value || !M.value && ["planned", "insufficient"].includes(v.value ?? "")) && T(f.value.empty_battery_start)), se = X(() => ee.value ? ee.value : M.value || oe.value || ![
			"planned",
			"charging",
			"insufficient",
			"not_needed"
		].includes(v.value ?? "") ? null : O(f.value, f.value.discharge_at, !0));
		function ce(e, t) {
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
				return [F.value, t && le()].filter(Boolean).join(". ");
			}
			let t = se.value, n = [t?.description];
			if (k.value !== null) n.push(k.value === "unknown" ? v.value === "waiting_for_data" ? _.value.completionPending : _.value.postChargeWaiting : ce(A.value?.pv_start, t?.at));
			else if (M.value) v.value === "waiting_for_data" ? n.push(_.value.completionPending) : (n.push(_.value.complete), v.value === "insufficient" && n.push(le()));
			else switch (v.value) {
				case "planned":
				case "charging":
				case "insufficient": {
					let r = v.value === "insufficient" || v.value === "charging" && (Q(e.shortfall_kwh) ?? 0) > 0;
					v.value === "charging" && n.push(_.value.unconfirmed);
					let i = w(e.charge_start), o = w(e.charge_end), s = i !== null && o !== null && i < o;
					if (s) {
						let s = D(i, o), c = T(e.charge_start, t?.at, s), l = T(e.charge_end, e.charge_start, s), u = r ? _.value.partial : _.value.charge;
						oe.value && n.push(_.value.emptyBattery);
						let d = oe.value ? _.value.firstTariff : _.value.lowTariff, f = i === w(t?.at) && s === "short";
						if (a.value) {
							let e = f ? "ab dann" : `von ${c}`;
							n.push(`${u} ${d} ${e} bis ${l}${s === "long" ? "" : " Uhr"} geplant.`);
						} else n.push(`${u} planned ${d} from ${f ? "then" : c} to ${l}.`);
					} else r && e.reason === "no_usable_window" ? n.push(_.value.noWindow) : r || n.push(_.value.incomplete);
					let c = s ? e.charge_end : t?.at;
					r ? n.push(le(T(e.pv_start, c))) : n.push(ce(e.pv_start, c));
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
			let r = w(k.value === "needed" ? A.value?.pv_start : e.pv_start), i = w(t?.at);
			return N.value === "needed" && (v.value === "planned" || k.value === "needed") && C(e.soc_buffer, 1, 100, 0) && r !== null && i !== null && i >= r && n.push(a.value ? "Der Ladebedarf berücksichtigt den SOC-Puffer." : "Charging demand includes the battery reserve."), n.filter(Boolean).join(" ");
		}), de = X(() => {
			if (M.value || ![
				"planned",
				"charging",
				"insufficient",
				"paused"
			].includes(v.value ?? "")) return null;
			let e = re(f.value.charge_energy_kwh), t = !y.value && v.value !== "paused" ? P(f.value.target_soc) : null;
			return [e && (a.value ? `Geplante Lademenge ${e}` : `Planned charge ${e}`), t && (a.value ? `Ladeziel ${t} %` : `Target ${t}%`)].filter(Boolean).join(" · ");
		}), fe = X(() => {
			let e = ee.value, { charge_start: n, charge_end: r, pv_start: i } = f.value;
			if (!t.automatic || t.dynamic || s.value || v.value !== "planned" || N.value !== "needed" || !e || g.value || oe.value) return null;
			let o = w(n), c = w(r), l = w(i);
			if (o === null || c === null || o >= c || l === null || w(e.at) >= l || D(o, c) !== "short") return null;
			let u = (e) => gs(e, t.hass, { dateStyle: "medium" });
			if (u(n) !== u(r)) return null;
			let d = (e) => T(e, n) + (a.value ? " Uhr" : "");
			return {
				date: u(n),
				window: T(n, n) + " – " + d(r),
				until: d(e.at),
				solar: d(i),
				basis: e.basis
			};
		});
		return (t, u) => (W(), xi(Vu, {
			class: "electricity-activation",
			icon: "battery",
			title: e.title ?? (a.value ? "Netzladung" : "Grid charging")
		}, dr({
			control: jn(() => [fr(t.$slots, "control")]),
			default: jn(() => [fr(t.$slots, "feedback"), K("section", {
				class: "electricity-plan",
				"aria-label": e.details
			}, [e.dynamic ? fr(t.$slots, "dynamic", {}, void 0, void 0, 0) : e.automatic === !0 ? s.value ? (W(), G("section", {
				key: 2,
				class: "charge-plan",
				"aria-labelledby": `${z(r)}-charge-plan`
			}, [
				K("h2", { id: `${z(r)}-charge-plan` }, [
					q(Z, {
						name: "clock",
						class: "heading-icon"
					}),
					J(L(y.value ? `${_.value.title}: ` : _.value.title), 1),
					y.value ? (W(), G("span", Ad, L(_.value.charging), 1)) : Y("", !0)
				], 8, kd),
				K("p", jd, L(y.value ? F.value : z(i) ?? _.value.allLowTariffs), 1),
				y.value && z(i) ? (W(), G("p", Md, L(z(i)), 1)) : Y("", !0)
			], 8, Od)) : fe.value ? (W(), G("section", Nd, [
				K("strong", Pd, L(fe.value.window), 1),
				K("div", Fd, [q(Z, { name: "clock" }), J(" " + L(fe.value.date) + " · " + L(a.value ? "Im Niedertarif geplant" : "Planned at low tariff"), 1)]),
				de.value ? (W(), G("p", Id, L(de.value), 1)) : Y("", !0),
				z(i) ? (W(), G("p", Ld, L(z(i)), 1)) : Y("", !0)
			])) : (o.value || c.value || ee.value || l.value) && (te.value || ue.value || g.value || z(i)) ? (W(), G("section", {
				key: 4,
				class: "charge-plan",
				"aria-labelledby": `${z(r)}-charge-plan`
			}, [
				K("h2", { id: `${z(r)}-charge-plan` }, [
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
				], 8, zd),
				z(i) ? (W(), G("p", Bd, L(z(i)), 1)) : Y("", !0),
				l.value ? (W(), G(U, { key: 1 }, [y.value && m.value ? (W(), G("p", Vd, L(m.value), 1)) : Y("", !0), y.value ? (W(), G("p", Hd, L(F.value), 1)) : Y("", !0)], 64)) : (W(), G(U, { key: 2 }, [
					g.value ? (W(), G("p", Ud, L(g.value), 1)) : Y("", !0),
					ue.value ? (W(), G("p", {
						key: 1,
						class: I(["charge-plan__description", { "charge-plan__forecast": ee.value }])
					}, L(ue.value), 3)) : Y("", !0),
					ie.value ? (W(), G("p", Wd, L(ie.value), 1)) : Y("", !0),
					ae.value ? (W(), G("p", Gd, L(ae.value), 1)) : Y("", !0),
					de.value ? (W(), G("p", Kd, L(de.value), 1)) : Y("", !0)
				], 64))
			], 8, Rd)) : Y("", !0) : (W(), G("section", {
				key: 1,
				class: "charge-plan",
				"aria-labelledby": `${z(r)}-charge-plan`
			}, [
				K("h3", { id: `${z(r)}-charge-plan` }, [q(Z, {
					name: "clock",
					class: "heading-icon"
				}), J(L(_.value.title), 1)], 8, Td),
				K("p", Ed, L(e.automatic === !1 ? _.value.automaticOff : _.value.automaticUnknown), 1),
				z(n)?.tariff.value?.tariff_type === "time_of_use" && j.value ? (W(), G("p", Dd, L(j.value.description), 1)) : Y("", !0)
			], 8, wd))], 8, Cd)]),
			_: 2
		}, [fe.value ? {
			name: "facts",
			fn: jn(() => [K("div", qd, [
				K("span", null, L(a.value ? "Ohne Netzladung bis" : "Without grid charging until"), 1),
				K("strong", null, L(fe.value.until), 1),
				K("small", null, L(fe.value.basis), 1)
			]), K("div", Jd, [
				K("span", null, L(a.value ? "Solarstrom ab" : "Solar power from"), 1),
				K("strong", null, L(fe.value.solar), 1),
				K("small", null, L(a.value ? "Voraussichtliche Bedarfsdeckung" : "Expected to cover consumption"), 1)
			])]),
			key: "0"
		} : void 0]), 1032, ["title"]));
	}
}), [["styles", [".charge-plan{border:var(--ha-card-border-width,1px) solid var(--ha-card-border-color,var(--divider-color,#e0e0e0));border-radius:var(--ha-card-border-radius,12px);background:var(--ha-card-background,var(--card-background-color,#fff));min-width:0;box-shadow:var(--ha-card-box-shadow,none);color:var(--primary-text-color,#212121);padding:24px}.charge-plan h2,.charge-plan h3{margin:0 0 20px;font-size:18px;font-weight:500;line-height:1.5}.charge-plan__demand--not-needed{color:color-mix(in srgb, var(--success-color,#008f35) 70%, var(--primary-text-color,#212121))}.charge-plan__demand--needed,.charge-plan__demand--fixed-time,.charge-plan__demand--charging{color:color-mix(in srgb, var(--info-color,#1475e8) 70%, var(--primary-text-color,#212121))}.charge-plan__demand--unknown,.charge-plan__demand--conflict{color:color-mix(in srgb, var(--warning-color,#ef6c00) 70%, var(--primary-text-color,#212121))}.charge-plan p{overflow-wrap:anywhere;line-height:1.6}.charge-plan p:last-child{margin-bottom:0}.charge-plan__target{color:var(--secondary-text-color,#666)}@media (max-width:600px){.charge-plan{padding:20px}}@container sax-content (width>=860px){.charge-plan{padding:18px}.charge-plan h2,.charge-plan h3{margin-bottom:12px;font-size:16px}}"]]]), Xd = { class: "tariff-plan__field" }, Zd = ["for"], Qd = [
	"id",
	"name",
	"inputmode",
	"placeholder",
	"aria-label",
	"aria-invalid",
	"aria-describedby"
], $d = ["id"], ef = ["id"], tf = /* @__PURE__ */ V({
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
		let t = e, n = wr(e, "modelValue"), r = Kn(), i = X(() => [
			t.timeHintId,
			t.hint && `${r}-hint`,
			t.error && `${r}-error`,
			t.overlapId
		].filter(Boolean).join(" ") || void 0);
		function a(e) {
			let r = e.target;
			t.timeHintId && (r.value = Es(r.value)), n.value = r.value;
		}
		return (t, o) => (W(), G("div", Xd, [
			K("label", { for: z(r) }, L(e.label), 9, Zd),
			Mn(K("input", {
				id: z(r),
				"onUpdate:modelValue": o[0] ||= (e) => n.value = e,
				name: e.name,
				type: "text",
				class: I(e.timeHintId ? "tariff-plan__time" : e.windowLabel ? "tariff-plan__price" : void 0),
				inputmode: e.timeHintId ? "numeric" : "decimal",
				placeholder: e.timeHintId ? "HH:MM" : void 0,
				autocomplete: "off",
				"aria-label": e.windowLabel && `${e.windowLabel}: ${e.label}`,
				"aria-invalid": !!(e.error || e.overlapId),
				"aria-describedby": i.value,
				onChange: a
			}, null, 42, Qd), [[eo, n.value]]),
			e.error ? (W(), G("span", {
				key: 0,
				id: `${z(r)}-error`,
				class: "tariff-plan__error",
				role: "alert"
			}, L(e.windowLabel ? `${e.windowLabel}: ${e.error}` : e.error), 9, $d)) : Y("", !0),
			e.hint ? (W(), G("small", {
				key: 1,
				id: `${z(r)}-hint`
			}, L(e.hint), 9, ef)) : Y("", !0)
		]));
	}
}), nf = ["aria-labelledby"], rf = { class: "tariff-plan__header" }, af = ["id"], of = [
	"disabled",
	"aria-expanded",
	"aria-controls"
], sf = ["disabled"], cf = {
	key: 0,
	role: "status"
}, lf = {
	key: 1,
	class: "tariff-plan__introduction"
}, uf = {
	key: 2,
	class: "tariff-plan__compact-summary"
}, df = {
	key: 0,
	class: "tariff-plan__periods"
}, ff = { key: 0 }, pf = { key: 1 }, mf = { class: "tariff-plan__period-price" }, hf = {
	key: 0,
	class: "tariff-plan__badge"
}, gf = {
	key: 1,
	class: "tariff-plan__current"
}, _f = { key: 2 }, vf = { key: 3 }, yf = { key: 1 }, bf = {
	key: 2,
	class: "tariff-plan__base-row"
}, xf = { class: "tariff-plan__period-price" }, Sf = {
	key: 0,
	class: "tariff-plan__badge"
}, Cf = { key: 1 }, wf = {
	key: 3,
	class: "tariff-plan__next"
}, Tf = { key: 4 }, Ef = {
	key: 5,
	class: "tariff-plan__impact"
}, Df = {
	key: 6,
	class: "tariff-plan__period-status"
}, Of = {
	key: 7,
	class: "tariff-plan__period-status"
}, kf = {
	key: 8,
	class: "tariff-plan__period-status"
}, Af = {
	key: 9,
	class: "tariff-plan__pending-status"
}, jf = {
	key: 10,
	class: "tariff-plan__low-unavailable"
}, Mf = {
	key: 3,
	role: "status"
}, Nf = ["id"], Pf = ["id", "aria-busy"], Ff = { key: 0 }, If = ["disabled"], Lf = { class: "tariff-plan__hint" }, Rf = { class: "tariff-plan__step" }, zf = { class: "tariff-plan__step" }, Bf = { class: "tariff-plan__hint" }, Vf = ["id"], Hf = {
	key: 0,
	class: "tariff-plan__empty"
}, Uf = { class: "tariff-plan__window-name" }, Wf = ["id"], Gf = ["aria-label", "onClick"], Kf = {
	key: 2,
	class: "tariff-plan__hint"
}, qf = { class: "tariff-plan__step" }, Jf = ["open"], Yf = { class: "tariff-plan__hint" }, Xf = ["id"], Zf = { class: "tariff-plan__impact" }, Qf = { class: "tariff-plan__actions" }, $f = ["disabled"], ep = ["disabled"], tp = ["disabled"], np = {
	key: 6,
	class: "tariff-plan__overview"
}, rp = { class: "tariff-plan__current-price" }, ip = {
	key: 0,
	class: "tariff-plan__period-status"
}, ap = {
	key: 1,
	class: "tariff-plan__low-status"
}, op = {
	key: 2,
	class: "tariff-plan__low-unavailable"
}, sp = { key: 7 }, cp = {
	key: 8,
	class: "tariff-plan__details tariff-plan__all-prices"
}, lp = ["aria-label"], up = { class: "tariff-plan__table" }, dp = { scope: "col" }, fp = { scope: "col" }, pp = { scope: "col" }, mp = { scope: "col" }, hp = { colspan: "2" }, gp = { key: 0 }, _p = { key: 0 }, vp = { class: "tariff-plan__details" }, yp = /*#__PURE__*/ To(/* @__PURE__ */ V({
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
		let n = e, r = t, i = Fn(xs), a = Kn(), o = Sd(i), s = X(() => i?.tariff.value?.storage_charging?.use_efficiency);
		function c(e) {
			let t = Q(e);
			return o.priceFor(t === null ? null : t * 100);
		}
		function l(e) {
			let t = hs(e, n.hass, 2);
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
			let t = Q(e), r = hs(t === null ? null : t * 100, n.hass, 2);
			return r === null ? f.value.unavailable : `${r} ct/kWh`;
		}, _ = X(() => {
			let e = hs(h.value?.state?.state, n.hass, 2);
			return e === null ? f.value.unavailable : `${e} ct/kWh`;
		}), v = (e) => gs(e, n.hass) ?? f.value.unavailable, y = /* @__PURE__ */ R(null), b = /* @__PURE__ */ R({});
		B(() => h.value?.state?.attributes, (e) => {
			e && (b.value = e);
		}, { immediate: !0 });
		let x = X(() => h.value?.state?.attributes ?? (i?.connected.value ? {} : b.value)), S = /* @__PURE__ */ R(null);
		function C() {
			let e = y.value, t = xd(x.value);
			e && t && (t === xd(bd(e)) || t !== S.value) && (y.value = null);
		}
		B(x, C);
		let w = !1;
		lr(() => {
			w = !0;
		}), B([() => i?.ready.value, () => x.value.tariff_type], ([e, t]) => {
			e && !t && !i?.tariff.value && i?.loadTariff().catch(() => {});
		}, { immediate: !0 });
		let T = X(() => {
			let e = y.value ?? (n.compact || !x.value.tariff_type ? i?.tariff.value : null);
			if (!e) return x.value;
			let t = {
				...x.value,
				...bd(e),
				active_window: null,
				low_tariff_price_eur_kwh: null
			};
			return xd(t) === xd(x.value) ? x.value : t;
		}), E = X(() => xd(T.value) === xd(x.value)), D = X(() => T.value.tariff_type === "time_of_use"), O = X(() => Array.isArray(T.value.windows) ? T.value.windows.filter((e) => !!e && typeof e == "object" && typeof e.start == "string" && typeof e.end == "string") : []), k = X(() => T.value.unavailable_reason), A = X(() => h.value?.available === !0 && Q(h.value.state?.state) !== null && k.value == null && !y.value), j = X(() => A.value && Q(T.value.low_tariff_price_eur_kwh) !== null && typeof T.value.low_tariff_active == "boolean" && (T.value.low_tariff_active === !1 || ee.value !== null) && typeof T.value.base_price_is_low_tariff == "boolean" && Array.isArray(T.value.windows) && O.value.length === T.value.windows.length && O.value.every((e) => typeof e.low_tariff == "boolean" && Q(e.price_eur_kwh) !== null)), ee = X(() => gs(T.value.low_tariff_valid_until, n.hass)), M = X(() => j.value && T.value.low_tariff_active === !0 && ee.value !== null), N = (e) => {
			if (d.value) {
				let t = Q(T.value.base_price_eur_kwh), n = Q(e.price_eur_kwh);
				return t !== null && n !== null && n < t;
			}
			return j.value && e.low_tariff === !0;
		}, te = X(() => !d.value && j.value && T.value.base_price_is_low_tariff === !0), ne = (e, t) => [e ? f.value.now : "", t ? m.value : ""].filter(Boolean).join(" · "), P = X(() => {
			let e = T.value.active_window;
			return e && typeof e == "object" ? e : null;
		}), re = (e) => A.value && Q(e.price_eur_kwh) !== null && P.value?.start === e.start && P.value?.end === e.end, F = (e) => {
			let t = Q(e);
			return t !== null && n.currentCents != null && E.value && Math.abs(t * 100 - n.currentCents) < 1e-7;
		}, ie = X(() => {
			let e = O.value.filter(N);
			return A.value ? e.length ? e.some(re) ? f.value.allLowTariffsActive : f.value.allLowTariffsInactive : f.value.noAllLowTariffsWindows : f.value.awaitingTariff;
		}), ae = X(() => A.value && P.value === null && Q(T.value.base_price_eur_kwh) !== null), oe = (e) => gs(`2000-01-01T${e.length === 5 ? `${e}:00` : e}Z`, n.hass, {
			timeStyle: "short",
			timeZone: "UTC"
		}) ?? e.slice(0, 5);
		function se(e) {
			let t = $(e.start), n = $(e.end);
			if (t === null || n === null || t === n) return null;
			let r = Math.floor((n - t + 86400) % 86400 / 60), a = Math.floor(r / 60), o = r % 60, s = i?.language.value === "de";
			return [a && `${a} ${s ? a === 1 ? "Stunde" : "Stunden" : a === 1 ? "hour" : "hours"}`, (o || !a) && `${o} ${s ? o === 1 ? "Minute" : "Minuten" : o === 1 ? "minute" : "minutes"}`].filter((e) => typeof e == "string").join(" ");
		}
		let ce = /* @__PURE__ */ R(!1), le = /* @__PURE__ */ R(!1);
		B(() => ce.value || le.value, (e) => r("editing", e));
		let ue = /* @__PURE__ */ R("loading"), de = /* @__PURE__ */ R(), fe = /* @__PURE__ */ R(), pe = /* @__PURE__ */ R(null), me = /* @__PURE__ */ R(""), he = /* @__PURE__ */ R(""), ge = /* @__PURE__ */ R(null), _e = X(() => i?.entity("switch", "bridge_charge_enabled")?.state?.state === "on"), ve = /* @__PURE__ */ R([]), ye = 0, be = /* @__PURE__ */ R(null), xe = /* @__PURE__ */ R(!1), Se = X(() => be.value === "bridgePvRequired" || be.value === "pvMissing"), Ce = /* @__PURE__ */ R(!1), we = /* @__PURE__ */ R(!1), Te = X(() => i?.connected.value === !0 && i.ready.value), Ee = X(() => be.value ? f.value[be.value] : null);
		async function De() {
			await yn();
			let e = de.value?.querySelector("[aria-invalid=\"true\"]"), t = e?.closest("details");
			t && (t.open = !0), e?.focus();
		}
		function Oe(e) {
			if (w) return;
			let t = e && typeof e == "object" && "code" in e ? e.code : "failed";
			Ce.value = t === "conflict", be.value = t === "bridge_pv_start_required" ? "bridgePvRequired" : t === "pv_sensor_missing" ? "pvMissing" : t === "invalid_tariff" || t === "invalid_format" ? "invalid" : [
				"conflict",
				"disconnected",
				"forbidden"
			].includes(String(t)) ? String(t) : "failed";
		}
		function ke(e) {
			return e === null ? "" : e.toFixed(2).replace(".", i?.language.value === "de" ? "," : ".");
		}
		async function Ae() {
			if (i && !le.value) {
				ue.value = "loading", le.value = !0, be.value = null, xe.value = !1, we.value = !1;
				try {
					let e = await i.loadTariff();
					if (w) return;
					if (!e.can_edit || e.tariff_type !== "time_of_use") throw { code: "forbidden" };
					pe.value = e, me.value = ke(e.base_price_ct_kwh), he.value = ke(e.feed_in_price_ct_kwh), ge.value = e.profiles?.time_of_use.pv_sensor ?? null, ve.value = e.windows.map((e) => ({
						key: ye++,
						start: Le(e.start),
						end: Le(e.end),
						price: ke(e.price_ct_kwh)
					})), Ce.value = !1, ce.value = !0;
				} catch (e) {
					Oe(e);
				} finally {
					le.value = !1, await yn(), ce.value && de.value?.querySelector("input")?.focus();
				}
			}
		}
		function je() {
			ce.value = !1, be.value = null, xe.value = !1, Ce.value = !1, ve.value = [], yn(() => fe.value?.focus());
		}
		async function Me() {
			ve.value.push({
				key: ye++,
				start: "",
				end: "",
				price: ""
			}), await yn(), de.value?.querySelector(".tariff-plan__window:last-of-type input")?.focus();
		}
		async function Ne(e) {
			ve.value.splice(e, 1), await yn();
			let t = de.value?.querySelectorAll(".tariff-plan__window");
			(t?.[Math.min(e, t.length - 1)]?.querySelector("input") ?? de.value?.querySelector(".tariff-plan__add"))?.focus();
		}
		function Pe(e, t) {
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
		let Fe = X(() => {
			let e = Pe(me.value, "base"), t = Pe(he.value, "feed"), n = ve.value.map((e) => {
				let t = $(Es(e.start)), n = $(Es(e.end));
				return {
					start: t,
					end: n,
					startError: t === null ? f.value.startError : void 0,
					endError: n === null ? f.value.endError : n === t ? f.value.equalTimeError : void 0,
					price: Pe(e.price, "price")
				};
			});
			return {
				base: e,
				feed: t,
				windows: n,
				overlaps: Os(n)
			};
		}), Ie = X(() => xe.value ? Fe.value : null);
		function Le(e) {
			return e.length === 8 && e.endsWith(":00") ? e.slice(0, 5) : e;
		}
		async function Re() {
			if (!i || !pe.value || le.value || Ce.value) return;
			be.value = null, xe.value = !1;
			let e = (e, t) => de.value?.querySelector(`[name="${e}"]`)?.value ?? t;
			me.value = e("base_price", me.value), he.value = e("feed_in_price", he.value);
			for (let t of ve.value) for (let n of [
				"start",
				"end",
				"price"
			]) {
				let r = e(`window_${t.key}_${n}`, t[n]);
				t[n] = n === "price" ? r : Es(r);
			}
			let { base: t, feed: a, windows: o, overlaps: s } = Fe.value;
			if (t.value === null || a.value === null || o.some((e) => e.startError || e.endError || e.price.value === null) || s.size) {
				xe.value = !0, await De();
				return;
			}
			ue.value = "saving", le.value = !0;
			let c = xd(x.value);
			try {
				let e = {
					revision: pe.value.revision,
					base_price_ct_kwh: t.value,
					feed_in_price_ct_kwh: a.value,
					windows: ve.value.map((e, t) => ({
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
						pv_sensor: ge.value
					}
				}) : await i.saveTariff(e);
				if (w) return;
				y.value = s, S.value = c, C(), je(), we.value = !0, r("saved");
			} catch (e) {
				Oe(e);
			} finally {
				le.value = !1, Se.value && await De();
			}
		}
		return B(Te, (e) => {
			!e && ce.value ? be.value = "disconnected" : e && be.value === "disconnected" && (be.value = null);
		}), B(D, (e) => {
			!e && i?.ready.value && je();
		}), (t, n) => D.value ? (W(), G("section", {
			key: 0,
			class: I(["tariff-plan", {
				"tariff-plan--compact": e.compact,
				"sax-card": !e.compact
			}]),
			"aria-labelledby": `${z(a)}-tariff`
		}, [
			K("header", rf, [K("h2", {
				class: "card-heading",
				id: `${z(a)}-tariff`
			}, [q(Z, {
				name: "tariff",
				badge: ""
			}), J(L(f.value.tariff), 1)], 8, af), q(Zc, null, {
				default: jn(() => [K("button", {
					ref_key: "editButton",
					ref: fe,
					type: "button",
					disabled: e.blocked || le.value || !Te.value || ce.value && Ce.value,
					"aria-expanded": ce.value,
					"aria-controls": `${z(a)}-editor`,
					onClick: n[0] ||= (e) => ce.value ? Re() : Ae()
				}, L(le.value ? f.value[ue.value] : ce.value ? f.value.save : f.value.edit), 9, of), ce.value ? (W(), G("button", {
					key: 0,
					type: "button",
					disabled: le.value,
					onClick: je
				}, L(f.value.cancel), 9, sf)) : Y("", !0)]),
				_: 1
			})]),
			le.value ? (W(), G("p", cf, L(f.value[ue.value]), 1)) : Y("", !0),
			!ce.value && !e.compact ? (W(), G("p", lf, L(f.value.introduction), 1)) : Y("", !0),
			e.compact && !ce.value ? (W(), G("div", uf, [
				O.value.length ? (W(), G("ul", df, [(W(!0), G(U, null, H(O.value, (e, t) => (W(), G("li", { key: t }, [K("span", null, [
					J(L(f.value.everyDay) + " " + L(oe(e.start)) + " – " + L(oe(e.end)), 1),
					se(e) ? (W(), G("span", ff, " (" + L(se(e)) + ")", 1)) : Y("", !0),
					e.end < e.start ? (W(), G("span", pf, " (" + L(f.value.overnightLabel) + ")", 1)) : Y("", !0)
				]), K("span", mf, [
					N(e) ? (W(), G("span", hf, L(m.value), 1)) : Y("", !0),
					re(e) && F(e.price_eur_kwh) ? (W(), G("strong", gf, L(f.value.now), 1)) : (W(), G("strong", _f, L(g(e.price_eur_kwh)), 1)),
					s.value && !(re(e) && F(e.price_eur_kwh)) ? (W(), G("small", vf, [J(L(f.value.stored) + ": " + L(l(c(e.price_eur_kwh)?.stored_ct_kwh)), 1), z(o).restricted.value && c(e.price_eur_kwh)?.profitable === !1 ? (W(), G(U, { key: 0 }, [J(" · " + L(f.value.skipped), 1)], 64)) : Y("", !0)])) : Y("", !0)
				])]))), 128))])) : (W(), G("p", yf, L(f.value.noWindows), 1)),
				e.standardPrice ? Y("", !0) : (W(), G("div", bf, [K("span", null, [J(L(f.value.base), 1), K("small", null, L(f.value.remaining), 1)]), K("span", xf, [
					te.value ? (W(), G("span", Sf, L(f.value.low), 1)) : Y("", !0),
					K("strong", null, L(g(T.value.base_price_eur_kwh)), 1),
					s.value ? (W(), G("small", Cf, L(f.value.stored) + ": " + L(l(c(T.value.base_price_eur_kwh)?.stored_ct_kwh)), 1)) : Y("", !0)
				])])),
				A.value && E.value && T.value.next_price_change_at ? (W(), G("p", wf, L(f.value.next) + " · " + L(v(T.value.next_price_change_at)), 1)) : Y("", !0),
				!A.value && typeof k.value == "string" && k.value ? (W(), G("p", Tf, L(f.value.technicalReason) + ": " + L(k.value), 1)) : Y("", !0),
				u.value ? (W(), G("p", Ef, L(f.value.fixedTimeImpact), 1)) : z(o).status.value ? (W(), G("p", Df, L(z(o).status.value), 1)) : d.value && !u.value ? (W(), G("p", Of, L(ie.value), 1)) : !u.value && j.value ? (W(), G("p", kf, [M.value ? (W(), G(U, { key: 0 }, [J(L(f.value.lowUntil) + " " + L(ee.value) + ".", 1)], 64)) : (W(), G(U, { key: 1 }, [J(L(f.value.notLow), 1)], 64))])) : !u.value && (y.value || !E.value) ? (W(), G("p", Af, L(f.value.awaitingTariff), 1)) : u.value ? Y("", !0) : (W(), G("p", jf, L(f.value.noLowTariff), 1))
			])) : Y("", !0),
			we.value ? (W(), G("p", Mf, L(f.value.saved), 1)) : Y("", !0),
			Ee.value && !(Se.value && e.compact && ce.value) ? (W(), G("p", {
				key: 4,
				id: `${z(a)}-error`,
				role: "alert",
				class: "tariff-plan__error"
			}, L(Ee.value), 9, Nf)) : Y("", !0),
			ce.value ? (W(), G("form", {
				key: 5,
				id: `${z(a)}-editor`,
				ref_key: "editor",
				ref: de,
				class: "tariff-plan__editor",
				"aria-busy": le.value,
				novalidate: "",
				onSubmit: fo(Re, ["prevent"])
			}, [
				pe.value?.base_price_ct_kwh === null ? (W(), G("p", Ff, L(f.value.first), 1)) : Y("", !0),
				K("fieldset", { disabled: le.value || !Te.value }, [
					K("p", Lf, L(f.value.gross), 1),
					K("div", Rf, [K("h3", null, L(f.value.baseSection), 1), q(tf, {
						modelValue: me.value,
						"onUpdate:modelValue": n[1] ||= (e) => me.value = e,
						name: "base_price",
						label: `${f.value.base} (ct/kWh)`,
						hint: f.value.baseHint,
						error: Ie.value?.base.error
					}, null, 8, [
						"modelValue",
						"label",
						"hint",
						"error"
					])]),
					K("div", zf, [
						K("h3", null, L(f.value.windowsSection), 1),
						K("p", Bf, L(f.value.windowsHint), 1),
						K("p", {
							id: `${z(a)}-time-hint`,
							class: "tariff-plan__hint"
						}, L(f.value.timeHint), 9, Vf),
						ve.value.length ? Y("", !0) : (W(), G("p", Hf, L(f.value.noWindows), 1)),
						(W(!0), G(U, null, H(ve.value, (e, t) => (W(), G("div", {
							key: e.key,
							class: "tariff-plan__window"
						}, [
							K("span", Uf, L(f.value.window) + " " + L(t + 1), 1),
							Ie.value?.overlaps.size && t === Math.min(...Ie.value.overlaps) ? (W(), G("span", {
								key: 0,
								id: `${z(a)}-overlap`,
								class: "tariff-plan__error tariff-plan__overlap",
								role: "alert"
							}, L(f.value.overlap), 9, Wf)) : Y("", !0),
							(W(), G(U, null, H(["start", "end"], (n) => q(tf, {
								key: n,
								modelValue: e[n],
								"onUpdate:modelValue": (t) => e[n] = t,
								name: `window_${e.key}_${n}`,
								"window-label": `${f.value.window} ${t + 1}`,
								label: n === "start" ? f.value.from : f.value.to,
								"time-hint-id": `${z(a)}-time-hint`,
								error: Ie.value?.windows[t][n === "start" ? "startError" : "endError"],
								"overlap-id": Ie.value?.overlaps.has(t) ? `${z(a)}-overlap` : void 0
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
							q(tf, {
								modelValue: e.price,
								"onUpdate:modelValue": (t) => e.price = t,
								name: `window_${e.key}_price`,
								"window-label": `${f.value.window} ${t + 1}`,
								label: `${f.value.price} (ct/kWh)`,
								error: Ie.value?.windows[t].price.error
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
								onClick: (e) => Ne(t)
							}, L(f.value.remove), 9, Gf)
						]))), 128)),
						ve.value.length < 8 ? (W(), G("button", {
							key: 1,
							type: "button",
							class: "tariff-plan__add",
							onClick: Me
						}, L(f.value.add), 1)) : Y("", !0),
						ve.value.length ? (W(), G("p", Kf, L(f.value.overnight), 1)) : Y("", !0)
					]),
					K("div", qf, [K("h3", null, L(f.value.feedSection), 1), q(tf, {
						modelValue: he.value,
						"onUpdate:modelValue": n[2] ||= (e) => he.value = e,
						name: "feed_in_price",
						label: `${f.value.feed} (ct/kWh)`,
						hint: f.value.feedHint,
						error: Ie.value?.feed.error
					}, null, 8, [
						"modelValue",
						"label",
						"hint",
						"error"
					])]),
					e.compact ? (W(), G("details", {
						key: 0,
						class: "tariff-plan__details tariff-plan__pv-details",
						open: _e.value
					}, [
						K("summary", null, L(f.value.pvDetails), 1),
						K("p", Yf, L(f.value.pvHint), 1),
						q(Ql, {
							modelValue: ge.value,
							"onUpdate:modelValue": [n[3] ||= (e) => ge.value = e, n[4] ||= (e) => Se.value && (be.value = null)],
							hass: e.hass,
							label: _e.value ? f.value.pvRequired : f.value.pv,
							invalid: Se.value,
							"described-by": Se.value ? `${z(a)}-error` : void 0
						}, null, 8, [
							"modelValue",
							"hass",
							"label",
							"invalid",
							"described-by"
						]),
						Se.value ? (W(), G("p", {
							key: 0,
							id: `${z(a)}-error`,
							class: "tariff-plan__error",
							role: "alert"
						}, L(Ee.value), 9, Xf)) : Y("", !0)
					], 8, Jf)) : Y("", !0),
					K("div", Zf, [
						K("strong", null, L(f.value.impact), 1),
						K("p", null, L(p.value ?? f.value.impactHint), 1),
						K("p", null, L(f.value.saveHint), 1)
					])
				], 8, If),
				K("div", Qf, [q(Zc, null, {
					default: jn(() => [K("button", {
						type: "submit",
						class: "tariff-plan__save",
						disabled: le.value || !Te.value || Ce.value
					}, L(le.value ? f.value[ue.value] : f.value.save), 9, $f), K("button", {
						type: "button",
						disabled: le.value,
						onClick: je
					}, L(f.value.cancel), 9, ep)]),
					_: 1
				}), Ce.value ? (W(), G("button", {
					key: 0,
					type: "button",
					disabled: le.value || !Te.value,
					onClick: Ae
				}, L(f.value.reload), 9, tp)) : Y("", !0)])
			], 40, Pf)) : Y("", !0),
			!ce.value && !e.compact && !y.value ? (W(), G("div", np, [K("p", rp, [K("span", null, L(f.value.currentPrice), 1), K("strong", null, L(A.value ? _.value : f.value.unavailable), 1)]), d.value && !u.value ? (W(), G("p", ip, L(ie.value), 1)) : !u.value && j.value ? (W(), G("p", ap, [
				K("strong", null, L(f.value.lowTariffPrice) + ":", 1),
				J(" " + L(g(T.value.low_tariff_price_eur_kwh)) + ". ", 1),
				M.value ? (W(), G(U, { key: 0 }, [J(L(f.value.lowUntil) + " " + L(ee.value) + ". ", 1)], 64)) : (W(), G(U, { key: 1 }, [J(L(f.value.notLow), 1)], 64))
			])) : u.value ? Y("", !0) : (W(), G("p", op, L(f.value.noLowTariff), 1))])) : Y("", !0),
			!ce.value && !e.compact && A.value && T.value.next_price_change_at && !y.value ? (W(), G("p", sp, [K("strong", null, L(f.value.next) + ":", 1), J(" " + L(v(T.value.next_price_change_at)), 1)])) : Y("", !0),
			!ce.value && !e.compact ? (W(), G("details", cp, [
				K("summary", null, L(f.value.allPrices), 1),
				K("div", {
					class: "tariff-plan__scroll",
					tabindex: "0",
					role: "region",
					"aria-label": f.value.allPrices
				}, [K("table", up, [K("thead", null, [K("tr", null, [
					K("th", dp, L(f.value.status), 1),
					K("th", fp, L(f.value.from), 1),
					K("th", pp, L(f.value.to), 1),
					K("th", mp, L(f.value.price), 1)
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
					K("td", hp, L(f.value.base), 1),
					K("td", null, L(g(T.value.base_price_eur_kwh)), 1)
				], 2)])])], 8, lp),
				K("p", null, [K("strong", null, L(f.value.feed) + ":", 1), J(" " + L(g(T.value.feed_in_price_eur_kwh)), 1)]),
				!A.value && !y.value ? (W(), G("p", gp, [J(L(f.value.noPrice), 1), typeof k.value == "string" && k.value ? (W(), G("span", _p, L(f.value.technicalReason) + ": " + L(k.value), 1)) : Y("", !0)])) : Y("", !0)
			])) : Y("", !0),
			K("details", vp, [
				K("summary", null, L(f.value.details), 1),
				K("p", null, L(p.value ?? f.value.rule), 1),
				K("p", null, L(f.value.configure), 1)
			])
		], 10, nf)) : Y("", !0);
	}
}), [["styles", [".tariff-plan{min-width:0;color:var(--primary-text-color,#212121);padding:24px}.tariff-plan h2{margin:0 0 20px;font-size:18px;font-weight:500;line-height:1.5}.tariff-plan__introduction{color:var(--secondary-text-color,#666);margin:0 0 16px}.tariff-plan__compact-summary{margin:0}.tariff-plan__periods{margin:12px 0;padding:0;list-style:none}.tariff-plan__periods li{border-top:1px solid var(--divider-color,#e0e0e0);flex-wrap:wrap;justify-content:space-between;gap:4px 12px;padding:10px 0;line-height:1.5;display:flex}.tariff-plan__period-price{flex-wrap:wrap;align-items:center;gap:8px;display:flex}.tariff-plan__badge{border:1px solid var(--success-color,#43a047);border-radius:6px;margin-inline-start:8px;padding:2px 7px;font-size:12px;font-weight:500;line-height:1.5;display:inline-block}.tariff-plan__periods strong{white-space:nowrap}.tariff-plan__step{margin:20px 0}.tariff-plan__step h3{margin:0 0 10px;font-size:15px;line-height:1.5}.tariff-plan__step>.tariff-plan__field{max-width:460px}.tariff-plan__step>.tariff-plan__field input{max-width:240px}.tariff-plan__step .tariff-plan__hint{margin-top:0}.tariff-plan__impact{background:var(--secondary-background-color,#f5f5f5);border-radius:8px;margin:16px 0;padding:14px;font-size:14px;line-height:1.6}.tariff-plan__impact p{margin:6px 0}.tariff-plan__empty{color:var(--secondary-text-color,#666);font-size:14px}.tariff-plan__overview{grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:12px;display:grid}.tariff-plan__overview>p{margin:0}.tariff-plan__current-price{background:var(--secondary-background-color,#f5f5f5);border-radius:8px;flex-direction:column;gap:4px;padding:12px;display:flex}.tariff-plan__current-price>span{color:var(--secondary-text-color,#666);font-size:14px}.tariff-plan__current-price>strong{font-variant-numeric:tabular-nums;font-size:26px}.tariff-plan__low-status{padding:12px 0;font-size:14px}.tariff-plan__low-unavailable{border-inline-start:3px solid var(--warning-color,#ff9800);padding-inline-start:12px;font-size:14px}.tariff-plan p{overflow-wrap:anywhere;line-height:1.6}.tariff-plan p:last-child{margin-bottom:0}.tariff-plan__scroll{overflow-x:auto}.tariff-plan__table{border-collapse:collapse;font-variant-numeric:tabular-nums;width:100%;line-height:1.5}.tariff-plan__table th,.tariff-plan__table td{text-align:left;white-space:nowrap;border-bottom:1px solid var(--divider-color,#e0e0e0);padding:10px 8px}.tariff-plan__table th:last-child,.tariff-plan__table td:last-child{text-align:right}.tariff-plan__current{background:var(--secondary-background-color,color-mix(in srgb, currentColor 8%, transparent));font-weight:600}.tariff-plan__header{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:12px;display:flex}.tariff-plan__header h2{margin:0}.tariff-plan button{font:inherit;cursor:pointer;min-height:44px;color:var(--primary-color,#03a9f4);border:1px solid var(--divider-color,#e0e0e0);background:0 0;border-radius:8px;padding:8px 12px}.tariff-plan button:disabled{cursor:default;opacity:.5}.tariff-plan button:focus-visible,.tariff-plan input:focus-visible,.tariff-plan summary:focus-visible,.tariff-plan__scroll:focus-visible{outline:2px solid var(--primary-color,#03a9f4);outline-offset:2px}.tariff-plan__editor{margin-bottom:16px}.tariff-plan__editor fieldset{border:0;min-width:0;margin:0;padding:0}.tariff-plan__field{flex-direction:column;gap:6px;min-width:0;font-size:14px;display:flex}.tariff-plan__editor input{box-sizing:border-box;border:1px solid var(--divider-color,#bbb);width:100%;min-width:0;min-height:44px;font:inherit;font-variant-numeric:tabular-nums;color:var(--primary-text-color,#212121);background:var(--card-background-color,#fff);border-radius:6px;padding:10px}.tariff-plan__editor small,.tariff-plan__hint{color:var(--secondary-text-color,#666);font-size:13px}.tariff-plan__window{border-top:1px solid var(--divider-color,#e0e0e0);grid-template-columns:repeat(2,minmax(0,1fr));align-items:start;gap:12px;margin-top:20px;padding-top:16px;display:grid}.tariff-plan__overlap{grid-column:1/-1}.tariff-plan__window-name{grid-column:1/-1;font-size:14px;font-weight:600}.tariff-plan__window .tariff-plan__field:last-of-type{grid-column:1}.tariff-plan__remove{place-self:end}.tariff-plan__add{margin-top:16px}.tariff-plan__actions{flex-wrap:wrap;gap:8px;display:flex}.tariff-plan__error{color:var(--error-color,color-mix(in srgb, #db4437 70%, var(--primary-text-color,#212121)));overflow-wrap:anywhere;line-height:1.5}.tariff-plan__details{margin-top:14px;font-size:14px}.tariff-plan__details summary{cursor:pointer;color:var(--secondary-text-color,#666);box-sizing:border-box;min-height:44px;padding:12px 0;line-height:1.5}@media (max-width:400px){.tariff-plan__window{grid-template-columns:minmax(0,1fr)}}@media (max-width:600px){.tariff-plan{padding:20px}}@container sax-content (width>=860px){.tariff-plan{padding:18px}.tariff-plan h2{margin-bottom:12px;font-size:16px}.tariff-plan p{margin-top:10px;line-height:1.5}.tariff-plan__table th,.tariff-plan__table td{padding:7px 8px}}.tariff-plan.tariff-plan--compact{box-shadow:none;background:0 0;border:0;border-radius:0;padding:0}.tariff-plan--compact .tariff-plan__header{border-bottom:1px solid var(--divider-color,#ddd);margin-bottom:14px;padding-bottom:12px}.tariff-plan--compact .tariff-plan__header h2{margin:0;font-size:18px}.tariff-plan--compact .tariff-plan__header button{flex-shrink:0}.tariff-plan--compact .tariff-plan__low-status{text-align:right;margin:0;padding:0}.tariff-plan__low-status>span{color:var(--secondary-text-color,#666);display:block}.tariff-plan__low-status>strong{font-size:20px;font-weight:500;display:block}.tariff-plan__base-row,.tariff-plan__feed-row{border-top:1px solid var(--divider-color,#ddd);justify-content:space-between;align-items:center;gap:8px 12px;padding:10px 0;display:flex}.tariff-plan__base-row small{color:var(--secondary-text-color,#666);font-size:13px;display:block}.tariff-plan__feed-row>span{color:var(--secondary-text-color,#666)}.tariff-plan__feed-row strong{white-space:nowrap;font-weight:500}.tariff-plan--compact .tariff-plan__periods{margin:0}.tariff-plan--compact .tariff-plan__period-status{color:var(--secondary-text-color,#666);font-size:13px}.tariff-plan--compact .tariff-plan__impact{margin:10px 0 0;padding:8px 10px}.tariff-plan--compact>.tariff-plan__details{border-top:1px solid var(--divider-color,#ddd);margin-top:8px}"]]]);
//#endregion
//#region src/tariff-chart.ts
function bp(e, t = 1e3) {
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
var xp = ["aria-busy"], Sp = {
	key: 0,
	role: "status"
}, Cp = {
	key: 1,
	class: "tariff-price-chart__empty",
	role: "status"
}, wp = {
	key: 0,
	class: "tariff-price-chart__partial"
}, Tp = ["viewBox", "aria-label"], Ep = [
	"x2",
	"y1",
	"y2"
], Dp = ["y"], Op = ["d"], kp = ["x1", "x2"], Ap = ["x"], jp = { key: 2 }, Mp = [
	"x1",
	"x2",
	"y1",
	"y2"
], Np = ["x", "text-anchor"], Pp = {
	class: "tariff-price-chart__detail",
	"aria-live": "polite"
}, Fp = { class: "tariff-price-chart__scroll" }, Ip = /*#__PURE__*/ To(/* @__PURE__ */ V({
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
		}), i = /* @__PURE__ */ R(), a = /* @__PURE__ */ R(620), o;
		sr(() => {
			typeof ResizeObserver > "u" || !i.value || (o = new ResizeObserver((e) => {
				a.value = Math.max(180, e[0]?.contentRect.width ?? 620);
			}), o.observe(i.value));
		}), lr(() => o?.disconnect());
		let s = X(() => bp(t.series, a.value)), c = /* @__PURE__ */ R(null);
		B(() => t.series?.start, () => {
			c.value = null;
		});
		let l = (e) => hs(e, t.hass, 2) ?? "—", u = X(() => {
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
		}), d = (e, n = !1) => gs(e, t.hass, {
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
		}, [e.loading && !e.series ? (W(), G("p", Sp, L(r.value.loading), 1)) : s.value.slots.length ? (W(), G(U, { key: 2 }, [
			e.series?.status === "partial" ? (W(), G("p", wp, L(r.value.partial), 1)) : Y("", !0),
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
				}, null, 8, Ep), K("text", {
					x: "40",
					y: s.value.y(e) + 4,
					"text-anchor": "end"
				}, L(l(e)), 9, Dp)]))), 128)),
				K("path", {
					d: s.value.path,
					class: "tariff-price-chart__line"
				}, null, 8, Op),
				h.value ? (W(), G("line", {
					key: 0,
					x1: s.value.x(m.value),
					x2: s.value.x(m.value),
					y1: "25",
					y2: "216",
					class: "tariff-price-chart__now"
				}, null, 8, kp)) : Y("", !0),
				h.value ? (W(), G("text", {
					key: 1,
					x: Math.max(68, Math.min(a.value - 30, s.value.x(m.value))),
					y: "23",
					"text-anchor": "middle"
				}, L(r.value.now), 9, Ap)) : Y("", !0),
				p.value ? (W(), G("g", jp, [K("line", {
					x1: s.value.x(p.value.from),
					x2: s.value.x(p.value.to),
					y1: s.value.y(p.value.price_ct_kwh),
					y2: s.value.y(p.value.price_ct_kwh),
					class: "tariff-price-chart__selected"
				}, null, 8, Mp)])) : Y("", !0),
				(W(!0), G(U, null, H(g.value, (e, t) => (W(), G("text", {
					key: e,
					x: s.value.x(e),
					y: "244",
					"text-anchor": t === 0 ? "start" : t === 2 ? "end" : "middle"
				}, L(t === 2 ? "24:00" : d(new Date(e).toISOString())), 9, Np))), 128))
			], 40, Tp)),
			K("p", Pp, L(p.value ? `${d(p.value.start, !0)}–${d(p.value.end, !0)} · ${l(p.value.price_ct_kwh)} ct/kWh` : c.value === null ? r.value.hint : r.value.gap), 1),
			K("details", null, [K("summary", null, L(r.value.table), 1), K("div", Fp, [K("table", null, [K("thead", null, [K("tr", null, [
				K("th", null, L(r.value.from), 1),
				K("th", null, L(r.value.to), 1),
				K("th", null, L(r.value.price), 1)
			])]), K("tbody", null, [(W(!0), G(U, null, H(s.value.slots, (e) => (W(), G("tr", { key: e.start }, [
				K("td", null, L(d(e.start, !0)), 1),
				K("td", null, L(d(e.end, !0)), 1),
				K("td", null, L(l(e.price_ct_kwh)) + " ct/kWh", 1)
			]))), 128))])])])])
		], 64)) : (W(), G("div", Cp, L(r.value.empty), 1))], 8, xp));
	}
}), [["styles", [".tariff-price-chart{min-width:0}.tariff-price-chart svg{touch-action:pan-y;width:100%;height:240px;display:block;overflow:visible}.tariff-price-chart svg text{fill:var(--secondary-text-color,#666);font-size:14px}.tariff-price-chart__line{fill:none;stroke:var(--primary-color,#03a9f4);stroke-width:3px;vector-effect:non-scaling-stroke}.tariff-price-chart__grid{stroke:var(--divider-color,#ddd);vector-effect:non-scaling-stroke}.tariff-price-chart__now{stroke:var(--secondary-text-color,#666);stroke-dasharray:4;vector-effect:non-scaling-stroke}.tariff-price-chart__selected{stroke:var(--success-color,#38964b);stroke-width:6px;vector-effect:non-scaling-stroke}.tariff-price-chart__empty{text-align:center;min-height:240px;color:var(--secondary-text-color,#666);place-items:center;display:grid}.tariff-price-chart__detail,.tariff-price-chart__partial{min-height:20px;color:var(--secondary-text-color,#666);font-size:14px}.tariff-price-chart summary{cursor:pointer;min-height:32px;padding:6px 0}.tariff-price-chart__scroll{overflow:auto}.tariff-price-chart table{border-collapse:collapse;font-variant-numeric:tabular-nums;width:100%}.tariff-price-chart th,.tariff-price-chart td{text-align:left;border-bottom:1px solid var(--divider-color,#ddd);white-space:nowrap;padding:8px}.tariff-price-chart th:last-child,.tariff-price-chart td:last-child{text-align:right}"]]]);
//#endregion
//#region src/charging-rule.ts
function Lp(e) {
	let t = Jn("editor"), n = /* @__PURE__ */ R(e());
	return B(e, (e) => {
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
var Rp = [
	"absolute",
	"relative",
	"smart",
	"fixed_time",
	"off"
], zp = [
	"fixed",
	"all_low_tariffs",
	"bridge",
	"fixed_time"
], Bp = {
	fixed: "battery",
	all_low_tariffs: "tariff",
	bridge: "sun",
	fixed_time: "clock",
	absolute: "tariff",
	relative: "chart",
	smart: "battery",
	off: "plug"
};
function Vp(e, t) {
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
var Hp = ["aria-busy"], Up = ["data-field", "aria-busy"], Wp = { class: "entity-control__description" }, Gp = ["for"], Kp = ["id", "hidden"], qp = ["id"], Jp = { class: "entity-control__input" }, Yp = [
	"id",
	"value",
	"min",
	"max",
	"step",
	"disabled",
	"aria-describedby",
	"aria-invalid",
	"onInput"
], Xp = ["id"], Zp = {
	key: 0,
	class: "entity-control__error",
	role: "alert"
}, Qp = {
	key: 1,
	role: "status",
	"aria-live": "polite"
}, $p = /* @__PURE__ */ V({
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
		let r = e, i = n, a = Fn(xs), o = `sax-charging-number-${Kn()}`, s = /* @__PURE__ */ Nt({}), c = /* @__PURE__ */ Nt({}), l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ R(!1), d = 0, f = X(() => a?.language.value === "de" ? {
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
			return c[e] = t, r.fields.find((t) => t.key === e)?.extra && !r.expanded ? (i("reveal"), yn(() => l.get(e)?.focus())) : l.get(e)?.focus(), !1;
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
					p(r.key)?.error || (c[r.key] = "failed"), r.extra && i("reveal"), u.value = !1, await yn(), d === g && l.get(r.key)?.focus();
				}
				return e;
			} catch {
				return u.value = !1, await yn(), d === g && C(t[0].key, "failed"), !1;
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
		}), (t, n) => (W(), G("div", {
			class: "charging-number-fields",
			"aria-busy": m.value
		}, [(W(!0), G(U, null, H(e.fields, (n) => (W(), G(U, { key: n.key }, [n.extra ? fr(t.$slots, "before-extra", {}, void 0, void 0, 0) : Y("", !0), Mn(K("form", {
			"data-field": n.key,
			class: "entity-control",
			"aria-busy": m.value,
			onSubmit: fo(w, ["prevent"])
		}, [
			K("div", Wp, [
				K("label", {
					for: `${o}-${n.key}`,
					class: "entity-control__name"
				}, L(n.label), 9, Gp),
				K("p", {
					id: `${o}-${n.key}-value`,
					class: "entity-control__value",
					hidden: !_(n.key) && p(n.key)?.available && !c[n.key] && !m.value
				}, L(p(n.key)?.displayValue ?? f.value.unavailable), 9, Kp),
				n.hint ? (W(), G("p", {
					key: 0,
					id: `${o}-${n.key}-hint`,
					class: "entity-control__value"
				}, L(n.hint), 9, qp)) : Y("", !0)
			]),
			K("div", Jp, [K("input", {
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
				onInvalid: fo(w, ["prevent"])
			}, null, 40, Yp)]),
			K("div", {
				id: `${o}-${n.key}-status`,
				class: "entity-control__feedback"
			}, [x(n.key) ? (W(), G("p", Zp, L(x(n.key)), 1)) : S(n.key) ? (W(), G("p", Qp, L(S(n.key)), 1)) : Y("", !0)], 8, Xp)
		], 40, Up), [[ma, !n.extra || e.expanded]])], 64))), 128))], 8, Hp));
	}
}), em = [
	"value",
	"disabled",
	"aria-invalid",
	"aria-describedby"
], tm = ["id"], nm = ["id"], rm = /*#__PURE__*/ To(/* @__PURE__ */ V({
	__name: "FixedTimeChargingInput",
	props: {
		modelValue: { type: String },
		disabled: { type: Boolean },
		error: { type: [String, null] }
	},
	emits: ["update:modelValue", "apply"],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, a = Fn(xs), o = /* @__PURE__ */ R(), s = `sax-fixed-start-${Kn()}`, c = X(() => a?.language.value === "de" ? {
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
			onSubmit: n[2] ||= fo((e) => i("apply"), ["prevent"])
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
				onChange: n[1] ||= (e) => i("update:modelValue", z(Es)(e.target.value))
			}, null, 40, em),
			K("p", {
				id: `${s}-hint`,
				class: "electricity-muted"
			}, L(c.value.hint), 9, tm),
			e.error ? (W(), G("p", {
				key: 0,
				id: `${s}-error`,
				class: "electricity-error",
				role: "alert"
			}, L(c.value[e.error]), 9, nm)) : Y("", !0)
		], 32));
	}
}), [["styles", [".fixed-time-charging-input{gap:8px;margin-top:16px;display:grid}.fixed-time-charging-input input{box-sizing:border-box;border:1px solid var(--divider-color,#ddd);background:var(--card-background-color,#fff);width:12ch;max-width:100%;min-height:44px;color:var(--primary-text-color,#212121);font:inherit;border-radius:6px;padding:10px}.fixed-time-charging-input p{margin:0;line-height:1.6}.fixed-time-charging-input input:focus-visible{outline:3px solid var(--primary-color,#03a9f4);outline-offset:2px}"]]]), im = ["aria-label"], am = {
	key: 0,
	class: "rule-timing"
}, om = { key: 1 }, sm = { key: 2 }, cm = {
	key: 0,
	class: "rule-bar",
	"aria-hidden": "true"
}, lm = { class: "rule-legend" }, um = { key: 0 }, dm = { key: 1 }, fm = { key: 2 }, pm = { key: 3 }, mm = { key: 4 }, hm = { key: 5 }, gm = { key: 6 }, _m = {
	key: 7,
	class: "rule-warning"
}, vm = { key: 4 }, ym = {
	key: 5,
	class: "rule-warning"
}, bm = { key: 6 }, xm = /*#__PURE__*/ To(/* @__PURE__ */ V({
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
		let t = e, n = Fn(xs), r = X(() => n?.language.value === "de");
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
				let n = Ds(Es(t.start));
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
			if (!l && (!u?.available || f === null || !d || xd(d) !== xd(bd(a)))) return null;
			if (!l && d?.base_price_is_low_tariff === !0) return e ? "Zum günstigsten Preis, auch in Standardzeiten" : "At the lowest rate, including standard periods";
			if (a.windows.some((e) => !Ds(e.start) || !Ds(e.end))) return null;
			let p = a.windows.filter((e) => l ? e.price_ct_kwh < c : f !== null && Math.abs(e.price_ct_kwh - f * 100) < 1e-7).map((e) => `${Ds(e.start)}–${Ds(e.end)}`);
			return p.length ? p.join(" · ") : l ? e ? "Kein Fenster unter dem Standardpreis" : "No period below the standard price" : null;
		});
		return (t, n) => (W(), G("section", {
			class: "rule-preview",
			"aria-live": "polite",
			"aria-label": r.value ? "Vorschau der Laderegel" : "Charging rule preview"
		}, [
			d.value ? (W(), G("div", am, [K("span", null, L(e.method === "absolute" ? r.value ? "Ladepreis" : "Charging price" : s.value ? r.value ? "Zeitbudget" : "Charging time budget" : e.storage?.use_efficiency && e.storage.only_profitable ? r.value ? "Vor der Rentabilitätsprüfung" : "Before the profitability check" : r.value ? "Mögliche Ladezeiten" : "Eligible charging periods"), 1), K("strong", null, L(d.value), 1)])) : !s.value && e.method !== "fixed_time" ? (W(), G("p", om, L(r.value ? "Tarifzeiten derzeit nicht verfügbar." : "Tariff periods currently unavailable."), 1)) : Y("", !0),
			e.storage?.use_efficiency && e.storage.only_profitable ? (W(), G("p", sm, L(r.value ? "Die Automatik lädt nur, wenn der Preis nach Speicherverlusten unter dem Standardpreis liegt." : "Charging requires a price below the standard rate after storage losses."), 1)) : Y("", !0),
			c.value !== null && l.value !== null ? (W(), G(U, { key: 3 }, [
				o.value === null ? Y("", !0) : (W(), G("div", cm, [
					K("div", {
						class: "rule-soc",
						style: ae({ width: o.value + "%" })
					}, null, 4),
					K("div", {
						class: "rule-grid",
						style: ae({ width: Math.max(0, l.value - o.value) + "%" })
					}, null, 4),
					u.value && u.value > 0 ? (W(), G("div", {
						key: 0,
						class: "rule-solar",
						style: ae({ width: u.value + "%" })
					}, null, 4)) : Y("", !0)
				])),
				K("div", lm, [
					K("span", null, [n[0] ||= K("i", { class: "rule-soc" }, null, -1), J(L(r.value ? "Jetzt" : "Now") + " " + L(o.value === null ? "—" : i(o.value) + " %"), 1)]),
					K("span", null, [n[1] ||= K("i", { class: "rule-grid" }, null, -1), J(L(s.value ? r.value ? "Netz & Solar" : "Grid & solar" : r.value ? "Netz bis" : "Grid up to") + " " + L(i(l.value)) + " %", 1)]),
					s.value ? Y("", !0) : (W(), G("span", um, [n[2] ||= K("i", { class: "rule-solar" }, null, -1), J(L(r.value ? "Gesamt bis" : "Overall up to") + " " + L(i(c.value)) + " %", 1)]))
				]),
				s.value ? (W(), G("p", dm, L(r.value ? "Die Ladegrenze gilt gemeinsam für Netz und Solar." : "Grid and solar charging share the same limit."), 1)) : u.value !== null && u.value > 0 && o.value !== null ? (W(), G("p", fm, L(r.value ? `${i(u.value)} Prozentpunkte bleiben für Solarstrom.` : `${i(u.value)} percentage points remain for solar power.`), 1)) : Y("", !0),
				o.value === null ? (W(), G("p", pm, L(r.value ? "Aktueller Ladestand unbekannt." : "Current battery level unknown."), 1)) : o.value > c.value ? (W(), G("p", mm, L(r.value ? "Der Ladestand liegt bereits über der Gesamtgrenze." : "The battery level already exceeds the overall limit."), 1)) : o.value >= l.value ? (W(), G("p", hm, L(r.value ? "Das Ladeziel ist bereits erreicht." : "The charge target has already been reached."), 1)) : e.method === "fixed" && o.value !== null && e.values.timed_charge_min_soc != null && o.value > 0 && o.value >= e.values.timed_charge_min_soc ? (W(), G("p", gm, L(r.value ? "Der Ladestand ist noch nicht unter die Startschwelle gefallen." : "The battery level is still at or above the start threshold."), 1)) : Y("", !0),
				!s.value && e.values.timed_charge_max_soc != null && e.values.timed_charge_max_soc > c.value ? (W(), G("p", _m, L(r.value ? "Die Gesamtgrenze begrenzt auch das Netzladeziel." : "The overall limit also caps the grid target."), 1)) : Y("", !0)
			], 64)) : (W(), G("p", vm, L(r.value ? "Ladegrenzen unvollständig." : "Charge limits incomplete."), 1)),
			e.empty ? (W(), G("p", ym, L(r.value ? "Kein Monat aktiv. Die Netzladung bleibt ganzjährig aus." : "No months selected. Grid charging remains off all year."), 1)) : e.automatic === !1 ? (W(), G("p", bm, L(r.value ? "Netzautomatik aus. Die Gesamtgrenze gilt weiter für Solarstrom." : "Grid automation is off. The overall limit still applies to solar."), 1)) : Y("", !0)
		], 8, im));
	}
}), [["styles", [".rule-preview{background:var(--rule-tint);overflow-wrap:anywhere;border-radius:14px;gap:10px;padding:16px;font-size:14px;line-height:1.45;display:grid}.rule-preview p{margin:0}.rule-timing{gap:2px;display:grid}.rule-timing strong{color:var(--sax-green);font-size:18px}.rule-bar{background:var(--sax-border);border-radius:20px;height:13px;display:flex;overflow:hidden}.rule-soc{background:#00645e}.rule-grid{background:#29bb8b}.rule-solar{background:repeating-linear-gradient(120deg,#ffdf94 0 4px,#cd8f27 4px 6px)}.rule-legend{flex-wrap:wrap;gap:6px 16px;font-size:13px;display:flex}.rule-legend span{align-items:center;gap:6px;display:inline-flex}.rule-legend i{border-radius:3px;width:10px;height:10px}"]]]);
//#endregion
//#region src/charging-months.ts
function Sm(e) {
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
var Cm = ["disabled"], wm = { class: "rule-presets" }, Tm = [
	"disabled",
	"aria-pressed",
	"onClick"
], Em = { class: "rule-calendar" }, Dm = [
	"checked",
	"indeterminate",
	"disabled",
	"onChange"
], Om = {
	key: 0,
	role: "status"
}, km = /*#__PURE__*/ To(/* @__PURE__ */ V({
	__name: "ChargingRuleMonths",
	props: { disabled: { type: Boolean } },
	emits: ["edit"],
	setup(e, { expose: t, emit: n }) {
		let r = Fn(xs), i = n, { monthKeys: a } = Sm(r), o = X(() => r?.language.value === "de"), s = /* @__PURE__ */ R({}), c = X(() => {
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
		}), (t, n) => (W(), G("fieldset", {
			class: "month-selection rule-months",
			disabled: e.disabled
		}, [
			K("legend", null, L(o.value ? "Aktive Monate" : "Active months"), 1),
			K("div", wm, [(W(!0), G(U, null, H(f.value, (e) => (W(), G("button", {
				key: e.label,
				type: "button",
				disabled: !c.value.every((e) => e.writable),
				"aria-pressed": l.value && c.value.every((t) => t.selected === e.test(Number(t.id))),
				onClick: (t) => c.value.forEach((t) => p(t.id, e.test(Number(t.id))))
			}, L(e.label), 9, Tm))), 128))]),
			K("div", Em, [(W(!0), G(U, null, H(c.value, (t) => (W(), G("label", { key: t.id }, [K("input", {
				type: "checkbox",
				role: "switch",
				checked: t.selected && t.known,
				indeterminate: !t.known,
				disabled: e.disabled || !t.writable,
				onChange: (e) => p(t.id, e.target.checked)
			}, null, 40, Dm), J(" " + L(t.name), 1)]))), 128))]),
			l.value ? Y("", !0) : (W(), G("p", Om, L(o.value ? "Unbekannte Monate bleiben unverändert." : "Unknown months remain unchanged."), 1))
		], 8, Cm));
	}
}), [["styles", [".rule-months.month-selection{border:0;min-width:0;margin:0;padding:0;display:block}.rule-months legend{padding:0;font-weight:600}.rule-presets,.rule-calendar{grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-block:10px;display:grid}.rule-presets button,.rule-calendar label{border:1px solid var(--sax-border);cursor:pointer;border-radius:9px;justify-content:center;align-items:center;gap:5px;min-height:44px;margin:0;padding:2px;font-size:14px;display:flex}.rule-presets button[aria-pressed=true]{background:var(--rule-tint);color:var(--sax-green);border-color:var(--sax-green)}.rule-calendar label:has(:checked){background:var(--rule-tint);color:var(--sax-green);border-color:var(--sax-green)}.rule-calendar input{accent-color:var(--sax-green);flex:none;width:22px;height:22px;margin:0}@container sax-content (width>=650px){.rule-calendar{grid-template-columns:repeat(6,minmax(0,1fr))}}"]]]), Am = ["id", "role"], jm = [
	"value",
	"disabled",
	"aria-invalid",
	"aria-describedby"
], Mm = ["id"], Nm = /*#__PURE__*/ To(/* @__PURE__ */ V({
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
		let r = e, i = n, a = Fn(xs), o = X(() => a?.language.value === "de"), s = Kn(), c = /* @__PURE__ */ R(), l = /* @__PURE__ */ R(), u = X(() => a?.tariff.value?.profiles?.[r.dynamic ? "dynamic" : "time_of_use"]), d = /* @__PURE__ */ R(), f = /* @__PURE__ */ R(), p = X(() => d.value === void 0 ? u.value?.pv_sensor : d.value), m = X(() => a?.tariff.value?.profiles?.dynamic.pv_factor), h = /* @__PURE__ */ R(null);
		function g() {
			h.value = null, i("edit");
		}
		function _() {
			h.value = null, d.value = void 0, f.value = void 0;
		}
		function v(e) {
			return h.value = e, i("reveal"), yn(() => (e === "source" ? c.value?.querySelector("select") : l.value)?.focus()), null;
		}
		function y(e) {
			if (!r.dynamic && !p.value && (e || d.value !== void 0)) return v("source");
			let t = a?.tariff.value?.profiles;
			if (!t) return;
			let n = p.value !== u.value?.pv_sensor;
			if (!r.dynamic) return n ? {
				...t.time_of_use,
				pv_sensor: p.value ?? null
			} : void 0;
			let i = l.value?.value;
			if (i === void 0 && !n) return;
			let o = i === void 0 ? t.dynamic.pv_factor : Number(i);
			if (i === "" || !Number.isInteger(o) || o < 0 || o > 100) return v("share");
			if (n || o !== m.value) return {
				...t.dynamic,
				pv_sensor: p.value ?? null,
				pv_factor: o
			};
		}
		return t({
			prepare: y,
			reset: _,
			fail: v
		}), (t, n) => (W(), G("div", {
			class: "rule-solar-source",
			ref_key: "root",
			ref: c
		}, [
			q(Ql, {
				hass: e.hass,
				"model-value": p.value ?? null,
				label: e.dynamic ? o.value ? "PV-Ertrag morgen (kWh oder Wh)" : "Solar energy tomorrow (kWh or Wh)" : o.value ? "PV-Prognose für den Solarstart" : "Forecast for the start of solar production",
				name: "rule_pv_sensor",
				disabled: e.disabled,
				invalid: h.value === "source",
				"described-by": z(s),
				"onUpdate:modelValue": n[0] ||= (e) => {
					d.value = e, g();
				}
			}, null, 8, [
				"hass",
				"model-value",
				"label",
				"disabled",
				"invalid",
				"described-by"
			]),
			K("p", {
				id: z(s),
				class: I(h.value === "source" ? "electricity-error" : "electricity-muted"),
				role: h.value === "source" ? "alert" : void 0
			}, L(h.value === "source" || !e.dynamic && !p.value ? o.value ? "PV-Prognose fehlt. Wähle hier oder unter „Tarif“ → „Preise & Zeiten“ eine verfügbare Quelle." : "Solar forecast missing. Choose an available source here or under Tariff → Prices & times." : e.dynamic ? p.value ? o.value ? "Die Planung zieht den gewählten Anteil des morgigen Ertrags vom Bedarf ab." : "The plan deducts the selected share of tomorrow’s solar yield from demand." : o.value ? "Ohne Prognose wird kein Solarertrag abgezogen." : "Without a forecast, no solar yield is deducted." : o.value ? "Verwende die Zeitreihe der PV-Leistung aus pv_forecast." : "Use the power forecast time series from pv_forecast."), 11, Am),
			e.dynamic && p.value ? (W(), G(U, { key: 0 }, [K("label", null, [J(L(o.value ? "Anrechenbarer PV-Anteil (%)" : "PV share to account for (%)") + " ", 1), K("input", {
				ref_key: "factor",
				ref: l,
				name: "rule_pv_factor",
				type: "number",
				min: "0",
				max: "100",
				step: "1",
				value: f.value ?? m.value,
				disabled: e.disabled,
				"aria-invalid": h.value === "share",
				"aria-describedby": h.value === "share" ? z(s) + "-share" : z(s),
				onInput: n[1] ||= (e) => {
					f.value = e.target.value, g();
				},
				onKeydown: n[2] ||= mo(fo((e) => i("apply"), ["prevent"]), ["enter"])
			}, null, 40, jm)]), h.value === "share" ? (W(), G("p", {
				key: 0,
				id: z(s) + "-share",
				role: "alert",
				class: "electricity-error"
			}, L(o.value ? "Gib einen ganzen PV-Anteil von 0 bis 100 % ein." : "Enter a whole solar share from 0 to 100%."), 9, Mm)) : Y("", !0)], 64)) : Y("", !0)
		], 512));
	}
}), [["styles", [".rule-solar-source{gap:6px;min-width:0;font-size:14px;display:grid}.rule-solar-source label{gap:6px;font-weight:500;display:grid}.rule-solar-source input{border:1px solid var(--sax-border);background:var(--sax-surface);max-width:100%;min-height:44px;font:inherit;color:inherit;border-radius:8px;padding:8px}"]]]), Pm = ["disabled"], Fm = ["checked"], Im = { key: 0 }, Lm = ["aria-invalid"], Rm = {
	key: 1,
	role: "alert"
}, zm = ["disabled"], Bm = /*#__PURE__*/ To(/* @__PURE__ */ V({
	__name: "StorageEfficiencyFields",
	props: { disabled: { type: Boolean } },
	emits: ["apply", "edit"],
	setup(e, { expose: t, emit: n }) {
		let r = n, i = Fn(xs), a = X(() => i?.language.value === "de"), o = {
			use_efficiency: !1,
			efficiency_percent: 88,
			only_profitable: !1
		}, s = X(() => {
			let e = i?.tariff.value?.storage_charging ?? o;
			return !e.use_efficiency && e.only_profitable ? {
				...e,
				only_profitable: !1
			} : e;
		}), c = /* @__PURE__ */ R({ ...s.value }), l = /* @__PURE__ */ R(!1), u = /* @__PURE__ */ R(), d = /* @__PURE__ */ R(!1);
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
			K("legend", null, L(a.value ? "Speicherverluste" : "Storage losses"), 1),
			K("label", null, [K("input", {
				type: "checkbox",
				checked: c.value.use_efficiency,
				onChange: m
			}, null, 40, Fm), J(L(a.value ? "Speicherwirkungsgrad berücksichtigen" : "Use storage efficiency"), 1)]),
			c.value.use_efficiency ? (W(), G("label", Im, [J(L(a.value ? "Wirkungsgrad des Speichers (%)" : "Storage efficiency (%)") + " ", 1), Mn(K("input", {
				type: "number",
				ref_key: "efficiencyInput",
				ref: u,
				"onUpdate:modelValue": n[0] ||= (e) => c.value.efficiency_percent = e,
				min: "1",
				max: "100",
				step: "any",
				"aria-invalid": d.value || void 0,
				onKeydown: n[1] ||= mo(fo((e) => r("apply"), ["prevent"]), ["enter"])
			}, null, 40, Lm), [[
				eo,
				c.value.efficiency_percent,
				void 0,
				{ number: !0 }
			]])])) : Y("", !0),
			d.value ? (W(), G("p", Rm, L(a.value ? "Bitte einen Wirkungsgrad zwischen 1 und 100 % eingeben." : "Enter an efficiency between 1 and 100%."), 1)) : Y("", !0),
			K("label", null, [Mn(K("input", {
				type: "checkbox",
				disabled: !c.value.use_efficiency,
				"onUpdate:modelValue": n[2] ||= (e) => c.value.only_profitable = e
			}, null, 8, zm), [[to, c.value.only_profitable]]), J(L(a.value ? "Nur wenn rentabel" : "Only when profitable"), 1)])
		], 40, Pm));
	}
}), [["styles", [".tou-storage-settings{border:0;margin:8px 0 16px;padding:0}.tou-storage-settings legend{font-weight:600}.tou-storage-settings label{align-items:center;gap:8px;min-height:44px;display:flex}.tou-storage-settings input[type=checkbox]{width:22px;height:22px;accent-color:var(--sax-green);flex:none;margin:0}.tou-storage-settings input[type=number]{width:6em;font:inherit;color:inherit;border:1px solid var(--sax-border);background:var(--sax-surface);border-radius:8px;min-height:44px;padding:6px}"]]]), Vm = ["aria-busy"], Hm = { class: "rule-columns" }, Um = ["aria-label", "aria-busy"], Wm = [
	"data-method",
	"data-strategy",
	"aria-pressed",
	"disabled",
	"onClick"
], Gm = { "aria-hidden": "true" }, Km = { class: "rule-values" }, qm = {
	key: 0,
	class: "rule-explanation"
}, Jm = ["aria-expanded"], Ym = {
	key: 5,
	class: "rule-advanced"
}, Xm = ["aria-expanded", "aria-controls"], Zm = ["id"], Qm = {
	key: 0,
	class: "electricity-muted"
}, $m = { class: "rule-footer" }, eh = { class: "status-switch" }, th = [
	"checked",
	"indeterminate",
	"disabled"
], nh = {
	key: 1,
	class: "electricity-error",
	role: "alert"
}, rh = {
	key: 2,
	role: "status",
	"aria-live": "polite"
}, ih = /*#__PURE__*/ To(/* @__PURE__ */ V({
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
		let r = e, i = n, a = Fn(xs), o = X(() => a?.tariff.value), s = X(() => a?.language.value === "de"), c = X(() => r.tariffType === "time_of_use"), l = X(() => Vp(s.value, o.value?.base_price_ct_kwh)), u = /* @__PURE__ */ R(), d = /* @__PURE__ */ R(), f = /* @__PURE__ */ R(), p = /* @__PURE__ */ R(), m = /* @__PURE__ */ R(), h = /* @__PURE__ */ R(!1), g = /* @__PURE__ */ R(!1), _ = Kn(), v = /* @__PURE__ */ R(), y = /* @__PURE__ */ R(), b = X(() => y.value ?? r.selected), x = X(() => b.value === "fixed_time"), S = X(() => c.value || x.value), C = /* @__PURE__ */ R(S.value);
		B(S, (e) => {
			e && (C.value = !0);
		});
		let w = /* @__PURE__ */ R(), T = X(() => w.value ?? r.automatic), E = /* @__PURE__ */ R(), D = X(() => {
			let e = o.value?.fixed_time_charging;
			return E.value ?? Ds(e?.start ?? void 0) ?? (e?.enabled ? "" : "02:00");
		}), O = /* @__PURE__ */ R(!1), k = X(() => O.value || !!u.value?.pending || !!r.control?.pending), A = /* @__PURE__ */ R(null), j = X(() => !!a?.connected.value && a.ready.value && o.value?.can_configure === !0), ee = (e) => {
			if (k.value || !r.control?.canControl || !r.selected) return !1;
			if (e === "fixed_time") return j.value;
			if (e === "all_low_tariffs") return j.value && o.value?.base_price_ct_kwh != null && o.value.feed_in_price_ct_kwh != null;
			if (!j.value && (r.selected === "fixed_time" || r.selected === "all_low_tariffs")) return !1;
			let t = r.control.state?.attributes.options;
			return c.value || Array.isArray(t) && t.includes(e);
		};
		function M() {
			v.value ??= o.value?.revision, A.value = null;
		}
		function N(e) {
			ee(e) && (M(), y.value = e, P());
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
		function P() {
			c.value ? a?.clearControlError("switch", "bridge_charge_enabled") : a?.clearControlError("select", "price_charge_strategy");
		}
		function re(e = !0) {
			return k.value || e && u.value?.reset() === !1 ? !1 : (e && P(), y.value = void 0, w.value = void 0, E.value = void 0, v.value = void 0, A.value = null, h.value = !1, g.value = !1, m.value?.reset(), p.value?.reset(), f.value?.reset(), !0);
		}
		async function F() {
			let e = b.value, t = o.value;
			if (!e || !a || k.value || !t || !a.connected.value || t.tariff_type !== r.tariffType) return !1;
			if (A.value = null, e === "fixed_time" && (E.value = Es(d.value?.value() ?? D.value), $(D.value) === null)) return A.value = "invalid", d.value?.focus(), !1;
			let n = u.value?.prepare() ?? null;
			if (!n) return !1;
			let i = f.value?.prepare();
			if (i === null) return h.value = !0, await yn(), f.value?.focus(), !1;
			let s = S.value ? p.value?.prepare() : void 0;
			if (s === null) return h.value = !0, A.value = "months", !1;
			let l = s && Object.keys(s).length > 0, g = w.value !== void 0 && w.value !== r.automatic, _ = e !== r.selected || x.value && $(D.value) !== $(t.fixed_time_charging?.start ?? ""), y = Object.keys(n).length > 0, C = e === "smart" || e === "bridge" ? m.value?.prepare(e !== r.selected) : void 0;
			if (C === null) return !1;
			let T = _ || i || l || g || C;
			if (!T && !y) return re(!1);
			if (!T && !x.value && e !== "all_low_tariffs") return await u.value?.submit() ? re(!1) : !1;
			if (_ && !ee(e)) return A.value = "readonly", !1;
			if (_ && !y && !i && !l && !g && !C && !x.value && e !== "all_low_tariffs" && r.selected !== "fixed_time" && r.selected !== "all_low_tariffs") return (c.value ? await a.perform("switch", "bridge_charge_enabled", e === "bridge") : await a.perform("select", "price_charge_strategy", e)) && re(!1);
			if (!j.value) return A.value = "readonly", !1;
			let M = {
				tariff_type: r.tariffType,
				revision: v.value ?? t.revision
			};
			(_ || y) && (e === "fixed_time" ? M.fixed_time_charging = {
				enabled: !0,
				start: D.value
			} : M.charging_method = e), C && (M.profile = C), y && (M.charging_settings = n), i && (M.storage_charging = i), l && (M.charging_months = s), g && (M.automation_enabled = w.value), O.value = !0;
			try {
				await a.configureTariff(M);
			} catch (e) {
				let t = e?.code;
				if (t === "pv_sensor_missing" || t === "bridge_pv_start_required" ? m.value?.fail("source") : t === "invalid_pv_factor" ? m.value?.fail("share") : A.value = t === "conflict" ? "conflict" : t === "bridge_tariff_required" ? "tariff" : "failed", t === "conflict") try {
					v.value = (await a.loadTariff()).revision;
				} catch {}
				return !1;
			} finally {
				O.value = !1;
			}
			return re(!1);
		}
		return t({
			submit: F,
			reset: re,
			pending: k
		}), (t, n) => (W(), G("div", {
			class: I(["rule-editor", c.value ? "tou-charging-editor" : "dynamic-charging-editor"]),
			"aria-busy": k.value
		}, [
			K("div", Hm, [K("section", null, [K("h3", null, L(s.value ? "Wann laden?" : "When to charge?"), 1), K("div", {
				class: I(["rule-choices", c.value ? "tou-charging-methods" : "dynamic-charging-methods"]),
				role: "group",
				"aria-label": s.value ? "Ladeart" : "Charging method",
				"aria-busy": k.value
			}, [(W(!0), G(U, null, H(c.value ? z(zp) : z(Rp), (e) => (W(), G("button", {
				key: e,
				type: "button",
				"data-method": c.value ? e : void 0,
				"data-strategy": c.value ? void 0 : e,
				"aria-pressed": b.value === e,
				disabled: !ee(e),
				onClick: (t) => N(e)
			}, [
				q(Z, { name: z(Bp)[e] }, null, 8, ["name"]),
				K("span", null, [K("strong", null, L(l.value[e][0]), 1), K("small", null, L(l.value[e][1]), 1)]),
				K("i", Gm, L(b.value === e ? "✓" : ""), 1)
			], 8, Wm))), 128))], 10, Um)]), K("section", Km, [
				K("h3", null, L(x.value ? s.value ? "Zeit & Ladeziele" : "Time & targets" : c.value ? s.value ? "Wie viel laden?" : "How much to charge?" : b.value === "off" ? s.value ? "Preisstrategie aus" : "Price strategy off" : s.value ? "Preis & Ladegrenze" : "Price & charge limit"), 1),
				b.value && !x.value ? (W(), G("p", qm, L(l.value[b.value][2]), 1)) : Y("", !0),
				x.value ? (W(), xi(rm, {
					key: 1,
					ref_key: "timeInput",
					ref: d,
					"model-value": D.value,
					disabled: k.value || !j.value,
					error: A.value === "invalid" ? A.value : null,
					"onUpdate:modelValue": n[0] ||= (e) => {
						M(), E.value = e;
					},
					onApply: n[1] ||= (e) => i("apply")
				}, null, 8, [
					"model-value",
					"disabled",
					"error"
				])) : Y("", !0),
				c.value ? Mn((W(), xi(Nm, {
					key: 2,
					ref_key: "solar",
					ref: m,
					hass: e.hass,
					disabled: k.value || !j.value,
					dynamic: !1,
					onEdit: M
				}, null, 8, ["hass", "disabled"])), [[ma, b.value === "bridge"]]) : Y("", !0),
				K("div", {
					class: I(c.value ? "tou-charging-limits" : "dynamic-charging-limits"),
					onInput: M
				}, [q($p, {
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
					"before-extra": jn(() => [K("button", {
						type: "button",
						class: "rule-expand",
						"aria-expanded": g.value,
						onClick: n[2] ||= (e) => g.value = !g.value
					}, [
						q(Z, { name: "savings" }),
						J(" " + L(s.value ? "Weitere Einstellungen" : "More settings") + " ", 1),
						K("small", null, L(b.value === "smart" ? s.value ? "PV & Speicher" : "Solar & battery" : s.value ? "Speicher schonen" : "Preserve energy"), 1),
						q(Z, { name: "next" })
					], 8, Jm)]),
					_: 1
				}, 8, [
					"fields",
					"soc-threshold-applies",
					"check-start-on-apply",
					"disabled",
					"expanded"
				])], 34),
				c.value ? Y("", !0) : Mn((W(), xi(Nm, {
					key: 3,
					ref_key: "solar",
					ref: m,
					hass: e.hass,
					disabled: k.value || !j.value,
					dynamic: "",
					onReveal: n[5] ||= (e) => g.value = !0,
					onEdit: M,
					onApply: n[6] ||= (e) => i("apply")
				}, null, 8, ["hass", "disabled"])), [[ma, b.value === "smart" && g.value]]),
				b.value && b.value !== "off" ? (W(), xi(xm, {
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
				C.value ? Mn((W(), G("div", Ym, [K("button", {
					type: "button",
					class: "rule-expand",
					"aria-expanded": h.value,
					"aria-controls": z(_),
					onClick: n[7] ||= (e) => h.value = !h.value
				}, [
					q(Z, { name: "calendar" }),
					J(" " + L(c.value ? s.value ? "Monate & Wirkungsgrad" : "Months & efficiency" : s.value ? "Aktive Monate" : "Active months") + " ", 1),
					K("small", null, L(p.value?.summary), 1),
					q(Z, { name: "next" })
				], 8, Xm), Mn(K("div", {
					id: z(_),
					class: "rule-details"
				}, [q(km, {
					ref_key: "months",
					ref: p,
					disabled: k.value || !j.value,
					onEdit: M
				}, null, 8, ["disabled"]), c.value ? (W(), xi(Bm, {
					key: 0,
					ref_key: "storage",
					ref: f,
					disabled: k.value || !j.value,
					onEdit: M,
					onApply: n[8] ||= (e) => i("apply")
				}, null, 8, ["disabled"])) : Y("", !0)], 8, Zm), [[ma, h.value]])], 512)), [[ma, S.value]]) : Y("", !0)
			])]),
			e.control?.canControl && !j.value ? (W(), G("p", Qm, L(s.value ? "Für die gemeinsame Übernahme, Quellen, Automatik und Monate brauchst du Administratorrechte." : "Administrator access is required for combined changes, sources, automation and months."), 1)) : Y("", !0),
			K("div", $m, [K("label", eh, [K("input", {
				type: "checkbox",
				role: "switch",
				checked: T.value === !0,
				indeterminate: T.value == null,
				disabled: k.value || !j.value || T.value == null,
				onChange: n[9] ||= (e) => {
					M(), w.value = e.target.checked;
				}
			}, null, 40, th), J(" " + L(s.value ? "Netzautomatik" : "Grid automation"), 1)]), K("span", null, L(s.value ? "Änderungen gelten erst nach dem Übernehmen." : "Changes take effect only when applied."), 1)]),
			ne.value ? (W(), G("p", nh, L(ne.value), 1)) : Y("", !0),
			O.value ? (W(), G("p", rh, L(s.value ? "Laderegel wird übernommen …" : "Applying charging rule …"), 1)) : Y("", !0)
		], 10, Vm));
	}
}), [["styles", [".rule-editor{--rule-tint:color-mix(in srgb, var(--sax-green) 7%, var(--sax-surface));color:var(--primary-text-color)}.rule-draft-tag{color:var(--sax-green);margin:7px 0 0;font-size:14px;font-weight:550;display:block}.rule-columns{grid-template-columns:minmax(0,1fr);gap:22px;display:grid}.rule-columns section{min-width:0}.rule-values{flex-direction:column;gap:14px;display:flex}.rule-editor .rule-columns h3{letter-spacing:-.3px;margin:0;font-size:20px}.rule-editor .rule-columns p{margin:0;line-height:1.45}.rule-choices{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:14px;display:grid}.rule-choices button[aria-pressed]{text-align:left;border:1px solid var(--sax-border);min-width:0;min-height:74px;color:inherit;overflow-wrap:anywhere;-webkit-hyphens:manual;hyphens:manual;border-radius:14px;grid-template-columns:1fr auto;align-content:start;align-items:center;gap:7px;padding:12px;line-height:1.35;display:grid}.rule-choices button svg,.rule-editor .rule-expand svg{color:var(--sax-green)}.rule-choices button span{grid-area:2/1/auto/-1}.rule-choices button strong,.rule-choices button small{display:block}.rule-choices button small,.rule-expand small,.rule-explanation,.rule-footer span{color:var(--sax-muted);font-size:14px}.rule-choices small{margin-top:3px}.rule-choices button i{border:1px solid var(--sax-border);border-radius:50%;place-content:center;width:20px;height:20px;font-size:14px;font-style:normal;display:grid}.rule-choices button[aria-pressed=true]{border-color:var(--sax-green);box-shadow:inset 0 0 0 1px var(--sax-green);background:var(--rule-tint)}.rule-choices [aria-pressed=true] i{background:var(--sax-green);color:var(--sax-surface);border-color:#0000}.rule-editor :is(button,input):focus-visible{outline:3px solid var(--primary-color);outline-offset:3px}.rule-choices button:not(:disabled):hover{border-color:var(--sax-green)}.rule-editor .charging-number-fields{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;display:grid}.rule-editor .charging-number-fields>.entity-control{min-width:0;box-shadow:none;background:0 0;border:0;flex-flow:column;align-items:stretch;gap:6px;padding:0;display:flex}.rule-editor .entity-control__description{flex:1 0 auto;min-width:0}.rule-editor .entity-control__input input[type=number]{box-sizing:border-box;background:var(--sax-surface);border-color:var(--sax-border);border-radius:10px;width:100%;font-size:18px;font-weight:550}.rule-editor .entity-control__feedback:empty{display:none}.rule-editor .entity-control__name{font-size:14px;line-height:1.3}.rule-editor .entity-control__value{font-size:13px}.rule-editor .entity-control__value[id$=-value]:not([hidden]):before{content:\"Bisher · \"}.rule-editor:lang(en) .entity-control__value[id$=-value]:not([hidden]):before{content:\"Saved · \"}.rule-editor .charging-number-fields>:is(.rule-expand,.rule-solar-source,[data-field=price_charge_neutral_price]){grid-column:1/-1}.rule-editor .fixed-time-charging-input{grid-template-columns:minmax(0,1fr) auto;align-items:center;margin:0}.rule-editor .fixed-time-charging-input p{grid-column:1/-1;font-size:14px}.rule-editor .rule-expand{text-align:left;border:0;border-block-start:1px solid var(--sax-border);width:100%;min-width:0;color:inherit;border-radius:0;align-items:center;gap:8px;padding:10px 0;font-weight:550;display:flex}.rule-expand small{margin-inline-start:auto;font-weight:400}.rule-expand[aria-expanded=true] svg:last-child{transform:rotate(90deg)}.rule-editor .rule-warning{border-inline-start:3px solid #d59a38;padding-inline-start:12px}.rule-footer{border-top:1px solid var(--sax-border);flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px 18px;margin-top:16px;padding-top:14px;display:flex}.rule-footer .status-switch{min-height:44px}@container sax-content (width>=760px){.rule-columns{grid-template-columns:minmax(0,.85fr) minmax(0,1.45fr);gap:clamp(22px,3cqw,42px)}.rule-choices{grid-template-columns:minmax(0,1fr)}.rule-choices button[aria-pressed]{grid-template-columns:auto minmax(0,1fr) auto;align-content:center;gap:12px;padding:14px}.rule-choices button span{grid-area:1/2}.rule-choices button[data-strategy=off]{min-height:54px}.rule-choices button[data-strategy=off] small{display:none}.rule-editor .charging-number-fields:has(>[data-field=timed_charge_min_soc]){grid-template-columns:repeat(3,minmax(0,1fr))}}@container sax-content (width<=759px){.rule-choices button[data-strategy=off]{grid-column:1/-1;grid-template-columns:auto 1fr auto;min-height:46px}.rule-choices button[data-strategy=off] span{grid-area:1/2}.rule-choices button[data-strategy=off] small{display:none}.rule-editor .rule-expand small{font-size:12px}.rule-editor .charging-number-fields:has(>[data-field=timed_charge_min_soc]) [data-field=max_soc]{grid-column:1/-1}.electricity-rules .editor-actions{flex-wrap:wrap}}"]]]), ah = { class: "dynamic-charging-settings" }, oh = { class: "dynamic-charging-summary" }, sh = { class: "electricity-summary-rows" }, ch = { key: 0 }, lh = {
	key: 0,
	class: "electricity-targets"
}, uh = { class: "electricity-target" }, dh = { class: "electricity-target" }, fh = {
	key: 1,
	class: "electricity-summary-rows fixed-time-month-summary"
}, ph = {
	key: 0,
	class: "electricity-muted dynamic-charging-neutral-summary"
}, mh = {
	key: 1,
	class: "electricity-error",
	role: "alert"
}, hh = {
	key: 2,
	role: "status",
	"aria-live": "polite"
}, gh = /* @__PURE__ */ V({
	__name: "DynamicChargingSettings",
	props: {
		editing: { type: Boolean },
		hass: { type: Object },
		automatic: { type: [Boolean, null] }
	},
	emits: ["apply"],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, a = Fn(xs), { visited: o, controls: s } = Lp(() => r.editing);
		t(s);
		let { monthSummary: c } = Sm(a), l = X(() => a?.language.value === "de"), u = X(() => a?.tariff.value?.fixed_time_charging), d = X(() => Vp(l.value, a?.tariff.value?.base_price_ct_kwh)), f = X(() => l.value ? {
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
		return (t, n) => (W(), G("div", ah, [
			Mn(K("div", oh, [
				K("dl", sh, [K("div", null, [K("dt", null, L(f.value.saved), 1), K("dd", null, L(h.value ? d.value[h.value][0] : f.value.unavailable), 1)]), h.value === "fixed_time" && e.automatic !== !0 ? (W(), G("div", ch, [K("dt", null, L(l.value ? "Täglicher Ladestart" : "Daily charging start"), 1), K("dd", null, L(z(Ds)(u.value?.start ?? void 0) ?? "—"), 1)])) : Y("", !0)]),
				h.value && h.value !== "off" ? (W(), G("div", lh, [K("div", uh, [K("span", null, L(h.value === "fixed_time" ? f.value.targetSummary : l.value ? "Netz und Solar" : "Grid and solar"), 1), K("strong", null, L(h.value === "fixed_time" ? v.value?.available ? v.value.displayValue : "—" : _.value?.available ? _.value.displayValue : "—"), 1)]), K("div", dh, [K("span", null, L(h.value === "fixed_time" ? f.value.globalSummary : h.value === "absolute" ? f.value.price.replace(" (ct/kWh)", "") : f.value.hours), 1), K("strong", null, L(h.value === "fixed_time" ? _.value?.available ? _.value.displayValue : "—" : y.value?.available ? y.value.displayValue : "—"), 1)])])) : Y("", !0),
				h.value === "fixed_time" ? (W(), G("dl", fh, [K("div", null, [K("dt", null, L(f.value.months), 1), K("dd", null, L(z(c)), 1)])])) : Y("", !0)
			], 512), [[ma, !e.editing]]),
			!e.editing && h.value && h.value !== "off" && h.value !== "fixed_time" ? (W(), G("p", ph, L(b.value), 1)) : Y("", !0),
			p.value?.error ? (W(), G("p", mh, L(p.value.error), 1)) : g.value ? (W(), G("p", hh, L(g.value), 1)) : Y("", !0),
			z(o) ? Mn((W(), xi(ih, {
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
			])), [[ma, e.editing]]) : Y("", !0)
		]));
	}
}), _h = { class: "tou-charging-settings" }, vh = { class: "tou-charging-summary" }, yh = { class: "electricity-summary-rows" }, bh = { key: 0 }, xh = {
	key: 0,
	class: "electricity-target tou-charging-threshold"
}, Sh = { class: "electricity-target tou-charging-target" }, Ch = { class: "electricity-target tou-charging-global" }, wh = {
	key: 1,
	class: "electricity-summary-rows"
}, Th = { class: "electricity-summary-rows tou-charging-month-summary" }, Eh = { key: 0 }, Dh = { key: 0 }, Oh = { class: "tou-charging-feedback" }, kh = {
	key: 0,
	class: "electricity-error",
	role: "alert"
}, Ah = {
	key: 1,
	role: "status",
	"aria-live": "polite"
}, jh = /*#__PURE__*/ To(/* @__PURE__ */ V({
	__name: "TimeOfUseChargingSettings",
	props: {
		editing: { type: Boolean },
		hass: { type: Object },
		automatic: { type: [Boolean, null] }
	},
	emits: ["apply"],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, a = Fn(xs), { visited: o, controls: s } = Lp(() => r.editing);
		t(s);
		let { monthSummary: c } = Sm(a), l = X(() => a?.language.value === "de"), u = X(() => a?.tariff.value?.storage_charging), d = X(() => a?.tariff.value?.fixed_time_charging), f = X(() => Vp(l.value, a?.tariff.value?.base_price_ct_kwh)), p = X(() => l.value ? {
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
		return (t, n) => (W(), G("div", _h, [
			Mn(K("div", vh, [
				K("dl", yh, [K("div", null, [K("dt", null, L(p.value.saved), 1), K("dd", null, L(h.value ? f.value[h.value][0] : p.value.unavailable), 1)]), h.value === "fixed_time" && e.automatic !== !0 ? (W(), G("div", bh, [K("dt", null, L(l.value ? "Täglicher Ladestart" : "Daily charging start"), 1), K("dd", null, L(z(Ds)(d.value?.start ?? void 0) ?? "—"), 1)])) : Y("", !0)]),
				h.value ? (W(), G("div", {
					key: 0,
					class: I(["electricity-targets tou-charging-soc-row", { "tou-charging-soc-row--bridge": h.value !== "fixed" }])
				}, [
					h.value === "fixed" ? (W(), G("div", xh, [K("span", null, L(z(Q)(v.value?.state?.state) === 0 ? p.value.startAtZero : p.value.start), 1), K("strong", null, L(v.value?.available ? v.value.displayValue : p.value.valueUnavailable), 1)])) : Y("", !0),
					K("div", Sh, [K("span", null, L(S.value), 1), K("strong", null, L(C.value), 1)]),
					K("div", Ch, [K("span", null, L(p.value.maxSoc), 1), K("strong", null, L(y.value?.available ? y.value.displayValue : p.value.valueUnavailable), 1)])
				], 2)) : Y("", !0),
				h.value === "bridge" ? (W(), G("dl", wh, [K("div", null, [K("dt", null, L(p.value.minimumEnergy), 1), K("dd", null, L(b.value?.available ? z(Q)(b.value.state?.state) === 0 ? p.value.noMinimum : b.value.displayValue : p.value.valueUnavailable), 1)]), K("div", null, [K("dt", null, L(p.value.socBuffer), 1), K("dd", null, L(x.value?.available ? x.value.displayValue : p.value.valueUnavailable), 1)])])) : Y("", !0),
				K("dl", Th, [K("div", null, [K("dt", null, L(p.value.months), 1), K("dd", null, L(z(c)), 1)]), u.value?.use_efficiency ? (W(), G("div", Eh, [K("dt", null, L(l.value ? "Wirkungsgrad" : "Storage efficiency"), 1), K("dd", null, [J(L(u.value.efficiency_percent.toLocaleString(l.value ? "de" : "en")) + " % ", 1), u.value.only_profitable ? (W(), G("span", Dh, " · " + L(l.value ? "Nur wenn rentabel" : "Only when profitable"), 1)) : Y("", !0)])])) : Y("", !0)])
			], 512), [[ma, !e.editing]]),
			K("div", Oh, [e.editing && m.value?.error ? (W(), G("p", kh, L(m.value.error), 1)) : Y("", !0), g.value ? (W(), G("p", Ah, L(g.value), 1)) : Y("", !0)]),
			z(o) ? Mn((W(), xi(ih, {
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
			])), [[ma, e.editing]]) : Y("", !0)
		]));
	}
}), [["styles", [".tou-charging-settings{min-width:0}.tou-charging-summary{overflow-wrap:anywhere;line-height:1.5}@container sax-content (width<=360px){.tou-charging-soc-row>.electricity-target{-webkit-hyphens:auto;hyphens:auto;padding-inline:6px}.tou-charging-settings:lang(de) .tou-charging-soc-row:not(.tou-charging-soc-row--bridge){grid-template-columns:minmax(0,1fr) minmax(0,1.2fr) minmax(0,.9fr)}}"]]]), Mh = { class: "electricity-tariff-view" }, Nh = {
	key: 0,
	class: "electricity-columns status-layout"
}, Ph = {
	key: 0,
	class: "status-caption"
}, Fh = { class: "status-fact" }, Ih = {
	key: 0,
	class: "status-fact electricity-stored-price"
}, Lh = { class: "status-stack" }, Rh = { class: "sax-card electricity-card electricity-price-card" }, zh = { class: "electricity-tariff-bar" }, Bh = { class: "electricity-tariff-bar__row" }, Vh = { class: "electricity-active" }, Hh = ["disabled", "aria-expanded"], Uh = ["aria-busy"], Wh = ["disabled"], Gh = { class: "electricity-sr-only" }, Kh = ["value"], qh = {
	key: 0,
	role: "status"
}, Jh = ["disabled"], Yh = ["disabled"], Xh = {
	key: 1,
	class: "electricity-operation-status",
	role: "status",
	"aria-live": "polite"
}, Zh = {
	key: 2,
	role: "alert",
	class: "electricity-error"
}, Qh = ["disabled"], $h = {
	key: 4,
	role: "status"
}, eg = {
	key: 5,
	role: "status"
}, tg = {
	key: 6,
	role: "status"
}, ng = {
	key: 7,
	role: "status"
}, rg = ["aria-busy"], ig = { class: "card-heading" }, ag = ["disabled", "aria-expanded"], og = ["disabled"], sg = {
	key: 0,
	class: "electricity-price-summary electricity-summary-rows"
}, cg = ["aria-busy"], lg = ["id"], ug = ["disabled"], dg = { class: "electricity-muted" }, fg = { class: "electricity-fields" }, pg = ["aria-invalid", "aria-describedby"], mg = { class: "electricity-muted" }, hg = { class: "electricity-muted" }, gg = { class: "electricity-fields" }, _g = { class: "electricity-muted" }, vg = {
	key: 0,
	class: "electricity-muted electricity-additional-settings"
}, yg = { class: "electricity-price-advanced" }, bg = { class: "electricity-fields" }, xg = ["aria-invalid", "aria-describedby"], Sg = ["aria-invalid", "aria-describedby"], Cg = ["value"], wg = { class: "electricity-muted" }, Tg = { class: "electricity-muted" }, Eg = { class: "electricity-fields" }, Dg = ["aria-invalid", "aria-describedby"], Og = { class: "electricity-muted" }, kg = ["disabled"], Ag = ["disabled"], jg = ["href"], Mg = {
	key: 1,
	class: "sax-card electricity-card"
}, Ng = { class: "electricity-price-details" }, Pg = ["aria-label"], Fg = ["aria-pressed", "onClick"], Ig = { class: "electricity-day" }, Lg = { key: 0 }, Rg = {
	key: 0,
	class: "electricity-footnote"
}, zg = {
	key: 2,
	class: "electricity-charging status-layout"
}, Bg = {
	key: 0,
	class: "rule-confirmed"
}, Vg = ["aria-busy"], Hg = [
	"aria-label",
	"indeterminate",
	"checked",
	"aria-describedby",
	"disabled"
], Ug = {
	id: "electricity-master-status",
	class: "electricity-master-status",
	role: "status",
	"aria-live": "polite"
}, Wg = {
	key: 0,
	id: "electricity-activation-error",
	class: "electricity-error",
	role: "alert"
}, Gg = ["disabled"], Kg = {
	key: 2,
	class: "electricity-muted"
}, qg = {
	key: 3,
	class: "electricity-muted"
}, Jg = {
	key: 4,
	class: "electricity-muted"
}, Yg = {
	key: 5,
	class: "electricity-charge-status"
}, Xg = {
	class: "status-message electricity-dynamic-status",
	role: "status"
}, Zg = {
	key: 1,
	class: "electricity-planned-pv"
}, Qg = {
	key: 1,
	class: "sax-card electricity-card"
}, $g = { class: "card-heading" }, e_ = {
	disabled: "",
	type: "button"
}, t_ = {
	key: 2,
	role: "status"
}, n_ = { class: "status-stack" }, r_ = {
	key: 0,
	class: "sax-card electricity-card electricity-rules"
}, i_ = { class: "card-heading" }, a_ = {
	key: 0,
	class: "rule-draft-tag"
}, o_ = [
	"disabled",
	"aria-busy",
	"aria-expanded"
], s_ = ["disabled"], c_ = {
	key: 2,
	class: "electricity-charging-feedback"
}, l_ = {
	key: 0,
	class: "electricity-error",
	role: "alert"
}, u_ = {
	key: 1,
	role: "status",
	"aria-live": "polite"
}, d_ = {
	key: 3,
	class: "electricity-charging-editor"
}, f_ = ["disabled"], p_ = ["disabled"], m_ = {
	key: 0,
	role: "status",
	"aria-live": "polite"
}, h_ = {
	key: 4,
	class: "electricity-summary-rows electricity-pv-summary"
}, g_ = {
	key: 1,
	class: "electricity-active"
}, __ = ["href"], v_ = ["href"], y_ = /*#__PURE__*/ To(/* @__PURE__ */ V({
	__name: "ElectricityTariffView",
	props: {
		hass: { type: Object },
		chargingOnly: { type: Boolean },
		basePath: { type: String }
	},
	emits: ["navigate"],
	setup(e) {
		let t = e, n = X(() => `${t.basePath ?? "/sax-power-vue"}/stromtarif`), r = Fn(xs), i = Sd(r), a = X(() => (t.basePath ?? "/sax-power-vue") + "/netzdienliches-laden"), o = X(() => (t.basePath ?? "/sax-power-vue") + "/verbrauchsprognose"), s = X(() => (t.basePath ?? "/sax-power-vue") + "/tarifvergleich"), c = X(() => r?.language.value === "de"), l = X(() => c.value ? {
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
		}), u = /* @__PURE__ */ R(null);
		B(() => r?.tariff.value, (e) => {
			e && (u.value = e);
		}, { immediate: !0 });
		let d = X(() => r?.tariff.value ?? u.value), f = X(() => d.value?.tariff_type), p = X(() => d.value?.fixed_time_charging?.enabled === !0), m = X(() => f.value === "time_of_use" && d.value?.all_low_tariffs_enabled === !0), h = X(() => f.value === "time_of_use" || f.value === "dynamic"), g = X(() => r?.connected.value === !0 && r.ready.value), _ = X(() => d.value?.can_configure === !0 && g.value), v = X(() => f.value === "dynamic" ? l.value.dynamic : f.value === "time_of_use" ? l.value.tou : l.value.unset), y = X(() => r?.entity("switch", f.value === "dynamic" ? "price_charge_enabled" : "timed_charge_enabled")), b = X(() => {
			if (!g.value || !r?.tariff.value) return null;
			let e = r.tariff.value.automation_enabled;
			if (e !== void 0) return e;
			let t = y.value?.available && y.value.state?.state;
			return t === "on" || t !== "off" && null;
		}), x = /* @__PURE__ */ R(null), S = /* @__PURE__ */ R(!1), C = /* @__PURE__ */ R("today"), w = /* @__PURE__ */ R(null), T = /* @__PURE__ */ R(null), E = /* @__PURE__ */ R(null), D = Kn(), O = /* @__PURE__ */ R(!1), k = /* @__PURE__ */ R(!1), A = /* @__PURE__ */ R(null), j = /* @__PURE__ */ R(null), ee = /* @__PURE__ */ R(!1), M = /* @__PURE__ */ R(!1), N = /* @__PURE__ */ R(!1), te = /* @__PURE__ */ R("time_of_use"), ne = /* @__PURE__ */ R(""), P = /* @__PURE__ */ R(!1), re = /* @__PURE__ */ R(!1), F = /* @__PURE__ */ R(!1), ie = /* @__PURE__ */ R({
			feed_in_price_ct_kwh: null,
			price_sensor: null,
			price_attribute: null,
			price_unit: "auto",
			pv_sensor: null,
			pv_factor: 100
		}), ae = /* @__PURE__ */ R(""), oe = /* @__PURE__ */ R(""), se = /* @__PURE__ */ R(""), ce = /* @__PURE__ */ R(), le = /* @__PURE__ */ R(), I = /* @__PURE__ */ R(), ue = /* @__PURE__ */ R(), de = /* @__PURE__ */ R(!1), fe = !1, pe = 0, me = 0;
		lr(() => {
			fe = !0, pe++, window.clearInterval(ze);
		});
		let he = X(() => P.value || re.value || F.value), ge = X(() => !t.chargingOnly), _e = X(() => P.value || re.value || N.value || j.value !== null), ve = X(() => hs(g.value ? x.value?.current_price_ct_kwh : null, t.hass, 2)), ye = X(() => x.value ? gs(`${x.value.date}T12:00:00Z`, t.hass, {
			dateStyle: "medium",
			timeZone: "UTC"
		}) : null), be = X(() => {
			let e = f.value === "dynamic" ? d.value?.profiles?.dynamic.price_sensor : r?.entity("sensor", "economics_current_import_price")?.metadata.entity_id;
			return e ? t.hass?.states[e] : void 0;
		}), xe = X(() => r?.entity("sensor", "price_charge_status_text")), Se = X(() => xe.value?.available ? xe.value.state?.state : null), Ce = X(() => {
			let e = r?.entity("select", "price_charge_strategy");
			return e?.available ? e.state?.state : null;
		}), we = X(() => {
			let e = c.value;
			if (Ce.value === "off") return e ? "Als Ladeweise ist „Keine automatische Ladung“ ausgewählt." : "The charging method is set to “No automatic charging”.";
			switch (Se.value) {
				case "Aus":
				case "Ladeplanung wird aktualisiert": return Se.value === "Aus" && ![
					"smart",
					"relative",
					"absolute"
				].includes(Ce.value ?? "") ? null : e ? "Warte auf den aktuellen Ladeplan." : "Waiting for the current charging plan.";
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
		}), Te = X(() => we.value !== null && Ce.value !== "off" && Se.value !== "Aus" && Se.value !== "Ladeplanung wird aktualisiert"), Ee = X(() => {
			let e = xe.value, n = e?.state?.attributes, r = d.value?.profiles?.dynamic.pv_sensor;
			if (!e?.available || !r || n?.pv_prognose_sensor !== r) return null;
			let i = Q(n.pv_prognose_kwh);
			return i !== null && i >= 0 ? hs(i, t.hass, 1) : null;
		}), De = Array.from({ length: 12 }, (e, t) => `timed_charge_month_${t + 1}`), Oe = X(() => {
			let e = !p.value && !m.value && r?.entity("switch", "bridge_charge_enabled")?.state?.state === "on";
			return (f.value === "dynamic" ? [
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
				...De.map((e) => ["switch", e])
			]).map(([e, t]) => r?.entity(e, t)).filter((e) => e && (e.pending || e.error));
		}), ke = X(() => {
			let e = d.value?.profiles?.dynamic;
			return e ? [
				e.price_attribute ? `${l.value.attribute}: ${e.price_attribute}` : "",
				e.price_unit === "auto" ? "" : `${l.value.unit}: ${l.value.units[e.price_unit]}`,
				e.pv_factor === 100 ? "" : `${l.value.pvFactor}: ${e.pv_factor}`
			].filter(Boolean).join(" · ") : "";
		}), Ae = X(() => {
			let e = d.value?.profiles?.dynamic.price_sensor;
			return e ? t.hass?.states[e]?.attributes.friendly_name ?? e : l.value.unset;
		}), je = X(() => hs(f.value === "dynamic" ? d.value?.profiles?.dynamic.feed_in_price_ct_kwh : d.value?.feed_in_price_ct_kwh, t.hass, 2)), Me = X(() => {
			let e = x.value?.current_price_ct_kwh;
			return ve.value !== null && f.value === "time_of_use" && e != null && d.value?.base_price_ct_kwh === e && !d.value.windows.some((t) => t.price_ct_kwh === e);
		}), Ne = X(() => {
			let e = i.current.value;
			return e && e.import_ct_kwh === x.value?.current_price_ct_kwh ? hs(e.stored_ct_kwh, t.hass, 2) : null;
		}), Pe = X(() => {
			let e = f.value === "dynamic" ? d.value?.profiles?.dynamic.pv_sensor : d.value?.profiles?.time_of_use.pv_sensor;
			if (!e) return l.value.noPv;
			if (!r?.connected.value) return l.value.pvReadError;
			let t = r?.entity("sensor", "charging_pv_forecast");
			return t?.state?.attributes.source_entity_id === e ? t.available ? t.displayValue : t.state?.attributes.reading_status === "error" ? l.value.pvReadError : l.value.pvWaiting : l.value.pvWaiting;
		});
		function Fe(e) {
			E.value && e.target.getAttribute("name") === `dynamic_${E.value}` && (E.value = null, w.value = null);
		}
		function Ie(e, t) {
			w.value = t, P.value && (E.value = e, yn(() => {
				if (fe) return;
				let t = ce.value?.querySelector(`[name="dynamic_${e}"]`), n = t?.closest("details");
				n && (n.open = !0), t?.focus();
			}));
		}
		function Le(e, t = null) {
			if (fe) return;
			T.value = t;
			let n = e && typeof e == "object" && "code" in e ? String(e.code) : "failed";
			O.value = n === "conflict", E.value = null;
			let r = {
				price_sensor_not_configured: ["price_sensor", l.value.missingPriceSensor],
				price_sensor_missing: ["price_sensor", l.value.priceSensorMissing],
				price_unit_unsupported: ["price_unit", l.value.unsupportedPriceUnit],
				pv_sensor_missing: ["pv_sensor", l.value.pvSensorMissing],
				invalid_price_attribute: ["price_attribute", l.value.invalidAttribute],
				invalid_feed_in_price: ["feed", ae.value.trim() ? l.value.invalidFeed : l.value.missingFeed],
				invalid_pv_factor: ["pv_factor", l.value.invalidPvFactor]
			}[n];
			if (r) {
				Ie(...r);
				return;
			}
			w.value = n === "bridge_pv_start_required" ? l.value.bridgePvRequired : n === "conflict" ? l.value.conflict : n === "forbidden" ? l.value.readonly : n === "disconnected" ? l.value.disconnected : n === "invalid_tariff" || n === "invalid_format" ? l.value.invalid : l.value.failed;
		}
		async function Re() {
			let e = ++pe;
			if (!r || !g.value || !h.value || !ge.value) {
				x.value = null, S.value = !1;
				return;
			}
			let t = f.value, n = d.value?.revision, i = C.value, a = Date.now(), o = (e) => e.tariff_type === t && e.revision === n && e.day === i;
			x.value && (!o(x.value) || a >= me) && (x.value = null), S.value = !0;
			try {
				let s = await r.loadTariffSeries(i);
				if (!fe && e === pe && f.value === t && d.value?.revision === n && C.value === i) {
					let e = i === "today" ? s.end : s.start;
					me = a + (Date.parse(e) - Date.parse(s.now)), x.value = o(s) && Date.now() < me ? s : null;
				}
			} catch {
				!fe && e === pe && (x.value = null);
			} finally {
				!fe && e === pe && (S.value = !1);
			}
		}
		B([
			() => t.hass?.connection,
			be,
			g,
			f,
			() => d.value?.revision,
			C,
			ge
		], ([e, t], [n, r]) => {
			let i = f.value === "dynamic" && (!t?.state || t.state === "unknown" || t.state === "unavailable");
			(e !== n || !t && r || i) && (x.value = null), Re();
		}, { immediate: !0 }), B(f, (e, t) => {
			t && e !== t && he.value && (P.value = !1, re.value = !1, F.value = !1, w.value = null, E.value = null, O.value = !1, M.value = !0), C.value = "today", x.value = null;
		}), B(g, (e) => {
			e && r?.loadTariff().catch(Le);
		}, { immediate: !0 });
		let ze = window.setInterval(() => {
			g.value && (Re(), k.value || r?.loadTariff().catch(() => {}));
		}, 6e4), Be = X(() => {
			let e = d.value?.profiles?.[te.value];
			return !e || e.feed_in_price_ct_kwh === null ? !0 : "price_sensor" in e ? !e.price_sensor : e.base_price_ct_kwh === null;
		});
		function Ve() {
			M.value = !1, te.value = f.value === "dynamic" ? "dynamic" : "time_of_use", ne.value = d.value?.revision ?? "", N.value = !0, w.value = null, ee.value = !1;
		}
		async function He() {
			if (r && _.value && !k.value) {
				k.value = !0, j.value = "applying", w.value = null;
				try {
					await r.configureTariff({
						revision: ne.value,
						tariff_type: te.value,
						...Be.value ? { automation_enabled: !1 } : {}
					}), fe || (N.value = !1, ee.value = !0);
				} catch (e) {
					Le(e);
				} finally {
					j.value = null, k.value = !1;
				}
			}
		}
		async function Ue(e) {
			let t = e.target, n = t.checked;
			if (t.checked = b.value === !0, r && _.value && h.value && !k.value) {
				k.value = !0, A.value = n, w.value = null, ee.value = !1;
				try {
					await r.configureTariff({
						revision: d.value.revision,
						tariff_type: f.value,
						automation_enabled: n
					});
				} catch (e) {
					Le(e, "activation");
				} finally {
					A.value = null, k.value = !1;
				}
			}
		}
		async function We() {
			if (M.value = !1, r && !k.value) {
				k.value = !0, j.value = "loading", w.value = null, E.value = null, ee.value = !1;
				try {
					let e = await r.loadTariff();
					if (fe) return;
					if (!e.can_configure || e.tariff_type !== "dynamic" || !e.profiles) throw { code: "forbidden" };
					ie.value = { ...e.profiles.dynamic }, ae.value = ie.value.feed_in_price_ct_kwh === null ? "" : String(ie.value.feed_in_price_ct_kwh).replace(".", c.value ? "," : "."), oe.value = String(ie.value.pv_factor), se.value = e.revision, P.value = !0, O.value = !1;
				} catch (e) {
					Le(e);
				} finally {
					j.value = null, k.value = !1, await yn(), ce.value?.querySelector("select,input")?.focus();
				}
			}
		}
		function Ge() {
			P.value = !1, w.value = null, E.value = null, O.value = !1, yn(() => le.value?.focus());
		}
		async function Ke() {
			if (!r || k.value || O.value) return;
			if (E.value = null, !ie.value.price_sensor) {
				Ie("price_sensor", l.value.missingPriceSensor);
				return;
			}
			if (!ae.value.trim()) {
				Ie("feed", l.value.missingFeed);
				return;
			}
			let e = /^\d+(?:[.,]\d{1,2})?$/.test(ae.value.trim()) ? Number(ae.value.trim().replace(",", ".")) : NaN;
			if (!Number.isFinite(e) || e < 0 || e > 200) {
				Ie("feed", l.value.invalidFeed);
				return;
			}
			let t = Number(oe.value);
			if (String(oe.value).trim() === "" || !Number.isInteger(t) || t < 0 || t > 100) {
				Ie("pv_factor", l.value.invalidPvFactor);
				return;
			}
			k.value = !0, j.value = "saving", w.value = null;
			try {
				await r.configureTariff({
					revision: se.value,
					tariff_type: "dynamic",
					profile: {
						...ie.value,
						price_attribute: ie.value.price_attribute?.trim() || null,
						feed_in_price_ct_kwh: e,
						pv_factor: t
					}
				}), fe || (Ge(), ee.value = !0);
			} catch (e) {
				Le(e);
			} finally {
				j.value = null, k.value = !1;
			}
		}
		async function qe() {
			if (r && !k.value) {
				k.value = !0, j.value = "loading";
				try {
					await r.loadTariff(), fe || (P.value = !1, N.value = !1, w.value = null, E.value = null, O.value = !1);
				} catch (e) {
					Le(e);
				} finally {
					j.value = null, k.value = !1;
				}
			}
		}
		function Je() {
			F.value = !1, yn(() => I.value?.focus());
		}
		function Ye() {
			de.value || ue.value?.pending || ue.value?.reset() !== !1 && Je();
		}
		async function Xe() {
			if (de.value || ue.value?.pending) return;
			let e = ue.value;
			if (e) {
				de.value = !0;
				try {
					await e.submit() && Je();
				} finally {
					de.value = !1;
				}
			}
		}
		return (t, i) => (W(), G("div", Mh, [
			ge.value || _e.value ? Mn((W(), G("div", Nh, [h.value ? (W(), xi(Vu, {
				key: 0,
				icon: "tariff",
				title: c.value ? "Strompreis jetzt" : "Electricity price now"
			}, {
				facts: jn(() => [K("div", Fh, [K("span", null, L(l.value.feed), 1), q(Kc, { value: je.value === null ? l.value.unavailable : je.value + " ct/kWh" }, null, 8, ["value"])]), f.value === "time_of_use" && d.value?.storage_charging?.use_efficiency ? (W(), G("div", Ih, [K("span", null, L(c.value ? "Nach Speicherverlusten" : "After storage losses"), 1), q(Kc, { value: Ne.value === null ? l.value.unavailable : Ne.value + " ct/kWh" }, null, 8, ["value"])])) : Y("", !0)]),
				default: jn(() => [q(Kc, {
					class: "status-metric electricity-current-price",
					value: ve.value === null ? l.value.unavailable : ve.value + " ct/kWh"
				}, null, 8, ["value"]), Me.value ? (W(), G("div", Ph, [q(Z, { name: "clock" }), J(L(c.value ? "Standardpreis" : "Standard price"), 1)])) : Y("", !0)]),
				_: 1
			}, 8, ["title"])) : Y("", !0), K("div", Lh, [K("section", Rh, [K("section", zh, [
				K("div", Bh, [K("div", Vh, [
					q(Z, {
						name: "tariff",
						class: "active-tariff-icon"
					}),
					K("span", null, L(l.value.active), 1),
					K("strong", null, L(v.value), 1),
					K("button", {
						type: "button",
						disabled: !_.value || k.value || he.value,
						"aria-expanded": N.value,
						onClick: Ve
					}, L(l.value.change), 9, Hh)
				])]),
				N.value ? (W(), G("form", {
					key: 0,
					class: "electricity-choice",
					"aria-busy": j.value === "applying",
					onSubmit: fo(He, ["prevent"])
				}, [
					K("fieldset", { disabled: k.value || !g.value }, [K("legend", Gh, L(l.value.active), 1), (W(), G(U, null, H(["time_of_use", "dynamic"], (e) => K("label", { key: e }, [Mn(K("input", {
						"onUpdate:modelValue": i[0] ||= (e) => te.value = e,
						type: "radio",
						name: "electricity-tariff",
						value: e
					}, null, 8, Kh), [[ro, te.value]]), K("span", null, [K("strong", null, L(e === "time_of_use" ? l.value.tou : l.value.dynamic), 1), K("small", null, L(e === "time_of_use" ? l.value.touHint : l.value.dynamicHint), 1)])])), 64))], 8, Wh),
					K("p", null, L(l.value.chooseHint), 1),
					Be.value ? (W(), G("p", qh, L(l.value.incomplete), 1)) : Y("", !0),
					q(Zc, { class: "electricity-actions" }, {
						default: jn(() => [K("button", {
							type: "submit",
							disabled: k.value || !g.value || O.value
						}, L(j.value === "applying" ? l.value.applying : l.value.apply), 9, Jh), K("button", {
							type: "button",
							disabled: k.value,
							onClick: i[1] ||= (e) => {
								N.value = !1, w.value = null;
							}
						}, L(l.value.cancel), 9, Yh)]),
						_: 1
					})
				], 40, Uh)) : Y("", !0),
				j.value ? (W(), G("p", Xh, L(l.value[j.value]), 1)) : Y("", !0),
				w.value && !E.value && T.value !== "activation" ? (W(), G("p", Zh, L(w.value), 1)) : Y("", !0),
				O.value && T.value !== "activation" ? (W(), G("button", {
					key: 3,
					type: "button",
					disabled: k.value || !g.value,
					onClick: qe
				}, L(l.value.reload), 9, Qh)) : Y("", !0),
				ee.value ? (W(), G("p", $h, L(l.value.saved), 1)) : Y("", !0),
				F.value || A.value !== null ? (W(), G("p", eg, L(c.value ? "Unter „Laden“ ist noch eine Änderung offen." : "There is a pending change under Charging."), 1)) : Y("", !0),
				M.value ? (W(), G("p", tg, L(l.value.tariffChanged), 1)) : Y("", !0),
				!d.value && !w.value ? (W(), G("p", ng, L(l.value.loading), 1)) : Y("", !0)
			]), h.value ? (W(), G(U, { key: 0 }, [f.value === "time_of_use" ? (W(), xi(yp, {
				key: 0,
				hass: e.hass,
				compact: "",
				blocked: F.value || A.value !== null,
				"current-cents": ve.value === null ? null : x.value?.current_price_ct_kwh,
				"standard-price": Me.value,
				onEditing: i[2] ||= (e) => re.value = e,
				onSaved: Re
			}, null, 8, [
				"hass",
				"blocked",
				"current-cents",
				"standard-price"
			])) : f.value === "dynamic" ? (W(), G("section", {
				key: 1,
				class: "electricity-card electricity-prices",
				"aria-busy": j.value === "loading" || j.value === "saving"
			}, [
				K("header", null, [K("div", null, [K("h2", ig, [q(Z, {
					name: "tariff",
					badge: ""
				}), J(L(l.value.prices), 1)])]), q(Zc, null, {
					default: jn(() => [K("button", {
						ref_key: "priceButton",
						ref: le,
						type: "button",
						disabled: k.value || !_.value || N.value || F.value || A.value !== null || P.value && (!g.value || O.value),
						"aria-expanded": P.value,
						onClick: i[3] ||= (e) => P.value ? Ke() : We()
					}, L(j.value === "loading" ? l.value.loading : j.value === "saving" ? l.value.saving : P.value ? l.value.save : l.value.edit), 9, ag), P.value ? (W(), G("button", {
						key: 0,
						type: "button",
						disabled: k.value,
						onClick: Ge
					}, L(l.value.cancel), 9, og)) : Y("", !0)]),
					_: 1
				})]),
				P.value ? Y("", !0) : (W(), G("dl", sg, [K("div", null, [K("dt", null, L(l.value.sourceSummary), 1), K("dd", null, L(Ae.value), 1)])])),
				P.value ? (W(), G("form", {
					key: 1,
					ref_key: "pricesEditor",
					ref: ce,
					class: "electricity-price-editor",
					"aria-busy": j.value === "saving",
					novalidate: "",
					onInput: Fe,
					onChange: Fe,
					onSubmit: fo(Ke, ["prevent"])
				}, [
					w.value && E.value ? (W(), G("p", {
						key: 0,
						id: z(D),
						role: "alert",
						class: "electricity-error"
					}, L(w.value), 9, lg)) : Y("", !0),
					K("fieldset", { disabled: k.value || !g.value }, [
						K("p", dg, L(l.value.priceHint), 1),
						K("div", fg, [q(Ql, {
							modelValue: ie.value.price_sensor,
							"onUpdate:modelValue": i[4] ||= (e) => ie.value.price_sensor = e,
							hass: e.hass,
							label: l.value.source,
							name: "dynamic_price_sensor",
							invalid: E.value === "price_sensor",
							"described-by": E.value === "price_sensor" ? z(D) : void 0
						}, null, 8, [
							"modelValue",
							"hass",
							"label",
							"invalid",
							"described-by"
						]), K("label", null, [J(L(l.value.feed) + " (ct/kWh)", 1), Mn(K("input", {
							"onUpdate:modelValue": i[5] ||= (e) => ae.value = e,
							type: "text",
							inputmode: "decimal",
							name: "dynamic_feed",
							autocomplete: "off",
							required: "",
							"aria-invalid": E.value === "feed" || void 0,
							"aria-describedby": E.value === "feed" ? z(D) : void 0
						}, null, 8, pg), [[eo, ae.value]])])]),
						K("p", mg, L(l.value.sourceHint), 1),
						K("p", hg, L(l.value.feedHint), 1),
						K("div", gg, [q(Ql, {
							modelValue: ie.value.pv_sensor,
							"onUpdate:modelValue": i[6] ||= (e) => ie.value.pv_sensor = e,
							hass: e.hass,
							label: l.value.pv,
							name: "dynamic_pv_sensor",
							invalid: E.value === "pv_sensor",
							"described-by": E.value === "pv_sensor" ? z(D) : void 0
						}, null, 8, [
							"modelValue",
							"hass",
							"label",
							"invalid",
							"described-by"
						])]),
						K("p", _g, L(l.value.pvHint), 1),
						ke.value ? (W(), G("p", vg, L(l.value.customSettings) + ": " + L(ke.value), 1)) : Y("", !0),
						K("details", yg, [
							K("summary", null, L(l.value.advanced), 1),
							K("h3", null, L(l.value.sourceSettings), 1),
							K("div", bg, [K("label", null, [J(L(l.value.attribute), 1), Mn(K("input", {
								"onUpdate:modelValue": i[7] ||= (e) => ie.value.price_attribute = e,
								name: "dynamic_price_attribute",
								type: "text",
								autocomplete: "off",
								"aria-invalid": E.value === "price_attribute" || void 0,
								"aria-describedby": E.value === "price_attribute" ? z(D) : void 0
							}, null, 8, xg), [[eo, ie.value.price_attribute]])]), K("label", null, [J(L(l.value.unit), 1), Mn(K("select", {
								"onUpdate:modelValue": i[8] ||= (e) => ie.value.price_unit = e,
								name: "dynamic_price_unit",
								"aria-invalid": E.value === "price_unit" || void 0,
								"aria-describedby": E.value === "price_unit" ? z(D) : void 0
							}, [(W(!0), G(U, null, H(l.value.units, (e, t) => (W(), G("option", {
								key: t,
								value: t
							}, L(e), 9, Cg))), 128))], 8, Sg), [[io, ie.value.price_unit]])])]),
							K("p", wg, L(l.value.attributeHint), 1),
							K("p", Tg, L(l.value.unitHint), 1),
							K("div", Eg, [K("label", null, [J(L(l.value.pvFactor), 1), Mn(K("input", {
								"onUpdate:modelValue": i[9] ||= (e) => oe.value = e,
								name: "dynamic_pv_factor",
								type: "number",
								min: "0",
								max: "100",
								step: "1",
								"aria-invalid": E.value === "pv_factor" || void 0,
								"aria-describedby": E.value === "pv_factor" ? z(D) : void 0
							}, null, 8, Dg), [[eo, oe.value]])])]),
							K("p", Og, L(l.value.pvFactorHint), 1)
						])
					], 8, ug),
					q(Zc, { class: "electricity-actions" }, {
						default: jn(() => [K("button", {
							type: "submit",
							disabled: k.value || !g.value || O.value
						}, L(j.value === "saving" ? l.value.saving : l.value.save), 9, kg), K("button", {
							type: "button",
							disabled: k.value,
							onClick: Ge
						}, L(l.value.cancel), 9, Ag)]),
						_: 1
					})
				], 40, cg)) : Y("", !0)
			], 8, rg)) : Y("", !0)], 64)) : Y("", !0)]), K("a", {
				class: "status-link sax-card",
				href: s.value,
				onClick: i[10] ||= (e) => t.$emit("navigate", e, s.value)
			}, [
				q(Z, {
					name: "tariff",
					badge: ""
				}),
				K("span", null, L(c.value ? "Tarifvergleich" : "Tariff comparison"), 1),
				q(Z, { name: "next" })
			], 8, jg)])], 512)), [[ma, ge.value]]) : Y("", !0),
			h.value && ge.value ? (W(), G("section", Mg, [K("details", Ng, [
				K("summary", null, L(l.value.chart), 1),
				f.value === "dynamic" ? (W(), G("div", {
					key: 0,
					class: "electricity-days",
					"aria-label": l.value.price
				}, [(W(), G(U, null, H(["today", "tomorrow"], (e) => K("button", {
					key: e,
					type: "button",
					"aria-pressed": C.value === e,
					onClick: (t) => C.value = e
				}, L(e === "today" ? l.value.today : l.value.tomorrow), 9, Fg)), 64))], 8, Pg)) : Y("", !0),
				K("p", Ig, [J(L(C.value === "today" ? l.value.today : l.value.tomorrow), 1), ye.value ? (W(), G("span", Lg, " · " + L(ye.value), 1)) : Y("", !0)]),
				q(Ip, {
					series: x.value,
					hass: e.hass,
					loading: S.value
				}, null, 8, [
					"series",
					"hass",
					"loading"
				])
			]), !P.value && !re.value ? (W(), G("p", Rg, L(l.value.gross), 1)) : Y("", !0)])) : Y("", !0),
			e.chargingOnly || F.value || A.value !== null ? Mn((W(), G("div", zg, [h.value ? (W(), xi(Yd, {
				key: 0,
				hass: e.hass,
				automatic: b.value,
				title: l.value.charging,
				details: l.value.details,
				dynamic: b.value === !0 && f.value === "dynamic" && !p.value
			}, {
				control: jn(() => [F.value ? (W(), G("span", Bg, L(c.value ? "Gespeichert" : "Saved") + " · " + L(b.value === null ? "—" : b.value ? c.value ? "Automatik ein" : "Automatic on" : c.value ? "Automatik aus" : "Automatic off"), 1)) : Y("", !0), Mn(K("label", {
					class: "electricity-master status-switch",
					"aria-busy": A.value !== null
				}, [J(L(c.value ? "Automatik" : "Automatic"), 1), K("input", {
					"aria-label": l.value.automatic,
					indeterminate: b.value === null,
					type: "checkbox",
					role: "switch",
					checked: b.value === !0,
					"aria-describedby": w.value && T.value === "activation" ? "electricity-master-status electricity-activation-error" : "electricity-master-status",
					disabled: !_.value || k.value || b.value === null || N.value || he.value,
					onChange: Ue
				}, null, 40, Hg)], 8, Vg), [[ma, !F.value]])]),
				feedback: jn(() => [
					K("p", Ug, L(A.value === null ? "" : A.value ? l.value.turningOn : l.value.turningOff), 1),
					w.value && T.value === "activation" ? (W(), G("p", Wg, L(w.value), 1)) : Y("", !0),
					O.value && T.value === "activation" ? (W(), G("button", {
						key: 1,
						type: "button",
						disabled: k.value || !g.value,
						onClick: qe
					}, L(l.value.reload), 9, Gg)) : Y("", !0),
					g.value ? _.value ? _e.value ? (W(), G("p", Jg, L(c.value ? "Beende zuerst die Bearbeitung unter „Tarif“." : "Finish editing under Tariff first."), 1)) : Y("", !0) : (W(), G("p", qg, L(l.value.readonly), 1)) : (W(), G("p", Kg, L(l.value.disconnected), 1)),
					p.value && b.value ? (W(), G("div", Yg, [q(Rl, {
						domain: "sensor",
						"entity-key": "timed_charge_active_text"
					})])) : Y("", !0)
				]),
				dynamic: jn(() => [
					K("p", Xg, L(we.value ?? (c.value ? "Der aktuelle Ladestatus ist unbekannt." : "The current charging status is unknown.")), 1),
					Te.value && z(r)?.entity("sensor", "price_charge_next_start")?.available ? (W(), xi(Rl, {
						key: 0,
						domain: "sensor",
						"entity-key": "price_charge_next_start"
					})) : Y("", !0),
					Te.value && Ee.value !== null ? (W(), G("p", Zg, [J(L(l.value.plannedPv) + ": ", 1), K("strong", null, L(Ee.value) + " kWh", 1)])) : Y("", !0)
				]),
				_: 1
			}, 8, [
				"hass",
				"automatic",
				"title",
				"details",
				"dynamic"
			])) : d.value ? (W(), G("section", Qg, [
				K("h2", $g, [q(Z, {
					name: "plug",
					badge: ""
				}), J(L(l.value.charging), 1)]),
				K("p", null, L(c.value ? "Wähle unter „Tarif“ zuerst einen zeitvariablen oder dynamischen Stromtarif für die automatische Netzladung." : "Choose a time-of-use or dynamic tariff under Tariff to set up automatic grid charging."), 1),
				K("button", e_, L(l.value.allLowTariffs), 1),
				K("p", null, L(l.value.timeOfUseRequired), 1)
			])) : (W(), G("p", t_, L(w.value || l.value.loading), 1)), K("div", n_, [
				h.value ? (W(), G("section", r_, [
					K("header", null, [K("div", null, [K("h2", i_, [q(Z, {
						name: "plug",
						badge: ""
					}), J(L(F.value ? c.value ? "Laderegel bearbeiten" : "Edit charging rule" : c.value ? "Laderegeln" : "Charging rules"), 1)]), F.value ? (W(), G("span", a_, L(c.value ? "Entwurf" : "Draft") + " · " + L(v.value), 1)) : Y("", !0)]), q(Zc, null, {
						default: jn(() => [K("button", {
							ref_key: "chargingButton",
							ref: I,
							type: "button",
							disabled: N.value || k.value || _e.value || de.value || ue.value?.pending,
							"aria-busy": de.value,
							"aria-expanded": F.value,
							onClick: i[11] ||= (e) => F.value ? Xe() : F.value = !0
						}, L(de.value ? l.value.saving : F.value ? l.value.done : l.value.edit), 9, o_), F.value ? (W(), G("button", {
							key: 0,
							type: "button",
							disabled: de.value || ue.value?.pending,
							onClick: Ye
						}, L(l.value.cancel), 9, s_)) : Y("", !0)]),
						_: 1
					})]),
					f.value === "dynamic" ? (W(), xi(gh, {
						key: 0,
						ref_key: "chargingSettings",
						ref: ue,
						hass: e.hass,
						editing: F.value,
						automatic: b.value,
						onApply: Xe
					}, null, 8, [
						"hass",
						"editing",
						"automatic"
					])) : Y("", !0),
					f.value === "time_of_use" ? (W(), xi(jh, {
						key: 1,
						ref_key: "chargingSettings",
						ref: ue,
						hass: e.hass,
						editing: F.value,
						automatic: b.value,
						onApply: Xe
					}, null, 8, [
						"hass",
						"editing",
						"automatic"
					])) : Y("", !0),
					F.value ? Y("", !0) : (W(), G("div", c_, [(W(!0), G(U, null, H(Oe.value, (e) => (W(), G(U, { key: e?.metadata.entity_id }, [e?.error ? (W(), G("p", l_, L(e.name) + ": " + L(e.error), 1)) : e?.pending ? (W(), G("p", u_, L(e.name) + ": " + L(l.value.entityPending), 1)) : Y("", !0)], 64))), 128))])),
					F.value ? (W(), G("div", d_, [q(Zc, {
						class: "electricity-actions",
						"aria-busy": de.value
					}, {
						default: jn(() => [K("button", {
							type: "button",
							disabled: N.value || de.value || ue.value?.pending,
							onClick: Xe
						}, L(de.value ? l.value.saving : l.value.done), 9, f_), K("button", {
							type: "button",
							disabled: de.value || ue.value?.pending,
							onClick: Ye
						}, L(l.value.cancel), 9, p_)]),
						_: 1
					}, 8, ["aria-busy"]), de.value ? (W(), G("p", m_, L(l.value.entityPending), 1)) : Y("", !0)])) : Y("", !0),
					p.value ? Y("", !0) : (W(), G("dl", h_, [K("div", null, [K("dt", null, L(l.value.pvSummary), 1), K("dd", null, L(Pe.value), 1)])]))
				])) : (W(), G("div", g_, [K("a", {
					class: "section-link",
					href: n.value,
					onClick: i[12] ||= (e) => t.$emit("navigate", e, n.value)
				}, [J(L(c.value ? "Zum Stromtarif" : "View tariff"), 1), q(Z, { name: "next" })], 8, __)])),
				K("a", {
					class: "status-link sax-card electricity-consumption",
					href: o.value,
					onClick: i[13] ||= (e) => t.$emit("navigate", e, o.value)
				}, [
					q(Z, {
						name: "chart",
						badge: ""
					}),
					K("span", null, L(c.value ? "Verbrauchsprognose" : "Consumption forecast"), 1),
					q(Z, { name: "next" })
				], 8, v_),
				q(yd, {
					href: a.value,
					onClick: i[14] ||= (e) => t.$emit("navigate", e, a.value)
				}, null, 8, ["href"])
			])], 512)), [[ma, e.chargingOnly]]) : Y("", !0)
		]));
	}
}), [["styles", [".active-tariff-icon{color:var(--sax-muted)}.electricity-tariff-view{gap:16px;min-width:0;display:grid}.electricity-card{min-width:0;padding:16px 18px}.electricity-card h2{margin:0;font-size:18px}.electricity-card h3{margin:20px 0 10px;font-size:16px}.electricity-card p{margin:10px 0 0;line-height:1.6}.electricity-card button{font:inherit;cursor:pointer;border:1px solid var(--divider-color,#ddd);min-height:44px;color:var(--primary-color,#03a9f4);background:0 0;border-radius:7px;padding:8px 12px}.electricity-card button:disabled{opacity:.5;cursor:default}.electricity-card header,.electricity-tariff-bar__row{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;display:flex}.electricity-card header>.editor-actions{white-space:nowrap;flex-shrink:0}.electricity-active{flex-wrap:wrap;align-items:center;gap:10px;display:flex}.electricity-active>span,.electricity-muted{color:var(--secondary-text-color,#666)}.electricity-active>strong{color:var(--primary-color,#03a9f4)}.electricity-master{cursor:pointer;align-items:center;gap:10px;min-height:44px;display:flex}.electricity-master-status:empty{display:none}.electricity-master-status{border-left:3px solid var(--primary-color,#03a9f4);background:var(--secondary-background-color,#f5f5f5);padding:10px 14px;font-weight:500}.electricity-master[aria-busy=true]{cursor:progress}.electricity-choice{border-top:1px solid var(--divider-color,#ddd);margin-top:16px;padding-top:16px}.electricity-choice fieldset{border:0;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;min-width:0;padding:0;display:grid}.electricity-choice fieldset>label{border:1px solid var(--divider-color,#ddd);cursor:pointer;border-radius:8px;gap:12px;padding:14px;display:flex}.electricity-choice input{accent-color:var(--primary-color,#03a9f4);flex-shrink:0;width:20px;height:20px}.electricity-choice strong,.electricity-choice small{display:block}.electricity-choice small{color:var(--secondary-text-color,#666);margin-top:5px;font-size:14px}.electricity-actions{margin-top:16px}.electricity-days{gap:6px;margin-top:12px;display:flex}.electricity-days [aria-pressed=true]{background:var(--secondary-background-color,#eee);border-color:var(--primary-color,#03a9f4)}.electricity-day{margin:20px 0!important}.electricity-error{color:var(--error-color,#db4437)}.electricity-fields{grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin-top:16px;display:grid}.electricity-fields>label{flex-direction:column;gap:6px;min-width:0;font-size:14px;display:flex}.electricity-fields input,.electricity-fields select{width:100%;min-width:0;min-height:44px;font:inherit;color:var(--primary-text-color,#222);background:var(--card-background-color,#fff);border:1px solid var(--divider-color,#ccc);border-radius:6px;padding:10px}.electricity-price-editor fieldset{border:0;min-width:0;margin:0;padding:0}.electricity-price-advanced{border-top:1px solid var(--divider-color,#ddd);margin-top:16px;padding-top:12px}.electricity-price-advanced>summary{cursor:pointer;align-content:center;min-height:44px}.dynamic-charging-editor .charging-number-fields{margin-top:4px}.electricity-price-details>summary{cursor:pointer;align-content:center;min-height:44px;font-size:14px;font-weight:500;display:list-item}.electricity-sr-only{clip-path:inset(50%);width:1px;height:1px;position:absolute;overflow:hidden}@media (max-width:700px){.electricity-tariff-bar__row{flex-direction:column;align-items:flex-start}.electricity-fields,.electricity-choice fieldset{grid-template-columns:minmax(0,1fr)}.electricity-card{padding:16px}.electricity-card header{gap:10px}}.electricity-active{width:100%}.electricity-active>button{margin-left:auto}.electricity-tariff-bar{margin-bottom:14px}.electricity-price-card{container:sax-tariff-prices/inline-size}.electricity-card.electricity-prices{padding:0}.electricity-prices>header,.electricity-rules>header{border-bottom:1px solid var(--divider-color,#ddd);margin-bottom:14px;padding-bottom:12px}.electricity-summary-rows{margin:0}.electricity-summary-rows>div{border-bottom:1px solid var(--divider-color,#ddd);justify-content:space-between;align-items:center;gap:8px 16px;min-height:41px;padding:7px 0;display:flex}.electricity-summary-rows dt{color:var(--secondary-text-color,#666)}.electricity-summary-rows dd{text-align:right;overflow-wrap:anywhere;min-width:0;margin:0}.electricity-target{border-bottom:1px solid var(--sax-border);justify-content:space-between;align-items:center;gap:12px;min-height:41px;display:flex}.electricity-target span{color:var(--sax-muted)}.electricity-target strong{text-align:right;font-weight:550}.electricity-charge-status .entity-value{padding-bottom:10px}.electricity-charging .electricity-summary-rows dd{font-weight:550}.electricity-rules .electricity-summary-rows:last-child>div:last-child{border:0}.electricity-plan .entity-value{margin-top:16px}.electricity-plan .charge-plan{box-shadow:none;background:0 0;border:0;padding:0}.electricity-plan .charge-plan h2,.electricity-plan .charge-plan h3{margin:0}.electricity-plan .charge-plan p{margin:10px 0 0}.electricity-plan .charge-plan__demand{letter-spacing:-.025em;font-size:clamp(20px,5cqw,35px);line-height:1.24;display:block}:is(.electricity-charging:has(.electricity-charging-editor),.electricity-columns:has(.tariff-plan__editor,.electricity-price-editor)){grid-template-columns:minmax(0,1fr)}.status-layout:has(.electricity-charging-editor,.tariff-plan__editor,.electricity-price-editor) .status-card__body{padding-block:14px}.status-layout:has(.electricity-charging-editor,.tariff-plan__editor,.electricity-price-editor) .status-card__art{display:none}.rule-confirmed{color:var(--sax-green);font-size:14px;font-weight:550}.electricity-charging:has(.electricity-charging-editor) .status-card__header{padding-top:10px}.electricity-charging:has(.electricity-charging-editor) .status-card__body{padding-block:3px 16px}.electricity-charging:has(.electricity-charging-editor) .charge-plan .status-message{margin-top:3px;font-size:18px;line-height:1.35}.electricity-charging:has(.electricity-charging-editor) .electricity-dynamic-status{margin-top:3px;font-size:18px;line-height:1.35}.electricity-charging:has(.electricity-charging-editor) .charge-plan:has(.status-message) h3{display:none}.electricity-charging:has(.electricity-charging-editor) .status-card__header h2{min-height:32px}@container sax-content (width<=380px){.electricity-rules .editor-actions>button{padding-inline:8px;font-size:14px}}.tou-charging-rules>summary{cursor:pointer;align-content:center;min-height:44px}.electricity-footnote{color:var(--secondary-text-color,#666);margin:0;font-size:13px}@container sax-tariff-prices (width<=560px){.electricity-fields{grid-template-columns:minmax(0,1fr);gap:10px}}@container sax-content (width<=420px){.electricity-card.electricity-tariff-bar{padding-inline:14px}.electricity-active{grid-template-columns:auto minmax(0,1fr) auto;gap:2px 8px;display:grid}.electricity-active>.active-tariff-icon{grid-row:1/3}.electricity-active>:is(a,button){grid-area:1/3/3}}"]]]), b_ = {
	key: 0,
	class: "year"
}, x_ = ["viewBox", "aria-label"], S_ = ["x", "y"], C_ = [
	"x2",
	"y1",
	"y2"
], w_ = ["x", "y"], T_ = [
	"x2",
	"y1",
	"y2"
], E_ = ["x1", "x2"], D_ = ["x", "y"], O_ = ["x1", "x2"], k_ = [
	"y1",
	"x2",
	"y2",
	"stroke",
	"stroke-dasharray"
], A_ = [
	"cx",
	"cy",
	"fill"
], j_ = {
	key: 1,
	class: "selection"
}, M_ = ["for"], N_ = ["for"], P_ = [
	"id",
	"max",
	"aria-valuetext"
], F_ = ["aria-label"], I_ = {
	viewBox: "0 0 28 12",
	width: "28",
	height: "12",
	"aria-hidden": "true"
}, L_ = ["stroke", "stroke-dasharray"], R_ = 254, z_ = 52, B_ = 26, V_ = 204, H_ = /*#__PURE__*/ To(/* @__PURE__ */ V({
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
		], u = `sax-cost-chart-${Kn()}`, d = /* @__PURE__ */ R(!0), f = /* @__PURE__ */ R(t.annualConsumption), p = X(() => t.reportPeriod ? t.reportPeriod === "first" : d.value), m = X(() => t.reportPeriod ? t.annualConsumption : f.value), h = /* @__PURE__ */ R(), g = /* @__PURE__ */ R(620), _ = X(() => t.reportPeriod ? 680 : g.value), v;
		B(() => t.annualConsumption, (e) => {
			f.value = e;
		}), sr(() => {
			let e = h.value;
			e && !t.reportPeriod && (g.value = Math.max(180, e.clientWidth), !(typeof ResizeObserver > "u") && (v = new ResizeObserver(([e]) => {
				e && (g.value = Math.max(180, Math.round(e.contentRect.width)));
			}), v.observe(e)));
		}), lr(() => v?.disconnect());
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
			return z_ + e / S.value * (y.value - z_);
		}
		function O(e) {
			let { low: t, high: n, scale: r } = w.value;
			return V_ - (e / r - t) / (n - t) * 178;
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
			e.reportPeriod ? Y("", !0) : (W(), G("fieldset", b_, [
				K("legend", null, L(n.value.year), 1),
				K("label", null, [Mn(K("input", {
					"onUpdate:modelValue": r[0] ||= (e) => d.value = e,
					name: u,
					type: "radio",
					value: !0
				}, null, 512), [[ro, d.value]]), J(" " + L(n.value.firstYear), 1)]),
				K("label", null, [Mn(K("input", {
					"onUpdate:modelValue": r[1] ||= (e) => d.value = e,
					name: u,
					type: "radio",
					value: !1
				}, null, 512), [[ro, d.value]]), J(" " + L(n.value.laterYears), 1)])
			])),
			(W(), G("svg", {
				viewBox: `0 0 ${_.value} ${R_}`,
				role: "img",
				"aria-label": n.value.title
			}, [
				K("text", {
					x: z_,
					y: "14"
				}, L(n.value.cost), 1),
				K("text", {
					x: (z_ + y.value) / 2,
					y: 247,
					"text-anchor": "middle"
				}, L(n.value.consumption), 9, S_),
				(W(!0), G(U, null, H(E.value, (e, t) => (W(), G("g", { key: t }, [K("line", {
					class: "grid-line",
					x1: z_,
					x2: y.value,
					y1: O(e),
					y2: O(e)
				}, null, 8, C_), K("text", {
					x: 46,
					y: O(e) + 4,
					"text-anchor": "end"
				}, L(b(e)), 9, w_)]))), 128)),
				w.value.low < 0 && w.value.high > 0 ? (W(), G("line", {
					key: 0,
					class: "zero-line",
					x1: z_,
					x2: y.value,
					y1: O(0),
					y2: O(0)
				}, null, 8, T_)) : Y("", !0),
				(W(!0), G(U, null, H(T.value, (e) => (W(), G("g", { key: e }, [K("line", {
					class: "grid-line",
					x1: D(e),
					x2: D(e),
					y1: B_,
					y2: V_
				}, null, 8, E_), K("text", {
					x: D(e),
					y: 222,
					"text-anchor": "middle"
				}, L(b(e)), 9, D_)]))), 128)),
				K("line", {
					class: "cursor-line",
					x1: D(m.value),
					x2: D(m.value),
					y1: B_,
					y2: V_
				}, null, 8, O_),
				(W(!0), G(U, null, H(C.value, ({ tariff: e, start: t, end: n, color: r, dash: i }) => (W(), G("g", { key: e.id }, [K("line", {
					class: "tariff-line",
					x1: z_,
					y1: O(t),
					x2: y.value,
					y2: O(n),
					stroke: r,
					"stroke-dasharray": i
				}, null, 8, k_), K("circle", {
					cx: D(m.value),
					cy: O(x(e, m.value)),
					r: "3.5",
					fill: r
				}, null, 8, A_)]))), 128))
			], 8, x_)),
			e.reportPeriod ? Y("", !0) : (W(), G("div", j_, [
				K("label", { for: `${u}-consumption` }, L(n.value.selection), 9, M_),
				K("output", { for: `${u}-consumption` }, L(i.value.format(m.value)) + " kWh", 9, N_),
				Mn(K("input", {
					id: `${u}-consumption`,
					"onUpdate:modelValue": r[2] ||= (e) => f.value = e,
					type: "range",
					min: "0",
					max: S.value,
					step: "any",
					"aria-valuetext": `${i.value.format(m.value)} kWh`
				}, null, 8, P_), [[
					eo,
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
				(W(), G("svg", I_, [K("line", {
					class: "tariff-line",
					x1: "1",
					y1: "6",
					x2: "27",
					y2: "6",
					stroke: t,
					"stroke-dasharray": n
				}, null, 8, L_)])),
				K("span", null, L(e.name), 1),
				K("strong", null, L(k(e)), 1)
			]))), 128))], 8, F_)
		], 512));
	}
}), [["styles", [".cost-chart[data-v-c5c2c9c4]{gap:12px;min-width:0;display:grid}.year[data-v-c5c2c9c4]{border:0;flex-wrap:wrap;column-gap:20px;min-width:0;margin:0;padding:0;display:flex}.year legend[data-v-c5c2c9c4],.selection label[data-v-c5c2c9c4]{padding:0;font-weight:500}.year label[data-v-c5c2c9c4]{cursor:pointer;align-items:center;gap:8px;min-height:44px;display:flex}.year input[data-v-c5c2c9c4]{width:20px;height:20px;margin:0}.cost-chart>svg[data-v-c5c2c9c4]{width:100%;display:block}svg text[data-v-c5c2c9c4]{fill:var(--secondary-text-color,#666);font:inherit;font-size:11px}.grid-line[data-v-c5c2c9c4],.zero-line[data-v-c5c2c9c4],.cursor-line[data-v-c5c2c9c4]{stroke:var(--divider-color,#ddd)}.zero-line[data-v-c5c2c9c4],.cursor-line[data-v-c5c2c9c4]{stroke:var(--secondary-text-color,#666)}.cursor-line[data-v-c5c2c9c4]{stroke-dasharray:3 4}.tariff-line[data-v-c5c2c9c4]{stroke-width:2.5px;stroke-linecap:round;vector-effect:non-scaling-stroke}.selection[data-v-c5c2c9c4]{flex-wrap:wrap;justify-content:space-between;gap:4px 16px;display:flex}.selection input[data-v-c5c2c9c4]{width:100%;min-height:44px;margin:0}.selection output[data-v-c5c2c9c4]{font-variant-numeric:tabular-nums}.selected-costs[data-v-c5c2c9c4]{grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:8px 16px;margin:0;padding:0;list-style:none;display:grid}.selected-costs li[data-v-c5c2c9c4]{border-bottom:1px solid var(--divider-color,#ddd);overflow-wrap:anywhere;grid-template-columns:28px 1fr auto;align-items:center;gap:8px;padding-block:4px;display:grid}.selected-costs strong[data-v-c5c2c9c4]{font-variant-numeric:tabular-nums}"]], ["__scopeId", "data-v-c5c2c9c4"]]), U_ = {
	coefficient: 0n,
	scale: 0
}, W_ = {
	coefficient: 100n,
	scale: 0
};
function G_(e) {
	let t = e.trim();
	return /^(?:[01]?\d|2[0-3])$/.test(t) ? `${t.padStart(2, "0")}:00` : Es(e);
}
function K_(e) {
	let [t, n = "0"] = e.split("e"), [r, i = ""] = t.split(".");
	return {
		coefficient: BigInt(`${r || "0"}${i}`),
		scale: i.length - Number(n)
	};
}
function q_(e, t = !1) {
	let n = e.trim().replace(",", ".");
	return n ? n.length > 1e3 ? {
		value: null,
		error: "outOfRange"
	} : /^-?(?:\d+(?:\.\d+)?|\.\d+)$/.test(n) ? n.startsWith("-") ? {
		value: null,
		error: "negative"
	} : Number.isFinite(Number(n)) ? { value: K_(n) } : {
		value: null,
		error: "outOfRange"
	} : {
		value: null,
		error: "invalidNumber"
	} : t ? { value: U_ } : {
		value: null,
		error: "required"
	};
}
function J_(e) {
	return q_(e).error;
}
function Y_(e, t) {
	let n = Math.max(e.scale, t.scale);
	return {
		coefficient: e.coefficient * 10n ** BigInt(n - e.scale) + t.coefficient * 10n ** BigInt(n - t.scale),
		scale: n
	};
}
function X_(e, t) {
	return Y_(e, {
		coefficient: -t.coefficient,
		scale: t.scale
	});
}
function Z_(e, t) {
	return {
		coefficient: e.coefficient * t.coefficient,
		scale: e.scale + t.scale
	};
}
function Q_(e) {
	return Number(`${e.coefficient}e${-e.scale}`);
}
function $_(e) {
	if (e.scale <= 2) return Q_(e);
	let t = 10n ** BigInt(e.scale - 2), n = e.coefficient < 0n ? -1n : 1n;
	return Q_({
		coefficient: (e.coefficient * n + t / 2n) / t * n,
		scale: 2
	});
}
function ev(e, t) {
	let n = q_(e), r = q_(t.price), i = q_(t.baseFee), a = q_(t.bonus, !0), o = { windowFields: [] };
	n.error && (o.annualConsumption = n.error), r.error && (o.price = r.error), i.error && (o.baseFee = i.error), a.error && (o.bonus = a.error);
	let s = W_, c = U_;
	if (t.type === "time-of-use") {
		t.windows.length === 0 && (o.windows = "missingWindow");
		let e = t.windows.map((e) => {
			let t = {};
			o.windowFields.push(t);
			let n = $(G_(e.start)), r = $(G_(e.end));
			n === null && (t.start = e.start.trim() ? "invalidTime" : "required"), r === null && (t.end = e.end.trim() ? "invalidTime" : "required"), n !== null && n === r && (t.end = "sameTime");
			let i = q_(e.price);
			i.error && (t.price = i.error);
			let a = q_(e.share);
			return a.error ? t.share = a.error : X_(W_, a.value).coefficient < 0n ? t.share = "shareTooHigh" : (s = X_(s, a.value), i.value !== null && (c = Y_(c, Z_(i.value, a.value)))), {
				start: n,
				end: r
			};
		});
		for (let t of Os(e)) o.windowFields[t].start = "overlap", o.windowFields[t].end = "overlap";
		s.coefficient < 0n && (o.windows = "totalShareTooHigh");
	}
	if (n.value === null || r.value === null || i.value === null || a.value === null || o.windows || o.windowFields.some((e) => Object.keys(e).length > 0)) return {
		valid: !1,
		errors: o
	};
	let l = Y_(Z_(r.value, s), c), u = {
		...l,
		scale: l.scale + 4
	}, d = Z_(n.value, u), f = {
		...i.value,
		coefficient: i.value.coefficient * (t.baseFeePeriod === "monthly" ? 12n : 1n)
	}, p = Y_(d, f), m = $_(d), h = $_(f), g = $_(p);
	if (Number.isFinite(m) || (o.price = "outOfRange"), Number.isFinite(h) || (o.baseFee = "outOfRange"), o.price || o.baseFee) return {
		valid: !1,
		errors: o
	};
	if (!Number.isFinite(g)) return o.price = "outOfRange", {
		valid: !1,
		errors: o
	};
	let _ = X_(f, a.value);
	return {
		valid: !0,
		annualEnergyCost: m,
		annualBaseFee: h,
		annualCost: g,
		firstYearCost: $_(Y_(d, _)),
		bonus: $_(a.value),
		standardShare: Q_(s),
		firstYearAtZero: Q_(_),
		standardAtZero: Q_(f),
		annualCostPerKwh: Q_(u),
		costAtConsumption(e, t) {
			if (!Number.isFinite(e) || e < 0) return null;
			let n = $_(Y_(Z_(K_(String(e)), u), t ? _ : f));
			return Number.isFinite(n) ? n : null;
		}
	};
}
//#endregion
//#region src/components/TariffComparisonField.vue?vue&type=script&setup=true&lang.ts
var tv = { class: "field" }, nv = ["for"], rv = [
	"id",
	"inputmode",
	"placeholder",
	"aria-invalid",
	"aria-describedby"
], iv = ["id"], av = /* @__PURE__ */ V({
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
		let t = e, n = wr(e, "modelValue"), r = /* @__PURE__ */ R(!1), i = X(() => t.error && (r.value || n.value.trim()));
		function a(e) {
			let i = e.currentTarget, a = t.time ? G_(i.value) : i.value;
			i.value !== a && (i.value = a), n.value = a, r.value = !0;
		}
		return (t, r) => (W(), G("div", tv, [
			K("label", { for: e.id }, L(e.label), 9, nv),
			Mn(K("input", {
				id: e.id,
				"onUpdate:modelValue": r[0] ||= (e) => n.value = e,
				inputmode: e.time ? "numeric" : "decimal",
				placeholder: e.time ? "HH:MM" : void 0,
				"aria-invalid": i.value ? !0 : void 0,
				"aria-describedby": i.value ? `${e.id}-error` : void 0,
				onChange: a,
				onBlur: a
			}, null, 40, rv), [[eo, n.value]]),
			i.value ? (W(), G("span", {
				key: 0,
				id: `${e.id}-error`,
				class: "error"
			}, L(e.error), 9, iv)) : Y("", !0)
		]));
	}
}), ov = ["lang"], sv = { class: "report-header" }, cv = {
	key: 0,
	class: "report-note"
}, lv = { class: "report-consumption" }, uv = { class: "report-overview" }, dv = { scope: "col" }, fv = { scope: "col" }, pv = { scope: "col" }, mv = { scope: "col" }, hv = { scope: "col" }, gv = { scope: "col" }, _v = { scope: "row" }, vv = { class: "report-total" }, yv = { class: "report-total" }, bv = ["aria-labelledby"], xv = ["id"], Sv = { class: "report-chart" }, Cv = { class: "report-chart" }, wv = ["aria-labelledby"], Tv = ["id"], Ev = ["aria-labelledby"], Dv = ["id"], Ov = { class: "report-fields" }, kv = {
	key: 0,
	class: "report-windows"
}, Av = { scope: "col" }, jv = { scope: "col" }, Mv = { scope: "col" }, Nv = { scope: "col" }, Pv = /* @__PURE__ */ V({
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
			K("header", sv, [K("div", null, [K("h1", null, L(n.value.title), 1), e.incompleteCount ? (W(), G("p", cv, L(n.value.incomplete) + ": " + L(a.value.format(e.incompleteCount)), 1)) : Y("", !0)]), K("dl", lv, [K("dt", null, L(n.value.consumption), 1), K("dd", null, L(a.value.format(e.annualConsumption)) + " kWh", 1)])]),
			K("table", uv, [
				K("caption", null, L(n.value.overview), 1),
				K("thead", null, [K("tr", null, [
					K("th", dv, L(n.value.tariff), 1),
					K("th", fv, L(n.value.energyCost), 1),
					K("th", pv, L(n.value.annualBaseFee), 1),
					K("th", mv, L(n.value.bonus), 1),
					K("th", hv, L(n.value.firstYear), 1),
					K("th", gv, L(n.value.laterYears), 1)
				])]),
				K("tbody", null, [(W(!0), G(U, null, H(e.tariffs, ({ id: e, name: t, result: n }) => (W(), G("tr", { key: e }, [
					K("th", _v, L(t), 1),
					K("td", null, L(o.value.format(n.annualEnergyCost)), 1),
					K("td", null, L(o.value.format(n.annualBaseFee)), 1),
					K("td", null, L(o.value.format(n.bonus ? -n.bonus : 0)), 1),
					K("td", vv, L(o.value.format(n.firstYearCost)), 1),
					K("td", yv, L(o.value.format(n.annualCost)), 1)
				]))), 128))])
			]),
			K("section", {
				class: "report-section",
				"aria-labelledby": `${z(r)}-chart`
			}, [
				K("h2", { id: `${z(r)}-chart` }, L(n.value.costTrends), 9, xv),
				K("div", Sv, [K("h3", null, L(n.value.firstYear), 1), q(H_, {
					"report-period": "first",
					language: e.language,
					"annual-consumption": e.annualConsumption,
					tariffs: s.value
				}, null, 8, [
					"language",
					"annual-consumption",
					"tariffs"
				])]),
				K("div", Cv, [K("h3", null, L(n.value.laterYears), 1), q(H_, {
					"report-period": "later",
					language: e.language,
					"annual-consumption": e.annualConsumption,
					tariffs: s.value
				}, null, 8, [
					"language",
					"annual-consumption",
					"tariffs"
				])])
			], 8, bv),
			K("section", {
				class: "report-section",
				"aria-labelledby": `${z(r)}-details`
			}, [K("h2", { id: `${z(r)}-details` }, L(n.value.details), 9, Tv), (W(!0), G(U, null, H(e.tariffs, ({ id: e, name: t, tariff: i }) => (W(), G("article", {
				key: e,
				class: "report-tariff",
				"aria-labelledby": `${z(r)}-${e}`
			}, [
				K("h3", { id: `${z(r)}-${e}` }, L(t), 9, Dv),
				K("dl", Ov, [
					K("div", null, [K("dt", null, L(n.value.type), 1), K("dd", null, L(i.type === "fixed" ? n.value.fixed : n.value.timeOfUse), 1)]),
					K("div", null, [K("dt", null, L(i.type === "fixed" ? n.value.price : n.value.standardPrice), 1), K("dd", null, L(c(i.price)) + " ct/kWh", 1)]),
					K("div", null, [K("dt", null, L(n.value.baseFee), 1), K("dd", null, L(c(i.baseFee)) + " " + L(i.baseFeePeriod === "monthly" ? n.value.monthly : n.value.yearly), 1)]),
					K("div", null, [K("dt", null, L(n.value.bonus), 1), K("dd", null, L(c(i.bonus)) + " €", 1)])
				]),
				i.type === "time-of-use" ? (W(), G("table", kv, [
					K("caption", null, L(n.value.windows), 1),
					K("thead", null, [K("tr", null, [
						K("th", Av, L(n.value.start), 1),
						K("th", jv, L(n.value.end), 1),
						K("th", Mv, L(n.value.windowPrice), 1),
						K("th", Nv, L(n.value.share), 1)
					])]),
					K("tbody", null, [(W(!0), G(U, null, H(i.windows, (e) => (W(), G("tr", { key: e.start }, [
						K("td", null, L(z(G_)(e.start)), 1),
						K("td", null, L(z(G_)(e.end)), 1),
						K("td", null, L(c(e.price)), 1),
						K("td", null, L(c(e.share)), 1)
					]))), 128))])
				])) : Y("", !0)
			], 8, Ev))), 128))], 8, wv)
		], 8, ov));
	}
}), Fv = "@page{size:A4;margin:12mm 13mm}:root{--lightningcss-light:initial;--lightningcss-dark: ;color-scheme:light}body{margin:0}.tariff-comparison-print-report{--report-text:#14252d;--report-muted:#405760;--report-accent:#15566b;--report-line:#c7d5db;--report-tint:#edf4f7;color:var(--report-text);overflow-wrap:anywhere;-webkit-print-color-adjust:exact;-moz-print-color-adjust:exact;print-color-adjust:exact;background:#fff;font:10pt/1.35 system-ui,sans-serif}.tariff-comparison-print-report h1,.tariff-comparison-print-report h2,.tariff-comparison-print-report h3,.tariff-comparison-print-report p,.tariff-comparison-print-report dl,.tariff-comparison-print-report dd{margin:0}.tariff-comparison-print-report h2,.tariff-comparison-print-report h3{break-after:avoid-page}.tariff-comparison-print-report h1{font-size:24pt;font-weight:700;line-height:1.15}.tariff-comparison-print-report h2,.tariff-comparison-print-report .report-overview caption{color:var(--report-accent);font-size:13pt;font-weight:700}.tariff-comparison-print-report h3{font-size:10.5pt;font-weight:650}.tariff-comparison-print-report .report-header{border-bottom:1pt solid var(--report-accent);break-inside:avoid;justify-content:space-between;align-items:start;gap:6mm;margin-bottom:4mm;padding-bottom:3mm;display:flex}.tariff-comparison-print-report .report-header .report-note{color:var(--report-muted);margin-top:1.5mm;font-size:9pt}.tariff-comparison-print-report .report-consumption{text-align:end}.tariff-comparison-print-report dt{color:var(--report-muted);font-size:8.5pt}.tariff-comparison-print-report .report-consumption dd{color:var(--report-accent);font-size:14pt;font-weight:650}.tariff-comparison-print-report table{border-collapse:collapse;table-layout:fixed;font-variant-numeric:tabular-nums;width:100%}.tariff-comparison-print-report caption{text-align:start;padding-bottom:1.5mm;font-weight:650}.tariff-comparison-print-report thead{background:var(--report-tint);display:table-header-group}.tariff-comparison-print-report tr{break-inside:avoid}.tariff-comparison-print-report th,.tariff-comparison-print-report td{border-bottom:.5pt solid var(--report-line);text-align:end;vertical-align:top;padding:1.5mm 2mm}.tariff-comparison-print-report .report-overview th:first-child{text-align:start;width:22%}.tariff-comparison-print-report .report-overview thead th{font-size:8.5pt}.tariff-comparison-print-report .report-overview th:nth-child(2){width:18%}.tariff-comparison-print-report .report-overview th,.tariff-comparison-print-report .report-overview td{padding-inline:1.5mm}.tariff-comparison-print-report .report-overview tbody{font-size:9pt}.tariff-comparison-print-report .report-total{font-weight:700}.tariff-comparison-print-report .report-section{margin-top:3.5mm}.tariff-comparison-print-report .report-chart{break-inside:avoid-page;margin-top:1.5mm}.tariff-comparison-print-report .cost-chart>svg{width:100%;height:auto;max-height:49mm;display:block}.tariff-comparison-print-report svg text{fill:var(--report-muted);font:11px system-ui,sans-serif}.tariff-comparison-print-report .grid-line{stroke:var(--report-line)}.tariff-comparison-print-report .zero-line,.tariff-comparison-print-report .cursor-line{stroke:var(--report-muted)}.tariff-comparison-print-report .cursor-line{stroke-dasharray:3 4}.tariff-comparison-print-report .tariff-line{stroke-width:2.5px;stroke-linecap:round;vector-effect:non-scaling-stroke}.tariff-comparison-print-report .selected-costs{grid-template-columns:repeat(3,minmax(0,1fr));gap:1mm 4mm;margin:0;padding:0;font-size:8.5pt;list-style:none;display:grid}.tariff-comparison-print-report .selected-costs li{border-bottom:.5pt solid var(--report-line);break-inside:avoid;grid-template-columns:28px minmax(0,1fr) auto;align-items:center;gap:1.5mm;display:grid}.tariff-comparison-print-report .selected-costs strong{font-variant-numeric:tabular-nums}.tariff-comparison-print-report .report-tariff{border-top:.5pt solid var(--report-line);break-inside:avoid-page;margin-top:2.5mm;padding-top:2mm}.tariff-comparison-print-report .report-fields{break-inside:avoid;grid-template-columns:repeat(4,minmax(0,1fr));gap:2mm;margin-top:1.5mm;display:grid}.tariff-comparison-print-report .report-windows{margin-top:2mm;font-size:9pt}.tariff-comparison-print-report .report-windows th,.tariff-comparison-print-report .report-windows td{padding-block:1.2mm}.tariff-comparison-print-report .report-windows th:nth-child(-n+2),.tariff-comparison-print-report .report-windows td:nth-child(-n+2){text-align:start}@media screen{body{background:#e5eef1;padding:12px}.tariff-comparison-print-report{max-width:184mm;margin-inline:auto;padding:clamp(12px,3vw,12mm);box-shadow:0 2px 14px #172e3926}.tariff-print-action{color:#fff;cursor:pointer;background:#15566b;border:1px solid #15566b;border-radius:6px;min-height:44px;margin:0 auto 12px;padding:6px 18px;font:600 11pt system-ui,sans-serif;display:block}}@media print{.tariff-print-action{display:none}}", Iv = 200, Lv = "sax_power/dashboard/tariff_comparison", Rv = /* @__PURE__ */ new WeakMap();
function zv(e) {
	return typeof e == "object" && !!e;
}
function Bv(e) {
	return zv(e) && typeof e.start == "string" && typeof e.end == "string" && typeof e.price == "string" && typeof e.share == "string";
}
function Vv(e) {
	return zv(e) && typeof e.name == "string" && typeof e.number == "number" && Number.isSafeInteger(e.number) && e.number > 0 && (e.type === "fixed" || e.type === "time-of-use") && (e.baseFeePeriod === "monthly" || e.baseFeePeriod === "yearly") && typeof e.price == "string" && typeof e.baseFee == "string" && typeof e.bonus == "string" && Array.isArray(e.windows) && e.windows.every(Bv);
}
function Hv(e) {
	if (!zv(e) || typeof e.revision != "string" || typeof e.annual_consumption != "string" || !Array.isArray(e.tariffs) || !e.tariffs.every(Vv)) throw Error("Invalid tariff comparison response");
	return {
		revision: e.revision,
		annualConsumption: e.annual_consumption,
		tariffs: e.tariffs.slice(0, 4)
	};
}
function Uv(e, t, n, r) {
	let i = X(() => !!(t && e()?.callWS)), a = /* @__PURE__ */ R(), o = X(() => i.value && a.value !== !1 && e()?.connected !== !1), s = /* @__PURE__ */ R("ready"), c = X(() => i.value ? o.value ? s.value : "offline" : "local"), l, u, d = 0, f = 0, p = !1, m = !1, h = !1, g, _;
	function v() {
		clearTimeout(_), _ = void 0;
	}
	function y() {
		if (!m) {
			if (h) {
				o.value && !u && l !== void 0 && d !== f ? x() : g?.();
				return;
			}
			o.value && (u ? s.value = u : l === void 0 ? b("initial") : d === f ? s.value !== "saved" && (s.value = "ready") : (s.value = "pending", _ = setTimeout(() => void x(), Iv)));
		}
	}
	async function b(n) {
		v();
		let i = d;
		m = !0, s.value = "loading";
		try {
			let a = e(), s = Rv.get(a.connection ?? a);
			if (s) {
				let e = [...s].filter((e) => e.entryId === t);
				if (e.length && await Promise.all(e.map((e) => e.done)), !o.value || h && d === f) return;
			}
			let c = Hv(await a.callWS({
				type: `${Lv}/get`,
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
			l = Hv(await e().callWS({
				type: `${Lv}/save`,
				entry_id: t,
				revision: l,
				annual_consumption: i.annualConsumption,
				tariffs: i.tariffs
			})).revision, f = r, s.value = "saved";
		} catch (e) {
			zv(e) && e.code === "conflict" ? u = "conflict" : o.value && (u = "saveError");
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
	}, { immediate: !0 }), Ce(() => {
		h = !0, v();
		let n = e();
		if (n && t && o.value && d !== f) {
			let e = n.connection ?? n, r = Rv.get(e) ?? /* @__PURE__ */ new Set();
			Rv.set(e, r);
			let i = new Promise((e) => {
				g = e;
			}), a = {
				entryId: t,
				done: i
			};
			r.add(a), i.then(() => {
				r.delete(a), r.size || Rv.delete(e);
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
var Wv = { class: "comparison-tools sax-card" }, Gv = { class: "toolbar" }, Kv = { class: "actions" }, qv = ["disabled", "aria-describedby"], Jv = [
	"aria-expanded",
	"aria-controls",
	"disabled"
], Yv = ["disabled", "aria-busy"], Xv = ["disabled"], Zv = {
	key: 0,
	class: "hint"
}, Qv = {
	key: 1,
	class: "hint"
}, $v = ["id"], ey = {
	key: 3,
	class: "storage"
}, ty = ["role"], ny = {
	key: 0,
	class: "actions"
}, ry = {
	key: 4,
	class: "error",
	role: "alert"
}, iy = ["id"], ay = {
	key: 1,
	class: "hint",
	role: "status"
}, oy = {
	key: 2,
	class: "tariffs"
}, sy = ["aria-labelledby"], cy = { class: "card-header" }, ly = ["id"], uy = ["onClick"], dy = { class: "fields" }, fy = { class: "field" }, py = ["for"], my = ["id", "onUpdate:modelValue"], hy = { class: "field" }, gy = ["for"], _y = [
	"id",
	"onUpdate:modelValue",
	"onChange"
], vy = { value: "fixed" }, yy = { value: "time-of-use" }, by = {
	key: 0,
	class: "field"
}, xy = ["for"], Sy = ["id", "onUpdate:modelValue"], Cy = { value: "monthly" }, wy = { value: "yearly" }, Ty = { class: "hint" }, Ey = { class: "window-row" }, Dy = { class: "fields window-fields" }, Oy = { class: "actions window-actions" }, ky = ["aria-label", "onClick"], Ay = ["aria-label", "onClick"], jy = {
	key: 0,
	class: "error"
}, My = ["id", "onClick"], Ny = ["aria-labelledby"], Py = ["id"], Fy = { class: "card-heading" }, Iy = { scope: "col" }, Ly = { key: 0 }, Ry = { scope: "row" }, zy = /*#__PURE__*/ To(/* @__PURE__ */ V({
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
		})), s = `sax-compare-${Kn()}`, c = /* @__PURE__ */ R(), l = /* @__PURE__ */ R(), u = 0, d = 0, f = /* @__PURE__ */ R(""), p = /* @__PURE__ */ R([]), m = X(() => p.value.length >= 4), h = /* @__PURE__ */ R(!1), g = /* @__PURE__ */ R(), _ = /* @__PURE__ */ R(!1), v = /* @__PURE__ */ R();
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
		let b = Uv(() => t.hass, t.storageScope, () => ({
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
		B([f, p], b.changed, {
			deep: !0,
			flush: "sync"
		});
		let C = X(() => p.value.map((e) => ({
			tariff: e,
			name: e.name.trim() || `${r.value.tariff} ${e.number}`,
			result: ev(f.value, e)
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
		}))), E = X(() => Number(f.value.replace(",", "."))), D = `${s}-consumption`, O = X(() => ee(J_(f.value))), k = [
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
		function ee(e) {
			return e ? r.value.errors[e] : void 0;
		}
		function M(e) {
			yn(() => c.value?.querySelector(`#${e}`)?.focus());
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
			}), M(`${e}-name`);
		}
		function te(e, { index: t = e.windows.length, source: n, focus: r = !0 } = {}) {
			let i = `${s}-window-${++u}`;
			e.windows.splice(t, 0, {
				id: i,
				start: "",
				end: "",
				price: n?.price ?? "",
				share: n?.share ?? ""
			}), r && M(`${i}-start`);
		}
		function ne(e) {
			e.type === "time-of-use" && !e.windows.length && te(e, { focus: !1 });
		}
		function P(e) {
			let t = p.value.indexOf(e);
			p.value.splice(t, 1);
			let n = p.value[t] ?? p.value[t - 1];
			n ? M(`${n.id}-name`) : (h.value = !1, v.value = void 0, l.value?.focus());
		}
		function re(e, t) {
			e.windows.splice(t, 1), M(`${e.id}-add-window`);
		}
		function F() {
			p.value = [], h.value = !1, v.value = void 0, d = 0, l.value?.focus();
		}
		async function ie() {
			if (_.value || !w.value.length) return;
			v.value = void 0;
			let e = window.open("", "_blank");
			if (!e) {
				v.value = "popupBlocked";
				return;
			}
			_.value = !0;
			try {
				await yn();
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
				o.textContent = Fv, i.head.append(a, o);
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
			K("div", Wv, [
				K("div", Gv, [q(av, {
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
				]), K("div", Kv, [
					K("button", {
						ref_key: "addButton",
						ref: l,
						type: "button",
						class: "primary",
						disabled: m.value,
						"aria-describedby": m.value ? `${s}-limit` : void 0,
						onClick: N
					}, [q(Z, { name: "plus" }), J(L(r.value.addTariff), 1)], 8, qv),
					p.value.length ? (W(), G("button", {
						key: 0,
						type: "button",
						"aria-expanded": h.value,
						"aria-controls": `${s}-cost-chart`,
						disabled: !h.value && !T.value.length,
						onClick: n[1] ||= (e) => h.value = !h.value
					}, [q(Z, { name: "chart" }), J(L(r.value.costChart), 1)], 8, Jv)) : Y("", !0),
					p.value.length ? (W(), G("button", {
						key: 1,
						type: "button",
						disabled: _.value || !w.value.length,
						"aria-busy": _.value,
						onClick: ie
					}, [q(Z, { name: "download" }), J(L(_.value ? r.value.preparingPdf : r.value.exportPdf), 1)], 8, Yv)) : Y("", !0),
					K("button", {
						type: "button",
						disabled: !p.value.length,
						onClick: F
					}, L(r.value.reset), 9, Xv)
				])]),
				p.value.length ? (W(), G("p", Qv, L(r.value.pricesHint), 1)) : (W(), G("p", Zv, L(r.value.noTariffs), 1)),
				m.value ? (W(), G("p", {
					key: 2,
					id: `${s}-limit`,
					class: "hint",
					role: "status"
				}, L(r.value.tariffLimit(z(4))), 9, $v)) : Y("", !0),
				z(x) !== "local" && z(x) !== "ready" ? (W(), G("div", ey, [K("p", {
					class: I(S.value ? "error" : "hint"),
					role: S.value ? "alert" : "status"
				}, L(r.value.storage[z(x)]), 11, ty), S.value ? (W(), G("div", ny, [K("button", {
					type: "button",
					onClick: n[2] ||= (...e) => z(b).retry && z(b).retry(...e)
				}, L(z(x) === "conflict" ? r.value.keepDraft : r.value.retry), 1), z(x) === "conflict" ? (W(), G("button", {
					key: 0,
					type: "button",
					onClick: n[3] ||= (...e) => z(b).acceptStored && z(b).acceptStored(...e)
				}, L(r.value.loadStored), 1)) : Y("", !0)])) : Y("", !0)])) : Y("", !0),
				v.value ? (W(), G("p", ry, L(r.value[v.value]), 1)) : Y("", !0)
			]),
			_.value ? (W(), G("div", {
				key: 0,
				ref_key: "printContent",
				ref: g,
				hidden: ""
			}, [q(Pv, {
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
			p.value.length ? Mn((W(), G("div", {
				key: 1,
				class: "comparison-chart sax-card",
				id: `${s}-cost-chart`
			}, [h.value && T.value.length ? (W(), xi(H_, {
				key: 0,
				language: e.language,
				"annual-consumption": E.value,
				tariffs: T.value
			}, null, 8, [
				"language",
				"annual-consumption",
				"tariffs"
			])) : h.value ? (W(), G("p", ay, L(r.value.noValidTariffs), 1)) : Y("", !0)], 8, iy)), [[ma, h.value]]) : Y("", !0),
			p.value.length ? (W(), G("div", oy, [(W(!0), G(U, null, H(C.value, ({ tariff: e, name: t, result: n }) => (W(), G("article", {
				key: e.id,
				class: "tariff sax-card",
				"aria-labelledby": `${e.id}-heading`
			}, [
				K("div", cy, [K("h2", {
					class: "card-heading",
					id: `${e.id}-heading`
				}, [q(Z, {
					name: "tariff",
					badge: ""
				}), J(L(t), 1)], 8, ly), K("button", {
					type: "button",
					onClick: (t) => P(e)
				}, L(r.value.removeTariff), 9, uy)]),
				K("div", dy, [
					K("div", fy, [K("label", { for: `${e.id}-name` }, L(r.value.name), 9, py), Mn(K("input", {
						id: `${e.id}-name`,
						"onUpdate:modelValue": (t) => e.name = t
					}, null, 8, my), [[eo, e.name]])]),
					K("div", hy, [K("label", { for: `${e.id}-type` }, L(r.value.type), 9, gy), Mn(K("select", {
						id: `${e.id}-type`,
						"onUpdate:modelValue": (t) => e.type = t,
						onChange: (t) => ne(e)
					}, [K("option", vy, L(r.value.fixed), 1), K("option", yy, L(r.value.timeOfUse), 1)], 40, _y), [[io, e.type]])]),
					(W(), G(U, null, H(A, (t) => (W(), G(U, { key: t }, [q(av, {
						id: `${e.id}-${t}`,
						modelValue: e[t],
						"onUpdate:modelValue": (n) => e[t] = n,
						label: t === "price" && e.type === "time-of-use" ? r.value.standardPrice : r.value[t],
						error: n.valid ? void 0 : ee(n.errors[t])
					}, null, 8, [
						"id",
						"modelValue",
						"onUpdate:modelValue",
						"label",
						"error"
					]), t === "baseFee" ? (W(), G("div", by, [K("label", { for: `${e.id}-base-fee-period` }, L(r.value.baseFeePeriod), 9, xy), Mn(K("select", {
						id: `${e.id}-base-fee-period`,
						"onUpdate:modelValue": (t) => e.baseFeePeriod = t
					}, [K("option", Cy, L(r.value.monthly), 1), K("option", wy, L(r.value.yearly), 1)], 8, Sy), [[io, e.baseFeePeriod]])])) : Y("", !0)], 64))), 64))
				]),
				e.type === "time-of-use" ? (W(), G(U, { key: 0 }, [
					K("p", Ty, L(r.value.windowsHint), 1),
					(W(!0), G(U, null, H(e.windows, (t, i) => (W(), G("fieldset", {
						key: t.id,
						class: "window"
					}, [K("legend", null, L(r.value.window) + " " + L(i + 1), 1), K("div", Ey, [K("div", Dy, [(W(), G(U, null, H(j, (e) => q(av, {
						id: `${t.id}-${e}`,
						key: e,
						modelValue: t[e],
						"onUpdate:modelValue": (n) => t[e] = n,
						label: r.value[e],
						time: e === "start" || e === "end",
						error: n.valid ? void 0 : ee(n.errors.windowFields[i]?.[e])
					}, null, 8, [
						"id",
						"modelValue",
						"onUpdate:modelValue",
						"label",
						"time",
						"error"
					])), 64))]), K("div", Oy, [K("button", {
						type: "button",
						"aria-label": r.value.copyWindow,
						onClick: (n) => te(e, {
							index: i + 1,
							source: t
						})
					}, L(r.value.copy), 9, ky), K("button", {
						type: "button",
						"aria-label": r.value.removeWindow,
						onClick: (t) => re(e, i)
					}, L(r.value.remove), 9, Ay)])])]))), 128)),
					!n.valid && n.errors.windows ? (W(), G("p", jy, L(r.value.errors[n.errors.windows]), 1)) : Y("", !0),
					K("button", {
						id: `${e.id}-add-window`,
						type: "button",
						onClick: (t) => te(e)
					}, L(r.value.addWindow), 9, My)
				], 64)) : Y("", !0)
			], 8, sy))), 128))])) : Y("", !0),
			p.value.length ? (W(), G("div", {
				key: 3,
				class: "comparison sax-card",
				role: "region",
				"aria-labelledby": `${s}-results`,
				tabindex: "0"
			}, [K("table", null, [
				K("caption", { id: `${s}-results` }, [K("span", Fy, [q(Z, {
					name: "balance",
					badge: ""
				}), J(L(r.value.comparison), 1)])], 8, Py),
				K("thead", null, [K("tr", null, [K("th", Iy, L(r.value.costItem), 1), (W(!0), G(U, null, H(C.value, ({ tariff: e, name: t, result: n }) => (W(), G("th", {
					key: e.id,
					scope: "col"
				}, [J(L(t) + " ", 1), n.valid ? Y("", !0) : (W(), G("small", Ly, L(r.value.incomplete), 1))]))), 128))])]),
				K("tbody", null, [(W(), G(U, null, H(k, (e) => K("tr", {
					key: e,
					class: I({ total: e === "firstYearCost" || e === "annualCost" })
				}, [K("th", Ry, L(r.value[e]), 1), (W(!0), G(U, null, H(C.value, ({ tariff: t, result: n }) => (W(), G("td", { key: t.id }, [n.valid ? e === "standardShare" ? (W(), G(U, { key: 1 }, [J(L(t.type === "fixed" ? "—" : o.value.format(n.standardShare / 100)), 1)], 64)) : e === "firstYearBonus" ? (W(), G(U, { key: 2 }, [J(L(a.value.format(n.bonus ? -n.bonus : 0)), 1)], 64)) : (W(), G(U, { key: 3 }, [J(L(a.value.format(n[e])), 1)], 64)) : (W(), G(U, { key: 0 }, [J("—")], 64))]))), 128))], 2)), 64))])
			])], 8, Ny)) : Y("", !0)
		], 512));
	}
}), [["styles", [".tariff-comparison-view[data-v-b9cab781]{grid-template-columns:minmax(0,1fr);gap:16px;margin-top:12px;display:grid}.comparison-tools[data-v-b9cab781]{gap:10px;display:grid}.comparison-tools[data-v-b9cab781],.comparison-chart[data-v-b9cab781],.comparison[data-v-b9cab781]{padding:16px}.toolbar button[data-v-b9cab781]{justify-content:center;align-items:center;gap:7px;display:inline-flex}.toolbar .dashboard-icon[data-v-b9cab781]{width:18px;height:18px}.storage[data-v-b9cab781]{gap:4px;display:grid}.toolbar[data-v-b9cab781],.actions[data-v-b9cab781],.card-header[data-v-b9cab781]{flex-wrap:wrap;align-items:start;gap:8px;display:flex}.toolbar[data-v-b9cab781]{justify-content:space-between;align-items:end;gap:12px}.toolbar[data-v-b9cab781]:has(.error){align-items:start}.tariffs[data-v-b9cab781],.fields[data-v-b9cab781]{grid-template-columns:repeat(auto-fit,minmax(min(100%,24rem),1fr));align-items:start;gap:12px;display:grid}.fields[data-v-b9cab781]{grid-template-columns:repeat(2,minmax(0,1fr))}.card-header[data-v-b9cab781]{justify-content:space-between;align-items:center}.card-header h2[data-v-b9cab781]{overflow-wrap:anywhere;margin:0}.tariff[data-v-b9cab781],.window[data-v-b9cab781]{gap:12px;min-width:0;margin:0;display:grid}.tariff[data-v-b9cab781]{padding:16px;container:comparison-tariff/inline-size}.window[data-v-b9cab781]{border:1px solid var(--divider-color,#ddd);border-radius:10px;padding:2px 8px 8px}.window-row[data-v-b9cab781]{gap:6px;display:grid}.window-fields[data-v-b9cab781],.window-actions[data-v-b9cab781]{gap:6px}@supports (grid-template-rows:subgrid){.window-fields[data-v-b9cab781]>.field{grid-template-rows:subgrid;grid-row:span 3}}.window-fields[data-v-b9cab781] input{padding-inline:6px}.window-actions button[data-v-b9cab781]{padding-inline:8px}.tariff button[data-v-b9cab781]{justify-self:start}.field[data-v-b9cab781]{gap:4px;min-width:0;display:grid}.field label[data-v-b9cab781],[data-v-b9cab781] .field label,legend[data-v-b9cab781]{font-weight:500}.consumption[data-v-b9cab781]{flex:0 220px}input[data-v-b9cab781],[data-v-b9cab781] .field input,select[data-v-b9cab781],button[data-v-b9cab781]{border:1px solid var(--divider-color,#aaa);max-width:100%;min-height:44px;color:inherit;background:var(--card-background-color,#fff);font:inherit;border-radius:6px;padding:6px 10px}input[data-v-b9cab781],[data-v-b9cab781] .field input,select[data-v-b9cab781]{border-color:var(--input-idle-line-color,var(--secondary-text-color,#666));width:100%;min-width:0}button[data-v-b9cab781]{cursor:pointer}button.primary[data-v-b9cab781]{border-color:var(--primary-color,#03a9f4);background:var(--primary-color,#03a9f4);color:var(--text-primary-color,#fff);font-weight:600}button[data-v-b9cab781]:disabled{cursor:default;opacity:.6}.hint[data-v-b9cab781],.error[data-v-b9cab781],[data-v-b9cab781] .field .error{margin:0;line-height:1.5}.hint[data-v-b9cab781],small[data-v-b9cab781]{color:var(--secondary-text-color,#666)}.error[data-v-b9cab781],[data-v-b9cab781] .field .error{color:var(--error-color,#a23a2d)}.comparison[data-v-b9cab781]{max-width:100%;overflow-x:auto}table[data-v-b9cab781]{border-collapse:collapse;font-variant-numeric:tabular-nums;width:100%}caption[data-v-b9cab781]{text-align:start;padding:0 0 8px;font-size:18px;font-weight:500}th[data-v-b9cab781],td[data-v-b9cab781]{border-bottom:1px solid var(--divider-color,#ddd);text-align:end;padding:8px 12px}th[data-v-b9cab781]:first-child{text-align:start;min-width:8rem}thead th[data-v-b9cab781]{min-width:8rem}td[data-v-b9cab781]{white-space:nowrap}small[data-v-b9cab781]{font-weight:400;display:block}.total[data-v-b9cab781]{background:var(--secondary-background-color,#f4f4f4);font-weight:600}@container comparison-tariff (width>=26rem){.window-fields[data-v-b9cab781]{grid-template-columns:repeat(4,minmax(0,1fr))}}@container comparison-tariff (width>=35rem){.window-row[data-v-b9cab781]{grid-template-columns:minmax(0,1fr) auto;align-items:end}}@container sax-content (width<=430px){.fields[data-v-b9cab781]:not(.window-fields){grid-template-columns:minmax(0,1fr)}th[data-v-b9cab781],td[data-v-b9cab781]{padding-inline:8px}thead th[data-v-b9cab781]{min-width:5.5rem}th[data-v-b9cab781]:first-child{min-width:8.5rem}}"]], ["__scopeId", "data-v-b9cab781"]]), By = { class: "savings-view" }, Vy = { class: "status-layout" }, Hy = { "aria-live": "polite" }, Uy = {
	key: 0,
	class: "status-caption savings-selected-dates"
}, Wy = {
	key: 1,
	role: "status"
}, Gy = {
	key: 2,
	role: "alert"
}, Ky = { key: 3 }, qy = ["aria-label"], Jy = ["aria-pressed", "onClick"], Yy = { class: "savings-overview status-stack" }, Xy = ["aria-labelledby"], Zy = ["id"], Qy = ["aria-labelledby"], $y = ["id"], eb = {
	key: 0,
	class: "savings-progress"
}, tb = ["id"], nb = { class: "savings-large" }, rb = [
	"role",
	"aria-labelledby",
	"aria-valuemin",
	"aria-valuemax",
	"aria-valuenow"
], ib = {
	key: 1,
	class: "savings-rows"
}, ab = { key: 0 }, ob = { key: 1 }, sb = { key: 2 }, cb = { key: 3 }, lb = { class: "sax-card savings-card savings-explanation" }, ub = ["aria-labelledby"], db = ["id"], fb = ["for"], pb = ["id", "max"], mb = ["for"], hb = ["id", "min"], gb = { type: "submit" }, _b = ["disabled"], vb = ["id"], yb = { class: "savings-chart-hint" }, bb = [
	"viewBox",
	"aria-labelledby",
	"aria-describedby"
], xb = ["id"], Sb = [
	"x1",
	"x2",
	"y1",
	"y2"
], Cb = ["x"], wb = ["x"], Tb = ["x"], Eb = ["x"], Db = [
	"x",
	"y",
	"width",
	"height"
], Ob = { class: "savings-chart-table" }, kb = { class: "savings-table-scroll" }, Ab = { class: "savings-table" }, jb = {
	key: 1,
	class: "savings-empty"
}, Mb = {
	key: 1,
	class: "sax-card savings-card savings-status",
	role: "status"
}, Nb = /*#__PURE__*/ To(/* @__PURE__ */ V({
	__name: "SavingsView",
	props: {
		hass: { type: Object },
		entryId: { type: String }
	},
	setup(e) {
		let t = e, n = Fn(xs), r = Kn(), i = X(() => n?.language.value === "de"), a = X(() => i.value ? {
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
			let n = hs(e, t.hass);
			return n === null ? a.value.unavailable : `${n} €`;
		}, h = (e) => gs(e, t.hass) ?? a.value.unavailable, g = (e) => gs(`${e}T12:00:00Z`, t.hass, {
			dateStyle: "medium",
			timeZone: "UTC"
		}) ?? e, _ = X(() => {
			let e = d.value?.available ? d.value.state?.state : void 0;
			return e === "active" || e === "storage_error" ? null : e === "disabled" || e === "price_unavailable" || e === "origin_unavailable" || e === "partial_price_coverage" ? a.value[e] : a.value.missing;
		}), v = ys(() => t.hass, () => t.entryId, () => u.value?.metadata.entity_id), y = /* @__PURE__ */ R(""), b = /* @__PURE__ */ R(""), x = null;
		B(v.data, (e) => {
			e && ((!y.value && !b.value || y.value === x?.start && b.value === x?.end) && (y.value = e.selected.start_date, b.value = e.selected.end_date), x = {
				start: e.selected.start_date,
				end: e.selected.end_date
			});
		}), B(() => t.entryId, () => {
			y.value = "", b.value = "", x = null;
		});
		let S = X(() => v.error.value === "invalid" ? a.value.invalid : v.error.value === "failed" ? a.value.failed : v.error.value === "unavailable" || v.data.value?.status === "recorder_unavailable" ? a.value.noRecorder : null), C = /* @__PURE__ */ R("day"), w = X(() => i.value ? {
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
			let n = gs(e.periods[C.value].start, t.hass, { dateStyle: "medium" });
			if (!n) return a.value[C.value];
			let r = g(e.today);
			return n === r ? r : n + " – " + r;
		}), D = X(() => v.data.value?.selected.buckets ?? []), O = /* @__PURE__ */ R(null), k = /* @__PURE__ */ R(720);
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
		let A = X(() => {
			let e = D.value.map((e) => Q(e.change)), n = Math.max(0, ...e.map((e) => e ?? 0)), r = Math.min(0, ...e.map((e) => e ?? 0)), i = n - r || 1, a = (e) => 20 + (n - e) / i * 180, o = v.data.value?.selected, s = Date.parse(o?.start ?? ""), c = Date.parse(o?.end ?? ""), l = c - s, u = hs(n, t.hass) ?? "", d = hs(r, t.hass) ?? "", f = Math.max(56, Math.max(u.length, d.length) * 7.1 + 12), p = k.value - 24, m = Math.max(1, p - f), g = (e) => f + Math.max(0, Math.min(1, (Date.parse(e) - s) / l)) * m;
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
		}), j = X(() => D.value.some((e) => Q(e.change) !== null)), ee = (e) => gs(e, t.hass, v.data.value?.selected.period === "hour" ? { timeStyle: "short" } : v.data.value?.selected.period === "month" ? {
			month: "short",
			year: "numeric"
		} : {
			day: "2-digit",
			month: "short"
		}) ?? e;
		return (t, g) => (W(), G("div", By, [
			K("div", Vy, [u.value ? (W(), xi(Vu, {
				key: 0,
				icon: "balance",
				title: a.value.net
			}, {
				facts: jn(() => [K("div", {
					class: "savings-periods",
					role: "group",
					"aria-label": a.value.periods
				}, [(W(!0), G(U, null, H(w.value, (e, t) => (W(), G("button", {
					key: t,
					type: "button",
					"aria-pressed": C.value === t,
					onClick: (e) => C.value = t
				}, L(e), 9, Jy))), 128))], 8, qy)]),
				default: jn(() => [K("div", Hy, [
					q(Kc, {
						class: I(["status-metric", { "savings-negative": T.value !== null && T.value < 0 }]),
						value: z(v).loading.value ? "…" : (T.value !== null && T.value > 0 ? "+" : "") + m(T.value)
					}, null, 8, ["class", "value"]),
					E.value ? (W(), G("div", Uy, [q(Z, { name: "calendar" }), J(L(E.value), 1)])) : Y("", !0),
					z(v).loading.value ? (W(), G("p", Wy, L(a.value.loading), 1)) : S.value ? (W(), G("p", Gy, L(S.value), 1)) : T.value === null ? (W(), G("p", Ky, L(a.value.noData), 1)) : Y("", !0)
				])]),
				_: 1
			}, 8, ["title"])) : Y("", !0), K("div", Yy, [o.value?.available && o.value.state?.state === "off" ? (W(), G("section", {
				key: 0,
				class: "sax-card savings-card savings-payback",
				"aria-labelledby": `${z(r)}-investment`
			}, [K("h2", {
				class: "card-heading",
				id: `${z(r)}-investment`
			}, [q(Z, {
				name: "savings",
				badge: ""
			}), J(L(a.value.payback), 1)], 8, Zy), K("p", null, L(a.value.investment), 1)], 8, Xy)) : o.value?.available && o.value.state?.state === "on" && (s.value || c.value || l.value || u.value || d.value) ? (W(), G("section", {
				key: 1,
				class: "sax-card savings-card savings-payback",
				"aria-labelledby": `${z(r)}-payback`
			}, [
				K("h2", {
					class: "card-heading",
					id: `${z(r)}-payback`
				}, [q(Z, {
					name: "savings",
					badge: ""
				}), J(L(a.value.payback), 1)], 8, $y),
				s.value ? (W(), G("div", eb, [
					K("h3", {
						class: "savings-sr-only",
						id: `${z(r)}-progress`
					}, L(s.value.name), 9, tb),
					K("p", nb, L(f.value === null ? a.value.unavailable : `${z(hs)(f.value, e.hass)} %`), 1),
					K("div", {
						class: "savings-progress__track",
						role: p.value === null ? void 0 : "meter",
						"aria-labelledby": `${z(r)}-progress`,
						"aria-valuemin": p.value === null ? void 0 : 0,
						"aria-valuemax": p.value === null ? void 0 : 100,
						"aria-valuenow": p.value ?? void 0
					}, [p.value === null ? Y("", !0) : (W(), G("span", {
						key: 0,
						style: ae({ width: `${p.value}%` })
					}, null, 4))], 8, rb)
				])) : Y("", !0),
				c.value || l.value || u.value || d.value ? (W(), G("dl", ib, [
					c.value ? (W(), G("div", ab, [K("dt", null, L(c.value.name), 1), K("dd", null, L(m(c.value.available ? c.value.state?.state : null)), 1)])) : Y("", !0),
					l.value ? (W(), G("div", ob, [K("dt", null, L(a.value.prior), 1), K("dd", null, L(m(l.value.available ? l.value.state?.attributes.prior_result_eur ?? l.value.state?.attributes.prior_result_eur_formatted : null)), 1)])) : Y("", !0),
					u.value ? (W(), G("div", sb, [K("dt", null, L(i.value ? "Netto seit Bilanzbeginn" : "Net since accounting started"), 1), K("dd", null, L(m(u.value.available ? u.value.state?.state : null)), 1)])) : Y("", !0),
					d.value ? (W(), G("div", cb, [K("dt", null, L(a.value.started), 1), K("dd", null, L(h(d.value.available ? d.value.state?.attributes.economics_started_at : null)), 1)])) : Y("", !0)
				])) : Y("", !0)
			], 8, Qy)) : Y("", !0), K("details", lb, [
				K("summary", null, L(a.value.explain), 1),
				K("p", null, L(a.value.netHint), 1),
				K("p", null, L(a.value.calendarHint), 1),
				K("p", null, L(a.value.rangeHint), 1)
			])])]),
			u.value ? Mn((W(), G("section", {
				key: 0,
				class: "sax-card savings-card savings-range",
				"aria-labelledby": `${z(r)}-range`
			}, [
				K("h2", {
					class: "card-heading",
					id: `${z(r)}-range`
				}, [q(Z, {
					name: "chart",
					badge: ""
				}), J(L(a.value.range), 1)], 8, db),
				K("form", {
					class: "savings-dates",
					onSubmit: g[3] ||= fo((e) => z(v).select(y.value, b.value), ["prevent"])
				}, [
					K("label", { for: `${z(r)}-from` }, [J(L(a.value.from), 1), Mn(K("input", {
						id: `${z(r)}-from`,
						"onUpdate:modelValue": g[0] ||= (e) => y.value = e,
						type: "date",
						required: "",
						max: b.value || void 0
					}, null, 8, pb), [[eo, y.value]])], 8, fb),
					K("label", { for: `${z(r)}-to` }, [J(L(a.value.to), 1), Mn(K("input", {
						id: `${z(r)}-to`,
						"onUpdate:modelValue": g[1] ||= (e) => b.value = e,
						type: "date",
						required: "",
						min: y.value || void 0
					}, null, 8, hb), [[eo, b.value]])], 8, mb),
					K("button", gb, L(a.value.apply), 1),
					K("button", {
						type: "button",
						disabled: z(v).loading.value,
						onClick: g[2] ||= (...e) => z(v).refresh && z(v).refresh(...e)
					}, L(a.value.refresh), 9, _b)
				], 32),
				z(v).data.value ? (W(), G(U, { key: 0 }, [
					K("h3", { id: `${z(r)}-chart` }, L(a.value.chart), 9, vb),
					K("p", yb, L(a.value.chartHint), 1),
					j.value ? (W(), G(U, { key: 0 }, [(W(), G("svg", {
						ref_key: "chartElement",
						ref: O,
						class: "savings-chart",
						viewBox: `0 0 ${k.value} 240`,
						role: "img",
						"aria-labelledby": `${z(r)}-chart`,
						"aria-describedby": `${z(r)}-chart-description`
					}, [
						K("desc", { id: `${z(r)}-chart-description` }, L(a.value.net) + ": " + L(m(z(v).data.value.selected.change)) + ". " + L(a.value.table) + ". ", 9, xb),
						K("line", {
							x1: A.value.left - 2,
							x2: A.value.right + 2,
							y1: A.value.zero,
							y2: A.value.zero,
							class: "savings-chart__axis"
						}, null, 8, Sb),
						K("text", {
							x: A.value.left - 8,
							y: "24",
							"text-anchor": "end"
						}, L(A.value.highLabel), 9, Cb),
						K("text", {
							x: A.value.left - 8,
							y: "204",
							"text-anchor": "end"
						}, L(A.value.lowLabel), 9, wb),
						g[4] ||= K("text", {
							x: "10",
							y: "226"
						}, "EUR", -1),
						D.value.length ? (W(), G("text", {
							key: 0,
							x: A.value.left,
							y: "226"
						}, L(ee(A.value.start)), 9, Tb)) : Y("", !0),
						D.value.length > 1 ? (W(), G("text", {
							key: 1,
							x: A.value.right,
							y: "226",
							"text-anchor": "end"
						}, L(ee(A.value.end)), 9, Eb)) : Y("", !0),
						(W(!0), G(U, null, H(A.value.bars, (e, t) => (W(), G("rect", {
							key: t,
							x: e.x,
							y: e.y,
							width: e.width,
							height: e.height,
							class: I(["savings-chart__bar", { "savings-chart__bar--negative": (e.value ?? 0) < 0 }])
						}, [K("title", null, L(e.label) + ": " + L(m(e.value)), 1)], 10, Db))), 128))
					], 8, bb)), K("details", Ob, [K("summary", null, L(a.value.table), 1), K("div", kb, [K("table", Ab, [K("thead", null, [K("tr", null, [
						K("th", null, L(a.value.from), 1),
						K("th", null, L(a.value.to), 1),
						K("th", null, L(a.value.net), 1)
					])]), K("tbody", null, [(W(!0), G(U, null, H(A.value.bars, (e, t) => (W(), G("tr", { key: t }, [
						K("td", null, L(e.label), 1),
						K("td", null, L(h(e.end)), 1),
						K("td", null, L(m(e.value)), 1)
					]))), 128))])])])])], 64)) : Y("", !0),
					!j.value && z(v).data.value.selected.change !== null ? (W(), G("p", jb, L(a.value.noChartData), 1)) : Y("", !0)
				], 64)) : Y("", !0)
			], 8, ub)), [[ma, C.value === "custom"]]) : Y("", !0),
			_.value && z(n)?.ready.value ? (W(), G("p", Mb, L(_.value), 1)) : Y("", !0)
		]));
	}
}), [["styles", [".savings-view{grid-template-columns:minmax(0,1fr);gap:16px;min-width:0;display:grid}.savings-sr-only{clip-path:inset(50%);width:1px;height:1px;position:absolute;overflow:hidden}.savings-negative{color:var(--error-color,#b53525)}.savings-card.savings-explanation{padding:10px 18px}.savings-periods{flex-wrap:wrap;gap:3px;width:100%;display:flex}.savings-periods button{min-width:44px;min-height:44px;color:inherit;cursor:pointer;font:inherit;background:0 0;border:0;border-radius:10px;flex:auto;padding:6px;font-weight:550}.savings-periods button:hover{background:var(--sax-surface)}.savings-periods button[aria-pressed=true]{color:#fff;background:#006e5c}@container status (width<=380px){.status-card--balance .status-card__facts{padding:9px}.savings-periods button{padding:3px;font-size:14px}}.savings-card{min-width:0;color:var(--primary-text-color,#212121);padding:24px}.savings-card h2{margin:0 0 20px;font-size:18px;font-weight:500;line-height:1.5}.savings-card h3{margin:20px 0 8px;font-size:16px;font-weight:500}.savings-card p{overflow-wrap:anywhere;line-height:1.6}.savings-card p:last-child{margin-bottom:0}.savings-large{font-variant-numeric:tabular-nums;margin:0 0 12px;font-size:28px;font-weight:500}.savings-progress__track{background:var(--divider-color,#e0e0e0);border-radius:8px;height:16px;overflow:hidden}.savings-progress__track span{background:var(--sax-green,var(--primary-color,#006e5c));height:100%;display:block}.savings-rows{margin:20px 0 0}.savings-rows>div{border-bottom:1px solid var(--divider-color,#e0e0e0);justify-content:space-between;gap:16px;padding:12px 0;line-height:1.5;display:flex}.savings-rows>div:last-child{border-bottom:0;padding-bottom:0}.savings-rows dd{text-align:right;font-variant-numeric:tabular-nums;margin:0}.savings-table-scroll{overflow-x:auto}.savings-table{border-collapse:collapse;font-variant-numeric:tabular-nums;width:100%;line-height:1.5}.savings-table th,.savings-table td{text-align:left;border-bottom:1px solid var(--divider-color,#e0e0e0);padding:10px 8px}.savings-table th:last-child,.savings-table td:last-child{text-align:right}.savings-dates{flex-wrap:wrap;align-items:end;gap:16px;display:flex}.savings-dates label{flex:180px;gap:8px;min-width:0;display:grid}.savings-dates input,.savings-dates button{box-sizing:border-box;font:inherit;border:1px solid var(--divider-color,#bdbdbd);background:var(--ha-card-background,var(--card-background-color,#fff));min-height:44px;color:var(--primary-text-color,#212121);border-radius:6px;padding:10px 12px}.savings-dates input{--lightningcss-light:initial;--lightningcss-dark: ;color-scheme:light dark;width:100%}@media (prefers-color-scheme:dark){.savings-dates input{--lightningcss-light: ;--lightningcss-dark:initial}}.savings-dates button{cursor:pointer;color:var(--primary-color,#0288d1)}.savings-dates button:disabled{opacity:.6;cursor:default}.savings-dates :focus-visible,.savings-card summary:focus-visible{outline:2px solid var(--primary-color,#03a9f4);outline-offset:3px}.savings-selected-dates,.savings-empty{color:var(--secondary-text-color,#666)}.savings-chart{width:100%;height:auto;display:block;overflow:visible}.savings-chart text{fill:var(--secondary-text-color,#666);font-size:12px}.savings-chart__axis{stroke:var(--primary-text-color,#212121);stroke-width:1px}.savings-chart__bar{fill:var(--sax-green,var(--primary-color,#006e5c))}.savings-chart__bar--negative{fill:var(--error-color,#db4437)}.savings-card summary{cursor:pointer;min-height:24px;font-weight:500;line-height:1.6}.savings-chart-table{margin-top:16px}.savings-status{margin:0;line-height:1.6}@container sax-content (width>=860px){.savings-card{padding:18px}.savings-card h2{margin-bottom:12px;font-size:16px}.savings-card h3{margin-top:16px;font-size:14px}.savings-card p{margin-top:10px;line-height:1.5}.savings-progress h3{margin-top:0}.savings-card .savings-large{margin-top:0;margin-bottom:8px;font-size:24px}.savings-rows{margin-top:12px}.savings-rows>div{gap:12px;padding:8px 0}.savings-rows dt{min-width:0}.savings-rows dd{flex-shrink:0;max-width:58%}.savings-table th,.savings-table td{padding:7px 8px}.savings-dates{gap:12px}.savings-dates label{flex:0 220px;gap:6px}.savings-range .savings-chart-hint{margin-top:0;margin-bottom:8px}.savings-chart-table{margin-top:12px}}@media (max-width:600px){.savings-card{padding:20px}.savings-rows>div{flex-wrap:wrap;gap:4px 16px}.savings-rows dd{margin-left:auto}}"]]]);
function Pb(e, t) {
	return e === null ? null : e * t / 36e5;
}
function Fb(e, t) {
	return e === null || t === null ? null : t - e;
}
function Ib(e) {
	let t = new Map(e.rows.map((e) => [e[0], e])), { preview: n, now: r } = e, i = 0, a = 0, o = 0, s = 0, c = 0, l = 0, u = 0, d = 0, f = 0, p = e.nights.map((p) => {
		let m = [], h = 0, g = 0, _ = 0, v = 0, y = 0, b = null;
		for (let s = p.start; s < p.end; s += 900) {
			let u = t.get(s), d = u?.[1] ?? 0, f = u && d > 0 ? u[2] / 1e3 : null, x = s >= r && d === 0, S = (s - Math.floor(r / 900) * 900) / 900, C = x && e.recording && n.solar && s < n.solar, w = Pb(u?.[6] ?? (C ? n.projection[S] ?? null : null), d || 900), T = Pb(u?.[5] ?? (C ? n.live : null), d || 900), E = w ?? T, D = u?.[7] ?? (C ? n.solar : null);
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
function Lb(e, t) {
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
function Rb(e) {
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
function zb(e, t, n) {
	let r = n === "de", i = Rb(t), a = (e) => e === null ? "" : String(+e.toFixed(7)).replace(".", r ? "," : "."), o = [r ? "Beginn;Ende;Prognosezeitpunkt;Methode;Prognose_kWh;Ist_kWh;Prognose_minus_Ist_kWh;Gültige_Minuten;Qualität;Quelle;Saisonal_kWh;Kurzzeit_kWh;Solarstart" : "Start;End;Issued;Method;Forecast_kWh;Actual_kWh;Forecast_minus_actual_kWh;Valid_minutes;Quality;Source;Seasonal_kWh;Short_term_kWh;Solar_start"];
	for (let t of e) for (let e of t.slots) o.push([
		i(e.start),
		i(e.start + 900),
		i(e.issued),
		e.seasonal === null ? e.short === null ? "" : "short_term" : "seasonal",
		a(e.predicted),
		a(e.actual),
		a(Fb(e.actual, e.predicted)),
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
var Bb = { class: "consumption-chart" }, Vb = { class: "consumption-legend" }, Hb = { key: 0 }, Ub = [
	"aria-label",
	"aria-valuemax",
	"aria-valuenow",
	"aria-valuetext"
], Wb = ["viewBox"], Gb = ["id"], Kb = [
	"x",
	"width",
	"height"
], qb = {
	fill: "currentColor",
	"font-size": "12"
}, Jb = ["x"], Yb = [
	"x2",
	"y1",
	"y2",
	"opacity"
], Xb = ["x", "y"], Zb = ["x"], Qb = ["d", "fill"], $b = {
	fill: "none",
	"stroke-width": "2.25",
	"stroke-linejoin": "round",
	"stroke-linecap": "round"
}, ex = ["d"], tx = ["d"], nx = {
	key: 1,
	stroke: "var(--sunrise)",
	fill: "var(--sunrise)"
}, rx = [
	"x1",
	"x2",
	"y1"
], ix = ["cx"], ax = ["d"], ox = {
	key: 2,
	class: "consumption-marker"
}, sx = ["x1", "x2"], cx = [
	"cx",
	"cy",
	"r",
	"fill"
], lx = {
	key: 0,
	class: "consumption-tip"
}, ux = {
	key: 1,
	class: "consumption-empty"
}, dx = 32, fx = 54, px = 217, mx = /*#__PURE__*/ To(/* @__PURE__ */ V({
	__name: "ConsumptionChart",
	props: {
		nights: { type: Array },
		language: { type: String },
		zone: { type: String }
	},
	setup(e) {
		let t = e, n = X(() => t.language === "de"), r = X(() => Lb(t.language, t.zone)), i = X(() => t.nights.length === 1), a = X(() => i.value ? t.nights[0].solar : null), o = X(() => i.value ? "W" : "kWh"), s = X(() => i.value ? t.nights[0].slots.map((e) => ({
			label: r.value.clock(e.start),
			actual: e.actual === null ? null : e.actual * 36e5 / e.seconds,
			forecast: e.predicted === null ? null : e.predicted * 36e5 / (e.seconds || 900)
		})) : t.nights.map((e) => ({
			label: r.value.day(e.date),
			actual: e.actual,
			forecast: e.predicted
		}))), c = /* @__PURE__ */ R(), l = /* @__PURE__ */ R(850), u = /* @__PURE__ */ R(null), d = Kn(), f = X(() => l.value - 12), p = X(() => f.value - fx);
		B(c, (e, t, n) => {
			if (e && typeof ResizeObserver < "u") {
				let t = new ResizeObserver(([e]) => {
					l.value = Math.max(245, Math.round(e.contentRect.width));
				});
				t.observe(e), n(() => t.disconnect());
			}
		}), B(s, () => u.value = null);
		let m = X(() => s.value.some((e) => e.actual !== null || e.forecast !== null)), h = X(() => {
			let e = Math.max(...s.value.map((e) => Math.max(e.actual ?? 0, e.forecast ?? 0)), i.value ? 100 : .1), t = 10 ** Math.floor(Math.log10(e / 4));
			return Math.ceil(e / 4 / t) * t;
		});
		function g(e) {
			return fx + p.value * e / s.value.length;
		}
		function _(e) {
			return px - e * 185 / (h.value * 4);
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
			u.value = Math.min(s.value.length - 1, Math.max(0, Math.floor((t - fx) / p.value * s.value.length)));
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
		return (e, t) => (W(), G("div", Bb, [K("div", Vb, [
			K("span", null, [t[8] ||= K("i", null, null, -1), J(L(n.value ? "Gemessen" : "Measured"), 1)]),
			K("span", null, [t[9] ||= K("i", null, null, -1), J(L(n.value ? "Prognose" : "Forecast"), 1)]),
			a.value === null ? Y("", !0) : (W(), G("span", Hb, [t[10] ||= K("i", null, null, -1), J(L(n.value ? "Solarstrom ab" : "Solar power from") + " " + L(r.value.clock(a.value)), 1)]))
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
				t[3] ||= mo(fo((e) => w(-1), ["prevent"]), ["left"]),
				t[4] ||= mo(fo((e) => w(1), ["prevent"]), ["right"]),
				t[5] ||= mo(fo((e) => u.value = 0, ["prevent"]), ["home"]),
				t[6] ||= mo(fo((e) => u.value = s.value.length - 1, ["prevent"]), ["end"]),
				t[7] ||= mo((e) => u.value = null, ["esc"])
			]
		}, [(W(), G("svg", {
			viewBox: "0 0 " + l.value + " 249",
			width: "100%",
			"aria-hidden": "true"
		}, [
			K("defs", null, [K("linearGradient", {
				id: z(d),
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
			}, null, -1)]], 8, Gb)]),
			a.value === null ? Y("", !0) : (W(), G("rect", {
				key: 0,
				x: x.value,
				y: dx,
				width: Math.max(0, f.value - x.value),
				height: 185,
				fill: "#ecaa25",
				opacity: ".09"
			}, null, 8, Kb)),
			K("g", qb, [
				K("text", {
					x: 46,
					y: "14",
					"text-anchor": "end"
				}, L(o.value), 9, Jb),
				(W(), G(U, null, H([
					0,
					1,
					2,
					3,
					4
				], (e) => K("g", { key: e }, [K("line", {
					x1: fx,
					x2: f.value,
					y1: _(e * h.value),
					y2: _(e * h.value),
					stroke: "currentColor",
					opacity: e === 0 ? .34 : .14
				}, null, 8, Yb), K("text", {
					x: 46,
					y: _(e * h.value) + 4,
					"text-anchor": "end"
				}, L(+(e * h.value).toFixed(3)), 9, Xb)])), 64)),
				(W(!0), G(U, null, H(S.value, (e) => (W(), G("text", {
					key: e.x,
					x: e.x,
					y: "240",
					"text-anchor": "middle"
				}, L(e.label), 9, Zb))), 128))
			]),
			(W(!0), G(U, null, H(y.value, (e) => (W(), G("path", {
				key: "fill" + e.start,
				d: e.line + " V217 H" + e.start + " Z",
				fill: "url(#" + z(d) + ")"
			}, null, 8, Qb))), 128)),
			K("g", $b, [(W(!0), G(U, null, H(y.value, (e) => (W(), G("path", {
				key: e.start,
				d: e.line,
				stroke: "var(--sax-green)"
			}, null, 8, ex))), 128)), (W(!0), G(U, null, H(b.value, (e) => (W(), G("path", {
				key: "p" + e.start,
				d: e.line,
				stroke: "var(--forecast)",
				"stroke-dasharray": "6 5"
			}, null, 8, tx))), 128))]),
			a.value === null ? Y("", !0) : (W(), G("g", nx, [
				K("line", {
					x1: x.value,
					x2: x.value,
					y1: 28,
					y2: px,
					"stroke-width": "1.5",
					"stroke-dasharray": "4 4"
				}, null, 8, rx),
				K("circle", {
					cx: x.value,
					cy: "16",
					r: "5"
				}, null, 8, ix),
				K("path", {
					d: "M" + x.value + " 5v3m0 16v3m-11-11h3m16 0h3m-19-8 2.5 2.5m11 11 2.5 2.5m0-16-2.5 2.5m-11 11-2.5 2.5",
					"stroke-width": "1.6"
				}, null, 8, ax)
			])),
			u.value !== null && T.value ? (W(), G("g", ox, [K("line", {
				x1: g(u.value + .5),
				x2: g(u.value + .5),
				y1: dx,
				y2: px,
				stroke: "currentColor"
			}, null, 8, sx), (W(), G(U, null, H(["actual", "forecast"], (e) => K("circle", {
				key: e,
				cx: g(u.value + .5),
				cy: _(T.value[e] ?? 0),
				r: T.value[e] === null ? 0 : 4,
				fill: e === "actual" ? "var(--sax-green)" : "var(--forecast)"
			}, null, 8, cx)), 64))])) : Y("", !0)
		], 8, Wb)), D.value ? (W(), G("div", lx, L(D.value), 1)) : Y("", !0)], 40, Ub)) : (W(), G("p", ux, L(n.value ? "Für diesen Zeitraum liegen noch keine Daten vor." : "No data for this period yet."), 1))]));
	}
}), [["styles", [".consumption-chart{--forecast:color-mix(in srgb, #8b70f3 72%, var(--primary-text-color,#152e32));--sunrise:color-mix(in srgb, #ee9800 75%, var(--primary-text-color,#152e32))}.consumption-legend,.consumption-legend span{flex-wrap:wrap;align-items:center;gap:8px;display:flex}.consumption-legend{gap:10px 24px;margin:12px 0 6px;font-size:14px}.consumption-legend i{border-top:3px solid var(--sax-green);width:24px}.consumption-legend span:nth-child(2) i{border-top:3px dashed var(--forecast)}.consumption-legend span:nth-child(3) i{background:var(--sunrise);border:0;border-radius:50%;width:10px;height:10px}.consumption-plot{cursor:crosshair;color:var(--sax-muted);touch-action:pan-y;position:relative}.consumption-plot svg{display:block}.consumption-plot:focus-visible{outline:2px solid var(--sax-green);outline-offset:3px;border-radius:6px}.consumption-tip{background:var(--sax-surface);border:1px solid var(--sax-border);box-shadow:var(--sax-shadow);text-align:center;pointer-events:none;border-radius:8px;width:max-content;max-width:100%;padding:5px 10px;position:absolute;top:0;left:50%;transform:translate(-50%)}.consumption-empty{text-align:center;color:var(--sax-muted);padding:32px 0}"]]]);
//#endregion
//#region src/useConsumption.ts
function hx(e) {
	let t = Fn(xs), n = /* @__PURE__ */ Kt(), r = /* @__PURE__ */ R(), i = /* @__PURE__ */ R(), a = /* @__PURE__ */ Kt({ days: 1 }), o = X(() => t?.ready.value ?? !0), s = 0;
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
//#region src/consumption-print.css?inline
var gx = "@page{size:A4;margin:14mm;@bottom-right{content:counter(page) \" / \" counter(pages);font:9pt system-ui,sans-serif;color:#445860}}body{color:#142f33;--sax-green:#007460;--forecast:#7550ce;--sunrise:#ce7900;-webkit-print-color-adjust:exact;-moz-print-color-adjust:exact;print-color-adjust:exact;font:10pt/1.45 system-ui,sans-serif}h1{color:var(--sax-green);margin:0;font-size:20pt;line-height:1.2}h3{margin-top:1em;font-size:13pt}.consumption-legend{flex-wrap:wrap;gap:20px;display:flex}.consumption-legend i{border-top:3px solid var(--sax-green);width:20px;margin:0 6px 3px 0;display:inline-block}.consumption-legend span:nth-child(2) i{border-top:3px dashed var(--forecast)}.consumption-legend span:nth-child(3) i{border-color:var(--sunrise)}.consumption-plot svg{max-height:60mm;display:block}.consumption-chart,.consumption-stats,.consumption-quality,tr{break-inside:avoid}.consumption-stats{background:#eef9f5;flex-wrap:wrap;gap:4mm;padding:3mm;display:flex}.consumption-stats div{white-space:nowrap;flex:1}dd{margin:0;font-size:12pt;font-weight:600}table{border-collapse:collapse;width:100%}th,td{text-align:right;border-bottom:1px solid #d5e0e0;padding:1.5mm 1mm;font-size:9pt}th:first-child{text-align:left}thead{display:table-header-group}small{display:block}.consumption-values h3{break-after:avoid}", _x = { class: "consumption-view" }, vx = { class: "consumption-heading" }, yx = ["href"], bx = ["disabled"], xx = {
	key: 0,
	role: "alert",
	class: "consumption-error"
}, Sx = {
	role: "status",
	"aria-live": "polite",
	class: "consumption-progress"
}, Cx = { class: "status-layout" }, wx = { class: "status-metric" }, Tx = { class: "status-caption" }, Ex = { class: "status-message" }, Dx = { key: 0 }, Ox = { key: 1 }, kx = { class: "status-fact" }, Ax = { class: "status-fact" }, jx = ["aria-busy"], Mx = { class: "card-heading" }, Nx = { key: 0 }, Px = { class: "status-switch" }, Fx = ["checked", "disabled"], Ix = { class: "status-switch" }, Lx = ["checked", "disabled"], Rx = { class: "consumption-info" }, zx = { key: 0 }, Bx = ["disabled"], Vx = { id: "delete-consumption" }, Hx = { method: "dialog" }, Ux = { autofocus: "" }, Wx = ["disabled"], Gx = { class: "sax-card consumption-analysis" }, Kx = { class: "consumption-heading" }, qx = { class: "card-heading" }, Jx = ["aria-label"], Yx = [
	"disabled",
	"aria-pressed",
	"onClick"
], Xx = ["aria-pressed", "disabled"], Zx = ["min", "max"], Qx = ["min", "max"], $x = ["disabled"], eS = { class: "print-only" }, tS = { class: "consumption-stats" }, nS = { key: 0 }, rS = { class: "consumption-quality" }, iS = { class: "print-only" }, aS = { class: "consumption-stats" }, oS = { class: "consumption-values" }, sS = { class: "print-only" }, cS = { class: "consumption-scroll" }, lS = { key: 0 }, uS = { key: 1 }, dS = { key: 0 }, fS = { class: "consumption-actions" }, pS = ["disabled"], mS = ["disabled"], hS = {
	key: 1,
	role: "alert"
}, gS = /*#__PURE__*/ To(/* @__PURE__ */ V({
	__name: "ConsumptionView",
	props: {
		hass: { type: Object },
		entryId: { type: String },
		language: { type: String },
		basePath: { type: String }
	},
	emits: ["navigate"],
	setup(e) {
		let t = e, { data: n, pending: r, failure: i, load: a, change: o, selection: s } = hx(t), c = X(() => t.language === "de"), l = X(() => Lb(t.language, n.value?.zone ?? "UTC")), u = X(() => n.value ? Ib(n.value) : null), d = X(() => n.value?.preview), f = /* @__PURE__ */ R(), p = /* @__PURE__ */ R(), m = /* @__PURE__ */ R(!1), h = /* @__PURE__ */ R(!1), g = X(() => n.value?.bounds), _ = /* @__PURE__ */ R(""), v = /* @__PURE__ */ R(""), y = X(() => n.value?.nights.at(-1)?.date), b = X(() => r.value === "load"), x = X(() => !!r.value && !b.value), S = X(() => c.value ? "Verbrauchsprognose" : "Consumption forecast"), C = X(() => t.basePath + "/laden"), w = X(() => !!u.value?.nights.some((e) => e.slots.some((e) => e.actual !== null || e.predicted !== null))), T = X(() => d.value ? {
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
			let n = Fb(e, t);
			return (n !== null && n > 0 ? "+" : "") + l.value.kwh(n, !0);
		}
		function ee() {
			if (!u.value || !n.value) return;
			let e = zb(u.value.nights, n.value.zone, t.language), r = document.createElement("a");
			r.download = "SAX-Power-" + n.value.nights[0].date + "-" + y.value + ".csv", r.href = URL.createObjectURL(new Blob([e], { type: "text/csv;charset=utf-8" })), r.click(), window.setTimeout(() => URL.revokeObjectURL(r.href), 1e3);
		}
		function M() {
			if (!p.value) return;
			let e = window.open("", "_blank");
			if (m.value = !e, e) try {
				e.opener = null;
				let n = e.document;
				n.documentElement.lang = t.language, n.title = "SAX Power · " + S.value + " · " + D.value;
				let r = n.createElement("style");
				r.textContent = gx, n.head.append(r);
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
		}), (t, y) => (W(), G("div", _x, [
			K("div", vx, [K("a", {
				href: C.value,
				class: "consumption-back",
				onClick: y[0] ||= (e) => t.$emit("navigate", e, C.value)
			}, [q(Z, { name: "next" }), J(L(c.value ? "Laden" : "Charging"), 1)], 8, yx), K("button", {
				type: "button",
				class: "consumption-refresh",
				disabled: !!z(r),
				onClick: y[1] ||= (e) => z(a)()
			}, [q(Z, { name: "cycle" }), J(L(c.value ? "Aktualisieren" : "Refresh"), 1)], 8, bx)]),
			z(i) || z(n)?.error ? (W(), G("p", xx, L(z(i) === "save" ? c.value ? "Änderung fehlgeschlagen. Prüfe die bestätigten Einstellungen." : "Update failed. Check the confirmed settings." : c.value ? "Verbrauchsdaten nicht verfügbar. Prüfe Berechtigungen und lokalen Speicher." : "Consumption data unavailable. Check permissions and local storage."), 1)) : Y("", !0),
			K("p", Sx, L(x.value ? c.value ? "Änderung wird gespeichert …" : "Saving changes …" : b.value ? c.value ? "Verbrauchsdaten werden geladen …" : "Loading consumption data …" : ""), 1),
			z(n) && d.value && u.value ? (W(), G(U, { key: 1 }, [K("div", Cx, [q(Vu, {
				icon: "chart",
				title: S.value
			}, {
				facts: jn(() => [K("div", kx, [K("span", null, L(c.value ? "Über dem SOC-Puffer" : "Above SOC reserve"), 1), K("strong", null, L(l.value.kwh(d.value.available)), 1)]), K("div", Ax, [K("span", null, L(c.value ? "Geplante Netzladung" : "Planned grid charge"), 1), K("strong", null, L(l.value.kwh(d.value.grid)), 1)])]),
				default: jn(() => [d.value.need !== null && d.value.solar !== null ? (W(), G(U, { key: 0 }, [
					K("strong", wx, L(l.value.kwh(d.value.need)), 1),
					K("div", Tx, [q(Z, { name: "sun" }), J(L(c.value ? "Bis zum Solarstrom " : "Until solar starts ") + L(l.value.solarTime(z(n).now, d.value.solar)), 1)]),
					K("p", null, L(T.value), 1)
				], 64)) : (W(), G(U, { key: 1 }, [K("strong", Ex, L(z(n).recording ? c.value ? "Prognose ausstehend" : "Forecast pending" : c.value ? "Aufzeichnung aus" : "Recording off"), 1), d.value.reason === "off" ? (W(), G("p", Ox, L(c.value ? "Starte die Aufzeichnung, um Vergleichstage zu sammeln." : "Start recording to collect comparable days."), 1)) : (W(), G("p", Dx, L(T.value), 1))], 64))]),
				_: 1
			}, 8, ["title"]), K("section", {
				class: "sax-card consumption-settings",
				"aria-busy": x.value
			}, [
				K("h2", Mx, [q(Z, {
					name: "clock",
					badge: ""
				}), J(L(c.value ? "Aufzeichnung & Planung" : "Recording & planning"), 1)]),
				z(n).can_edit ? Y("", !0) : (W(), G("p", Nx, L(c.value ? "Du hast für diesen Speicher nur Leserechte." : "You have read-only access to this battery."), 1)),
				K("label", Px, [J(L(c.value ? "Verbrauch aufzeichnen" : "Record consumption"), 1), K("input", {
					type: "checkbox",
					role: "switch",
					checked: z(n).recording,
					disabled: !z(n).can_edit || !!z(r),
					onChange: y[2] ||= (e) => z(o)("recording", e)
				}, null, 40, Fx)]),
				K("p", null, L(c.value ? "Viertelstundenwerte bleiben bis zu 24 Monate lokal gespeichert." : "Quarter-hour readings are kept locally for up to 24 months."), 1),
				K("label", Ix, [J(L(c.value ? "Für Ladeplanung verwenden" : "Use for charging plans"), 1), K("input", {
					type: "checkbox",
					role: "switch",
					checked: z(n).planning,
					disabled: !z(n).can_edit || !z(n).recording || !!z(r),
					onChange: y[3] ||= (e) => z(o)("planning", e)
				}, null, 40, Lx)]),
				K("p", null, L(c.value ? "Gilt bei „Bis zum Solarstrom“ für neue Pläne mit ausreichender Historie." : "Applies to new “Until solar starts” plans with sufficient history."), 1),
				K("div", Rx, [K("details", null, [
					K("summary", null, L(c.value ? "Vergleichstage" : "Comparable days") + " · " + L(z(n).comparison.used.length), 1),
					K("strong", null, L(l.value.clock(z(n).comparison.start)) + " – " + L(l.value.clock(z(n).comparison.start + z(900))) + " · " + L(z(n).comparison.watts === null ? "—" : Math.round(z(n).comparison.watts) + " W"), 1),
					K("p", null, L(c.value ? "Für jede Viertelstunde zählt der Median von mindestens drei Tagen im Umkreis von 21 Kalendertagen, auch aus Vorjahren. Montag bis Freitag und Wochenenden werden getrennt betrachtet." : "Each quarter uses the median of at least three days within 21 calendar days, including previous years. Weekdays and weekends are separate."), 1),
					z(n).comparison.used.length ? (W(), G("p", zx, L(c.value ? "Passend" : "Matching") + " · " + L(z(n).comparison.used.map(l.value.day).join(", ")), 1)) : Y("", !0),
					(W(!0), G(U, null, H(E.value, (e) => (W(), G("details", { key: e.name }, [K("summary", null, L(e.name) + " · " + L(e.dates.length), 1), K("p", null, L(e.dates.join(", ")), 1)]))), 128))
				]), z(n).can_edit && z(n).has_history ? (W(), G("button", {
					key: 0,
					type: "button",
					disabled: !!z(r),
					onClick: y[4] ||= (e) => f.value?.showModal()
				}, L(c.value ? "Historie löschen" : "Clear history"), 9, Bx)) : Y("", !0)]),
				K("dialog", {
					ref_key: "settings",
					ref: f,
					"aria-labelledby": "delete-consumption"
				}, [
					K("h2", Vx, L(c.value ? "Verbrauchshistorie löschen?" : "Delete consumption history?"), 1),
					K("p", null, L(c.value ? "Alle Messwerte und gespeicherten Prognosen dieses Geräts werden endgültig gelöscht. Die Schalter bleiben unverändert." : "Permanently delete all readings and saved forecasts for this device. Both switches keep their settings."), 1),
					K("form", Hx, [K("button", Ux, L(c.value ? "Abbrechen" : "Cancel"), 1), K("button", {
						disabled: !!z(r),
						class: "consumption-delete",
						onClick: y[5] ||= (e) => z(o)("clear")
					}, L(c.value ? "Endgültig löschen" : "Delete permanently"), 9, Wx)])
				], 512)
			], 8, jx)]), K("section", Gx, [
				K("div", Kx, [K("h2", qx, [q(Z, {
					name: "chart",
					badge: ""
				}), J(L(c.value ? "Verbrauch im Verlauf" : "Consumption over time"), 1)]), K("div", {
					class: "consumption-periods",
					role: "group",
					"aria-label": c.value ? "Zeitraum" : "Period"
				}, [(W(), G(U, null, H([
					1,
					7,
					30
				], (e) => K("button", {
					key: e,
					disabled: !!z(r),
					"aria-pressed": !h.value && "days" in z(s) && z(s).days === e,
					onClick: (t) => O(e)
				}, L(e === 1 ? c.value ? "Nacht" : "Night" : e + (c.value ? " Nächte" : " nights")), 9, Yx)), 64)), K("button", {
					"aria-pressed": h.value,
					disabled: !!z(r),
					onClick: k
				}, L(c.value ? "Zeitraum" : "Custom"), 9, Xx)], 8, Jx)]),
				h.value ? (W(), G("form", {
					key: 0,
					class: "consumption-range",
					onSubmit: fo(A, ["prevent"])
				}, [
					K("label", null, [J(L(c.value ? "Von" : "From"), 1), Mn(K("input", {
						type: "date",
						"onUpdate:modelValue": y[6] ||= (e) => _.value = e,
						required: "",
						min: g.value?.min,
						max: v.value || g.value?.max
					}, null, 8, Zx), [[eo, _.value]])]),
					K("label", null, [J(L(c.value ? "Bis" : "To"), 1), Mn(K("input", {
						type: "date",
						"onUpdate:modelValue": y[7] ||= (e) => v.value = e,
						required: "",
						min: _.value || g.value?.min,
						max: g.value?.max
					}, null, 8, Qx), [[eo, v.value]])]),
					K("button", { disabled: !!z(r) }, L(c.value ? "Zeitraum anzeigen" : "Show period"), 9, $x)
				], 32)) : Y("", !0),
				K("div", {
					ref_key: "printArea",
					ref: p,
					class: "consumption-report"
				}, [
					K("h3", null, L(D.value), 1),
					K("p", eS, L(c.value ? "Stand" : "As of") + " " + L(l.value.stamp(z(n).now)) + " · " + L(z(n).zone), 1),
					q(mx, {
						language: e.language,
						zone: z(n).zone,
						nights: u.value.nights
					}, null, 8, [
						"language",
						"zone",
						"nights"
					]),
					K("dl", tS, [
						K("div", null, [K("dt", null, L(c.value ? "Gemessen" : "Measured"), 1), K("dd", null, L(l.value.kwh(u.value.actual)), 1)]),
						K("div", null, [K("dt", null, L(c.value ? "Prognose" : "Forecast"), 1), K("dd", null, L(l.value.kwh(u.value.predicted)), 1)]),
						K("div", null, [K("dt", null, L(c.value ? "Abweichung" : "Difference"), 1), K("dd", null, L(j(u.value.actual, u.value.predicted)), 1)]),
						K("div", null, [K("dt", null, L(c.value ? "Messabdeckung" : "Coverage"), 1), K("dd", null, L(l.value.percent(u.value.coverage, u.value.elapsed)), 1)])
					]),
					u.value.measuredTotal !== null && u.value.actual !== null && u.value.measuredTotal - u.value.actual > 5e-4 ? (W(), G("p", nS, L(c.value ? "Gesamter gemessener Restbedarf einschließlich Zeiten ohne Prognose" : "Total measured residual demand including times without a forecast") + " · " + L(l.value.kwh(u.value.measuredTotal)), 1)) : Y("", !0),
					K("p", null, L(c.value ? "Jeweils 12 Uhr am Vortag bis 12 Uhr am gewählten Datum" : "From noon on the previous day to noon on the selected date") + " · " + L(z(n).zone) + ". " + L(c.value ? "Verglichen werden nur Zeiten mit Messung und Prognose. Positive Werte bedeuten eine Überschätzung. Fehlt für eine Viertelstunde das saisonale Profil, zeigt die Kurve die Kurzzeitschätzung." : "Only periods with readings and forecasts are compared. Positive differences indicate overestimates. The chart uses the short-term estimate when a quarter has no seasonal profile."), 1),
					K("p", null, L(c.value ? "Der Speicher erfasst den Restbedarf nach direktem Solarverbrauch. Bei leerem Speicher zählt der bereinigte Netzbezug. Fehlende Messzeiten bleiben offen." : "The battery measures demand after direct solar consumption. When empty, adjusted grid import is used. Missing readings remain gaps."), 1),
					K("details", rS, [
						K("summary", null, L(c.value ? "Prognosegüte" : "Forecast accuracy") + " · " + L(u.value.count) + " " + L(c.value ? "Viertelstunden" : "quarters"), 1),
						K("h3", iS, L(c.value ? "Prognosegüte" : "Forecast accuracy") + " · " + L(u.value.count) + " " + L(c.value ? "Viertelstunden" : "quarter hours"), 1),
						K("p", null, L(c.value ? "Mittlerer absoluter Fehler beider Schätzungen auf denselben abgeschlossenen Viertelstunden. Verglichen wird die letzte Schätzung vor Intervallbeginn." : "Mean absolute error for both methods over the same completed quarters, using the last forecast issued before each interval."), 1),
						K("dl", aS, [
							K("div", null, [K("dt", null, L(c.value ? "Saisonal" : "Seasonal"), 1), K("dd", null, L(l.value.kwh(u.value.seasonalError, !0)), 1)]),
							K("div", null, [K("dt", null, L(c.value ? "Kurzzeit" : "Short-term"), 1), K("dd", null, L(l.value.kwh(u.value.shortError, !0)), 1)]),
							K("div", null, [K("dt", null, L(c.value ? "Vergleichsabdeckung" : "Paired coverage"), 1), K("dd", null, L(l.value.percent(u.value.paired, u.value.elapsed)), 1)])
						])
					]),
					K("details", oS, [
						K("summary", null, [J(L(c.value ? "Werte als Tabelle" : "View data table") + " ", 1), K("small", null, " · " + L(c.value ? "Aufgeklappt auch im PDF" : "Expand to include in PDF"), 1)]),
						K("h3", sS, L(c.value ? "Messwerte und Prognosen" : "Readings and forecasts"), 1),
						K("div", cS, [K("table", null, [K("thead", null, [K("tr", null, [
							K("th", null, L(u.value.nights.length === 1 ? c.value ? "Uhrzeit" : "Time" : c.value ? "Nacht zum" : "Night ending"), 1),
							K("th", null, L(c.value ? "Gemessen" : "Measured"), 1),
							K("th", null, L(c.value ? "Prognose" : "Forecast"), 1),
							K("th", null, L(c.value ? "Abweichung" : "Difference"), 1),
							K("th", null, L(c.value ? "Abdeckung" : "Coverage"), 1)
						])]), u.value.nights.length === 1 ? (W(), G("tbody", lS, [(W(!0), G(U, null, H(u.value.nights[0].slots, (e) => (W(), G("tr", { key: e.start }, [
							K("th", null, [u.value.nights[0].end - u.value.nights[0].start === 86400 ? (W(), G(U, { key: 1 }, [J(L(l.value.clock(e.start)) + "–" + L(l.value.clock(e.start + z(900))), 1)], 64)) : (W(), G(U, { key: 0 }, [J(L(l.value.withZone(e.start)), 1)], 64))]),
							K("td", null, L(l.value.kwh(e.actual, !0)), 1),
							K("td", null, L(l.value.kwh(e.predicted, !0)), 1),
							K("td", null, L(j(e.actual, e.predicted)), 1),
							K("td", null, L(e.status === "future" ? "—" : l.value.percent(e.seconds, z(900))), 1)
						]))), 128))])) : (W(), G("tbody", uS, [(W(!0), G(U, null, H(u.value.nights, (e) => (W(), G("tr", { key: e.start }, [
							K("th", null, L(l.value.day(e.date)), 1),
							K("td", null, L(l.value.kwh(e.actual)), 1),
							K("td", null, L(l.value.kwh(e.predicted)), 1),
							K("td", null, L(j(e.actual, e.predicted)), 1),
							K("td", null, [J(L(l.value.percent(e.seconds, e.end - e.start)) + " ", 1), e.seconds < e.end - e.start - .01 ? (W(), G("small", dS, L(c.value ? "unvollständig" : "incomplete"), 1)) : Y("", !0)])
						]))), 128))]))])])
					])
				], 512),
				K("div", fS, [K("button", {
					disabled: !w.value || !!z(r),
					onClick: M
				}, [q(Z, { name: "download" }), J(L(c.value ? "Als PDF exportieren" : "Export as PDF"), 1)], 8, pS), K("button", {
					disabled: !w.value || !!z(r),
					onClick: ee
				}, [q(Z, { name: "download" }), J(L(c.value ? "CSV herunterladen" : "Download CSV"), 1)], 8, mS)]),
				m.value ? (W(), G("p", hS, L(c.value ? "Druckansicht konnte nicht geöffnet werden. Bitte Pop-ups zulassen." : "Unable to open the print view. Allow pop-ups to export."), 1)) : Y("", !0)
			])], 64)) : Y("", !0)
		]));
	}
}), [["styles", [".consumption-view{font-variant-numeric:tabular-nums;grid-template-columns:minmax(0,1fr);gap:16px;min-width:0;line-height:1.45;display:grid}.consumption-heading,.consumption-info,.consumption-actions,.consumption-range,.consumption-settings form{flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px 18px;display:flex}.consumption-view>.consumption-heading{margin-block:-10px -8px}.consumption-view :is(button,input[type=date]),.consumption-back{min-height:44px;font:inherit;background:var(--sax-surface);color:var(--sax-green);border:1px solid var(--sax-border);cursor:pointer;border-radius:11px;justify-content:center;align-items:center;gap:7px;padding:8px 14px;font-weight:550;text-decoration:none;display:inline-flex}.consumption-view button:hover:not(:disabled){background:color-mix(in srgb, var(--sax-green) 8%, var(--sax-surface))}.consumption-view button:disabled{opacity:.55;cursor:default}.consumption-view .consumption-back,.consumption-view .consumption-refresh,.consumption-info button{background:0 0;border:0;padding:4px}.consumption-back svg{transform:rotate(180deg)}.consumption-view .consumption-progress:empty{display:none}.consumption-view .consumption-progress{color:var(--sax-green);margin:0}.consumption-view .consumption-error,.consumption-view .consumption-delete{color:var(--error-color,#b53232)}.consumption-view .consumption-settings,.consumption-analysis{padding:clamp(16px,2.4cqw,26px)}.consumption-view .card-heading{min-height:44px;margin:0}.consumption-settings .status-switch{cursor:pointer;justify-content:space-between;margin-top:8px;font-size:16px}.consumption-settings p,.consumption-report p{color:var(--sax-muted);margin:4px 0 12px}.consumption-settings .status-switch+p{margin-top:-2px}.consumption-info{border-top:1px solid var(--sax-border);align-items:flex-start;padding-top:6px}.consumption-info details{flex:1;min-width:0}.consumption-info details[open]{flex-basis:100%}.consumption-view summary{color:var(--sax-green);cursor:pointer;min-height:44px;padding:12px 0;font-weight:550}.consumption-info button{color:var(--sax-muted);font-weight:400}.consumption-settings dialog{background:var(--sax-surface);border:1px solid var(--sax-border);color:inherit;border-radius:var(--sax-radius);max-width:min(430px,90%);padding:24px}.consumption-settings dialog::backdrop{background:#071d2480}.consumption-view .consumption-periods{flex-wrap:wrap;gap:4px;display:flex}.consumption-periods button{color:inherit;border:0}.consumption-view .consumption-periods button[aria-pressed=true],.consumption-view .consumption-periods button[aria-pressed=true]:hover{color:#fff;background:#007460}.consumption-range{justify-content:flex-start;align-items:flex-end;margin:12px 0}.consumption-range label{flex:1;gap:4px;min-width:138px;max-width:230px;display:grid}.consumption-range input[type=date]{min-width:0;color:inherit;width:100%;padding-inline:8px}.consumption-report h3{margin:14px 0 4px;font-size:16px;font-weight:550}.consumption-stats{background:color-mix(in srgb, var(--sax-green) 6%, var(--sax-surface));border-radius:14px;grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr));gap:12px;padding:16px 20px;font-size:14px;display:grid}.consumption-stats dt{color:var(--sax-muted)}.consumption-stats dd{letter-spacing:-.02em;margin:4px 0 0;font-size:clamp(17px,2cqw,22px);font-weight:550}.consumption-report>details{border-top:1px solid var(--sax-border)}.consumption-report .print-only{display:none}.consumption-scroll{max-height:410px;overflow:auto}.consumption-report table{border-collapse:collapse;white-space:nowrap;width:100%;font-size:14px}.consumption-report :is(td,th){border-bottom:1px solid var(--sax-border);text-align:right;padding:8px}.consumption-report th{font-weight:550}.consumption-report th:first-child{text-align:left}.consumption-report thead{background:var(--sax-surface);color:var(--sax-muted);position:sticky;top:0}.consumption-actions{justify-content:flex-end;gap:8px;margin-top:8px}@container sax-content (width<=610px){.consumption-stats{grid-template-columns:repeat(2,minmax(0,1fr));padding:14px}.consumption-periods{width:100%}.consumption-periods button{flex:auto;padding-inline:5px;font-size:14px}.consumption-actions button{width:100%}.consumption-settings .status-switch{font-size:15px}}@container sax-content (width<=380px){.consumption-view .consumption-periods{grid-template-columns:1fr 1fr;display:grid}}"]]]), _S = ["lang"], vS = { class: "topbar" }, yS = { class: "header" }, bS = ["aria-label"], xS = { class: "brand" }, SS = { class: "brand-icon" }, CS = ["aria-label"], wS = [
	"href",
	"aria-current",
	"onClick"
], TS = {
	key: 0,
	class: "status",
	role: "alert"
}, ES = { class: "page-title" }, DS = {
	key: 0,
	class: "status",
	role: "status"
}, OS = {
	class: "status",
	role: "status"
}, kS = ["href"], AS = {
	key: 7,
	class: "status"
}, jS = ["href"], MS = /* @__PURE__ */ Wa(/* @__PURE__ */ To(/* @__PURE__ */ V({
	__name: "Panel.ce",
	props: {
		hass: { type: Object },
		narrow: { type: Boolean },
		panel: { type: Object },
		route: { type: Object }
	},
	setup(e) {
		let t = e, n = qa(), r = Ts(() => t.hass, () => t.panel?.config?.entry_id);
		Pn(xs, r);
		let i = X(() => t.hass?.language.toLowerCase().startsWith("de") ? "de" : "en"), a = X(() => ps[i.value]), o = X(() => !t.hass?.kioskMode && (t.narrow || t.hass?.dockedSidebar === "always_hidden")), s = X(() => `/${t.panel?.url_path || "sax-power-vue"}`), c = /* @__PURE__ */ R(t.route?.path ?? window.location.pathname), l = X(() => fs(c.value, s.value)), u = X(() => ["dynamisches-laden", "ladeautomatik"].includes(l.value) ? "stromtarif" : l.value), d = X(() => u.value === "tarifvergleich");
		B([() => r.ready.value, () => {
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
		let f = X(() => ds.find((e) => e.path === u.value)), p = X(() => {
			let e = f.value;
			return e && "parent" in e ? e.parent : e?.path;
		}), m = /* @__PURE__ */ R();
		B(() => t.route?.path, (e) => {
			e !== void 0 && (c.value = e);
		}), B([l, u], ([e, t]) => {
			if (e === t) return;
			let n = `${s.value}/${t}`;
			c.value = n, window.history.replaceState(null, "", n), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !0 } })), yn(() => m.value?.focus());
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
			e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || (e.preventDefault(), window.location.pathname !== t && (window.history.pushState(null, "", t), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !1 } }))), h(), yn(() => m.value?.focus()));
		}
		function _() {
			n?.dispatchEvent(new CustomEvent("hass-toggle-menu", {
				bubbles: !0,
				composed: !0
			}));
		}
		return (t, n) => (W(), G("div", {
			class: I(["dashboard", { narrow: e.narrow }]),
			lang: i.value
		}, [K("div", vS, [K("header", yS, [o.value ? (W(), G("button", {
			key: 0,
			class: "menu-button",
			type: "button",
			"aria-label": a.value.menu,
			onClick: _
		}, [...n[2] ||= [K("svg", {
			viewBox: "0 0 24 24",
			"aria-hidden": "true"
		}, [K("path", { d: "M4 6h16M4 12h16M4 18h16" })], -1)]], 8, bS)) : Y("", !0), K("div", xS, [K("span", SS, [q(Z, { name: "battery" })]), n[3] ||= K("span", null, "SAX Power", -1)])]), K("nav", {
			class: "navigation",
			"aria-label": a.value.navigation
		}, [(W(!0), G(U, null, H(z(us), (e) => (W(), G("a", {
			key: e.path,
			href: `${s.value}/${e.path}`,
			"aria-current": p.value === e.path ? u.value === e.path ? "page" : "location" : void 0,
			onClick: (t) => g(t, `${s.value}/${e.path}`)
		}, [q(Z, { name: e.icon }, null, 8, ["name"]), J(L(e[i.value]), 1)], 8, wS))), 128))], 8, CS)]), K("main", null, [z(r).error.value && !d.value ? (W(), G("p", TS, L(z(r).error.value), 1)) : Y("", !0), (W(), G("section", {
			key: e.panel?.config?.entry_id,
			class: I(["section", { "section--overview": f.value && !d.value }]),
			"aria-labelledby": "section-heading"
		}, [
			K("div", ES, [K("h1", {
				id: "section-heading",
				ref_key: "heading",
				ref: m,
				tabindex: "-1"
			}, [f.value?.path === "tarifvergleich" ? (W(), xi(ls, {
				key: 0,
				page: f.value.path
			}, null, 8, ["page"])) : Y("", !0), J(L(f.value?.[i.value] ?? a.value.notFound), 1)], 512)]),
			(W(), xi(tr, null, [d.value ? (W(), xi(zy, {
				key: 0,
				language: i.value,
				hass: e.hass,
				"storage-scope": e.panel?.config?.entry_id
			}, null, 8, [
				"language",
				"hass",
				"storage-scope"
			])) : Y("", !0)], 1024)),
			d.value ? Y("", !0) : (W(), G(U, { key: 0 }, [e.hass ? e.panel?.config?.entry_id ? u.value === "allgemein" ? (W(), xi(ql, {
				key: 2,
				hass: e.hass,
				"entry-id": e.panel.config.entry_id,
				"base-path": s.value,
				onNavigate: g
			}, null, 8, [
				"hass",
				"entry-id",
				"base-path"
			])) : u.value === "verbrauchsprognose" ? (W(), xi(gS, {
				key: 3,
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
			])) : u.value === "netzdienliches-laden" ? (W(), xi(_d, {
				key: 4,
				"base-path": s.value,
				onNavigate: g,
				hass: e.hass
			}, null, 8, ["base-path", "hass"])) : u.value === "stromtarif" || u.value === "laden" ? (W(), xi(y_, {
				key: 5,
				"charging-only": u.value === "laden",
				"base-path": s.value,
				onNavigate: g,
				hass: e.hass
			}, null, 8, [
				"charging-only",
				"base-path",
				"hass"
			])) : u.value === "ersparnis" ? (W(), xi(Nb, {
				key: 6,
				hass: e.hass,
				"entry-id": e.panel?.config?.entry_id
			}, null, 8, ["hass", "entry-id"])) : (W(), G("div", AS, [K("p", null, L(a.value.notFoundDescription), 1), K("a", {
				href: `${s.value}/allgemein`,
				onClick: n[1] ||= (e) => g(e, `${s.value}/allgemein`)
			}, L(a.value.returnToOverview), 9, jS)])) : (W(), G(U, { key: 1 }, [K("p", OS, L(a.value.missingEntry), 1), u.value === "stromtarif" ? (W(), G("a", {
				key: 0,
				class: "status-link sax-card",
				href: s.value + "/tarifvergleich",
				onClick: n[0] ||= (e) => g(e, s.value + "/tarifvergleich")
			}, L(i.value === "de" ? "Tarifvergleich" : "Tariff comparison"), 9, kS)) : Y("", !0)], 64)) : (W(), G("p", DS, L(a.value.loading), 1))], 64))
		], 2))])], 10, _S));
	}
}), [["styles", [".entity-control{color:var(--primary-text-color,#212121);flex-wrap:wrap;align-items:center;gap:12px 24px;padding:20px;display:flex}.entity-control__description{overflow-wrap:anywhere;flex:200px;min-width:0}.entity-control__name{font-weight:500;line-height:1.5;display:block}.entity-control__value{color:var(--secondary-text-color,#666);margin:4px 0 0;font-size:.9em;line-height:1.5}.entity-control__input{flex-wrap:wrap;align-items:center;gap:8px;max-width:100%;display:flex}.entity-control__switch-target{cursor:pointer;justify-content:center;align-items:center;min-width:44px;min-height:44px;display:flex}.entity-control__switch-target:has(:disabled){cursor:not-allowed}.entity-control input,.entity-control select,.entity-control button{border:1px solid var(--divider-color,#767676);max-width:100%;min-height:44px;color:inherit;background:var(--card-background-color,#fff);font:inherit;border-radius:6px;padding:8px 12px}.entity-control input[type=number]{width:120px}.entity-control input[type=checkbox]{width:22px;height:22px;min-height:22px;accent-color:var(--primary-color,#03a9f4);cursor:pointer;flex-shrink:0;margin:0;padding:0}.entity-control button{border-color:var(--primary-color,#03a9f4);color:var(--primary-text-color,#212121);cursor:pointer}.entity-control :disabled{cursor:not-allowed;opacity:.6}.entity-control input:focus-visible,.entity-control select:focus-visible,.entity-control button:focus-visible{outline:2px solid var(--primary-color,#03a9f4);outline-offset:2px}.entity-control__feedback{color:var(--secondary-text-color,#666);flex-basis:100%;line-height:1.5}.entity-control__feedback:empty{display:none}.entity-control__feedback p{margin:0}.entity-control__error{color:var(--error-color,#b71c1c)}.entity-control__confirmation{border:1px solid var(--divider-color,#767676);background:var(--card-background-color,#fff);width:min(440px,100vw - 32px);max-height:calc(100vh - 32px);color:var(--primary-text-color,#212121);border-radius:12px;padding:24px;overflow:auto}.entity-control__confirmation::backdrop{background:#0000008c}.entity-control__confirmation h3{margin:0;font-size:20px;line-height:1.4}.entity-control__confirmation p{margin:16px 0 24px;line-height:1.6}.entity-control__confirmation-actions{justify-content:flex-end}@container sax-content (width>=860px){.entity-control{gap:8px 12px;padding:14px}.entity-control__description{flex-basis:140px}.entity-control__value{margin-top:2px;font-size:14px}.entity-control input[type=number]{width:104px}}:host :is(input,select,textarea):is([aria-invalid=true],:user-invalid:not([aria-invalid])){border-color:var(--error-color,#db4437);box-shadow:inset 0 0 0 1px var(--error-color,#db4437)}:where(.sax-card){border:1px solid var(--sax-border,var(--divider-color,#dce5e5));border-radius:var(--sax-radius,var(--ha-card-border-radius,20px));background:var(--sax-surface,var(--card-background-color,#fff));min-width:0;box-shadow:var(--sax-shadow,var(--ha-card-box-shadow,0 2px 6px #1f383c0a))}.card-heading{overflow-wrap:break-word;align-items:center;gap:12px;min-width:0;display:flex}@container sax-content (width<=520px){.card-heading{gap:9px}}", ":host{height:100%;color:var(--primary-text-color,#152e32);background:var(--primary-background-color,#f4f7f7);font-family:var(--paper-font-body1_-_font-family,-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, sans-serif);font-size:14px;display:block}*{box-sizing:border-box}.dashboard{--primary-color:var(--sax-green);--text-primary-color:var(--sax-surface);--sax-surface:var(--card-background-color,#fff);--sax-border:var(--ha-card-border-color,var(--divider-color,#dce5e5));--sax-muted:var(--secondary-text-color,#556b70);--sax-green:color-mix(in srgb, #009978 58%, var(--primary-text-color,#152e32));--sax-radius:var(--ha-card-border-radius,20px);--sax-shadow:var(--ha-card-box-shadow,0 2px 6px #1f383c0a);min-height:100%;accent-color:var(--sax-green);container:sax-panel/inline-size}.topbar{background:var(--sax-surface);border-bottom:1px solid var(--sax-border);grid-template-columns:1fr auto 1fr;align-items:center;gap:12px;min-height:70px;padding:0 clamp(16px,3cqi,40px);display:grid}.header,.brand,.navigation,.navigation a,.section-link,.page-title{align-items:center;gap:9px;display:flex}.brand{white-space:nowrap;letter-spacing:-.04em;font-size:20px;font-weight:620}.brand-icon{color:#fff;background:#006e5c;border-radius:11px;place-items:center;width:34px;height:34px;display:grid}.brand-icon svg{width:23px;height:23px}.menu-button{width:44px;height:44px;color:inherit;cursor:pointer;background:0 0;border:0;border-radius:50%;place-items:center;margin-left:-10px;display:grid}.menu-button svg{fill:none;stroke:currentColor;stroke-width:1.75px;stroke-linecap:round;width:24px;height:24px}.navigation{align-self:stretch;gap:clamp(8px,2.2cqi,32px)}.navigation a,.section-link{min-height:44px;color:var(--sax-muted);gap:7px;padding:8px;font-size:15px;font-weight:500;text-decoration:none}.navigation a{border-bottom:3px solid #0000;align-self:stretch;padding-top:11px}.navigation a[aria-current]{border-color:var(--sax-green);color:var(--sax-green);font-weight:650}.navigation a:hover,.section-link:hover{color:var(--sax-green);background:color-mix(in srgb, var(--sax-green) 6%, transparent)}a{color:inherit;text-underline-offset:3px}a:focus-visible,button:focus-visible,summary:focus-visible{outline-offset:-3px;outline:2px solid}main{max-width:1360px;margin:0 auto;padding:22px 24px 36px}.section{overflow-wrap:anywhere;container:sax-content/inline-size}.page-title{flex-wrap:wrap;justify-content:space-between;margin-bottom:12px}.section-link{color:var(--sax-green);background:var(--sax-surface);border:1px solid var(--sax-border);border-radius:11px;padding:8px 14px}.section-link svg{width:16px}.section--overview .page-title{clip-path:inset(50%);width:1px;height:1px;margin:0;position:absolute;overflow:hidden}h1,h2{letter-spacing:-.025em;font-weight:550;line-height:1.35}h1{align-items:center;gap:12px;margin:0;font-size:26px;display:flex}h1:focus{outline:none}h2{margin:0 0 12px;font-size:18px}.status{line-height:1.6}@container sax-panel (width<=920px){.topbar{grid-template-columns:1fr auto}.navigation{gap:6px}}@container sax-panel (width<=735px){.topbar{grid-template-columns:1fr;gap:0;padding:0 12px}.header{min-height:54px;padding:8px 2px 2px}.navigation{justify-content:space-between;gap:2px}.navigation a{flex:auto;justify-content:center;padding-inline:4px;font-size:14px}main{padding:16px 12px 32px}h1{gap:7px;font-size:22px}.brand{font-size:18px}}@container sax-panel (width<=490px){.navigation svg{display:none}.page-title:has(.section-link) h1{font-size:20px}.section-link{gap:3px;padding:8px;font-size:14px}}@container sax-content (width<=360px){.page-title:has(.section-link){grid-template-columns:minmax(0,1fr) auto;gap:6px;display:grid}.page-title:has(.section-link) h1{font-size:18px}}"]]]));
customElements.get("sax-power-vue-panel") || customElements.define("sax-power-vue-panel", MS);
//#endregion
export { MS as SaxPowerVuePanel };
