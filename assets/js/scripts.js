/*!
 * Webflow: Front-end site library
 * @license MIT
 * Inline scripts may access the api using an async handler:
 *   var Webflow = Webflow || [];
 *   Webflow.push(readyFunction);
 */

(() => {
  var im = Object.create;
  var qr = Object.defineProperty;
  var om = Object.getOwnPropertyDescriptor;
  var am = Object.getOwnPropertyNames;
  var sm = Object.getPrototypeOf,
    um = Object.prototype.hasOwnProperty;
  var ye = (e, t) => () => (e && (t = e((e = 0))), t);
  var h = (e, t) => () => (t || e((t = { exports: {} }).exports, t), t.exports),
    Me = (e, t) => {
      for (var r in t) qr(e, r, { get: t[r], enumerable: !0 });
    },
    ma = (e, t, r, n) => {
      if ((t && typeof t == "object") || typeof t == "function")
        for (let i of am(t))
          !um.call(e, i) &&
            i !== r &&
            qr(e, i, {
              get: () => t[i],
              enumerable: !(n = om(t, i)) || n.enumerable,
            });
      return e;
    };
  var pe = (e, t, r) => (
      (r = e != null ? im(sm(e)) : {}),
      ma(
        t || !e || !e.__esModule
          ? qr(r, "default", { value: e, enumerable: !0 })
          : r,
        e
      )
    ),
    $e = (e) => ma(qr({}, "__esModule", { value: !0 }), e);
  var ya = h(() => {
    "use strict";
    (function () {
      if (typeof window > "u") return;
      let e = window.navigator.userAgent.match(/Edge\/(\d{2})\./),
        t = e ? parseInt(e[1], 10) >= 16 : !1;
      if ("objectFit" in document.documentElement.style && !t) {
        window.objectFitPolyfill = function () {
          return !1;
        };
        return;
      }
      let n = function (a) {
          let u = window.getComputedStyle(a, null),
            l = u.getPropertyValue("position"),
            b = u.getPropertyValue("overflow"),
            f = u.getPropertyValue("display");
          (!l || l === "static") && (a.style.position = "relative"),
            b !== "hidden" && (a.style.overflow = "hidden"),
            (!f || f === "inline") && (a.style.display = "block"),
            a.clientHeight === 0 && (a.style.height = "100%"),
            a.className.indexOf("object-fit-polyfill") === -1 &&
              (a.className += " object-fit-polyfill");
        },
        i = function (a) {
          let u = window.getComputedStyle(a, null),
            l = {
              "max-width": "none",
              "max-height": "none",
              "min-width": "0px",
              "min-height": "0px",
              top: "auto",
              right: "auto",
              bottom: "auto",
              left: "auto",
              "margin-top": "0px",
              "margin-right": "0px",
              "margin-bottom": "0px",
              "margin-left": "0px",
            };
          for (let b in l)
            u.getPropertyValue(b) !== l[b] && (a.style[b] = l[b]);
        },
        o = function (a) {
          let u = a.parentNode;
          n(u),
            i(a),
            (a.style.position = "absolute"),
            (a.style.height = "100%"),
            (a.style.width = "auto"),
            a.clientWidth > u.clientWidth
              ? ((a.style.top = "0"),
                (a.style.marginTop = "0"),
                (a.style.left = "50%"),
                (a.style.marginLeft = a.clientWidth / -2 + "px"))
              : ((a.style.width = "100%"),
                (a.style.height = "auto"),
                (a.style.left = "0"),
                (a.style.marginLeft = "0"),
                (a.style.top = "50%"),
                (a.style.marginTop = a.clientHeight / -2 + "px"));
        },
        s = function (a) {
          if (typeof a > "u" || a instanceof Event)
            a = document.querySelectorAll("[data-object-fit]");
          else if (a && a.nodeName) a = [a];
          else if (typeof a == "object" && a.length && a[0].nodeName) a = a;
          else return !1;
          for (let u = 0; u < a.length; u++) {
            if (!a[u].nodeName) continue;
            let l = a[u].nodeName.toLowerCase();
            if (l === "img") {
              if (t) continue;
              a[u].complete
                ? o(a[u])
                : a[u].addEventListener("load", function () {
                    o(this);
                  });
            } else
              l === "video"
                ? a[u].readyState > 0
                  ? o(a[u])
                  : a[u].addEventListener("loadedmetadata", function () {
                      o(this);
                    })
                : o(a[u]);
          }
          return !0;
        };
      document.readyState === "loading"
        ? document.addEventListener("DOMContentLoaded", s)
        : s(),
        window.addEventListener("resize", s),
        (window.objectFitPolyfill = s);
    })();
  });
  var Ea = h(() => {
    "use strict";
    (function () {
      if (typeof window > "u") return;
      function e(n) {
        Webflow.env("design") ||
          ($("video").each(function () {
            n && $(this).prop("autoplay") ? this.play() : this.pause();
          }),
          $(".w-background-video--control").each(function () {
            n ? r($(this)) : t($(this));
          }));
      }
      function t(n) {
        n.find("> span").each(function (i) {
          $(this).prop("hidden", () => i === 0);
        });
      }
      function r(n) {
        n.find("> span").each(function (i) {
          $(this).prop("hidden", () => i === 1);
        });
      }
      $(document).ready(() => {
        let n = window.matchMedia("(prefers-reduced-motion: reduce)");
        n.addEventListener("change", (i) => {
          e(!i.matches);
        }),
          n.matches && e(!1),
          $("video:not([autoplay])").each(function () {
            $(this)
              .parent()
              .find(".w-background-video--control")
              .each(function () {
                t($(this));
              });
          }),
          $(document).on("click", ".w-background-video--control", function (i) {
            if (Webflow.env("design")) return;
            let o = $(i.currentTarget),
              s = $(`video#${o.attr("aria-controls")}`).get(0);
            if (s)
              if (s.paused) {
                let a = s.play();
                r(o),
                  a &&
                    typeof a.catch == "function" &&
                    a.catch(() => {
                      t(o);
                    });
              } else s.pause(), t(o);
          });
      });
    })();
  });
  var $n = h(() => {
    "use strict";
    window.tram = (function (e) {
      function t(d, x) {
        var R = new p.Bare();
        return R.init(d, x);
      }
      function r(d) {
        return d.replace(/[A-Z]/g, function (x) {
          return "-" + x.toLowerCase();
        });
      }
      function n(d) {
        var x = parseInt(d.slice(1), 16),
          R = (x >> 16) & 255,
          M = (x >> 8) & 255,
          S = 255 & x;
        return [R, M, S];
      }
      function i(d, x, R) {
        return (
          "#" + ((1 << 24) | (d << 16) | (x << 8) | R).toString(16).slice(1)
        );
      }
      function o() {}
      function s(d, x) {
        l("Type warning: Expected: [" + d + "] Got: [" + typeof x + "] " + x);
      }
      function a(d, x, R) {
        l("Units do not match [" + d + "]: " + x + ", " + R);
      }
      function u(d, x, R) {
        if ((x !== void 0 && (R = x), d === void 0)) return R;
        var M = R;
        return (
          we.test(d) || !Oe.test(d)
            ? (M = parseInt(d, 10))
            : Oe.test(d) && (M = 1e3 * parseFloat(d)),
          0 > M && (M = 0),
          M === M ? M : R
        );
      }
      function l(d) {
        oe.debug && window && window.console.warn(d);
      }
      function b(d) {
        for (var x = -1, R = d ? d.length : 0, M = []; ++x < R; ) {
          var S = d[x];
          S && M.push(S);
        }
        return M;
      }
      var f = (function (d, x, R) {
          function M(se) {
            return typeof se == "object";
          }
          function S(se) {
            return typeof se == "function";
          }
          function X() {}
          function ie(se, ve) {
            function J() {
              var Ce = new ce();
              return S(Ce.init) && Ce.init.apply(Ce, arguments), Ce;
            }
            function ce() {}
            ve === R && ((ve = se), (se = Object)), (J.Bare = ce);
            var le,
              be = (X[d] = se[d]),
              Qe = (ce[d] = J[d] = new X());
            return (
              (Qe.constructor = J),
              (J.mixin = function (Ce) {
                return (ce[d] = J[d] = ie(J, Ce)[d]), J;
              }),
              (J.open = function (Ce) {
                if (
                  ((le = {}),
                  S(Ce) ? (le = Ce.call(J, Qe, be, J, se)) : M(Ce) && (le = Ce),
                  M(le))
                )
                  for (var or in le) x.call(le, or) && (Qe[or] = le[or]);
                return S(Qe.init) || (Qe.init = se), J;
              }),
              J.open(ve)
            );
          }
          return ie;
        })("prototype", {}.hasOwnProperty),
        E = {
          ease: [
            "ease",
            function (d, x, R, M) {
              var S = (d /= M) * d,
                X = S * d;
              return (
                x +
                R * (-2.75 * X * S + 11 * S * S + -15.5 * X + 8 * S + 0.25 * d)
              );
            },
          ],
          "ease-in": [
            "ease-in",
            function (d, x, R, M) {
              var S = (d /= M) * d,
                X = S * d;
              return x + R * (-1 * X * S + 3 * S * S + -3 * X + 2 * S);
            },
          ],
          "ease-out": [
            "ease-out",
            function (d, x, R, M) {
              var S = (d /= M) * d,
                X = S * d;
              return (
                x +
                R * (0.3 * X * S + -1.6 * S * S + 2.2 * X + -1.8 * S + 1.9 * d)
              );
            },
          ],
          "ease-in-out": [
            "ease-in-out",
            function (d, x, R, M) {
              var S = (d /= M) * d,
                X = S * d;
              return x + R * (2 * X * S + -5 * S * S + 2 * X + 2 * S);
            },
          ],
          linear: [
            "linear",
            function (d, x, R, M) {
              return (R * d) / M + x;
            },
          ],
          "ease-in-quad": [
            "cubic-bezier(0.550, 0.085, 0.680, 0.530)",
            function (d, x, R, M) {
              return R * (d /= M) * d + x;
            },
          ],
          "ease-out-quad": [
            "cubic-bezier(0.250, 0.460, 0.450, 0.940)",
            function (d, x, R, M) {
              return -R * (d /= M) * (d - 2) + x;
            },
          ],
          "ease-in-out-quad": [
            "cubic-bezier(0.455, 0.030, 0.515, 0.955)",
            function (d, x, R, M) {
              return (d /= M / 2) < 1
                ? (R / 2) * d * d + x
                : (-R / 2) * (--d * (d - 2) - 1) + x;
            },
          ],
          "ease-in-cubic": [
            "cubic-bezier(0.550, 0.055, 0.675, 0.190)",
            function (d, x, R, M) {
              return R * (d /= M) * d * d + x;
            },
          ],
          "ease-out-cubic": [
            "cubic-bezier(0.215, 0.610, 0.355, 1)",
            function (d, x, R, M) {
              return R * ((d = d / M - 1) * d * d + 1) + x;
            },
          ],
          "ease-in-out-cubic": [
            "cubic-bezier(0.645, 0.045, 0.355, 1)",
            function (d, x, R, M) {
              return (d /= M / 2) < 1
                ? (R / 2) * d * d * d + x
                : (R / 2) * ((d -= 2) * d * d + 2) + x;
            },
          ],
          "ease-in-quart": [
            "cubic-bezier(0.895, 0.030, 0.685, 0.220)",
            function (d, x, R, M) {
              return R * (d /= M) * d * d * d + x;
            },
          ],
          "ease-out-quart": [
            "cubic-bezier(0.165, 0.840, 0.440, 1)",
            function (d, x, R, M) {
              return -R * ((d = d / M - 1) * d * d * d - 1) + x;
            },
          ],
          "ease-in-out-quart": [
            "cubic-bezier(0.770, 0, 0.175, 1)",
            function (d, x, R, M) {
              return (d /= M / 2) < 1
                ? (R / 2) * d * d * d * d + x
                : (-R / 2) * ((d -= 2) * d * d * d - 2) + x;
            },
          ],
          "ease-in-quint": [
            "cubic-bezier(0.755, 0.050, 0.855, 0.060)",
            function (d, x, R, M) {
              return R * (d /= M) * d * d * d * d + x;
            },
          ],
          "ease-out-quint": [
            "cubic-bezier(0.230, 1, 0.320, 1)",
            function (d, x, R, M) {
              return R * ((d = d / M - 1) * d * d * d * d + 1) + x;
            },
          ],
          "ease-in-out-quint": [
            "cubic-bezier(0.860, 0, 0.070, 1)",
            function (d, x, R, M) {
              return (d /= M / 2) < 1
                ? (R / 2) * d * d * d * d * d + x
                : (R / 2) * ((d -= 2) * d * d * d * d + 2) + x;
            },
          ],
          "ease-in-sine": [
            "cubic-bezier(0.470, 0, 0.745, 0.715)",
            function (d, x, R, M) {
              return -R * Math.cos((d / M) * (Math.PI / 2)) + R + x;
            },
          ],
          "ease-out-sine": [
            "cubic-bezier(0.390, 0.575, 0.565, 1)",
            function (d, x, R, M) {
              return R * Math.sin((d / M) * (Math.PI / 2)) + x;
            },
          ],
          "ease-in-out-sine": [
            "cubic-bezier(0.445, 0.050, 0.550, 0.950)",
            function (d, x, R, M) {
              return (-R / 2) * (Math.cos((Math.PI * d) / M) - 1) + x;
            },
          ],
          "ease-in-expo": [
            "cubic-bezier(0.950, 0.050, 0.795, 0.035)",
            function (d, x, R, M) {
              return d === 0 ? x : R * Math.pow(2, 10 * (d / M - 1)) + x;
            },
          ],
          "ease-out-expo": [
            "cubic-bezier(0.190, 1, 0.220, 1)",
            function (d, x, R, M) {
              return d === M
                ? x + R
                : R * (-Math.pow(2, (-10 * d) / M) + 1) + x;
            },
          ],
          "ease-in-out-expo": [
            "cubic-bezier(1, 0, 0, 1)",
            function (d, x, R, M) {
              return d === 0
                ? x
                : d === M
                ? x + R
                : (d /= M / 2) < 1
                ? (R / 2) * Math.pow(2, 10 * (d - 1)) + x
                : (R / 2) * (-Math.pow(2, -10 * --d) + 2) + x;
            },
          ],
          "ease-in-circ": [
            "cubic-bezier(0.600, 0.040, 0.980, 0.335)",
            function (d, x, R, M) {
              return -R * (Math.sqrt(1 - (d /= M) * d) - 1) + x;
            },
          ],
          "ease-out-circ": [
            "cubic-bezier(0.075, 0.820, 0.165, 1)",
            function (d, x, R, M) {
              return R * Math.sqrt(1 - (d = d / M - 1) * d) + x;
            },
          ],
          "ease-in-out-circ": [
            "cubic-bezier(0.785, 0.135, 0.150, 0.860)",
            function (d, x, R, M) {
              return (d /= M / 2) < 1
                ? (-R / 2) * (Math.sqrt(1 - d * d) - 1) + x
                : (R / 2) * (Math.sqrt(1 - (d -= 2) * d) + 1) + x;
            },
          ],
          "ease-in-back": [
            "cubic-bezier(0.600, -0.280, 0.735, 0.045)",
            function (d, x, R, M, S) {
              return (
                S === void 0 && (S = 1.70158),
                R * (d /= M) * d * ((S + 1) * d - S) + x
              );
            },
          ],
          "ease-out-back": [
            "cubic-bezier(0.175, 0.885, 0.320, 1.275)",
            function (d, x, R, M, S) {
              return (
                S === void 0 && (S = 1.70158),
                R * ((d = d / M - 1) * d * ((S + 1) * d + S) + 1) + x
              );
            },
          ],
          "ease-in-out-back": [
            "cubic-bezier(0.680, -0.550, 0.265, 1.550)",
            function (d, x, R, M, S) {
              return (
                S === void 0 && (S = 1.70158),
                (d /= M / 2) < 1
                  ? (R / 2) * d * d * (((S *= 1.525) + 1) * d - S) + x
                  : (R / 2) *
                      ((d -= 2) * d * (((S *= 1.525) + 1) * d + S) + 2) +
                    x
              );
            },
          ],
        },
        m = {
          "ease-in-back": "cubic-bezier(0.600, 0, 0.735, 0.045)",
          "ease-out-back": "cubic-bezier(0.175, 0.885, 0.320, 1)",
          "ease-in-out-back": "cubic-bezier(0.680, 0, 0.265, 1)",
        },
        y = document,
        w = window,
        A = "bkwld-tram",
        T = /[\-\.0-9]/g,
        N = /[A-Z]/,
        L = "number",
        F = /^(rgb|#)/,
        k = /(em|cm|mm|in|pt|pc|px)$/,
        q = /(em|cm|mm|in|pt|pc|px|%)$/,
        j = /(deg|rad|turn)$/,
        K = "unitless",
        Q = /(all|none) 0s ease 0s/,
        re = /^(width|height)$/,
        z = " ",
        C = y.createElement("a"),
        I = ["Webkit", "Moz", "O", "ms"],
        P = ["-webkit-", "-moz-", "-o-", "-ms-"],
        W = function (d) {
          if (d in C.style) return { dom: d, css: d };
          var x,
            R,
            M = "",
            S = d.split("-");
          for (x = 0; x < S.length; x++)
            M += S[x].charAt(0).toUpperCase() + S[x].slice(1);
          for (x = 0; x < I.length; x++)
            if (((R = I[x] + M), R in C.style))
              return { dom: R, css: P[x] + d };
        },
        V = (t.support = {
          bind: Function.prototype.bind,
          transform: W("transform"),
          transition: W("transition"),
          backface: W("backface-visibility"),
          timing: W("transition-timing-function"),
        });
      if (V.transition) {
        var te = V.timing.dom;
        if (((C.style[te] = E["ease-in-back"][0]), !C.style[te]))
          for (var ne in m) E[ne][0] = m[ne];
      }
      var U = (t.frame = (function () {
          var d =
            w.requestAnimationFrame ||
            w.webkitRequestAnimationFrame ||
            w.mozRequestAnimationFrame ||
            w.oRequestAnimationFrame ||
            w.msRequestAnimationFrame;
          return d && V.bind
            ? d.bind(w)
            : function (x) {
                w.setTimeout(x, 16);
              };
        })()),
        H = (t.now = (function () {
          var d = w.performance,
            x = d && (d.now || d.webkitNow || d.msNow || d.mozNow);
          return x && V.bind
            ? x.bind(d)
            : Date.now ||
                function () {
                  return +new Date();
                };
        })()),
        g = f(function (d) {
          function x(ae, de) {
            var Ee = b(("" + ae).split(z)),
              he = Ee[0];
            de = de || {};
            var Le = Y[he];
            if (!Le) return l("Unsupported property: " + he);
            if (!de.weak || !this.props[he]) {
              var Ue = Le[0],
                De = this.props[he];
              return (
                De || (De = this.props[he] = new Ue.Bare()),
                De.init(this.$el, Ee, Le, de),
                De
              );
            }
          }
          function R(ae, de, Ee) {
            if (ae) {
              var he = typeof ae;
              if (
                (de ||
                  (this.timer && this.timer.destroy(),
                  (this.queue = []),
                  (this.active = !1)),
                he == "number" && de)
              )
                return (
                  (this.timer = new Z({
                    duration: ae,
                    context: this,
                    complete: X,
                  })),
                  void (this.active = !0)
                );
              if (he == "string" && de) {
                switch (ae) {
                  case "hide":
                    J.call(this);
                    break;
                  case "stop":
                    ie.call(this);
                    break;
                  case "redraw":
                    ce.call(this);
                    break;
                  default:
                    x.call(this, ae, Ee && Ee[1]);
                }
                return X.call(this);
              }
              if (he == "function") return void ae.call(this, this);
              if (he == "object") {
                var Le = 0;
                Qe.call(
                  this,
                  ae,
                  function (Ie, nm) {
                    Ie.span > Le && (Le = Ie.span), Ie.stop(), Ie.animate(nm);
                  },
                  function (Ie) {
                    "wait" in Ie && (Le = u(Ie.wait, 0));
                  }
                ),
                  be.call(this),
                  Le > 0 &&
                    ((this.timer = new Z({ duration: Le, context: this })),
                    (this.active = !0),
                    de && (this.timer.complete = X));
                var Ue = this,
                  De = !1,
                  Fr = {};
                U(function () {
                  Qe.call(Ue, ae, function (Ie) {
                    Ie.active && ((De = !0), (Fr[Ie.name] = Ie.nextStyle));
                  }),
                    De && Ue.$el.css(Fr);
                });
              }
            }
          }
          function M(ae) {
            (ae = u(ae, 0)),
              this.active
                ? this.queue.push({ options: ae })
                : ((this.timer = new Z({
                    duration: ae,
                    context: this,
                    complete: X,
                  })),
                  (this.active = !0));
          }
          function S(ae) {
            return this.active
              ? (this.queue.push({ options: ae, args: arguments }),
                void (this.timer.complete = X))
              : l(
                  "No active transition timer. Use start() or wait() before then()."
                );
          }
          function X() {
            if (
              (this.timer && this.timer.destroy(),
              (this.active = !1),
              this.queue.length)
            ) {
              var ae = this.queue.shift();
              R.call(this, ae.options, !0, ae.args);
            }
          }
          function ie(ae) {
            this.timer && this.timer.destroy(),
              (this.queue = []),
              (this.active = !1);
            var de;
            typeof ae == "string"
              ? ((de = {}), (de[ae] = 1))
              : (de = typeof ae == "object" && ae != null ? ae : this.props),
              Qe.call(this, de, Ce),
              be.call(this);
          }
          function se(ae) {
            ie.call(this, ae), Qe.call(this, ae, or, tm);
          }
          function ve(ae) {
            typeof ae != "string" && (ae = "block"),
              (this.el.style.display = ae);
          }
          function J() {
            ie.call(this), (this.el.style.display = "none");
          }
          function ce() {
            this.el.offsetHeight;
          }
          function le() {
            ie.call(this),
              e.removeData(this.el, A),
              (this.$el = this.el = null);
          }
          function be() {
            var ae,
              de,
              Ee = [];
            this.upstream && Ee.push(this.upstream);
            for (ae in this.props)
              (de = this.props[ae]), de.active && Ee.push(de.string);
            (Ee = Ee.join(",")),
              this.style !== Ee &&
                ((this.style = Ee), (this.el.style[V.transition.dom] = Ee));
          }
          function Qe(ae, de, Ee) {
            var he,
              Le,
              Ue,
              De,
              Fr = de !== Ce,
              Ie = {};
            for (he in ae)
              (Ue = ae[he]),
                he in fe
                  ? (Ie.transform || (Ie.transform = {}),
                    (Ie.transform[he] = Ue))
                  : (N.test(he) && (he = r(he)),
                    he in Y ? (Ie[he] = Ue) : (De || (De = {}), (De[he] = Ue)));
            for (he in Ie) {
              if (((Ue = Ie[he]), (Le = this.props[he]), !Le)) {
                if (!Fr) continue;
                Le = x.call(this, he);
              }
              de.call(this, Le, Ue);
            }
            Ee && De && Ee.call(this, De);
          }
          function Ce(ae) {
            ae.stop();
          }
          function or(ae, de) {
            ae.set(de);
          }
          function tm(ae) {
            this.$el.css(ae);
          }
          function Ge(ae, de) {
            d[ae] = function () {
              return this.children
                ? rm.call(this, de, arguments)
                : (this.el && de.apply(this, arguments), this);
            };
          }
          function rm(ae, de) {
            var Ee,
              he = this.children.length;
            for (Ee = 0; he > Ee; Ee++) ae.apply(this.children[Ee], de);
            return this;
          }
          (d.init = function (ae) {
            if (
              ((this.$el = e(ae)),
              (this.el = this.$el[0]),
              (this.props = {}),
              (this.queue = []),
              (this.style = ""),
              (this.active = !1),
              oe.keepInherited && !oe.fallback)
            ) {
              var de = B(this.el, "transition");
              de && !Q.test(de) && (this.upstream = de);
            }
            V.backface &&
              oe.hideBackface &&
              _(this.el, V.backface.css, "hidden");
          }),
            Ge("add", x),
            Ge("start", R),
            Ge("wait", M),
            Ge("then", S),
            Ge("next", X),
            Ge("stop", ie),
            Ge("set", se),
            Ge("show", ve),
            Ge("hide", J),
            Ge("redraw", ce),
            Ge("destroy", le);
        }),
        p = f(g, function (d) {
          function x(R, M) {
            var S = e.data(R, A) || e.data(R, A, new g.Bare());
            return S.el || S.init(R), M ? S.start(M) : S;
          }
          d.init = function (R, M) {
            var S = e(R);
            if (!S.length) return this;
            if (S.length === 1) return x(S[0], M);
            var X = [];
            return (
              S.each(function (ie, se) {
                X.push(x(se, M));
              }),
              (this.children = X),
              this
            );
          };
        }),
        v = f(function (d) {
          function x() {
            var X = this.get();
            this.update("auto");
            var ie = this.get();
            return this.update(X), ie;
          }
          function R(X, ie, se) {
            return ie !== void 0 && (se = ie), X in E ? X : se;
          }
          function M(X) {
            var ie = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(X);
            return (ie ? i(ie[1], ie[2], ie[3]) : X).replace(
              /#(\w)(\w)(\w)$/,
              "#$1$1$2$2$3$3"
            );
          }
          var S = { duration: 500, ease: "ease", delay: 0 };
          (d.init = function (X, ie, se, ve) {
            (this.$el = X), (this.el = X[0]);
            var J = ie[0];
            se[2] && (J = se[2]),
              ee[J] && (J = ee[J]),
              (this.name = J),
              (this.type = se[1]),
              (this.duration = u(ie[1], this.duration, S.duration)),
              (this.ease = R(ie[2], this.ease, S.ease)),
              (this.delay = u(ie[3], this.delay, S.delay)),
              (this.span = this.duration + this.delay),
              (this.active = !1),
              (this.nextStyle = null),
              (this.auto = re.test(this.name)),
              (this.unit = ve.unit || this.unit || oe.defaultUnit),
              (this.angle = ve.angle || this.angle || oe.defaultAngle),
              oe.fallback || ve.fallback
                ? (this.animate = this.fallback)
                : ((this.animate = this.transition),
                  (this.string =
                    this.name +
                    z +
                    this.duration +
                    "ms" +
                    (this.ease != "ease" ? z + E[this.ease][0] : "") +
                    (this.delay ? z + this.delay + "ms" : "")));
          }),
            (d.set = function (X) {
              (X = this.convert(X, this.type)), this.update(X), this.redraw();
            }),
            (d.transition = function (X) {
              (this.active = !0),
                (X = this.convert(X, this.type)),
                this.auto &&
                  (this.el.style[this.name] == "auto" &&
                    (this.update(this.get()), this.redraw()),
                  X == "auto" && (X = x.call(this))),
                (this.nextStyle = X);
            }),
            (d.fallback = function (X) {
              var ie =
                this.el.style[this.name] || this.convert(this.get(), this.type);
              (X = this.convert(X, this.type)),
                this.auto &&
                  (ie == "auto" && (ie = this.convert(this.get(), this.type)),
                  X == "auto" && (X = x.call(this))),
                (this.tween = new O({
                  from: ie,
                  to: X,
                  duration: this.duration,
                  delay: this.delay,
                  ease: this.ease,
                  update: this.update,
                  context: this,
                }));
            }),
            (d.get = function () {
              return B(this.el, this.name);
            }),
            (d.update = function (X) {
              _(this.el, this.name, X);
            }),
            (d.stop = function () {
              (this.active || this.nextStyle) &&
                ((this.active = !1),
                (this.nextStyle = null),
                _(this.el, this.name, this.get()));
              var X = this.tween;
              X && X.context && X.destroy();
            }),
            (d.convert = function (X, ie) {
              if (X == "auto" && this.auto) return X;
              var se,
                ve = typeof X == "number",
                J = typeof X == "string";
              switch (ie) {
                case L:
                  if (ve) return X;
                  if (J && X.replace(T, "") === "") return +X;
                  se = "number(unitless)";
                  break;
                case F:
                  if (J) {
                    if (X === "" && this.original) return this.original;
                    if (ie.test(X))
                      return X.charAt(0) == "#" && X.length == 7 ? X : M(X);
                  }
                  se = "hex or rgb string";
                  break;
                case k:
                  if (ve) return X + this.unit;
                  if (J && ie.test(X)) return X;
                  se = "number(px) or string(unit)";
                  break;
                case q:
                  if (ve) return X + this.unit;
                  if (J && ie.test(X)) return X;
                  se = "number(px) or string(unit or %)";
                  break;
                case j:
                  if (ve) return X + this.angle;
                  if (J && ie.test(X)) return X;
                  se = "number(deg) or string(angle)";
                  break;
                case K:
                  if (ve || (J && q.test(X))) return X;
                  se = "number(unitless) or string(unit or %)";
              }
              return s(se, X), X;
            }),
            (d.redraw = function () {
              this.el.offsetHeight;
            });
        }),
        c = f(v, function (d, x) {
          d.init = function () {
            x.init.apply(this, arguments),
              this.original || (this.original = this.convert(this.get(), F));
          };
        }),
        D = f(v, function (d, x) {
          (d.init = function () {
            x.init.apply(this, arguments), (this.animate = this.fallback);
          }),
            (d.get = function () {
              return this.$el[this.name]();
            }),
            (d.update = function (R) {
              this.$el[this.name](R);
            });
        }),
        G = f(v, function (d, x) {
          function R(M, S) {
            var X, ie, se, ve, J;
            for (X in M)
              (ve = fe[X]),
                (se = ve[0]),
                (ie = ve[1] || X),
                (J = this.convert(M[X], se)),
                S.call(this, ie, J, se);
          }
          (d.init = function () {
            x.init.apply(this, arguments),
              this.current ||
                ((this.current = {}),
                fe.perspective &&
                  oe.perspective &&
                  ((this.current.perspective = oe.perspective),
                  _(this.el, this.name, this.style(this.current)),
                  this.redraw()));
          }),
            (d.set = function (M) {
              R.call(this, M, function (S, X) {
                this.current[S] = X;
              }),
                _(this.el, this.name, this.style(this.current)),
                this.redraw();
            }),
            (d.transition = function (M) {
              var S = this.values(M);
              this.tween = new ue({
                current: this.current,
                values: S,
                duration: this.duration,
                delay: this.delay,
                ease: this.ease,
              });
              var X,
                ie = {};
              for (X in this.current) ie[X] = X in S ? S[X] : this.current[X];
              (this.active = !0), (this.nextStyle = this.style(ie));
            }),
            (d.fallback = function (M) {
              var S = this.values(M);
              this.tween = new ue({
                current: this.current,
                values: S,
                duration: this.duration,
                delay: this.delay,
                ease: this.ease,
                update: this.update,
                context: this,
              });
            }),
            (d.update = function () {
              _(this.el, this.name, this.style(this.current));
            }),
            (d.style = function (M) {
              var S,
                X = "";
              for (S in M) X += S + "(" + M[S] + ") ";
              return X;
            }),
            (d.values = function (M) {
              var S,
                X = {};
              return (
                R.call(this, M, function (ie, se, ve) {
                  (X[ie] = se),
                    this.current[ie] === void 0 &&
                      ((S = 0),
                      ~ie.indexOf("scale") && (S = 1),
                      (this.current[ie] = this.convert(S, ve)));
                }),
                X
              );
            });
        }),
        O = f(function (d) {
          function x(J) {
            se.push(J) === 1 && U(R);
          }
          function R() {
            var J,
              ce,
              le,
              be = se.length;
            if (be)
              for (U(R), ce = H(), J = be; J--; )
                (le = se[J]), le && le.render(ce);
          }
          function M(J) {
            var ce,
              le = e.inArray(J, se);
            le >= 0 &&
              ((ce = se.slice(le + 1)),
              (se.length = le),
              ce.length && (se = se.concat(ce)));
          }
          function S(J) {
            return Math.round(J * ve) / ve;
          }
          function X(J, ce, le) {
            return i(
              J[0] + le * (ce[0] - J[0]),
              J[1] + le * (ce[1] - J[1]),
              J[2] + le * (ce[2] - J[2])
            );
          }
          var ie = { ease: E.ease[1], from: 0, to: 1 };
          (d.init = function (J) {
            (this.duration = J.duration || 0), (this.delay = J.delay || 0);
            var ce = J.ease || ie.ease;
            E[ce] && (ce = E[ce][1]),
              typeof ce != "function" && (ce = ie.ease),
              (this.ease = ce),
              (this.update = J.update || o),
              (this.complete = J.complete || o),
              (this.context = J.context || this),
              (this.name = J.name);
            var le = J.from,
              be = J.to;
            le === void 0 && (le = ie.from),
              be === void 0 && (be = ie.to),
              (this.unit = J.unit || ""),
              typeof le == "number" && typeof be == "number"
                ? ((this.begin = le), (this.change = be - le))
                : this.format(be, le),
              (this.value = this.begin + this.unit),
              (this.start = H()),
              J.autoplay !== !1 && this.play();
          }),
            (d.play = function () {
              this.active ||
                (this.start || (this.start = H()), (this.active = !0), x(this));
            }),
            (d.stop = function () {
              this.active && ((this.active = !1), M(this));
            }),
            (d.render = function (J) {
              var ce,
                le = J - this.start;
              if (this.delay) {
                if (le <= this.delay) return;
                le -= this.delay;
              }
              if (le < this.duration) {
                var be = this.ease(le, 0, 1, this.duration);
                return (
                  (ce = this.startRGB
                    ? X(this.startRGB, this.endRGB, be)
                    : S(this.begin + be * this.change)),
                  (this.value = ce + this.unit),
                  void this.update.call(this.context, this.value)
                );
              }
              (ce = this.endHex || this.begin + this.change),
                (this.value = ce + this.unit),
                this.update.call(this.context, this.value),
                this.complete.call(this.context),
                this.destroy();
            }),
            (d.format = function (J, ce) {
              if (((ce += ""), (J += ""), J.charAt(0) == "#"))
                return (
                  (this.startRGB = n(ce)),
                  (this.endRGB = n(J)),
                  (this.endHex = J),
                  (this.begin = 0),
                  void (this.change = 1)
                );
              if (!this.unit) {
                var le = ce.replace(T, ""),
                  be = J.replace(T, "");
                le !== be && a("tween", ce, J), (this.unit = le);
              }
              (ce = parseFloat(ce)),
                (J = parseFloat(J)),
                (this.begin = this.value = ce),
                (this.change = J - ce);
            }),
            (d.destroy = function () {
              this.stop(),
                (this.context = null),
                (this.ease = this.update = this.complete = o);
            });
          var se = [],
            ve = 1e3;
        }),
        Z = f(O, function (d) {
          (d.init = function (x) {
            (this.duration = x.duration || 0),
              (this.complete = x.complete || o),
              (this.context = x.context),
              this.play();
          }),
            (d.render = function (x) {
              var R = x - this.start;
              R < this.duration ||
                (this.complete.call(this.context), this.destroy());
            });
        }),
        ue = f(O, function (d, x) {
          (d.init = function (R) {
            (this.context = R.context),
              (this.update = R.update),
              (this.tweens = []),
              (this.current = R.current);
            var M, S;
            for (M in R.values)
              (S = R.values[M]),
                this.current[M] !== S &&
                  this.tweens.push(
                    new O({
                      name: M,
                      from: this.current[M],
                      to: S,
                      duration: R.duration,
                      delay: R.delay,
                      ease: R.ease,
                      autoplay: !1,
                    })
                  );
            this.play();
          }),
            (d.render = function (R) {
              var M,
                S,
                X = this.tweens.length,
                ie = !1;
              for (M = X; M--; )
                (S = this.tweens[M]),
                  S.context &&
                    (S.render(R), (this.current[S.name] = S.value), (ie = !0));
              return ie
                ? void (this.update && this.update.call(this.context))
                : this.destroy();
            }),
            (d.destroy = function () {
              if ((x.destroy.call(this), this.tweens)) {
                var R,
                  M = this.tweens.length;
                for (R = M; R--; ) this.tweens[R].destroy();
                (this.tweens = null), (this.current = null);
              }
            });
        }),
        oe = (t.config = {
          debug: !1,
          defaultUnit: "px",
          defaultAngle: "deg",
          keepInherited: !1,
          hideBackface: !1,
          perspective: "",
          fallback: !V.transition,
          agentTests: [],
        });
      (t.fallback = function (d) {
        if (!V.transition) return (oe.fallback = !0);
        oe.agentTests.push("(" + d + ")");
        var x = new RegExp(oe.agentTests.join("|"), "i");
        oe.fallback = x.test(navigator.userAgent);
      }),
        t.fallback("6.0.[2-5] Safari"),
        (t.tween = function (d) {
          return new O(d);
        }),
        (t.delay = function (d, x, R) {
          return new Z({ complete: x, duration: d, context: R });
        }),
        (e.fn.tram = function (d) {
          return t.call(null, this, d);
        });
      var _ = e.style,
        B = e.css,
        ee = { transform: V.transform && V.transform.css },
        Y = {
          color: [c, F],
          background: [c, F, "background-color"],
          "outline-color": [c, F],
          "border-color": [c, F],
          "border-top-color": [c, F],
          "border-right-color": [c, F],
          "border-bottom-color": [c, F],
          "border-left-color": [c, F],
          "border-width": [v, k],
          "border-top-width": [v, k],
          "border-right-width": [v, k],
          "border-bottom-width": [v, k],
          "border-left-width": [v, k],
          "border-spacing": [v, k],
          "letter-spacing": [v, k],
          margin: [v, k],
          "margin-top": [v, k],
          "margin-right": [v, k],
          "margin-bottom": [v, k],
          "margin-left": [v, k],
          padding: [v, k],
          "padding-top": [v, k],
          "padding-right": [v, k],
          "padding-bottom": [v, k],
          "padding-left": [v, k],
          "outline-width": [v, k],
          opacity: [v, L],
          top: [v, q],
          right: [v, q],
          bottom: [v, q],
          left: [v, q],
          "font-size": [v, q],
          "text-indent": [v, q],
          "word-spacing": [v, q],
          width: [v, q],
          "min-width": [v, q],
          "max-width": [v, q],
          height: [v, q],
          "min-height": [v, q],
          "max-height": [v, q],
          "line-height": [v, K],
          "scroll-top": [D, L, "scrollTop"],
          "scroll-left": [D, L, "scrollLeft"],
        },
        fe = {};
      V.transform &&
        ((Y.transform = [G]),
        (fe = {
          x: [q, "translateX"],
          y: [q, "translateY"],
          rotate: [j],
          rotateX: [j],
          rotateY: [j],
          scale: [L],
          scaleX: [L],
          scaleY: [L],
          skew: [j],
          skewX: [j],
          skewY: [j],
        })),
        V.transform &&
          V.backface &&
          ((fe.z = [q, "translateZ"]),
          (fe.rotateZ = [j]),
          (fe.scaleZ = [L]),
          (fe.perspective = [k]));
      var we = /ms/,
        Oe = /s|\./;
      return (e.tram = t);
    })(window.jQuery);
  });
  var ba = h((VF, _a) => {
    "use strict";
    var cm = window.$,
      lm = $n() && cm.tram;
    _a.exports = (function () {
      var e = {};
      e.VERSION = "1.6.0-Webflow";
      var t = {},
        r = Array.prototype,
        n = Object.prototype,
        i = Function.prototype,
        o = r.push,
        s = r.slice,
        a = r.concat,
        u = n.toString,
        l = n.hasOwnProperty,
        b = r.forEach,
        f = r.map,
        E = r.reduce,
        m = r.reduceRight,
        y = r.filter,
        w = r.every,
        A = r.some,
        T = r.indexOf,
        N = r.lastIndexOf,
        L = Array.isArray,
        F = Object.keys,
        k = i.bind,
        q =
          (e.each =
          e.forEach =
            function (I, P, W) {
              if (I == null) return I;
              if (b && I.forEach === b) I.forEach(P, W);
              else if (I.length === +I.length) {
                for (var V = 0, te = I.length; V < te; V++)
                  if (P.call(W, I[V], V, I) === t) return;
              } else
                for (var ne = e.keys(I), V = 0, te = ne.length; V < te; V++)
                  if (P.call(W, I[ne[V]], ne[V], I) === t) return;
              return I;
            });
      (e.map = e.collect =
        function (I, P, W) {
          var V = [];
          return I == null
            ? V
            : f && I.map === f
            ? I.map(P, W)
            : (q(I, function (te, ne, U) {
                V.push(P.call(W, te, ne, U));
              }),
              V);
        }),
        (e.find = e.detect =
          function (I, P, W) {
            var V;
            return (
              j(I, function (te, ne, U) {
                if (P.call(W, te, ne, U)) return (V = te), !0;
              }),
              V
            );
          }),
        (e.filter = e.select =
          function (I, P, W) {
            var V = [];
            return I == null
              ? V
              : y && I.filter === y
              ? I.filter(P, W)
              : (q(I, function (te, ne, U) {
                  P.call(W, te, ne, U) && V.push(te);
                }),
                V);
          });
      var j =
        (e.some =
        e.any =
          function (I, P, W) {
            P || (P = e.identity);
            var V = !1;
            return I == null
              ? V
              : A && I.some === A
              ? I.some(P, W)
              : (q(I, function (te, ne, U) {
                  if (V || (V = P.call(W, te, ne, U))) return t;
                }),
                !!V);
          });
      (e.contains = e.include =
        function (I, P) {
          return I == null
            ? !1
            : T && I.indexOf === T
            ? I.indexOf(P) != -1
            : j(I, function (W) {
                return W === P;
              });
        }),
        (e.delay = function (I, P) {
          var W = s.call(arguments, 2);
          return setTimeout(function () {
            return I.apply(null, W);
          }, P);
        }),
        (e.defer = function (I) {
          return e.delay.apply(e, [I, 1].concat(s.call(arguments, 1)));
        }),
        (e.throttle = function (I) {
          var P, W, V;
          return function () {
            P ||
              ((P = !0),
              (W = arguments),
              (V = this),
              lm.frame(function () {
                (P = !1), I.apply(V, W);
              }));
          };
        }),
        (e.debounce = function (I, P, W) {
          var V,
            te,
            ne,
            U,
            H,
            g = function () {
              var p = e.now() - U;
              p < P
                ? (V = setTimeout(g, P - p))
                : ((V = null), W || ((H = I.apply(ne, te)), (ne = te = null)));
            };
          return function () {
            (ne = this), (te = arguments), (U = e.now());
            var p = W && !V;
            return (
              V || (V = setTimeout(g, P)),
              p && ((H = I.apply(ne, te)), (ne = te = null)),
              H
            );
          };
        }),
        (e.defaults = function (I) {
          if (!e.isObject(I)) return I;
          for (var P = 1, W = arguments.length; P < W; P++) {
            var V = arguments[P];
            for (var te in V) I[te] === void 0 && (I[te] = V[te]);
          }
          return I;
        }),
        (e.keys = function (I) {
          if (!e.isObject(I)) return [];
          if (F) return F(I);
          var P = [];
          for (var W in I) e.has(I, W) && P.push(W);
          return P;
        }),
        (e.has = function (I, P) {
          return l.call(I, P);
        }),
        (e.isObject = function (I) {
          return I === Object(I);
        }),
        (e.now =
          Date.now ||
          function () {
            return new Date().getTime();
          }),
        (e.templateSettings = {
          evaluate: /<%([\s\S]+?)%>/g,
          interpolate: /<%=([\s\S]+?)%>/g,
          escape: /<%-([\s\S]+?)%>/g,
        });
      var K = /(.)^/,
        Q = {
          "'": "'",
          "\\": "\\",
          "\r": "r",
          "\n": "n",
          "\u2028": "u2028",
          "\u2029": "u2029",
        },
        re = /\\|'|\r|\n|\u2028|\u2029/g,
        z = function (I) {
          return "\\" + Q[I];
        },
        C = /^\s*(\w|\$)+\s*$/;
      return (
        (e.template = function (I, P, W) {
          !P && W && (P = W), (P = e.defaults({}, P, e.templateSettings));
          var V = RegExp(
              [
                (P.escape || K).source,
                (P.interpolate || K).source,
                (P.evaluate || K).source,
              ].join("|") + "|$",
              "g"
            ),
            te = 0,
            ne = "__p+='";
          I.replace(V, function (p, v, c, D, G) {
            return (
              (ne += I.slice(te, G).replace(re, z)),
              (te = G + p.length),
              v
                ? (ne +=
                    `'+
((__t=(` +
                    v +
                    `))==null?'':_.escape(__t))+
'`)
                : c
                ? (ne +=
                    `'+
((__t=(` +
                    c +
                    `))==null?'':__t)+
'`)
                : D &&
                  (ne +=
                    `';
` +
                    D +
                    `
__p+='`),
              p
            );
          }),
            (ne += `';
`);
          var U = P.variable;
          if (U) {
            if (!C.test(U))
              throw new Error("variable is not a bare identifier: " + U);
          } else
            (ne =
              `with(obj||{}){
` +
              ne +
              `}
`),
              (U = "obj");
          ne =
            `var __t,__p='',__j=Array.prototype.join,print=function(){__p+=__j.call(arguments,'');};
` +
            ne +
            `return __p;
`;
          var H;
          try {
            H = new Function(P.variable || "obj", "_", ne);
          } catch (p) {
            throw ((p.source = ne), p);
          }
          var g = function (p) {
            return H.call(this, p, e);
          };
          return (
            (g.source =
              "function(" +
              U +
              `){
` +
              ne +
              "}"),
            g
          );
        }),
        e
      );
    })();
  });
  var Se = h((HF, Ra) => {
    "use strict";
    var ge = {},
      Rt = {},
      Ct = [],
      Jn = window.Webflow || [],
      ft = window.jQuery,
      He = ft(window),
      fm = ft(document),
      Ze = ft.isFunction,
      Ve = (ge._ = ba()),
      wa = (ge.tram = $n() && ft.tram),
      Xr = !1,
      ei = !1;
    wa.config.hideBackface = !1;
    wa.config.keepInherited = !0;
    ge.define = function (e, t, r) {
      Rt[e] && xa(Rt[e]);
      var n = (Rt[e] = t(ft, Ve, r) || {});
      return Ta(n), n;
    };
    ge.require = function (e) {
      return Rt[e];
    };
    function Ta(e) {
      ge.env() &&
        (Ze(e.design) && He.on("__wf_design", e.design),
        Ze(e.preview) && He.on("__wf_preview", e.preview)),
        Ze(e.destroy) && He.on("__wf_destroy", e.destroy),
        e.ready && Ze(e.ready) && dm(e);
    }
    function dm(e) {
      if (Xr) {
        e.ready();
        return;
      }
      Ve.contains(Ct, e.ready) || Ct.push(e.ready);
    }
    function xa(e) {
      Ze(e.design) && He.off("__wf_design", e.design),
        Ze(e.preview) && He.off("__wf_preview", e.preview),
        Ze(e.destroy) && He.off("__wf_destroy", e.destroy),
        e.ready && Ze(e.ready) && pm(e);
    }
    function pm(e) {
      Ct = Ve.filter(Ct, function (t) {
        return t !== e.ready;
      });
    }
    ge.push = function (e) {
      if (Xr) {
        Ze(e) && e();
        return;
      }
      Jn.push(e);
    };
    ge.env = function (e) {
      var t = window.__wf_design,
        r = typeof t < "u";
      if (!e) return r;
      if (e === "design") return r && t;
      if (e === "preview") return r && !t;
      if (e === "slug") return r && window.__wf_slug;
      if (e === "editor") return window.WebflowEditor;
      if (e === "test") return window.__wf_test;
      if (e === "frame") return window !== window.top;
    };
    var kr = navigator.userAgent.toLowerCase(),
      Aa = (ge.env.touch =
        "ontouchstart" in window ||
        (window.DocumentTouch && document instanceof window.DocumentTouch)),
      hm = (ge.env.chrome =
        /chrome/.test(kr) &&
        /Google/.test(navigator.vendor) &&
        parseInt(kr.match(/chrome\/(\d+)\./)[1], 10)),
      gm = (ge.env.ios = /(ipod|iphone|ipad)/.test(kr));
    ge.env.safari = /safari/.test(kr) && !hm && !gm;
    var Zn;
    Aa &&
      fm.on("touchstart mousedown", function (e) {
        Zn = e.target;
      });
    ge.validClick = Aa
      ? function (e) {
          return e === Zn || ft.contains(e, Zn);
        }
      : function () {
          return !0;
        };
    var Oa = "resize.webflow orientationchange.webflow load.webflow",
      vm = "scroll.webflow " + Oa;
    ge.resize = ti(He, Oa);
    ge.scroll = ti(He, vm);
    ge.redraw = ti();
    function ti(e, t) {
      var r = [],
        n = {};
      return (
        (n.up = Ve.throttle(function (i) {
          Ve.each(r, function (o) {
            o(i);
          });
        })),
        e && t && e.on(t, n.up),
        (n.on = function (i) {
          typeof i == "function" && (Ve.contains(r, i) || r.push(i));
        }),
        (n.off = function (i) {
          if (!arguments.length) {
            r = [];
            return;
          }
          r = Ve.filter(r, function (o) {
            return o !== i;
          });
        }),
        n
      );
    }
    ge.location = function (e) {
      window.location = e;
    };
    ge.env() && (ge.location = function () {});
    ge.ready = function () {
      (Xr = !0), ei ? mm() : Ve.each(Ct, Ia), Ve.each(Jn, Ia), ge.resize.up();
    };
    function Ia(e) {
      Ze(e) && e();
    }
    function mm() {
      (ei = !1), Ve.each(Rt, Ta);
    }
    var _t;
    ge.load = function (e) {
      _t.then(e);
    };
    function Sa() {
      _t && (_t.reject(), He.off("load", _t.resolve)),
        (_t = new ft.Deferred()),
        He.on("load", _t.resolve);
    }
    ge.destroy = function (e) {
      (e = e || {}),
        (ei = !0),
        He.triggerHandler("__wf_destroy"),
        e.domready != null && (Xr = e.domready),
        Ve.each(Rt, xa),
        ge.resize.off(),
        ge.scroll.off(),
        ge.redraw.off(),
        (Ct = []),
        (Jn = []),
        _t.state() === "pending" && Sa();
    };
    ft(ge.ready);
    Sa();
    Ra.exports = window.Webflow = ge;
  });
  var Pa = h((BF, La) => {
    "use strict";
    var Ca = Se();
    Ca.define(
      "brand",
      (La.exports = function (e) {
        var t = {},
          r = document,
          n = e("html"),
          i = e("body"),
          o = ".w-webflow-badge",
          s = window.location,
          a = /PhantomJS/i.test(navigator.userAgent),
          u =
            "fullscreenchange webkitfullscreenchange mozfullscreenchange msfullscreenchange",
          l;
        t.ready = function () {
          var m = n.attr("data-wf-status"),
            y = n.attr("data-wf-domain") || "";
          /\.webflow\.io$/i.test(y) && s.hostname !== y && (m = !0),
            m &&
              !a &&
              ((l = l || f()),
              E(),
              setTimeout(E, 500),
              e(r).off(u, b).on(u, b));
        };
        function b() {
          var m =
            r.fullScreen ||
            r.mozFullScreen ||
            r.webkitIsFullScreen ||
            r.msFullscreenElement ||
            !!r.webkitFullscreenElement;
          e(l).attr("style", m ? "display: none !important;" : "");
        }
        function f() {
          var m = e('<a class="w-webflow-badge"></a>').attr(
              "href",
              "https://webflow.com?utm_campaign=brandjs"
            ),
            y = e("<img>")
              .attr(
                "src",
                "https://d3e54v103j8qbb.cloudfront.net/img/webflow-badge-icon-d2.89e12c322e.svg"
              )
              .attr("alt", "")
              .css({ marginRight: "4px", width: "26px" }),
            w = e("<img>")
              .attr(
                "src",
                "https://d3e54v103j8qbb.cloudfront.net/img/webflow-badge-text-d2.c82cec3b78.svg"
              )
              .attr("alt", "Made in Webflow");
          return m.append(y, w), m[0];
        }
        function E() {
          var m = i.children(o),
            y = m.length && m.get(0) === l,
            w = Ca.env("editor");
          if (y) {
            w && m.remove();
            return;
          }
          m.length && m.remove(), w || i.append(l);
        }
        return t;
      })
    );
  });
  var Da = h((zF, Na) => {
    "use strict";
    var ri = Se();
    ri.define(
      "edit",
      (Na.exports = function (e, t, r) {
        if (
          ((r = r || {}),
          (ri.env("test") || ri.env("frame")) && !r.fixture && !ym())
        )
          return { exit: 1 };
        var n = {},
          i = e(window),
          o = e(document.documentElement),
          s = document.location,
          a = "hashchange",
          u,
          l = r.load || E,
          b = !1;
        try {
          b =
            localStorage &&
            localStorage.getItem &&
            localStorage.getItem("WebflowEditor");
        } catch {}
        b
          ? l()
          : s.search
          ? (/[?&](edit)(?:[=&?]|$)/.test(s.search) ||
              /\?edit$/.test(s.href)) &&
            l()
          : i.on(a, f).triggerHandler(a);
        function f() {
          u || (/\?edit/.test(s.hash) && l());
        }
        function E() {
          (u = !0),
            (window.WebflowEditor = !0),
            i.off(a, f),
            N(function (F) {
              e.ajax({
                url: T("https://editor-api.webflow.com/api/editor/view"),
                data: { siteId: o.attr("data-wf-site") },
                xhrFields: { withCredentials: !0 },
                dataType: "json",
                crossDomain: !0,
                success: m(F),
              });
            });
        }
        function m(F) {
          return function (k) {
            if (!k) {
              console.error("Could not load editor data");
              return;
            }
            (k.thirdPartyCookiesSupported = F),
              y(A(k.scriptPath), function () {
                window.WebflowEditor(k);
              });
          };
        }
        function y(F, k) {
          e.ajax({ type: "GET", url: F, dataType: "script", cache: !0 }).then(
            k,
            w
          );
        }
        function w(F, k, q) {
          throw (console.error("Could not load editor script: " + k), q);
        }
        function A(F) {
          return F.indexOf("//") >= 0
            ? F
            : T("https://editor-api.webflow.com" + F);
        }
        function T(F) {
          return F.replace(/([^:])\/\//g, "$1/");
        }
        function N(F) {
          var k = window.document.createElement("iframe");
          (k.src = "https://webflow.com/site/third-party-cookie-check.html"),
            (k.style.display = "none"),
            (k.sandbox = "allow-scripts allow-same-origin");
          var q = function (j) {
            j.data === "WF_third_party_cookies_unsupported"
              ? (L(k, q), F(!1))
              : j.data === "WF_third_party_cookies_supported" &&
                (L(k, q), F(!0));
          };
          (k.onerror = function () {
            L(k, q), F(!1);
          }),
            window.addEventListener("message", q, !1),
            window.document.body.appendChild(k);
        }
        function L(F, k) {
          window.removeEventListener("message", k, !1), F.remove();
        }
        return n;
      })
    );
    function ym() {
      try {
        return window.top.__Cypress__;
      } catch {
        return !1;
      }
    }
  });
  var Fa = h((KF, Ma) => {
    "use strict";
    var Em = Se();
    Em.define(
      "focus-visible",
      (Ma.exports = function () {
        function e(r) {
          var n = !0,
            i = !1,
            o = null,
            s = {
              text: !0,
              search: !0,
              url: !0,
              tel: !0,
              email: !0,
              password: !0,
              number: !0,
              date: !0,
              month: !0,
              week: !0,
              time: !0,
              datetime: !0,
              "datetime-local": !0,
            };
          function a(L) {
            return !!(
              L &&
              L !== document &&
              L.nodeName !== "HTML" &&
              L.nodeName !== "BODY" &&
              "classList" in L &&
              "contains" in L.classList
            );
          }
          function u(L) {
            var F = L.type,
              k = L.tagName;
            return !!(
              (k === "INPUT" && s[F] && !L.readOnly) ||
              (k === "TEXTAREA" && !L.readOnly) ||
              L.isContentEditable
            );
          }
          function l(L) {
            L.getAttribute("data-wf-focus-visible") ||
              L.setAttribute("data-wf-focus-visible", "true");
          }
          function b(L) {
            L.getAttribute("data-wf-focus-visible") &&
              L.removeAttribute("data-wf-focus-visible");
          }
          function f(L) {
            L.metaKey ||
              L.altKey ||
              L.ctrlKey ||
              (a(r.activeElement) && l(r.activeElement), (n = !0));
          }
          function E() {
            n = !1;
          }
          function m(L) {
            a(L.target) && (n || u(L.target)) && l(L.target);
          }
          function y(L) {
            a(L.target) &&
              L.target.hasAttribute("data-wf-focus-visible") &&
              ((i = !0),
              window.clearTimeout(o),
              (o = window.setTimeout(function () {
                i = !1;
              }, 100)),
              b(L.target));
          }
          function w() {
            document.visibilityState === "hidden" && (i && (n = !0), A());
          }
          function A() {
            document.addEventListener("mousemove", N),
              document.addEventListener("mousedown", N),
              document.addEventListener("mouseup", N),
              document.addEventListener("pointermove", N),
              document.addEventListener("pointerdown", N),
              document.addEventListener("pointerup", N),
              document.addEventListener("touchmove", N),
              document.addEventListener("touchstart", N),
              document.addEventListener("touchend", N);
          }
          function T() {
            document.removeEventListener("mousemove", N),
              document.removeEventListener("mousedown", N),
              document.removeEventListener("mouseup", N),
              document.removeEventListener("pointermove", N),
              document.removeEventListener("pointerdown", N),
              document.removeEventListener("pointerup", N),
              document.removeEventListener("touchmove", N),
              document.removeEventListener("touchstart", N),
              document.removeEventListener("touchend", N);
          }
          function N(L) {
            (L.target.nodeName && L.target.nodeName.toLowerCase() === "html") ||
              ((n = !1), T());
          }
          document.addEventListener("keydown", f, !0),
            document.addEventListener("mousedown", E, !0),
            document.addEventListener("pointerdown", E, !0),
            document.addEventListener("touchstart", E, !0),
            document.addEventListener("visibilitychange", w, !0),
            A(),
            r.addEventListener("focus", m, !0),
            r.addEventListener("blur", y, !0);
        }
        function t() {
          if (typeof document < "u")
            try {
              document.querySelector(":focus-visible");
            } catch {
              e(document);
            }
        }
        return { ready: t };
      })
    );
  });
  var Xa = h((jF, ka) => {
    "use strict";
    var qa = Se();
    qa.define(
      "focus",
      (ka.exports = function () {
        var e = [],
          t = !1;
        function r(s) {
          t &&
            (s.preventDefault(),
            s.stopPropagation(),
            s.stopImmediatePropagation(),
            e.unshift(s));
        }
        function n(s) {
          var a = s.target,
            u = a.tagName;
          return (
            (/^a$/i.test(u) && a.href != null) ||
            (/^(button|textarea)$/i.test(u) && a.disabled !== !0) ||
            (/^input$/i.test(u) &&
              /^(button|reset|submit|radio|checkbox)$/i.test(a.type) &&
              !a.disabled) ||
            (!/^(button|input|textarea|select|a)$/i.test(u) &&
              !Number.isNaN(Number.parseFloat(a.tabIndex))) ||
            /^audio$/i.test(u) ||
            (/^video$/i.test(u) && a.controls === !0)
          );
        }
        function i(s) {
          n(s) &&
            ((t = !0),
            setTimeout(() => {
              for (t = !1, s.target.focus(); e.length > 0; ) {
                var a = e.pop();
                a.target.dispatchEvent(new MouseEvent(a.type, a));
              }
            }, 0));
        }
        function o() {
          typeof document < "u" &&
            document.body.hasAttribute("data-wf-focus-within") &&
            qa.env.safari &&
            (document.addEventListener("mousedown", i, !0),
            document.addEventListener("mouseup", r, !0),
            document.addEventListener("click", r, !0));
        }
        return { ready: o };
      })
    );
  });
  var Ua = h((YF, Ga) => {
    "use strict";
    var ni = window.jQuery,
      Je = {},
      Wr = [],
      Wa = ".w-ix",
      Gr = {
        reset: function (e, t) {
          t.__wf_intro = null;
        },
        intro: function (e, t) {
          t.__wf_intro ||
            ((t.__wf_intro = !0), ni(t).triggerHandler(Je.types.INTRO));
        },
        outro: function (e, t) {
          t.__wf_intro &&
            ((t.__wf_intro = null), ni(t).triggerHandler(Je.types.OUTRO));
        },
      };
    Je.triggers = {};
    Je.types = { INTRO: "w-ix-intro" + Wa, OUTRO: "w-ix-outro" + Wa };
    Je.init = function () {
      for (var e = Wr.length, t = 0; t < e; t++) {
        var r = Wr[t];
        r[0](0, r[1]);
      }
      (Wr = []), ni.extend(Je.triggers, Gr);
    };
    Je.async = function () {
      for (var e in Gr) {
        var t = Gr[e];
        Gr.hasOwnProperty(e) &&
          (Je.triggers[e] = function (r, n) {
            Wr.push([t, n]);
          });
      }
    };
    Je.async();
    Ga.exports = Je;
  });
  var Lt = h((QF, Ba) => {
    "use strict";
    var ii = Ua();
    function Va(e, t) {
      var r = document.createEvent("CustomEvent");
      r.initCustomEvent(t, !0, !0, null), e.dispatchEvent(r);
    }
    var _m = window.jQuery,
      Ur = {},
      Ha = ".w-ix",
      bm = {
        reset: function (e, t) {
          ii.triggers.reset(e, t);
        },
        intro: function (e, t) {
          ii.triggers.intro(e, t), Va(t, "COMPONENT_ACTIVE");
        },
        outro: function (e, t) {
          ii.triggers.outro(e, t), Va(t, "COMPONENT_INACTIVE");
        },
      };
    Ur.triggers = {};
    Ur.types = { INTRO: "w-ix-intro" + Ha, OUTRO: "w-ix-outro" + Ha };
    _m.extend(Ur.triggers, bm);
    Ba.exports = Ur;
  });
  var oi = h(($F, za) => {
    var Im =
      typeof global == "object" && global && global.Object === Object && global;
    za.exports = Im;
  });
  var Be = h((ZF, Ka) => {
    var wm = oi(),
      Tm = typeof self == "object" && self && self.Object === Object && self,
      xm = wm || Tm || Function("return this")();
    Ka.exports = xm;
  });
  var Pt = h((JF, ja) => {
    var Am = Be(),
      Om = Am.Symbol;
    ja.exports = Om;
  });
  var Za = h((e1, $a) => {
    var Ya = Pt(),
      Qa = Object.prototype,
      Sm = Qa.hasOwnProperty,
      Rm = Qa.toString,
      ar = Ya ? Ya.toStringTag : void 0;
    function Cm(e) {
      var t = Sm.call(e, ar),
        r = e[ar];
      try {
        e[ar] = void 0;
        var n = !0;
      } catch {}
      var i = Rm.call(e);
      return n && (t ? (e[ar] = r) : delete e[ar]), i;
    }
    $a.exports = Cm;
  });
  var es = h((t1, Ja) => {
    var Lm = Object.prototype,
      Pm = Lm.toString;
    function Nm(e) {
      return Pm.call(e);
    }
    Ja.exports = Nm;
  });
  var dt = h((r1, ns) => {
    var ts = Pt(),
      Dm = Za(),
      Mm = es(),
      Fm = "[object Null]",
      qm = "[object Undefined]",
      rs = ts ? ts.toStringTag : void 0;
    function km(e) {
      return e == null
        ? e === void 0
          ? qm
          : Fm
        : rs && rs in Object(e)
        ? Dm(e)
        : Mm(e);
    }
    ns.exports = km;
  });
  var ai = h((n1, is) => {
    function Xm(e, t) {
      return function (r) {
        return e(t(r));
      };
    }
    is.exports = Xm;
  });
  var si = h((i1, os) => {
    var Wm = ai(),
      Gm = Wm(Object.getPrototypeOf, Object);
    os.exports = Gm;
  });
  var at = h((o1, as) => {
    function Um(e) {
      return e != null && typeof e == "object";
    }
    as.exports = Um;
  });
  var ui = h((a1, us) => {
    var Vm = dt(),
      Hm = si(),
      Bm = at(),
      zm = "[object Object]",
      Km = Function.prototype,
      jm = Object.prototype,
      ss = Km.toString,
      Ym = jm.hasOwnProperty,
      Qm = ss.call(Object);
    function $m(e) {
      if (!Bm(e) || Vm(e) != zm) return !1;
      var t = Hm(e);
      if (t === null) return !0;
      var r = Ym.call(t, "constructor") && t.constructor;
      return typeof r == "function" && r instanceof r && ss.call(r) == Qm;
    }
    us.exports = $m;
  });
  var cs = h((ci) => {
    "use strict";
    Object.defineProperty(ci, "__esModule", { value: !0 });
    ci.default = Zm;
    function Zm(e) {
      var t,
        r = e.Symbol;
      return (
        typeof r == "function"
          ? r.observable
            ? (t = r.observable)
            : ((t = r("observable")), (r.observable = t))
          : (t = "@@observable"),
        t
      );
    }
  });
  var ls = h((fi, li) => {
    "use strict";
    Object.defineProperty(fi, "__esModule", { value: !0 });
    var Jm = cs(),
      ey = ty(Jm);
    function ty(e) {
      return e && e.__esModule ? e : { default: e };
    }
    var Nt;
    typeof self < "u"
      ? (Nt = self)
      : typeof window < "u"
      ? (Nt = window)
      : typeof global < "u"
      ? (Nt = global)
      : typeof li < "u"
      ? (Nt = li)
      : (Nt = Function("return this")());
    var ry = (0, ey.default)(Nt);
    fi.default = ry;
  });
  var di = h((sr) => {
    "use strict";
    sr.__esModule = !0;
    sr.ActionTypes = void 0;
    sr.default = hs;
    var ny = ui(),
      iy = ps(ny),
      oy = ls(),
      fs = ps(oy);
    function ps(e) {
      return e && e.__esModule ? e : { default: e };
    }
    var ds = (sr.ActionTypes = { INIT: "@@redux/INIT" });
    function hs(e, t, r) {
      var n;
      if (
        (typeof t == "function" && typeof r > "u" && ((r = t), (t = void 0)),
        typeof r < "u")
      ) {
        if (typeof r != "function")
          throw new Error("Expected the enhancer to be a function.");
        return r(hs)(e, t);
      }
      if (typeof e != "function")
        throw new Error("Expected the reducer to be a function.");
      var i = e,
        o = t,
        s = [],
        a = s,
        u = !1;
      function l() {
        a === s && (a = s.slice());
      }
      function b() {
        return o;
      }
      function f(w) {
        if (typeof w != "function")
          throw new Error("Expected listener to be a function.");
        var A = !0;
        return (
          l(),
          a.push(w),
          function () {
            if (A) {
              (A = !1), l();
              var N = a.indexOf(w);
              a.splice(N, 1);
            }
          }
        );
      }
      function E(w) {
        if (!(0, iy.default)(w))
          throw new Error(
            "Actions must be plain objects. Use custom middleware for async actions."
          );
        if (typeof w.type > "u")
          throw new Error(
            'Actions may not have an undefined "type" property. Have you misspelled a constant?'
          );
        if (u) throw new Error("Reducers may not dispatch actions.");
        try {
          (u = !0), (o = i(o, w));
        } finally {
          u = !1;
        }
        for (var A = (s = a), T = 0; T < A.length; T++) A[T]();
        return w;
      }
      function m(w) {
        if (typeof w != "function")
          throw new Error("Expected the nextReducer to be a function.");
        (i = w), E({ type: ds.INIT });
      }
      function y() {
        var w,
          A = f;
        return (
          (w = {
            subscribe: function (N) {
              if (typeof N != "object")
                throw new TypeError("Expected the observer to be an object.");
              function L() {
                N.next && N.next(b());
              }
              L();
              var F = A(L);
              return { unsubscribe: F };
            },
          }),
          (w[fs.default] = function () {
            return this;
          }),
          w
        );
      }
      return (
        E({ type: ds.INIT }),
        (n = { dispatch: E, subscribe: f, getState: b, replaceReducer: m }),
        (n[fs.default] = y),
        n
      );
    }
  });
  var hi = h((pi) => {
    "use strict";
    pi.__esModule = !0;
    pi.default = ay;
    function ay(e) {
      typeof console < "u" &&
        typeof console.error == "function" &&
        console.error(e);
      try {
        throw new Error(e);
      } catch {}
    }
  });
  var ms = h((gi) => {
    "use strict";
    gi.__esModule = !0;
    gi.default = fy;
    var gs = di(),
      sy = ui(),
      l1 = vs(sy),
      uy = hi(),
      f1 = vs(uy);
    function vs(e) {
      return e && e.__esModule ? e : { default: e };
    }
    function cy(e, t) {
      var r = t && t.type,
        n = (r && '"' + r.toString() + '"') || "an action";
      return (
        "Given action " +
        n +
        ', reducer "' +
        e +
        '" returned undefined. To ignore an action, you must explicitly return the previous state.'
      );
    }
    function ly(e) {
      Object.keys(e).forEach(function (t) {
        var r = e[t],
          n = r(void 0, { type: gs.ActionTypes.INIT });
        if (typeof n > "u")
          throw new Error(
            'Reducer "' +
              t +
              '" returned undefined during initialization. If the state passed to the reducer is undefined, you must explicitly return the initial state. The initial state may not be undefined.'
          );
        var i =
          "@@redux/PROBE_UNKNOWN_ACTION_" +
          Math.random().toString(36).substring(7).split("").join(".");
        if (typeof r(void 0, { type: i }) > "u")
          throw new Error(
            'Reducer "' +
              t +
              '" returned undefined when probed with a random type. ' +
              ("Don't try to handle " +
                gs.ActionTypes.INIT +
                ' or other actions in "redux/*" ') +
              "namespace. They are considered private. Instead, you must return the current state for any unknown actions, unless it is undefined, in which case you must return the initial state, regardless of the action type. The initial state may not be undefined."
          );
      });
    }
    function fy(e) {
      for (var t = Object.keys(e), r = {}, n = 0; n < t.length; n++) {
        var i = t[n];
        typeof e[i] == "function" && (r[i] = e[i]);
      }
      var o = Object.keys(r);
      if (!1) var s;
      var a;
      try {
        ly(r);
      } catch (u) {
        a = u;
      }
      return function () {
        var l =
            arguments.length <= 0 || arguments[0] === void 0
              ? {}
              : arguments[0],
          b = arguments[1];
        if (a) throw a;
        if (!1) var f;
        for (var E = !1, m = {}, y = 0; y < o.length; y++) {
          var w = o[y],
            A = r[w],
            T = l[w],
            N = A(T, b);
          if (typeof N > "u") {
            var L = cy(w, b);
            throw new Error(L);
          }
          (m[w] = N), (E = E || N !== T);
        }
        return E ? m : l;
      };
    }
  });
  var Es = h((vi) => {
    "use strict";
    vi.__esModule = !0;
    vi.default = dy;
    function ys(e, t) {
      return function () {
        return t(e.apply(void 0, arguments));
      };
    }
    function dy(e, t) {
      if (typeof e == "function") return ys(e, t);
      if (typeof e != "object" || e === null)
        throw new Error(
          "bindActionCreators expected an object or a function, instead received " +
            (e === null ? "null" : typeof e) +
            '. Did you write "import ActionCreators from" instead of "import * as ActionCreators from"?'
        );
      for (var r = Object.keys(e), n = {}, i = 0; i < r.length; i++) {
        var o = r[i],
          s = e[o];
        typeof s == "function" && (n[o] = ys(s, t));
      }
      return n;
    }
  });
  var yi = h((mi) => {
    "use strict";
    mi.__esModule = !0;
    mi.default = py;
    function py() {
      for (var e = arguments.length, t = Array(e), r = 0; r < e; r++)
        t[r] = arguments[r];
      if (t.length === 0)
        return function (o) {
          return o;
        };
      if (t.length === 1) return t[0];
      var n = t[t.length - 1],
        i = t.slice(0, -1);
      return function () {
        return i.reduceRight(function (o, s) {
          return s(o);
        }, n.apply(void 0, arguments));
      };
    }
  });
  var _s = h((Ei) => {
    "use strict";
    Ei.__esModule = !0;
    var hy =
      Object.assign ||
      function (e) {
        for (var t = 1; t < arguments.length; t++) {
          var r = arguments[t];
          for (var n in r)
            Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
        }
        return e;
      };
    Ei.default = yy;
    var gy = yi(),
      vy = my(gy);
    function my(e) {
      return e && e.__esModule ? e : { default: e };
    }
    function yy() {
      for (var e = arguments.length, t = Array(e), r = 0; r < e; r++)
        t[r] = arguments[r];
      return function (n) {
        return function (i, o, s) {
          var a = n(i, o, s),
            u = a.dispatch,
            l = [],
            b = {
              getState: a.getState,
              dispatch: function (E) {
                return u(E);
              },
            };
          return (
            (l = t.map(function (f) {
              return f(b);
            })),
            (u = vy.default.apply(void 0, l)(a.dispatch)),
            hy({}, a, { dispatch: u })
          );
        };
      };
    }
  });
  var _i = h((We) => {
    "use strict";
    We.__esModule = !0;
    We.compose =
      We.applyMiddleware =
      We.bindActionCreators =
      We.combineReducers =
      We.createStore =
        void 0;
    var Ey = di(),
      _y = Dt(Ey),
      by = ms(),
      Iy = Dt(by),
      wy = Es(),
      Ty = Dt(wy),
      xy = _s(),
      Ay = Dt(xy),
      Oy = yi(),
      Sy = Dt(Oy),
      Ry = hi(),
      v1 = Dt(Ry);
    function Dt(e) {
      return e && e.__esModule ? e : { default: e };
    }
    We.createStore = _y.default;
    We.combineReducers = Iy.default;
    We.bindActionCreators = Ty.default;
    We.applyMiddleware = Ay.default;
    We.compose = Sy.default;
  });
  var ze,
    bi,
    et,
    Cy,
    Ly,
    Vr,
    Py,
    Ii = ye(() => {
      "use strict";
      (ze = {
        NAVBAR_OPEN: "NAVBAR_OPEN",
        NAVBAR_CLOSE: "NAVBAR_CLOSE",
        TAB_ACTIVE: "TAB_ACTIVE",
        TAB_INACTIVE: "TAB_INACTIVE",
        SLIDER_ACTIVE: "SLIDER_ACTIVE",
        SLIDER_INACTIVE: "SLIDER_INACTIVE",
        DROPDOWN_OPEN: "DROPDOWN_OPEN",
        DROPDOWN_CLOSE: "DROPDOWN_CLOSE",
        MOUSE_CLICK: "MOUSE_CLICK",
        MOUSE_SECOND_CLICK: "MOUSE_SECOND_CLICK",
        MOUSE_DOWN: "MOUSE_DOWN",
        MOUSE_UP: "MOUSE_UP",
        MOUSE_OVER: "MOUSE_OVER",
        MOUSE_OUT: "MOUSE_OUT",
        MOUSE_MOVE: "MOUSE_MOVE",
        MOUSE_MOVE_IN_VIEWPORT: "MOUSE_MOVE_IN_VIEWPORT",
        SCROLL_INTO_VIEW: "SCROLL_INTO_VIEW",
        SCROLL_OUT_OF_VIEW: "SCROLL_OUT_OF_VIEW",
        SCROLLING_IN_VIEW: "SCROLLING_IN_VIEW",
        ECOMMERCE_CART_OPEN: "ECOMMERCE_CART_OPEN",
        ECOMMERCE_CART_CLOSE: "ECOMMERCE_CART_CLOSE",
        PAGE_START: "PAGE_START",
        PAGE_FINISH: "PAGE_FINISH",
        PAGE_SCROLL_UP: "PAGE_SCROLL_UP",
        PAGE_SCROLL_DOWN: "PAGE_SCROLL_DOWN",
        PAGE_SCROLL: "PAGE_SCROLL",
      }),
        (bi = { ELEMENT: "ELEMENT", CLASS: "CLASS", PAGE: "PAGE" }),
        (et = { ELEMENT: "ELEMENT", VIEWPORT: "VIEWPORT" }),
        (Cy = { X_AXIS: "X_AXIS", Y_AXIS: "Y_AXIS" }),
        (Ly = {
          CHILDREN: "CHILDREN",
          SIBLINGS: "SIBLINGS",
          IMMEDIATE_CHILDREN: "IMMEDIATE_CHILDREN",
        }),
        (Vr = {
          FADE_EFFECT: "FADE_EFFECT",
          SLIDE_EFFECT: "SLIDE_EFFECT",
          GROW_EFFECT: "GROW_EFFECT",
          SHRINK_EFFECT: "SHRINK_EFFECT",
          SPIN_EFFECT: "SPIN_EFFECT",
          FLY_EFFECT: "FLY_EFFECT",
          POP_EFFECT: "POP_EFFECT",
          FLIP_EFFECT: "FLIP_EFFECT",
          JIGGLE_EFFECT: "JIGGLE_EFFECT",
          PULSE_EFFECT: "PULSE_EFFECT",
          DROP_EFFECT: "DROP_EFFECT",
          BLINK_EFFECT: "BLINK_EFFECT",
          BOUNCE_EFFECT: "BOUNCE_EFFECT",
          FLIP_LEFT_TO_RIGHT_EFFECT: "FLIP_LEFT_TO_RIGHT_EFFECT",
          FLIP_RIGHT_TO_LEFT_EFFECT: "FLIP_RIGHT_TO_LEFT_EFFECT",
          RUBBER_BAND_EFFECT: "RUBBER_BAND_EFFECT",
          JELLO_EFFECT: "JELLO_EFFECT",
          GROW_BIG_EFFECT: "GROW_BIG_EFFECT",
          SHRINK_BIG_EFFECT: "SHRINK_BIG_EFFECT",
          PLUGIN_LOTTIE_EFFECT: "PLUGIN_LOTTIE_EFFECT",
        }),
        (Py = {
          LEFT: "LEFT",
          RIGHT: "RIGHT",
          BOTTOM: "BOTTOM",
          TOP: "TOP",
          BOTTOM_LEFT: "BOTTOM_LEFT",
          BOTTOM_RIGHT: "BOTTOM_RIGHT",
          TOP_RIGHT: "TOP_RIGHT",
          TOP_LEFT: "TOP_LEFT",
          CLOCKWISE: "CLOCKWISE",
          COUNTER_CLOCKWISE: "COUNTER_CLOCKWISE",
        });
    });
  var Fe,
    Ny,
    Hr = ye(() => {
      "use strict";
      (Fe = {
        TRANSFORM_MOVE: "TRANSFORM_MOVE",
        TRANSFORM_SCALE: "TRANSFORM_SCALE",
        TRANSFORM_ROTATE: "TRANSFORM_ROTATE",
        TRANSFORM_SKEW: "TRANSFORM_SKEW",
        STYLE_OPACITY: "STYLE_OPACITY",
        STYLE_SIZE: "STYLE_SIZE",
        STYLE_FILTER: "STYLE_FILTER",
        STYLE_FONT_VARIATION: "STYLE_FONT_VARIATION",
        STYLE_BACKGROUND_COLOR: "STYLE_BACKGROUND_COLOR",
        STYLE_BORDER: "STYLE_BORDER",
        STYLE_TEXT_COLOR: "STYLE_TEXT_COLOR",
        OBJECT_VALUE: "OBJECT_VALUE",
        PLUGIN_LOTTIE: "PLUGIN_LOTTIE",
        PLUGIN_SPLINE: "PLUGIN_SPLINE",
        PLUGIN_VARIABLE: "PLUGIN_VARIABLE",
        GENERAL_DISPLAY: "GENERAL_DISPLAY",
        GENERAL_START_ACTION: "GENERAL_START_ACTION",
        GENERAL_CONTINUOUS_ACTION: "GENERAL_CONTINUOUS_ACTION",
        GENERAL_COMBO_CLASS: "GENERAL_COMBO_CLASS",
        GENERAL_STOP_ACTION: "GENERAL_STOP_ACTION",
        GENERAL_LOOP: "GENERAL_LOOP",
        STYLE_BOX_SHADOW: "STYLE_BOX_SHADOW",
      }),
        (Ny = {
          ELEMENT: "ELEMENT",
          ELEMENT_CLASS: "ELEMENT_CLASS",
          TRIGGER_ELEMENT: "TRIGGER_ELEMENT",
        });
    });
  var Dy,
    bs = ye(() => {
      "use strict";
      Dy = {
        MOUSE_CLICK_INTERACTION: "MOUSE_CLICK_INTERACTION",
        MOUSE_HOVER_INTERACTION: "MOUSE_HOVER_INTERACTION",
        MOUSE_MOVE_INTERACTION: "MOUSE_MOVE_INTERACTION",
        SCROLL_INTO_VIEW_INTERACTION: "SCROLL_INTO_VIEW_INTERACTION",
        SCROLLING_IN_VIEW_INTERACTION: "SCROLLING_IN_VIEW_INTERACTION",
        MOUSE_MOVE_IN_VIEWPORT_INTERACTION:
          "MOUSE_MOVE_IN_VIEWPORT_INTERACTION",
        PAGE_IS_SCROLLING_INTERACTION: "PAGE_IS_SCROLLING_INTERACTION",
        PAGE_LOAD_INTERACTION: "PAGE_LOAD_INTERACTION",
        PAGE_SCROLLED_INTERACTION: "PAGE_SCROLLED_INTERACTION",
        NAVBAR_INTERACTION: "NAVBAR_INTERACTION",
        DROPDOWN_INTERACTION: "DROPDOWN_INTERACTION",
        ECOMMERCE_CART_INTERACTION: "ECOMMERCE_CART_INTERACTION",
        TAB_INTERACTION: "TAB_INTERACTION",
        SLIDER_INTERACTION: "SLIDER_INTERACTION",
      };
    });
  var My,
    Fy,
    qy,
    ky,
    Xy,
    Wy,
    Gy,
    wi,
    Is = ye(() => {
      "use strict";
      Hr();
      ({
        TRANSFORM_MOVE: My,
        TRANSFORM_SCALE: Fy,
        TRANSFORM_ROTATE: qy,
        TRANSFORM_SKEW: ky,
        STYLE_SIZE: Xy,
        STYLE_FILTER: Wy,
        STYLE_FONT_VARIATION: Gy,
      } = Fe),
        (wi = {
          [My]: !0,
          [Fy]: !0,
          [qy]: !0,
          [ky]: !0,
          [Xy]: !0,
          [Wy]: !0,
          [Gy]: !0,
        });
    });
  var Te = {};
  Me(Te, {
    IX2_ACTION_LIST_PLAYBACK_CHANGED: () => iE,
    IX2_ANIMATION_FRAME_CHANGED: () => Zy,
    IX2_CLEAR_REQUESTED: () => Yy,
    IX2_ELEMENT_STATE_CHANGED: () => nE,
    IX2_EVENT_LISTENER_ADDED: () => Qy,
    IX2_EVENT_STATE_CHANGED: () => $y,
    IX2_INSTANCE_ADDED: () => eE,
    IX2_INSTANCE_REMOVED: () => rE,
    IX2_INSTANCE_STARTED: () => tE,
    IX2_MEDIA_QUERIES_DEFINED: () => aE,
    IX2_PARAMETER_CHANGED: () => Jy,
    IX2_PLAYBACK_REQUESTED: () => Ky,
    IX2_PREVIEW_REQUESTED: () => zy,
    IX2_RAW_DATA_IMPORTED: () => Uy,
    IX2_SESSION_INITIALIZED: () => Vy,
    IX2_SESSION_STARTED: () => Hy,
    IX2_SESSION_STOPPED: () => By,
    IX2_STOP_REQUESTED: () => jy,
    IX2_TEST_FRAME_RENDERED: () => sE,
    IX2_VIEWPORT_WIDTH_CHANGED: () => oE,
  });
  var Uy,
    Vy,
    Hy,
    By,
    zy,
    Ky,
    jy,
    Yy,
    Qy,
    $y,
    Zy,
    Jy,
    eE,
    tE,
    rE,
    nE,
    iE,
    oE,
    aE,
    sE,
    ws = ye(() => {
      "use strict";
      (Uy = "IX2_RAW_DATA_IMPORTED"),
        (Vy = "IX2_SESSION_INITIALIZED"),
        (Hy = "IX2_SESSION_STARTED"),
        (By = "IX2_SESSION_STOPPED"),
        (zy = "IX2_PREVIEW_REQUESTED"),
        (Ky = "IX2_PLAYBACK_REQUESTED"),
        (jy = "IX2_STOP_REQUESTED"),
        (Yy = "IX2_CLEAR_REQUESTED"),
        (Qy = "IX2_EVENT_LISTENER_ADDED"),
        ($y = "IX2_EVENT_STATE_CHANGED"),
        (Zy = "IX2_ANIMATION_FRAME_CHANGED"),
        (Jy = "IX2_PARAMETER_CHANGED"),
        (eE = "IX2_INSTANCE_ADDED"),
        (tE = "IX2_INSTANCE_STARTED"),
        (rE = "IX2_INSTANCE_REMOVED"),
        (nE = "IX2_ELEMENT_STATE_CHANGED"),
        (iE = "IX2_ACTION_LIST_PLAYBACK_CHANGED"),
        (oE = "IX2_VIEWPORT_WIDTH_CHANGED"),
        (aE = "IX2_MEDIA_QUERIES_DEFINED"),
        (sE = "IX2_TEST_FRAME_RENDERED");
    });
  var Re = {};
  Me(Re, {
    ABSTRACT_NODE: () => o_,
    AUTO: () => jE,
    BACKGROUND: () => UE,
    BACKGROUND_COLOR: () => GE,
    BAR_DELIMITER: () => $E,
    BORDER_COLOR: () => VE,
    BOUNDARY_SELECTOR: () => dE,
    CHILDREN: () => ZE,
    COLON_DELIMITER: () => QE,
    COLOR: () => HE,
    COMMA_DELIMITER: () => YE,
    CONFIG_UNIT: () => _E,
    CONFIG_VALUE: () => vE,
    CONFIG_X_UNIT: () => mE,
    CONFIG_X_VALUE: () => pE,
    CONFIG_Y_UNIT: () => yE,
    CONFIG_Y_VALUE: () => hE,
    CONFIG_Z_UNIT: () => EE,
    CONFIG_Z_VALUE: () => gE,
    DISPLAY: () => BE,
    FILTER: () => qE,
    FLEX: () => zE,
    FONT_VARIATION_SETTINGS: () => kE,
    HEIGHT: () => WE,
    HTML_ELEMENT: () => n_,
    IMMEDIATE_CHILDREN: () => JE,
    IX2_ID_DELIMITER: () => uE,
    OPACITY: () => FE,
    PARENT: () => t_,
    PLAIN_OBJECT: () => i_,
    PRESERVE_3D: () => r_,
    RENDER_GENERAL: () => s_,
    RENDER_PLUGIN: () => c_,
    RENDER_STYLE: () => u_,
    RENDER_TRANSFORM: () => a_,
    ROTATE_X: () => CE,
    ROTATE_Y: () => LE,
    ROTATE_Z: () => PE,
    SCALE_3D: () => RE,
    SCALE_X: () => AE,
    SCALE_Y: () => OE,
    SCALE_Z: () => SE,
    SIBLINGS: () => e_,
    SKEW: () => NE,
    SKEW_X: () => DE,
    SKEW_Y: () => ME,
    TRANSFORM: () => bE,
    TRANSLATE_3D: () => xE,
    TRANSLATE_X: () => IE,
    TRANSLATE_Y: () => wE,
    TRANSLATE_Z: () => TE,
    WF_PAGE: () => cE,
    WIDTH: () => XE,
    WILL_CHANGE: () => KE,
    W_MOD_IX: () => fE,
    W_MOD_JS: () => lE,
  });
  var uE,
    cE,
    lE,
    fE,
    dE,
    pE,
    hE,
    gE,
    vE,
    mE,
    yE,
    EE,
    _E,
    bE,
    IE,
    wE,
    TE,
    xE,
    AE,
    OE,
    SE,
    RE,
    CE,
    LE,
    PE,
    NE,
    DE,
    ME,
    FE,
    qE,
    kE,
    XE,
    WE,
    GE,
    UE,
    VE,
    HE,
    BE,
    zE,
    KE,
    jE,
    YE,
    QE,
    $E,
    ZE,
    JE,
    e_,
    t_,
    r_,
    n_,
    i_,
    o_,
    a_,
    s_,
    u_,
    c_,
    Ts = ye(() => {
      "use strict";
      (uE = "|"),
        (cE = "data-wf-page"),
        (lE = "w-mod-js"),
        (fE = "w-mod-ix"),
        (dE = ".w-dyn-item"),
        (pE = "xValue"),
        (hE = "yValue"),
        (gE = "zValue"),
        (vE = "value"),
        (mE = "xUnit"),
        (yE = "yUnit"),
        (EE = "zUnit"),
        (_E = "unit"),
        (bE = "transform"),
        (IE = "translateX"),
        (wE = "translateY"),
        (TE = "translateZ"),
        (xE = "translate3d"),
        (AE = "scaleX"),
        (OE = "scaleY"),
        (SE = "scaleZ"),
        (RE = "scale3d"),
        (CE = "rotateX"),
        (LE = "rotateY"),
        (PE = "rotateZ"),
        (NE = "skew"),
        (DE = "skewX"),
        (ME = "skewY"),
        (FE = "opacity"),
        (qE = "filter"),
        (kE = "font-variation-settings"),
        (XE = "width"),
        (WE = "height"),
        (GE = "backgroundColor"),
        (UE = "background"),
        (VE = "borderColor"),
        (HE = "color"),
        (BE = "display"),
        (zE = "flex"),
        (KE = "willChange"),
        (jE = "AUTO"),
        (YE = ","),
        (QE = ":"),
        ($E = "|"),
        (ZE = "CHILDREN"),
        (JE = "IMMEDIATE_CHILDREN"),
        (e_ = "SIBLINGS"),
        (t_ = "PARENT"),
        (r_ = "preserve-3d"),
        (n_ = "HTML_ELEMENT"),
        (i_ = "PLAIN_OBJECT"),
        (o_ = "ABSTRACT_NODE"),
        (a_ = "RENDER_TRANSFORM"),
        (s_ = "RENDER_GENERAL"),
        (u_ = "RENDER_STYLE"),
        (c_ = "RENDER_PLUGIN");
    });
  var xs = {};
  Me(xs, {
    ActionAppliesTo: () => Ny,
    ActionTypeConsts: () => Fe,
    EventAppliesTo: () => bi,
    EventBasedOn: () => et,
    EventContinuousMouseAxes: () => Cy,
    EventLimitAffectedElements: () => Ly,
    EventTypeConsts: () => ze,
    IX2EngineActionTypes: () => Te,
    IX2EngineConstants: () => Re,
    InteractionTypeConsts: () => Dy,
    QuickEffectDirectionConsts: () => Py,
    QuickEffectIds: () => Vr,
    ReducedMotionTypes: () => wi,
  });
  var qe = ye(() => {
    "use strict";
    Ii();
    Hr();
    bs();
    Is();
    ws();
    Ts();
    Hr();
    Ii();
  });
  var l_,
    As,
    Os = ye(() => {
      "use strict";
      qe();
      ({ IX2_RAW_DATA_IMPORTED: l_ } = Te),
        (As = (e = Object.freeze({}), t) => {
          switch (t.type) {
            case l_:
              return t.payload.ixData || Object.freeze({});
            default:
              return e;
          }
        });
    });
  var Mt = h((_e) => {
    "use strict";
    Object.defineProperty(_e, "__esModule", { value: !0 });
    var f_ =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (e) {
            return typeof e;
          }
        : function (e) {
            return e &&
              typeof Symbol == "function" &&
              e.constructor === Symbol &&
              e !== Symbol.prototype
              ? "symbol"
              : typeof e;
          };
    _e.clone = zr;
    _e.addLast = Cs;
    _e.addFirst = Ls;
    _e.removeLast = Ps;
    _e.removeFirst = Ns;
    _e.insert = Ds;
    _e.removeAt = Ms;
    _e.replaceAt = Fs;
    _e.getIn = Kr;
    _e.set = jr;
    _e.setIn = Yr;
    _e.update = ks;
    _e.updateIn = Xs;
    _e.merge = Ws;
    _e.mergeDeep = Gs;
    _e.mergeIn = Us;
    _e.omit = Vs;
    _e.addDefaults = Hs;
    var Ss = "INVALID_ARGS";
    function Rs(e) {
      throw new Error(e);
    }
    function Ti(e) {
      var t = Object.keys(e);
      return Object.getOwnPropertySymbols
        ? t.concat(Object.getOwnPropertySymbols(e))
        : t;
    }
    var d_ = {}.hasOwnProperty;
    function zr(e) {
      if (Array.isArray(e)) return e.slice();
      for (var t = Ti(e), r = {}, n = 0; n < t.length; n++) {
        var i = t[n];
        r[i] = e[i];
      }
      return r;
    }
    function ke(e, t, r) {
      var n = r;
      n == null && Rs(Ss);
      for (
        var i = !1, o = arguments.length, s = Array(o > 3 ? o - 3 : 0), a = 3;
        a < o;
        a++
      )
        s[a - 3] = arguments[a];
      for (var u = 0; u < s.length; u++) {
        var l = s[u];
        if (l != null) {
          var b = Ti(l);
          if (b.length)
            for (var f = 0; f <= b.length; f++) {
              var E = b[f];
              if (!(e && n[E] !== void 0)) {
                var m = l[E];
                t && Br(n[E]) && Br(m) && (m = ke(e, t, n[E], m)),
                  !(m === void 0 || m === n[E]) &&
                    (i || ((i = !0), (n = zr(n))), (n[E] = m));
              }
            }
        }
      }
      return n;
    }
    function Br(e) {
      var t = typeof e > "u" ? "undefined" : f_(e);
      return e != null && (t === "object" || t === "function");
    }
    function Cs(e, t) {
      return Array.isArray(t) ? e.concat(t) : e.concat([t]);
    }
    function Ls(e, t) {
      return Array.isArray(t) ? t.concat(e) : [t].concat(e);
    }
    function Ps(e) {
      return e.length ? e.slice(0, e.length - 1) : e;
    }
    function Ns(e) {
      return e.length ? e.slice(1) : e;
    }
    function Ds(e, t, r) {
      return e
        .slice(0, t)
        .concat(Array.isArray(r) ? r : [r])
        .concat(e.slice(t));
    }
    function Ms(e, t) {
      return t >= e.length || t < 0 ? e : e.slice(0, t).concat(e.slice(t + 1));
    }
    function Fs(e, t, r) {
      if (e[t] === r) return e;
      for (var n = e.length, i = Array(n), o = 0; o < n; o++) i[o] = e[o];
      return (i[t] = r), i;
    }
    function Kr(e, t) {
      if ((!Array.isArray(t) && Rs(Ss), e != null)) {
        for (var r = e, n = 0; n < t.length; n++) {
          var i = t[n];
          if (((r = r?.[i]), r === void 0)) return r;
        }
        return r;
      }
    }
    function jr(e, t, r) {
      var n = typeof t == "number" ? [] : {},
        i = e ?? n;
      if (i[t] === r) return i;
      var o = zr(i);
      return (o[t] = r), o;
    }
    function qs(e, t, r, n) {
      var i = void 0,
        o = t[n];
      if (n === t.length - 1) i = r;
      else {
        var s =
          Br(e) && Br(e[o]) ? e[o] : typeof t[n + 1] == "number" ? [] : {};
        i = qs(s, t, r, n + 1);
      }
      return jr(e, o, i);
    }
    function Yr(e, t, r) {
      return t.length ? qs(e, t, r, 0) : r;
    }
    function ks(e, t, r) {
      var n = e?.[t],
        i = r(n);
      return jr(e, t, i);
    }
    function Xs(e, t, r) {
      var n = Kr(e, t),
        i = r(n);
      return Yr(e, t, i);
    }
    function Ws(e, t, r, n, i, o) {
      for (
        var s = arguments.length, a = Array(s > 6 ? s - 6 : 0), u = 6;
        u < s;
        u++
      )
        a[u - 6] = arguments[u];
      return a.length
        ? ke.call.apply(ke, [null, !1, !1, e, t, r, n, i, o].concat(a))
        : ke(!1, !1, e, t, r, n, i, o);
    }
    function Gs(e, t, r, n, i, o) {
      for (
        var s = arguments.length, a = Array(s > 6 ? s - 6 : 0), u = 6;
        u < s;
        u++
      )
        a[u - 6] = arguments[u];
      return a.length
        ? ke.call.apply(ke, [null, !1, !0, e, t, r, n, i, o].concat(a))
        : ke(!1, !0, e, t, r, n, i, o);
    }
    function Us(e, t, r, n, i, o, s) {
      var a = Kr(e, t);
      a == null && (a = {});
      for (
        var u = void 0,
          l = arguments.length,
          b = Array(l > 7 ? l - 7 : 0),
          f = 7;
        f < l;
        f++
      )
        b[f - 7] = arguments[f];
      return (
        b.length
          ? (u = ke.call.apply(ke, [null, !1, !1, a, r, n, i, o, s].concat(b)))
          : (u = ke(!1, !1, a, r, n, i, o, s)),
        Yr(e, t, u)
      );
    }
    function Vs(e, t) {
      for (var r = Array.isArray(t) ? t : [t], n = !1, i = 0; i < r.length; i++)
        if (d_.call(e, r[i])) {
          n = !0;
          break;
        }
      if (!n) return e;
      for (var o = {}, s = Ti(e), a = 0; a < s.length; a++) {
        var u = s[a];
        r.indexOf(u) >= 0 || (o[u] = e[u]);
      }
      return o;
    }
    function Hs(e, t, r, n, i, o) {
      for (
        var s = arguments.length, a = Array(s > 6 ? s - 6 : 0), u = 6;
        u < s;
        u++
      )
        a[u - 6] = arguments[u];
      return a.length
        ? ke.call.apply(ke, [null, !0, !1, e, t, r, n, i, o].concat(a))
        : ke(!0, !1, e, t, r, n, i, o);
    }
    var p_ = {
      clone: zr,
      addLast: Cs,
      addFirst: Ls,
      removeLast: Ps,
      removeFirst: Ns,
      insert: Ds,
      removeAt: Ms,
      replaceAt: Fs,
      getIn: Kr,
      set: jr,
      setIn: Yr,
      update: ks,
      updateIn: Xs,
      merge: Ws,
      mergeDeep: Gs,
      mergeIn: Us,
      omit: Vs,
      addDefaults: Hs,
    };
    _e.default = p_;
  });
  var zs,
    h_,
    g_,
    v_,
    m_,
    y_,
    Bs,
    Ks,
    js = ye(() => {
      "use strict";
      qe();
      (zs = pe(Mt())),
        ({
          IX2_PREVIEW_REQUESTED: h_,
          IX2_PLAYBACK_REQUESTED: g_,
          IX2_STOP_REQUESTED: v_,
          IX2_CLEAR_REQUESTED: m_,
        } = Te),
        (y_ = { preview: {}, playback: {}, stop: {}, clear: {} }),
        (Bs = Object.create(null, {
          [h_]: { value: "preview" },
          [g_]: { value: "playback" },
          [v_]: { value: "stop" },
          [m_]: { value: "clear" },
        })),
        (Ks = (e = y_, t) => {
          if (t.type in Bs) {
            let r = [Bs[t.type]];
            return (0, zs.setIn)(e, [r], { ...t.payload });
          }
          return e;
        });
    });
  var Pe,
    E_,
    __,
    b_,
    I_,
    w_,
    T_,
    x_,
    A_,
    O_,
    S_,
    Ys,
    R_,
    Qs,
    $s = ye(() => {
      "use strict";
      qe();
      (Pe = pe(Mt())),
        ({
          IX2_SESSION_INITIALIZED: E_,
          IX2_SESSION_STARTED: __,
          IX2_TEST_FRAME_RENDERED: b_,
          IX2_SESSION_STOPPED: I_,
          IX2_EVENT_LISTENER_ADDED: w_,
          IX2_EVENT_STATE_CHANGED: T_,
          IX2_ANIMATION_FRAME_CHANGED: x_,
          IX2_ACTION_LIST_PLAYBACK_CHANGED: A_,
          IX2_VIEWPORT_WIDTH_CHANGED: O_,
          IX2_MEDIA_QUERIES_DEFINED: S_,
        } = Te),
        (Ys = {
          active: !1,
          tick: 0,
          eventListeners: [],
          eventState: {},
          playbackState: {},
          viewportWidth: 0,
          mediaQueryKey: null,
          hasBoundaryNodes: !1,
          hasDefinedMediaQueries: !1,
          reducedMotion: !1,
        }),
        (R_ = 20),
        (Qs = (e = Ys, t) => {
          switch (t.type) {
            case E_: {
              let { hasBoundaryNodes: r, reducedMotion: n } = t.payload;
              return (0, Pe.merge)(e, {
                hasBoundaryNodes: r,
                reducedMotion: n,
              });
            }
            case __:
              return (0, Pe.set)(e, "active", !0);
            case b_: {
              let {
                payload: { step: r = R_ },
              } = t;
              return (0, Pe.set)(e, "tick", e.tick + r);
            }
            case I_:
              return Ys;
            case x_: {
              let {
                payload: { now: r },
              } = t;
              return (0, Pe.set)(e, "tick", r);
            }
            case w_: {
              let r = (0, Pe.addLast)(e.eventListeners, t.payload);
              return (0, Pe.set)(e, "eventListeners", r);
            }
            case T_: {
              let { stateKey: r, newState: n } = t.payload;
              return (0, Pe.setIn)(e, ["eventState", r], n);
            }
            case A_: {
              let { actionListId: r, isPlaying: n } = t.payload;
              return (0, Pe.setIn)(e, ["playbackState", r], n);
            }
            case O_: {
              let { width: r, mediaQueries: n } = t.payload,
                i = n.length,
                o = null;
              for (let s = 0; s < i; s++) {
                let { key: a, min: u, max: l } = n[s];
                if (r >= u && r <= l) {
                  o = a;
                  break;
                }
              }
              return (0, Pe.merge)(e, { viewportWidth: r, mediaQueryKey: o });
            }
            case S_:
              return (0, Pe.set)(e, "hasDefinedMediaQueries", !0);
            default:
              return e;
          }
        });
    });
  var Js = h((F1, Zs) => {
    function C_() {
      (this.__data__ = []), (this.size = 0);
    }
    Zs.exports = C_;
  });
  var Qr = h((q1, eu) => {
    function L_(e, t) {
      return e === t || (e !== e && t !== t);
    }
    eu.exports = L_;
  });
  var ur = h((k1, tu) => {
    var P_ = Qr();
    function N_(e, t) {
      for (var r = e.length; r--; ) if (P_(e[r][0], t)) return r;
      return -1;
    }
    tu.exports = N_;
  });
  var nu = h((X1, ru) => {
    var D_ = ur(),
      M_ = Array.prototype,
      F_ = M_.splice;
    function q_(e) {
      var t = this.__data__,
        r = D_(t, e);
      if (r < 0) return !1;
      var n = t.length - 1;
      return r == n ? t.pop() : F_.call(t, r, 1), --this.size, !0;
    }
    ru.exports = q_;
  });
  var ou = h((W1, iu) => {
    var k_ = ur();
    function X_(e) {
      var t = this.__data__,
        r = k_(t, e);
      return r < 0 ? void 0 : t[r][1];
    }
    iu.exports = X_;
  });
  var su = h((G1, au) => {
    var W_ = ur();
    function G_(e) {
      return W_(this.__data__, e) > -1;
    }
    au.exports = G_;
  });
  var cu = h((U1, uu) => {
    var U_ = ur();
    function V_(e, t) {
      var r = this.__data__,
        n = U_(r, e);
      return n < 0 ? (++this.size, r.push([e, t])) : (r[n][1] = t), this;
    }
    uu.exports = V_;
  });
  var cr = h((V1, lu) => {
    var H_ = Js(),
      B_ = nu(),
      z_ = ou(),
      K_ = su(),
      j_ = cu();
    function Ft(e) {
      var t = -1,
        r = e == null ? 0 : e.length;
      for (this.clear(); ++t < r; ) {
        var n = e[t];
        this.set(n[0], n[1]);
      }
    }
    Ft.prototype.clear = H_;
    Ft.prototype.delete = B_;
    Ft.prototype.get = z_;
    Ft.prototype.has = K_;
    Ft.prototype.set = j_;
    lu.exports = Ft;
  });
  var du = h((H1, fu) => {
    var Y_ = cr();
    function Q_() {
      (this.__data__ = new Y_()), (this.size = 0);
    }
    fu.exports = Q_;
  });
  var hu = h((B1, pu) => {
    function $_(e) {
      var t = this.__data__,
        r = t.delete(e);
      return (this.size = t.size), r;
    }
    pu.exports = $_;
  });
  var vu = h((z1, gu) => {
    function Z_(e) {
      return this.__data__.get(e);
    }
    gu.exports = Z_;
  });
  var yu = h((K1, mu) => {
    function J_(e) {
      return this.__data__.has(e);
    }
    mu.exports = J_;
  });
  var tt = h((j1, Eu) => {
    function eb(e) {
      var t = typeof e;
      return e != null && (t == "object" || t == "function");
    }
    Eu.exports = eb;
  });
  var xi = h((Y1, _u) => {
    var tb = dt(),
      rb = tt(),
      nb = "[object AsyncFunction]",
      ib = "[object Function]",
      ob = "[object GeneratorFunction]",
      ab = "[object Proxy]";
    function sb(e) {
      if (!rb(e)) return !1;
      var t = tb(e);
      return t == ib || t == ob || t == nb || t == ab;
    }
    _u.exports = sb;
  });
  var Iu = h((Q1, bu) => {
    var ub = Be(),
      cb = ub["__core-js_shared__"];
    bu.exports = cb;
  });
  var xu = h(($1, Tu) => {
    var Ai = Iu(),
      wu = (function () {
        var e = /[^.]+$/.exec((Ai && Ai.keys && Ai.keys.IE_PROTO) || "");
        return e ? "Symbol(src)_1." + e : "";
      })();
    function lb(e) {
      return !!wu && wu in e;
    }
    Tu.exports = lb;
  });
  var Oi = h((Z1, Au) => {
    var fb = Function.prototype,
      db = fb.toString;
    function pb(e) {
      if (e != null) {
        try {
          return db.call(e);
        } catch {}
        try {
          return e + "";
        } catch {}
      }
      return "";
    }
    Au.exports = pb;
  });
  var Su = h((J1, Ou) => {
    var hb = xi(),
      gb = xu(),
      vb = tt(),
      mb = Oi(),
      yb = /[\\^$.*+?()[\]{}|]/g,
      Eb = /^\[object .+?Constructor\]$/,
      _b = Function.prototype,
      bb = Object.prototype,
      Ib = _b.toString,
      wb = bb.hasOwnProperty,
      Tb = RegExp(
        "^" +
          Ib.call(wb)
            .replace(yb, "\\$&")
            .replace(
              /hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,
              "$1.*?"
            ) +
          "$"
      );
    function xb(e) {
      if (!vb(e) || gb(e)) return !1;
      var t = hb(e) ? Tb : Eb;
      return t.test(mb(e));
    }
    Ou.exports = xb;
  });
  var Cu = h((e2, Ru) => {
    function Ab(e, t) {
      return e?.[t];
    }
    Ru.exports = Ab;
  });
  var pt = h((t2, Lu) => {
    var Ob = Su(),
      Sb = Cu();
    function Rb(e, t) {
      var r = Sb(e, t);
      return Ob(r) ? r : void 0;
    }
    Lu.exports = Rb;
  });
  var $r = h((r2, Pu) => {
    var Cb = pt(),
      Lb = Be(),
      Pb = Cb(Lb, "Map");
    Pu.exports = Pb;
  });
  var lr = h((n2, Nu) => {
    var Nb = pt(),
      Db = Nb(Object, "create");
    Nu.exports = Db;
  });
  var Fu = h((i2, Mu) => {
    var Du = lr();
    function Mb() {
      (this.__data__ = Du ? Du(null) : {}), (this.size = 0);
    }
    Mu.exports = Mb;
  });
  var ku = h((o2, qu) => {
    function Fb(e) {
      var t = this.has(e) && delete this.__data__[e];
      return (this.size -= t ? 1 : 0), t;
    }
    qu.exports = Fb;
  });
  var Wu = h((a2, Xu) => {
    var qb = lr(),
      kb = "__lodash_hash_undefined__",
      Xb = Object.prototype,
      Wb = Xb.hasOwnProperty;
    function Gb(e) {
      var t = this.__data__;
      if (qb) {
        var r = t[e];
        return r === kb ? void 0 : r;
      }
      return Wb.call(t, e) ? t[e] : void 0;
    }
    Xu.exports = Gb;
  });
  var Uu = h((s2, Gu) => {
    var Ub = lr(),
      Vb = Object.prototype,
      Hb = Vb.hasOwnProperty;
    function Bb(e) {
      var t = this.__data__;
      return Ub ? t[e] !== void 0 : Hb.call(t, e);
    }
    Gu.exports = Bb;
  });
  var Hu = h((u2, Vu) => {
    var zb = lr(),
      Kb = "__lodash_hash_undefined__";
    function jb(e, t) {
      var r = this.__data__;
      return (
        (this.size += this.has(e) ? 0 : 1),
        (r[e] = zb && t === void 0 ? Kb : t),
        this
      );
    }
    Vu.exports = jb;
  });
  var zu = h((c2, Bu) => {
    var Yb = Fu(),
      Qb = ku(),
      $b = Wu(),
      Zb = Uu(),
      Jb = Hu();
    function qt(e) {
      var t = -1,
        r = e == null ? 0 : e.length;
      for (this.clear(); ++t < r; ) {
        var n = e[t];
        this.set(n[0], n[1]);
      }
    }
    qt.prototype.clear = Yb;
    qt.prototype.delete = Qb;
    qt.prototype.get = $b;
    qt.prototype.has = Zb;
    qt.prototype.set = Jb;
    Bu.exports = qt;
  });
  var Yu = h((l2, ju) => {
    var Ku = zu(),
      eI = cr(),
      tI = $r();
    function rI() {
      (this.size = 0),
        (this.__data__ = {
          hash: new Ku(),
          map: new (tI || eI)(),
          string: new Ku(),
        });
    }
    ju.exports = rI;
  });
  var $u = h((f2, Qu) => {
    function nI(e) {
      var t = typeof e;
      return t == "string" || t == "number" || t == "symbol" || t == "boolean"
        ? e !== "__proto__"
        : e === null;
    }
    Qu.exports = nI;
  });
  var fr = h((d2, Zu) => {
    var iI = $u();
    function oI(e, t) {
      var r = e.__data__;
      return iI(t) ? r[typeof t == "string" ? "string" : "hash"] : r.map;
    }
    Zu.exports = oI;
  });
  var ec = h((p2, Ju) => {
    var aI = fr();
    function sI(e) {
      var t = aI(this, e).delete(e);
      return (this.size -= t ? 1 : 0), t;
    }
    Ju.exports = sI;
  });
  var rc = h((h2, tc) => {
    var uI = fr();
    function cI(e) {
      return uI(this, e).get(e);
    }
    tc.exports = cI;
  });
  var ic = h((g2, nc) => {
    var lI = fr();
    function fI(e) {
      return lI(this, e).has(e);
    }
    nc.exports = fI;
  });
  var ac = h((v2, oc) => {
    var dI = fr();
    function pI(e, t) {
      var r = dI(this, e),
        n = r.size;
      return r.set(e, t), (this.size += r.size == n ? 0 : 1), this;
    }
    oc.exports = pI;
  });
  var Zr = h((m2, sc) => {
    var hI = Yu(),
      gI = ec(),
      vI = rc(),
      mI = ic(),
      yI = ac();
    function kt(e) {
      var t = -1,
        r = e == null ? 0 : e.length;
      for (this.clear(); ++t < r; ) {
        var n = e[t];
        this.set(n[0], n[1]);
      }
    }
    kt.prototype.clear = hI;
    kt.prototype.delete = gI;
    kt.prototype.get = vI;
    kt.prototype.has = mI;
    kt.prototype.set = yI;
    sc.exports = kt;
  });
  var cc = h((y2, uc) => {
    var EI = cr(),
      _I = $r(),
      bI = Zr(),
      II = 200;
    function wI(e, t) {
      var r = this.__data__;
      if (r instanceof EI) {
        var n = r.__data__;
        if (!_I || n.length < II - 1)
          return n.push([e, t]), (this.size = ++r.size), this;
        r = this.__data__ = new bI(n);
      }
      return r.set(e, t), (this.size = r.size), this;
    }
    uc.exports = wI;
  });
  var Si = h((E2, lc) => {
    var TI = cr(),
      xI = du(),
      AI = hu(),
      OI = vu(),
      SI = yu(),
      RI = cc();
    function Xt(e) {
      var t = (this.__data__ = new TI(e));
      this.size = t.size;
    }
    Xt.prototype.clear = xI;
    Xt.prototype.delete = AI;
    Xt.prototype.get = OI;
    Xt.prototype.has = SI;
    Xt.prototype.set = RI;
    lc.exports = Xt;
  });
  var dc = h((_2, fc) => {
    var CI = "__lodash_hash_undefined__";
    function LI(e) {
      return this.__data__.set(e, CI), this;
    }
    fc.exports = LI;
  });
  var hc = h((b2, pc) => {
    function PI(e) {
      return this.__data__.has(e);
    }
    pc.exports = PI;
  });
  var vc = h((I2, gc) => {
    var NI = Zr(),
      DI = dc(),
      MI = hc();
    function Jr(e) {
      var t = -1,
        r = e == null ? 0 : e.length;
      for (this.__data__ = new NI(); ++t < r; ) this.add(e[t]);
    }
    Jr.prototype.add = Jr.prototype.push = DI;
    Jr.prototype.has = MI;
    gc.exports = Jr;
  });
  var yc = h((w2, mc) => {
    function FI(e, t) {
      for (var r = -1, n = e == null ? 0 : e.length; ++r < n; )
        if (t(e[r], r, e)) return !0;
      return !1;
    }
    mc.exports = FI;
  });
  var _c = h((T2, Ec) => {
    function qI(e, t) {
      return e.has(t);
    }
    Ec.exports = qI;
  });
  var Ri = h((x2, bc) => {
    var kI = vc(),
      XI = yc(),
      WI = _c(),
      GI = 1,
      UI = 2;
    function VI(e, t, r, n, i, o) {
      var s = r & GI,
        a = e.length,
        u = t.length;
      if (a != u && !(s && u > a)) return !1;
      var l = o.get(e),
        b = o.get(t);
      if (l && b) return l == t && b == e;
      var f = -1,
        E = !0,
        m = r & UI ? new kI() : void 0;
      for (o.set(e, t), o.set(t, e); ++f < a; ) {
        var y = e[f],
          w = t[f];
        if (n) var A = s ? n(w, y, f, t, e, o) : n(y, w, f, e, t, o);
        if (A !== void 0) {
          if (A) continue;
          E = !1;
          break;
        }
        if (m) {
          if (
            !XI(t, function (T, N) {
              if (!WI(m, N) && (y === T || i(y, T, r, n, o))) return m.push(N);
            })
          ) {
            E = !1;
            break;
          }
        } else if (!(y === w || i(y, w, r, n, o))) {
          E = !1;
          break;
        }
      }
      return o.delete(e), o.delete(t), E;
    }
    bc.exports = VI;
  });
  var wc = h((A2, Ic) => {
    var HI = Be(),
      BI = HI.Uint8Array;
    Ic.exports = BI;
  });
  var xc = h((O2, Tc) => {
    function zI(e) {
      var t = -1,
        r = Array(e.size);
      return (
        e.forEach(function (n, i) {
          r[++t] = [i, n];
        }),
        r
      );
    }
    Tc.exports = zI;
  });
  var Oc = h((S2, Ac) => {
    function KI(e) {
      var t = -1,
        r = Array(e.size);
      return (
        e.forEach(function (n) {
          r[++t] = n;
        }),
        r
      );
    }
    Ac.exports = KI;
  });
  var Pc = h((R2, Lc) => {
    var Sc = Pt(),
      Rc = wc(),
      jI = Qr(),
      YI = Ri(),
      QI = xc(),
      $I = Oc(),
      ZI = 1,
      JI = 2,
      ew = "[object Boolean]",
      tw = "[object Date]",
      rw = "[object Error]",
      nw = "[object Map]",
      iw = "[object Number]",
      ow = "[object RegExp]",
      aw = "[object Set]",
      sw = "[object String]",
      uw = "[object Symbol]",
      cw = "[object ArrayBuffer]",
      lw = "[object DataView]",
      Cc = Sc ? Sc.prototype : void 0,
      Ci = Cc ? Cc.valueOf : void 0;
    function fw(e, t, r, n, i, o, s) {
      switch (r) {
        case lw:
          if (e.byteLength != t.byteLength || e.byteOffset != t.byteOffset)
            return !1;
          (e = e.buffer), (t = t.buffer);
        case cw:
          return !(e.byteLength != t.byteLength || !o(new Rc(e), new Rc(t)));
        case ew:
        case tw:
        case iw:
          return jI(+e, +t);
        case rw:
          return e.name == t.name && e.message == t.message;
        case ow:
        case sw:
          return e == t + "";
        case nw:
          var a = QI;
        case aw:
          var u = n & ZI;
          if ((a || (a = $I), e.size != t.size && !u)) return !1;
          var l = s.get(e);
          if (l) return l == t;
          (n |= JI), s.set(e, t);
          var b = YI(a(e), a(t), n, i, o, s);
          return s.delete(e), b;
        case uw:
          if (Ci) return Ci.call(e) == Ci.call(t);
      }
      return !1;
    }
    Lc.exports = fw;
  });
  var en = h((C2, Nc) => {
    function dw(e, t) {
      for (var r = -1, n = t.length, i = e.length; ++r < n; ) e[i + r] = t[r];
      return e;
    }
    Nc.exports = dw;
  });
  var xe = h((L2, Dc) => {
    var pw = Array.isArray;
    Dc.exports = pw;
  });
  var Li = h((P2, Mc) => {
    var hw = en(),
      gw = xe();
    function vw(e, t, r) {
      var n = t(e);
      return gw(e) ? n : hw(n, r(e));
    }
    Mc.exports = vw;
  });
  var qc = h((N2, Fc) => {
    function mw(e, t) {
      for (var r = -1, n = e == null ? 0 : e.length, i = 0, o = []; ++r < n; ) {
        var s = e[r];
        t(s, r, e) && (o[i++] = s);
      }
      return o;
    }
    Fc.exports = mw;
  });
  var Pi = h((D2, kc) => {
    function yw() {
      return [];
    }
    kc.exports = yw;
  });
  var Ni = h((M2, Wc) => {
    var Ew = qc(),
      _w = Pi(),
      bw = Object.prototype,
      Iw = bw.propertyIsEnumerable,
      Xc = Object.getOwnPropertySymbols,
      ww = Xc
        ? function (e) {
            return e == null
              ? []
              : ((e = Object(e)),
                Ew(Xc(e), function (t) {
                  return Iw.call(e, t);
                }));
          }
        : _w;
    Wc.exports = ww;
  });
  var Uc = h((F2, Gc) => {
    function Tw(e, t) {
      for (var r = -1, n = Array(e); ++r < e; ) n[r] = t(r);
      return n;
    }
    Gc.exports = Tw;
  });
  var Hc = h((q2, Vc) => {
    var xw = dt(),
      Aw = at(),
      Ow = "[object Arguments]";
    function Sw(e) {
      return Aw(e) && xw(e) == Ow;
    }
    Vc.exports = Sw;
  });
  var dr = h((k2, Kc) => {
    var Bc = Hc(),
      Rw = at(),
      zc = Object.prototype,
      Cw = zc.hasOwnProperty,
      Lw = zc.propertyIsEnumerable,
      Pw = Bc(
        (function () {
          return arguments;
        })()
      )
        ? Bc
        : function (e) {
            return Rw(e) && Cw.call(e, "callee") && !Lw.call(e, "callee");
          };
    Kc.exports = Pw;
  });
  var Yc = h((X2, jc) => {
    function Nw() {
      return !1;
    }
    jc.exports = Nw;
  });
  var tn = h((pr, Wt) => {
    var Dw = Be(),
      Mw = Yc(),
      Zc = typeof pr == "object" && pr && !pr.nodeType && pr,
      Qc = Zc && typeof Wt == "object" && Wt && !Wt.nodeType && Wt,
      Fw = Qc && Qc.exports === Zc,
      $c = Fw ? Dw.Buffer : void 0,
      qw = $c ? $c.isBuffer : void 0,
      kw = qw || Mw;
    Wt.exports = kw;
  });
  var rn = h((W2, Jc) => {
    var Xw = 9007199254740991,
      Ww = /^(?:0|[1-9]\d*)$/;
    function Gw(e, t) {
      var r = typeof e;
      return (
        (t = t ?? Xw),
        !!t &&
          (r == "number" || (r != "symbol" && Ww.test(e))) &&
          e > -1 &&
          e % 1 == 0 &&
          e < t
      );
    }
    Jc.exports = Gw;
  });
  var nn = h((G2, el) => {
    var Uw = 9007199254740991;
    function Vw(e) {
      return typeof e == "number" && e > -1 && e % 1 == 0 && e <= Uw;
    }
    el.exports = Vw;
  });
  var rl = h((U2, tl) => {
    var Hw = dt(),
      Bw = nn(),
      zw = at(),
      Kw = "[object Arguments]",
      jw = "[object Array]",
      Yw = "[object Boolean]",
      Qw = "[object Date]",
      $w = "[object Error]",
      Zw = "[object Function]",
      Jw = "[object Map]",
      eT = "[object Number]",
      tT = "[object Object]",
      rT = "[object RegExp]",
      nT = "[object Set]",
      iT = "[object String]",
      oT = "[object WeakMap]",
      aT = "[object ArrayBuffer]",
      sT = "[object DataView]",
      uT = "[object Float32Array]",
      cT = "[object Float64Array]",
      lT = "[object Int8Array]",
      fT = "[object Int16Array]",
      dT = "[object Int32Array]",
      pT = "[object Uint8Array]",
      hT = "[object Uint8ClampedArray]",
      gT = "[object Uint16Array]",
      vT = "[object Uint32Array]",
      me = {};
    me[uT] =
      me[cT] =
      me[lT] =
      me[fT] =
      me[dT] =
      me[pT] =
      me[hT] =
      me[gT] =
      me[vT] =
        !0;
    me[Kw] =
      me[jw] =
      me[aT] =
      me[Yw] =
      me[sT] =
      me[Qw] =
      me[$w] =
      me[Zw] =
      me[Jw] =
      me[eT] =
      me[tT] =
      me[rT] =
      me[nT] =
      me[iT] =
      me[oT] =
        !1;
    function mT(e) {
      return zw(e) && Bw(e.length) && !!me[Hw(e)];
    }
    tl.exports = mT;
  });
  var il = h((V2, nl) => {
    function yT(e) {
      return function (t) {
        return e(t);
      };
    }
    nl.exports = yT;
  });
  var al = h((hr, Gt) => {
    var ET = oi(),
      ol = typeof hr == "object" && hr && !hr.nodeType && hr,
      gr = ol && typeof Gt == "object" && Gt && !Gt.nodeType && Gt,
      _T = gr && gr.exports === ol,
      Di = _T && ET.process,
      bT = (function () {
        try {
          var e = gr && gr.require && gr.require("util").types;
          return e || (Di && Di.binding && Di.binding("util"));
        } catch {}
      })();
    Gt.exports = bT;
  });
  var on = h((H2, cl) => {
    var IT = rl(),
      wT = il(),
      sl = al(),
      ul = sl && sl.isTypedArray,
      TT = ul ? wT(ul) : IT;
    cl.exports = TT;
  });
  var Mi = h((B2, ll) => {
    var xT = Uc(),
      AT = dr(),
      OT = xe(),
      ST = tn(),
      RT = rn(),
      CT = on(),
      LT = Object.prototype,
      PT = LT.hasOwnProperty;
    function NT(e, t) {
      var r = OT(e),
        n = !r && AT(e),
        i = !r && !n && ST(e),
        o = !r && !n && !i && CT(e),
        s = r || n || i || o,
        a = s ? xT(e.length, String) : [],
        u = a.length;
      for (var l in e)
        (t || PT.call(e, l)) &&
          !(
            s &&
            (l == "length" ||
              (i && (l == "offset" || l == "parent")) ||
              (o &&
                (l == "buffer" || l == "byteLength" || l == "byteOffset")) ||
              RT(l, u))
          ) &&
          a.push(l);
      return a;
    }
    ll.exports = NT;
  });
  var an = h((z2, fl) => {
    var DT = Object.prototype;
    function MT(e) {
      var t = e && e.constructor,
        r = (typeof t == "function" && t.prototype) || DT;
      return e === r;
    }
    fl.exports = MT;
  });
  var pl = h((K2, dl) => {
    var FT = ai(),
      qT = FT(Object.keys, Object);
    dl.exports = qT;
  });
  var sn = h((j2, hl) => {
    var kT = an(),
      XT = pl(),
      WT = Object.prototype,
      GT = WT.hasOwnProperty;
    function UT(e) {
      if (!kT(e)) return XT(e);
      var t = [];
      for (var r in Object(e)) GT.call(e, r) && r != "constructor" && t.push(r);
      return t;
    }
    hl.exports = UT;
  });
  var bt = h((Y2, gl) => {
    var VT = xi(),
      HT = nn();
    function BT(e) {
      return e != null && HT(e.length) && !VT(e);
    }
    gl.exports = BT;
  });
  var vr = h((Q2, vl) => {
    var zT = Mi(),
      KT = sn(),
      jT = bt();
    function YT(e) {
      return jT(e) ? zT(e) : KT(e);
    }
    vl.exports = YT;
  });
  var yl = h(($2, ml) => {
    var QT = Li(),
      $T = Ni(),
      ZT = vr();
    function JT(e) {
      return QT(e, ZT, $T);
    }
    ml.exports = JT;
  });
  var bl = h((Z2, _l) => {
    var El = yl(),
      e0 = 1,
      t0 = Object.prototype,
      r0 = t0.hasOwnProperty;
    function n0(e, t, r, n, i, o) {
      var s = r & e0,
        a = El(e),
        u = a.length,
        l = El(t),
        b = l.length;
      if (u != b && !s) return !1;
      for (var f = u; f--; ) {
        var E = a[f];
        if (!(s ? E in t : r0.call(t, E))) return !1;
      }
      var m = o.get(e),
        y = o.get(t);
      if (m && y) return m == t && y == e;
      var w = !0;
      o.set(e, t), o.set(t, e);
      for (var A = s; ++f < u; ) {
        E = a[f];
        var T = e[E],
          N = t[E];
        if (n) var L = s ? n(N, T, E, t, e, o) : n(T, N, E, e, t, o);
        if (!(L === void 0 ? T === N || i(T, N, r, n, o) : L)) {
          w = !1;
          break;
        }
        A || (A = E == "constructor");
      }
      if (w && !A) {
        var F = e.constructor,
          k = t.constructor;
        F != k &&
          "constructor" in e &&
          "constructor" in t &&
          !(
            typeof F == "function" &&
            F instanceof F &&
            typeof k == "function" &&
            k instanceof k
          ) &&
          (w = !1);
      }
      return o.delete(e), o.delete(t), w;
    }
    _l.exports = n0;
  });
  var wl = h((J2, Il) => {
    var i0 = pt(),
      o0 = Be(),
      a0 = i0(o0, "DataView");
    Il.exports = a0;
  });
  var xl = h((eq, Tl) => {
    var s0 = pt(),
      u0 = Be(),
      c0 = s0(u0, "Promise");
    Tl.exports = c0;
  });
  var Ol = h((tq, Al) => {
    var l0 = pt(),
      f0 = Be(),
      d0 = l0(f0, "Set");
    Al.exports = d0;
  });
  var Fi = h((rq, Sl) => {
    var p0 = pt(),
      h0 = Be(),
      g0 = p0(h0, "WeakMap");
    Sl.exports = g0;
  });
  var un = h((nq, Ml) => {
    var qi = wl(),
      ki = $r(),
      Xi = xl(),
      Wi = Ol(),
      Gi = Fi(),
      Dl = dt(),
      Ut = Oi(),
      Rl = "[object Map]",
      v0 = "[object Object]",
      Cl = "[object Promise]",
      Ll = "[object Set]",
      Pl = "[object WeakMap]",
      Nl = "[object DataView]",
      m0 = Ut(qi),
      y0 = Ut(ki),
      E0 = Ut(Xi),
      _0 = Ut(Wi),
      b0 = Ut(Gi),
      It = Dl;
    ((qi && It(new qi(new ArrayBuffer(1))) != Nl) ||
      (ki && It(new ki()) != Rl) ||
      (Xi && It(Xi.resolve()) != Cl) ||
      (Wi && It(new Wi()) != Ll) ||
      (Gi && It(new Gi()) != Pl)) &&
      (It = function (e) {
        var t = Dl(e),
          r = t == v0 ? e.constructor : void 0,
          n = r ? Ut(r) : "";
        if (n)
          switch (n) {
            case m0:
              return Nl;
            case y0:
              return Rl;
            case E0:
              return Cl;
            case _0:
              return Ll;
            case b0:
              return Pl;
          }
        return t;
      });
    Ml.exports = It;
  });
  var Vl = h((iq, Ul) => {
    var Ui = Si(),
      I0 = Ri(),
      w0 = Pc(),
      T0 = bl(),
      Fl = un(),
      ql = xe(),
      kl = tn(),
      x0 = on(),
      A0 = 1,
      Xl = "[object Arguments]",
      Wl = "[object Array]",
      cn = "[object Object]",
      O0 = Object.prototype,
      Gl = O0.hasOwnProperty;
    function S0(e, t, r, n, i, o) {
      var s = ql(e),
        a = ql(t),
        u = s ? Wl : Fl(e),
        l = a ? Wl : Fl(t);
      (u = u == Xl ? cn : u), (l = l == Xl ? cn : l);
      var b = u == cn,
        f = l == cn,
        E = u == l;
      if (E && kl(e)) {
        if (!kl(t)) return !1;
        (s = !0), (b = !1);
      }
      if (E && !b)
        return (
          o || (o = new Ui()),
          s || x0(e) ? I0(e, t, r, n, i, o) : w0(e, t, u, r, n, i, o)
        );
      if (!(r & A0)) {
        var m = b && Gl.call(e, "__wrapped__"),
          y = f && Gl.call(t, "__wrapped__");
        if (m || y) {
          var w = m ? e.value() : e,
            A = y ? t.value() : t;
          return o || (o = new Ui()), i(w, A, r, n, o);
        }
      }
      return E ? (o || (o = new Ui()), T0(e, t, r, n, i, o)) : !1;
    }
    Ul.exports = S0;
  });
  var Vi = h((oq, zl) => {
    var R0 = Vl(),
      Hl = at();
    function Bl(e, t, r, n, i) {
      return e === t
        ? !0
        : e == null || t == null || (!Hl(e) && !Hl(t))
        ? e !== e && t !== t
        : R0(e, t, r, n, Bl, i);
    }
    zl.exports = Bl;
  });
  var jl = h((aq, Kl) => {
    var C0 = Si(),
      L0 = Vi(),
      P0 = 1,
      N0 = 2;
    function D0(e, t, r, n) {
      var i = r.length,
        o = i,
        s = !n;
      if (e == null) return !o;
      for (e = Object(e); i--; ) {
        var a = r[i];
        if (s && a[2] ? a[1] !== e[a[0]] : !(a[0] in e)) return !1;
      }
      for (; ++i < o; ) {
        a = r[i];
        var u = a[0],
          l = e[u],
          b = a[1];
        if (s && a[2]) {
          if (l === void 0 && !(u in e)) return !1;
        } else {
          var f = new C0();
          if (n) var E = n(l, b, u, e, t, f);
          if (!(E === void 0 ? L0(b, l, P0 | N0, n, f) : E)) return !1;
        }
      }
      return !0;
    }
    Kl.exports = D0;
  });
  var Hi = h((sq, Yl) => {
    var M0 = tt();
    function F0(e) {
      return e === e && !M0(e);
    }
    Yl.exports = F0;
  });
  var $l = h((uq, Ql) => {
    var q0 = Hi(),
      k0 = vr();
    function X0(e) {
      for (var t = k0(e), r = t.length; r--; ) {
        var n = t[r],
          i = e[n];
        t[r] = [n, i, q0(i)];
      }
      return t;
    }
    Ql.exports = X0;
  });
  var Bi = h((cq, Zl) => {
    function W0(e, t) {
      return function (r) {
        return r == null ? !1 : r[e] === t && (t !== void 0 || e in Object(r));
      };
    }
    Zl.exports = W0;
  });
  var ef = h((lq, Jl) => {
    var G0 = jl(),
      U0 = $l(),
      V0 = Bi();
    function H0(e) {
      var t = U0(e);
      return t.length == 1 && t[0][2]
        ? V0(t[0][0], t[0][1])
        : function (r) {
            return r === e || G0(r, e, t);
          };
    }
    Jl.exports = H0;
  });
  var mr = h((fq, tf) => {
    var B0 = dt(),
      z0 = at(),
      K0 = "[object Symbol]";
    function j0(e) {
      return typeof e == "symbol" || (z0(e) && B0(e) == K0);
    }
    tf.exports = j0;
  });
  var ln = h((dq, rf) => {
    var Y0 = xe(),
      Q0 = mr(),
      $0 = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
      Z0 = /^\w*$/;
    function J0(e, t) {
      if (Y0(e)) return !1;
      var r = typeof e;
      return r == "number" ||
        r == "symbol" ||
        r == "boolean" ||
        e == null ||
        Q0(e)
        ? !0
        : Z0.test(e) || !$0.test(e) || (t != null && e in Object(t));
    }
    rf.exports = J0;
  });
  var af = h((pq, of) => {
    var nf = Zr(),
      ex = "Expected a function";
    function zi(e, t) {
      if (typeof e != "function" || (t != null && typeof t != "function"))
        throw new TypeError(ex);
      var r = function () {
        var n = arguments,
          i = t ? t.apply(this, n) : n[0],
          o = r.cache;
        if (o.has(i)) return o.get(i);
        var s = e.apply(this, n);
        return (r.cache = o.set(i, s) || o), s;
      };
      return (r.cache = new (zi.Cache || nf)()), r;
    }
    zi.Cache = nf;
    of.exports = zi;
  });
  var uf = h((hq, sf) => {
    var tx = af(),
      rx = 500;
    function nx(e) {
      var t = tx(e, function (n) {
          return r.size === rx && r.clear(), n;
        }),
        r = t.cache;
      return t;
    }
    sf.exports = nx;
  });
  var lf = h((gq, cf) => {
    var ix = uf(),
      ox =
        /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
      ax = /\\(\\)?/g,
      sx = ix(function (e) {
        var t = [];
        return (
          e.charCodeAt(0) === 46 && t.push(""),
          e.replace(ox, function (r, n, i, o) {
            t.push(i ? o.replace(ax, "$1") : n || r);
          }),
          t
        );
      });
    cf.exports = sx;
  });
  var Ki = h((vq, ff) => {
    function ux(e, t) {
      for (var r = -1, n = e == null ? 0 : e.length, i = Array(n); ++r < n; )
        i[r] = t(e[r], r, e);
      return i;
    }
    ff.exports = ux;
  });
  var mf = h((mq, vf) => {
    var df = Pt(),
      cx = Ki(),
      lx = xe(),
      fx = mr(),
      dx = 1 / 0,
      pf = df ? df.prototype : void 0,
      hf = pf ? pf.toString : void 0;
    function gf(e) {
      if (typeof e == "string") return e;
      if (lx(e)) return cx(e, gf) + "";
      if (fx(e)) return hf ? hf.call(e) : "";
      var t = e + "";
      return t == "0" && 1 / e == -dx ? "-0" : t;
    }
    vf.exports = gf;
  });
  var Ef = h((yq, yf) => {
    var px = mf();
    function hx(e) {
      return e == null ? "" : px(e);
    }
    yf.exports = hx;
  });
  var yr = h((Eq, _f) => {
    var gx = xe(),
      vx = ln(),
      mx = lf(),
      yx = Ef();
    function Ex(e, t) {
      return gx(e) ? e : vx(e, t) ? [e] : mx(yx(e));
    }
    _f.exports = Ex;
  });
  var Vt = h((_q, bf) => {
    var _x = mr(),
      bx = 1 / 0;
    function Ix(e) {
      if (typeof e == "string" || _x(e)) return e;
      var t = e + "";
      return t == "0" && 1 / e == -bx ? "-0" : t;
    }
    bf.exports = Ix;
  });
  var fn = h((bq, If) => {
    var wx = yr(),
      Tx = Vt();
    function xx(e, t) {
      t = wx(t, e);
      for (var r = 0, n = t.length; e != null && r < n; ) e = e[Tx(t[r++])];
      return r && r == n ? e : void 0;
    }
    If.exports = xx;
  });
  var dn = h((Iq, wf) => {
    var Ax = fn();
    function Ox(e, t, r) {
      var n = e == null ? void 0 : Ax(e, t);
      return n === void 0 ? r : n;
    }
    wf.exports = Ox;
  });
  var xf = h((wq, Tf) => {
    function Sx(e, t) {
      return e != null && t in Object(e);
    }
    Tf.exports = Sx;
  });
  var Of = h((Tq, Af) => {
    var Rx = yr(),
      Cx = dr(),
      Lx = xe(),
      Px = rn(),
      Nx = nn(),
      Dx = Vt();
    function Mx(e, t, r) {
      t = Rx(t, e);
      for (var n = -1, i = t.length, o = !1; ++n < i; ) {
        var s = Dx(t[n]);
        if (!(o = e != null && r(e, s))) break;
        e = e[s];
      }
      return o || ++n != i
        ? o
        : ((i = e == null ? 0 : e.length),
          !!i && Nx(i) && Px(s, i) && (Lx(e) || Cx(e)));
    }
    Af.exports = Mx;
  });
  var Rf = h((xq, Sf) => {
    var Fx = xf(),
      qx = Of();
    function kx(e, t) {
      return e != null && qx(e, t, Fx);
    }
    Sf.exports = kx;
  });
  var Lf = h((Aq, Cf) => {
    var Xx = Vi(),
      Wx = dn(),
      Gx = Rf(),
      Ux = ln(),
      Vx = Hi(),
      Hx = Bi(),
      Bx = Vt(),
      zx = 1,
      Kx = 2;
    function jx(e, t) {
      return Ux(e) && Vx(t)
        ? Hx(Bx(e), t)
        : function (r) {
            var n = Wx(r, e);
            return n === void 0 && n === t ? Gx(r, e) : Xx(t, n, zx | Kx);
          };
    }
    Cf.exports = jx;
  });
  var pn = h((Oq, Pf) => {
    function Yx(e) {
      return e;
    }
    Pf.exports = Yx;
  });
  var ji = h((Sq, Nf) => {
    function Qx(e) {
      return function (t) {
        return t?.[e];
      };
    }
    Nf.exports = Qx;
  });
  var Mf = h((Rq, Df) => {
    var $x = fn();
    function Zx(e) {
      return function (t) {
        return $x(t, e);
      };
    }
    Df.exports = Zx;
  });
  var qf = h((Cq, Ff) => {
    var Jx = ji(),
      eA = Mf(),
      tA = ln(),
      rA = Vt();
    function nA(e) {
      return tA(e) ? Jx(rA(e)) : eA(e);
    }
    Ff.exports = nA;
  });
  var ht = h((Lq, kf) => {
    var iA = ef(),
      oA = Lf(),
      aA = pn(),
      sA = xe(),
      uA = qf();
    function cA(e) {
      return typeof e == "function"
        ? e
        : e == null
        ? aA
        : typeof e == "object"
        ? sA(e)
          ? oA(e[0], e[1])
          : iA(e)
        : uA(e);
    }
    kf.exports = cA;
  });
  var Yi = h((Pq, Xf) => {
    var lA = ht(),
      fA = bt(),
      dA = vr();
    function pA(e) {
      return function (t, r, n) {
        var i = Object(t);
        if (!fA(t)) {
          var o = lA(r, 3);
          (t = dA(t)),
            (r = function (a) {
              return o(i[a], a, i);
            });
        }
        var s = e(t, r, n);
        return s > -1 ? i[o ? t[s] : s] : void 0;
      };
    }
    Xf.exports = pA;
  });
  var Qi = h((Nq, Wf) => {
    function hA(e, t, r, n) {
      for (var i = e.length, o = r + (n ? 1 : -1); n ? o-- : ++o < i; )
        if (t(e[o], o, e)) return o;
      return -1;
    }
    Wf.exports = hA;
  });
  var Uf = h((Dq, Gf) => {
    var gA = /\s/;
    function vA(e) {
      for (var t = e.length; t-- && gA.test(e.charAt(t)); );
      return t;
    }
    Gf.exports = vA;
  });
  var Hf = h((Mq, Vf) => {
    var mA = Uf(),
      yA = /^\s+/;
    function EA(e) {
      return e && e.slice(0, mA(e) + 1).replace(yA, "");
    }
    Vf.exports = EA;
  });
  var hn = h((Fq, Kf) => {
    var _A = Hf(),
      Bf = tt(),
      bA = mr(),
      zf = 0 / 0,
      IA = /^[-+]0x[0-9a-f]+$/i,
      wA = /^0b[01]+$/i,
      TA = /^0o[0-7]+$/i,
      xA = parseInt;
    function AA(e) {
      if (typeof e == "number") return e;
      if (bA(e)) return zf;
      if (Bf(e)) {
        var t = typeof e.valueOf == "function" ? e.valueOf() : e;
        e = Bf(t) ? t + "" : t;
      }
      if (typeof e != "string") return e === 0 ? e : +e;
      e = _A(e);
      var r = wA.test(e);
      return r || TA.test(e) ? xA(e.slice(2), r ? 2 : 8) : IA.test(e) ? zf : +e;
    }
    Kf.exports = AA;
  });
  var Qf = h((qq, Yf) => {
    var OA = hn(),
      jf = 1 / 0,
      SA = 17976931348623157e292;
    function RA(e) {
      if (!e) return e === 0 ? e : 0;
      if (((e = OA(e)), e === jf || e === -jf)) {
        var t = e < 0 ? -1 : 1;
        return t * SA;
      }
      return e === e ? e : 0;
    }
    Yf.exports = RA;
  });
  var $i = h((kq, $f) => {
    var CA = Qf();
    function LA(e) {
      var t = CA(e),
        r = t % 1;
      return t === t ? (r ? t - r : t) : 0;
    }
    $f.exports = LA;
  });
  var Jf = h((Xq, Zf) => {
    var PA = Qi(),
      NA = ht(),
      DA = $i(),
      MA = Math.max;
    function FA(e, t, r) {
      var n = e == null ? 0 : e.length;
      if (!n) return -1;
      var i = r == null ? 0 : DA(r);
      return i < 0 && (i = MA(n + i, 0)), PA(e, NA(t, 3), i);
    }
    Zf.exports = FA;
  });
  var Zi = h((Wq, ed) => {
    var qA = Yi(),
      kA = Jf(),
      XA = qA(kA);
    ed.exports = XA;
  });
  var nd = {};
  Me(nd, {
    ELEMENT_MATCHES: () => WA,
    FLEX_PREFIXED: () => Ji,
    IS_BROWSER_ENV: () => Ke,
    TRANSFORM_PREFIXED: () => gt,
    TRANSFORM_STYLE_PREFIXED: () => vn,
    withBrowser: () => gn,
  });
  var rd,
    Ke,
    gn,
    WA,
    Ji,
    gt,
    td,
    vn,
    mn = ye(() => {
      "use strict";
      (rd = pe(Zi())),
        (Ke = typeof window < "u"),
        (gn = (e, t) => (Ke ? e() : t)),
        (WA = gn(() =>
          (0, rd.default)(
            [
              "matches",
              "matchesSelector",
              "mozMatchesSelector",
              "msMatchesSelector",
              "oMatchesSelector",
              "webkitMatchesSelector",
            ],
            (e) => e in Element.prototype
          )
        )),
        (Ji = gn(() => {
          let e = document.createElement("i"),
            t = [
              "flex",
              "-webkit-flex",
              "-ms-flexbox",
              "-moz-box",
              "-webkit-box",
            ],
            r = "";
          try {
            let { length: n } = t;
            for (let i = 0; i < n; i++) {
              let o = t[i];
              if (((e.style.display = o), e.style.display === o)) return o;
            }
            return r;
          } catch {
            return r;
          }
        }, "flex")),
        (gt = gn(() => {
          let e = document.createElement("i");
          if (e.style.transform == null) {
            let t = ["Webkit", "Moz", "ms"],
              r = "Transform",
              { length: n } = t;
            for (let i = 0; i < n; i++) {
              let o = t[i] + r;
              if (e.style[o] !== void 0) return o;
            }
          }
          return "transform";
        }, "transform")),
        (td = gt.split("transform")[0]),
        (vn = td ? td + "TransformStyle" : "transformStyle");
    });
  var eo = h((Gq, ud) => {
    var GA = 4,
      UA = 0.001,
      VA = 1e-7,
      HA = 10,
      Er = 11,
      yn = 1 / (Er - 1),
      BA = typeof Float32Array == "function";
    function id(e, t) {
      return 1 - 3 * t + 3 * e;
    }
    function od(e, t) {
      return 3 * t - 6 * e;
    }
    function ad(e) {
      return 3 * e;
    }
    function En(e, t, r) {
      return ((id(t, r) * e + od(t, r)) * e + ad(t)) * e;
    }
    function sd(e, t, r) {
      return 3 * id(t, r) * e * e + 2 * od(t, r) * e + ad(t);
    }
    function zA(e, t, r, n, i) {
      var o,
        s,
        a = 0;
      do
        (s = t + (r - t) / 2), (o = En(s, n, i) - e), o > 0 ? (r = s) : (t = s);
      while (Math.abs(o) > VA && ++a < HA);
      return s;
    }
    function KA(e, t, r, n) {
      for (var i = 0; i < GA; ++i) {
        var o = sd(t, r, n);
        if (o === 0) return t;
        var s = En(t, r, n) - e;
        t -= s / o;
      }
      return t;
    }
    ud.exports = function (t, r, n, i) {
      if (!(0 <= t && t <= 1 && 0 <= n && n <= 1))
        throw new Error("bezier x values must be in [0, 1] range");
      var o = BA ? new Float32Array(Er) : new Array(Er);
      if (t !== r || n !== i)
        for (var s = 0; s < Er; ++s) o[s] = En(s * yn, t, n);
      function a(u) {
        for (var l = 0, b = 1, f = Er - 1; b !== f && o[b] <= u; ++b) l += yn;
        --b;
        var E = (u - o[b]) / (o[b + 1] - o[b]),
          m = l + E * yn,
          y = sd(m, t, n);
        return y >= UA ? KA(u, m, t, n) : y === 0 ? m : zA(u, l, l + yn, t, n);
      }
      return function (l) {
        return t === r && n === i
          ? l
          : l === 0
          ? 0
          : l === 1
          ? 1
          : En(a(l), r, i);
      };
    };
  });
  var br = {};
  Me(br, {
    bounce: () => RO,
    bouncePast: () => CO,
    ease: () => jA,
    easeIn: () => YA,
    easeInOut: () => $A,
    easeOut: () => QA,
    inBack: () => _O,
    inCirc: () => vO,
    inCubic: () => tO,
    inElastic: () => wO,
    inExpo: () => pO,
    inOutBack: () => IO,
    inOutCirc: () => yO,
    inOutCubic: () => nO,
    inOutElastic: () => xO,
    inOutExpo: () => gO,
    inOutQuad: () => eO,
    inOutQuart: () => aO,
    inOutQuint: () => cO,
    inOutSine: () => dO,
    inQuad: () => ZA,
    inQuart: () => iO,
    inQuint: () => sO,
    inSine: () => lO,
    outBack: () => bO,
    outBounce: () => EO,
    outCirc: () => mO,
    outCubic: () => rO,
    outElastic: () => TO,
    outExpo: () => hO,
    outQuad: () => JA,
    outQuart: () => oO,
    outQuint: () => uO,
    outSine: () => fO,
    swingFrom: () => OO,
    swingFromTo: () => AO,
    swingTo: () => SO,
  });
  function ZA(e) {
    return Math.pow(e, 2);
  }
  function JA(e) {
    return -(Math.pow(e - 1, 2) - 1);
  }
  function eO(e) {
    return (e /= 0.5) < 1 ? 0.5 * Math.pow(e, 2) : -0.5 * ((e -= 2) * e - 2);
  }
  function tO(e) {
    return Math.pow(e, 3);
  }
  function rO(e) {
    return Math.pow(e - 1, 3) + 1;
  }
  function nO(e) {
    return (e /= 0.5) < 1
      ? 0.5 * Math.pow(e, 3)
      : 0.5 * (Math.pow(e - 2, 3) + 2);
  }
  function iO(e) {
    return Math.pow(e, 4);
  }
  function oO(e) {
    return -(Math.pow(e - 1, 4) - 1);
  }
  function aO(e) {
    return (e /= 0.5) < 1
      ? 0.5 * Math.pow(e, 4)
      : -0.5 * ((e -= 2) * Math.pow(e, 3) - 2);
  }
  function sO(e) {
    return Math.pow(e, 5);
  }
  function uO(e) {
    return Math.pow(e - 1, 5) + 1;
  }
  function cO(e) {
    return (e /= 0.5) < 1
      ? 0.5 * Math.pow(e, 5)
      : 0.5 * (Math.pow(e - 2, 5) + 2);
  }
  function lO(e) {
    return -Math.cos(e * (Math.PI / 2)) + 1;
  }
  function fO(e) {
    return Math.sin(e * (Math.PI / 2));
  }
  function dO(e) {
    return -0.5 * (Math.cos(Math.PI * e) - 1);
  }
  function pO(e) {
    return e === 0 ? 0 : Math.pow(2, 10 * (e - 1));
  }
  function hO(e) {
    return e === 1 ? 1 : -Math.pow(2, -10 * e) + 1;
  }
  function gO(e) {
    return e === 0
      ? 0
      : e === 1
      ? 1
      : (e /= 0.5) < 1
      ? 0.5 * Math.pow(2, 10 * (e - 1))
      : 0.5 * (-Math.pow(2, -10 * --e) + 2);
  }
  function vO(e) {
    return -(Math.sqrt(1 - e * e) - 1);
  }
  function mO(e) {
    return Math.sqrt(1 - Math.pow(e - 1, 2));
  }
  function yO(e) {
    return (e /= 0.5) < 1
      ? -0.5 * (Math.sqrt(1 - e * e) - 1)
      : 0.5 * (Math.sqrt(1 - (e -= 2) * e) + 1);
  }
  function EO(e) {
    return e < 1 / 2.75
      ? 7.5625 * e * e
      : e < 2 / 2.75
      ? 7.5625 * (e -= 1.5 / 2.75) * e + 0.75
      : e < 2.5 / 2.75
      ? 7.5625 * (e -= 2.25 / 2.75) * e + 0.9375
      : 7.5625 * (e -= 2.625 / 2.75) * e + 0.984375;
  }
  function _O(e) {
    let t = st;
    return e * e * ((t + 1) * e - t);
  }
  function bO(e) {
    let t = st;
    return (e -= 1) * e * ((t + 1) * e + t) + 1;
  }
  function IO(e) {
    let t = st;
    return (e /= 0.5) < 1
      ? 0.5 * (e * e * (((t *= 1.525) + 1) * e - t))
      : 0.5 * ((e -= 2) * e * (((t *= 1.525) + 1) * e + t) + 2);
  }
  function wO(e) {
    let t = st,
      r = 0,
      n = 1;
    return e === 0
      ? 0
      : e === 1
      ? 1
      : (r || (r = 0.3),
        n < 1
          ? ((n = 1), (t = r / 4))
          : (t = (r / (2 * Math.PI)) * Math.asin(1 / n)),
        -(
          n *
          Math.pow(2, 10 * (e -= 1)) *
          Math.sin(((e - t) * (2 * Math.PI)) / r)
        ));
  }
  function TO(e) {
    let t = st,
      r = 0,
      n = 1;
    return e === 0
      ? 0
      : e === 1
      ? 1
      : (r || (r = 0.3),
        n < 1
          ? ((n = 1), (t = r / 4))
          : (t = (r / (2 * Math.PI)) * Math.asin(1 / n)),
        n * Math.pow(2, -10 * e) * Math.sin(((e - t) * (2 * Math.PI)) / r) + 1);
  }
  function xO(e) {
    let t = st,
      r = 0,
      n = 1;
    return e === 0
      ? 0
      : (e /= 1 / 2) === 2
      ? 1
      : (r || (r = 0.3 * 1.5),
        n < 1
          ? ((n = 1), (t = r / 4))
          : (t = (r / (2 * Math.PI)) * Math.asin(1 / n)),
        e < 1
          ? -0.5 *
            (n *
              Math.pow(2, 10 * (e -= 1)) *
              Math.sin(((e - t) * (2 * Math.PI)) / r))
          : n *
              Math.pow(2, -10 * (e -= 1)) *
              Math.sin(((e - t) * (2 * Math.PI)) / r) *
              0.5 +
            1);
  }
  function AO(e) {
    let t = st;
    return (e /= 0.5) < 1
      ? 0.5 * (e * e * (((t *= 1.525) + 1) * e - t))
      : 0.5 * ((e -= 2) * e * (((t *= 1.525) + 1) * e + t) + 2);
  }
  function OO(e) {
    let t = st;
    return e * e * ((t + 1) * e - t);
  }
  function SO(e) {
    let t = st;
    return (e -= 1) * e * ((t + 1) * e + t) + 1;
  }
  function RO(e) {
    return e < 1 / 2.75
      ? 7.5625 * e * e
      : e < 2 / 2.75
      ? 7.5625 * (e -= 1.5 / 2.75) * e + 0.75
      : e < 2.5 / 2.75
      ? 7.5625 * (e -= 2.25 / 2.75) * e + 0.9375
      : 7.5625 * (e -= 2.625 / 2.75) * e + 0.984375;
  }
  function CO(e) {
    return e < 1 / 2.75
      ? 7.5625 * e * e
      : e < 2 / 2.75
      ? 2 - (7.5625 * (e -= 1.5 / 2.75) * e + 0.75)
      : e < 2.5 / 2.75
      ? 2 - (7.5625 * (e -= 2.25 / 2.75) * e + 0.9375)
      : 2 - (7.5625 * (e -= 2.625 / 2.75) * e + 0.984375);
  }
  var _r,
    st,
    jA,
    YA,
    QA,
    $A,
    to = ye(() => {
      "use strict";
      (_r = pe(eo())),
        (st = 1.70158),
        (jA = (0, _r.default)(0.25, 0.1, 0.25, 1)),
        (YA = (0, _r.default)(0.42, 0, 1, 1)),
        (QA = (0, _r.default)(0, 0, 0.58, 1)),
        ($A = (0, _r.default)(0.42, 0, 0.58, 1));
    });
  var ld = {};
  Me(ld, {
    applyEasing: () => PO,
    createBezierEasing: () => LO,
    optimizeFloat: () => Ir,
  });
  function Ir(e, t = 5, r = 10) {
    let n = Math.pow(r, t),
      i = Number(Math.round(e * n) / n);
    return Math.abs(i) > 1e-4 ? i : 0;
  }
  function LO(e) {
    return (0, cd.default)(...e);
  }
  function PO(e, t, r) {
    return t === 0
      ? 0
      : t === 1
      ? 1
      : Ir(r ? (t > 0 ? r(t) : t) : t > 0 && e && br[e] ? br[e](t) : t);
  }
  var cd,
    ro = ye(() => {
      "use strict";
      to();
      cd = pe(eo());
    });
  var pd = {};
  Me(pd, {
    createElementState: () => dd,
    ixElements: () => zO,
    mergeActionState: () => no,
  });
  function dd(e, t, r, n, i) {
    let o =
      r === NO ? (0, Ht.getIn)(i, ["config", "target", "objectId"]) : null;
    return (0, Ht.mergeIn)(e, [n], { id: n, ref: t, refId: o, refType: r });
  }
  function no(e, t, r, n, i) {
    let o = jO(i);
    return (0, Ht.mergeIn)(e, [t, BO, r], n, o);
  }
  function jO(e) {
    let { config: t } = e;
    return KO.reduce((r, n) => {
      let i = n[0],
        o = n[1],
        s = t[i],
        a = t[o];
      return s != null && a != null && (r[o] = a), r;
    }, {});
  }
  var Ht,
    Vq,
    NO,
    Hq,
    DO,
    MO,
    FO,
    qO,
    kO,
    XO,
    WO,
    GO,
    UO,
    VO,
    HO,
    fd,
    BO,
    zO,
    KO,
    hd = ye(() => {
      "use strict";
      Ht = pe(Mt());
      qe();
      ({
        HTML_ELEMENT: Vq,
        PLAIN_OBJECT: NO,
        ABSTRACT_NODE: Hq,
        CONFIG_X_VALUE: DO,
        CONFIG_Y_VALUE: MO,
        CONFIG_Z_VALUE: FO,
        CONFIG_VALUE: qO,
        CONFIG_X_UNIT: kO,
        CONFIG_Y_UNIT: XO,
        CONFIG_Z_UNIT: WO,
        CONFIG_UNIT: GO,
      } = Re),
        ({
          IX2_SESSION_STOPPED: UO,
          IX2_INSTANCE_ADDED: VO,
          IX2_ELEMENT_STATE_CHANGED: HO,
        } = Te),
        (fd = {}),
        (BO = "refState"),
        (zO = (e = fd, t = {}) => {
          switch (t.type) {
            case UO:
              return fd;
            case VO: {
              let {
                  elementId: r,
                  element: n,
                  origin: i,
                  actionItem: o,
                  refType: s,
                } = t.payload,
                { actionTypeId: a } = o,
                u = e;
              return (
                (0, Ht.getIn)(u, [r, n]) !== n && (u = dd(u, n, s, r, o)),
                no(u, r, a, i, o)
              );
            }
            case HO: {
              let {
                elementId: r,
                actionTypeId: n,
                current: i,
                actionItem: o,
              } = t.payload;
              return no(e, r, n, i, o);
            }
            default:
              return e;
          }
        });
      KO = [
        [DO, kO],
        [MO, XO],
        [FO, WO],
        [qO, GO],
      ];
    });
  var gd = h((io) => {
    "use strict";
    Object.defineProperty(io, "__esModule", { value: !0 });
    function YO(e, t) {
      for (var r in t)
        Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
    }
    YO(io, {
      clearPlugin: function () {
        return rS;
      },
      createPluginInstance: function () {
        return eS;
      },
      getPluginConfig: function () {
        return QO;
      },
      getPluginDestination: function () {
        return JO;
      },
      getPluginDuration: function () {
        return $O;
      },
      getPluginOrigin: function () {
        return ZO;
      },
      renderPlugin: function () {
        return tS;
      },
    });
    var QO = (e) => e.value,
      $O = (e, t) => {
        if (t.config.duration !== "auto") return null;
        let r = parseFloat(e.getAttribute("data-duration"));
        return r > 0
          ? r * 1e3
          : parseFloat(e.getAttribute("data-default-duration")) * 1e3;
      },
      ZO = (e) => e || { value: 0 },
      JO = (e) => ({ value: e.value }),
      eS = (e) => {
        let t = window.Webflow.require("lottie").createInstance(e);
        return t.stop(), t.setSubframe(!0), t;
      },
      tS = (e, t, r) => {
        if (!e) return;
        let n = t[r.actionTypeId].value / 100;
        e.goToFrame(e.frames * n);
      },
      rS = (e) => {
        window.Webflow.require("lottie").createInstance(e).stop();
      };
  });
  var md = h((oo) => {
    "use strict";
    Object.defineProperty(oo, "__esModule", { value: !0 });
    function nS(e, t) {
      for (var r in t)
        Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
    }
    nS(oo, {
      clearPlugin: function () {
        return pS;
      },
      createPluginInstance: function () {
        return fS;
      },
      getPluginConfig: function () {
        return sS;
      },
      getPluginDestination: function () {
        return lS;
      },
      getPluginDuration: function () {
        return uS;
      },
      getPluginOrigin: function () {
        return cS;
      },
      renderPlugin: function () {
        return dS;
      },
    });
    var iS = (e) => document.querySelector(`[data-w-id="${e}"]`),
      oS = () => window.Webflow.require("spline"),
      aS = (e, t) => e.filter((r) => !t.includes(r)),
      sS = (e, t) => e.value[t],
      uS = () => null,
      vd = Object.freeze({
        positionX: 0,
        positionY: 0,
        positionZ: 0,
        rotationX: 0,
        rotationY: 0,
        rotationZ: 0,
        scaleX: 1,
        scaleY: 1,
        scaleZ: 1,
      }),
      cS = (e, t) => {
        let r = t.config.value,
          n = Object.keys(r);
        if (e) {
          let o = Object.keys(e),
            s = aS(n, o);
          return s.length ? s.reduce((u, l) => ((u[l] = vd[l]), u), e) : e;
        }
        return n.reduce((o, s) => ((o[s] = vd[s]), o), {});
      },
      lS = (e) => e.value,
      fS = (e, t) => {
        let r = t?.config?.target?.pluginElement;
        return r ? iS(r) : null;
      },
      dS = (e, t, r) => {
        let n = oS(),
          i = n.getInstance(e),
          o = r.config.target.objectId,
          s = (a) => {
            if (!a)
              throw new Error("Invalid spline app passed to renderSpline");
            let u = o && a.findObjectById(o);
            if (!u) return;
            let { PLUGIN_SPLINE: l } = t;
            l.positionX != null && (u.position.x = l.positionX),
              l.positionY != null && (u.position.y = l.positionY),
              l.positionZ != null && (u.position.z = l.positionZ),
              l.rotationX != null && (u.rotation.x = l.rotationX),
              l.rotationY != null && (u.rotation.y = l.rotationY),
              l.rotationZ != null && (u.rotation.z = l.rotationZ),
              l.scaleX != null && (u.scale.x = l.scaleX),
              l.scaleY != null && (u.scale.y = l.scaleY),
              l.scaleZ != null && (u.scale.z = l.scaleZ);
          };
        i ? s(i.spline) : n.setLoadHandler(e, s);
      },
      pS = () => null;
  });
  var so = h((ao) => {
    "use strict";
    Object.defineProperty(ao, "__esModule", { value: !0 });
    Object.defineProperty(ao, "normalizeColor", {
      enumerable: !0,
      get: function () {
        return hS;
      },
    });
    var yd = {
      aliceblue: "#F0F8FF",
      antiquewhite: "#FAEBD7",
      aqua: "#00FFFF",
      aquamarine: "#7FFFD4",
      azure: "#F0FFFF",
      beige: "#F5F5DC",
      bisque: "#FFE4C4",
      black: "#000000",
      blanchedalmond: "#FFEBCD",
      blue: "#0000FF",
      blueviolet: "#8A2BE2",
      brown: "#A52A2A",
      burlywood: "#DEB887",
      cadetblue: "#5F9EA0",
      chartreuse: "#7FFF00",
      chocolate: "#D2691E",
      coral: "#FF7F50",
      cornflowerblue: "#6495ED",
      cornsilk: "#FFF8DC",
      crimson: "#DC143C",
      cyan: "#00FFFF",
      darkblue: "#00008B",
      darkcyan: "#008B8B",
      darkgoldenrod: "#B8860B",
      darkgray: "#A9A9A9",
      darkgreen: "#006400",
      darkgrey: "#A9A9A9",
      darkkhaki: "#BDB76B",
      darkmagenta: "#8B008B",
      darkolivegreen: "#556B2F",
      darkorange: "#FF8C00",
      darkorchid: "#9932CC",
      darkred: "#8B0000",
      darksalmon: "#E9967A",
      darkseagreen: "#8FBC8F",
      darkslateblue: "#483D8B",
      darkslategray: "#2F4F4F",
      darkslategrey: "#2F4F4F",
      darkturquoise: "#00CED1",
      darkviolet: "#9400D3",
      deeppink: "#FF1493",
      deepskyblue: "#00BFFF",
      dimgray: "#696969",
      dimgrey: "#696969",
      dodgerblue: "#1E90FF",
      firebrick: "#B22222",
      floralwhite: "#FFFAF0",
      forestgreen: "#228B22",
      fuchsia: "#FF00FF",
      gainsboro: "#DCDCDC",
      ghostwhite: "#F8F8FF",
      gold: "#FFD700",
      goldenrod: "#DAA520",
      gray: "#808080",
      green: "#008000",
      greenyellow: "#ADFF2F",
      grey: "#808080",
      honeydew: "#F0FFF0",
      hotpink: "#FF69B4",
      indianred: "#CD5C5C",
      indigo: "#4B0082",
      ivory: "#FFFFF0",
      khaki: "#F0E68C",
      lavender: "#E6E6FA",
      lavenderblush: "#FFF0F5",
      lawngreen: "#7CFC00",
      lemonchiffon: "#FFFACD",
      lightblue: "#ADD8E6",
      lightcoral: "#F08080",
      lightcyan: "#E0FFFF",
      lightgoldenrodyellow: "#FAFAD2",
      lightgray: "#D3D3D3",
      lightgreen: "#90EE90",
      lightgrey: "#D3D3D3",
      lightpink: "#FFB6C1",
      lightsalmon: "#FFA07A",
      lightseagreen: "#20B2AA",
      lightskyblue: "#87CEFA",
      lightslategray: "#778899",
      lightslategrey: "#778899",
      lightsteelblue: "#B0C4DE",
      lightyellow: "#FFFFE0",
      lime: "#00FF00",
      limegreen: "#32CD32",
      linen: "#FAF0E6",
      magenta: "#FF00FF",
      maroon: "#800000",
      mediumaquamarine: "#66CDAA",
      mediumblue: "#0000CD",
      mediumorchid: "#BA55D3",
      mediumpurple: "#9370DB",
      mediumseagreen: "#3CB371",
      mediumslateblue: "#7B68EE",
      mediumspringgreen: "#00FA9A",
      mediumturquoise: "#48D1CC",
      mediumvioletred: "#C71585",
      midnightblue: "#191970",
      mintcream: "#F5FFFA",
      mistyrose: "#FFE4E1",
      moccasin: "#FFE4B5",
      navajowhite: "#FFDEAD",
      navy: "#000080",
      oldlace: "#FDF5E6",
      olive: "#808000",
      olivedrab: "#6B8E23",
      orange: "#FFA500",
      orangered: "#FF4500",
      orchid: "#DA70D6",
      palegoldenrod: "#EEE8AA",
      palegreen: "#98FB98",
      paleturquoise: "#AFEEEE",
      palevioletred: "#DB7093",
      papayawhip: "#FFEFD5",
      peachpuff: "#FFDAB9",
      peru: "#CD853F",
      pink: "#FFC0CB",
      plum: "#DDA0DD",
      powderblue: "#B0E0E6",
      purple: "#800080",
      rebeccapurple: "#663399",
      red: "#FF0000",
      rosybrown: "#BC8F8F",
      royalblue: "#4169E1",
      saddlebrown: "#8B4513",
      salmon: "#FA8072",
      sandybrown: "#F4A460",
      seagreen: "#2E8B57",
      seashell: "#FFF5EE",
      sienna: "#A0522D",
      silver: "#C0C0C0",
      skyblue: "#87CEEB",
      slateblue: "#6A5ACD",
      slategray: "#708090",
      slategrey: "#708090",
      snow: "#FFFAFA",
      springgreen: "#00FF7F",
      steelblue: "#4682B4",
      tan: "#D2B48C",
      teal: "#008080",
      thistle: "#D8BFD8",
      tomato: "#FF6347",
      turquoise: "#40E0D0",
      violet: "#EE82EE",
      wheat: "#F5DEB3",
      white: "#FFFFFF",
      whitesmoke: "#F5F5F5",
      yellow: "#FFFF00",
      yellowgreen: "#9ACD32",
    };
    function hS(e) {
      let t,
        r,
        n,
        i = 1,
        o = e.replace(/\s/g, "").toLowerCase(),
        a = (typeof yd[o] == "string" ? yd[o].toLowerCase() : null) || o;
      if (a.startsWith("#")) {
        let u = a.substring(1);
        u.length === 3 || u.length === 4
          ? ((t = parseInt(u[0] + u[0], 16)),
            (r = parseInt(u[1] + u[1], 16)),
            (n = parseInt(u[2] + u[2], 16)),
            u.length === 4 && (i = parseInt(u[3] + u[3], 16) / 255))
          : (u.length === 6 || u.length === 8) &&
            ((t = parseInt(u.substring(0, 2), 16)),
            (r = parseInt(u.substring(2, 4), 16)),
            (n = parseInt(u.substring(4, 6), 16)),
            u.length === 8 && (i = parseInt(u.substring(6, 8), 16) / 255));
      } else if (a.startsWith("rgba")) {
        let u = a.match(/rgba\(([^)]+)\)/)[1].split(",");
        (t = parseInt(u[0], 10)),
          (r = parseInt(u[1], 10)),
          (n = parseInt(u[2], 10)),
          (i = parseFloat(u[3]));
      } else if (a.startsWith("rgb")) {
        let u = a.match(/rgb\(([^)]+)\)/)[1].split(",");
        (t = parseInt(u[0], 10)),
          (r = parseInt(u[1], 10)),
          (n = parseInt(u[2], 10));
      } else if (a.startsWith("hsla")) {
        let u = a.match(/hsla\(([^)]+)\)/)[1].split(","),
          l = parseFloat(u[0]),
          b = parseFloat(u[1].replace("%", "")) / 100,
          f = parseFloat(u[2].replace("%", "")) / 100;
        i = parseFloat(u[3]);
        let E = (1 - Math.abs(2 * f - 1)) * b,
          m = E * (1 - Math.abs(((l / 60) % 2) - 1)),
          y = f - E / 2,
          w,
          A,
          T;
        l >= 0 && l < 60
          ? ((w = E), (A = m), (T = 0))
          : l >= 60 && l < 120
          ? ((w = m), (A = E), (T = 0))
          : l >= 120 && l < 180
          ? ((w = 0), (A = E), (T = m))
          : l >= 180 && l < 240
          ? ((w = 0), (A = m), (T = E))
          : l >= 240 && l < 300
          ? ((w = m), (A = 0), (T = E))
          : ((w = E), (A = 0), (T = m)),
          (t = Math.round((w + y) * 255)),
          (r = Math.round((A + y) * 255)),
          (n = Math.round((T + y) * 255));
      } else if (a.startsWith("hsl")) {
        let u = a.match(/hsl\(([^)]+)\)/)[1].split(","),
          l = parseFloat(u[0]),
          b = parseFloat(u[1].replace("%", "")) / 100,
          f = parseFloat(u[2].replace("%", "")) / 100,
          E = (1 - Math.abs(2 * f - 1)) * b,
          m = E * (1 - Math.abs(((l / 60) % 2) - 1)),
          y = f - E / 2,
          w,
          A,
          T;
        l >= 0 && l < 60
          ? ((w = E), (A = m), (T = 0))
          : l >= 60 && l < 120
          ? ((w = m), (A = E), (T = 0))
          : l >= 120 && l < 180
          ? ((w = 0), (A = E), (T = m))
          : l >= 180 && l < 240
          ? ((w = 0), (A = m), (T = E))
          : l >= 240 && l < 300
          ? ((w = m), (A = 0), (T = E))
          : ((w = E), (A = 0), (T = m)),
          (t = Math.round((w + y) * 255)),
          (r = Math.round((A + y) * 255)),
          (n = Math.round((T + y) * 255));
      }
      if (Number.isNaN(t) || Number.isNaN(r) || Number.isNaN(n))
        throw new Error(
          `Invalid color in [ix2/shared/utils/normalizeColor.js] '${e}'`
        );
      return { red: t, green: r, blue: n, alpha: i };
    }
  });
  var Ed = h((uo) => {
    "use strict";
    Object.defineProperty(uo, "__esModule", { value: !0 });
    function gS(e, t) {
      for (var r in t)
        Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
    }
    gS(uo, {
      clearPlugin: function () {
        return wS;
      },
      createPluginInstance: function () {
        return bS;
      },
      getPluginConfig: function () {
        return mS;
      },
      getPluginDestination: function () {
        return _S;
      },
      getPluginDuration: function () {
        return yS;
      },
      getPluginOrigin: function () {
        return ES;
      },
      renderPlugin: function () {
        return IS;
      },
    });
    var vS = so(),
      mS = (e, t) => e.value[t],
      yS = () => null,
      ES = (e, t) => {
        if (e) return e;
        let r = t.config.value,
          n = t.config.target.objectId,
          i = getComputedStyle(document.documentElement).getPropertyValue(n);
        if (r.size != null) return { size: parseInt(i, 10) };
        if (r.red != null && r.green != null && r.blue != null)
          return (0, vS.normalizeColor)(i);
      },
      _S = (e) => e.value,
      bS = () => null,
      IS = (e, t, r) => {
        let n = r.config.target.objectId,
          i = r.config.value.unit,
          { PLUGIN_VARIABLE: o } = t,
          { size: s, red: a, green: u, blue: l, alpha: b } = o,
          f;
        s != null && (f = s + i),
          a != null &&
            l != null &&
            u != null &&
            b != null &&
            (f = `rgba(${a}, ${u}, ${l}, ${b})`),
          f != null && document.documentElement.style.setProperty(n, f);
      },
      wS = (e, t) => {
        let r = t.config.target.objectId;
        document.documentElement.style.removeProperty(r);
      };
  });
  var bd = h((fo) => {
    "use strict";
    Object.defineProperty(fo, "__esModule", { value: !0 });
    Object.defineProperty(fo, "pluginMethodMap", {
      enumerable: !0,
      get: function () {
        return OS;
      },
    });
    var co = (qe(), $e(xs)),
      TS = lo(gd()),
      xS = lo(md()),
      AS = lo(Ed());
    function _d(e) {
      if (typeof WeakMap != "function") return null;
      var t = new WeakMap(),
        r = new WeakMap();
      return (_d = function (n) {
        return n ? r : t;
      })(e);
    }
    function lo(e, t) {
      if (!t && e && e.__esModule) return e;
      if (e === null || (typeof e != "object" && typeof e != "function"))
        return { default: e };
      var r = _d(t);
      if (r && r.has(e)) return r.get(e);
      var n = { __proto__: null },
        i = Object.defineProperty && Object.getOwnPropertyDescriptor;
      for (var o in e)
        if (o !== "default" && Object.prototype.hasOwnProperty.call(e, o)) {
          var s = i ? Object.getOwnPropertyDescriptor(e, o) : null;
          s && (s.get || s.set)
            ? Object.defineProperty(n, o, s)
            : (n[o] = e[o]);
        }
      return (n.default = e), r && r.set(e, n), n;
    }
    var OS = new Map([
      [co.ActionTypeConsts.PLUGIN_LOTTIE, { ...TS }],
      [co.ActionTypeConsts.PLUGIN_SPLINE, { ...xS }],
      [co.ActionTypeConsts.PLUGIN_VARIABLE, { ...AS }],
    ]);
  });
  var Id = {};
  Me(Id, {
    clearPlugin: () => yo,
    createPluginInstance: () => RS,
    getPluginConfig: () => ho,
    getPluginDestination: () => vo,
    getPluginDuration: () => SS,
    getPluginOrigin: () => go,
    isPluginType: () => wt,
    renderPlugin: () => mo,
  });
  function wt(e) {
    return po.pluginMethodMap.has(e);
  }
  var po,
    Tt,
    ho,
    go,
    SS,
    vo,
    RS,
    mo,
    yo,
    Eo = ye(() => {
      "use strict";
      mn();
      po = pe(bd());
      (Tt = (e) => (t) => {
        if (!Ke) return () => null;
        let r = po.pluginMethodMap.get(t);
        if (!r) throw new Error(`IX2 no plugin configured for: ${t}`);
        let n = r[e];
        if (!n) throw new Error(`IX2 invalid plugin method: ${e}`);
        return n;
      }),
        (ho = Tt("getPluginConfig")),
        (go = Tt("getPluginOrigin")),
        (SS = Tt("getPluginDuration")),
        (vo = Tt("getPluginDestination")),
        (RS = Tt("createPluginInstance")),
        (mo = Tt("renderPlugin")),
        (yo = Tt("clearPlugin"));
    });
  var Td = h(($q, wd) => {
    function CS(e, t) {
      return e == null || e !== e ? t : e;
    }
    wd.exports = CS;
  });
  var Ad = h((Zq, xd) => {
    function LS(e, t, r, n) {
      var i = -1,
        o = e == null ? 0 : e.length;
      for (n && o && (r = e[++i]); ++i < o; ) r = t(r, e[i], i, e);
      return r;
    }
    xd.exports = LS;
  });
  var Sd = h((Jq, Od) => {
    function PS(e) {
      return function (t, r, n) {
        for (var i = -1, o = Object(t), s = n(t), a = s.length; a--; ) {
          var u = s[e ? a : ++i];
          if (r(o[u], u, o) === !1) break;
        }
        return t;
      };
    }
    Od.exports = PS;
  });
  var Cd = h((ek, Rd) => {
    var NS = Sd(),
      DS = NS();
    Rd.exports = DS;
  });
  var _o = h((tk, Ld) => {
    var MS = Cd(),
      FS = vr();
    function qS(e, t) {
      return e && MS(e, t, FS);
    }
    Ld.exports = qS;
  });
  var Nd = h((rk, Pd) => {
    var kS = bt();
    function XS(e, t) {
      return function (r, n) {
        if (r == null) return r;
        if (!kS(r)) return e(r, n);
        for (
          var i = r.length, o = t ? i : -1, s = Object(r);
          (t ? o-- : ++o < i) && n(s[o], o, s) !== !1;

        );
        return r;
      };
    }
    Pd.exports = XS;
  });
  var bo = h((nk, Dd) => {
    var WS = _o(),
      GS = Nd(),
      US = GS(WS);
    Dd.exports = US;
  });
  var Fd = h((ik, Md) => {
    function VS(e, t, r, n, i) {
      return (
        i(e, function (o, s, a) {
          r = n ? ((n = !1), o) : t(r, o, s, a);
        }),
        r
      );
    }
    Md.exports = VS;
  });
  var kd = h((ok, qd) => {
    var HS = Ad(),
      BS = bo(),
      zS = ht(),
      KS = Fd(),
      jS = xe();
    function YS(e, t, r) {
      var n = jS(e) ? HS : KS,
        i = arguments.length < 3;
      return n(e, zS(t, 4), r, i, BS);
    }
    qd.exports = YS;
  });
  var Wd = h((ak, Xd) => {
    var QS = Qi(),
      $S = ht(),
      ZS = $i(),
      JS = Math.max,
      eR = Math.min;
    function tR(e, t, r) {
      var n = e == null ? 0 : e.length;
      if (!n) return -1;
      var i = n - 1;
      return (
        r !== void 0 &&
          ((i = ZS(r)), (i = r < 0 ? JS(n + i, 0) : eR(i, n - 1))),
        QS(e, $S(t, 3), i, !0)
      );
    }
    Xd.exports = tR;
  });
  var Ud = h((sk, Gd) => {
    var rR = Yi(),
      nR = Wd(),
      iR = rR(nR);
    Gd.exports = iR;
  });
  function Vd(e, t) {
    return e === t ? e !== 0 || t !== 0 || 1 / e === 1 / t : e !== e && t !== t;
  }
  function oR(e, t) {
    if (Vd(e, t)) return !0;
    if (
      typeof e != "object" ||
      e === null ||
      typeof t != "object" ||
      t === null
    )
      return !1;
    let r = Object.keys(e),
      n = Object.keys(t);
    if (r.length !== n.length) return !1;
    for (let i = 0; i < r.length; i++)
      if (!Object.hasOwn(t, r[i]) || !Vd(e[r[i]], t[r[i]])) return !1;
    return !0;
  }
  var Io,
    Hd = ye(() => {
      "use strict";
      Io = oR;
    });
  var up = {};
  Me(up, {
    cleanupHTMLElement: () => rC,
    clearAllStyles: () => tC,
    clearObjectCache: () => IR,
    getActionListProgress: () => iC,
    getAffectedElements: () => Oo,
    getComputedStyle: () => CR,
    getDestinationValues: () => qR,
    getElementId: () => AR,
    getInstanceId: () => TR,
    getInstanceOrigin: () => NR,
    getItemConfigByKey: () => FR,
    getMaxDurationItemIndex: () => sp,
    getNamespacedParameterId: () => sC,
    getRenderType: () => ip,
    getStyleProp: () => kR,
    mediaQueriesEqual: () => cC,
    observeStore: () => RR,
    reduceListToGroup: () => oC,
    reifyState: () => OR,
    renderHTMLElement: () => XR,
    shallowEqual: () => Io,
    shouldAllowMediaQuery: () => uC,
    shouldNamespaceEventParameter: () => aC,
    stringifyTarget: () => lC,
  });
  function IR() {
    _n.clear();
  }
  function TR() {
    return "i" + wR++;
  }
  function AR(e, t) {
    for (let r in e) {
      let n = e[r];
      if (n && n.ref === t) return n.id;
    }
    return "e" + xR++;
  }
  function OR({ events: e, actionLists: t, site: r } = {}) {
    let n = (0, Tn.default)(
        e,
        (s, a) => {
          let { eventTypeId: u } = a;
          return s[u] || (s[u] = {}), (s[u][a.id] = a), s;
        },
        {}
      ),
      i = r && r.mediaQueries,
      o = [];
    return (
      i
        ? (o = i.map((s) => s.key))
        : ((i = []), console.warn("IX2 missing mediaQueries in site data")),
      {
        ixData: {
          events: e,
          actionLists: t,
          eventTypeMap: n,
          mediaQueries: i,
          mediaQueryKeys: o,
        },
      }
    );
  }
  function RR({ store: e, select: t, onChange: r, comparator: n = SR }) {
    let { getState: i, subscribe: o } = e,
      s = o(u),
      a = t(i());
    function u() {
      let l = t(i());
      if (l == null) {
        s();
        return;
      }
      n(l, a) || ((a = l), r(a, e));
    }
    return s;
  }
  function Kd(e) {
    let t = typeof e;
    if (t === "string") return { id: e };
    if (e != null && t === "object") {
      let {
        id: r,
        objectId: n,
        selector: i,
        selectorGuids: o,
        appliesTo: s,
        useEventTarget: a,
      } = e;
      return {
        id: r,
        objectId: n,
        selector: i,
        selectorGuids: o,
        appliesTo: s,
        useEventTarget: a,
      };
    }
    return {};
  }
  function Oo({
    config: e,
    event: t,
    eventTarget: r,
    elementRoot: n,
    elementApi: i,
  }) {
    if (!i) throw new Error("IX2 missing elementApi");
    let { targets: o } = e;
    if (Array.isArray(o) && o.length > 0)
      return o.reduce(
        (C, I) =>
          C.concat(
            Oo({
              config: { target: I },
              event: t,
              eventTarget: r,
              elementRoot: n,
              elementApi: i,
            })
          ),
        []
      );
    let {
        getValidDocument: s,
        getQuerySelector: a,
        queryDocument: u,
        getChildElements: l,
        getSiblingElements: b,
        matchSelector: f,
        elementContains: E,
        isSiblingNode: m,
      } = i,
      { target: y } = e;
    if (!y) return [];
    let {
      id: w,
      objectId: A,
      selector: T,
      selectorGuids: N,
      appliesTo: L,
      useEventTarget: F,
    } = Kd(y);
    if (A) return [_n.has(A) ? _n.get(A) : _n.set(A, {}).get(A)];
    if (L === bi.PAGE) {
      let C = s(w);
      return C ? [C] : [];
    }
    let q = (t?.action?.config?.affectedElements ?? {})[w || T] || {},
      j = !!(q.id || q.selector),
      K,
      Q,
      re,
      z = t && a(Kd(t.target));
    if (
      (j
        ? ((K = q.limitAffectedElements), (Q = z), (re = a(q)))
        : (Q = re = a({ id: w, selector: T, selectorGuids: N })),
      t && F)
    ) {
      let C = r && (re || F === !0) ? [r] : u(z);
      if (re) {
        if (F === ER) return u(re).filter((I) => C.some((P) => E(I, P)));
        if (F === Bd) return u(re).filter((I) => C.some((P) => E(P, I)));
        if (F === zd) return u(re).filter((I) => C.some((P) => m(P, I)));
      }
      return C;
    }
    return Q == null || re == null
      ? []
      : Ke && n
      ? u(re).filter((C) => n.contains(C))
      : K === Bd
      ? u(Q, re)
      : K === yR
      ? l(u(Q)).filter(f(re))
      : K === zd
      ? b(u(Q)).filter(f(re))
      : u(re);
  }
  function CR({ element: e, actionItem: t }) {
    if (!Ke) return {};
    let { actionTypeId: r } = t;
    switch (r) {
      case Yt:
      case Qt:
      case $t:
      case Zt:
      case An:
        return window.getComputedStyle(e);
      default:
        return {};
    }
  }
  function NR(e, t = {}, r = {}, n, i) {
    let { getStyle: o } = i,
      { actionTypeId: s } = n;
    if (wt(s)) return go(s)(t[s], n);
    switch (n.actionTypeId) {
      case zt:
      case Kt:
      case jt:
      case Ar:
        return t[n.actionTypeId] || So[n.actionTypeId];
      case Or:
        return LR(t[n.actionTypeId], n.config.filters);
      case Sr:
        return PR(t[n.actionTypeId], n.config.fontVariations);
      case tp:
        return { value: (0, ut.default)(parseFloat(o(e, In)), 1) };
      case Yt: {
        let a = o(e, rt),
          u = o(e, nt),
          l,
          b;
        return (
          n.config.widthUnit === vt
            ? (l = jd.test(a) ? parseFloat(a) : parseFloat(r.width))
            : (l = (0, ut.default)(parseFloat(a), parseFloat(r.width))),
          n.config.heightUnit === vt
            ? (b = jd.test(u) ? parseFloat(u) : parseFloat(r.height))
            : (b = (0, ut.default)(parseFloat(u), parseFloat(r.height))),
          { widthValue: l, heightValue: b }
        );
      }
      case Qt:
      case $t:
      case Zt:
        return ZR({
          element: e,
          actionTypeId: n.actionTypeId,
          computedStyle: r,
          getStyle: o,
        });
      case An:
        return { value: (0, ut.default)(o(e, wn), r.display) };
      case bR:
        return t[n.actionTypeId] || { value: 0 };
      default:
        return;
    }
  }
  function qR({ element: e, actionItem: t, elementApi: r }) {
    if (wt(t.actionTypeId)) return vo(t.actionTypeId)(t.config);
    switch (t.actionTypeId) {
      case zt:
      case Kt:
      case jt:
      case Ar: {
        let { xValue: n, yValue: i, zValue: o } = t.config;
        return { xValue: n, yValue: i, zValue: o };
      }
      case Yt: {
        let { getStyle: n, setStyle: i, getProperty: o } = r,
          { widthUnit: s, heightUnit: a } = t.config,
          { widthValue: u, heightValue: l } = t.config;
        if (!Ke) return { widthValue: u, heightValue: l };
        if (s === vt) {
          let b = n(e, rt);
          i(e, rt, ""), (u = o(e, "offsetWidth")), i(e, rt, b);
        }
        if (a === vt) {
          let b = n(e, nt);
          i(e, nt, ""), (l = o(e, "offsetHeight")), i(e, nt, b);
        }
        return { widthValue: u, heightValue: l };
      }
      case Qt:
      case $t:
      case Zt: {
        let {
          rValue: n,
          gValue: i,
          bValue: o,
          aValue: s,
          globalSwatchId: a,
        } = t.config;
        if (a && a.startsWith("--")) {
          let { getStyle: u } = r,
            l = u(e, a),
            b = (0, $d.normalizeColor)(l);
          return {
            rValue: b.red,
            gValue: b.green,
            bValue: b.blue,
            aValue: b.alpha,
          };
        }
        return { rValue: n, gValue: i, bValue: o, aValue: s };
      }
      case Or:
        return t.config.filters.reduce(DR, {});
      case Sr:
        return t.config.fontVariations.reduce(MR, {});
      default: {
        let { value: n } = t.config;
        return { value: n };
      }
    }
  }
  function ip(e) {
    if (/^TRANSFORM_/.test(e)) return Jd;
    if (/^STYLE_/.test(e)) return xo;
    if (/^GENERAL_/.test(e)) return To;
    if (/^PLUGIN_/.test(e)) return ep;
  }
  function kR(e, t) {
    return e === xo ? t.replace("STYLE_", "").toLowerCase() : null;
  }
  function XR(e, t, r, n, i, o, s, a, u) {
    switch (a) {
      case Jd:
        return HR(e, t, r, i, s);
      case xo:
        return JR(e, t, r, i, o, s);
      case To:
        return eC(e, i, s);
      case ep: {
        let { actionTypeId: l } = i;
        if (wt(l)) return mo(l)(u, t, i);
      }
    }
  }
  function HR(e, t, r, n, i) {
    let o = VR.map((a) => {
        let u = So[a],
          {
            xValue: l = u.xValue,
            yValue: b = u.yValue,
            zValue: f = u.zValue,
            xUnit: E = "",
            yUnit: m = "",
            zUnit: y = "",
          } = t[a] || {};
        switch (a) {
          case zt:
            return `${uR}(${l}${E}, ${b}${m}, ${f}${y})`;
          case Kt:
            return `${cR}(${l}${E}, ${b}${m}, ${f}${y})`;
          case jt:
            return `${lR}(${l}${E}) ${fR}(${b}${m}) ${dR}(${f}${y})`;
          case Ar:
            return `${pR}(${l}${E}, ${b}${m})`;
          default:
            return "";
        }
      }).join(" "),
      { setStyle: s } = i;
    xt(e, gt, i), s(e, gt, o), KR(n, r) && s(e, vn, hR);
  }
  function BR(e, t, r, n) {
    let i = (0, Tn.default)(t, (s, a, u) => `${s} ${u}(${a}${UR(u, r)})`, ""),
      { setStyle: o } = n;
    xt(e, wr, n), o(e, wr, i);
  }
  function zR(e, t, r, n) {
    let i = (0, Tn.default)(
        t,
        (s, a, u) => (s.push(`"${u}" ${a}`), s),
        []
      ).join(", "),
      { setStyle: o } = n;
    xt(e, Tr, n), o(e, Tr, i);
  }
  function KR({ actionTypeId: e }, { xValue: t, yValue: r, zValue: n }) {
    return (
      (e === zt && n !== void 0) ||
      (e === Kt && n !== void 0) ||
      (e === jt && (t !== void 0 || r !== void 0))
    );
  }
  function $R(e, t) {
    let r = e.exec(t);
    return r ? r[1] : "";
  }
  function ZR({ element: e, actionTypeId: t, computedStyle: r, getStyle: n }) {
    let i = Ao[t],
      o = n(e, i),
      s = YR.test(o) ? o : r[i],
      a = $R(QR, s).split(xr);
    return {
      rValue: (0, ut.default)(parseInt(a[0], 10), 255),
      gValue: (0, ut.default)(parseInt(a[1], 10), 255),
      bValue: (0, ut.default)(parseInt(a[2], 10), 255),
      aValue: (0, ut.default)(parseFloat(a[3]), 1),
    };
  }
  function JR(e, t, r, n, i, o) {
    let { setStyle: s } = o;
    switch (n.actionTypeId) {
      case Yt: {
        let { widthUnit: a = "", heightUnit: u = "" } = n.config,
          { widthValue: l, heightValue: b } = r;
        l !== void 0 && (a === vt && (a = "px"), xt(e, rt, o), s(e, rt, l + a)),
          b !== void 0 &&
            (u === vt && (u = "px"), xt(e, nt, o), s(e, nt, b + u));
        break;
      }
      case Or: {
        BR(e, r, n.config, o);
        break;
      }
      case Sr: {
        zR(e, r, n.config, o);
        break;
      }
      case Qt:
      case $t:
      case Zt: {
        let a = Ao[n.actionTypeId],
          u = Math.round(r.rValue),
          l = Math.round(r.gValue),
          b = Math.round(r.bValue),
          f = r.aValue;
        xt(e, a, o),
          s(e, a, f >= 1 ? `rgb(${u},${l},${b})` : `rgba(${u},${l},${b},${f})`);
        break;
      }
      default: {
        let { unit: a = "" } = n.config;
        xt(e, i, o), s(e, i, r.value + a);
        break;
      }
    }
  }
  function eC(e, t, r) {
    let { setStyle: n } = r;
    switch (t.actionTypeId) {
      case An: {
        let { value: i } = t.config;
        i === gR && Ke ? n(e, wn, Ji) : n(e, wn, i);
        return;
      }
    }
  }
  function xt(e, t, r) {
    if (!Ke) return;
    let n = np[t];
    if (!n) return;
    let { getStyle: i, setStyle: o } = r,
      s = i(e, Bt);
    if (!s) {
      o(e, Bt, n);
      return;
    }
    let a = s.split(xr).map(rp);
    a.indexOf(n) === -1 && o(e, Bt, a.concat(n).join(xr));
  }
  function op(e, t, r) {
    if (!Ke) return;
    let n = np[t];
    if (!n) return;
    let { getStyle: i, setStyle: o } = r,
      s = i(e, Bt);
    !s ||
      s.indexOf(n) === -1 ||
      o(
        e,
        Bt,
        s
          .split(xr)
          .map(rp)
          .filter((a) => a !== n)
          .join(xr)
      );
  }
  function tC({ store: e, elementApi: t }) {
    let { ixData: r } = e.getState(),
      { events: n = {}, actionLists: i = {} } = r;
    Object.keys(n).forEach((o) => {
      let s = n[o],
        { config: a } = s.action,
        { actionListId: u } = a,
        l = i[u];
      l && Yd({ actionList: l, event: s, elementApi: t });
    }),
      Object.keys(i).forEach((o) => {
        Yd({ actionList: i[o], elementApi: t });
      });
  }
  function Yd({ actionList: e = {}, event: t, elementApi: r }) {
    let { actionItemGroups: n, continuousParameterGroups: i } = e;
    n &&
      n.forEach((o) => {
        Qd({ actionGroup: o, event: t, elementApi: r });
      }),
      i &&
        i.forEach((o) => {
          let { continuousActionGroups: s } = o;
          s.forEach((a) => {
            Qd({ actionGroup: a, event: t, elementApi: r });
          });
        });
  }
  function Qd({ actionGroup: e, event: t, elementApi: r }) {
    let { actionItems: n } = e;
    n.forEach((i) => {
      let { actionTypeId: o, config: s } = i,
        a;
      wt(o)
        ? (a = (u) => yo(o)(u, i))
        : (a = ap({ effect: nC, actionTypeId: o, elementApi: r })),
        Oo({ config: s, event: t, elementApi: r }).forEach(a);
    });
  }
  function rC(e, t, r) {
    let { setStyle: n, getStyle: i } = r,
      { actionTypeId: o } = t;
    if (o === Yt) {
      let { config: s } = t;
      s.widthUnit === vt && n(e, rt, ""), s.heightUnit === vt && n(e, nt, "");
    }
    i(e, Bt) && ap({ effect: op, actionTypeId: o, elementApi: r })(e);
  }
  function nC(e, t, r) {
    let { setStyle: n } = r;
    op(e, t, r), n(e, t, ""), t === gt && n(e, vn, "");
  }
  function sp(e) {
    let t = 0,
      r = 0;
    return (
      e.forEach((n, i) => {
        let { config: o } = n,
          s = o.delay + o.duration;
        s >= t && ((t = s), (r = i));
      }),
      r
    );
  }
  function iC(e, t) {
    let { actionItemGroups: r, useFirstGroupAsInitialState: n } = e,
      { actionItem: i, verboseTimeElapsed: o = 0 } = t,
      s = 0,
      a = 0;
    return (
      r.forEach((u, l) => {
        if (n && l === 0) return;
        let { actionItems: b } = u,
          f = b[sp(b)],
          { config: E, actionTypeId: m } = f;
        i.id === f.id && (a = s + o);
        let y = ip(m) === To ? 0 : E.duration;
        s += E.delay + y;
      }),
      s > 0 ? Ir(a / s) : 0
    );
  }
  function oC({ actionList: e, actionItemId: t, rawData: r }) {
    let { actionItemGroups: n, continuousParameterGroups: i } = e,
      o = [],
      s = (a) => (
        o.push((0, xn.mergeIn)(a, ["config"], { delay: 0, duration: 0 })),
        a.id === t
      );
    return (
      n && n.some(({ actionItems: a }) => a.some(s)),
      i &&
        i.some((a) => {
          let { continuousActionGroups: u } = a;
          return u.some(({ actionItems: l }) => l.some(s));
        }),
      (0, xn.setIn)(r, ["actionLists"], {
        [e.id]: { id: e.id, actionItemGroups: [{ actionItems: o }] },
      })
    );
  }
  function aC(e, { basedOn: t }) {
    return (
      (e === ze.SCROLLING_IN_VIEW && (t === et.ELEMENT || t == null)) ||
      (e === ze.MOUSE_MOVE && t === et.ELEMENT)
    );
  }
  function sC(e, t) {
    return e + _R + t;
  }
  function uC(e, t) {
    return t == null ? !0 : e.indexOf(t) !== -1;
  }
  function cC(e, t) {
    return Io(e && e.sort(), t && t.sort());
  }
  function lC(e) {
    if (typeof e == "string") return e;
    if (e.pluginElement && e.objectId) return e.pluginElement + wo + e.objectId;
    if (e.objectId) return e.objectId;
    let { id: t = "", selector: r = "", useEventTarget: n = "" } = e;
    return t + wo + r + wo + n;
  }
  var ut,
    Tn,
    bn,
    xn,
    $d,
    aR,
    sR,
    uR,
    cR,
    lR,
    fR,
    dR,
    pR,
    hR,
    gR,
    In,
    wr,
    Tr,
    rt,
    nt,
    Zd,
    vR,
    mR,
    Bd,
    yR,
    zd,
    ER,
    wn,
    Bt,
    vt,
    xr,
    _R,
    wo,
    Jd,
    To,
    xo,
    ep,
    zt,
    Kt,
    jt,
    Ar,
    tp,
    Or,
    Sr,
    Yt,
    Qt,
    $t,
    Zt,
    An,
    bR,
    rp,
    Ao,
    np,
    _n,
    wR,
    xR,
    SR,
    jd,
    LR,
    PR,
    DR,
    MR,
    FR,
    So,
    WR,
    GR,
    UR,
    VR,
    jR,
    YR,
    QR,
    ap,
    cp = ye(() => {
      "use strict";
      (ut = pe(Td())), (Tn = pe(kd())), (bn = pe(Ud())), (xn = pe(Mt()));
      qe();
      Hd();
      ro();
      $d = pe(so());
      Eo();
      mn();
      ({
        BACKGROUND: aR,
        TRANSFORM: sR,
        TRANSLATE_3D: uR,
        SCALE_3D: cR,
        ROTATE_X: lR,
        ROTATE_Y: fR,
        ROTATE_Z: dR,
        SKEW: pR,
        PRESERVE_3D: hR,
        FLEX: gR,
        OPACITY: In,
        FILTER: wr,
        FONT_VARIATION_SETTINGS: Tr,
        WIDTH: rt,
        HEIGHT: nt,
        BACKGROUND_COLOR: Zd,
        BORDER_COLOR: vR,
        COLOR: mR,
        CHILDREN: Bd,
        IMMEDIATE_CHILDREN: yR,
        SIBLINGS: zd,
        PARENT: ER,
        DISPLAY: wn,
        WILL_CHANGE: Bt,
        AUTO: vt,
        COMMA_DELIMITER: xr,
        COLON_DELIMITER: _R,
        BAR_DELIMITER: wo,
        RENDER_TRANSFORM: Jd,
        RENDER_GENERAL: To,
        RENDER_STYLE: xo,
        RENDER_PLUGIN: ep,
      } = Re),
        ({
          TRANSFORM_MOVE: zt,
          TRANSFORM_SCALE: Kt,
          TRANSFORM_ROTATE: jt,
          TRANSFORM_SKEW: Ar,
          STYLE_OPACITY: tp,
          STYLE_FILTER: Or,
          STYLE_FONT_VARIATION: Sr,
          STYLE_SIZE: Yt,
          STYLE_BACKGROUND_COLOR: Qt,
          STYLE_BORDER: $t,
          STYLE_TEXT_COLOR: Zt,
          GENERAL_DISPLAY: An,
          OBJECT_VALUE: bR,
        } = Fe),
        (rp = (e) => e.trim()),
        (Ao = Object.freeze({ [Qt]: Zd, [$t]: vR, [Zt]: mR })),
        (np = Object.freeze({
          [gt]: sR,
          [Zd]: aR,
          [In]: In,
          [wr]: wr,
          [rt]: rt,
          [nt]: nt,
          [Tr]: Tr,
        })),
        (_n = new Map());
      wR = 1;
      xR = 1;
      SR = (e, t) => e === t;
      (jd = /px/),
        (LR = (e, t) =>
          t.reduce(
            (r, n) => (r[n.type] == null && (r[n.type] = WR[n.type]), r),
            e || {}
          )),
        (PR = (e, t) =>
          t.reduce(
            (r, n) => (
              r[n.type] == null &&
                (r[n.type] = GR[n.type] || n.defaultValue || 0),
              r
            ),
            e || {}
          ));
      (DR = (e, t) => (t && (e[t.type] = t.value || 0), e)),
        (MR = (e, t) => (t && (e[t.type] = t.value || 0), e)),
        (FR = (e, t, r) => {
          if (wt(e)) return ho(e)(r, t);
          switch (e) {
            case Or: {
              let n = (0, bn.default)(r.filters, ({ type: i }) => i === t);
              return n ? n.value : 0;
            }
            case Sr: {
              let n = (0, bn.default)(
                r.fontVariations,
                ({ type: i }) => i === t
              );
              return n ? n.value : 0;
            }
            default:
              return r[t];
          }
        });
      (So = {
        [zt]: Object.freeze({ xValue: 0, yValue: 0, zValue: 0 }),
        [Kt]: Object.freeze({ xValue: 1, yValue: 1, zValue: 1 }),
        [jt]: Object.freeze({ xValue: 0, yValue: 0, zValue: 0 }),
        [Ar]: Object.freeze({ xValue: 0, yValue: 0 }),
      }),
        (WR = Object.freeze({
          blur: 0,
          "hue-rotate": 0,
          invert: 0,
          grayscale: 0,
          saturate: 100,
          sepia: 0,
          contrast: 100,
          brightness: 100,
        })),
        (GR = Object.freeze({ wght: 0, opsz: 0, wdth: 0, slnt: 0 })),
        (UR = (e, t) => {
          let r = (0, bn.default)(t.filters, ({ type: n }) => n === e);
          if (r && r.unit) return r.unit;
          switch (e) {
            case "blur":
              return "px";
            case "hue-rotate":
              return "deg";
            default:
              return "%";
          }
        }),
        (VR = Object.keys(So));
      (jR = "\\(([^)]+)\\)"), (YR = /^rgb/), (QR = RegExp(`rgba?${jR}`));
      ap =
        ({ effect: e, actionTypeId: t, elementApi: r }) =>
        (n) => {
          switch (t) {
            case zt:
            case Kt:
            case jt:
            case Ar:
              e(n, gt, r);
              break;
            case Or:
              e(n, wr, r);
              break;
            case Sr:
              e(n, Tr, r);
              break;
            case tp:
              e(n, In, r);
              break;
            case Yt:
              e(n, rt, r), e(n, nt, r);
              break;
            case Qt:
            case $t:
            case Zt:
              e(n, Ao[t], r);
              break;
            case An:
              e(n, wn, r);
              break;
          }
        };
    });
  var At = h((Ro) => {
    "use strict";
    Object.defineProperty(Ro, "__esModule", { value: !0 });
    function fC(e, t) {
      for (var r in t)
        Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
    }
    fC(Ro, {
      IX2BrowserSupport: function () {
        return dC;
      },
      IX2EasingUtils: function () {
        return hC;
      },
      IX2Easings: function () {
        return pC;
      },
      IX2ElementsReducer: function () {
        return gC;
      },
      IX2VanillaPlugins: function () {
        return vC;
      },
      IX2VanillaUtils: function () {
        return mC;
      },
    });
    var dC = Jt((mn(), $e(nd))),
      pC = Jt((to(), $e(br))),
      hC = Jt((ro(), $e(ld))),
      gC = Jt((hd(), $e(pd))),
      vC = Jt((Eo(), $e(Id))),
      mC = Jt((cp(), $e(up)));
    function lp(e) {
      if (typeof WeakMap != "function") return null;
      var t = new WeakMap(),
        r = new WeakMap();
      return (lp = function (n) {
        return n ? r : t;
      })(e);
    }
    function Jt(e, t) {
      if (!t && e && e.__esModule) return e;
      if (e === null || (typeof e != "object" && typeof e != "function"))
        return { default: e };
      var r = lp(t);
      if (r && r.has(e)) return r.get(e);
      var n = { __proto__: null },
        i = Object.defineProperty && Object.getOwnPropertyDescriptor;
      for (var o in e)
        if (o !== "default" && Object.prototype.hasOwnProperty.call(e, o)) {
          var s = i ? Object.getOwnPropertyDescriptor(e, o) : null;
          s && (s.get || s.set)
            ? Object.defineProperty(n, o, s)
            : (n[o] = e[o]);
        }
      return (n.default = e), r && r.set(e, n), n;
    }
  });
  var Sn,
    ct,
    yC,
    EC,
    _C,
    bC,
    IC,
    wC,
    On,
    fp,
    TC,
    xC,
    Co,
    AC,
    OC,
    SC,
    RC,
    dp,
    pp = ye(() => {
      "use strict";
      qe();
      (Sn = pe(At())),
        (ct = pe(Mt())),
        ({
          IX2_RAW_DATA_IMPORTED: yC,
          IX2_SESSION_STOPPED: EC,
          IX2_INSTANCE_ADDED: _C,
          IX2_INSTANCE_STARTED: bC,
          IX2_INSTANCE_REMOVED: IC,
          IX2_ANIMATION_FRAME_CHANGED: wC,
        } = Te),
        ({
          optimizeFloat: On,
          applyEasing: fp,
          createBezierEasing: TC,
        } = Sn.IX2EasingUtils),
        ({ RENDER_GENERAL: xC } = Re),
        ({
          getItemConfigByKey: Co,
          getRenderType: AC,
          getStyleProp: OC,
        } = Sn.IX2VanillaUtils),
        (SC = (e, t) => {
          let {
              position: r,
              parameterId: n,
              actionGroups: i,
              destinationKeys: o,
              smoothing: s,
              restingValue: a,
              actionTypeId: u,
              customEasingFn: l,
              skipMotion: b,
              skipToValue: f,
            } = e,
            { parameters: E } = t.payload,
            m = Math.max(1 - s, 0.01),
            y = E[n];
          y == null && ((m = 1), (y = a));
          let w = Math.max(y, 0) || 0,
            A = On(w - r),
            T = b ? f : On(r + A * m),
            N = T * 100;
          if (T === r && e.current) return e;
          let L, F, k, q;
          for (let K = 0, { length: Q } = i; K < Q; K++) {
            let { keyframe: re, actionItems: z } = i[K];
            if ((K === 0 && (L = z[0]), N >= re)) {
              L = z[0];
              let C = i[K + 1],
                I = C && N !== re;
              (F = I ? C.actionItems[0] : null),
                I && ((k = re / 100), (q = (C.keyframe - re) / 100));
            }
          }
          let j = {};
          if (L && !F)
            for (let K = 0, { length: Q } = o; K < Q; K++) {
              let re = o[K];
              j[re] = Co(u, re, L.config);
            }
          else if (L && F && k !== void 0 && q !== void 0) {
            let K = (T - k) / q,
              Q = L.config.easing,
              re = fp(Q, K, l);
            for (let z = 0, { length: C } = o; z < C; z++) {
              let I = o[z],
                P = Co(u, I, L.config),
                te = (Co(u, I, F.config) - P) * re + P;
              j[I] = te;
            }
          }
          return (0, ct.merge)(e, { position: T, current: j });
        }),
        (RC = (e, t) => {
          let {
              active: r,
              origin: n,
              start: i,
              immediate: o,
              renderType: s,
              verbose: a,
              actionItem: u,
              destination: l,
              destinationKeys: b,
              pluginDuration: f,
              instanceDelay: E,
              customEasingFn: m,
              skipMotion: y,
            } = e,
            w = u.config.easing,
            { duration: A, delay: T } = u.config;
          f != null && (A = f),
            (T = E ?? T),
            s === xC ? (A = 0) : (o || y) && (A = T = 0);
          let { now: N } = t.payload;
          if (r && n) {
            let L = N - (i + T);
            if (a) {
              let K = N - i,
                Q = A + T,
                re = On(Math.min(Math.max(0, K / Q), 1));
              e = (0, ct.set)(e, "verboseTimeElapsed", Q * re);
            }
            if (L < 0) return e;
            let F = On(Math.min(Math.max(0, L / A), 1)),
              k = fp(w, F, m),
              q = {},
              j = null;
            return (
              b.length &&
                (j = b.reduce((K, Q) => {
                  let re = l[Q],
                    z = parseFloat(n[Q]) || 0,
                    I = (parseFloat(re) - z) * k + z;
                  return (K[Q] = I), K;
                }, {})),
              (q.current = j),
              (q.position = F),
              F === 1 && ((q.active = !1), (q.complete = !0)),
              (0, ct.merge)(e, q)
            );
          }
          return e;
        }),
        (dp = (e = Object.freeze({}), t) => {
          switch (t.type) {
            case yC:
              return t.payload.ixInstances || Object.freeze({});
            case EC:
              return Object.freeze({});
            case _C: {
              let {
                  instanceId: r,
                  elementId: n,
                  actionItem: i,
                  eventId: o,
                  eventTarget: s,
                  eventStateKey: a,
                  actionListId: u,
                  groupIndex: l,
                  isCarrier: b,
                  origin: f,
                  destination: E,
                  immediate: m,
                  verbose: y,
                  continuous: w,
                  parameterId: A,
                  actionGroups: T,
                  smoothing: N,
                  restingValue: L,
                  pluginInstance: F,
                  pluginDuration: k,
                  instanceDelay: q,
                  skipMotion: j,
                  skipToValue: K,
                } = t.payload,
                { actionTypeId: Q } = i,
                re = AC(Q),
                z = OC(re, Q),
                C = Object.keys(E).filter(
                  (P) => E[P] != null && typeof E[P] != "string"
                ),
                { easing: I } = i.config;
              return (0, ct.set)(e, r, {
                id: r,
                elementId: n,
                active: !1,
                position: 0,
                start: 0,
                origin: f,
                destination: E,
                destinationKeys: C,
                immediate: m,
                verbose: y,
                current: null,
                actionItem: i,
                actionTypeId: Q,
                eventId: o,
                eventTarget: s,
                eventStateKey: a,
                actionListId: u,
                groupIndex: l,
                renderType: re,
                isCarrier: b,
                styleProp: z,
                continuous: w,
                parameterId: A,
                actionGroups: T,
                smoothing: N,
                restingValue: L,
                pluginInstance: F,
                pluginDuration: k,
                instanceDelay: q,
                skipMotion: j,
                skipToValue: K,
                customEasingFn:
                  Array.isArray(I) && I.length === 4 ? TC(I) : void 0,
              });
            }
            case bC: {
              let { instanceId: r, time: n } = t.payload;
              return (0, ct.mergeIn)(e, [r], {
                active: !0,
                complete: !1,
                start: n,
              });
            }
            case IC: {
              let { instanceId: r } = t.payload;
              if (!e[r]) return e;
              let n = {},
                i = Object.keys(e),
                { length: o } = i;
              for (let s = 0; s < o; s++) {
                let a = i[s];
                a !== r && (n[a] = e[a]);
              }
              return n;
            }
            case wC: {
              let r = e,
                n = Object.keys(e),
                { length: i } = n;
              for (let o = 0; o < i; o++) {
                let s = n[o],
                  a = e[s],
                  u = a.continuous ? SC : RC;
                r = (0, ct.set)(r, s, u(a, t));
              }
              return r;
            }
            default:
              return e;
          }
        });
    });
  var CC,
    LC,
    PC,
    hp,
    gp = ye(() => {
      "use strict";
      qe();
      ({
        IX2_RAW_DATA_IMPORTED: CC,
        IX2_SESSION_STOPPED: LC,
        IX2_PARAMETER_CHANGED: PC,
      } = Te),
        (hp = (e = {}, t) => {
          switch (t.type) {
            case CC:
              return t.payload.ixParameters || {};
            case LC:
              return {};
            case PC: {
              let { key: r, value: n } = t.payload;
              return (e[r] = n), e;
            }
            default:
              return e;
          }
        });
    });
  var yp = {};
  Me(yp, { default: () => DC });
  var vp,
    mp,
    NC,
    DC,
    Ep = ye(() => {
      "use strict";
      vp = pe(_i());
      Os();
      js();
      $s();
      mp = pe(At());
      pp();
      gp();
      ({ ixElements: NC } = mp.IX2ElementsReducer),
        (DC = (0, vp.combineReducers)({
          ixData: As,
          ixRequest: Ks,
          ixSession: Qs,
          ixElements: NC,
          ixInstances: dp,
          ixParameters: hp,
        }));
    });
  var bp = h((xk, _p) => {
    var MC = dt(),
      FC = xe(),
      qC = at(),
      kC = "[object String]";
    function XC(e) {
      return typeof e == "string" || (!FC(e) && qC(e) && MC(e) == kC);
    }
    _p.exports = XC;
  });
  var wp = h((Ak, Ip) => {
    var WC = ji(),
      GC = WC("length");
    Ip.exports = GC;
  });
  var xp = h((Ok, Tp) => {
    var UC = "\\ud800-\\udfff",
      VC = "\\u0300-\\u036f",
      HC = "\\ufe20-\\ufe2f",
      BC = "\\u20d0-\\u20ff",
      zC = VC + HC + BC,
      KC = "\\ufe0e\\ufe0f",
      jC = "\\u200d",
      YC = RegExp("[" + jC + UC + zC + KC + "]");
    function QC(e) {
      return YC.test(e);
    }
    Tp.exports = QC;
  });
  var Dp = h((Sk, Np) => {
    var Op = "\\ud800-\\udfff",
      $C = "\\u0300-\\u036f",
      ZC = "\\ufe20-\\ufe2f",
      JC = "\\u20d0-\\u20ff",
      eL = $C + ZC + JC,
      tL = "\\ufe0e\\ufe0f",
      rL = "[" + Op + "]",
      Lo = "[" + eL + "]",
      Po = "\\ud83c[\\udffb-\\udfff]",
      nL = "(?:" + Lo + "|" + Po + ")",
      Sp = "[^" + Op + "]",
      Rp = "(?:\\ud83c[\\udde6-\\uddff]){2}",
      Cp = "[\\ud800-\\udbff][\\udc00-\\udfff]",
      iL = "\\u200d",
      Lp = nL + "?",
      Pp = "[" + tL + "]?",
      oL = "(?:" + iL + "(?:" + [Sp, Rp, Cp].join("|") + ")" + Pp + Lp + ")*",
      aL = Pp + Lp + oL,
      sL = "(?:" + [Sp + Lo + "?", Lo, Rp, Cp, rL].join("|") + ")",
      Ap = RegExp(Po + "(?=" + Po + ")|" + sL + aL, "g");
    function uL(e) {
      for (var t = (Ap.lastIndex = 0); Ap.test(e); ) ++t;
      return t;
    }
    Np.exports = uL;
  });
  var Fp = h((Rk, Mp) => {
    var cL = wp(),
      lL = xp(),
      fL = Dp();
    function dL(e) {
      return lL(e) ? fL(e) : cL(e);
    }
    Mp.exports = dL;
  });
  var kp = h((Ck, qp) => {
    var pL = sn(),
      hL = un(),
      gL = bt(),
      vL = bp(),
      mL = Fp(),
      yL = "[object Map]",
      EL = "[object Set]";
    function _L(e) {
      if (e == null) return 0;
      if (gL(e)) return vL(e) ? mL(e) : e.length;
      var t = hL(e);
      return t == yL || t == EL ? e.size : pL(e).length;
    }
    qp.exports = _L;
  });
  var Wp = h((Lk, Xp) => {
    var bL = "Expected a function";
    function IL(e) {
      if (typeof e != "function") throw new TypeError(bL);
      return function () {
        var t = arguments;
        switch (t.length) {
          case 0:
            return !e.call(this);
          case 1:
            return !e.call(this, t[0]);
          case 2:
            return !e.call(this, t[0], t[1]);
          case 3:
            return !e.call(this, t[0], t[1], t[2]);
        }
        return !e.apply(this, t);
      };
    }
    Xp.exports = IL;
  });
  var No = h((Pk, Gp) => {
    var wL = pt(),
      TL = (function () {
        try {
          var e = wL(Object, "defineProperty");
          return e({}, "", {}), e;
        } catch {}
      })();
    Gp.exports = TL;
  });
  var Do = h((Nk, Vp) => {
    var Up = No();
    function xL(e, t, r) {
      t == "__proto__" && Up
        ? Up(e, t, { configurable: !0, enumerable: !0, value: r, writable: !0 })
        : (e[t] = r);
    }
    Vp.exports = xL;
  });
  var Bp = h((Dk, Hp) => {
    var AL = Do(),
      OL = Qr(),
      SL = Object.prototype,
      RL = SL.hasOwnProperty;
    function CL(e, t, r) {
      var n = e[t];
      (!(RL.call(e, t) && OL(n, r)) || (r === void 0 && !(t in e))) &&
        AL(e, t, r);
    }
    Hp.exports = CL;
  });
  var jp = h((Mk, Kp) => {
    var LL = Bp(),
      PL = yr(),
      NL = rn(),
      zp = tt(),
      DL = Vt();
    function ML(e, t, r, n) {
      if (!zp(e)) return e;
      t = PL(t, e);
      for (var i = -1, o = t.length, s = o - 1, a = e; a != null && ++i < o; ) {
        var u = DL(t[i]),
          l = r;
        if (u === "__proto__" || u === "constructor" || u === "prototype")
          return e;
        if (i != s) {
          var b = a[u];
          (l = n ? n(b, u, a) : void 0),
            l === void 0 && (l = zp(b) ? b : NL(t[i + 1]) ? [] : {});
        }
        LL(a, u, l), (a = a[u]);
      }
      return e;
    }
    Kp.exports = ML;
  });
  var Qp = h((Fk, Yp) => {
    var FL = fn(),
      qL = jp(),
      kL = yr();
    function XL(e, t, r) {
      for (var n = -1, i = t.length, o = {}; ++n < i; ) {
        var s = t[n],
          a = FL(e, s);
        r(a, s) && qL(o, kL(s, e), a);
      }
      return o;
    }
    Yp.exports = XL;
  });
  var Zp = h((qk, $p) => {
    var WL = en(),
      GL = si(),
      UL = Ni(),
      VL = Pi(),
      HL = Object.getOwnPropertySymbols,
      BL = HL
        ? function (e) {
            for (var t = []; e; ) WL(t, UL(e)), (e = GL(e));
            return t;
          }
        : VL;
    $p.exports = BL;
  });
  var eh = h((kk, Jp) => {
    function zL(e) {
      var t = [];
      if (e != null) for (var r in Object(e)) t.push(r);
      return t;
    }
    Jp.exports = zL;
  });
  var rh = h((Xk, th) => {
    var KL = tt(),
      jL = an(),
      YL = eh(),
      QL = Object.prototype,
      $L = QL.hasOwnProperty;
    function ZL(e) {
      if (!KL(e)) return YL(e);
      var t = jL(e),
        r = [];
      for (var n in e)
        (n == "constructor" && (t || !$L.call(e, n))) || r.push(n);
      return r;
    }
    th.exports = ZL;
  });
  var ih = h((Wk, nh) => {
    var JL = Mi(),
      eP = rh(),
      tP = bt();
    function rP(e) {
      return tP(e) ? JL(e, !0) : eP(e);
    }
    nh.exports = rP;
  });
  var ah = h((Gk, oh) => {
    var nP = Li(),
      iP = Zp(),
      oP = ih();
    function aP(e) {
      return nP(e, oP, iP);
    }
    oh.exports = aP;
  });
  var uh = h((Uk, sh) => {
    var sP = Ki(),
      uP = ht(),
      cP = Qp(),
      lP = ah();
    function fP(e, t) {
      if (e == null) return {};
      var r = sP(lP(e), function (n) {
        return [n];
      });
      return (
        (t = uP(t)),
        cP(e, r, function (n, i) {
          return t(n, i[0]);
        })
      );
    }
    sh.exports = fP;
  });
  var lh = h((Vk, ch) => {
    var dP = ht(),
      pP = Wp(),
      hP = uh();
    function gP(e, t) {
      return hP(e, pP(dP(t)));
    }
    ch.exports = gP;
  });
  var dh = h((Hk, fh) => {
    var vP = sn(),
      mP = un(),
      yP = dr(),
      EP = xe(),
      _P = bt(),
      bP = tn(),
      IP = an(),
      wP = on(),
      TP = "[object Map]",
      xP = "[object Set]",
      AP = Object.prototype,
      OP = AP.hasOwnProperty;
    function SP(e) {
      if (e == null) return !0;
      if (
        _P(e) &&
        (EP(e) ||
          typeof e == "string" ||
          typeof e.splice == "function" ||
          bP(e) ||
          wP(e) ||
          yP(e))
      )
        return !e.length;
      var t = mP(e);
      if (t == TP || t == xP) return !e.size;
      if (IP(e)) return !vP(e).length;
      for (var r in e) if (OP.call(e, r)) return !1;
      return !0;
    }
    fh.exports = SP;
  });
  var hh = h((Bk, ph) => {
    var RP = Do(),
      CP = _o(),
      LP = ht();
    function PP(e, t) {
      var r = {};
      return (
        (t = LP(t, 3)),
        CP(e, function (n, i, o) {
          RP(r, i, t(n, i, o));
        }),
        r
      );
    }
    ph.exports = PP;
  });
  var vh = h((zk, gh) => {
    function NP(e, t) {
      for (
        var r = -1, n = e == null ? 0 : e.length;
        ++r < n && t(e[r], r, e) !== !1;

      );
      return e;
    }
    gh.exports = NP;
  });
  var yh = h((Kk, mh) => {
    var DP = pn();
    function MP(e) {
      return typeof e == "function" ? e : DP;
    }
    mh.exports = MP;
  });
  var _h = h((jk, Eh) => {
    var FP = vh(),
      qP = bo(),
      kP = yh(),
      XP = xe();
    function WP(e, t) {
      var r = XP(e) ? FP : qP;
      return r(e, kP(t));
    }
    Eh.exports = WP;
  });
  var Ih = h((Yk, bh) => {
    var GP = Be(),
      UP = function () {
        return GP.Date.now();
      };
    bh.exports = UP;
  });
  var xh = h((Qk, Th) => {
    var VP = tt(),
      Mo = Ih(),
      wh = hn(),
      HP = "Expected a function",
      BP = Math.max,
      zP = Math.min;
    function KP(e, t, r) {
      var n,
        i,
        o,
        s,
        a,
        u,
        l = 0,
        b = !1,
        f = !1,
        E = !0;
      if (typeof e != "function") throw new TypeError(HP);
      (t = wh(t) || 0),
        VP(r) &&
          ((b = !!r.leading),
          (f = "maxWait" in r),
          (o = f ? BP(wh(r.maxWait) || 0, t) : o),
          (E = "trailing" in r ? !!r.trailing : E));
      function m(q) {
        var j = n,
          K = i;
        return (n = i = void 0), (l = q), (s = e.apply(K, j)), s;
      }
      function y(q) {
        return (l = q), (a = setTimeout(T, t)), b ? m(q) : s;
      }
      function w(q) {
        var j = q - u,
          K = q - l,
          Q = t - j;
        return f ? zP(Q, o - K) : Q;
      }
      function A(q) {
        var j = q - u,
          K = q - l;
        return u === void 0 || j >= t || j < 0 || (f && K >= o);
      }
      function T() {
        var q = Mo();
        if (A(q)) return N(q);
        a = setTimeout(T, w(q));
      }
      function N(q) {
        return (a = void 0), E && n ? m(q) : ((n = i = void 0), s);
      }
      function L() {
        a !== void 0 && clearTimeout(a), (l = 0), (n = u = i = a = void 0);
      }
      function F() {
        return a === void 0 ? s : N(Mo());
      }
      function k() {
        var q = Mo(),
          j = A(q);
        if (((n = arguments), (i = this), (u = q), j)) {
          if (a === void 0) return y(u);
          if (f) return clearTimeout(a), (a = setTimeout(T, t)), m(u);
        }
        return a === void 0 && (a = setTimeout(T, t)), s;
      }
      return (k.cancel = L), (k.flush = F), k;
    }
    Th.exports = KP;
  });
  var Oh = h(($k, Ah) => {
    var jP = xh(),
      YP = tt(),
      QP = "Expected a function";
    function $P(e, t, r) {
      var n = !0,
        i = !0;
      if (typeof e != "function") throw new TypeError(QP);
      return (
        YP(r) &&
          ((n = "leading" in r ? !!r.leading : n),
          (i = "trailing" in r ? !!r.trailing : i)),
        jP(e, t, { leading: n, maxWait: t, trailing: i })
      );
    }
    Ah.exports = $P;
  });
  var Rh = {};
  Me(Rh, {
    actionListPlaybackChanged: () => tr,
    animationFrameChanged: () => Cn,
    clearRequested: () => IN,
    elementStateChanged: () => Vo,
    eventListenerAdded: () => Rn,
    eventStateChanged: () => Wo,
    instanceAdded: () => Go,
    instanceRemoved: () => Uo,
    instanceStarted: () => Ln,
    mediaQueriesDefined: () => Bo,
    parameterChanged: () => er,
    playbackRequested: () => _N,
    previewRequested: () => EN,
    rawDataImported: () => Fo,
    sessionInitialized: () => qo,
    sessionStarted: () => ko,
    sessionStopped: () => Xo,
    stopRequested: () => bN,
    testFrameRendered: () => wN,
    viewportWidthChanged: () => Ho,
  });
  var Sh,
    ZP,
    JP,
    eN,
    tN,
    rN,
    nN,
    iN,
    oN,
    aN,
    sN,
    uN,
    cN,
    lN,
    fN,
    dN,
    pN,
    hN,
    gN,
    vN,
    mN,
    yN,
    Fo,
    qo,
    ko,
    Xo,
    EN,
    _N,
    bN,
    IN,
    Rn,
    wN,
    Wo,
    Cn,
    er,
    Go,
    Ln,
    Uo,
    Vo,
    tr,
    Ho,
    Bo,
    Pn = ye(() => {
      "use strict";
      qe();
      (Sh = pe(At())),
        ({
          IX2_RAW_DATA_IMPORTED: ZP,
          IX2_SESSION_INITIALIZED: JP,
          IX2_SESSION_STARTED: eN,
          IX2_SESSION_STOPPED: tN,
          IX2_PREVIEW_REQUESTED: rN,
          IX2_PLAYBACK_REQUESTED: nN,
          IX2_STOP_REQUESTED: iN,
          IX2_CLEAR_REQUESTED: oN,
          IX2_EVENT_LISTENER_ADDED: aN,
          IX2_TEST_FRAME_RENDERED: sN,
          IX2_EVENT_STATE_CHANGED: uN,
          IX2_ANIMATION_FRAME_CHANGED: cN,
          IX2_PARAMETER_CHANGED: lN,
          IX2_INSTANCE_ADDED: fN,
          IX2_INSTANCE_STARTED: dN,
          IX2_INSTANCE_REMOVED: pN,
          IX2_ELEMENT_STATE_CHANGED: hN,
          IX2_ACTION_LIST_PLAYBACK_CHANGED: gN,
          IX2_VIEWPORT_WIDTH_CHANGED: vN,
          IX2_MEDIA_QUERIES_DEFINED: mN,
        } = Te),
        ({ reifyState: yN } = Sh.IX2VanillaUtils),
        (Fo = (e) => ({ type: ZP, payload: { ...yN(e) } })),
        (qo = ({ hasBoundaryNodes: e, reducedMotion: t }) => ({
          type: JP,
          payload: { hasBoundaryNodes: e, reducedMotion: t },
        })),
        (ko = () => ({ type: eN })),
        (Xo = () => ({ type: tN })),
        (EN = ({ rawData: e, defer: t }) => ({
          type: rN,
          payload: { defer: t, rawData: e },
        })),
        (_N = ({
          actionTypeId: e = Fe.GENERAL_START_ACTION,
          actionListId: t,
          actionItemId: r,
          eventId: n,
          allowEvents: i,
          immediate: o,
          testManual: s,
          verbose: a,
          rawData: u,
        }) => ({
          type: nN,
          payload: {
            actionTypeId: e,
            actionListId: t,
            actionItemId: r,
            testManual: s,
            eventId: n,
            allowEvents: i,
            immediate: o,
            verbose: a,
            rawData: u,
          },
        })),
        (bN = (e) => ({ type: iN, payload: { actionListId: e } })),
        (IN = () => ({ type: oN })),
        (Rn = (e, t) => ({
          type: aN,
          payload: { target: e, listenerParams: t },
        })),
        (wN = (e = 1) => ({ type: sN, payload: { step: e } })),
        (Wo = (e, t) => ({ type: uN, payload: { stateKey: e, newState: t } })),
        (Cn = (e, t) => ({ type: cN, payload: { now: e, parameters: t } })),
        (er = (e, t) => ({ type: lN, payload: { key: e, value: t } })),
        (Go = (e) => ({ type: fN, payload: { ...e } })),
        (Ln = (e, t) => ({ type: dN, payload: { instanceId: e, time: t } })),
        (Uo = (e) => ({ type: pN, payload: { instanceId: e } })),
        (Vo = (e, t, r, n) => ({
          type: hN,
          payload: { elementId: e, actionTypeId: t, current: r, actionItem: n },
        })),
        (tr = ({ actionListId: e, isPlaying: t }) => ({
          type: gN,
          payload: { actionListId: e, isPlaying: t },
        })),
        (Ho = ({ width: e, mediaQueries: t }) => ({
          type: vN,
          payload: { width: e, mediaQueries: t },
        })),
        (Bo = () => ({ type: mN }));
    });
  var Ne = {};
  Me(Ne, {
    elementContains: () => jo,
    getChildElements: () => NN,
    getClosestElement: () => Rr,
    getProperty: () => SN,
    getQuerySelector: () => Ko,
    getRefType: () => Yo,
    getSiblingElements: () => DN,
    getStyle: () => ON,
    getValidDocument: () => CN,
    isSiblingNode: () => PN,
    matchSelector: () => RN,
    queryDocument: () => LN,
    setStyle: () => AN,
  });
  function AN(e, t, r) {
    e.style[t] = r;
  }
  function ON(e, t) {
    return t.startsWith("--")
      ? window.getComputedStyle(document.documentElement).getPropertyValue(t)
      : e.style[t];
  }
  function SN(e, t) {
    return e[t];
  }
  function RN(e) {
    return (t) => t[zo](e);
  }
  function Ko({ id: e, selector: t }) {
    if (e) {
      let r = e;
      if (e.indexOf(Ch) !== -1) {
        let n = e.split(Ch),
          i = n[0];
        if (((r = n[1]), i !== document.documentElement.getAttribute(Ph)))
          return null;
      }
      return `[data-w-id="${r}"], [data-w-id^="${r}_instance"]`;
    }
    return t;
  }
  function CN(e) {
    return e == null || e === document.documentElement.getAttribute(Ph)
      ? document
      : null;
  }
  function LN(e, t) {
    return Array.prototype.slice.call(
      document.querySelectorAll(t ? e + " " + t : e)
    );
  }
  function jo(e, t) {
    return e.contains(t);
  }
  function PN(e, t) {
    return e !== t && e.parentNode === t.parentNode;
  }
  function NN(e) {
    let t = [];
    for (let r = 0, { length: n } = e || []; r < n; r++) {
      let { children: i } = e[r],
        { length: o } = i;
      if (o) for (let s = 0; s < o; s++) t.push(i[s]);
    }
    return t;
  }
  function DN(e = []) {
    let t = [],
      r = [];
    for (let n = 0, { length: i } = e; n < i; n++) {
      let { parentNode: o } = e[n];
      if (!o || !o.children || !o.children.length || r.indexOf(o) !== -1)
        continue;
      r.push(o);
      let s = o.firstElementChild;
      for (; s != null; )
        e.indexOf(s) === -1 && t.push(s), (s = s.nextElementSibling);
    }
    return t;
  }
  function Yo(e) {
    return e != null && typeof e == "object"
      ? e instanceof Element
        ? TN
        : xN
      : null;
  }
  var Lh,
    zo,
    Ch,
    TN,
    xN,
    Ph,
    Rr,
    Nh = ye(() => {
      "use strict";
      Lh = pe(At());
      qe();
      ({ ELEMENT_MATCHES: zo } = Lh.IX2BrowserSupport),
        ({
          IX2_ID_DELIMITER: Ch,
          HTML_ELEMENT: TN,
          PLAIN_OBJECT: xN,
          WF_PAGE: Ph,
        } = Re);
      Rr = Element.prototype.closest
        ? (e, t) => (document.documentElement.contains(e) ? e.closest(t) : null)
        : (e, t) => {
            if (!document.documentElement.contains(e)) return null;
            let r = e;
            do {
              if (r[zo] && r[zo](t)) return r;
              r = r.parentNode;
            } while (r != null);
            return null;
          };
    });
  var Qo = h((eX, Mh) => {
    var MN = tt(),
      Dh = Object.create,
      FN = (function () {
        function e() {}
        return function (t) {
          if (!MN(t)) return {};
          if (Dh) return Dh(t);
          e.prototype = t;
          var r = new e();
          return (e.prototype = void 0), r;
        };
      })();
    Mh.exports = FN;
  });
  var Nn = h((tX, Fh) => {
    function qN() {}
    Fh.exports = qN;
  });
  var Mn = h((rX, qh) => {
    var kN = Qo(),
      XN = Nn();
    function Dn(e, t) {
      (this.__wrapped__ = e),
        (this.__actions__ = []),
        (this.__chain__ = !!t),
        (this.__index__ = 0),
        (this.__values__ = void 0);
    }
    Dn.prototype = kN(XN.prototype);
    Dn.prototype.constructor = Dn;
    qh.exports = Dn;
  });
  var Gh = h((nX, Wh) => {
    var kh = Pt(),
      WN = dr(),
      GN = xe(),
      Xh = kh ? kh.isConcatSpreadable : void 0;
    function UN(e) {
      return GN(e) || WN(e) || !!(Xh && e && e[Xh]);
    }
    Wh.exports = UN;
  });
  var Hh = h((iX, Vh) => {
    var VN = en(),
      HN = Gh();
    function Uh(e, t, r, n, i) {
      var o = -1,
        s = e.length;
      for (r || (r = HN), i || (i = []); ++o < s; ) {
        var a = e[o];
        t > 0 && r(a)
          ? t > 1
            ? Uh(a, t - 1, r, n, i)
            : VN(i, a)
          : n || (i[i.length] = a);
      }
      return i;
    }
    Vh.exports = Uh;
  });
  var zh = h((oX, Bh) => {
    var BN = Hh();
    function zN(e) {
      var t = e == null ? 0 : e.length;
      return t ? BN(e, 1) : [];
    }
    Bh.exports = zN;
  });
  var jh = h((aX, Kh) => {
    function KN(e, t, r) {
      switch (r.length) {
        case 0:
          return e.call(t);
        case 1:
          return e.call(t, r[0]);
        case 2:
          return e.call(t, r[0], r[1]);
        case 3:
          return e.call(t, r[0], r[1], r[2]);
      }
      return e.apply(t, r);
    }
    Kh.exports = KN;
  });
  var $h = h((sX, Qh) => {
    var jN = jh(),
      Yh = Math.max;
    function YN(e, t, r) {
      return (
        (t = Yh(t === void 0 ? e.length - 1 : t, 0)),
        function () {
          for (
            var n = arguments, i = -1, o = Yh(n.length - t, 0), s = Array(o);
            ++i < o;

          )
            s[i] = n[t + i];
          i = -1;
          for (var a = Array(t + 1); ++i < t; ) a[i] = n[i];
          return (a[t] = r(s)), jN(e, this, a);
        }
      );
    }
    Qh.exports = YN;
  });
  var Jh = h((uX, Zh) => {
    function QN(e) {
      return function () {
        return e;
      };
    }
    Zh.exports = QN;
  });
  var rg = h((cX, tg) => {
    var $N = Jh(),
      eg = No(),
      ZN = pn(),
      JN = eg
        ? function (e, t) {
            return eg(e, "toString", {
              configurable: !0,
              enumerable: !1,
              value: $N(t),
              writable: !0,
            });
          }
        : ZN;
    tg.exports = JN;
  });
  var ig = h((lX, ng) => {
    var eD = 800,
      tD = 16,
      rD = Date.now;
    function nD(e) {
      var t = 0,
        r = 0;
      return function () {
        var n = rD(),
          i = tD - (n - r);
        if (((r = n), i > 0)) {
          if (++t >= eD) return arguments[0];
        } else t = 0;
        return e.apply(void 0, arguments);
      };
    }
    ng.exports = nD;
  });
  var ag = h((fX, og) => {
    var iD = rg(),
      oD = ig(),
      aD = oD(iD);
    og.exports = aD;
  });
  var ug = h((dX, sg) => {
    var sD = zh(),
      uD = $h(),
      cD = ag();
    function lD(e) {
      return cD(uD(e, void 0, sD), e + "");
    }
    sg.exports = lD;
  });
  var fg = h((pX, lg) => {
    var cg = Fi(),
      fD = cg && new cg();
    lg.exports = fD;
  });
  var pg = h((hX, dg) => {
    function dD() {}
    dg.exports = dD;
  });
  var $o = h((gX, gg) => {
    var hg = fg(),
      pD = pg(),
      hD = hg
        ? function (e) {
            return hg.get(e);
          }
        : pD;
    gg.exports = hD;
  });
  var mg = h((vX, vg) => {
    var gD = {};
    vg.exports = gD;
  });
  var Zo = h((mX, Eg) => {
    var yg = mg(),
      vD = Object.prototype,
      mD = vD.hasOwnProperty;
    function yD(e) {
      for (
        var t = e.name + "", r = yg[t], n = mD.call(yg, t) ? r.length : 0;
        n--;

      ) {
        var i = r[n],
          o = i.func;
        if (o == null || o == e) return i.name;
      }
      return t;
    }
    Eg.exports = yD;
  });
  var qn = h((yX, _g) => {
    var ED = Qo(),
      _D = Nn(),
      bD = 4294967295;
    function Fn(e) {
      (this.__wrapped__ = e),
        (this.__actions__ = []),
        (this.__dir__ = 1),
        (this.__filtered__ = !1),
        (this.__iteratees__ = []),
        (this.__takeCount__ = bD),
        (this.__views__ = []);
    }
    Fn.prototype = ED(_D.prototype);
    Fn.prototype.constructor = Fn;
    _g.exports = Fn;
  });
  var Ig = h((EX, bg) => {
    function ID(e, t) {
      var r = -1,
        n = e.length;
      for (t || (t = Array(n)); ++r < n; ) t[r] = e[r];
      return t;
    }
    bg.exports = ID;
  });
  var Tg = h((_X, wg) => {
    var wD = qn(),
      TD = Mn(),
      xD = Ig();
    function AD(e) {
      if (e instanceof wD) return e.clone();
      var t = new TD(e.__wrapped__, e.__chain__);
      return (
        (t.__actions__ = xD(e.__actions__)),
        (t.__index__ = e.__index__),
        (t.__values__ = e.__values__),
        t
      );
    }
    wg.exports = AD;
  });
  var Og = h((bX, Ag) => {
    var OD = qn(),
      xg = Mn(),
      SD = Nn(),
      RD = xe(),
      CD = at(),
      LD = Tg(),
      PD = Object.prototype,
      ND = PD.hasOwnProperty;
    function kn(e) {
      if (CD(e) && !RD(e) && !(e instanceof OD)) {
        if (e instanceof xg) return e;
        if (ND.call(e, "__wrapped__")) return LD(e);
      }
      return new xg(e);
    }
    kn.prototype = SD.prototype;
    kn.prototype.constructor = kn;
    Ag.exports = kn;
  });
  var Rg = h((IX, Sg) => {
    var DD = qn(),
      MD = $o(),
      FD = Zo(),
      qD = Og();
    function kD(e) {
      var t = FD(e),
        r = qD[t];
      if (typeof r != "function" || !(t in DD.prototype)) return !1;
      if (e === r) return !0;
      var n = MD(r);
      return !!n && e === n[0];
    }
    Sg.exports = kD;
  });
  var Ng = h((wX, Pg) => {
    var Cg = Mn(),
      XD = ug(),
      WD = $o(),
      Jo = Zo(),
      GD = xe(),
      Lg = Rg(),
      UD = "Expected a function",
      VD = 8,
      HD = 32,
      BD = 128,
      zD = 256;
    function KD(e) {
      return XD(function (t) {
        var r = t.length,
          n = r,
          i = Cg.prototype.thru;
        for (e && t.reverse(); n--; ) {
          var o = t[n];
          if (typeof o != "function") throw new TypeError(UD);
          if (i && !s && Jo(o) == "wrapper") var s = new Cg([], !0);
        }
        for (n = s ? n : r; ++n < r; ) {
          o = t[n];
          var a = Jo(o),
            u = a == "wrapper" ? WD(o) : void 0;
          u &&
          Lg(u[0]) &&
          u[1] == (BD | VD | HD | zD) &&
          !u[4].length &&
          u[9] == 1
            ? (s = s[Jo(u[0])].apply(s, u[3]))
            : (s = o.length == 1 && Lg(o) ? s[a]() : s.thru(o));
        }
        return function () {
          var l = arguments,
            b = l[0];
          if (s && l.length == 1 && GD(b)) return s.plant(b).value();
          for (var f = 0, E = r ? t[f].apply(this, l) : b; ++f < r; )
            E = t[f].call(this, E);
          return E;
        };
      });
    }
    Pg.exports = KD;
  });
  var Mg = h((TX, Dg) => {
    var jD = Ng(),
      YD = jD();
    Dg.exports = YD;
  });
  var qg = h((xX, Fg) => {
    function QD(e, t, r) {
      return (
        e === e &&
          (r !== void 0 && (e = e <= r ? e : r),
          t !== void 0 && (e = e >= t ? e : t)),
        e
      );
    }
    Fg.exports = QD;
  });
  var Xg = h((AX, kg) => {
    var $D = qg(),
      ea = hn();
    function ZD(e, t, r) {
      return (
        r === void 0 && ((r = t), (t = void 0)),
        r !== void 0 && ((r = ea(r)), (r = r === r ? r : 0)),
        t !== void 0 && ((t = ea(t)), (t = t === t ? t : 0)),
        $D(ea(e), t, r)
      );
    }
    kg.exports = ZD;
  });
  var jg,
    Yg,
    Qg,
    $g,
    JD,
    eM,
    tM,
    rM,
    nM,
    iM,
    oM,
    aM,
    sM,
    uM,
    cM,
    lM,
    fM,
    dM,
    pM,
    Zg,
    Jg,
    hM,
    gM,
    vM,
    ev,
    mM,
    yM,
    tv,
    EM,
    ta,
    rv,
    Wg,
    Gg,
    nv,
    Lr,
    _M,
    it,
    iv,
    bM,
    Xe,
    je,
    Pr,
    ov,
    ra,
    Ug,
    na,
    IM,
    Cr,
    wM,
    TM,
    xM,
    av,
    Vg,
    AM,
    Hg,
    OM,
    SM,
    RM,
    Bg,
    Xn,
    Wn,
    zg,
    Kg,
    sv,
    uv = ye(() => {
      "use strict";
      (jg = pe(Mg())), (Yg = pe(dn())), (Qg = pe(Xg()));
      qe();
      ia();
      Pn();
      ($g = pe(At())),
        ({
          MOUSE_CLICK: JD,
          MOUSE_SECOND_CLICK: eM,
          MOUSE_DOWN: tM,
          MOUSE_UP: rM,
          MOUSE_OVER: nM,
          MOUSE_OUT: iM,
          DROPDOWN_CLOSE: oM,
          DROPDOWN_OPEN: aM,
          SLIDER_ACTIVE: sM,
          SLIDER_INACTIVE: uM,
          TAB_ACTIVE: cM,
          TAB_INACTIVE: lM,
          NAVBAR_CLOSE: fM,
          NAVBAR_OPEN: dM,
          MOUSE_MOVE: pM,
          PAGE_SCROLL_DOWN: Zg,
          SCROLL_INTO_VIEW: Jg,
          SCROLL_OUT_OF_VIEW: hM,
          PAGE_SCROLL_UP: gM,
          SCROLLING_IN_VIEW: vM,
          PAGE_FINISH: ev,
          ECOMMERCE_CART_CLOSE: mM,
          ECOMMERCE_CART_OPEN: yM,
          PAGE_START: tv,
          PAGE_SCROLL: EM,
        } = ze),
        (ta = "COMPONENT_ACTIVE"),
        (rv = "COMPONENT_INACTIVE"),
        ({ COLON_DELIMITER: Wg } = Re),
        ({ getNamespacedParameterId: Gg } = $g.IX2VanillaUtils),
        (nv = (e) => (t) => typeof t == "object" && e(t) ? !0 : t),
        (Lr = nv(({ element: e, nativeEvent: t }) => e === t.target)),
        (_M = nv(({ element: e, nativeEvent: t }) => e.contains(t.target))),
        (it = (0, jg.default)([Lr, _M])),
        (iv = (e, t) => {
          if (t) {
            let { ixData: r } = e.getState(),
              { events: n } = r,
              i = n[t];
            if (i && !IM[i.eventTypeId]) return i;
          }
          return null;
        }),
        (bM = ({ store: e, event: t }) => {
          let { action: r } = t,
            { autoStopEventId: n } = r.config;
          return !!iv(e, n);
        }),
        (Xe = ({ store: e, event: t, element: r, eventStateKey: n }, i) => {
          let { action: o, id: s } = t,
            { actionListId: a, autoStopEventId: u } = o.config,
            l = iv(e, u);
          return (
            l &&
              rr({
                store: e,
                eventId: u,
                eventTarget: r,
                eventStateKey: u + Wg + n.split(Wg)[1],
                actionListId: (0, Yg.default)(l, "action.config.actionListId"),
              }),
            rr({
              store: e,
              eventId: s,
              eventTarget: r,
              eventStateKey: n,
              actionListId: a,
            }),
            Nr({
              store: e,
              eventId: s,
              eventTarget: r,
              eventStateKey: n,
              actionListId: a,
            }),
            i
          );
        }),
        (je = (e, t) => (r, n) => e(r, n) === !0 ? t(r, n) : n),
        (Pr = { handler: je(it, Xe) }),
        (ov = { ...Pr, types: [ta, rv].join(" ") }),
        (ra = [
          { target: window, types: "resize orientationchange", throttle: !0 },
          {
            target: document,
            types: "scroll wheel readystatechange IX2_PAGE_UPDATE",
            throttle: !0,
          },
        ]),
        (Ug = "mouseover mouseout"),
        (na = { types: ra }),
        (IM = { PAGE_START: tv, PAGE_FINISH: ev }),
        (Cr = (() => {
          let e = window.pageXOffset !== void 0,
            r =
              document.compatMode === "CSS1Compat"
                ? document.documentElement
                : document.body;
          return () => ({
            scrollLeft: e ? window.pageXOffset : r.scrollLeft,
            scrollTop: e ? window.pageYOffset : r.scrollTop,
            stiffScrollTop: (0, Qg.default)(
              e ? window.pageYOffset : r.scrollTop,
              0,
              r.scrollHeight - window.innerHeight
            ),
            scrollWidth: r.scrollWidth,
            scrollHeight: r.scrollHeight,
            clientWidth: r.clientWidth,
            clientHeight: r.clientHeight,
            innerWidth: window.innerWidth,
            innerHeight: window.innerHeight,
          });
        })()),
        (wM = (e, t) =>
          !(
            e.left > t.right ||
            e.right < t.left ||
            e.top > t.bottom ||
            e.bottom < t.top
          )),
        (TM = ({ element: e, nativeEvent: t }) => {
          let { type: r, target: n, relatedTarget: i } = t,
            o = e.contains(n);
          if (r === "mouseover" && o) return !0;
          let s = e.contains(i);
          return !!(r === "mouseout" && o && s);
        }),
        (xM = (e) => {
          let {
              element: t,
              event: { config: r },
            } = e,
            { clientWidth: n, clientHeight: i } = Cr(),
            o = r.scrollOffsetValue,
            u = r.scrollOffsetUnit === "PX" ? o : (i * (o || 0)) / 100;
          return wM(t.getBoundingClientRect(), {
            left: 0,
            top: u,
            right: n,
            bottom: i - u,
          });
        }),
        (av = (e) => (t, r) => {
          let { type: n } = t.nativeEvent,
            i = [ta, rv].indexOf(n) !== -1 ? n === ta : r.isActive,
            o = { ...r, isActive: i };
          return ((!r || o.isActive !== r.isActive) && e(t, o)) || o;
        }),
        (Vg = (e) => (t, r) => {
          let n = { elementHovered: TM(t) };
          return (
            ((r ? n.elementHovered !== r.elementHovered : n.elementHovered) &&
              e(t, n)) ||
            n
          );
        }),
        (AM = (e) => (t, r) => {
          let n = { ...r, elementVisible: xM(t) };
          return (
            ((r ? n.elementVisible !== r.elementVisible : n.elementVisible) &&
              e(t, n)) ||
            n
          );
        }),
        (Hg =
          (e) =>
          (t, r = {}) => {
            let { stiffScrollTop: n, scrollHeight: i, innerHeight: o } = Cr(),
              {
                event: { config: s, eventTypeId: a },
              } = t,
              { scrollOffsetValue: u, scrollOffsetUnit: l } = s,
              b = l === "PX",
              f = i - o,
              E = Number((n / f).toFixed(2));
            if (r && r.percentTop === E) return r;
            let m = (b ? u : (o * (u || 0)) / 100) / f,
              y,
              w,
              A = 0;
            r &&
              ((y = E > r.percentTop),
              (w = r.scrollingDown !== y),
              (A = w ? E : r.anchorTop));
            let T = a === Zg ? E >= A + m : E <= A - m,
              N = {
                ...r,
                percentTop: E,
                inBounds: T,
                anchorTop: A,
                scrollingDown: y,
              };
            return (r && T && (w || N.inBounds !== r.inBounds) && e(t, N)) || N;
          }),
        (OM = (e, t) =>
          e.left > t.left &&
          e.left < t.right &&
          e.top > t.top &&
          e.top < t.bottom),
        (SM = (e) => (t, r) => {
          let n = { finished: document.readyState === "complete" };
          return n.finished && !(r && r.finshed) && e(t), n;
        }),
        (RM = (e) => (t, r) => {
          let n = { started: !0 };
          return r || e(t), n;
        }),
        (Bg =
          (e) =>
          (t, r = { clickCount: 0 }) => {
            let n = { clickCount: (r.clickCount % 2) + 1 };
            return (n.clickCount !== r.clickCount && e(t, n)) || n;
          }),
        (Xn = (e = !0) => ({
          ...ov,
          handler: je(
            e ? it : Lr,
            av((t, r) => (r.isActive ? Pr.handler(t, r) : r))
          ),
        })),
        (Wn = (e = !0) => ({
          ...ov,
          handler: je(
            e ? it : Lr,
            av((t, r) => (r.isActive ? r : Pr.handler(t, r)))
          ),
        })),
        (zg = {
          ...na,
          handler: AM((e, t) => {
            let { elementVisible: r } = t,
              { event: n, store: i } = e,
              { ixData: o } = i.getState(),
              { events: s } = o;
            return !s[n.action.config.autoStopEventId] && t.triggered
              ? t
              : (n.eventTypeId === Jg) === r
              ? (Xe(e), { ...t, triggered: !0 })
              : t;
          }),
        }),
        (Kg = 0.05),
        (sv = {
          [sM]: Xn(),
          [uM]: Wn(),
          [aM]: Xn(),
          [oM]: Wn(),
          [dM]: Xn(!1),
          [fM]: Wn(!1),
          [cM]: Xn(),
          [lM]: Wn(),
          [yM]: { types: "ecommerce-cart-open", handler: je(it, Xe) },
          [mM]: { types: "ecommerce-cart-close", handler: je(it, Xe) },
          [JD]: {
            types: "click",
            handler: je(
              it,
              Bg((e, { clickCount: t }) => {
                bM(e) ? t === 1 && Xe(e) : Xe(e);
              })
            ),
          },
          [eM]: {
            types: "click",
            handler: je(
              it,
              Bg((e, { clickCount: t }) => {
                t === 2 && Xe(e);
              })
            ),
          },
          [tM]: { ...Pr, types: "mousedown" },
          [rM]: { ...Pr, types: "mouseup" },
          [nM]: {
            types: Ug,
            handler: je(
              it,
              Vg((e, t) => {
                t.elementHovered && Xe(e);
              })
            ),
          },
          [iM]: {
            types: Ug,
            handler: je(
              it,
              Vg((e, t) => {
                t.elementHovered || Xe(e);
              })
            ),
          },
          [pM]: {
            types: "mousemove mouseout scroll",
            handler: (
              {
                store: e,
                element: t,
                eventConfig: r,
                nativeEvent: n,
                eventStateKey: i,
              },
              o = { clientX: 0, clientY: 0, pageX: 0, pageY: 0 }
            ) => {
              let {
                  basedOn: s,
                  selectedAxis: a,
                  continuousParameterGroupId: u,
                  reverse: l,
                  restingState: b = 0,
                } = r,
                {
                  clientX: f = o.clientX,
                  clientY: E = o.clientY,
                  pageX: m = o.pageX,
                  pageY: y = o.pageY,
                } = n,
                w = a === "X_AXIS",
                A = n.type === "mouseout",
                T = b / 100,
                N = u,
                L = !1;
              switch (s) {
                case et.VIEWPORT: {
                  T = w
                    ? Math.min(f, window.innerWidth) / window.innerWidth
                    : Math.min(E, window.innerHeight) / window.innerHeight;
                  break;
                }
                case et.PAGE: {
                  let {
                    scrollLeft: F,
                    scrollTop: k,
                    scrollWidth: q,
                    scrollHeight: j,
                  } = Cr();
                  T = w ? Math.min(F + m, q) / q : Math.min(k + y, j) / j;
                  break;
                }
                case et.ELEMENT:
                default: {
                  N = Gg(i, u);
                  let F = n.type.indexOf("mouse") === 0;
                  if (F && it({ element: t, nativeEvent: n }) !== !0) break;
                  let k = t.getBoundingClientRect(),
                    { left: q, top: j, width: K, height: Q } = k;
                  if (!F && !OM({ left: f, top: E }, k)) break;
                  (L = !0), (T = w ? (f - q) / K : (E - j) / Q);
                  break;
                }
              }
              return (
                A && (T > 1 - Kg || T < Kg) && (T = Math.round(T)),
                (s !== et.ELEMENT || L || L !== o.elementHovered) &&
                  ((T = l ? 1 - T : T), e.dispatch(er(N, T))),
                {
                  elementHovered: L,
                  clientX: f,
                  clientY: E,
                  pageX: m,
                  pageY: y,
                }
              );
            },
          },
          [EM]: {
            types: ra,
            handler: ({ store: e, eventConfig: t }) => {
              let { continuousParameterGroupId: r, reverse: n } = t,
                { scrollTop: i, scrollHeight: o, clientHeight: s } = Cr(),
                a = i / (o - s);
              (a = n ? 1 - a : a), e.dispatch(er(r, a));
            },
          },
          [vM]: {
            types: ra,
            handler: (
              { element: e, store: t, eventConfig: r, eventStateKey: n },
              i = { scrollPercent: 0 }
            ) => {
              let {
                  scrollLeft: o,
                  scrollTop: s,
                  scrollWidth: a,
                  scrollHeight: u,
                  clientHeight: l,
                } = Cr(),
                {
                  basedOn: b,
                  selectedAxis: f,
                  continuousParameterGroupId: E,
                  startsEntering: m,
                  startsExiting: y,
                  addEndOffset: w,
                  addStartOffset: A,
                  addOffsetValue: T = 0,
                  endOffsetValue: N = 0,
                } = r,
                L = f === "X_AXIS";
              if (b === et.VIEWPORT) {
                let F = L ? o / a : s / u;
                return (
                  F !== i.scrollPercent && t.dispatch(er(E, F)),
                  { scrollPercent: F }
                );
              } else {
                let F = Gg(n, E),
                  k = e.getBoundingClientRect(),
                  q = (A ? T : 0) / 100,
                  j = (w ? N : 0) / 100;
                (q = m ? q : 1 - q), (j = y ? j : 1 - j);
                let K = k.top + Math.min(k.height * q, l),
                  re = k.top + k.height * j - K,
                  z = Math.min(l + re, u),
                  I = Math.min(Math.max(0, l - K), z) / z;
                return (
                  I !== i.scrollPercent && t.dispatch(er(F, I)),
                  { scrollPercent: I }
                );
              }
            },
          },
          [Jg]: zg,
          [hM]: zg,
          [Zg]: {
            ...na,
            handler: Hg((e, t) => {
              t.scrollingDown && Xe(e);
            }),
          },
          [gM]: {
            ...na,
            handler: Hg((e, t) => {
              t.scrollingDown || Xe(e);
            }),
          },
          [ev]: {
            types: "readystatechange IX2_PAGE_UPDATE",
            handler: je(Lr, SM(Xe)),
          },
          [tv]: {
            types: "readystatechange IX2_PAGE_UPDATE",
            handler: je(Lr, RM(Xe)),
          },
        });
    });
  var xv = {};
  Me(xv, {
    observeRequests: () => YM,
    startActionGroup: () => Nr,
    startEngine: () => zn,
    stopActionGroup: () => rr,
    stopAllActionGroups: () => Iv,
    stopEngine: () => Kn,
  });
  function YM(e) {
    Ot({ store: e, select: ({ ixRequest: t }) => t.preview, onChange: ZM }),
      Ot({ store: e, select: ({ ixRequest: t }) => t.playback, onChange: JM }),
      Ot({ store: e, select: ({ ixRequest: t }) => t.stop, onChange: eF }),
      Ot({ store: e, select: ({ ixRequest: t }) => t.clear, onChange: tF });
  }
  function QM(e) {
    Ot({
      store: e,
      select: ({ ixSession: t }) => t.mediaQueryKey,
      onChange: () => {
        Kn(e),
          yv({ store: e, elementApi: Ne }),
          zn({ store: e, allowEvents: !0 }),
          Ev();
      },
    });
  }
  function $M(e, t) {
    let r = Ot({
      store: e,
      select: ({ ixSession: n }) => n.tick,
      onChange: (n) => {
        t(n), r();
      },
    });
  }
  function ZM({ rawData: e, defer: t }, r) {
    let n = () => {
      zn({ store: r, rawData: e, allowEvents: !0 }), Ev();
    };
    t ? setTimeout(n, 0) : n();
  }
  function Ev() {
    document.dispatchEvent(new CustomEvent("IX2_PAGE_UPDATE"));
  }
  function JM(e, t) {
    let {
        actionTypeId: r,
        actionListId: n,
        actionItemId: i,
        eventId: o,
        allowEvents: s,
        immediate: a,
        testManual: u,
        verbose: l = !0,
      } = e,
      { rawData: b } = e;
    if (n && i && b && a) {
      let f = b.actionLists[n];
      f && (b = kM({ actionList: f, actionItemId: i, rawData: b }));
    }
    if (
      (zn({ store: t, rawData: b, allowEvents: s, testManual: u }),
      (n && r === Fe.GENERAL_START_ACTION) || oa(r))
    ) {
      rr({ store: t, actionListId: n }),
        bv({ store: t, actionListId: n, eventId: o });
      let f = Nr({
        store: t,
        eventId: o,
        actionListId: n,
        immediate: a,
        verbose: l,
      });
      l && f && t.dispatch(tr({ actionListId: n, isPlaying: !a }));
    }
  }
  function eF({ actionListId: e }, t) {
    e ? rr({ store: t, actionListId: e }) : Iv({ store: t }), Kn(t);
  }
  function tF(e, t) {
    Kn(t), yv({ store: t, elementApi: Ne });
  }
  function zn({ store: e, rawData: t, allowEvents: r, testManual: n }) {
    let { ixSession: i } = e.getState();
    t && e.dispatch(Fo(t)),
      i.active ||
        (e.dispatch(
          qo({
            hasBoundaryNodes: !!document.querySelector(Un),
            reducedMotion:
              document.body.hasAttribute("data-wf-ix-vacation") &&
              window.matchMedia("(prefers-reduced-motion)").matches,
          })
        ),
        r &&
          (sF(e), rF(), e.getState().ixSession.hasDefinedMediaQueries && QM(e)),
        e.dispatch(ko()),
        nF(e, n));
  }
  function rF() {
    let { documentElement: e } = document;
    e.className.indexOf(cv) === -1 && (e.className += ` ${cv}`);
  }
  function nF(e, t) {
    let r = (n) => {
      let { ixSession: i, ixParameters: o } = e.getState();
      i.active &&
        (e.dispatch(Cn(n, o)), t ? $M(e, r) : requestAnimationFrame(r));
    };
    r(window.performance.now());
  }
  function Kn(e) {
    let { ixSession: t } = e.getState();
    if (t.active) {
      let { eventListeners: r } = t;
      r.forEach(iF), UM(), e.dispatch(Xo());
    }
  }
  function iF({ target: e, listenerParams: t }) {
    e.removeEventListener.apply(e, t);
  }
  function oF({
    store: e,
    eventStateKey: t,
    eventTarget: r,
    eventId: n,
    eventConfig: i,
    actionListId: o,
    parameterGroup: s,
    smoothing: a,
    restingValue: u,
  }) {
    let { ixData: l, ixSession: b } = e.getState(),
      { events: f } = l,
      E = f[n],
      { eventTypeId: m } = E,
      y = {},
      w = {},
      A = [],
      { continuousActionGroups: T } = s,
      { id: N } = s;
    XM(m, i) && (N = WM(t, N));
    let L = b.hasBoundaryNodes && r ? Rr(r, Un) : null;
    T.forEach((F) => {
      let { keyframe: k, actionItems: q } = F;
      q.forEach((j) => {
        let { actionTypeId: K } = j,
          { target: Q } = j.config;
        if (!Q) return;
        let re = Q.boundaryMode ? L : null,
          z = VM(Q) + aa + K;
        if (((w[z] = aF(w[z], k, j)), !y[z])) {
          y[z] = !0;
          let { config: C } = j;
          Vn({
            config: C,
            event: E,
            eventTarget: r,
            elementRoot: re,
            elementApi: Ne,
          }).forEach((I) => {
            A.push({ element: I, key: z });
          });
        }
      });
    }),
      A.forEach(({ element: F, key: k }) => {
        let q = w[k],
          j = (0, lt.default)(q, "[0].actionItems[0]", {}),
          { actionTypeId: K } = j,
          Q = Bn(K) ? ua(K)(F, j) : null,
          re = sa({ element: F, actionItem: j, elementApi: Ne }, Q);
        ca({
          store: e,
          element: F,
          eventId: n,
          actionListId: o,
          actionItem: j,
          destination: re,
          continuous: !0,
          parameterId: N,
          actionGroups: q,
          smoothing: a,
          restingValue: u,
          pluginInstance: Q,
        });
      });
  }
  function aF(e = [], t, r) {
    let n = [...e],
      i;
    return (
      n.some((o, s) => (o.keyframe === t ? ((i = s), !0) : !1)),
      i == null && ((i = n.length), n.push({ keyframe: t, actionItems: [] })),
      n[i].actionItems.push(r),
      n
    );
  }
  function sF(e) {
    let { ixData: t } = e.getState(),
      { eventTypeMap: r } = t;
    _v(e),
      (0, nr.default)(r, (i, o) => {
        let s = sv[o];
        if (!s) {
          console.warn(`IX2 event type not configured: ${o}`);
          return;
        }
        pF({ logic: s, store: e, events: i });
      });
    let { ixSession: n } = e.getState();
    n.eventListeners.length && cF(e);
  }
  function cF(e) {
    let t = () => {
      _v(e);
    };
    uF.forEach((r) => {
      window.addEventListener(r, t), e.dispatch(Rn(window, [r, t]));
    }),
      t();
  }
  function _v(e) {
    let { ixSession: t, ixData: r } = e.getState(),
      n = window.innerWidth;
    if (n !== t.viewportWidth) {
      let { mediaQueries: i } = r;
      e.dispatch(Ho({ width: n, mediaQueries: i }));
    }
  }
  function pF({ logic: e, store: t, events: r }) {
    hF(r);
    let { types: n, handler: i } = e,
      { ixData: o } = t.getState(),
      { actionLists: s } = o,
      a = lF(r, dF);
    if (!(0, dv.default)(a)) return;
    (0, nr.default)(a, (f, E) => {
      let m = r[E],
        { action: y, id: w, mediaQueries: A = o.mediaQueryKeys } = m,
        { actionListId: T } = y.config;
      HM(A, o.mediaQueryKeys) || t.dispatch(Bo()),
        y.actionTypeId === Fe.GENERAL_CONTINUOUS_ACTION &&
          (Array.isArray(m.config) ? m.config : [m.config]).forEach((L) => {
            let { continuousParameterGroupId: F } = L,
              k = (0, lt.default)(s, `${T}.continuousParameterGroups`, []),
              q = (0, fv.default)(k, ({ id: Q }) => Q === F),
              j = (L.smoothing || 0) / 100,
              K = (L.restingState || 0) / 100;
            q &&
              f.forEach((Q, re) => {
                let z = w + aa + re;
                oF({
                  store: t,
                  eventStateKey: z,
                  eventTarget: Q,
                  eventId: w,
                  eventConfig: L,
                  actionListId: T,
                  parameterGroup: q,
                  smoothing: j,
                  restingValue: K,
                });
              });
          }),
        (y.actionTypeId === Fe.GENERAL_START_ACTION || oa(y.actionTypeId)) &&
          bv({ store: t, actionListId: T, eventId: w });
    });
    let u = (f) => {
        let { ixSession: E } = t.getState();
        fF(a, (m, y, w) => {
          let A = r[y],
            T = E.eventState[w],
            { action: N, mediaQueries: L = o.mediaQueryKeys } = A;
          if (!Hn(L, E.mediaQueryKey)) return;
          let F = (k = {}) => {
            let q = i(
              {
                store: t,
                element: m,
                event: A,
                eventConfig: k,
                nativeEvent: f,
                eventStateKey: w,
              },
              T
            );
            BM(q, T) || t.dispatch(Wo(w, q));
          };
          N.actionTypeId === Fe.GENERAL_CONTINUOUS_ACTION
            ? (Array.isArray(A.config) ? A.config : [A.config]).forEach(F)
            : F();
        });
      },
      l = (0, vv.default)(u, jM),
      b = ({ target: f = document, types: E, throttle: m }) => {
        E.split(" ")
          .filter(Boolean)
          .forEach((y) => {
            let w = m ? l : u;
            f.addEventListener(y, w), t.dispatch(Rn(f, [y, w]));
          });
      };
    Array.isArray(n) ? n.forEach(b) : typeof n == "string" && b(e);
  }
  function hF(e) {
    if (!KM) return;
    let t = {},
      r = "";
    for (let n in e) {
      let { eventTypeId: i, target: o } = e[n],
        s = Ko(o);
      t[s] ||
        ((i === ze.MOUSE_CLICK || i === ze.MOUSE_SECOND_CLICK) &&
          ((t[s] = !0),
          (r += s + "{cursor: pointer;touch-action: manipulation;}")));
    }
    if (r) {
      let n = document.createElement("style");
      (n.textContent = r), document.body.appendChild(n);
    }
  }
  function bv({ store: e, actionListId: t, eventId: r }) {
    let { ixData: n, ixSession: i } = e.getState(),
      { actionLists: o, events: s } = n,
      a = s[r],
      u = o[t];
    if (u && u.useFirstGroupAsInitialState) {
      let l = (0, lt.default)(u, "actionItemGroups[0].actionItems", []),
        b = (0, lt.default)(a, "mediaQueries", n.mediaQueryKeys);
      if (!Hn(b, i.mediaQueryKey)) return;
      l.forEach((f) => {
        let { config: E, actionTypeId: m } = f,
          y =
            E?.target?.useEventTarget === !0 && E?.target?.objectId == null
              ? { target: a.target, targets: a.targets }
              : E,
          w = Vn({ config: y, event: a, elementApi: Ne }),
          A = Bn(m);
        w.forEach((T) => {
          let N = A ? ua(m)(T, f) : null;
          ca({
            destination: sa({ element: T, actionItem: f, elementApi: Ne }, N),
            immediate: !0,
            store: e,
            element: T,
            eventId: r,
            actionItem: f,
            actionListId: t,
            pluginInstance: N,
          });
        });
      });
    }
  }
  function Iv({ store: e }) {
    let { ixInstances: t } = e.getState();
    (0, nr.default)(t, (r) => {
      if (!r.continuous) {
        let { actionListId: n, verbose: i } = r;
        la(r, e), i && e.dispatch(tr({ actionListId: n, isPlaying: !1 }));
      }
    });
  }
  function rr({
    store: e,
    eventId: t,
    eventTarget: r,
    eventStateKey: n,
    actionListId: i,
  }) {
    let { ixInstances: o, ixSession: s } = e.getState(),
      a = s.hasBoundaryNodes && r ? Rr(r, Un) : null;
    (0, nr.default)(o, (u) => {
      let l = (0, lt.default)(u, "actionItem.config.target.boundaryMode"),
        b = n ? u.eventStateKey === n : !0;
      if (u.actionListId === i && u.eventId === t && b) {
        if (a && l && !jo(a, u.element)) return;
        la(u, e),
          u.verbose && e.dispatch(tr({ actionListId: i, isPlaying: !1 }));
      }
    });
  }
  function Nr({
    store: e,
    eventId: t,
    eventTarget: r,
    eventStateKey: n,
    actionListId: i,
    groupIndex: o = 0,
    immediate: s,
    verbose: a,
  }) {
    let { ixData: u, ixSession: l } = e.getState(),
      { events: b } = u,
      f = b[t] || {},
      { mediaQueries: E = u.mediaQueryKeys } = f,
      m = (0, lt.default)(u, `actionLists.${i}`, {}),
      { actionItemGroups: y, useFirstGroupAsInitialState: w } = m;
    if (!y || !y.length) return !1;
    o >= y.length && (0, lt.default)(f, "config.loop") && (o = 0),
      o === 0 && w && o++;
    let T =
        (o === 0 || (o === 1 && w)) && oa(f.action?.actionTypeId)
          ? f.config.delay
          : void 0,
      N = (0, lt.default)(y, [o, "actionItems"], []);
    if (!N.length || !Hn(E, l.mediaQueryKey)) return !1;
    let L = l.hasBoundaryNodes && r ? Rr(r, Un) : null,
      F = MM(N),
      k = !1;
    return (
      N.forEach((q, j) => {
        let { config: K, actionTypeId: Q } = q,
          re = Bn(Q),
          { target: z } = K;
        if (!z) return;
        let C = z.boundaryMode ? L : null;
        Vn({
          config: K,
          event: f,
          eventTarget: r,
          elementRoot: C,
          elementApi: Ne,
        }).forEach((P, W) => {
          let V = re ? ua(Q)(P, q) : null,
            te = re ? zM(Q)(P, q) : null;
          k = !0;
          let ne = F === j && W === 0,
            U = FM({ element: P, actionItem: q }),
            H = sa({ element: P, actionItem: q, elementApi: Ne }, V);
          ca({
            store: e,
            element: P,
            actionItem: q,
            eventId: t,
            eventTarget: r,
            eventStateKey: n,
            actionListId: i,
            groupIndex: o,
            isCarrier: ne,
            computedStyle: U,
            destination: H,
            immediate: s,
            verbose: a,
            pluginInstance: V,
            pluginDuration: te,
            instanceDelay: T,
          });
        });
      }),
      k
    );
  }
  function ca(e) {
    let { store: t, computedStyle: r, ...n } = e,
      {
        element: i,
        actionItem: o,
        immediate: s,
        pluginInstance: a,
        continuous: u,
        restingValue: l,
        eventId: b,
      } = n,
      f = !u,
      E = NM(),
      { ixElements: m, ixSession: y, ixData: w } = t.getState(),
      A = PM(m, i),
      { refState: T } = m[A] || {},
      N = Yo(i),
      L = y.reducedMotion && wi[o.actionTypeId],
      F;
    if (L && u)
      switch (w.events[b]?.eventTypeId) {
        case ze.MOUSE_MOVE:
        case ze.MOUSE_MOVE_IN_VIEWPORT:
          F = l;
          break;
        default:
          F = 0.5;
          break;
      }
    let k = qM(i, T, r, o, Ne, a);
    if (
      (t.dispatch(
        Go({
          instanceId: E,
          elementId: A,
          origin: k,
          refType: N,
          skipMotion: L,
          skipToValue: F,
          ...n,
        })
      ),
      wv(document.body, "ix2-animation-started", E),
      s)
    ) {
      gF(t, E);
      return;
    }
    Ot({ store: t, select: ({ ixInstances: q }) => q[E], onChange: Tv }),
      f && t.dispatch(Ln(E, y.tick));
  }
  function la(e, t) {
    wv(document.body, "ix2-animation-stopping", {
      instanceId: e.id,
      state: t.getState(),
    });
    let { elementId: r, actionItem: n } = e,
      { ixElements: i } = t.getState(),
      { ref: o, refType: s } = i[r] || {};
    s === mv && GM(o, n, Ne), t.dispatch(Uo(e.id));
  }
  function wv(e, t, r) {
    let n = document.createEvent("CustomEvent");
    n.initCustomEvent(t, !0, !0, r), e.dispatchEvent(n);
  }
  function gF(e, t) {
    let { ixParameters: r } = e.getState();
    e.dispatch(Ln(t, 0)), e.dispatch(Cn(performance.now(), r));
    let { ixInstances: n } = e.getState();
    Tv(n[t], e);
  }
  function Tv(e, t) {
    let {
        active: r,
        continuous: n,
        complete: i,
        elementId: o,
        actionItem: s,
        actionTypeId: a,
        renderType: u,
        current: l,
        groupIndex: b,
        eventId: f,
        eventTarget: E,
        eventStateKey: m,
        actionListId: y,
        isCarrier: w,
        styleProp: A,
        verbose: T,
        pluginInstance: N,
      } = e,
      { ixData: L, ixSession: F } = t.getState(),
      { events: k } = L,
      q = k && k[f] ? k[f] : {},
      { mediaQueries: j = L.mediaQueryKeys } = q;
    if (Hn(j, F.mediaQueryKey) && (n || r || i)) {
      if (l || (u === LM && i)) {
        t.dispatch(Vo(o, a, l, s));
        let { ixElements: K } = t.getState(),
          { ref: Q, refType: re, refState: z } = K[o] || {},
          C = z && z[a];
        (re === mv || Bn(a)) && DM(Q, z, C, f, s, A, Ne, u, N);
      }
      if (i) {
        if (w) {
          let K = Nr({
            store: t,
            eventId: f,
            eventTarget: E,
            eventStateKey: m,
            actionListId: y,
            groupIndex: b + 1,
            verbose: T,
          });
          T && !K && t.dispatch(tr({ actionListId: y, isPlaying: !1 }));
        }
        la(e, t);
      }
    }
  }
  var fv,
    lt,
    dv,
    pv,
    hv,
    gv,
    nr,
    vv,
    Gn,
    CM,
    oa,
    aa,
    Un,
    mv,
    LM,
    cv,
    Vn,
    PM,
    sa,
    Ot,
    NM,
    DM,
    yv,
    MM,
    FM,
    qM,
    kM,
    XM,
    WM,
    Hn,
    GM,
    UM,
    VM,
    HM,
    BM,
    Bn,
    ua,
    zM,
    lv,
    KM,
    jM,
    uF,
    lF,
    fF,
    dF,
    ia = ye(() => {
      "use strict";
      (fv = pe(Zi())),
        (lt = pe(dn())),
        (dv = pe(kp())),
        (pv = pe(lh())),
        (hv = pe(dh())),
        (gv = pe(hh())),
        (nr = pe(_h())),
        (vv = pe(Oh()));
      qe();
      Gn = pe(At());
      Pn();
      Nh();
      uv();
      (CM = Object.keys(Vr)),
        (oa = (e) => CM.includes(e)),
        ({
          COLON_DELIMITER: aa,
          BOUNDARY_SELECTOR: Un,
          HTML_ELEMENT: mv,
          RENDER_GENERAL: LM,
          W_MOD_IX: cv,
        } = Re),
        ({
          getAffectedElements: Vn,
          getElementId: PM,
          getDestinationValues: sa,
          observeStore: Ot,
          getInstanceId: NM,
          renderHTMLElement: DM,
          clearAllStyles: yv,
          getMaxDurationItemIndex: MM,
          getComputedStyle: FM,
          getInstanceOrigin: qM,
          reduceListToGroup: kM,
          shouldNamespaceEventParameter: XM,
          getNamespacedParameterId: WM,
          shouldAllowMediaQuery: Hn,
          cleanupHTMLElement: GM,
          clearObjectCache: UM,
          stringifyTarget: VM,
          mediaQueriesEqual: HM,
          shallowEqual: BM,
        } = Gn.IX2VanillaUtils),
        ({
          isPluginType: Bn,
          createPluginInstance: ua,
          getPluginDuration: zM,
        } = Gn.IX2VanillaPlugins),
        (lv = navigator.userAgent),
        (KM = lv.match(/iPad/i) || lv.match(/iPhone/)),
        (jM = 12);
      uF = ["resize", "orientationchange"];
      (lF = (e, t) => (0, pv.default)((0, gv.default)(e, t), hv.default)),
        (fF = (e, t) => {
          (0, nr.default)(e, (r, n) => {
            r.forEach((i, o) => {
              let s = n + aa + o;
              t(i, n, s);
            });
          });
        }),
        (dF = (e) => {
          let t = { target: e.target, targets: e.targets };
          return Vn({ config: t, elementApi: Ne });
        });
    });
  var Sv = h((da) => {
    "use strict";
    Object.defineProperty(da, "__esModule", { value: !0 });
    function vF(e, t) {
      for (var r in t)
        Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
    }
    vF(da, {
      actions: function () {
        return EF;
      },
      destroy: function () {
        return Ov;
      },
      init: function () {
        return wF;
      },
      setEnv: function () {
        return IF;
      },
      store: function () {
        return jn;
      },
    });
    var mF = _i(),
      yF = _F((Ep(), $e(yp))),
      fa = (ia(), $e(xv)),
      EF = bF((Pn(), $e(Rh)));
    function _F(e) {
      return e && e.__esModule ? e : { default: e };
    }
    function Av(e) {
      if (typeof WeakMap != "function") return null;
      var t = new WeakMap(),
        r = new WeakMap();
      return (Av = function (n) {
        return n ? r : t;
      })(e);
    }
    function bF(e, t) {
      if (!t && e && e.__esModule) return e;
      if (e === null || (typeof e != "object" && typeof e != "function"))
        return { default: e };
      var r = Av(t);
      if (r && r.has(e)) return r.get(e);
      var n = { __proto__: null },
        i = Object.defineProperty && Object.getOwnPropertyDescriptor;
      for (var o in e)
        if (o !== "default" && Object.prototype.hasOwnProperty.call(e, o)) {
          var s = i ? Object.getOwnPropertyDescriptor(e, o) : null;
          s && (s.get || s.set)
            ? Object.defineProperty(n, o, s)
            : (n[o] = e[o]);
        }
      return (n.default = e), r && r.set(e, n), n;
    }
    var jn = (0, mF.createStore)(yF.default);
    function IF(e) {
      e() && (0, fa.observeRequests)(jn);
    }
    function wF(e) {
      Ov(), (0, fa.startEngine)({ store: jn, rawData: e, allowEvents: !0 });
    }
    function Ov() {
      (0, fa.stopEngine)(jn);
    }
  });
  var Pv = h((FX, Lv) => {
    "use strict";
    var Rv = Se(),
      Cv = Sv();
    Cv.setEnv(Rv.env);
    Rv.define(
      "ix2",
      (Lv.exports = function () {
        return Cv;
      })
    );
  });
  var Dv = h((qX, Nv) => {
    "use strict";
    var ir = Se();
    ir.define(
      "links",
      (Nv.exports = function (e, t) {
        var r = {},
          n = e(window),
          i,
          o = ir.env(),
          s = window.location,
          a = document.createElement("a"),
          u = "w--current",
          l = /index\.(html|php)$/,
          b = /\/$/,
          f,
          E;
        r.ready = r.design = r.preview = m;
        function m() {
          (i = o && ir.env("design")),
            (E = ir.env("slug") || s.pathname || ""),
            ir.scroll.off(w),
            (f = []);
          for (var T = document.links, N = 0; N < T.length; ++N) y(T[N]);
          f.length && (ir.scroll.on(w), w());
        }
        function y(T) {
          if (!T.getAttribute("hreflang")) {
            var N =
              (i && T.getAttribute("href-disabled")) || T.getAttribute("href");
            if (((a.href = N), !(N.indexOf(":") >= 0))) {
              var L = e(T);
              if (
                a.hash.length > 1 &&
                a.host + a.pathname === s.host + s.pathname
              ) {
                if (!/^#[a-zA-Z0-9\-\_]+$/.test(a.hash)) return;
                var F = e(a.hash);
                F.length && f.push({ link: L, sec: F, active: !1 });
                return;
              }
              if (!(N === "#" || N === "")) {
                var k =
                  a.href === s.href || N === E || (l.test(N) && b.test(E));
                A(L, u, k);
              }
            }
          }
        }
        function w() {
          var T = n.scrollTop(),
            N = n.height();
          t.each(f, function (L) {
            if (!L.link.attr("hreflang")) {
              var F = L.link,
                k = L.sec,
                q = k.offset().top,
                j = k.outerHeight(),
                K = N * 0.5,
                Q = k.is(":visible") && q + j - K >= T && q + K <= T + N;
              L.active !== Q && ((L.active = Q), A(F, u, Q));
            }
          });
        }
        function A(T, N, L) {
          var F = T.hasClass(N);
          (L && F) || (!L && !F) || (L ? T.addClass(N) : T.removeClass(N));
        }
        return r;
      })
    );
  });
  var Fv = h((kX, Mv) => {
    "use strict";
    var Yn = Se();
    Yn.define(
      "scroll",
      (Mv.exports = function (e) {
        var t = {
            WF_CLICK_EMPTY: "click.wf-empty-link",
            WF_CLICK_SCROLL: "click.wf-scroll",
          },
          r = window.location,
          n = y() ? null : window.history,
          i = e(window),
          o = e(document),
          s = e(document.body),
          a =
            window.requestAnimationFrame ||
            window.mozRequestAnimationFrame ||
            window.webkitRequestAnimationFrame ||
            function (C) {
              window.setTimeout(C, 15);
            },
          u = Yn.env("editor") ? ".w-editor-body" : "body",
          l =
            "header, " +
            u +
            " > .header, " +
            u +
            " > .w-nav:not([data-no-scroll])",
          b = 'a[href="#"]',
          f = 'a[href*="#"]:not(.w-tab-link):not(' + b + ")",
          E = '.wf-force-outline-none[tabindex="-1"]:focus{outline:none;}',
          m = document.createElement("style");
        m.appendChild(document.createTextNode(E));
        function y() {
          try {
            return !!window.frameElement;
          } catch {
            return !0;
          }
        }
        var w = /^#[a-zA-Z0-9][\w:.-]*$/;
        function A(C) {
          return w.test(C.hash) && C.host + C.pathname === r.host + r.pathname;
        }
        let T =
          typeof window.matchMedia == "function" &&
          window.matchMedia("(prefers-reduced-motion: reduce)");
        function N() {
          return (
            document.body.getAttribute("data-wf-scroll-motion") === "none" ||
            T.matches
          );
        }
        function L(C, I) {
          var P;
          switch (I) {
            case "add":
              (P = C.attr("tabindex")),
                P
                  ? C.attr("data-wf-tabindex-swap", P)
                  : C.attr("tabindex", "-1");
              break;
            case "remove":
              (P = C.attr("data-wf-tabindex-swap")),
                P
                  ? (C.attr("tabindex", P),
                    C.removeAttr("data-wf-tabindex-swap"))
                  : C.removeAttr("tabindex");
              break;
          }
          C.toggleClass("wf-force-outline-none", I === "add");
        }
        function F(C) {
          var I = C.currentTarget;
          if (
            !(
              Yn.env("design") ||
              (window.$.mobile && /(?:^|\s)ui-link(?:$|\s)/.test(I.className))
            )
          ) {
            var P = A(I) ? I.hash : "";
            if (P !== "") {
              var W = e(P);
              W.length &&
                (C && (C.preventDefault(), C.stopPropagation()),
                k(P, C),
                window.setTimeout(
                  function () {
                    q(W, function () {
                      L(W, "add"),
                        W.get(0).focus({ preventScroll: !0 }),
                        L(W, "remove");
                    });
                  },
                  C ? 0 : 300
                ));
            }
          }
        }
        function k(C) {
          if (
            r.hash !== C &&
            n &&
            n.pushState &&
            !(Yn.env.chrome && r.protocol === "file:")
          ) {
            var I = n.state && n.state.hash;
            I !== C && n.pushState({ hash: C }, "", C);
          }
        }
        function q(C, I) {
          var P = i.scrollTop(),
            W = j(C);
          if (P !== W) {
            var V = K(C, P, W),
              te = Date.now(),
              ne = function () {
                var U = Date.now() - te;
                window.scroll(0, Q(P, W, U, V)),
                  U <= V ? a(ne) : typeof I == "function" && I();
              };
            a(ne);
          }
        }
        function j(C) {
          var I = e(l),
            P = I.css("position") === "fixed" ? I.outerHeight() : 0,
            W = C.offset().top - P;
          if (C.data("scroll") === "mid") {
            var V = i.height() - P,
              te = C.outerHeight();
            te < V && (W -= Math.round((V - te) / 2));
          }
          return W;
        }
        function K(C, I, P) {
          if (N()) return 0;
          var W = 1;
          return (
            s.add(C).each(function (V, te) {
              var ne = parseFloat(te.getAttribute("data-scroll-time"));
              !isNaN(ne) && ne >= 0 && (W = ne);
            }),
            (472.143 * Math.log(Math.abs(I - P) + 125) - 2e3) * W
          );
        }
        function Q(C, I, P, W) {
          return P > W ? I : C + (I - C) * re(P / W);
        }
        function re(C) {
          return C < 0.5
            ? 4 * C * C * C
            : (C - 1) * (2 * C - 2) * (2 * C - 2) + 1;
        }
        function z() {
          var { WF_CLICK_EMPTY: C, WF_CLICK_SCROLL: I } = t;
          o.on(I, f, F),
            o.on(C, b, function (P) {
              P.preventDefault();
            }),
            document.head.insertBefore(m, document.head.firstChild);
        }
        return { ready: z };
      })
    );
  });
  var kv = h((XX, qv) => {
    "use strict";
    var TF = Se();
    TF.define(
      "touch",
      (qv.exports = function (e) {
        var t = {},
          r = window.getSelection;
        (e.event.special.tap = { bindType: "click", delegateType: "click" }),
          (t.init = function (o) {
            return (
              (o = typeof o == "string" ? e(o).get(0) : o), o ? new n(o) : null
            );
          });
        function n(o) {
          var s = !1,
            a = !1,
            u = Math.min(Math.round(window.innerWidth * 0.04), 40),
            l,
            b;
          o.addEventListener("touchstart", f, !1),
            o.addEventListener("touchmove", E, !1),
            o.addEventListener("touchend", m, !1),
            o.addEventListener("touchcancel", y, !1),
            o.addEventListener("mousedown", f, !1),
            o.addEventListener("mousemove", E, !1),
            o.addEventListener("mouseup", m, !1),
            o.addEventListener("mouseout", y, !1);
          function f(A) {
            var T = A.touches;
            (T && T.length > 1) ||
              ((s = !0),
              T ? ((a = !0), (l = T[0].clientX)) : (l = A.clientX),
              (b = l));
          }
          function E(A) {
            if (s) {
              if (a && A.type === "mousemove") {
                A.preventDefault(), A.stopPropagation();
                return;
              }
              var T = A.touches,
                N = T ? T[0].clientX : A.clientX,
                L = N - b;
              (b = N),
                Math.abs(L) > u &&
                  r &&
                  String(r()) === "" &&
                  (i("swipe", A, { direction: L > 0 ? "right" : "left" }), y());
            }
          }
          function m(A) {
            if (s && ((s = !1), a && A.type === "mouseup")) {
              A.preventDefault(), A.stopPropagation(), (a = !1);
              return;
            }
          }
          function y() {
            s = !1;
          }
          function w() {
            o.removeEventListener("touchstart", f, !1),
              o.removeEventListener("touchmove", E, !1),
              o.removeEventListener("touchend", m, !1),
              o.removeEventListener("touchcancel", y, !1),
              o.removeEventListener("mousedown", f, !1),
              o.removeEventListener("mousemove", E, !1),
              o.removeEventListener("mouseup", m, !1),
              o.removeEventListener("mouseout", y, !1),
              (o = null);
          }
          this.destroy = w;
        }
        function i(o, s, a) {
          var u = e.Event(o, { originalEvent: s });
          e(s.target).trigger(u, a);
        }
        return (t.instance = t.init(document)), t;
      })
    );
  });
  var Gv = h((WX, Wv) => {
    "use strict";
    var St = Se(),
      xF = Lt(),
      Ye = {
        ARROW_LEFT: 37,
        ARROW_UP: 38,
        ARROW_RIGHT: 39,
        ARROW_DOWN: 40,
        ESCAPE: 27,
        SPACE: 32,
        ENTER: 13,
        HOME: 36,
        END: 35,
      },
      Xv = !0,
      AF = /^#[a-zA-Z0-9\-_]+$/;
    St.define(
      "dropdown",
      (Wv.exports = function (e, t) {
        var r = t.debounce,
          n = {},
          i = St.env(),
          o = !1,
          s,
          a = St.env.touch,
          u = ".w-dropdown",
          l = "w--open",
          b = xF.triggers,
          f = 900,
          E = "focusout" + u,
          m = "keydown" + u,
          y = "mouseenter" + u,
          w = "mousemove" + u,
          A = "mouseleave" + u,
          T = (a ? "click" : "mouseup") + u,
          N = "w-close" + u,
          L = "setting" + u,
          F = e(document),
          k;
        (n.ready = q),
          (n.design = function () {
            o && I(), (o = !1), q();
          }),
          (n.preview = function () {
            (o = !0), q();
          });
        function q() {
          (s = i && St.env("design")), (k = F.find(u)), k.each(j);
        }
        function j(c, D) {
          var G = e(D),
            O = e.data(D, u);
          O ||
            (O = e.data(D, u, {
              open: !1,
              el: G,
              config: {},
              selectedIdx: -1,
            })),
            (O.toggle = O.el.children(".w-dropdown-toggle")),
            (O.list = O.el.children(".w-dropdown-list")),
            (O.links = O.list.find("a:not(.w-dropdown .w-dropdown a)")),
            (O.complete = V(O)),
            (O.mouseLeave = ne(O)),
            (O.mouseUpOutside = W(O)),
            (O.mouseMoveOutside = U(O)),
            K(O);
          var Z = O.toggle.attr("id"),
            ue = O.list.attr("id");
          Z || (Z = "w-dropdown-toggle-" + c),
            ue || (ue = "w-dropdown-list-" + c),
            O.toggle.attr("id", Z),
            O.toggle.attr("aria-controls", ue),
            O.toggle.attr("aria-haspopup", "menu"),
            O.toggle.attr("aria-expanded", "false"),
            O.toggle
              .find(".w-icon-dropdown-toggle")
              .attr("aria-hidden", "true"),
            O.toggle.prop("tagName") !== "BUTTON" &&
              (O.toggle.attr("role", "button"),
              O.toggle.attr("tabindex") || O.toggle.attr("tabindex", "0")),
            O.list.attr("id", ue),
            O.list.attr("aria-labelledby", Z),
            O.links.each(function (_, B) {
              B.hasAttribute("tabindex") || B.setAttribute("tabindex", "0"),
                AF.test(B.hash) && B.addEventListener("click", C.bind(null, O));
            }),
            O.el.off(u),
            O.toggle.off(u),
            O.nav && O.nav.off(u);
          var oe = re(O, Xv);
          s && O.el.on(L, Q(O)),
            s ||
              (i && ((O.hovering = !1), C(O)),
              O.config.hover && O.toggle.on(y, te(O)),
              O.el.on(N, oe),
              O.el.on(m, H(O)),
              O.el.on(E, v(O)),
              O.toggle.on(T, oe),
              O.toggle.on(m, p(O)),
              (O.nav = O.el.closest(".w-nav")),
              O.nav.on(N, oe));
        }
        function K(c) {
          var D = Number(c.el.css("z-index"));
          (c.manageZ = D === f || D === f + 1),
            (c.config = {
              hover: c.el.attr("data-hover") === "true" && !a,
              delay: c.el.attr("data-delay"),
            });
        }
        function Q(c) {
          return function (D, G) {
            (G = G || {}),
              K(c),
              G.open === !0 && z(c, !0),
              G.open === !1 && C(c, { immediate: !0 });
          };
        }
        function re(c, D) {
          return r(function (G) {
            if (c.open || (G && G.type === "w-close"))
              return C(c, { forceClose: D });
            z(c);
          });
        }
        function z(c) {
          if (!c.open) {
            P(c),
              (c.open = !0),
              c.list.addClass(l),
              c.toggle.addClass(l),
              c.toggle.attr("aria-expanded", "true"),
              b.intro(0, c.el[0]),
              St.redraw.up(),
              c.manageZ && c.el.css("z-index", f + 1);
            var D = St.env("editor");
            s || F.on(T, c.mouseUpOutside),
              c.hovering && !D && c.el.on(A, c.mouseLeave),
              c.hovering && D && F.on(w, c.mouseMoveOutside),
              window.clearTimeout(c.delayId);
          }
        }
        function C(c, { immediate: D, forceClose: G } = {}) {
          if (c.open && !(c.config.hover && c.hovering && !G)) {
            c.toggle.attr("aria-expanded", "false"), (c.open = !1);
            var O = c.config;
            if (
              (b.outro(0, c.el[0]),
              F.off(T, c.mouseUpOutside),
              F.off(w, c.mouseMoveOutside),
              c.el.off(A, c.mouseLeave),
              window.clearTimeout(c.delayId),
              !O.delay || D)
            )
              return c.complete();
            c.delayId = window.setTimeout(c.complete, O.delay);
          }
        }
        function I() {
          F.find(u).each(function (c, D) {
            e(D).triggerHandler(N);
          });
        }
        function P(c) {
          var D = c.el[0];
          k.each(function (G, O) {
            var Z = e(O);
            Z.is(D) || Z.has(D).length || Z.triggerHandler(N);
          });
        }
        function W(c) {
          return (
            c.mouseUpOutside && F.off(T, c.mouseUpOutside),
            r(function (D) {
              if (c.open) {
                var G = e(D.target);
                if (!G.closest(".w-dropdown-toggle").length) {
                  var O = e.inArray(c.el[0], G.parents(u)) === -1,
                    Z = St.env("editor");
                  if (O) {
                    if (Z) {
                      var ue =
                          G.parents().length === 1 &&
                          G.parents("svg").length === 1,
                        oe = G.parents(
                          ".w-editor-bem-EditorHoverControls"
                        ).length;
                      if (ue || oe) return;
                    }
                    C(c);
                  }
                }
              }
            })
          );
        }
        function V(c) {
          return function () {
            c.list.removeClass(l),
              c.toggle.removeClass(l),
              c.manageZ && c.el.css("z-index", "");
          };
        }
        function te(c) {
          return function () {
            (c.hovering = !0), z(c);
          };
        }
        function ne(c) {
          return function () {
            (c.hovering = !1), c.links.is(":focus") || C(c);
          };
        }
        function U(c) {
          return r(function (D) {
            if (c.open) {
              var G = e(D.target),
                O = e.inArray(c.el[0], G.parents(u)) === -1;
              if (O) {
                var Z = G.parents(".w-editor-bem-EditorHoverControls").length,
                  ue = G.parents(".w-editor-bem-RTToolbar").length,
                  oe = e(".w-editor-bem-EditorOverlay"),
                  _ =
                    oe.find(".w-editor-edit-outline").length ||
                    oe.find(".w-editor-bem-RTToolbar").length;
                if (Z || ue || _) return;
                (c.hovering = !1), C(c);
              }
            }
          });
        }
        function H(c) {
          return function (D) {
            if (!(s || !c.open))
              switch (
                ((c.selectedIdx = c.links.index(document.activeElement)),
                D.keyCode)
              ) {
                case Ye.HOME:
                  return c.open
                    ? ((c.selectedIdx = 0), g(c), D.preventDefault())
                    : void 0;
                case Ye.END:
                  return c.open
                    ? ((c.selectedIdx = c.links.length - 1),
                      g(c),
                      D.preventDefault())
                    : void 0;
                case Ye.ESCAPE:
                  return C(c), c.toggle.focus(), D.stopPropagation();
                case Ye.ARROW_RIGHT:
                case Ye.ARROW_DOWN:
                  return (
                    (c.selectedIdx = Math.min(
                      c.links.length - 1,
                      c.selectedIdx + 1
                    )),
                    g(c),
                    D.preventDefault()
                  );
                case Ye.ARROW_LEFT:
                case Ye.ARROW_UP:
                  return (
                    (c.selectedIdx = Math.max(-1, c.selectedIdx - 1)),
                    g(c),
                    D.preventDefault()
                  );
              }
          };
        }
        function g(c) {
          c.links[c.selectedIdx] && c.links[c.selectedIdx].focus();
        }
        function p(c) {
          var D = re(c, Xv);
          return function (G) {
            if (!s) {
              if (!c.open)
                switch (G.keyCode) {
                  case Ye.ARROW_UP:
                  case Ye.ARROW_DOWN:
                    return G.stopPropagation();
                }
              switch (G.keyCode) {
                case Ye.SPACE:
                case Ye.ENTER:
                  return D(), G.stopPropagation(), G.preventDefault();
              }
            }
          };
        }
        function v(c) {
          return r(function (D) {
            var { relatedTarget: G, target: O } = D,
              Z = c.el[0],
              ue = Z.contains(G) || Z.contains(O);
            return ue || C(c), D.stopPropagation();
          });
        }
        return n;
      })
    );
  });
  var Uv = h((pa) => {
    "use strict";
    Object.defineProperty(pa, "__esModule", { value: !0 });
    Object.defineProperty(pa, "default", {
      enumerable: !0,
      get: function () {
        return OF;
      },
    });
    function OF(e, t, r, n, i, o, s, a, u, l, b, f, E) {
      return function (m) {
        e(m);
        var y = m.form,
          w = {
            name: y.attr("data-name") || y.attr("name") || "Untitled Form",
            pageId: y.attr("data-wf-page-id") || "",
            elementId: y.attr("data-wf-element-id") || "",
            source: t.href,
            test: r.env(),
            fields: {},
            fileUploads: {},
            dolphin: /pass[\s-_]?(word|code)|secret|login|credentials/i.test(
              y.html()
            ),
            trackingCookies: n(),
          };
        let A = y.attr("data-wf-flow");
        A && (w.wfFlow = A), i(m);
        var T = o(y, w.fields);
        if (T) return s(T);
        if (((w.fileUploads = a(y)), u(m), !l)) {
          b(m);
          return;
        }
        f.ajax({
          url: E,
          type: "POST",
          data: w,
          dataType: "json",
          crossDomain: !0,
        })
          .done(function (N) {
            N && N.code === 200 && (m.success = !0), b(m);
          })
          .fail(function () {
            b(m);
          });
      };
    }
  });
  var Hv = h((UX, Vv) => {
    "use strict";
    var Qn = Se();
    Qn.define(
      "forms",
      (Vv.exports = function (e, t) {
        var r = {},
          n = e(document),
          i,
          o = window.location,
          s = window.XDomainRequest && !window.atob,
          a = ".w-form",
          u,
          l = /e(-)?mail/i,
          b = /^\S+@\S+$/,
          f = window.alert,
          E = Qn.env(),
          m,
          y,
          w,
          A = /list-manage[1-9]?.com/i,
          T = t.debounce(function () {
            f(
              "Oops! This page has improperly configured forms. Please contact your website administrator to fix this issue."
            );
          }, 100);
        r.ready =
          r.design =
          r.preview =
            function () {
              N(), !E && !m && F();
            };
        function L(U, H) {
          var g = e(H),
            p = e.data(H, a);
          p || (p = e.data(H, a, { form: g })), k(p);
          var v = g.closest("div.w-form");
          (p.done = v.find("> .w-form-done")),
            (p.fail = v.find("> .w-form-fail")),
            (p.fileUploads = v.find(".w-file-upload")),
            p.fileUploads.each(function (G) {
              V(G, p);
            });
          var c =
            p.form.attr("aria-label") || p.form.attr("data-name") || "Form";
          p.done.attr("aria-label") || p.form.attr("aria-label", c),
            p.done.attr("tabindex", "-1"),
            p.done.attr("role", "region"),
            p.done.attr("aria-label") ||
              p.done.attr("aria-label", c + " success"),
            p.fail.attr("tabindex", "-1"),
            p.fail.attr("role", "region"),
            p.fail.attr("aria-label") ||
              p.fail.attr("aria-label", c + " failure");
          var D = (p.action = g.attr("action"));
          if (
            ((p.handler = null),
            (p.redirect = g.attr("data-redirect")),
            A.test(D))
          ) {
            p.handler = I;
            return;
          }
          if (!D) {
            if (u) {
              p.handler = (() => {
                let G = Uv().default;
                return G(k, o, Qn, re, W, j, f, K, q, u, P, e, y);
              })();
              return;
            }
            T();
          }
        }
        function F() {
          (m = !0),
            n.on("submit", a + " form", function (G) {
              var O = e.data(this, a);
              O.handler && ((O.evt = G), O.handler(O));
            });
          let U = ".w-checkbox-input",
            H = ".w-radio-input",
            g = "w--redirected-checked",
            p = "w--redirected-focus",
            v = "w--redirected-focus-visible",
            c = ":focus-visible, [data-wf-focus-visible]",
            D = [
              ["checkbox", U],
              ["radio", H],
            ];
          n.on(
            "change",
            a + ' form input[type="checkbox"]:not(' + U + ")",
            (G) => {
              e(G.target).siblings(U).toggleClass(g);
            }
          ),
            n.on("change", a + ' form input[type="radio"]', (G) => {
              e(`input[name="${G.target.name}"]:not(${U})`).map((Z, ue) =>
                e(ue).siblings(H).removeClass(g)
              );
              let O = e(G.target);
              O.hasClass("w-radio-input") || O.siblings(H).addClass(g);
            }),
            D.forEach(([G, O]) => {
              n.on(
                "focus",
                a + ` form input[type="${G}"]:not(` + O + ")",
                (Z) => {
                  e(Z.target).siblings(O).addClass(p),
                    e(Z.target).filter(c).siblings(O).addClass(v);
                }
              ),
                n.on(
                  "blur",
                  a + ` form input[type="${G}"]:not(` + O + ")",
                  (Z) => {
                    e(Z.target).siblings(O).removeClass(`${p} ${v}`);
                  }
                );
            });
        }
        function k(U) {
          var H = (U.btn = U.form.find(':input[type="submit"]'));
          (U.wait = U.btn.attr("data-wait") || null),
            (U.success = !1),
            H.prop("disabled", !1),
            U.label && H.val(U.label);
        }
        function q(U) {
          var H = U.btn,
            g = U.wait;
          H.prop("disabled", !0), g && ((U.label = H.val()), H.val(g));
        }
        function j(U, H) {
          var g = null;
          return (
            (H = H || {}),
            U.find(':input:not([type="submit"]):not([type="file"])').each(
              function (p, v) {
                var c = e(v),
                  D = c.attr("type"),
                  G =
                    c.attr("data-name") || c.attr("name") || "Field " + (p + 1);
                G = encodeURIComponent(G);
                var O = c.val();
                if (D === "checkbox") O = c.is(":checked");
                else if (D === "radio") {
                  if (H[G] === null || typeof H[G] == "string") return;
                  O =
                    U.find(
                      'input[name="' + c.attr("name") + '"]:checked'
                    ).val() || null;
                }
                typeof O == "string" && (O = e.trim(O)),
                  (H[G] = O),
                  (g = g || z(c, D, G, O));
              }
            ),
            g
          );
        }
        function K(U) {
          var H = {};
          return (
            U.find(':input[type="file"]').each(function (g, p) {
              var v = e(p),
                c = v.attr("data-name") || v.attr("name") || "File " + (g + 1),
                D = v.attr("data-value");
              typeof D == "string" && (D = e.trim(D)), (H[c] = D);
            }),
            H
          );
        }
        let Q = { _mkto_trk: "marketo" };
        function re() {
          return document.cookie.split("; ").reduce(function (H, g) {
            let p = g.split("="),
              v = p[0];
            if (v in Q) {
              let c = Q[v],
                D = p.slice(1).join("=");
              H[c] = D;
            }
            return H;
          }, {});
        }
        function z(U, H, g, p) {
          var v = null;
          return (
            H === "password"
              ? (v = "Passwords cannot be submitted.")
              : U.attr("required")
              ? p
                ? l.test(U.attr("type")) &&
                  (b.test(p) ||
                    (v = "Please enter a valid email address for: " + g))
                : (v = "Please fill out the required field: " + g)
              : g === "g-recaptcha-response" &&
                !p &&
                (v = "Please confirm you\u2019re not a robot."),
            v
          );
        }
        function C(U) {
          W(U), P(U);
        }
        function I(U) {
          k(U);
          var H = U.form,
            g = {};
          if (/^https/.test(o.href) && !/^https/.test(U.action)) {
            H.attr("method", "post");
            return;
          }
          W(U);
          var p = j(H, g);
          if (p) return f(p);
          q(U);
          var v;
          t.each(g, function (O, Z) {
            l.test(Z) && (g.EMAIL = O),
              /^((full[ _-]?)?name)$/i.test(Z) && (v = O),
              /^(first[ _-]?name)$/i.test(Z) && (g.FNAME = O),
              /^(last[ _-]?name)$/i.test(Z) && (g.LNAME = O);
          }),
            v &&
              !g.FNAME &&
              ((v = v.split(" ")),
              (g.FNAME = v[0]),
              (g.LNAME = g.LNAME || v[1]));
          var c = U.action.replace("/post?", "/post-json?") + "&c=?",
            D = c.indexOf("u=") + 2;
          D = c.substring(D, c.indexOf("&", D));
          var G = c.indexOf("id=") + 3;
          (G = c.substring(G, c.indexOf("&", G))),
            (g["b_" + D + "_" + G] = ""),
            e
              .ajax({ url: c, data: g, dataType: "jsonp" })
              .done(function (O) {
                (U.success = O.result === "success" || /already/.test(O.msg)),
                  U.success || console.info("MailChimp error: " + O.msg),
                  P(U);
              })
              .fail(function () {
                P(U);
              });
        }
        function P(U) {
          var H = U.form,
            g = U.redirect,
            p = U.success;
          if (p && g) {
            Qn.location(g);
            return;
          }
          U.done.toggle(p),
            U.fail.toggle(!p),
            p ? U.done.focus() : U.fail.focus(),
            H.toggle(!p),
            k(U);
        }
        function W(U) {
          U.evt && U.evt.preventDefault(), (U.evt = null);
        }
        function V(U, H) {
          if (!H.fileUploads || !H.fileUploads[U]) return;
          var g,
            p = e(H.fileUploads[U]),
            v = p.find("> .w-file-upload-default"),
            c = p.find("> .w-file-upload-uploading"),
            D = p.find("> .w-file-upload-success"),
            G = p.find("> .w-file-upload-error"),
            O = v.find(".w-file-upload-input"),
            Z = v.find(".w-file-upload-label"),
            ue = Z.children(),
            oe = G.find(".w-file-upload-error-msg"),
            _ = D.find(".w-file-upload-file"),
            B = D.find(".w-file-remove-link"),
            ee = _.find(".w-file-upload-file-name"),
            Y = oe.attr("data-w-size-error"),
            fe = oe.attr("data-w-type-error"),
            we = oe.attr("data-w-generic-error");
          if (
            (E ||
              Z.on("click keydown", function (S) {
                (S.type === "keydown" && S.which !== 13 && S.which !== 32) ||
                  (S.preventDefault(), O.click());
              }),
            Z.find(".w-icon-file-upload-icon").attr("aria-hidden", "true"),
            B.find(".w-icon-file-upload-remove").attr("aria-hidden", "true"),
            E)
          )
            O.on("click", function (S) {
              S.preventDefault();
            }),
              Z.on("click", function (S) {
                S.preventDefault();
              }),
              ue.on("click", function (S) {
                S.preventDefault();
              });
          else {
            B.on("click keydown", function (S) {
              if (S.type === "keydown") {
                if (S.which !== 13 && S.which !== 32) return;
                S.preventDefault();
              }
              O.removeAttr("data-value"),
                O.val(""),
                ee.html(""),
                v.toggle(!0),
                D.toggle(!1),
                Z.focus();
            }),
              O.on("change", function (S) {
                (g = S.target && S.target.files && S.target.files[0]),
                  g &&
                    (v.toggle(!1),
                    G.toggle(!1),
                    c.toggle(!0),
                    c.focus(),
                    ee.text(g.name),
                    M() || q(H),
                    (H.fileUploads[U].uploading = !0),
                    te(g, x));
              });
            var Oe = Z.outerHeight();
            O.height(Oe), O.width(1);
          }
          function d(S) {
            var X = S.responseJSON && S.responseJSON.msg,
              ie = we;
            typeof X == "string" && X.indexOf("InvalidFileTypeError") === 0
              ? (ie = fe)
              : typeof X == "string" &&
                X.indexOf("MaxFileSizeError") === 0 &&
                (ie = Y),
              oe.text(ie),
              O.removeAttr("data-value"),
              O.val(""),
              c.toggle(!1),
              v.toggle(!0),
              G.toggle(!0),
              G.focus(),
              (H.fileUploads[U].uploading = !1),
              M() || k(H);
          }
          function x(S, X) {
            if (S) return d(S);
            var ie = X.fileName,
              se = X.postData,
              ve = X.fileId,
              J = X.s3Url;
            O.attr("data-value", ve), ne(J, se, g, ie, R);
          }
          function R(S) {
            if (S) return d(S);
            c.toggle(!1),
              D.css("display", "inline-block"),
              D.focus(),
              (H.fileUploads[U].uploading = !1),
              M() || k(H);
          }
          function M() {
            var S = (H.fileUploads && H.fileUploads.toArray()) || [];
            return S.some(function (X) {
              return X.uploading;
            });
          }
        }
        function te(U, H) {
          var g = new URLSearchParams({ name: U.name, size: U.size });
          e.ajax({ type: "GET", url: `${w}?${g}`, crossDomain: !0 })
            .done(function (p) {
              H(null, p);
            })
            .fail(function (p) {
              H(p);
            });
        }
        function ne(U, H, g, p, v) {
          var c = new FormData();
          for (var D in H) c.append(D, H[D]);
          c.append("file", g, p),
            e
              .ajax({
                type: "POST",
                url: U,
                data: c,
                processData: !1,
                contentType: !1,
              })
              .done(function () {
                v(null);
              })
              .fail(function (G) {
                v(G);
              });
        }
        return r;
      })
    );
  });
  var Kv = h((VX, zv) => {
    "use strict";
    var ha = Se(),
      Bv = "w-condition-invisible",
      SF = "." + Bv;
    function RF(e) {
      return e.filter(function (t) {
        return !Mr(t);
      });
    }
    function Mr(e) {
      return !!(e.$el && e.$el.closest(SF).length);
    }
    function ga(e, t) {
      for (var r = e; r >= 0; r--) if (!Mr(t[r])) return r;
      return -1;
    }
    function va(e, t) {
      for (var r = e; r <= t.length - 1; r++) if (!Mr(t[r])) return r;
      return -1;
    }
    function CF(e, t) {
      return ga(e - 1, t) === -1;
    }
    function LF(e, t) {
      return va(e + 1, t) === -1;
    }
    function Dr(e, t) {
      e.attr("aria-label") || e.attr("aria-label", t);
    }
    function PF(e, t, r, n) {
      var i = r.tram,
        o = Array.isArray,
        s = "w-lightbox",
        a = s + "-",
        u = /(^|\s+)/g,
        l = [],
        b,
        f,
        E,
        m = [];
      function y(p, v) {
        return (
          (l = o(p) ? p : [p]),
          f || y.build(),
          RF(l).length > 1 &&
            ((f.items = f.empty),
            l.forEach(function (c, D) {
              var G = H("thumbnail"),
                O = H("item")
                  .prop("tabIndex", 0)
                  .attr("aria-controls", "w-lightbox-view")
                  .attr("role", "tab")
                  .append(G);
              Dr(O, `show item ${D + 1} of ${l.length}`),
                Mr(c) && O.addClass(Bv),
                (f.items = f.items.add(O)),
                re(c.thumbnailUrl || c.url, function (Z) {
                  Z.prop("width") > Z.prop("height")
                    ? V(Z, "wide")
                    : V(Z, "tall"),
                    G.append(V(Z, "thumbnail-image"));
                });
            }),
            f.strip.empty().append(f.items),
            V(f.content, "group")),
          i(te(f.lightbox, "hide").trigger("focus"))
            .add("opacity .3s")
            .start({ opacity: 1 }),
          V(f.html, "noscroll"),
          y.show(v || 0)
        );
      }
      (y.build = function () {
        return (
          y.destroy(),
          (f = { html: r(t.documentElement), empty: r() }),
          (f.arrowLeft = H("control left inactive")
            .attr("role", "button")
            .attr("aria-hidden", !0)
            .attr("aria-controls", "w-lightbox-view")),
          (f.arrowRight = H("control right inactive")
            .attr("role", "button")
            .attr("aria-hidden", !0)
            .attr("aria-controls", "w-lightbox-view")),
          (f.close = H("control close").attr("role", "button")),
          Dr(f.arrowLeft, "previous image"),
          Dr(f.arrowRight, "next image"),
          Dr(f.close, "close lightbox"),
          (f.spinner = H("spinner")
            .attr("role", "progressbar")
            .attr("aria-live", "polite")
            .attr("aria-hidden", !1)
            .attr("aria-busy", !0)
            .attr("aria-valuemin", 0)
            .attr("aria-valuemax", 100)
            .attr("aria-valuenow", 0)
            .attr("aria-valuetext", "Loading image")),
          (f.strip = H("strip").attr("role", "tablist")),
          (E = new I(f.spinner, P("hide"))),
          (f.content = H("content").append(
            f.spinner,
            f.arrowLeft,
            f.arrowRight,
            f.close
          )),
          (f.container = H("container").append(f.content, f.strip)),
          (f.lightbox = H("backdrop hide").append(f.container)),
          f.strip.on("click", W("item"), L),
          f.content
            .on("swipe", F)
            .on("click", W("left"), A)
            .on("click", W("right"), T)
            .on("click", W("close"), N)
            .on("click", W("image, caption"), T),
          f.container.on("click", W("view"), N).on("dragstart", W("img"), q),
          f.lightbox.on("keydown", j).on("focusin", k),
          r(n).append(f.lightbox),
          y
        );
      }),
        (y.destroy = function () {
          f && (te(f.html, "noscroll"), f.lightbox.remove(), (f = void 0));
        }),
        (y.show = function (p) {
          if (p !== b) {
            var v = l[p];
            if (!v) return y.hide();
            if (Mr(v)) {
              if (p < b) {
                var c = ga(p - 1, l);
                p = c > -1 ? c : p;
              } else {
                var D = va(p + 1, l);
                p = D > -1 ? D : p;
              }
              v = l[p];
            }
            var G = b;
            (b = p),
              f.spinner
                .attr("aria-hidden", !1)
                .attr("aria-busy", !0)
                .attr("aria-valuenow", 0)
                .attr("aria-valuetext", "Loading image"),
              E.show();
            var O = (v.html && g(v.width, v.height)) || v.url;
            return (
              re(O, function (Z) {
                if (p !== b) return;
                var ue = H("figure", "figure").append(V(Z, "image")),
                  oe = H("frame").append(ue),
                  _ = H("view")
                    .prop("tabIndex", 0)
                    .attr("id", "w-lightbox-view")
                    .append(oe),
                  B,
                  ee;
                v.html &&
                  ((B = r(v.html)),
                  (ee = B.is("iframe")),
                  ee && B.on("load", Y),
                  ue.append(V(B, "embed"))),
                  v.caption &&
                    ue.append(H("caption", "figcaption").text(v.caption)),
                  f.spinner.before(_),
                  ee || Y();
                function Y() {
                  if (
                    (f.spinner
                      .attr("aria-hidden", !0)
                      .attr("aria-busy", !1)
                      .attr("aria-valuenow", 100)
                      .attr("aria-valuetext", "Loaded image"),
                    E.hide(),
                    p !== b)
                  ) {
                    _.remove();
                    return;
                  }
                  let fe = CF(p, l);
                  ne(f.arrowLeft, "inactive", fe),
                    U(f.arrowLeft, fe),
                    fe && f.arrowLeft.is(":focus") && f.arrowRight.focus();
                  let we = LF(p, l);
                  if (
                    (ne(f.arrowRight, "inactive", we),
                    U(f.arrowRight, we),
                    we && f.arrowRight.is(":focus") && f.arrowLeft.focus(),
                    f.view
                      ? (i(f.view)
                          .add("opacity .3s")
                          .start({ opacity: 0 })
                          .then(z(f.view)),
                        i(_)
                          .add("opacity .3s")
                          .add("transform .3s")
                          .set({ x: p > G ? "80px" : "-80px" })
                          .start({ opacity: 1, x: 0 }))
                      : _.css("opacity", 1),
                    (f.view = _),
                    f.view.prop("tabIndex", 0),
                    f.items)
                  ) {
                    te(f.items, "active"), f.items.removeAttr("aria-selected");
                    var Oe = f.items.eq(p);
                    V(Oe, "active"), Oe.attr("aria-selected", !0), C(Oe);
                  }
                }
              }),
              f.close.prop("tabIndex", 0),
              r(":focus").addClass("active-lightbox"),
              m.length === 0 &&
                (r("body")
                  .children()
                  .each(function () {
                    r(this).hasClass("w-lightbox-backdrop") ||
                      r(this).is("script") ||
                      (m.push({
                        node: r(this),
                        hidden: r(this).attr("aria-hidden"),
                        tabIndex: r(this).attr("tabIndex"),
                      }),
                      r(this).attr("aria-hidden", !0).attr("tabIndex", -1));
                  }),
                f.close.focus()),
              y
            );
          }
        }),
        (y.hide = function () {
          return (
            i(f.lightbox).add("opacity .3s").start({ opacity: 0 }).then(Q), y
          );
        }),
        (y.prev = function () {
          var p = ga(b - 1, l);
          p > -1 && y.show(p);
        }),
        (y.next = function () {
          var p = va(b + 1, l);
          p > -1 && y.show(p);
        });
      function w(p) {
        return function (v) {
          this === v.target && (v.stopPropagation(), v.preventDefault(), p());
        };
      }
      var A = w(y.prev),
        T = w(y.next),
        N = w(y.hide),
        L = function (p) {
          var v = r(this).index();
          p.preventDefault(), y.show(v);
        },
        F = function (p, v) {
          p.preventDefault(),
            v.direction === "left"
              ? y.next()
              : v.direction === "right" && y.prev();
        },
        k = function () {
          this.focus();
        };
      function q(p) {
        p.preventDefault();
      }
      function j(p) {
        var v = p.keyCode;
        v === 27 || K(v, "close")
          ? y.hide()
          : v === 37 || K(v, "left")
          ? y.prev()
          : v === 39 || K(v, "right")
          ? y.next()
          : K(v, "item") && r(":focus").click();
      }
      function K(p, v) {
        if (p !== 13 && p !== 32) return !1;
        var c = r(":focus").attr("class"),
          D = P(v).trim();
        return c.includes(D);
      }
      function Q() {
        f &&
          (f.strip.scrollLeft(0).empty(),
          te(f.html, "noscroll"),
          V(f.lightbox, "hide"),
          f.view && f.view.remove(),
          te(f.content, "group"),
          V(f.arrowLeft, "inactive"),
          V(f.arrowRight, "inactive"),
          (b = f.view = void 0),
          m.forEach(function (p) {
            var v = p.node;
            v &&
              (p.hidden
                ? v.attr("aria-hidden", p.hidden)
                : v.removeAttr("aria-hidden"),
              p.tabIndex
                ? v.attr("tabIndex", p.tabIndex)
                : v.removeAttr("tabIndex"));
          }),
          (m = []),
          r(".active-lightbox").removeClass("active-lightbox").focus());
      }
      function re(p, v) {
        var c = H("img", "img");
        return (
          c.one("load", function () {
            v(c);
          }),
          c.attr("src", p),
          c
        );
      }
      function z(p) {
        return function () {
          p.remove();
        };
      }
      function C(p) {
        var v = p.get(0),
          c = f.strip.get(0),
          D = v.offsetLeft,
          G = v.clientWidth,
          O = c.scrollLeft,
          Z = c.clientWidth,
          ue = c.scrollWidth - Z,
          oe;
        D < O
          ? (oe = Math.max(0, D + G - Z))
          : D + G > Z + O && (oe = Math.min(D, ue)),
          oe != null &&
            i(f.strip).add("scroll-left 500ms").start({ "scroll-left": oe });
      }
      function I(p, v, c) {
        (this.$element = p),
          (this.className = v),
          (this.delay = c || 200),
          this.hide();
      }
      (I.prototype.show = function () {
        var p = this;
        p.timeoutId ||
          (p.timeoutId = setTimeout(function () {
            p.$element.removeClass(p.className), delete p.timeoutId;
          }, p.delay));
      }),
        (I.prototype.hide = function () {
          var p = this;
          if (p.timeoutId) {
            clearTimeout(p.timeoutId), delete p.timeoutId;
            return;
          }
          p.$element.addClass(p.className);
        });
      function P(p, v) {
        return p.replace(u, (v ? " ." : " ") + a);
      }
      function W(p) {
        return P(p, !0);
      }
      function V(p, v) {
        return p.addClass(P(v));
      }
      function te(p, v) {
        return p.removeClass(P(v));
      }
      function ne(p, v, c) {
        return p.toggleClass(P(v), c);
      }
      function U(p, v) {
        return p.attr("aria-hidden", v).attr("tabIndex", v ? -1 : 0);
      }
      function H(p, v) {
        return V(r(t.createElement(v || "div")), p);
      }
      function g(p, v) {
        var c =
          '<svg xmlns="http://www.w3.org/2000/svg" width="' +
          p +
          '" height="' +
          v +
          '"/>';
        return "data:image/svg+xml;charset=utf-8," + encodeURI(c);
      }
      return (
        (function () {
          var p = e.navigator.userAgent,
            v = /(iPhone|iPad|iPod);[^OS]*OS (\d)/,
            c = p.match(v),
            D = p.indexOf("Android ") > -1 && p.indexOf("Chrome") === -1;
          if (!D && (!c || c[2] > 7)) return;
          var G = t.createElement("style");
          t.head.appendChild(G), e.addEventListener("resize", O, !0);
          function O() {
            var Z = e.innerHeight,
              ue = e.innerWidth,
              oe =
                ".w-lightbox-content, .w-lightbox-view, .w-lightbox-view:before {height:" +
                Z +
                "px}.w-lightbox-view {width:" +
                ue +
                "px}.w-lightbox-group, .w-lightbox-group .w-lightbox-view, .w-lightbox-group .w-lightbox-view:before {height:" +
                0.86 * Z +
                "px}.w-lightbox-image {max-width:" +
                ue +
                "px;max-height:" +
                Z +
                "px}.w-lightbox-group .w-lightbox-image {max-height:" +
                0.86 * Z +
                "px}.w-lightbox-strip {padding: 0 " +
                0.01 * Z +
                "px}.w-lightbox-item {width:" +
                0.1 * Z +
                "px;padding:" +
                0.02 * Z +
                "px " +
                0.01 * Z +
                "px}.w-lightbox-thumbnail {height:" +
                0.1 * Z +
                "px}@media (min-width: 768px) {.w-lightbox-content, .w-lightbox-view, .w-lightbox-view:before {height:" +
                0.96 * Z +
                "px}.w-lightbox-content {margin-top:" +
                0.02 * Z +
                "px}.w-lightbox-group, .w-lightbox-group .w-lightbox-view, .w-lightbox-group .w-lightbox-view:before {height:" +
                0.84 * Z +
                "px}.w-lightbox-image {max-width:" +
                0.96 * ue +
                "px;max-height:" +
                0.96 * Z +
                "px}.w-lightbox-group .w-lightbox-image {max-width:" +
                0.823 * ue +
                "px;max-height:" +
                0.84 * Z +
                "px}}";
            G.textContent = oe;
          }
          O();
        })(),
        y
      );
    }
    ha.define(
      "lightbox",
      (zv.exports = function (e) {
        var t = {},
          r = ha.env(),
          n = PF(window, document, e, r ? "#lightbox-mountpoint" : "body"),
          i = e(document),
          o,
          s,
          a = ".w-lightbox",
          u;
        t.ready = t.design = t.preview = l;
        function l() {
          (s = r && ha.env("design")),
            n.destroy(),
            (u = {}),
            (o = i.find(a)),
            o.webflowLightBox(),
            o.each(function () {
              Dr(e(this), "open lightbox"),
                e(this).attr("aria-haspopup", "dialog");
            });
        }
        jQuery.fn.extend({
          webflowLightBox: function () {
            var m = this;
            e.each(m, function (y, w) {
              var A = e.data(w, a);
              A ||
                (A = e.data(w, a, {
                  el: e(w),
                  mode: "images",
                  images: [],
                  embed: "",
                })),
                A.el.off(a),
                b(A),
                s
                  ? A.el.on("setting" + a, b.bind(null, A))
                  : A.el.on("click" + a, f(A)).on("click" + a, function (T) {
                      T.preventDefault();
                    });
            });
          },
        });
        function b(m) {
          var y = m.el.children(".w-json").html(),
            w,
            A;
          if (!y) {
            m.items = [];
            return;
          }
          try {
            y = JSON.parse(y);
          } catch (T) {
            console.error("Malformed lightbox JSON configuration.", T);
          }
          E(y),
            y.items.forEach(function (T) {
              T.$el = m.el;
            }),
            (w = y.group),
            w
              ? ((A = u[w]),
                A || (A = u[w] = []),
                (m.items = A),
                y.items.length &&
                  ((m.index = A.length), A.push.apply(A, y.items)))
              : ((m.items = y.items), (m.index = 0));
        }
        function f(m) {
          return function () {
            m.items.length && n(m.items, m.index || 0);
          };
        }
        function E(m) {
          m.images &&
            (m.images.forEach(function (y) {
              y.type = "image";
            }),
            (m.items = m.images)),
            m.embed && ((m.embed.type = "video"), (m.items = [m.embed])),
            m.groupId && (m.group = m.groupId);
        }
        return t;
      })
    );
  });
  var Yv = h((HX, jv) => {
    "use strict";
    var mt = Se(),
      NF = Lt(),
      Ae = {
        ARROW_LEFT: 37,
        ARROW_UP: 38,
        ARROW_RIGHT: 39,
        ARROW_DOWN: 40,
        ESCAPE: 27,
        SPACE: 32,
        ENTER: 13,
        HOME: 36,
        END: 35,
      };
    mt.define(
      "navbar",
      (jv.exports = function (e, t) {
        var r = {},
          n = e.tram,
          i = e(window),
          o = e(document),
          s = t.debounce,
          a,
          u,
          l,
          b,
          f = mt.env(),
          E = '<div class="w-nav-overlay" data-wf-ignore />',
          m = ".w-nav",
          y = "w--open",
          w = "w--nav-dropdown-open",
          A = "w--nav-dropdown-toggle-open",
          T = "w--nav-dropdown-list-open",
          N = "w--nav-link-open",
          L = NF.triggers,
          F = e();
        (r.ready = r.design = r.preview = k),
          (r.destroy = function () {
            (F = e()), q(), u && u.length && u.each(re);
          });
        function k() {
          (l = f && mt.env("design")),
            (b = mt.env("editor")),
            (a = e(document.body)),
            (u = o.find(m)),
            u.length && (u.each(Q), q(), j());
        }
        function q() {
          mt.resize.off(K);
        }
        function j() {
          mt.resize.on(K);
        }
        function K() {
          u.each(v);
        }
        function Q(_, B) {
          var ee = e(B),
            Y = e.data(B, m);
          Y ||
            (Y = e.data(B, m, {
              open: !1,
              el: ee,
              config: {},
              selectedIdx: -1,
            })),
            (Y.menu = ee.find(".w-nav-menu")),
            (Y.links = Y.menu.find(".w-nav-link")),
            (Y.dropdowns = Y.menu.find(".w-dropdown")),
            (Y.dropdownToggle = Y.menu.find(".w-dropdown-toggle")),
            (Y.dropdownList = Y.menu.find(".w-dropdown-list")),
            (Y.button = ee.find(".w-nav-button")),
            (Y.container = ee.find(".w-container")),
            (Y.overlayContainerId = "w-nav-overlay-" + _),
            (Y.outside = g(Y));
          var fe = ee.find(".w-nav-brand");
          fe &&
            fe.attr("href") === "/" &&
            fe.attr("aria-label") == null &&
            fe.attr("aria-label", "home"),
            Y.button.attr("style", "-webkit-user-select: text;"),
            Y.button.attr("aria-label") == null &&
              Y.button.attr("aria-label", "menu"),
            Y.button.attr("role", "button"),
            Y.button.attr("tabindex", "0"),
            Y.button.attr("aria-controls", Y.overlayContainerId),
            Y.button.attr("aria-haspopup", "menu"),
            Y.button.attr("aria-expanded", "false"),
            Y.el.off(m),
            Y.button.off(m),
            Y.menu.off(m),
            I(Y),
            l
              ? (z(Y), Y.el.on("setting" + m, P(Y)))
              : (C(Y),
                Y.button.on("click" + m, U(Y)),
                Y.menu.on("click" + m, "a", H(Y)),
                Y.button.on("keydown" + m, W(Y)),
                Y.el.on("keydown" + m, V(Y))),
            v(_, B);
        }
        function re(_, B) {
          var ee = e.data(B, m);
          ee && (z(ee), e.removeData(B, m));
        }
        function z(_) {
          _.overlay && (oe(_, !0), _.overlay.remove(), (_.overlay = null));
        }
        function C(_) {
          _.overlay ||
            ((_.overlay = e(E).appendTo(_.el)),
            _.overlay.attr("id", _.overlayContainerId),
            (_.parent = _.menu.parent()),
            oe(_, !0));
        }
        function I(_) {
          var B = {},
            ee = _.config || {},
            Y = (B.animation = _.el.attr("data-animation") || "default");
          (B.animOver = /^over/.test(Y)),
            (B.animDirect = /left$/.test(Y) ? -1 : 1),
            ee.animation !== Y && _.open && t.defer(ne, _),
            (B.easing = _.el.attr("data-easing") || "ease"),
            (B.easing2 = _.el.attr("data-easing2") || "ease");
          var fe = _.el.attr("data-duration");
          (B.duration = fe != null ? Number(fe) : 400),
            (B.docHeight = _.el.attr("data-doc-height")),
            (_.config = B);
        }
        function P(_) {
          return function (B, ee) {
            ee = ee || {};
            var Y = i.width();
            I(_),
              ee.open === !0 && Z(_, !0),
              ee.open === !1 && oe(_, !0),
              _.open &&
                t.defer(function () {
                  Y !== i.width() && ne(_);
                });
          };
        }
        function W(_) {
          return function (B) {
            switch (B.keyCode) {
              case Ae.SPACE:
              case Ae.ENTER:
                return U(_)(), B.preventDefault(), B.stopPropagation();
              case Ae.ESCAPE:
                return oe(_), B.preventDefault(), B.stopPropagation();
              case Ae.ARROW_RIGHT:
              case Ae.ARROW_DOWN:
              case Ae.HOME:
              case Ae.END:
                return _.open
                  ? (B.keyCode === Ae.END
                      ? (_.selectedIdx = _.links.length - 1)
                      : (_.selectedIdx = 0),
                    te(_),
                    B.preventDefault(),
                    B.stopPropagation())
                  : (B.preventDefault(), B.stopPropagation());
            }
          };
        }
        function V(_) {
          return function (B) {
            if (_.open)
              switch (
                ((_.selectedIdx = _.links.index(document.activeElement)),
                B.keyCode)
              ) {
                case Ae.HOME:
                case Ae.END:
                  return (
                    B.keyCode === Ae.END
                      ? (_.selectedIdx = _.links.length - 1)
                      : (_.selectedIdx = 0),
                    te(_),
                    B.preventDefault(),
                    B.stopPropagation()
                  );
                case Ae.ESCAPE:
                  return (
                    oe(_),
                    _.button.focus(),
                    B.preventDefault(),
                    B.stopPropagation()
                  );
                case Ae.ARROW_LEFT:
                case Ae.ARROW_UP:
                  return (
                    (_.selectedIdx = Math.max(-1, _.selectedIdx - 1)),
                    te(_),
                    B.preventDefault(),
                    B.stopPropagation()
                  );
                case Ae.ARROW_RIGHT:
                case Ae.ARROW_DOWN:
                  return (
                    (_.selectedIdx = Math.min(
                      _.links.length - 1,
                      _.selectedIdx + 1
                    )),
                    te(_),
                    B.preventDefault(),
                    B.stopPropagation()
                  );
              }
          };
        }
        function te(_) {
          if (_.links[_.selectedIdx]) {
            var B = _.links[_.selectedIdx];
            B.focus(), H(B);
          }
        }
        function ne(_) {
          _.open && (oe(_, !0), Z(_, !0));
        }
        function U(_) {
          return s(function () {
            _.open ? oe(_) : Z(_);
          });
        }
        function H(_) {
          return function (B) {
            var ee = e(this),
              Y = ee.attr("href");
            if (!mt.validClick(B.currentTarget)) {
              B.preventDefault();
              return;
            }
            Y && Y.indexOf("#") === 0 && _.open && oe(_);
          };
        }
        function g(_) {
          return (
            _.outside && o.off("click" + m, _.outside),
            function (B) {
              var ee = e(B.target);
              (b && ee.closest(".w-editor-bem-EditorOverlay").length) ||
                p(_, ee);
            }
          );
        }
        var p = s(function (_, B) {
          if (_.open) {
            var ee = B.closest(".w-nav-menu");
            _.menu.is(ee) || oe(_);
          }
        });
        function v(_, B) {
          var ee = e.data(B, m),
            Y = (ee.collapsed = ee.button.css("display") !== "none");
          if ((ee.open && !Y && !l && oe(ee, !0), ee.container.length)) {
            var fe = D(ee);
            ee.links.each(fe), ee.dropdowns.each(fe);
          }
          ee.open && ue(ee);
        }
        var c = "max-width";
        function D(_) {
          var B = _.container.css(c);
          return (
            B === "none" && (B = ""),
            function (ee, Y) {
              (Y = e(Y)), Y.css(c, ""), Y.css(c) === "none" && Y.css(c, B);
            }
          );
        }
        function G(_, B) {
          B.setAttribute("data-nav-menu-open", "");
        }
        function O(_, B) {
          B.removeAttribute("data-nav-menu-open");
        }
        function Z(_, B) {
          if (_.open) return;
          (_.open = !0),
            _.menu.each(G),
            _.links.addClass(N),
            _.dropdowns.addClass(w),
            _.dropdownToggle.addClass(A),
            _.dropdownList.addClass(T),
            _.button.addClass(y);
          var ee = _.config,
            Y = ee.animation;
          (Y === "none" || !n.support.transform || ee.duration <= 0) &&
            (B = !0);
          var fe = ue(_),
            we = _.menu.outerHeight(!0),
            Oe = _.menu.outerWidth(!0),
            d = _.el.height(),
            x = _.el[0];
          if (
            (v(0, x),
            L.intro(0, x),
            mt.redraw.up(),
            l || o.on("click" + m, _.outside),
            B)
          ) {
            S();
            return;
          }
          var R = "transform " + ee.duration + "ms " + ee.easing;
          if (
            (_.overlay &&
              ((F = _.menu.prev()), _.overlay.show().append(_.menu)),
            ee.animOver)
          ) {
            n(_.menu)
              .add(R)
              .set({ x: ee.animDirect * Oe, height: fe })
              .start({ x: 0 })
              .then(S),
              _.overlay && _.overlay.width(Oe);
            return;
          }
          var M = d + we;
          n(_.menu).add(R).set({ y: -M }).start({ y: 0 }).then(S);
          function S() {
            _.button.attr("aria-expanded", "true");
          }
        }
        function ue(_) {
          var B = _.config,
            ee = B.docHeight ? o.height() : a.height();
          return (
            B.animOver
              ? _.menu.height(ee)
              : _.el.css("position") !== "fixed" &&
                (ee -= _.el.outerHeight(!0)),
            _.overlay && _.overlay.height(ee),
            ee
          );
        }
        function oe(_, B) {
          if (!_.open) return;
          (_.open = !1), _.button.removeClass(y);
          var ee = _.config;
          if (
            ((ee.animation === "none" ||
              !n.support.transform ||
              ee.duration <= 0) &&
              (B = !0),
            L.outro(0, _.el[0]),
            o.off("click" + m, _.outside),
            B)
          ) {
            n(_.menu).stop(), x();
            return;
          }
          var Y = "transform " + ee.duration + "ms " + ee.easing2,
            fe = _.menu.outerHeight(!0),
            we = _.menu.outerWidth(!0),
            Oe = _.el.height();
          if (ee.animOver) {
            n(_.menu)
              .add(Y)
              .start({ x: we * ee.animDirect })
              .then(x);
            return;
          }
          var d = Oe + fe;
          n(_.menu).add(Y).start({ y: -d }).then(x);
          function x() {
            _.menu.height(""),
              n(_.menu).set({ x: 0, y: 0 }),
              _.menu.each(O),
              _.links.removeClass(N),
              _.dropdowns.removeClass(w),
              _.dropdownToggle.removeClass(A),
              _.dropdownList.removeClass(T),
              _.overlay &&
                _.overlay.children().length &&
                (F.length ? _.menu.insertAfter(F) : _.menu.prependTo(_.parent),
                _.overlay.attr("style", "").hide()),
              _.el.triggerHandler("w-close"),
              _.button.attr("aria-expanded", "false");
          }
        }
        return r;
      })
    );
  });
  var Zv = h((BX, $v) => {
    "use strict";
    var yt = Se(),
      DF = Lt(),
      ot = {
        ARROW_LEFT: 37,
        ARROW_UP: 38,
        ARROW_RIGHT: 39,
        ARROW_DOWN: 40,
        SPACE: 32,
        ENTER: 13,
        HOME: 36,
        END: 35,
      },
      Qv =
        'a[href], area[href], [role="button"], input, select, textarea, button, iframe, object, embed, *[tabindex], *[contenteditable]';
    yt.define(
      "slider",
      ($v.exports = function (e, t) {
        var r = {},
          n = e.tram,
          i = e(document),
          o,
          s,
          a = yt.env(),
          u = ".w-slider",
          l = '<div class="w-slider-dot" data-wf-ignore />',
          b =
            '<div aria-live="off" aria-atomic="true" class="w-slider-aria-label" data-wf-ignore />',
          f = "w-slider-force-show",
          E = DF.triggers,
          m,
          y = !1;
        (r.ready = function () {
          (s = yt.env("design")), w();
        }),
          (r.design = function () {
            (s = !0), setTimeout(w, 1e3);
          }),
          (r.preview = function () {
            (s = !1), w();
          }),
          (r.redraw = function () {
            (y = !0), w(), (y = !1);
          }),
          (r.destroy = A);
        function w() {
          (o = i.find(u)), o.length && (o.each(L), !m && (A(), T()));
        }
        function A() {
          yt.resize.off(N), yt.redraw.off(r.redraw);
        }
        function T() {
          yt.resize.on(N), yt.redraw.on(r.redraw);
        }
        function N() {
          o.filter(":visible").each(V);
        }
        function L(g, p) {
          var v = e(p),
            c = e.data(p, u);
          c ||
            (c = e.data(p, u, {
              index: 0,
              depth: 1,
              hasFocus: { keyboard: !1, mouse: !1 },
              el: v,
              config: {},
            })),
            (c.mask = v.children(".w-slider-mask")),
            (c.left = v.children(".w-slider-arrow-left")),
            (c.right = v.children(".w-slider-arrow-right")),
            (c.nav = v.children(".w-slider-nav")),
            (c.slides = c.mask.children(".w-slide")),
            c.slides.each(E.reset),
            y && (c.maskWidth = 0),
            v.attr("role") === void 0 && v.attr("role", "region"),
            v.attr("aria-label") === void 0 && v.attr("aria-label", "carousel");
          var D = c.mask.attr("id");
          if (
            (D || ((D = "w-slider-mask-" + g), c.mask.attr("id", D)),
            !s && !c.ariaLiveLabel && (c.ariaLiveLabel = e(b).appendTo(c.mask)),
            c.left.attr("role", "button"),
            c.left.attr("tabindex", "0"),
            c.left.attr("aria-controls", D),
            c.left.attr("aria-label") === void 0 &&
              c.left.attr("aria-label", "previous slide"),
            c.right.attr("role", "button"),
            c.right.attr("tabindex", "0"),
            c.right.attr("aria-controls", D),
            c.right.attr("aria-label") === void 0 &&
              c.right.attr("aria-label", "next slide"),
            !n.support.transform)
          ) {
            c.left.hide(), c.right.hide(), c.nav.hide(), (m = !0);
            return;
          }
          c.el.off(u),
            c.left.off(u),
            c.right.off(u),
            c.nav.off(u),
            F(c),
            s
              ? (c.el.on("setting" + u, I(c)), C(c), (c.hasTimer = !1))
              : (c.el.on("swipe" + u, I(c)),
                c.left.on("click" + u, K(c)),
                c.right.on("click" + u, Q(c)),
                c.left.on("keydown" + u, j(c, K)),
                c.right.on("keydown" + u, j(c, Q)),
                c.nav.on("keydown" + u, "> div", I(c)),
                c.config.autoplay &&
                  !c.hasTimer &&
                  ((c.hasTimer = !0), (c.timerCount = 1), z(c)),
                c.el.on("mouseenter" + u, q(c, !0, "mouse")),
                c.el.on("focusin" + u, q(c, !0, "keyboard")),
                c.el.on("mouseleave" + u, q(c, !1, "mouse")),
                c.el.on("focusout" + u, q(c, !1, "keyboard"))),
            c.nav.on("click" + u, "> div", I(c)),
            a ||
              c.mask
                .contents()
                .filter(function () {
                  return this.nodeType === 3;
                })
                .remove();
          var G = v.filter(":hidden");
          G.addClass(f);
          var O = v.parents(":hidden");
          O.addClass(f), y || V(g, p), G.removeClass(f), O.removeClass(f);
        }
        function F(g) {
          var p = {};
          (p.crossOver = 0),
            (p.animation = g.el.attr("data-animation") || "slide"),
            p.animation === "outin" &&
              ((p.animation = "cross"), (p.crossOver = 0.5)),
            (p.easing = g.el.attr("data-easing") || "ease");
          var v = g.el.attr("data-duration");
          if (
            ((p.duration = v != null ? parseInt(v, 10) : 500),
            k(g.el.attr("data-infinite")) && (p.infinite = !0),
            k(g.el.attr("data-disable-swipe")) && (p.disableSwipe = !0),
            k(g.el.attr("data-hide-arrows"))
              ? (p.hideArrows = !0)
              : g.config.hideArrows && (g.left.show(), g.right.show()),
            k(g.el.attr("data-autoplay")))
          ) {
            (p.autoplay = !0),
              (p.delay = parseInt(g.el.attr("data-delay"), 10) || 2e3),
              (p.timerMax = parseInt(g.el.attr("data-autoplay-limit"), 10));
            var c = "mousedown" + u + " touchstart" + u;
            s ||
              g.el.off(c).one(c, function () {
                C(g);
              });
          }
          var D = g.right.width();
          (p.edge = D ? D + 40 : 100), (g.config = p);
        }
        function k(g) {
          return g === "1" || g === "true";
        }
        function q(g, p, v) {
          return function (c) {
            if (p) g.hasFocus[v] = p;
            else if (
              e.contains(g.el.get(0), c.relatedTarget) ||
              ((g.hasFocus[v] = p),
              (g.hasFocus.mouse && v === "keyboard") ||
                (g.hasFocus.keyboard && v === "mouse"))
            )
              return;
            p
              ? (g.ariaLiveLabel.attr("aria-live", "polite"),
                g.hasTimer && C(g))
              : (g.ariaLiveLabel.attr("aria-live", "off"), g.hasTimer && z(g));
          };
        }
        function j(g, p) {
          return function (v) {
            switch (v.keyCode) {
              case ot.SPACE:
              case ot.ENTER:
                return p(g)(), v.preventDefault(), v.stopPropagation();
            }
          };
        }
        function K(g) {
          return function () {
            W(g, { index: g.index - 1, vector: -1 });
          };
        }
        function Q(g) {
          return function () {
            W(g, { index: g.index + 1, vector: 1 });
          };
        }
        function re(g, p) {
          var v = null;
          p === g.slides.length && (w(), te(g)),
            t.each(g.anchors, function (c, D) {
              e(c.els).each(function (G, O) {
                e(O).index() === p && (v = D);
              });
            }),
            v != null && W(g, { index: v, immediate: !0 });
        }
        function z(g) {
          C(g);
          var p = g.config,
            v = p.timerMax;
          (v && g.timerCount++ > v) ||
            (g.timerId = window.setTimeout(function () {
              g.timerId == null || s || (Q(g)(), z(g));
            }, p.delay));
        }
        function C(g) {
          window.clearTimeout(g.timerId), (g.timerId = null);
        }
        function I(g) {
          return function (p, v) {
            v = v || {};
            var c = g.config;
            if (s && p.type === "setting") {
              if (v.select === "prev") return K(g)();
              if (v.select === "next") return Q(g)();
              if ((F(g), te(g), v.select == null)) return;
              re(g, v.select);
              return;
            }
            if (p.type === "swipe")
              return c.disableSwipe || yt.env("editor")
                ? void 0
                : v.direction === "left"
                ? Q(g)()
                : v.direction === "right"
                ? K(g)()
                : void 0;
            if (g.nav.has(p.target).length) {
              var D = e(p.target).index();
              if (
                (p.type === "click" && W(g, { index: D }), p.type === "keydown")
              )
                switch (p.keyCode) {
                  case ot.ENTER:
                  case ot.SPACE: {
                    W(g, { index: D }), p.preventDefault();
                    break;
                  }
                  case ot.ARROW_LEFT:
                  case ot.ARROW_UP: {
                    P(g.nav, Math.max(D - 1, 0)), p.preventDefault();
                    break;
                  }
                  case ot.ARROW_RIGHT:
                  case ot.ARROW_DOWN: {
                    P(g.nav, Math.min(D + 1, g.pages)), p.preventDefault();
                    break;
                  }
                  case ot.HOME: {
                    P(g.nav, 0), p.preventDefault();
                    break;
                  }
                  case ot.END: {
                    P(g.nav, g.pages), p.preventDefault();
                    break;
                  }
                  default:
                    return;
                }
            }
          };
        }
        function P(g, p) {
          var v = g.children().eq(p).focus();
          g.children().not(v);
        }
        function W(g, p) {
          p = p || {};
          var v = g.config,
            c = g.anchors;
          g.previous = g.index;
          var D = p.index,
            G = {};
          D < 0
            ? ((D = c.length - 1),
              v.infinite &&
                ((G.x = -g.endX), (G.from = 0), (G.to = c[0].width)))
            : D >= c.length &&
              ((D = 0),
              v.infinite &&
                ((G.x = c[c.length - 1].width),
                (G.from = -c[c.length - 1].x),
                (G.to = G.from - G.x))),
            (g.index = D);
          var O = g.nav
            .children()
            .eq(D)
            .addClass("w-active")
            .attr("aria-pressed", "true")
            .attr("tabindex", "0");
          g.nav
            .children()
            .not(O)
            .removeClass("w-active")
            .attr("aria-pressed", "false")
            .attr("tabindex", "-1"),
            v.hideArrows &&
              (g.index === c.length - 1 ? g.right.hide() : g.right.show(),
              g.index === 0 ? g.left.hide() : g.left.show());
          var Z = g.offsetX || 0,
            ue = (g.offsetX = -c[g.index].x),
            oe = { x: ue, opacity: 1, visibility: "" },
            _ = e(c[g.index].els),
            B = e(c[g.previous] && c[g.previous].els),
            ee = g.slides.not(_),
            Y = v.animation,
            fe = v.easing,
            we = Math.round(v.duration),
            Oe = p.vector || (g.index > g.previous ? 1 : -1),
            d = "opacity " + we + "ms " + fe,
            x = "transform " + we + "ms " + fe;
          if (
            (_.find(Qv).removeAttr("tabindex"),
            _.removeAttr("aria-hidden"),
            _.find("*").removeAttr("aria-hidden"),
            ee.find(Qv).attr("tabindex", "-1"),
            ee.attr("aria-hidden", "true"),
            ee.find("*").attr("aria-hidden", "true"),
            s || (_.each(E.intro), ee.each(E.outro)),
            p.immediate && !y)
          ) {
            n(_).set(oe), S();
            return;
          }
          if (g.index === g.previous) return;
          if (
            (s || g.ariaLiveLabel.text(`Slide ${D + 1} of ${c.length}.`),
            Y === "cross")
          ) {
            var R = Math.round(we - we * v.crossOver),
              M = Math.round(we - R);
            (d = "opacity " + R + "ms " + fe),
              n(B).set({ visibility: "" }).add(d).start({ opacity: 0 }),
              n(_)
                .set({ visibility: "", x: ue, opacity: 0, zIndex: g.depth++ })
                .add(d)
                .wait(M)
                .then({ opacity: 1 })
                .then(S);
            return;
          }
          if (Y === "fade") {
            n(B).set({ visibility: "" }).stop(),
              n(_)
                .set({ visibility: "", x: ue, opacity: 0, zIndex: g.depth++ })
                .add(d)
                .start({ opacity: 1 })
                .then(S);
            return;
          }
          if (Y === "over") {
            (oe = { x: g.endX }),
              n(B).set({ visibility: "" }).stop(),
              n(_)
                .set({
                  visibility: "",
                  zIndex: g.depth++,
                  x: ue + c[g.index].width * Oe,
                })
                .add(x)
                .start({ x: ue })
                .then(S);
            return;
          }
          v.infinite && G.x
            ? (n(g.slides.not(B))
                .set({ visibility: "", x: G.x })
                .add(x)
                .start({ x: ue }),
              n(B).set({ visibility: "", x: G.from }).add(x).start({ x: G.to }),
              (g.shifted = B))
            : (v.infinite &&
                g.shifted &&
                (n(g.shifted).set({ visibility: "", x: Z }),
                (g.shifted = null)),
              n(g.slides).set({ visibility: "" }).add(x).start({ x: ue }));
          function S() {
            (_ = e(c[g.index].els)),
              (ee = g.slides.not(_)),
              Y !== "slide" && (oe.visibility = "hidden"),
              n(ee).set(oe);
          }
        }
        function V(g, p) {
          var v = e.data(p, u);
          if (v) {
            if (U(v)) return te(v);
            s && H(v) && te(v);
          }
        }
        function te(g) {
          var p = 1,
            v = 0,
            c = 0,
            D = 0,
            G = g.maskWidth,
            O = G - g.config.edge;
          O < 0 && (O = 0),
            (g.anchors = [{ els: [], x: 0, width: 0 }]),
            g.slides.each(function (ue, oe) {
              c - v > O &&
                (p++,
                (v += G),
                (g.anchors[p - 1] = { els: [], x: c, width: 0 })),
                (D = e(oe).outerWidth(!0)),
                (c += D),
                (g.anchors[p - 1].width += D),
                g.anchors[p - 1].els.push(oe);
              var _ = ue + 1 + " of " + g.slides.length;
              e(oe).attr("aria-label", _), e(oe).attr("role", "group");
            }),
            (g.endX = c),
            s && (g.pages = null),
            g.nav.length && g.pages !== p && ((g.pages = p), ne(g));
          var Z = g.index;
          Z >= p && (Z = p - 1), W(g, { immediate: !0, index: Z });
        }
        function ne(g) {
          var p = [],
            v,
            c = g.el.attr("data-nav-spacing");
          c && (c = parseFloat(c) + "px");
          for (var D = 0, G = g.pages; D < G; D++)
            (v = e(l)),
              v
                .attr("aria-label", "Show slide " + (D + 1) + " of " + G)
                .attr("aria-pressed", "false")
                .attr("role", "button")
                .attr("tabindex", "-1"),
              g.nav.hasClass("w-num") && v.text(D + 1),
              c != null && v.css({ "margin-left": c, "margin-right": c }),
              p.push(v);
          g.nav.empty().append(p);
        }
        function U(g) {
          var p = g.mask.width();
          return g.maskWidth !== p ? ((g.maskWidth = p), !0) : !1;
        }
        function H(g) {
          var p = 0;
          return (
            g.slides.each(function (v, c) {
              p += e(c).outerWidth(!0);
            }),
            g.slidesWidth !== p ? ((g.slidesWidth = p), !0) : !1
          );
        }
        return r;
      })
    );
  });
  var em = h((zX, Jv) => {
    "use strict";
    var Et = Se(),
      MF = Lt();
    Et.define(
      "tabs",
      (Jv.exports = function (e) {
        var t = {},
          r = e.tram,
          n = e(document),
          i,
          o,
          s = Et.env,
          a = s.safari,
          u = s(),
          l = "data-w-tab",
          b = "data-w-pane",
          f = ".w-tabs",
          E = "w--current",
          m = "w--tab-active",
          y = MF.triggers,
          w = !1;
        (t.ready = t.design = t.preview = A),
          (t.redraw = function () {
            (w = !0), A(), (w = !1);
          }),
          (t.destroy = function () {
            (i = n.find(f)), i.length && (i.each(L), T());
          });
        function A() {
          (o = u && Et.env("design")),
            (i = n.find(f)),
            i.length &&
              (i.each(F), Et.env("preview") && !w && i.each(L), T(), N());
        }
        function T() {
          Et.redraw.off(t.redraw);
        }
        function N() {
          Et.redraw.on(t.redraw);
        }
        function L(z, C) {
          var I = e.data(C, f);
          I &&
            (I.links && I.links.each(y.reset),
            I.panes && I.panes.each(y.reset));
        }
        function F(z, C) {
          var I = f.substr(1) + "-" + z,
            P = e(C),
            W = e.data(C, f);
          if (
            (W || (W = e.data(C, f, { el: P, config: {} })),
            (W.current = null),
            (W.tabIdentifier = I + "-" + l),
            (W.paneIdentifier = I + "-" + b),
            (W.menu = P.children(".w-tab-menu")),
            (W.links = W.menu.children(".w-tab-link")),
            (W.content = P.children(".w-tab-content")),
            (W.panes = W.content.children(".w-tab-pane")),
            W.el.off(f),
            W.links.off(f),
            W.menu.attr("role", "tablist"),
            W.links.attr("tabindex", "-1"),
            k(W),
            !o)
          ) {
            W.links.on("click" + f, j(W)), W.links.on("keydown" + f, K(W));
            var V = W.links.filter("." + E),
              te = V.attr(l);
            te && Q(W, { tab: te, immediate: !0 });
          }
        }
        function k(z) {
          var C = {};
          C.easing = z.el.attr("data-easing") || "ease";
          var I = parseInt(z.el.attr("data-duration-in"), 10);
          I = C.intro = I === I ? I : 0;
          var P = parseInt(z.el.attr("data-duration-out"), 10);
          (P = C.outro = P === P ? P : 0),
            (C.immediate = !I && !P),
            (z.config = C);
        }
        function q(z) {
          var C = z.current;
          return Array.prototype.findIndex.call(
            z.links,
            (I) => I.getAttribute(l) === C,
            null
          );
        }
        function j(z) {
          return function (C) {
            C.preventDefault();
            var I = C.currentTarget.getAttribute(l);
            I && Q(z, { tab: I });
          };
        }
        function K(z) {
          return function (C) {
            var I = q(z),
              P = C.key,
              W = {
                ArrowLeft: I - 1,
                ArrowUp: I - 1,
                ArrowRight: I + 1,
                ArrowDown: I + 1,
                End: z.links.length - 1,
                Home: 0,
              };
            if (P in W) {
              C.preventDefault();
              var V = W[P];
              V === -1 && (V = z.links.length - 1),
                V === z.links.length && (V = 0);
              var te = z.links[V],
                ne = te.getAttribute(l);
              ne && Q(z, { tab: ne });
            }
          };
        }
        function Q(z, C) {
          C = C || {};
          var I = z.config,
            P = I.easing,
            W = C.tab;
          if (W !== z.current) {
            z.current = W;
            var V;
            z.links.each(function (v, c) {
              var D = e(c);
              if (C.immediate || I.immediate) {
                var G = z.panes[v];
                c.id || (c.id = z.tabIdentifier + "-" + v),
                  G.id || (G.id = z.paneIdentifier + "-" + v),
                  (c.href = "#" + G.id),
                  c.setAttribute("role", "tab"),
                  c.setAttribute("aria-controls", G.id),
                  c.setAttribute("aria-selected", "false"),
                  G.setAttribute("role", "tabpanel"),
                  G.setAttribute("aria-labelledby", c.id);
              }
              c.getAttribute(l) === W
                ? ((V = c),
                  D.addClass(E)
                    .removeAttr("tabindex")
                    .attr({ "aria-selected": "true" })
                    .each(y.intro))
                : D.hasClass(E) &&
                  D.removeClass(E)
                    .attr({ tabindex: "-1", "aria-selected": "false" })
                    .each(y.outro);
            });
            var te = [],
              ne = [];
            z.panes.each(function (v, c) {
              var D = e(c);
              c.getAttribute(l) === W
                ? te.push(c)
                : D.hasClass(m) && ne.push(c);
            });
            var U = e(te),
              H = e(ne);
            if (C.immediate || I.immediate) {
              U.addClass(m).each(y.intro),
                H.removeClass(m),
                w || Et.redraw.up();
              return;
            } else {
              var g = window.scrollX,
                p = window.scrollY;
              V.focus(), window.scrollTo(g, p);
            }
            H.length && I.outro
              ? (H.each(y.outro),
                r(H)
                  .add("opacity " + I.outro + "ms " + P, { fallback: a })
                  .start({ opacity: 0 })
                  .then(() => re(I, H, U)))
              : re(I, H, U);
          }
        }
        function re(z, C, I) {
          if (
            (C.removeClass(m).css({
              opacity: "",
              transition: "",
              transform: "",
              width: "",
              height: "",
            }),
            I.addClass(m).each(y.intro),
            Et.redraw.up(),
            !z.intro)
          )
            return r(I).set({ opacity: 1 });
          r(I)
            .set({ opacity: 0 })
            .redraw()
            .add("opacity " + z.intro + "ms " + z.easing, { fallback: a })
            .start({ opacity: 1 });
        }
        return t;
      })
    );
  });
  ya();
  Ea();
  Pa();
  Da();
  Fa();
  Xa();
  Lt();
  Pv();
  Dv();
  Fv();
  kv();
  Gv();
  Hv();
  Kv();
  Yv();
  Zv();
  em();
})();
/*!
 * tram.js v0.8.2-global
 * Cross-browser CSS3 transitions in JavaScript
 * https://github.com/bkwld/tram
 * MIT License
 */
/*!
 * Webflow._ (aka) Underscore.js 1.6.0 (custom build)
 *
 * http://underscorejs.org
 * (c) 2009-2013 Jeremy Ashkenas, DocumentCloud and Investigative Reporters & Editors
 * Underscore may be freely distributed under the MIT license.
 * @license MIT
 */
/*! Bundled license information:

timm/lib/timm.js:
  (*!
   * Timm
   *
   * Immutability helpers with fast reads and acceptable writes.
   *
   * @copyright Guillermo Grau Panea 2016
   * @license MIT
   *)
*/
/**
 * ----------------------------------------------------------------------
 * Webflow: Interactions 2.0: Init
 */
Webflow.require("ix2").init({
  events: {
    "e-5": {
      id: "e-5",
      name: "",
      animationType: "custom",
      eventTypeId: "MOUSE_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-3",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-302",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        selector: ".faq_item-header",
        originalId:
          "64760069e93084646c9ee468|8023f8fd-0dc8-26a6-bd1b-dfb93ae58f84",
        appliesTo: "CLASS",
      },
      targets: [
        {
          selector: ".faq_item-header",
          originalId:
            "64760069e93084646c9ee468|8023f8fd-0dc8-26a6-bd1b-dfb93ae58f84",
          appliesTo: "CLASS",
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1667593479296,
    },
    "e-6": {
      id: "e-6",
      name: "",
      animationType: "custom",
      eventTypeId: "MOUSE_SECOND_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-4",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-301",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        selector: ".faq_item-header",
        originalId:
          "64760069e93084646c9ee468|8023f8fd-0dc8-26a6-bd1b-dfb93ae58f84",
        appliesTo: "CLASS",
      },
      targets: [
        {
          selector: ".faq_item-header",
          originalId:
            "64760069e93084646c9ee468|8023f8fd-0dc8-26a6-bd1b-dfb93ae58f84",
          appliesTo: "CLASS",
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1667593479296,
    },
    "e-9": {
      id: "e-9",
      name: "",
      animationType: "custom",
      eventTypeId: "NAVBAR_OPEN",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-5",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-587",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "f415e231-5a3d-91ab-5595-ffbf52cda58d",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "f415e231-5a3d-91ab-5595-ffbf52cda58d",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1643038058954,
    },
    "e-10": {
      id: "e-10",
      name: "",
      animationType: "custom",
      eventTypeId: "NAVBAR_CLOSE",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-6",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-1421",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "f415e231-5a3d-91ab-5595-ffbf52cda58d",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "f415e231-5a3d-91ab-5595-ffbf52cda58d",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1643038058955,
    },
    "e-11": {
      id: "e-11",
      name: "",
      animationType: "custom",
      eventTypeId: "DROPDOWN_OPEN",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-7",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-1196",
        },
      },
      mediaQueries: ["main"],
      target: {
        id: "f415e231-5a3d-91ab-5595-ffbf52cda595",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "f415e231-5a3d-91ab-5595-ffbf52cda595",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1643037750061,
    },
    "e-12": {
      id: "e-12",
      name: "",
      animationType: "custom",
      eventTypeId: "DROPDOWN_CLOSE",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-8",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-585",
        },
      },
      mediaQueries: ["main"],
      target: {
        id: "f415e231-5a3d-91ab-5595-ffbf52cda595",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "f415e231-5a3d-91ab-5595-ffbf52cda595",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1643037750062,
    },
    "e-13": {
      id: "e-13",
      name: "",
      animationType: "custom",
      eventTypeId: "DROPDOWN_OPEN",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-9",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-1474",
        },
      },
      mediaQueries: ["medium", "small", "tiny"],
      target: {
        id: "f415e231-5a3d-91ab-5595-ffbf52cda595",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "f415e231-5a3d-91ab-5595-ffbf52cda595",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1643041436969,
    },
    "e-14": {
      id: "e-14",
      name: "",
      animationType: "custom",
      eventTypeId: "DROPDOWN_CLOSE",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-10",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-1464",
        },
      },
      mediaQueries: ["medium", "small", "tiny"],
      target: {
        id: "f415e231-5a3d-91ab-5595-ffbf52cda595",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "f415e231-5a3d-91ab-5595-ffbf52cda595",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1643041436969,
    },
    "e-17": {
      id: "e-17",
      name: "",
      animationType: "preset",
      eventTypeId: "DROPDOWN_OPEN",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-7",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-18",
        },
      },
      mediaQueries: ["main"],
      target: {
        id: "f415e231-5a3d-91ab-5595-ffbf52cda5c9",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "f415e231-5a3d-91ab-5595-ffbf52cda5c9",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1677590040778,
    },
    "e-18": {
      id: "e-18",
      name: "",
      animationType: "preset",
      eventTypeId: "DROPDOWN_CLOSE",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-8",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-17",
        },
      },
      mediaQueries: ["main"],
      target: {
        id: "f415e231-5a3d-91ab-5595-ffbf52cda5c9",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "f415e231-5a3d-91ab-5595-ffbf52cda5c9",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1677590040778,
    },
    "e-19": {
      id: "e-19",
      name: "",
      animationType: "preset",
      eventTypeId: "DROPDOWN_OPEN",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-9",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-20",
        },
      },
      mediaQueries: ["medium", "small", "tiny"],
      target: {
        id: "f415e231-5a3d-91ab-5595-ffbf52cda5c9",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "f415e231-5a3d-91ab-5595-ffbf52cda5c9",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1677590040778,
    },
    "e-20": {
      id: "e-20",
      name: "",
      animationType: "preset",
      eventTypeId: "DROPDOWN_CLOSE",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-10",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-19",
        },
      },
      mediaQueries: ["medium", "small", "tiny"],
      target: {
        id: "f415e231-5a3d-91ab-5595-ffbf52cda5c9",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "f415e231-5a3d-91ab-5595-ffbf52cda5c9",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1677590040778,
    },
    "e-21": {
      id: "e-21",
      name: "",
      animationType: "preset",
      eventTypeId: "DROPDOWN_OPEN",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-9",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-22",
        },
      },
      mediaQueries: ["medium", "small", "tiny"],
      target: {
        id: "f415e231-5a3d-91ab-5595-ffbf52cda60c",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "f415e231-5a3d-91ab-5595-ffbf52cda60c",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1677590807350,
    },
    "e-22": {
      id: "e-22",
      name: "",
      animationType: "preset",
      eventTypeId: "DROPDOWN_CLOSE",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-10",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-21",
        },
      },
      mediaQueries: ["medium", "small", "tiny"],
      target: {
        id: "f415e231-5a3d-91ab-5595-ffbf52cda60c",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "f415e231-5a3d-91ab-5595-ffbf52cda60c",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1677590807350,
    },
    "e-23": {
      id: "e-23",
      name: "",
      animationType: "preset",
      eventTypeId: "DROPDOWN_OPEN",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-7",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-24",
        },
      },
      mediaQueries: ["main"],
      target: {
        id: "f415e231-5a3d-91ab-5595-ffbf52cda60c",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "f415e231-5a3d-91ab-5595-ffbf52cda60c",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1677590807350,
    },
    "e-24": {
      id: "e-24",
      name: "",
      animationType: "preset",
      eventTypeId: "DROPDOWN_CLOSE",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-8",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-23",
        },
      },
      mediaQueries: ["main"],
      target: {
        id: "f415e231-5a3d-91ab-5595-ffbf52cda60c",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "f415e231-5a3d-91ab-5595-ffbf52cda60c",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1677590807350,
    },
    "e-25": {
      id: "e-25",
      name: "",
      animationType: "preset",
      eventTypeId: "DROPDOWN_OPEN",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-11",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-26",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        selector: ".fs_selectcustom-_dropdown",
        originalId:
          "64760069e93084646c9ee46c|f4bcfd36-28ac-780c-72d3-d1c20e93c091",
        appliesTo: "CLASS",
      },
      targets: [
        {
          id: "64760069e93084646c9ee46c|f4bcfd36-28ac-780c-72d3-d1c20e93c091",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1664628527821,
    },
    "e-26": {
      id: "e-26",
      name: "",
      animationType: "preset",
      eventTypeId: "DROPDOWN_CLOSE",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-12",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-25",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        selector: ".fs_selectcustom-_dropdown",
        originalId:
          "64760069e93084646c9ee46c|f4bcfd36-28ac-780c-72d3-d1c20e93c091",
        appliesTo: "CLASS",
      },
      targets: [
        {
          id: "64760069e93084646c9ee46c|f4bcfd36-28ac-780c-72d3-d1c20e93c091",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1664628527821,
    },
    "e-45": {
      id: "e-45",
      name: "",
      animationType: "custom",
      eventTypeId: "SCROLLING_IN_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_CONTINUOUS_ACTION",
        config: { actionListId: "a-15", affectedElements: {}, duration: 0 },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "f6c89a84-f93b-d33c-2c1f-7b08b63e4241",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "f6c89a84-f93b-d33c-2c1f-7b08b63e4241",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: [
        {
          continuousParameterGroupId: "a-15-p",
          smoothing: 50,
          startsEntering: true,
          addStartOffset: false,
          addOffsetValue: 50,
          startsExiting: false,
          addEndOffset: false,
          endOffsetValue: 50,
        },
      ],
      createdOn: 1677654863570,
    },
    "e-56": {
      id: "e-56",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-57",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee564|133e7288-cc17-d6b0-2c19-c51287bff858",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee564|133e7288-cc17-d6b0-2c19-c51287bff858",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1677856548327,
    },
    "e-58": {
      id: "e-58",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-59",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee564|7c1d4234-61a0-2117-776d-c4a111f590eb",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee564|7c1d4234-61a0-2117-776d-c4a111f590eb",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1677856549294,
    },
    "e-63": {
      id: "e-63",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-64",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee4a7|8c464833-d728-6a33-e924-111208a18324",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee4a7|8c464833-d728-6a33-e924-111208a18324",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1677927923550,
    },
    "e-65": {
      id: "e-65",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-66",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee4a7|8c464833-d728-6a33-e924-111208a18334",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee4a7|8c464833-d728-6a33-e924-111208a18334",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1677927923550,
    },
    "e-68": {
      id: "e-68",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-69",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee533|9555c0b9-cd6b-c531-9992-a80cdcccce04",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee533|9555c0b9-cd6b-c531-9992-a80cdcccce04",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 25,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1677936906564,
    },
    "e-70": {
      id: "e-70",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-71",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee533|9555c0b9-cd6b-c531-9992-a80cdcccce14",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee533|9555c0b9-cd6b-c531-9992-a80cdcccce14",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 25,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1677936906564,
    },
    "e-72": {
      id: "e-72",
      name: "",
      animationType: "custom",
      eventTypeId: "SCROLLING_IN_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_CONTINUOUS_ACTION",
        config: { actionListId: "a-18", affectedElements: {}, duration: 0 },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee533|d04f988a-84d2-9a78-7df1-949837adc3ac",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee533|d04f988a-84d2-9a78-7df1-949837adc3ac",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: [
        {
          continuousParameterGroupId: "a-18-p",
          smoothing: 97,
          startsEntering: true,
          addStartOffset: false,
          addOffsetValue: 50,
          startsExiting: false,
          addEndOffset: false,
          endOffsetValue: 50,
        },
      ],
      createdOn: 1677946324396,
    },
    "e-75": {
      id: "e-75",
      name: "",
      animationType: "custom",
      eventTypeId: "MOUSE_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-19",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-76",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee512|55d856c1-8061-9a1d-7bf5-a56479e6114b",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee512|55d856c1-8061-9a1d-7bf5-a56479e6114b",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1678031068358,
    },
    "e-77": {
      id: "e-77",
      name: "",
      animationType: "preset",
      eventTypeId: "MOUSE_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-19",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-78",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee512|f0c44a5c-bada-2c59-0d21-1749e72679c6",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee512|f0c44a5c-bada-2c59-0d21-1749e72679c6",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1678031254645,
    },
    "e-79": {
      id: "e-79",
      name: "",
      animationType: "preset",
      eventTypeId: "MOUSE_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-19",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-80",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee512|97a25ce6-1643-b88c-f5f4-b813aaa0286b",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee512|97a25ce6-1643-b88c-f5f4-b813aaa0286b",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1678031255084,
    },
    "e-81": {
      id: "e-81",
      name: "",
      animationType: "custom",
      eventTypeId: "MOUSE_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-20",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-82",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee461|461b9b40-8cb4-b4da-0a96-86325a0974b8",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee461|461b9b40-8cb4-b4da-0a96-86325a0974b8",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1678111689677,
    },
    "e-83": {
      id: "e-83",
      name: "",
      animationType: "custom",
      eventTypeId: "MOUSE_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-21",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-84",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee461|45f941b6-2fc8-0f0e-dbff-23352aa44700",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee461|45f941b6-2fc8-0f0e-dbff-23352aa44700",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1678117240749,
    },
    "e-85": {
      id: "e-85",
      name: "",
      animationType: "custom",
      eventTypeId: "MOUSE_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-21",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-86",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee461|d01e312f-cb9b-cc38-701c-2b31a086a0c6",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee461|d01e312f-cb9b-cc38-701c-2b31a086a0c6",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1678202671074,
    },
    "e-98": {
      id: "e-98",
      name: "",
      animationType: "custom",
      eventTypeId: "MOUSE_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-19",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-99",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "f0913547-a8c6-00df-b9a4-3991796df1cc",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "f0913547-a8c6-00df-b9a4-3991796df1cc",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1678347035580,
    },
    "e-104": {
      id: "e-104",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-105",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee4c3|9555c0b9-cd6b-c531-9992-a80cdcccce04",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee4c3|9555c0b9-cd6b-c531-9992-a80cdcccce04",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 25,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1678359031494,
    },
    "e-108": {
      id: "e-108",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLLING_IN_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_CONTINUOUS_ACTION",
        config: { actionListId: "a-18", affectedElements: {}, duration: 0 },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee4c3|d04f988a-84d2-9a78-7df1-949837adc3ac",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee4c3|d04f988a-84d2-9a78-7df1-949837adc3ac",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: [
        {
          continuousParameterGroupId: "a-18-p",
          smoothing: 97,
          startsEntering: true,
          addStartOffset: false,
          addOffsetValue: 50,
          startsExiting: false,
          addEndOffset: false,
          endOffsetValue: 50,
        },
      ],
      createdOn: 1678359031494,
    },
    "e-109": {
      id: "e-109",
      name: "",
      animationType: "custom",
      eventTypeId: "SCROLLING_IN_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_CONTINUOUS_ACTION",
        config: { actionListId: "a-30", affectedElements: {}, duration: 0 },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "a51d3adc-c4b7-49bd-8d28-e95bdde99e44",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "a51d3adc-c4b7-49bd-8d28-e95bdde99e44",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: [
        {
          continuousParameterGroupId: "a-30-p",
          smoothing: 80,
          startsEntering: true,
          addStartOffset: false,
          addOffsetValue: 50,
          startsExiting: false,
          addEndOffset: false,
          endOffsetValue: 50,
        },
      ],
      createdOn: 1678366181988,
    },
    "e-113": {
      id: "e-113",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-114",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee45c|133e7288-cc17-d6b0-2c19-c51287bff858",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee45c|133e7288-cc17-d6b0-2c19-c51287bff858",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1678368040385,
    },
    "e-115": {
      id: "e-115",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-116",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee45c|7c1d4234-61a0-2117-776d-c4a111f590eb",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee45c|7c1d4234-61a0-2117-776d-c4a111f590eb",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1678368040385,
    },
    "e-135": {
      id: "e-135",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-28",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-136",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee511|bd50db17-278c-bd7f-0f1f-c27f18dafd4e",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee511|bd50db17-278c-bd7f-0f1f-c27f18dafd4e",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: true,
        playInReverse: false,
        scrollOffsetValue: 0,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1678424409835,
    },
    "e-137": {
      id: "e-137",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-29",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-138",
        },
      },
      mediaQueries: ["small", "tiny"],
      target: {
        id: "64760069e93084646c9ee511|bd50db17-278c-bd7f-0f1f-c27f18dafd4e",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee511|bd50db17-278c-bd7f-0f1f-c27f18dafd4e",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: true,
        playInReverse: false,
        scrollOffsetValue: 0,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1678424409835,
    },
    "e-157": {
      id: "e-157",
      name: "",
      animationType: "preset",
      eventTypeId: "MOUSE_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-21",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-158",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee468|6a74b3e9-7dc4-17c3-4740-c8945f14a6f6",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee468|6a74b3e9-7dc4-17c3-4740-c8945f14a6f6",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1678482275084,
    },
    "e-159": {
      id: "e-159",
      name: "",
      animationType: "preset",
      eventTypeId: "MOUSE_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-20",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-160",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee468|6a74b3e9-7dc4-17c3-4740-c8945f14a6fa",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee468|6a74b3e9-7dc4-17c3-4740-c8945f14a6fa",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1678482275084,
    },
    "e-161": {
      id: "e-161",
      name: "",
      animationType: "preset",
      eventTypeId: "MOUSE_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-21",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-162",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee468|6a74b3e9-7dc4-17c3-4740-c8945f14a71c",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee468|6a74b3e9-7dc4-17c3-4740-c8945f14a71c",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1678482275084,
    },
    "e-163": {
      id: "e-163",
      name: "",
      animationType: "preset",
      eventTypeId: "MOUSE_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-21",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-164",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee468|b9deeb92-d04b-16cc-f693-17f326cf7734",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee468|b9deeb92-d04b-16cc-f693-17f326cf7734",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1678523639793,
    },
    "e-165": {
      id: "e-165",
      name: "",
      animationType: "preset",
      eventTypeId: "MOUSE_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-20",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-166",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee468|b9deeb92-d04b-16cc-f693-17f326cf7738",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee468|b9deeb92-d04b-16cc-f693-17f326cf7738",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1678523639793,
    },
    "e-167": {
      id: "e-167",
      name: "",
      animationType: "preset",
      eventTypeId: "MOUSE_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-21",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-168",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee468|b9deeb92-d04b-16cc-f693-17f326cf775a",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee468|b9deeb92-d04b-16cc-f693-17f326cf775a",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1678523639793,
    },
    "e-171": {
      id: "e-171",
      name: "",
      animationType: "preset",
      eventTypeId: "MOUSE_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-21",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-172",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee4e4|480c2677-2d85-2064-4ad6-1079fb5d3c59",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee4e4|480c2677-2d85-2064-4ad6-1079fb5d3c59",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1678964055650,
    },
    "e-173": {
      id: "e-173",
      name: "",
      animationType: "preset",
      eventTypeId: "MOUSE_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-20",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-174",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee4e4|480c2677-2d85-2064-4ad6-1079fb5d3c5d",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee4e4|480c2677-2d85-2064-4ad6-1079fb5d3c5d",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1678964055650,
    },
    "e-175": {
      id: "e-175",
      name: "",
      animationType: "preset",
      eventTypeId: "MOUSE_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-21",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-176",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee4e4|480c2677-2d85-2064-4ad6-1079fb5d3c7f",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee4e4|480c2677-2d85-2064-4ad6-1079fb5d3c7f",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1678964055650,
    },
    "e-182": {
      id: "e-182",
      name: "",
      animationType: "preset",
      eventTypeId: "MOUSE_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-21",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-183",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee46f|b9890252-dd43-763c-8727-73d8e524d99b",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee46f|b9890252-dd43-763c-8727-73d8e524d99b",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1679302133728,
    },
    "e-184": {
      id: "e-184",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-29",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-185",
        },
      },
      mediaQueries: ["small", "tiny"],
      target: {
        id: "64760069e93084646c9ee517|10386bb0-a17b-9c87-f7e3-e5d811f08cdd",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee517|10386bb0-a17b-9c87-f7e3-e5d811f08cdd",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: true,
        playInReverse: false,
        scrollOffsetValue: 0,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1679427436341,
    },
    "e-186": {
      id: "e-186",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-28",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-187",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee517|10386bb0-a17b-9c87-f7e3-e5d811f08cdd",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee517|10386bb0-a17b-9c87-f7e3-e5d811f08cdd",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: true,
        playInReverse: false,
        scrollOffsetValue: 0,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1679427436341,
    },
    "e-192": {
      id: "e-192",
      name: "",
      animationType: "preset",
      eventTypeId: "MOUSE_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-21",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-193",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee470|3dd09f63-e9ef-cdfc-a042-a0f4f24a9ba8",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee470|3dd09f63-e9ef-cdfc-a042-a0f4f24a9ba8",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1679463740465,
    },
    "e-194": {
      id: "e-194",
      name: "",
      animationType: "preset",
      eventTypeId: "DROPDOWN_OPEN",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-31",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-195",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        selector: ".fs_selectcustom-1_dropdown",
        originalId:
          "64760069e93084646c9ee519|a65dd55a-3e8b-7370-9640-d02f36ac4d7e",
        appliesTo: "CLASS",
      },
      targets: [
        {
          id: "64760069e93084646c9ee519|a65dd55a-3e8b-7370-9640-d02f36ac4d7e",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1664628527821,
    },
    "e-195": {
      id: "e-195",
      name: "",
      animationType: "preset",
      eventTypeId: "DROPDOWN_CLOSE",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-32",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-194",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        selector: ".fs_selectcustom-1_dropdown",
        originalId:
          "64760069e93084646c9ee519|a65dd55a-3e8b-7370-9640-d02f36ac4d7e",
        appliesTo: "CLASS",
      },
      targets: [
        {
          id: "64760069e93084646c9ee519|a65dd55a-3e8b-7370-9640-d02f36ac4d7e",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1664628527821,
    },
    "e-196": {
      id: "e-196",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-197",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee515|133e7288-cc17-d6b0-2c19-c51287bff858",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee515|133e7288-cc17-d6b0-2c19-c51287bff858",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1679854623384,
    },
    "e-198": {
      id: "e-198",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-199",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee515|7c1d4234-61a0-2117-776d-c4a111f590eb",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee515|7c1d4234-61a0-2117-776d-c4a111f590eb",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1679854623384,
    },
    "e-200": {
      id: "e-200",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-201",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee4de|133e7288-cc17-d6b0-2c19-c51287bff858",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee4de|133e7288-cc17-d6b0-2c19-c51287bff858",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1679859194401,
    },
    "e-202": {
      id: "e-202",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-203",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee4de|7c1d4234-61a0-2117-776d-c4a111f590eb",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee4de|7c1d4234-61a0-2117-776d-c4a111f590eb",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1679859194401,
    },
    "e-204": {
      id: "e-204",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-205",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee4e2|133e7288-cc17-d6b0-2c19-c51287bff858",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee4e2|133e7288-cc17-d6b0-2c19-c51287bff858",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1679861834322,
    },
    "e-206": {
      id: "e-206",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-207",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee4e2|7c1d4234-61a0-2117-776d-c4a111f590eb",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee4e2|7c1d4234-61a0-2117-776d-c4a111f590eb",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1679861834322,
    },
    "e-208": {
      id: "e-208",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-209",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee4dc|133e7288-cc17-d6b0-2c19-c51287bff858",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee4dc|133e7288-cc17-d6b0-2c19-c51287bff858",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1679864237822,
    },
    "e-210": {
      id: "e-210",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-211",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee4dc|7c1d4234-61a0-2117-776d-c4a111f590eb",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee4dc|7c1d4234-61a0-2117-776d-c4a111f590eb",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1679864237822,
    },
    "e-212": {
      id: "e-212",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-213",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee4fa|133e7288-cc17-d6b0-2c19-c51287bff858",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee4fa|133e7288-cc17-d6b0-2c19-c51287bff858",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1679866844997,
    },
    "e-214": {
      id: "e-214",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-215",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee4fa|7c1d4234-61a0-2117-776d-c4a111f590eb",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee4fa|7c1d4234-61a0-2117-776d-c4a111f590eb",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1679866844997,
    },
    "e-216": {
      id: "e-216",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-217",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee564|a6e1c2db-5b6f-e2de-9eb3-af9adc8367c6",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee564|a6e1c2db-5b6f-e2de-9eb3-af9adc8367c6",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1680266624454,
    },
    "e-218": {
      id: "e-218",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-219",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee564|3f76cfdd-7326-195f-0a22-566301d1c29a",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee564|3f76cfdd-7326-195f-0a22-566301d1c29a",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1680266660550,
    },
    "e-220": {
      id: "e-220",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-221",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee564|1463562d-fe92-72ce-baf1-e39ec0bef760",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee564|1463562d-fe92-72ce-baf1-e39ec0bef760",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1680266669558,
    },
    "e-222": {
      id: "e-222",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-223",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee563|133e7288-cc17-d6b0-2c19-c51287bff858",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee563|133e7288-cc17-d6b0-2c19-c51287bff858",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1680269332164,
    },
    "e-224": {
      id: "e-224",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-225",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee563|7c1d4234-61a0-2117-776d-c4a111f590eb",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee563|7c1d4234-61a0-2117-776d-c4a111f590eb",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1680269332164,
    },
    "e-226": {
      id: "e-226",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-227",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee563|a6e1c2db-5b6f-e2de-9eb3-af9adc8367c6",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee563|a6e1c2db-5b6f-e2de-9eb3-af9adc8367c6",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1680269332164,
    },
    "e-230": {
      id: "e-230",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-231",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee563|1463562d-fe92-72ce-baf1-e39ec0bef760",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee563|1463562d-fe92-72ce-baf1-e39ec0bef760",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1680269332164,
    },
    "e-232": {
      id: "e-232",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-233",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee516|133e7288-cc17-d6b0-2c19-c51287bff858",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee516|133e7288-cc17-d6b0-2c19-c51287bff858",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1680521892966,
    },
    "e-234": {
      id: "e-234",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-235",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee516|7c1d4234-61a0-2117-776d-c4a111f590eb",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee516|7c1d4234-61a0-2117-776d-c4a111f590eb",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1680521892966,
    },
    "e-236": {
      id: "e-236",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-237",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee516|a6e1c2db-5b6f-e2de-9eb3-af9adc8367c6",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee516|a6e1c2db-5b6f-e2de-9eb3-af9adc8367c6",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1680521892966,
    },
    "e-238": {
      id: "e-238",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-239",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee516|1463562d-fe92-72ce-baf1-e39ec0bef760",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee516|1463562d-fe92-72ce-baf1-e39ec0bef760",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1680521892966,
    },
    "e-240": {
      id: "e-240",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-241",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee4c7|133e7288-cc17-d6b0-2c19-c51287bff858",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee4c7|133e7288-cc17-d6b0-2c19-c51287bff858",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1680526113828,
    },
    "e-242": {
      id: "e-242",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-243",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee4c7|7c1d4234-61a0-2117-776d-c4a111f590eb",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee4c7|7c1d4234-61a0-2117-776d-c4a111f590eb",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1680526113828,
    },
    "e-244": {
      id: "e-244",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-245",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee4c7|a6e1c2db-5b6f-e2de-9eb3-af9adc8367c6",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee4c7|a6e1c2db-5b6f-e2de-9eb3-af9adc8367c6",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1680526113828,
    },
    "e-246": {
      id: "e-246",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-247",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee4c7|1463562d-fe92-72ce-baf1-e39ec0bef760",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee4c7|1463562d-fe92-72ce-baf1-e39ec0bef760",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1680526113828,
    },
    "e-248": {
      id: "e-248",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-249",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee465|133e7288-cc17-d6b0-2c19-c51287bff858",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee465|133e7288-cc17-d6b0-2c19-c51287bff858",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1680528530191,
    },
    "e-250": {
      id: "e-250",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-251",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee465|7c1d4234-61a0-2117-776d-c4a111f590eb",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee465|7c1d4234-61a0-2117-776d-c4a111f590eb",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1680528530191,
    },
    "e-252": {
      id: "e-252",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-253",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee465|a6e1c2db-5b6f-e2de-9eb3-af9adc8367c6",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee465|a6e1c2db-5b6f-e2de-9eb3-af9adc8367c6",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1680528530191,
    },
    "e-254": {
      id: "e-254",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-255",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee465|1463562d-fe92-72ce-baf1-e39ec0bef760",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee465|1463562d-fe92-72ce-baf1-e39ec0bef760",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1680528530191,
    },
    "e-256": {
      id: "e-256",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-257",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee4dd|133e7288-cc17-d6b0-2c19-c51287bff858",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee4dd|133e7288-cc17-d6b0-2c19-c51287bff858",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1680532459367,
    },
    "e-258": {
      id: "e-258",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-259",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee4dd|7c1d4234-61a0-2117-776d-c4a111f590eb",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee4dd|7c1d4234-61a0-2117-776d-c4a111f590eb",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1680532459367,
    },
    "e-260": {
      id: "e-260",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-261",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee4dd|a6e1c2db-5b6f-e2de-9eb3-af9adc8367c6",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee4dd|a6e1c2db-5b6f-e2de-9eb3-af9adc8367c6",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1680532459367,
    },
    "e-262": {
      id: "e-262",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-263",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee4dd|1463562d-fe92-72ce-baf1-e39ec0bef760",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee4dd|1463562d-fe92-72ce-baf1-e39ec0bef760",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1680532459367,
    },
    "e-264": {
      id: "e-264",
      name: "",
      animationType: "custom",
      eventTypeId: "SCROLLING_IN_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_CONTINUOUS_ACTION",
        config: { actionListId: "a-33", affectedElements: {}, duration: 0 },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee45e|acca7305-a209-7fc9-e038-918fe036b8ca",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee45e|acca7305-a209-7fc9-e038-918fe036b8ca",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: [
        {
          continuousParameterGroupId: "a-33-p",
          smoothing: 50,
          startsEntering: true,
          addStartOffset: false,
          addOffsetValue: 50,
          startsExiting: false,
          addEndOffset: false,
          endOffsetValue: 50,
        },
      ],
      createdOn: 1680603323647,
    },
    "e-265": {
      id: "e-265",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-266",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee533|0b768a7f-5077-3b01-7bdb-323f115acbe7",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee533|0b768a7f-5077-3b01-7bdb-323f115acbe7",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 25,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1680688395219,
    },
    "e-267": {
      id: "e-267",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-268",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee533|f86dfb8b-5e3c-2dec-007e-4504bab35b56",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee533|f86dfb8b-5e3c-2dec-007e-4504bab35b56",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 25,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1680688395810,
    },
    "e-269": {
      id: "e-269",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-270",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee533|ead00fce-a6a6-9257-1fa7-172d422021e4",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee533|ead00fce-a6a6-9257-1fa7-172d422021e4",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 25,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1680688396243,
    },
    "e-271": {
      id: "e-271",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-272",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee533|35347cf5-b588-79d7-d003-7215717669ec",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee533|35347cf5-b588-79d7-d003-7215717669ec",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 25,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1680688396706,
    },
    "e-275": {
      id: "e-275",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-276",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee4c3|d2dc3854-79f4-2888-6e97-82550cbd8dd6",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee4c3|d2dc3854-79f4-2888-6e97-82550cbd8dd6",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 25,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1680698389522,
    },
    "e-277": {
      id: "e-277",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-278",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee4c3|e1881425-afa1-f819-4d01-e636d5449188",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee4c3|e1881425-afa1-f819-4d01-e636d5449188",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 25,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1680698389812,
    },
    "e-279": {
      id: "e-279",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-280",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee4c3|d6b60f20-f7dc-684c-9a93-9088a088fa95",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee4c3|d6b60f20-f7dc-684c-9a93-9088a088fa95",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 25,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1680698392707,
    },
    "e-281": {
      id: "e-281",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLLING_IN_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_CONTINUOUS_ACTION",
        config: { actionListId: "a-18", affectedElements: {}, duration: 0 },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee468|3fe388eb-0bb1-e854-1d99-fb435b0dbaea",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee468|3fe388eb-0bb1-e854-1d99-fb435b0dbaea",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: [
        {
          continuousParameterGroupId: "a-18-p",
          smoothing: 50,
          startsEntering: true,
          addStartOffset: false,
          addOffsetValue: 50,
          startsExiting: false,
          addEndOffset: false,
          endOffsetValue: 50,
        },
      ],
      createdOn: 1680848116536,
    },
    "e-282": {
      id: "e-282",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLLING_IN_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_CONTINUOUS_ACTION",
        config: { actionListId: "a-18", affectedElements: {}, duration: 0 },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee517|e45f34a7-b28d-fb19-b5c9-29fb06a0cb12",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee517|e45f34a7-b28d-fb19-b5c9-29fb06a0cb12",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: [
        {
          continuousParameterGroupId: "a-18-p",
          smoothing: 50,
          startsEntering: true,
          addStartOffset: false,
          addOffsetValue: 50,
          startsExiting: false,
          addEndOffset: false,
          endOffsetValue: 50,
        },
      ],
      createdOn: 1680864831192,
    },
    "e-283": {
      id: "e-283",
      name: "",
      animationType: "custom",
      eventTypeId: "DROPDOWN_OPEN",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-34",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-284",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "c1a4f76c-ec19-98de-c4bc-bdf0c0251ebf",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "c1a4f76c-ec19-98de-c4bc-bdf0c0251ebf",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1580325657627,
    },
    "e-284": {
      id: "e-284",
      name: "",
      animationType: "custom",
      eventTypeId: "DROPDOWN_CLOSE",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-35",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-283",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "c1a4f76c-ec19-98de-c4bc-bdf0c0251ebf",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "c1a4f76c-ec19-98de-c4bc-bdf0c0251ebf",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1580325657627,
    },
    "e-286": {
      id: "e-286",
      name: "",
      animationType: "custom",
      eventTypeId: "SCROLLING_IN_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_CONTINUOUS_ACTION",
        config: { actionListId: "a-37", affectedElements: {}, duration: 0 },
      },
      mediaQueries: ["main"],
      target: {
        id: "64760069e93084646c9ee51b|ecdde846-f09f-fb7f-c528-76a59361b807",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee51b|ecdde846-f09f-fb7f-c528-76a59361b807",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: [
        {
          continuousParameterGroupId: "a-37-p",
          smoothing: 50,
          startsEntering: false,
          addStartOffset: false,
          addOffsetValue: 50,
          startsExiting: false,
          addEndOffset: false,
          endOffsetValue: 50,
        },
      ],
      createdOn: 1683722644328,
    },
    "e-287": {
      id: "e-287",
      name: "",
      animationType: "custom",
      eventTypeId: "SCROLLING_IN_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_CONTINUOUS_ACTION",
        config: { actionListId: "a-38", affectedElements: {}, duration: 0 },
      },
      mediaQueries: ["medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee51b|ecdde846-f09f-fb7f-c528-76a59361b807",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee51b|ecdde846-f09f-fb7f-c528-76a59361b807",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: [
        {
          continuousParameterGroupId: "a-38-p",
          smoothing: 50,
          startsEntering: true,
          addStartOffset: false,
          addOffsetValue: 50,
          startsExiting: false,
          addEndOffset: false,
          endOffsetValue: 50,
        },
      ],
      createdOn: 1683723920535,
    },
    "e-289": {
      id: "e-289",
      name: "",
      animationType: "custom",
      eventTypeId: "SCROLLING_IN_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_CONTINUOUS_ACTION",
        config: { actionListId: "a-36", affectedElements: {}, duration: 0 },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee51b|285c0991-111d-d91f-e7b9-f463133d6823",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee51b|285c0991-111d-d91f-e7b9-f463133d6823",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: [
        {
          continuousParameterGroupId: "a-36-p",
          smoothing: 90,
          startsEntering: true,
          addStartOffset: false,
          addOffsetValue: 50,
          startsExiting: false,
          addEndOffset: false,
          endOffsetValue: 50,
        },
      ],
      createdOn: 1683819357095,
    },
    "e-290": {
      id: "e-290",
      name: "",
      animationType: "custom",
      eventTypeId: "SCROLLING_IN_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_CONTINUOUS_ACTION",
        config: { actionListId: "a-39", affectedElements: {}, duration: 0 },
      },
      mediaQueries: ["main", "medium", "small"],
      target: {
        id: "64760069e93084646c9ee51b|ae2dfbb3-17b8-a2e7-9caf-1b63dbc1654f",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee51b|ae2dfbb3-17b8-a2e7-9caf-1b63dbc1654f",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: [
        {
          continuousParameterGroupId: "a-39-p",
          smoothing: 50,
          startsEntering: true,
          addStartOffset: false,
          addOffsetValue: 50,
          startsExiting: false,
          addEndOffset: false,
          endOffsetValue: 50,
        },
      ],
      createdOn: 1683819640441,
    },
    "e-299": {
      id: "e-299",
      name: "",
      animationType: "custom",
      eventTypeId: "MOUSE_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-42",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-300",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        selector: ".awards_collection_accordion",
        originalId:
          "6523e220a69837062d397bcc|42dc9145-e4b8-962b-9fc2-edb154296f9a",
        appliesTo: "CLASS",
      },
      targets: [
        {
          selector: ".awards_collection_accordion",
          originalId:
            "6523e220a69837062d397bcc|42dc9145-e4b8-962b-9fc2-edb154296f9a",
          appliesTo: "CLASS",
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1697011532903,
    },
    "e-300": {
      id: "e-300",
      name: "",
      animationType: "custom",
      eventTypeId: "MOUSE_SECOND_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-43",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-299",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        selector: ".awards_collection_accordion",
        originalId:
          "6523e220a69837062d397bcc|42dc9145-e4b8-962b-9fc2-edb154296f9a",
        appliesTo: "CLASS",
      },
      targets: [
        {
          selector: ".awards_collection_accordion",
          originalId:
            "6523e220a69837062d397bcc|42dc9145-e4b8-962b-9fc2-edb154296f9a",
          appliesTo: "CLASS",
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1697011532905,
    },
    "e-301": {
      id: "e-301",
      name: "",
      animationType: "custom",
      eventTypeId: "MOUSE_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-3",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-302",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        selector: ".fs_accordion-faq_header-2",
        originalId:
          "64760069e93084646c9ee468|8023f8fd-0dc8-26a6-bd1b-dfb93ae58f84",
        appliesTo: "CLASS",
      },
      targets: [
        {
          selector: ".fs_accordion-faq_header-2",
          originalId:
            "64760069e93084646c9ee468|8023f8fd-0dc8-26a6-bd1b-dfb93ae58f84",
          appliesTo: "CLASS",
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1667593479296,
    },
    "e-302": {
      id: "e-302",
      name: "",
      animationType: "custom",
      eventTypeId: "MOUSE_SECOND_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-4",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-301",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        selector: ".fs_accordion-faq_header-2",
        originalId:
          "64760069e93084646c9ee468|8023f8fd-0dc8-26a6-bd1b-dfb93ae58f84",
        appliesTo: "CLASS",
      },
      targets: [
        {
          selector: ".fs_accordion-faq_header-2",
          originalId:
            "64760069e93084646c9ee468|8023f8fd-0dc8-26a6-bd1b-dfb93ae58f84",
          appliesTo: "CLASS",
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1667593479296,
    },
    "e-309": {
      id: "e-309",
      name: "",
      animationType: "custom",
      eventTypeId: "SCROLLING_IN_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_CONTINUOUS_ACTION",
        config: { actionListId: "a-46", affectedElements: {}, duration: 0 },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee471|c03e0674-7d88-2241-3d54-eea459227ccf",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee471|c03e0674-7d88-2241-3d54-eea459227ccf",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: [
        {
          continuousParameterGroupId: "a-46-p",
          smoothing: 75,
          startsEntering: true,
          addStartOffset: false,
          addOffsetValue: 50,
          startsExiting: false,
          addEndOffset: false,
          endOffsetValue: 50,
        },
      ],
      createdOn: 1718718804356,
    },
    "e-312": {
      id: "e-312",
      name: "",
      animationType: "custom",
      eventTypeId: "MOUSE_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-49",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-313",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee471|57158762-4c02-aa69-02cc-07b545e54f4b",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee471|57158762-4c02-aa69-02cc-07b545e54f4b",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1718725090903,
    },
    "e-314": {
      id: "e-314",
      name: "",
      animationType: "custom",
      eventTypeId: "MOUSE_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-49",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-315",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee471|fb0f80c3-6081-5dc5-c270-c74b98dfa875",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee471|fb0f80c3-6081-5dc5-c270-c74b98dfa875",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1718725126790,
    },
    "e-316": {
      id: "e-316",
      name: "",
      animationType: "custom",
      eventTypeId: "SCROLLING_IN_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_CONTINUOUS_ACTION",
        config: { actionListId: "a-50", affectedElements: {}, duration: 0 },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee471|e286383b-a269-97bc-3925-87057694f6db",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee471|e286383b-a269-97bc-3925-87057694f6db",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: [
        {
          continuousParameterGroupId: "a-50-p",
          smoothing: 25,
          startsEntering: true,
          addStartOffset: false,
          addOffsetValue: 50,
          startsExiting: false,
          addEndOffset: false,
          endOffsetValue: 50,
        },
      ],
      createdOn: 1718725918859,
    },
    "e-318": {
      id: "e-318",
      name: "",
      animationType: "custom",
      eventTypeId: "MOUSE_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-48",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-319",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee45f|332dd472-abd6-8450-ab1a-904d5bb3b402",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee45f|332dd472-abd6-8450-ab1a-904d5bb3b402",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719056595359,
    },
    "e-320": {
      id: "e-320",
      name: "",
      animationType: "preset",
      eventTypeId: "MOUSE_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-49",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-321",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee45f|dd77500e-afa0-5d8a-beee-747fd6cc8210",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee45f|dd77500e-afa0-5d8a-beee-747fd6cc8210",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719056605703,
    },
    "e-322": {
      id: "e-322",
      name: "",
      animationType: "preset",
      eventTypeId: "MOUSE_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-49",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-323",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee45f|dd77500e-afa0-5d8a-beee-747fd6cc8212",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee45f|dd77500e-afa0-5d8a-beee-747fd6cc8212",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719056605703,
    },
    "e-326": {
      id: "e-326",
      name: "",
      animationType: "preset",
      eventTypeId: "MOUSE_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-48",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-327",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee514|6a77452c-c797-dbf5-8c69-9497f2960ac0",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee514|6a77452c-c797-dbf5-8c69-9497f2960ac0",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719061208447,
    },
    "e-328": {
      id: "e-328",
      name: "",
      animationType: "preset",
      eventTypeId: "MOUSE_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-49",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-329",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee514|6a77452c-c797-dbf5-8c69-9497f2960b14",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee514|6a77452c-c797-dbf5-8c69-9497f2960b14",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719061208447,
    },
    "e-330": {
      id: "e-330",
      name: "",
      animationType: "preset",
      eventTypeId: "MOUSE_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-49",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-331",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee514|6a77452c-c797-dbf5-8c69-9497f2960b16",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee514|6a77452c-c797-dbf5-8c69-9497f2960b16",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719061208447,
    },
    "e-332": {
      id: "e-332",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-333",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee514|f8bc9148-4bee-885c-fea3-a757dae1951b",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee514|f8bc9148-4bee-885c-fea3-a757dae1951b",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719066464342,
    },
    "e-334": {
      id: "e-334",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-335",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee514|f8bc9148-4bee-885c-fea3-a757dae19527",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee514|f8bc9148-4bee-885c-fea3-a757dae19527",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719066464342,
    },
    "e-336": {
      id: "e-336",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-337",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee514|f8bc9148-4bee-885c-fea3-a757dae19533",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee514|f8bc9148-4bee-885c-fea3-a757dae19533",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719066464342,
    },
    "e-338": {
      id: "e-338",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-339",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee514|f8bc9148-4bee-885c-fea3-a757dae1953e",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee514|f8bc9148-4bee-885c-fea3-a757dae1953e",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719066464342,
    },
    "e-340": {
      id: "e-340",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-341",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee514|f8bc9148-4bee-885c-fea3-a757dae1954a",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee514|f8bc9148-4bee-885c-fea3-a757dae1954a",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719066464342,
    },
    "e-342": {
      id: "e-342",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-343",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee45f|f5c4e403-5b93-f438-12ae-aeb3ffde6dbd",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee45f|f5c4e403-5b93-f438-12ae-aeb3ffde6dbd",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719068294184,
    },
    "e-344": {
      id: "e-344",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-345",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee45f|f5c4e403-5b93-f438-12ae-aeb3ffde6dc7",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee45f|f5c4e403-5b93-f438-12ae-aeb3ffde6dc7",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719068294184,
    },
    "e-346": {
      id: "e-346",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-347",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee45f|f5c4e403-5b93-f438-12ae-aeb3ffde6dd1",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee45f|f5c4e403-5b93-f438-12ae-aeb3ffde6dd1",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719068294184,
    },
    "e-348": {
      id: "e-348",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-349",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee45f|f5c4e403-5b93-f438-12ae-aeb3ffde6ddc",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee45f|f5c4e403-5b93-f438-12ae-aeb3ffde6ddc",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719068294184,
    },
    "e-351": {
      id: "e-351",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLLING_IN_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_CONTINUOUS_ACTION",
        config: { actionListId: "a-47", affectedElements: {}, duration: 0 },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee404|aafcf66e-a7ca-f314-e692-21c0fa375041",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee404|aafcf66e-a7ca-f314-e692-21c0fa375041",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: [
        {
          continuousParameterGroupId: "a-47-p",
          smoothing: 75,
          startsEntering: true,
          addStartOffset: false,
          addOffsetValue: 50,
          startsExiting: false,
          addEndOffset: false,
          endOffsetValue: 50,
        },
      ],
      createdOn: 1719217630957,
    },
    "e-355": {
      id: "e-355",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLLING_IN_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_CONTINUOUS_ACTION",
        config: { actionListId: "a-47", affectedElements: {}, duration: 0 },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee45f|7249637a-1df8-cabb-48c4-33a3b5ef8785",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee45f|7249637a-1df8-cabb-48c4-33a3b5ef8785",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: [
        {
          continuousParameterGroupId: "a-47-p",
          smoothing: 75,
          startsEntering: true,
          addStartOffset: false,
          addOffsetValue: 50,
          startsExiting: false,
          addEndOffset: false,
          endOffsetValue: 50,
        },
      ],
      createdOn: 1719221798937,
    },
    "e-362": {
      id: "e-362",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-363",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee519|e34124e3-de39-ad8e-5cea-de99ade95b85",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee519|e34124e3-de39-ad8e-5cea-de99ade95b85",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719240412027,
    },
    "e-364": {
      id: "e-364",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-365",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee519|e34124e3-de39-ad8e-5cea-de99ade95b8f",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee519|e34124e3-de39-ad8e-5cea-de99ade95b8f",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719240412027,
    },
    "e-366": {
      id: "e-366",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-367",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee519|e34124e3-de39-ad8e-5cea-de99ade95b99",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee519|e34124e3-de39-ad8e-5cea-de99ade95b99",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719240412027,
    },
    "e-368": {
      id: "e-368",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-369",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee519|e34124e3-de39-ad8e-5cea-de99ade95ba4",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee519|e34124e3-de39-ad8e-5cea-de99ade95ba4",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719240412027,
    },
    "e-374": {
      id: "e-374",
      name: "",
      animationType: "custom",
      eventTypeId: "SCROLL_OUT_OF_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-58",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-376",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee519|6691e667-2d66-61ae-4af4-fb80dee54bed",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee519|6691e667-2d66-61ae-4af4-fb80dee54bed",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 50,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1656573991085,
    },
    "e-376": {
      id: "e-376",
      name: "",
      animationType: "custom",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-59",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-374",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee519|6691e667-2d66-61ae-4af4-fb80dee54bed",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee519|6691e667-2d66-61ae-4af4-fb80dee54bed",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 50,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1656573991075,
    },
    "e-382": {
      id: "e-382",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-52",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-383",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee519|ad4aad7d-460e-97d3-83c4-ab03ba645657",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee519|ad4aad7d-460e-97d3-83c4-ab03ba645657",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 50,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719240852012,
    },
    "e-383": {
      id: "e-383",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_OUT_OF_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-55",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-382",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee519|ad4aad7d-460e-97d3-83c4-ab03ba645657",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee519|ad4aad7d-460e-97d3-83c4-ab03ba645657",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 50,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719240852012,
    },
    "e-386": {
      id: "e-386",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-51",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-387",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee519|87d960a8-04a1-499a-5a45-814ab406d772",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee519|87d960a8-04a1-499a-5a45-814ab406d772",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 50,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719240853426,
    },
    "e-387": {
      id: "e-387",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_OUT_OF_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-60",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-386",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee519|87d960a8-04a1-499a-5a45-814ab406d772",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee519|87d960a8-04a1-499a-5a45-814ab406d772",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 50,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719240853426,
    },
    "e-390": {
      id: "e-390",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-53",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-391",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee519|e4ac4c99-2219-9dd6-f7a4-d96f95090701",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee519|e4ac4c99-2219-9dd6-f7a4-d96f95090701",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 50,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719240853898,
    },
    "e-391": {
      id: "e-391",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_OUT_OF_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-54",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-390",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee519|e4ac4c99-2219-9dd6-f7a4-d96f95090701",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee519|e4ac4c99-2219-9dd6-f7a4-d96f95090701",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 50,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719240853898,
    },
    "e-392": {
      id: "e-392",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-59",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-393",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee4c6|d5fd5641-35c2-2274-bf49-81a5397d2819",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee4c6|d5fd5641-35c2-2274-bf49-81a5397d2819",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 50,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719318174445,
    },
    "e-393": {
      id: "e-393",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_OUT_OF_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-58",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-392",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee4c6|d5fd5641-35c2-2274-bf49-81a5397d2819",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee4c6|d5fd5641-35c2-2274-bf49-81a5397d2819",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 50,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719318174445,
    },
    "e-394": {
      id: "e-394",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-53",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-395",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee4c6|d5fd5641-35c2-2274-bf49-81a5397d2826",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee4c6|d5fd5641-35c2-2274-bf49-81a5397d2826",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 50,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719318174445,
    },
    "e-395": {
      id: "e-395",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_OUT_OF_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-54",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-394",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee4c6|d5fd5641-35c2-2274-bf49-81a5397d2826",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee4c6|d5fd5641-35c2-2274-bf49-81a5397d2826",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 50,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719318174445,
    },
    "e-396": {
      id: "e-396",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-51",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-397",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee4c6|d5fd5641-35c2-2274-bf49-81a5397d2833",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee4c6|d5fd5641-35c2-2274-bf49-81a5397d2833",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 50,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719318174445,
    },
    "e-397": {
      id: "e-397",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_OUT_OF_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-60",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-396",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee4c6|d5fd5641-35c2-2274-bf49-81a5397d2833",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee4c6|d5fd5641-35c2-2274-bf49-81a5397d2833",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 50,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719318174445,
    },
    "e-398": {
      id: "e-398",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-52",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-399",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee4c6|d5fd5641-35c2-2274-bf49-81a5397d2840",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee4c6|d5fd5641-35c2-2274-bf49-81a5397d2840",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 50,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719318174445,
    },
    "e-399": {
      id: "e-399",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_OUT_OF_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-55",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-398",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee4c6|d5fd5641-35c2-2274-bf49-81a5397d2840",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee4c6|d5fd5641-35c2-2274-bf49-81a5397d2840",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 50,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719318174445,
    },
    "e-400": {
      id: "e-400",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-401",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee4c6|128fac5f-6cd2-373f-36a1-8c2916be1d09",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee4c6|128fac5f-6cd2-373f-36a1-8c2916be1d09",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719318471618,
    },
    "e-402": {
      id: "e-402",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-403",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee4c6|128fac5f-6cd2-373f-36a1-8c2916be1d13",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee4c6|128fac5f-6cd2-373f-36a1-8c2916be1d13",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719318471618,
    },
    "e-404": {
      id: "e-404",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-405",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee4c6|128fac5f-6cd2-373f-36a1-8c2916be1d1d",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee4c6|128fac5f-6cd2-373f-36a1-8c2916be1d1d",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719318471618,
    },
    "e-406": {
      id: "e-406",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-407",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee4c6|128fac5f-6cd2-373f-36a1-8c2916be1d28",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee4c6|128fac5f-6cd2-373f-36a1-8c2916be1d28",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719318471618,
    },
    "e-408": {
      id: "e-408",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-59",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-409",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee45f|51804ec6-9b79-8e34-d1c0-a362178b64b0",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee45f|51804ec6-9b79-8e34-d1c0-a362178b64b0",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 50,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719564996757,
    },
    "e-409": {
      id: "e-409",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_OUT_OF_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-58",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-408",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee45f|51804ec6-9b79-8e34-d1c0-a362178b64b0",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee45f|51804ec6-9b79-8e34-d1c0-a362178b64b0",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 50,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719564996757,
    },
    "e-410": {
      id: "e-410",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-53",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-411",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee45f|51804ec6-9b79-8e34-d1c0-a362178b64bd",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee45f|51804ec6-9b79-8e34-d1c0-a362178b64bd",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 50,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719564996757,
    },
    "e-411": {
      id: "e-411",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_OUT_OF_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-54",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-410",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee45f|51804ec6-9b79-8e34-d1c0-a362178b64bd",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee45f|51804ec6-9b79-8e34-d1c0-a362178b64bd",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 50,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719564996757,
    },
    "e-412": {
      id: "e-412",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-51",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-413",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee45f|51804ec6-9b79-8e34-d1c0-a362178b64ca",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee45f|51804ec6-9b79-8e34-d1c0-a362178b64ca",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 50,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719564996757,
    },
    "e-413": {
      id: "e-413",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_OUT_OF_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-60",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-412",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee45f|51804ec6-9b79-8e34-d1c0-a362178b64ca",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee45f|51804ec6-9b79-8e34-d1c0-a362178b64ca",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 50,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719564996757,
    },
    "e-414": {
      id: "e-414",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-52",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-415",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee45f|51804ec6-9b79-8e34-d1c0-a362178b64d7",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee45f|51804ec6-9b79-8e34-d1c0-a362178b64d7",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 50,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719564996757,
    },
    "e-415": {
      id: "e-415",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_OUT_OF_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-55",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-414",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee45f|51804ec6-9b79-8e34-d1c0-a362178b64d7",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee45f|51804ec6-9b79-8e34-d1c0-a362178b64d7",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 50,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719564996757,
    },
    "e-418": {
      id: "e-418",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-59",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-419",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee54b|d3427639-f2fb-9788-5096-bcb7daa75972",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee54b|d3427639-f2fb-9788-5096-bcb7daa75972",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 50,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719581827971,
    },
    "e-419": {
      id: "e-419",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_OUT_OF_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-58",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-418",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee54b|d3427639-f2fb-9788-5096-bcb7daa75972",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee54b|d3427639-f2fb-9788-5096-bcb7daa75972",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 50,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719581827971,
    },
    "e-420": {
      id: "e-420",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-53",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-421",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee54b|d3427639-f2fb-9788-5096-bcb7daa7597f",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee54b|d3427639-f2fb-9788-5096-bcb7daa7597f",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 50,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719581827971,
    },
    "e-421": {
      id: "e-421",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_OUT_OF_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-54",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-420",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee54b|d3427639-f2fb-9788-5096-bcb7daa7597f",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee54b|d3427639-f2fb-9788-5096-bcb7daa7597f",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 50,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719581827971,
    },
    "e-422": {
      id: "e-422",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-51",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-423",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee54b|d3427639-f2fb-9788-5096-bcb7daa7598c",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee54b|d3427639-f2fb-9788-5096-bcb7daa7598c",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 50,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719581827971,
    },
    "e-423": {
      id: "e-423",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_OUT_OF_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-60",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-422",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee54b|d3427639-f2fb-9788-5096-bcb7daa7598c",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee54b|d3427639-f2fb-9788-5096-bcb7daa7598c",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 50,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719581827971,
    },
    "e-424": {
      id: "e-424",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-52",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-425",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee54b|d3427639-f2fb-9788-5096-bcb7daa75999",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee54b|d3427639-f2fb-9788-5096-bcb7daa75999",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 50,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719581827971,
    },
    "e-425": {
      id: "e-425",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_OUT_OF_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-55",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-424",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee54b|d3427639-f2fb-9788-5096-bcb7daa75999",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee54b|d3427639-f2fb-9788-5096-bcb7daa75999",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 50,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719581827971,
    },
    "e-426": {
      id: "e-426",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-427",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee54b|d1d1b0da-9231-13c4-3b78-27aca4fc3fd7",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee54b|d1d1b0da-9231-13c4-3b78-27aca4fc3fd7",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719582014168,
    },
    "e-428": {
      id: "e-428",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-429",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee54b|d1d1b0da-9231-13c4-3b78-27aca4fc3fe1",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee54b|d1d1b0da-9231-13c4-3b78-27aca4fc3fe1",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719582014168,
    },
    "e-430": {
      id: "e-430",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-431",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee54b|d1d1b0da-9231-13c4-3b78-27aca4fc3feb",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee54b|d1d1b0da-9231-13c4-3b78-27aca4fc3feb",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719582014168,
    },
    "e-432": {
      id: "e-432",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-433",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee54b|d1d1b0da-9231-13c4-3b78-27aca4fc3ff6",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee54b|d1d1b0da-9231-13c4-3b78-27aca4fc3ff6",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719582014168,
    },
    "e-434": {
      id: "e-434",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-17",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-435",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee54b|56997078-1240-01f1-98d3-226bec2821d6",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee54b|56997078-1240-01f1-98d3-226bec2821d6",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 30,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719590820030,
    },
    "e-437": {
      id: "e-437",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-59",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-438",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee536|f649ff2d-8276-176c-8ace-03971ad7d2c2",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee536|f649ff2d-8276-176c-8ace-03971ad7d2c2",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 50,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719840411653,
    },
    "e-438": {
      id: "e-438",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_OUT_OF_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-58",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-437",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee536|f649ff2d-8276-176c-8ace-03971ad7d2c2",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee536|f649ff2d-8276-176c-8ace-03971ad7d2c2",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 50,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719840411653,
    },
    "e-439": {
      id: "e-439",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-53",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-440",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee536|f649ff2d-8276-176c-8ace-03971ad7d2cf",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee536|f649ff2d-8276-176c-8ace-03971ad7d2cf",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 50,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719840411653,
    },
    "e-440": {
      id: "e-440",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_OUT_OF_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-54",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-439",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee536|f649ff2d-8276-176c-8ace-03971ad7d2cf",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee536|f649ff2d-8276-176c-8ace-03971ad7d2cf",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 50,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719840411653,
    },
    "e-441": {
      id: "e-441",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-51",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-442",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee536|f649ff2d-8276-176c-8ace-03971ad7d2dc",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee536|f649ff2d-8276-176c-8ace-03971ad7d2dc",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 50,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719840411653,
    },
    "e-442": {
      id: "e-442",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_OUT_OF_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-60",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-441",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee536|f649ff2d-8276-176c-8ace-03971ad7d2dc",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee536|f649ff2d-8276-176c-8ace-03971ad7d2dc",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 50,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719840411653,
    },
    "e-443": {
      id: "e-443",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_INTO_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-52",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-444",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee536|f649ff2d-8276-176c-8ace-03971ad7d2e9",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee536|f649ff2d-8276-176c-8ace-03971ad7d2e9",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 50,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719840411653,
    },
    "e-444": {
      id: "e-444",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLL_OUT_OF_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-55",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-443",
        },
      },
      mediaQueries: ["main", "medium"],
      target: {
        id: "64760069e93084646c9ee536|f649ff2d-8276-176c-8ace-03971ad7d2e9",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee536|f649ff2d-8276-176c-8ace-03971ad7d2e9",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: 50,
        scrollOffsetUnit: "%",
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719840411653,
    },
    "e-445": {
      id: "e-445",
      name: "",
      animationType: "custom",
      eventTypeId: "MOUSE_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-13",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-446",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        selector: ".fs_accordion-service_header",
        originalId:
          "64760069e93084646c9ee45f|332dd472-abd6-8450-ab1a-904d5bb3b2cf",
        appliesTo: "CLASS",
      },
      targets: [
        {
          selector: ".fs_accordion-service_header",
          originalId:
            "64760069e93084646c9ee45f|332dd472-abd6-8450-ab1a-904d5bb3b2cf",
          appliesTo: "CLASS",
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719849120811,
    },
    "e-446": {
      id: "e-446",
      name: "",
      animationType: "custom",
      eventTypeId: "MOUSE_SECOND_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-14",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-445",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        selector: ".fs_accordion-service_header",
        originalId:
          "64760069e93084646c9ee45f|332dd472-abd6-8450-ab1a-904d5bb3b2cf",
        appliesTo: "CLASS",
      },
      targets: [
        {
          selector: ".fs_accordion-service_header",
          originalId:
            "64760069e93084646c9ee45f|332dd472-abd6-8450-ab1a-904d5bb3b2cf",
          appliesTo: "CLASS",
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719849120814,
    },
    "e-455": {
      id: "e-455",
      name: "",
      animationType: "preset",
      eventTypeId: "MOUSE_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-61",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-456",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee46c|cca0e417-e813-9a01-9224-132949370635",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee46c|cca0e417-e813-9a01-9224-132949370635",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719995623970,
    },
    "e-456": {
      id: "e-456",
      name: "",
      animationType: "preset",
      eventTypeId: "MOUSE_SECOND_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-62",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-455",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee46c|cca0e417-e813-9a01-9224-132949370635",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee46c|cca0e417-e813-9a01-9224-132949370635",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719995623970,
    },
    "e-457": {
      id: "e-457",
      name: "",
      animationType: "preset",
      eventTypeId: "MOUSE_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-61",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-458",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee46c|cca0e417-e813-9a01-9224-132949370663",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee46c|cca0e417-e813-9a01-9224-132949370663",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719995623970,
    },
    "e-458": {
      id: "e-458",
      name: "",
      animationType: "preset",
      eventTypeId: "MOUSE_SECOND_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-62",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-457",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee46c|cca0e417-e813-9a01-9224-132949370663",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee46c|cca0e417-e813-9a01-9224-132949370663",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719995623970,
    },
    "e-459": {
      id: "e-459",
      name: "",
      animationType: "preset",
      eventTypeId: "MOUSE_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-61",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-460",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee46c|cca0e417-e813-9a01-9224-132949370691",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee46c|cca0e417-e813-9a01-9224-132949370691",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719995623970,
    },
    "e-460": {
      id: "e-460",
      name: "",
      animationType: "preset",
      eventTypeId: "MOUSE_SECOND_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-62",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-459",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee46c|cca0e417-e813-9a01-9224-132949370691",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee46c|cca0e417-e813-9a01-9224-132949370691",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719995623970,
    },
    "e-461": {
      id: "e-461",
      name: "",
      animationType: "preset",
      eventTypeId: "MOUSE_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-61",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-462",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee46c|cca0e417-e813-9a01-9224-1329493706bf",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee46c|cca0e417-e813-9a01-9224-1329493706bf",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719995623970,
    },
    "e-462": {
      id: "e-462",
      name: "",
      animationType: "preset",
      eventTypeId: "MOUSE_SECOND_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-62",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-461",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee46c|cca0e417-e813-9a01-9224-1329493706bf",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee46c|cca0e417-e813-9a01-9224-1329493706bf",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1719995623970,
    },
    "e-463": {
      id: "e-463",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLLING_IN_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_CONTINUOUS_ACTION",
        config: { actionListId: "a-47", affectedElements: {}, duration: 0 },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee46c|cca0e417-e813-9a01-9224-1329493706ef",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee46c|cca0e417-e813-9a01-9224-1329493706ef",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: [
        {
          continuousParameterGroupId: "a-47-p",
          smoothing: 75,
          startsEntering: true,
          addStartOffset: false,
          addOffsetValue: 50,
          startsExiting: false,
          addEndOffset: false,
          endOffsetValue: 50,
        },
      ],
      createdOn: 1719995623970,
    },
    "e-464": {
      id: "e-464",
      name: "",
      animationType: "preset",
      eventTypeId: "SCROLLING_IN_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_CONTINUOUS_ACTION",
        config: { actionListId: "a-47", affectedElements: {}, duration: 0 },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee514|9b87a89d-3a37-74c3-ec69-aec9b053a6cb",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee514|9b87a89d-3a37-74c3-ec69-aec9b053a6cb",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: [
        {
          continuousParameterGroupId: "a-47-p",
          smoothing: 75,
          startsEntering: true,
          addStartOffset: false,
          addOffsetValue: 50,
          startsExiting: false,
          addEndOffset: false,
          endOffsetValue: 50,
        },
      ],
      createdOn: 1720003844512,
    },
    "e-465": {
      id: "e-465",
      name: "",
      animationType: "custom",
      eventTypeId: "SCROLLING_IN_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_CONTINUOUS_ACTION",
        config: { actionListId: "a-46", affectedElements: {}, duration: 0 },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee466|b265947c-4baf-fcb6-cadc-79effd9d8347",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee466|b265947c-4baf-fcb6-cadc-79effd9d8347",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: [
        {
          continuousParameterGroupId: "a-46-p",
          smoothing: 75,
          startsEntering: true,
          addStartOffset: false,
          addOffsetValue: 50,
          startsExiting: false,
          addEndOffset: false,
          endOffsetValue: 50,
        },
      ],
      createdOn: 1720704355200,
    },
    "e-466": {
      id: "e-466",
      name: "",
      animationType: "custom",
      eventTypeId: "SCROLLING_IN_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_CONTINUOUS_ACTION",
        config: { actionListId: "a-46", affectedElements: {}, duration: 0 },
      },
      mediaQueries: ["main"],
      target: {
        id: "64760069e93084646c9ee404|aafcf66e-a7ca-f314-e692-21c0fa374fe6",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee404|aafcf66e-a7ca-f314-e692-21c0fa374fe6",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: [
        {
          continuousParameterGroupId: "a-46-p",
          smoothing: 75,
          startsEntering: true,
          addStartOffset: false,
          addOffsetValue: 50,
          startsExiting: false,
          addEndOffset: false,
          endOffsetValue: 50,
        },
      ],
      createdOn: 1721822356708,
    },
    "e-467": {
      id: "e-467",
      name: "",
      animationType: "custom",
      eventTypeId: "MOUSE_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-48",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-468",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee471|ccd43fb4-2c61-e5a7-312a-6d74db62b6af",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee471|ccd43fb4-2c61-e5a7-312a-6d74db62b6af",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1721910441917,
    },
    "e-470": {
      id: "e-470",
      name: "",
      animationType: "custom",
      eventTypeId: "MOUSE_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-63",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-471",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee46e|05f432af-3c73-726d-480c-b510769b920e",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee46e|05f432af-3c73-726d-480c-b510769b920e",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1721983835920,
    },
    "e-471": {
      id: "e-471",
      name: "",
      animationType: "custom",
      eventTypeId: "MOUSE_SECOND_CLICK",
      action: {
        id: "",
        actionTypeId: "GENERAL_START_ACTION",
        config: {
          delay: 0,
          easing: "",
          duration: 0,
          actionListId: "a-64",
          affectedElements: {},
          playInReverse: false,
          autoStopEventId: "e-470",
        },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee46e|05f432af-3c73-726d-480c-b510769b920e",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee46e|05f432af-3c73-726d-480c-b510769b920e",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: {
        loop: false,
        playInReverse: false,
        scrollOffsetValue: null,
        scrollOffsetUnit: null,
        delay: null,
        direction: null,
        effectIn: null,
      },
      createdOn: 1721983835921,
    },
    "e-472": {
      id: "e-472",
      name: "",
      animationType: "custom",
      eventTypeId: "SCROLLING_IN_VIEW",
      action: {
        id: "",
        actionTypeId: "GENERAL_CONTINUOUS_ACTION",
        config: { actionListId: "a-65", affectedElements: {}, duration: 0 },
      },
      mediaQueries: ["main", "medium", "small", "tiny"],
      target: {
        id: "64760069e93084646c9ee46e|99059352-6b13-02e4-e0fd-cc222b5de40a",
        appliesTo: "ELEMENT",
        styleBlockIds: [],
      },
      targets: [
        {
          id: "64760069e93084646c9ee46e|99059352-6b13-02e4-e0fd-cc222b5de40a",
          appliesTo: "ELEMENT",
          styleBlockIds: [],
        },
      ],
      config: [
        {
          continuousParameterGroupId: "a-65-p",
          smoothing: 75,
          startsEntering: false,
          addStartOffset: false,
          addOffsetValue: 50,
          startsExiting: false,
          addEndOffset: true,
          endOffsetValue: 5,
        },
      ],
      createdOn: 1721983982214,
    },
  },
  actionLists: {
    "a-3": {
      id: "a-3",
      title: "Accordion FAQ [Content open]",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-3-n",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  useEventTarget: "SIBLINGS",
                  selector: ".faq_item-content",
                  selectorGuids: ["4a3adfad-95e8-42b9-1049-0c2ebb1e8a34"],
                },
                widthValue: 100,
                heightValue: 0,
                widthUnit: "%",
                heightUnit: "rem",
                locked: false,
              },
            },
            {
              id: "a-3-n-2",
              actionTypeId: "GENERAL_DISPLAY",
              config: {
                delay: 0,
                easing: "",
                duration: 0,
                target: {
                  useEventTarget: "SIBLINGS",
                  selector: ".faq_item-content",
                  selectorGuids: ["4a3adfad-95e8-42b9-1049-0c2ebb1e8a34"],
                },
                value: "none",
              },
            },
          ],
        },
        {
          actionItems: [
            {
              id: "a-3-n-3",
              actionTypeId: "GENERAL_DISPLAY",
              config: {
                delay: 0,
                easing: "",
                duration: 0,
                target: {
                  useEventTarget: "SIBLINGS",
                  selector: ".faq_item-content",
                  selectorGuids: ["4a3adfad-95e8-42b9-1049-0c2ebb1e8a34"],
                },
                value: "block",
              },
            },
          ],
        },
        {
          actionItems: [
            {
              id: "a-3-n-4",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 0,
                easing: "",
                duration: 200,
                target: {
                  useEventTarget: "SIBLINGS",
                  selector: ".faq_item-content",
                  selectorGuids: ["4a3adfad-95e8-42b9-1049-0c2ebb1e8a34"],
                },
                widthValue: 100,
                widthUnit: "%",
                heightUnit: "AUTO",
                locked: false,
              },
            },
            {
              id: "a-3-n-5",
              actionTypeId: "TRANSFORM_ROTATE",
              config: {
                delay: 0,
                easing: "",
                duration: 200,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".faq_item-icon",
                  selectorGuids: ["4a3adfad-95e8-42b9-1049-0c2ebb1e8a35"],
                },
                zValue: 45,
                xUnit: "DEG",
                yUnit: "DEG",
                zUnit: "deg",
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: true,
      createdOn: 1663934233644,
    },
    "a-4": {
      id: "a-4",
      title: "Accordion FAQ [Content close]",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-4-n",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 0,
                easing: "",
                duration: 200,
                target: {
                  useEventTarget: "SIBLINGS",
                  selector: ".faq_item-content",
                  selectorGuids: ["4a3adfad-95e8-42b9-1049-0c2ebb1e8a34"],
                },
                widthValue: 100,
                heightValue: 0,
                widthUnit: "%",
                heightUnit: "px",
                locked: false,
              },
            },
            {
              id: "a-4-n-2",
              actionTypeId: "TRANSFORM_ROTATE",
              config: {
                delay: 0,
                easing: "",
                duration: 200,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".faq_item-icon",
                  selectorGuids: ["4a3adfad-95e8-42b9-1049-0c2ebb1e8a35"],
                },
                zValue: 0,
                xUnit: "DEG",
                yUnit: "DEG",
                zUnit: "deg",
              },
            },
          ],
        },
        {
          actionItems: [
            {
              id: "a-4-n-3",
              actionTypeId: "GENERAL_DISPLAY",
              config: {
                delay: 0,
                easing: "",
                duration: 0,
                target: {
                  useEventTarget: "SIBLINGS",
                  selector: ".faq_item-content",
                  selectorGuids: ["4a3adfad-95e8-42b9-1049-0c2ebb1e8a34"],
                },
                value: "none",
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: false,
      createdOn: 1663934233644,
    },
    "a-5": {
      id: "a-5",
      title: "Navbar menu [Open]",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-5-n",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 0,
                easing: "inOutQuint",
                duration: 200,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".menu-icon_line-middle",
                  selectorGuids: ["6c9f00f3-974b-35ac-c02f-24c425255a0f"],
                },
                widthValue: 0,
                widthUnit: "px",
                heightUnit: "PX",
                locked: false,
              },
            },
            {
              id: "a-5-n-2",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 0,
                easing: "inOutQuint",
                duration: 400,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".menu-icon_line-bottom",
                  selectorGuids: ["6c9f00f3-974b-35ac-c02f-24c425255a02"],
                },
                yValue: -8,
                xUnit: "PX",
                yUnit: "px",
                zUnit: "PX",
              },
            },
            {
              id: "a-5-n-3",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 0,
                easing: "inOutQuint",
                duration: 400,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".menu-icon_line-top",
                  selectorGuids: ["6c9f00f3-974b-35ac-c02f-24c4252559ff"],
                },
                yValue: 8,
                xUnit: "PX",
                yUnit: "px",
                zUnit: "PX",
              },
            },
            {
              id: "a-5-n-4",
              actionTypeId: "TRANSFORM_ROTATE",
              config: {
                delay: 0,
                easing: "inOutQuint",
                duration: 600,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".menu-icon_line-top",
                  selectorGuids: ["6c9f00f3-974b-35ac-c02f-24c4252559ff"],
                },
                zValue: -45,
                xUnit: "DEG",
                yUnit: "DEG",
                zUnit: "deg",
              },
            },
            {
              id: "a-5-n-5",
              actionTypeId: "TRANSFORM_ROTATE",
              config: {
                delay: 0,
                easing: "inOutQuint",
                duration: 600,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".menu-icon_line-bottom",
                  selectorGuids: ["6c9f00f3-974b-35ac-c02f-24c425255a02"],
                },
                zValue: 45,
                xUnit: "DEG",
                yUnit: "DEG",
                zUnit: "deg",
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: false,
      createdOn: 1626168378054,
    },
    "a-6": {
      id: "a-6",
      title: "Navbar menu [Close]",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-6-n",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 0,
                easing: "inOutQuint",
                duration: 600,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".menu-icon_line-bottom",
                  selectorGuids: ["6c9f00f3-974b-35ac-c02f-24c425255a02"],
                },
                yValue: 0,
                xUnit: "PX",
                yUnit: "px",
                zUnit: "PX",
              },
            },
            {
              id: "a-6-n-2",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 0,
                easing: "inOutQuint",
                duration: 600,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".menu-icon_line-top",
                  selectorGuids: ["6c9f00f3-974b-35ac-c02f-24c4252559ff"],
                },
                yValue: 0,
                xUnit: "PX",
                yUnit: "px",
                zUnit: "PX",
              },
            },
            {
              id: "a-6-n-3",
              actionTypeId: "TRANSFORM_ROTATE",
              config: {
                delay: 0,
                easing: "inOutQuint",
                duration: 400,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".menu-icon_line-bottom",
                  selectorGuids: ["6c9f00f3-974b-35ac-c02f-24c425255a02"],
                },
                zValue: 0,
                xUnit: "DEG",
                yUnit: "DEG",
                zUnit: "deg",
              },
            },
            {
              id: "a-6-n-4",
              actionTypeId: "TRANSFORM_ROTATE",
              config: {
                delay: 0,
                easing: "inOutQuint",
                duration: 400,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".menu-icon_line-top",
                  selectorGuids: ["6c9f00f3-974b-35ac-c02f-24c4252559ff"],
                },
                zValue: 0,
                xUnit: "DEG",
                yUnit: "DEG",
                zUnit: "deg",
              },
            },
            {
              id: "a-6-n-5",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 400,
                easing: "inOutQuint",
                duration: 200,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".menu-icon_line-middle",
                  selectorGuids: ["6c9f00f3-974b-35ac-c02f-24c425255a0f"],
                },
                widthValue: 24,
                widthUnit: "px",
                heightUnit: "PX",
                locked: false,
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: false,
      createdOn: 1626168766736,
    },
    "a-7": {
      id: "a-7",
      title: "Navbar dropdown [Open] [Desktop]",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-7-n",
              actionTypeId: "STYLE_OPACITY",
              config: {
                delay: 0,
                easing: "ease",
                duration: 300,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".navbar_dropdown-list",
                  selectorGuids: ["6c9f00f3-974b-35ac-c02f-24c425255a14"],
                },
                value: 0,
                unit: "",
              },
            },
            {
              id: "a-7-n-8",
              actionTypeId: "GENERAL_DISPLAY",
              config: {
                delay: 0,
                easing: "",
                duration: 0,
                target: {
                  selector: ".navbar_backdrop",
                  selectorGuids: ["198b8fdc-a011-309d-b1d7-34cfaf10c45d"],
                },
                value: "none",
              },
            },
          ],
        },
        {
          actionItems: [
            {
              id: "a-7-n-9",
              actionTypeId: "GENERAL_DISPLAY",
              config: {
                delay: 0,
                easing: "",
                duration: 0,
                target: {
                  selector: ".navbar_backdrop",
                  selectorGuids: ["198b8fdc-a011-309d-b1d7-34cfaf10c45d"],
                },
                value: "flex",
              },
            },
            {
              id: "a-7-n-3",
              actionTypeId: "STYLE_OPACITY",
              config: {
                delay: 0,
                easing: "ease",
                duration: 100,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".navbar_dropdown-list",
                  selectorGuids: ["6c9f00f3-974b-35ac-c02f-24c425255a14"],
                },
                value: 1,
                unit: "",
              },
            },
            {
              id: "a-7-n-7",
              actionTypeId: "STYLE_OPACITY",
              config: {
                delay: 0,
                easing: "",
                duration: 0,
                target: {},
                value: 1,
                unit: "",
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: true,
      createdOn: 1626161550593,
    },
    "a-8": {
      id: "a-8",
      title: "Navbar dropdown [Close] [Desktop]",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-8-n-2",
              actionTypeId: "STYLE_OPACITY",
              config: {
                delay: 0,
                easing: "ease",
                duration: 0,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".navbar_dropdown-list",
                  selectorGuids: ["6c9f00f3-974b-35ac-c02f-24c425255a14"],
                },
                value: 0,
                unit: "",
              },
            },
            {
              id: "a-8-n-4",
              actionTypeId: "GENERAL_DISPLAY",
              config: {
                delay: 0,
                easing: "",
                duration: 0,
                target: {
                  selector: ".navbar_backdrop",
                  selectorGuids: ["198b8fdc-a011-309d-b1d7-34cfaf10c45d"],
                },
                value: "none",
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: false,
      createdOn: 1626161607847,
    },
    "a-9": {
      id: "a-9",
      title: "Navbar dropdown [Open] [Tablet]",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-9-n",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 0,
                easing: "ease",
                duration: 200,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".navbar_dropdown-list",
                  selectorGuids: ["6c9f00f3-974b-35ac-c02f-24c425255a14"],
                },
                heightValue: 0,
                widthUnit: "PX",
                heightUnit: "px",
                locked: false,
              },
            },
            {
              id: "a-9-n-4",
              actionTypeId: "TRANSFORM_ROTATE",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".dropdown-icon",
                  selectorGuids: ["6c9f00f3-974b-35ac-c02f-24c425255a15"],
                },
                zValue: -90,
                xUnit: "DEG",
                yUnit: "DEG",
                zUnit: "deg",
              },
            },
          ],
        },
        {
          actionItems: [
            {
              id: "a-9-n-2",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 0,
                easing: "ease",
                duration: 500,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".navbar_dropdown-list",
                  selectorGuids: ["6c9f00f3-974b-35ac-c02f-24c425255a14"],
                },
                widthUnit: "PX",
                heightUnit: "AUTO",
                locked: false,
              },
            },
            {
              id: "a-9-n-3",
              actionTypeId: "TRANSFORM_ROTATE",
              config: {
                delay: 0,
                easing: "ease",
                duration: 300,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".dropdown-icon",
                  selectorGuids: ["6c9f00f3-974b-35ac-c02f-24c425255a15"],
                },
                zValue: 0,
                xUnit: "DEG",
                yUnit: "DEG",
                zUnit: "deg",
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: true,
      createdOn: 1626242958157,
    },
    "a-10": {
      id: "a-10",
      title: "Navbar dropdown [Close] [Tablet]",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-10-n",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 0,
                easing: "ease",
                duration: 300,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".navbar_dropdown-list",
                  selectorGuids: ["6c9f00f3-974b-35ac-c02f-24c425255a14"],
                },
                heightValue: 0,
                widthUnit: "PX",
                heightUnit: "px",
                locked: false,
              },
            },
            {
              id: "a-10-n-2",
              actionTypeId: "TRANSFORM_ROTATE",
              config: {
                delay: 0,
                easing: "ease",
                duration: 300,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".dropdown-icon",
                  selectorGuids: ["6c9f00f3-974b-35ac-c02f-24c425255a15"],
                },
                zValue: -90,
                xUnit: "DEG",
                yUnit: "DEG",
                zUnit: "deg",
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: false,
      createdOn: 1626242958157,
    },
    "a-11": {
      id: "a-11",
      title: "Select Faq [ Rotate Arrow up]",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-11-n",
              actionTypeId: "TRANSFORM_ROTATE",
              config: {
                delay: 0,
                easing: "ease",
                duration: 0,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".fs_selectcustom-1_arrow",
                  selectorGuids: ["f2bef8cf-3378-e01c-965e-8ddfe7a2ea71"],
                },
                zValue: 180,
                xUnit: "DEG",
                yUnit: "DEG",
                zUnit: "deg",
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: false,
      createdOn: 1639561386738,
    },
    "a-12": {
      id: "a-12",
      title: "Select Faq [ Rotate Arrow down]",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-12-n",
              actionTypeId: "TRANSFORM_ROTATE",
              config: {
                delay: 0,
                easing: "ease",
                duration: 0,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".fs_selectcustom-1_arrow",
                  selectorGuids: ["f2bef8cf-3378-e01c-965e-8ddfe7a2ea71"],
                },
                zValue: 0,
                xUnit: "DEG",
                yUnit: "DEG",
                zUnit: "deg",
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: false,
      createdOn: 1639561386738,
    },
    "a-15": {
      id: "a-15",
      title: "Rows Images Portfolio [Moove Left & Right]",
      continuousParameterGroups: [
        {
          id: "a-15-p",
          type: "SCROLL_PROGRESS",
          parameterLabel: "Scroll",
          continuousActionGroups: [
            {
              keyframe: 0,
              actionItems: [
                {
                  id: "a-15-n",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".global-cta-portfolio_row._1",
                      selectorGuids: [
                        "ae2bae52-0e67-2a34-de60-6c81445ec08d",
                        "2ddac965-a853-e668-58a1-2215403ae247",
                      ],
                    },
                    xValue: -2,
                    xUnit: "%",
                    yUnit: "PX",
                    zUnit: "PX",
                  },
                },
                {
                  id: "a-15-n-3",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".global-cta-portfolio_row._2",
                      selectorGuids: [
                        "ae2bae52-0e67-2a34-de60-6c81445ec08d",
                        "32ebdc60-e172-09ff-466c-db4dc9ab98c9",
                      ],
                    },
                    xValue: 2,
                    xUnit: "%",
                    yUnit: "PX",
                    zUnit: "PX",
                  },
                },
                {
                  id: "a-15-n-5",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".global-cta-portfolio_row._3",
                      selectorGuids: [
                        "ae2bae52-0e67-2a34-de60-6c81445ec08d",
                        "fd590900-7bc5-fc4c-a4f4-56719a346549",
                      ],
                    },
                    xValue: -2,
                    xUnit: "%",
                    yUnit: "PX",
                    zUnit: "PX",
                  },
                },
                {
                  id: "a-15-n-7",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".global-cta-portfolio_row._4",
                      selectorGuids: [
                        "ae2bae52-0e67-2a34-de60-6c81445ec08d",
                        "13b1f879-e4e0-55e4-25ad-734510f70523",
                      ],
                    },
                    xValue: 2,
                    xUnit: "%",
                    yUnit: "PX",
                    zUnit: "PX",
                  },
                },
              ],
            },
            {
              keyframe: 100,
              actionItems: [
                {
                  id: "a-15-n-2",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".global-cta-portfolio_row._1",
                      selectorGuids: [
                        "ae2bae52-0e67-2a34-de60-6c81445ec08d",
                        "2ddac965-a853-e668-58a1-2215403ae247",
                      ],
                    },
                    xValue: 2,
                    xUnit: "%",
                    yUnit: "PX",
                    zUnit: "PX",
                  },
                },
                {
                  id: "a-15-n-4",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".global-cta-portfolio_row._2",
                      selectorGuids: [
                        "ae2bae52-0e67-2a34-de60-6c81445ec08d",
                        "32ebdc60-e172-09ff-466c-db4dc9ab98c9",
                      ],
                    },
                    xValue: -2,
                    xUnit: "%",
                    yUnit: "PX",
                    zUnit: "PX",
                  },
                },
                {
                  id: "a-15-n-6",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".global-cta-portfolio_row._3",
                      selectorGuids: [
                        "ae2bae52-0e67-2a34-de60-6c81445ec08d",
                        "fd590900-7bc5-fc4c-a4f4-56719a346549",
                      ],
                    },
                    xValue: 2,
                    xUnit: "%",
                    yUnit: "PX",
                    zUnit: "PX",
                  },
                },
                {
                  id: "a-15-n-8",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".global-cta-portfolio_row._4",
                      selectorGuids: [
                        "ae2bae52-0e67-2a34-de60-6c81445ec08d",
                        "13b1f879-e4e0-55e4-25ad-734510f70523",
                      ],
                    },
                    xValue: -2,
                    xUnit: "%",
                    yUnit: "PX",
                    zUnit: "PX",
                  },
                },
              ],
            },
          ],
        },
      ],
      createdOn: 1677653023492,
    },
    "a-17": {
      id: "a-17",
      title: "VS Process  [Text Color Scroll view]",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-17-n",
              actionTypeId: "STYLE_OPACITY",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".vs-process_item",
                  selectorGuids: ["4d2e5a28-5679-780c-c5ee-e70afac46033"],
                },
                value: 0.2,
                unit: "",
              },
            },
          ],
        },
        {
          actionItems: [
            {
              id: "a-17-n-2",
              actionTypeId: "STYLE_OPACITY",
              config: {
                delay: 0,
                easing: "",
                duration: 100,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".vs-process_item",
                  selectorGuids: ["4d2e5a28-5679-780c-c5ee-e70afac46033"],
                },
                value: 1,
                unit: "",
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: true,
      createdOn: 1671696014706,
    },
    "a-18": {
      id: "a-18",
      title: "Design Custom Scroll [Moove Up Color]",
      continuousParameterGroups: [
        {
          id: "a-18-p",
          type: "SCROLL_PROGRESS",
          parameterLabel: "Scroll",
          continuousActionGroups: [
            {
              keyframe: 0,
              actionItems: [
                {
                  id: "a-18-n",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".design-custom_image_top-right",
                      selectorGuids: ["c1a7f468-c3a6-ac88-f13b-1c43230c0355"],
                    },
                    yValue: 0,
                    xUnit: "PX",
                    yUnit: "%",
                    zUnit: "PX",
                  },
                },
              ],
            },
            {
              keyframe: 100,
              actionItems: [
                {
                  id: "a-18-n-2",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".design-custom_image_top-right",
                      selectorGuids: ["c1a7f468-c3a6-ac88-f13b-1c43230c0355"],
                    },
                    yValue: -40,
                    xUnit: "PX",
                    yUnit: "%",
                    zUnit: "PX",
                  },
                },
              ],
            },
          ],
        },
      ],
      createdOn: 1677946327144,
    },
    "a-19": {
      id: "a-19",
      title: "Copy Validation [Appear 2sec Mouse Click]",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-19-n",
              actionTypeId: "STYLE_OPACITY",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".copy_component",
                  selectorGuids: ["03b0ae10-9a73-df53-9c67-9169799cd694"],
                },
                value: 0,
                unit: "",
              },
            },
            {
              id: "a-19-n-2",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".copy_component",
                  selectorGuids: ["03b0ae10-9a73-df53-9c67-9169799cd694"],
                },
                yValue: 4,
                xUnit: "PX",
                yUnit: "rem",
                zUnit: "PX",
              },
            },
          ],
        },
        {
          actionItems: [
            {
              id: "a-19-n-3",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 0,
                easing: "",
                duration: 100,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".copy_component",
                  selectorGuids: ["03b0ae10-9a73-df53-9c67-9169799cd694"],
                },
                yValue: 0,
                xUnit: "PX",
                yUnit: "px",
                zUnit: "PX",
              },
            },
            {
              id: "a-19-n-4",
              actionTypeId: "STYLE_OPACITY",
              config: {
                delay: 0,
                easing: "",
                duration: 100,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".copy_component",
                  selectorGuids: ["03b0ae10-9a73-df53-9c67-9169799cd694"],
                },
                value: 1,
                unit: "",
              },
            },
          ],
        },
        {
          actionItems: [
            {
              id: "a-19-n-6",
              actionTypeId: "STYLE_OPACITY",
              config: {
                delay: 1500,
                easing: "",
                duration: 100,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".copy_component",
                  selectorGuids: ["03b0ae10-9a73-df53-9c67-9169799cd694"],
                },
                value: 0,
                unit: "",
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: true,
      createdOn: 1678015455982,
    },
    "a-20": {
      id: "a-20",
      title: "Accordion Filter [Content open]",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-20-n",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  useEventTarget: "SIBLINGS",
                  selector: ".fs_accordion-filter_content",
                  selectorGuids: ["4b09627c-b354-abef-4cb2-01743f671b7e"],
                },
                widthValue: 100,
                heightValue: 0,
                widthUnit: "%",
                heightUnit: "rem",
                locked: false,
              },
            },
            {
              id: "a-20-n-9",
              actionTypeId: "STYLE_OPACITY",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  selector: ".filter_close-accordion",
                  selectorGuids: ["d42509d6-ab2c-4749-3983-1fc201c177d0"],
                },
                value: 0,
                unit: "",
              },
            },
            {
              id: "a-20-n-6",
              actionTypeId: "STYLE_OPACITY",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  selector: ".filter_trigger",
                  selectorGuids: ["9722e732-bd9d-fdf0-27eb-228e47284c52"],
                },
                value: 0,
                unit: "",
              },
            },
            {
              id: "a-20-n-3",
              actionTypeId: "GENERAL_DISPLAY",
              config: {
                delay: 0,
                easing: "",
                duration: 0,
                target: {
                  useEventTarget: "SIBLINGS",
                  selector: ".fs_accordion-filter_content",
                  selectorGuids: ["4b09627c-b354-abef-4cb2-01743f671b7e"],
                },
                value: "none",
              },
            },
          ],
        },
        {
          actionItems: [
            {
              id: "a-20-n-4",
              actionTypeId: "GENERAL_DISPLAY",
              config: {
                delay: 0,
                easing: "",
                duration: 0,
                target: {
                  useEventTarget: "SIBLINGS",
                  selector: ".fs_accordion-filter_content",
                  selectorGuids: ["4b09627c-b354-abef-4cb2-01743f671b7e"],
                },
                value: "block",
              },
            },
            {
              id: "a-20-n-10",
              actionTypeId: "STYLE_OPACITY",
              config: {
                delay: 0,
                easing: "",
                duration: 50,
                target: {
                  selector: ".filter_close-accordion",
                  selectorGuids: ["d42509d6-ab2c-4749-3983-1fc201c177d0"],
                },
                value: 1,
                unit: "",
              },
            },
            {
              id: "a-20-n-8",
              actionTypeId: "STYLE_OPACITY",
              config: {
                delay: 0,
                easing: "",
                duration: 50,
                target: {
                  selector: ".filter_trigger",
                  selectorGuids: ["9722e732-bd9d-fdf0-27eb-228e47284c52"],
                },
                value: 1,
                unit: "",
              },
            },
            {
              id: "a-20-n-7",
              actionTypeId: "GENERAL_DISPLAY",
              config: {
                delay: 0,
                easing: "",
                duration: 0,
                target: {
                  selector: ".filter_trigger",
                  selectorGuids: ["9722e732-bd9d-fdf0-27eb-228e47284c52"],
                },
                value: "flex",
              },
            },
            {
              id: "a-20-n-5",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 0,
                easing: "",
                duration: 50,
                target: {
                  useEventTarget: "SIBLINGS",
                  selector: ".fs_accordion-filter_content",
                  selectorGuids: ["4b09627c-b354-abef-4cb2-01743f671b7e"],
                },
                widthValue: 100,
                widthUnit: "%",
                heightUnit: "AUTO",
                locked: false,
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: true,
      createdOn: 1663934233644,
    },
    "a-21": {
      id: "a-21",
      title: "Accordion Filter [Content Close]",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-21-n",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 0,
                easing: "",
                duration: 0,
                target: {
                  selector: ".fs_accordion-filter_content",
                  selectorGuids: ["4b09627c-b354-abef-4cb2-01743f671b7e"],
                },
                widthValue: 100,
                heightValue: 0,
                widthUnit: "%",
                heightUnit: "rem",
                locked: false,
              },
            },
            {
              id: "a-21-n-5",
              actionTypeId: "STYLE_OPACITY",
              config: {
                delay: 0,
                easing: "",
                duration: 0,
                target: {
                  selector: ".filter_close-accordion",
                  selectorGuids: ["d42509d6-ab2c-4749-3983-1fc201c177d0"],
                },
                value: 0,
                unit: "",
              },
            },
            {
              id: "a-21-n-3",
              actionTypeId: "STYLE_OPACITY",
              config: {
                delay: 0,
                easing: "",
                duration: 0,
                target: {
                  selector: ".filter_trigger",
                  selectorGuids: ["9722e732-bd9d-fdf0-27eb-228e47284c52"],
                },
                value: 0,
                unit: "",
              },
            },
          ],
        },
        {
          actionItems: [
            {
              id: "a-21-n-2",
              actionTypeId: "GENERAL_DISPLAY",
              config: {
                delay: 0,
                easing: "",
                duration: 0,
                target: {
                  selector: ".fs_accordion-filter_content",
                  selectorGuids: ["4b09627c-b354-abef-4cb2-01743f671b7e"],
                },
                value: "none",
              },
            },
            {
              id: "a-21-n-4",
              actionTypeId: "GENERAL_DISPLAY",
              config: {
                delay: 0,
                easing: "",
                duration: 0,
                target: {
                  selector: ".filter_trigger",
                  selectorGuids: ["9722e732-bd9d-fdf0-27eb-228e47284c52"],
                },
                value: "none",
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: false,
      createdOn: 1663934233644,
    },
    "a-30": {
      id: "a-30",
      title: "Column Images  cta-apply [Moove Up & Down]",
      continuousParameterGroups: [
        {
          id: "a-30-p",
          type: "SCROLL_PROGRESS",
          parameterLabel: "Scroll",
          continuousActionGroups: [
            {
              keyframe: 0,
              actionItems: [
                {
                  id: "a-30-n",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      selector: ".cta_apply_collumn.is-pair",
                      selectorGuids: [
                        "57683df3-a8dd-9a49-8642-2676195dfd40",
                        "6b99c5b9-73a7-4985-de4d-b0b83b5c2304",
                      ],
                    },
                    yValue: -2,
                    xUnit: "PX",
                    yUnit: "rem",
                    zUnit: "PX",
                  },
                },
                {
                  id: "a-30-n-3",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".cta_apply_collumn.is-impair",
                      selectorGuids: [
                        "57683df3-a8dd-9a49-8642-2676195dfd40",
                        "3d154594-2379-7240-d203-11a1e78d776a",
                      ],
                    },
                    yValue: 2,
                    xUnit: "PX",
                    yUnit: "rem",
                    zUnit: "PX",
                  },
                },
              ],
            },
            {
              keyframe: 100,
              actionItems: [
                {
                  id: "a-30-n-2",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      selector: ".cta_apply_collumn.is-pair",
                      selectorGuids: [
                        "57683df3-a8dd-9a49-8642-2676195dfd40",
                        "6b99c5b9-73a7-4985-de4d-b0b83b5c2304",
                      ],
                    },
                    yValue: 2,
                    xUnit: "PX",
                    yUnit: "rem",
                    zUnit: "PX",
                  },
                },
                {
                  id: "a-30-n-4",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".cta_apply_collumn.is-impair",
                      selectorGuids: [
                        "57683df3-a8dd-9a49-8642-2676195dfd40",
                        "3d154594-2379-7240-d203-11a1e78d776a",
                      ],
                    },
                    yValue: -2,
                    xUnit: "PX",
                    yUnit: "rem",
                    zUnit: "PX",
                  },
                },
              ],
            },
          ],
        },
      ],
      createdOn: 1678366185790,
    },
    "a-28": {
      id: "a-28",
      title: "Banner Marquee [Loop] [Desktop]",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-28-n",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 0,
                easing: "",
                duration: 120000,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".banner11_marquee",
                  selectorGuids: ["6c77323f-63a6-b1d7-3961-ff5d93f58135"],
                },
                xValue: -100,
                xUnit: "%",
                yUnit: "PX",
                zUnit: "PX",
              },
            },
          ],
        },
        {
          actionItems: [
            {
              id: "a-28-n-2",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 0,
                easing: "",
                duration: 0,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".banner11_marquee",
                  selectorGuids: ["6c77323f-63a6-b1d7-3961-ff5d93f58135"],
                },
                xValue: 0,
                xUnit: "%",
                yUnit: "PX",
                zUnit: "PX",
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: false,
      createdOn: 1651457286764,
    },
    "a-29": {
      id: "a-29",
      title: "Banner Marquee [Loop] [Mobile]",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-29-n",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 0,
                easing: "",
                duration: 30000,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".banner11_marquee",
                  selectorGuids: ["6c77323f-63a6-b1d7-3961-ff5d93f58135"],
                },
                xValue: -100,
                xUnit: "%",
                yUnit: "PX",
                zUnit: "PX",
              },
            },
          ],
        },
        {
          actionItems: [
            {
              id: "a-29-n-2",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 0,
                easing: "",
                duration: 0,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".banner11_marquee",
                  selectorGuids: ["6c77323f-63a6-b1d7-3961-ff5d93f58135"],
                },
                xValue: 0,
                xUnit: "%",
                yUnit: "PX",
                zUnit: "PX",
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: false,
      createdOn: 1651457286764,
    },
    "a-31": {
      id: "a-31",
      title: "Select 1 - Arrow up",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-31-n",
              actionTypeId: "TRANSFORM_ROTATE",
              config: {
                delay: 0,
                easing: "ease",
                duration: 0,
                target: {},
                zValue: 180,
                xUnit: "DEG",
                yUnit: "DEG",
                zUnit: "deg",
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: false,
      createdOn: 1639561386738,
    },
    "a-32": {
      id: "a-32",
      title: "Select 1 - Arrow down",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-32-n",
              actionTypeId: "TRANSFORM_ROTATE",
              config: {
                delay: 0,
                easing: "ease",
                duration: 0,
                target: {},
                zValue: 0,
                xUnit: "DEG",
                yUnit: "DEG",
                zUnit: "deg",
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: false,
      createdOn: 1639561386738,
    },
    "a-33": {
      id: "a-33",
      title: "About Timeline [Scale on scroll]",
      continuousParameterGroups: [
        {
          id: "a-33-p",
          type: "SCROLL_PROGRESS",
          parameterLabel: "Scroll",
          continuousActionGroups: [
            {
              keyframe: 0,
              actionItems: [
                {
                  id: "a-33-n",
                  actionTypeId: "TRANSFORM_SCALE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".timeline_sticky_full",
                      selectorGuids: ["7992ac92-37da-2aee-94df-94dd3c0acb21"],
                    },
                    xValue: 0,
                    yValue: 1,
                    locked: false,
                  },
                },
              ],
            },
            {
              keyframe: 100,
              actionItems: [
                {
                  id: "a-33-n-2",
                  actionTypeId: "TRANSFORM_SCALE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".timeline_sticky_full",
                      selectorGuids: ["7992ac92-37da-2aee-94df-94dd3c0acb21"],
                    },
                    xValue: 1,
                    yValue: 1,
                    locked: true,
                  },
                },
              ],
            },
          ],
        },
      ],
      createdOn: 1680603327373,
    },
    "a-34": {
      id: "a-34",
      title: "WG Dropdown 1-1",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-34-n",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".wg-dd-1-list",
                  selectorGuids: ["3ff7e25f-f0a2-d227-379c-8a55c1c363bc"],
                },
                heightValue: 0,
                widthUnit: "%",
                heightUnit: "%",
                locked: false,
              },
            },
          ],
        },
        {
          actionItems: [
            {
              id: "a-34-n-4",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 0,
                easing: "outExpo",
                duration: 100,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".wg-dd-1-list",
                  selectorGuids: ["3ff7e25f-f0a2-d227-379c-8a55c1c363bc"],
                },
                widthUnit: "PX",
                heightUnit: "AUTO",
                locked: false,
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: true,
      createdOn: 1578694894509,
    },
    "a-35": {
      id: "a-35",
      title: "WG Dropdown 1-2",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-35-n",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 0,
                easing: "outExpo",
                duration: 100,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".wg-dd-1-list",
                  selectorGuids: ["3ff7e25f-f0a2-d227-379c-8a55c1c363bc"],
                },
                heightValue: 0,
                widthUnit: "%",
                heightUnit: "%",
                locked: false,
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: false,
      createdOn: 1578694894509,
    },
    "a-37": {
      id: "a-37",
      title: "Teasing Mystery [Scroll]",
      continuousParameterGroups: [
        {
          id: "a-37-p",
          type: "SCROLL_PROGRESS",
          parameterLabel: "Scroll",
          continuousActionGroups: [
            {
              keyframe: 0,
              actionItems: [
                {
                  id: "a-37-n",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".teasing-mystery_image-wrapper._2",
                      selectorGuids: [
                        "d1e706b1-1358-ac31-e650-d5bea13fc304",
                        "8505662c-1dbe-5de3-845a-2722b4316280",
                      ],
                    },
                    xValue: 69.5,
                    xUnit: "%",
                    yUnit: "PX",
                    zUnit: "PX",
                  },
                },
                {
                  id: "a-37-n-5",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".teasing-mystery_image-wrapper._1",
                      selectorGuids: [
                        "d1e706b1-1358-ac31-e650-d5bea13fc304",
                        "43f66451-cd61-8bbf-4cb8-a19d93450f95",
                      ],
                    },
                    xValue: 0,
                    xUnit: "%",
                    yUnit: "PX",
                    zUnit: "PX",
                  },
                },
                {
                  id: "a-37-n-7",
                  actionTypeId: "STYLE_OPACITY",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".teasing-mystery_image-wrapper._1",
                      selectorGuids: [
                        "d1e706b1-1358-ac31-e650-d5bea13fc304",
                        "43f66451-cd61-8bbf-4cb8-a19d93450f95",
                      ],
                    },
                    value: 1,
                    unit: "",
                  },
                },
              ],
            },
            {
              keyframe: 10,
              actionItems: [
                {
                  id: "a-37-n-9",
                  actionTypeId: "STYLE_BACKGROUND_COLOR",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: true,
                      id: "64760069e93084646c9ee51b|ecdde846-f09f-fb7f-c528-76a59361b807",
                    },
                    globalSwatchId: "8502770e",
                    rValue: 253,
                    bValue: 60,
                    gValue: 211,
                    aValue: 1,
                  },
                },
              ],
            },
            {
              keyframe: 70,
              actionItems: [
                {
                  id: "a-37-n-10",
                  actionTypeId: "STYLE_BACKGROUND_COLOR",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: true,
                      id: "64760069e93084646c9ee51b|ecdde846-f09f-fb7f-c528-76a59361b807",
                    },
                    globalSwatchId: "37d5daba",
                    rValue: 16,
                    bValue: 16,
                    gValue: 16,
                    aValue: 1,
                  },
                },
              ],
            },
            {
              keyframe: 75,
              actionItems: [
                {
                  id: "a-37-n-2",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".teasing-mystery_image-wrapper._2",
                      selectorGuids: [
                        "d1e706b1-1358-ac31-e650-d5bea13fc304",
                        "8505662c-1dbe-5de3-845a-2722b4316280",
                      ],
                    },
                    xValue: 0,
                    xUnit: "%",
                    yUnit: "PX",
                    zUnit: "PX",
                  },
                },
                {
                  id: "a-37-n-6",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".teasing-mystery_image-wrapper._1",
                      selectorGuids: [
                        "d1e706b1-1358-ac31-e650-d5bea13fc304",
                        "43f66451-cd61-8bbf-4cb8-a19d93450f95",
                      ],
                    },
                    xValue: -69.5,
                    xUnit: "%",
                    yUnit: "PX",
                    zUnit: "PX",
                  },
                },
                {
                  id: "a-37-n-8",
                  actionTypeId: "STYLE_OPACITY",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".teasing-mystery_image-wrapper._1",
                      selectorGuids: [
                        "d1e706b1-1358-ac31-e650-d5bea13fc304",
                        "43f66451-cd61-8bbf-4cb8-a19d93450f95",
                      ],
                    },
                    value: 0,
                    unit: "",
                  },
                },
              ],
            },
          ],
        },
      ],
      createdOn: 1683722647987,
    },
    "a-38": {
      id: "a-38",
      title: "Teasing Mystery [Scroll Tablet]",
      continuousParameterGroups: [
        {
          id: "a-38-p",
          type: "SCROLL_PROGRESS",
          parameterLabel: "Scroll",
          continuousActionGroups: [
            {
              keyframe: 40,
              actionItems: [
                {
                  id: "a-38-n-4",
                  actionTypeId: "STYLE_BACKGROUND_COLOR",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: true,
                      id: "64760069e93084646c9ee51b|ecdde846-f09f-fb7f-c528-76a59361b807",
                    },
                    globalSwatchId: "8502770e",
                    rValue: 253,
                    bValue: 60,
                    gValue: 211,
                    aValue: 1,
                  },
                },
              ],
            },
            {
              keyframe: 60,
              actionItems: [
                {
                  id: "a-38-n-5",
                  actionTypeId: "STYLE_BACKGROUND_COLOR",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: true,
                      id: "64760069e93084646c9ee51b|ecdde846-f09f-fb7f-c528-76a59361b807",
                    },
                    globalSwatchId: "37d5daba",
                    rValue: 16,
                    bValue: 16,
                    gValue: 16,
                    aValue: 1,
                  },
                },
              ],
            },
          ],
        },
      ],
      createdOn: 1683722647987,
    },
    "a-36": {
      id: "a-36",
      title: "Teasing Team [Scroll]",
      continuousParameterGroups: [
        {
          id: "a-36-p",
          type: "SCROLL_PROGRESS",
          parameterLabel: "Scroll",
          continuousActionGroups: [
            {
              keyframe: 0,
              actionItems: [
                {
                  id: "a-36-n",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".teasing-team_list",
                      selectorGuids: ["9c781911-8add-4df9-dd38-99c1b48b390c"],
                    },
                    xValue: 10,
                    xUnit: "rem",
                    yUnit: "PX",
                    zUnit: "PX",
                  },
                },
              ],
            },
            {
              keyframe: 95,
              actionItems: [
                {
                  id: "a-36-n-2",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".teasing-team_list",
                      selectorGuids: ["9c781911-8add-4df9-dd38-99c1b48b390c"],
                    },
                    xValue: -55,
                    xUnit: "rem",
                    yUnit: "PX",
                    zUnit: "PX",
                  },
                },
              ],
            },
          ],
        },
      ],
      createdOn: 1683645931023,
    },
    "a-39": {
      id: "a-39",
      title: "Teasing Features 3col [Scroll]",
      continuousParameterGroups: [
        {
          id: "a-39-p",
          type: "SCROLL_PROGRESS",
          parameterLabel: "Scroll",
          continuousActionGroups: [
            {
              keyframe: 0,
              actionItems: [
                {
                  id: "a-39-n",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".teasing-features_component.is-3col",
                      selectorGuids: [
                        "5cb065f7-637d-317e-fb63-2539b51787b1",
                        "3cbbecd2-fe69-6671-2f74-56fe553fae8c",
                      ],
                    },
                    xValue: 0,
                    xUnit: "%",
                    yUnit: "PX",
                    zUnit: "PX",
                  },
                },
              ],
            },
            {
              keyframe: 85,
              actionItems: [
                {
                  id: "a-39-n-2",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".teasing-features_component.is-3col",
                      selectorGuids: [
                        "5cb065f7-637d-317e-fb63-2539b51787b1",
                        "3cbbecd2-fe69-6671-2f74-56fe553fae8c",
                      ],
                    },
                    xValue: -15,
                    xUnit: "%",
                    yUnit: "PX",
                    zUnit: "PX",
                  },
                },
              ],
            },
          ],
        },
      ],
      createdOn: 1683724073635,
    },
    "a-42": {
      id: "a-42",
      title: "Awards Collection [Open]",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-42-n",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".awards_collection_bottom",
                  selectorGuids: ["1117b76d-ffa0-b713-a535-a90a5ec8fa17"],
                },
                heightValue: 0,
                widthUnit: "PX",
                heightUnit: "px",
                locked: false,
              },
            },
            {
              id: "a-42-n-3",
              actionTypeId: "TRANSFORM_ROTATE",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".icon-embed-small",
                  selectorGuids: ["cd810e8e-a8ac-e21c-143f-184e6450a2ea"],
                },
                zValue: 0,
                xUnit: "DEG",
                yUnit: "DEG",
                zUnit: "deg",
              },
            },
          ],
        },
        {
          actionItems: [
            {
              id: "a-42-n-2",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 0,
                easing: "easeOut",
                duration: 300,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".awards_collection_bottom",
                  selectorGuids: ["1117b76d-ffa0-b713-a535-a90a5ec8fa17"],
                },
                widthUnit: "PX",
                heightUnit: "AUTO",
                locked: false,
              },
            },
            {
              id: "a-42-n-4",
              actionTypeId: "TRANSFORM_ROTATE",
              config: {
                delay: 0,
                easing: "easeOut",
                duration: 300,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".icon-embed-small",
                  selectorGuids: ["cd810e8e-a8ac-e21c-143f-184e6450a2ea"],
                },
                zValue: 180,
                xUnit: "DEG",
                yUnit: "DEG",
                zUnit: "deg",
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: true,
      createdOn: 1696914127056,
    },
    "a-43": {
      id: "a-43",
      title: "Awards Collection [Hover out]",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-43-n",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 0,
                easing: "easeOut",
                duration: 300,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".awards_collection_bottom",
                  selectorGuids: ["1117b76d-ffa0-b713-a535-a90a5ec8fa17"],
                },
                heightValue: 0,
                widthUnit: "PX",
                heightUnit: "px",
                locked: false,
              },
            },
            {
              id: "a-43-n-2",
              actionTypeId: "TRANSFORM_ROTATE",
              config: {
                delay: 0,
                easing: "easeOut",
                duration: 300,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".icon-embed-small",
                  selectorGuids: ["cd810e8e-a8ac-e21c-143f-184e6450a2ea"],
                },
                zValue: 0,
                xUnit: "DEG",
                yUnit: "DEG",
                zUnit: "deg",
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: false,
      createdOn: 1696914127056,
    },
    "a-46": {
      id: "a-46",
      title: "Home [Navbar Appear]",
      continuousParameterGroups: [
        {
          id: "a-46-p",
          type: "SCROLL_PROGRESS",
          parameterLabel: "Scroll",
          continuousActionGroups: [
            {
              keyframe: 0,
              actionItems: [
                {
                  id: "a-46-n-3",
                  actionTypeId: "STYLE_BACKGROUND_COLOR",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      selector: ".navbar_component",
                      selectorGuids: ["6c9f00f3-974b-35ac-c02f-24c425255a04"],
                    },
                    globalSwatchId: "",
                    rValue: 0,
                    bValue: 0,
                    gValue: 0,
                    aValue: 0,
                  },
                },
                {
                  id: "a-46-n-4",
                  actionTypeId: "STYLE_TEXT_COLOR",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      selector: ".dropdown-icon",
                      selectorGuids: ["6c9f00f3-974b-35ac-c02f-24c425255a15"],
                    },
                    globalSwatchId: "",
                    rValue: 255,
                    bValue: 255,
                    gValue: 255,
                    aValue: 1,
                  },
                },
              ],
            },
            {
              keyframe: 58,
              actionItems: [
                {
                  id: "a-46-n-7",
                  actionTypeId: "STYLE_BACKGROUND_COLOR",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      selector: ".navbar_component",
                      selectorGuids: ["6c9f00f3-974b-35ac-c02f-24c425255a04"],
                    },
                    globalSwatchId: "",
                    rValue: 0,
                    bValue: 0,
                    gValue: 0,
                    aValue: 0,
                  },
                },
                {
                  id: "a-46-n-8",
                  actionTypeId: "STYLE_TEXT_COLOR",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      selector: ".dropdown-icon",
                      selectorGuids: ["6c9f00f3-974b-35ac-c02f-24c425255a15"],
                    },
                    globalSwatchId: "",
                    rValue: 255,
                    bValue: 255,
                    gValue: 255,
                    aValue: 1,
                  },
                },
              ],
            },
            {
              keyframe: 60,
              actionItems: [
                {
                  id: "a-46-n-5",
                  actionTypeId: "STYLE_BACKGROUND_COLOR",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      selector: ".navbar_component",
                      selectorGuids: ["6c9f00f3-974b-35ac-c02f-24c425255a04"],
                    },
                    globalSwatchId: "--grey--700",
                    rValue: 16,
                    bValue: 16,
                    gValue: 16,
                    aValue: 1,
                  },
                },
                {
                  id: "a-46-n-6",
                  actionTypeId: "STYLE_TEXT_COLOR",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      selector: ".dropdown-icon",
                      selectorGuids: ["6c9f00f3-974b-35ac-c02f-24c425255a15"],
                    },
                    globalSwatchId: "",
                    rValue: 255,
                    bValue: 255,
                    gValue: 255,
                    aValue: 1,
                  },
                },
              ],
            },
          ],
        },
      ],
      createdOn: 1718208670639,
    },
    "a-49": {
      id: "a-49",
      title: "Case Modal [Close]",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-49-n-5",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 0,
                easing: "ease",
                duration: 700,
                target: {
                  selector: ".case-images_modal-content-wrapper",
                  selectorGuids: ["bca30a65-247b-88a3-57aa-091286db23d3"],
                },
                yValue: 100,
                xUnit: "PX",
                yUnit: "%",
                zUnit: "PX",
              },
            },
            {
              id: "a-49-n-6",
              actionTypeId: "STYLE_OPACITY",
              config: {
                delay: 0,
                easing: "ease",
                duration: 700,
                target: {
                  selector: ".case-images_modal-layer",
                  selectorGuids: ["4bbc90e5-5f36-04a7-f427-2653593d9846"],
                },
                value: 0,
                unit: "",
              },
            },
          ],
        },
        {
          actionItems: [
            {
              id: "a-49-n-3",
              actionTypeId: "GENERAL_DISPLAY",
              config: {
                delay: 0,
                easing: "",
                duration: 0,
                target: {
                  selector: ".case-images_modal",
                  selectorGuids: ["9f785f5f-6487-418b-ed0a-3357b921d1f8"],
                },
                value: "none",
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: false,
      createdOn: 1718724985729,
    },
    "a-50": {
      id: "a-50",
      title: "Case Images [Scroll]",
      continuousParameterGroups: [
        {
          id: "a-50-p",
          type: "SCROLL_PROGRESS",
          parameterLabel: "Scroll",
          continuousActionGroups: [
            {
              keyframe: 0,
              actionItems: [
                {
                  id: "a-50-n",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".media_line-wrapper",
                      selectorGuids: ["763235c6-0ac5-9133-d25a-382fc2f5cbdb"],
                    },
                    yValue: 6,
                    xUnit: "PX",
                    yUnit: "rem",
                    zUnit: "PX",
                  },
                },
              ],
            },
            {
              keyframe: 4,
              actionItems: [
                {
                  id: "a-50-n-3",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".media_line-wrapper",
                      selectorGuids: ["763235c6-0ac5-9133-d25a-382fc2f5cbdb"],
                    },
                    yValue: 6,
                    xUnit: "PX",
                    yUnit: "rem",
                    zUnit: "PX",
                  },
                },
              ],
            },
            {
              keyframe: 5,
              actionItems: [
                {
                  id: "a-50-n-4",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".media_line-wrapper",
                      selectorGuids: ["763235c6-0ac5-9133-d25a-382fc2f5cbdb"],
                    },
                    yValue: 0,
                    xUnit: "PX",
                    yUnit: "rem",
                    zUnit: "PX",
                  },
                },
              ],
            },
            {
              keyframe: 82,
              actionItems: [
                {
                  id: "a-50-n-5",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".media_line-wrapper",
                      selectorGuids: ["763235c6-0ac5-9133-d25a-382fc2f5cbdb"],
                    },
                    yValue: 0,
                    xUnit: "PX",
                    yUnit: "rem",
                    zUnit: "PX",
                  },
                },
              ],
            },
            {
              keyframe: 83,
              actionItems: [
                {
                  id: "a-50-n-2",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      useEventTarget: "CHILDREN",
                      selector: ".media_line-wrapper",
                      selectorGuids: ["763235c6-0ac5-9133-d25a-382fc2f5cbdb"],
                    },
                    yValue: 6,
                    xUnit: "PX",
                    yUnit: "rem",
                    zUnit: "PX",
                  },
                },
              ],
            },
          ],
        },
      ],
      createdOn: 1718725921885,
    },
    "a-48": {
      id: "a-48",
      title: "Case Modal [Open]",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-48-n",
              actionTypeId: "STYLE_OPACITY",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  selector: ".case-images_modal-layer",
                  selectorGuids: ["4bbc90e5-5f36-04a7-f427-2653593d9846"],
                },
                value: 0,
                unit: "",
              },
            },
            {
              id: "a-48-n-2",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  selector: ".case-images_modal-content-wrapper",
                  selectorGuids: ["bca30a65-247b-88a3-57aa-091286db23d3"],
                },
                yValue: 100,
                xUnit: "PX",
                yUnit: "%",
                zUnit: "PX",
              },
            },
            {
              id: "a-48-n-3",
              actionTypeId: "GENERAL_DISPLAY",
              config: {
                delay: 0,
                easing: "",
                duration: 0,
                target: {
                  selector: ".case-images_modal",
                  selectorGuids: ["9f785f5f-6487-418b-ed0a-3357b921d1f8"],
                },
                value: "none",
              },
            },
          ],
        },
        {
          actionItems: [
            {
              id: "a-48-n-4",
              actionTypeId: "GENERAL_DISPLAY",
              config: {
                delay: 0,
                easing: "",
                duration: 0,
                target: {
                  selector: ".case-images_modal",
                  selectorGuids: ["9f785f5f-6487-418b-ed0a-3357b921d1f8"],
                },
                value: "flex",
              },
            },
          ],
        },
        {
          actionItems: [
            {
              id: "a-48-n-5",
              actionTypeId: "TRANSFORM_MOVE",
              config: {
                delay: 0,
                easing: "ease",
                duration: 700,
                target: {
                  selector: ".case-images_modal-content-wrapper",
                  selectorGuids: ["bca30a65-247b-88a3-57aa-091286db23d3"],
                },
                yValue: 0,
                xUnit: "PX",
                yUnit: "%",
                zUnit: "PX",
              },
            },
            {
              id: "a-48-n-6",
              actionTypeId: "STYLE_OPACITY",
              config: {
                delay: 0,
                easing: "ease",
                duration: 700,
                target: {
                  selector: ".case-images_modal-layer",
                  selectorGuids: ["4bbc90e5-5f36-04a7-f427-2653593d9846"],
                },
                value: 1,
                unit: "",
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: true,
      createdOn: 1718724985729,
    },
    "a-47": {
      id: "a-47",
      title: "Navbar Section [Disappear]",
      continuousParameterGroups: [
        {
          id: "a-47-p",
          type: "SCROLL_PROGRESS",
          parameterLabel: "Scroll",
          continuousActionGroups: [
            {
              keyframe: 0,
              actionItems: [
                {
                  id: "a-47-n",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      selector: ".navbar_component",
                      selectorGuids: ["6c9f00f3-974b-35ac-c02f-24c425255a04"],
                    },
                    yValue: 0,
                    xUnit: "PX",
                    yUnit: "%",
                    zUnit: "PX",
                  },
                },
              ],
            },
            {
              keyframe: 40,
              actionItems: [
                {
                  id: "a-47-n-3",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      selector: ".navbar_component",
                      selectorGuids: ["6c9f00f3-974b-35ac-c02f-24c425255a04"],
                    },
                    yValue: 0,
                    xUnit: "PX",
                    yUnit: "%",
                    zUnit: "PX",
                  },
                },
              ],
            },
            {
              keyframe: 45,
              actionItems: [
                {
                  id: "a-47-n-4",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      selector: ".navbar_component",
                      selectorGuids: ["6c9f00f3-974b-35ac-c02f-24c425255a04"],
                    },
                    yValue: -100,
                    xUnit: "PX",
                    yUnit: "%",
                    zUnit: "PX",
                  },
                },
              ],
            },
            {
              keyframe: 88,
              actionItems: [
                {
                  id: "a-47-n-5",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      selector: ".navbar_component",
                      selectorGuids: ["6c9f00f3-974b-35ac-c02f-24c425255a04"],
                    },
                    yValue: -100,
                    xUnit: "PX",
                    yUnit: "%",
                    zUnit: "PX",
                  },
                },
              ],
            },
            {
              keyframe: 93,
              actionItems: [
                {
                  id: "a-47-n-2",
                  actionTypeId: "TRANSFORM_MOVE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      selector: ".navbar_component",
                      selectorGuids: ["6c9f00f3-974b-35ac-c02f-24c425255a04"],
                    },
                    yValue: 0,
                    xUnit: "PX",
                    yUnit: "%",
                    zUnit: "PX",
                  },
                },
              ],
            },
          ],
        },
      ],
      createdOn: 1718208764888,
    },
    "a-58": {
      id: "a-58",
      title: "Layout 348 image 1 [Fade Out]",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-58-n",
              actionTypeId: "STYLE_OPACITY",
              config: {
                delay: 0,
                easing: "ease",
                duration: 500,
                target: {
                  selector: ".image-scroll_image.is-image1",
                  selectorGuids: [
                    "5e759ea3-6cfc-5294-65ea-960881d9c76a",
                    "5e759ea3-6cfc-5294-65ea-960881d9c774",
                  ],
                },
                value: 0,
                unit: "",
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: false,
      createdOn: 1651281868873,
    },
    "a-59": {
      id: "a-59",
      title: "Layout 348 image 1 [Fade In]",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-59-n",
              actionTypeId: "STYLE_OPACITY",
              config: {
                delay: 0,
                easing: "ease",
                duration: 200,
                target: {
                  selector: ".image-scroll_image.is-image1",
                  selectorGuids: [
                    "5e759ea3-6cfc-5294-65ea-960881d9c76a",
                    "5e759ea3-6cfc-5294-65ea-960881d9c774",
                  ],
                },
                value: 0,
                unit: "",
              },
            },
          ],
        },
        {
          actionItems: [
            {
              id: "a-59-n-2",
              actionTypeId: "STYLE_OPACITY",
              config: {
                delay: 0,
                easing: "ease",
                duration: 500,
                target: {
                  selector: ".image-scroll_image.is-image1",
                  selectorGuids: [
                    "5e759ea3-6cfc-5294-65ea-960881d9c76a",
                    "5e759ea3-6cfc-5294-65ea-960881d9c774",
                  ],
                },
                value: 1,
                unit: "",
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: true,
      createdOn: 1651281868873,
    },
    "a-52": {
      id: "a-52",
      title: "Layout 348 image 4 [Fade In]",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-52-n",
              actionTypeId: "STYLE_OPACITY",
              config: {
                delay: 0,
                easing: "ease",
                duration: 200,
                target: {
                  selector: ".image-scroll_image.is-image4",
                  selectorGuids: [
                    "5e759ea3-6cfc-5294-65ea-960881d9c76a",
                    "5e759ea3-6cfc-5294-65ea-960881d9c777",
                  ],
                },
                value: 0,
                unit: "",
              },
            },
          ],
        },
        {
          actionItems: [
            {
              id: "a-52-n-2",
              actionTypeId: "STYLE_OPACITY",
              config: {
                delay: 0,
                easing: "ease",
                duration: 500,
                target: {
                  selector: ".image-scroll_image.is-image4",
                  selectorGuids: [
                    "5e759ea3-6cfc-5294-65ea-960881d9c76a",
                    "5e759ea3-6cfc-5294-65ea-960881d9c777",
                  ],
                },
                value: 1,
                unit: "",
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: true,
      createdOn: 1651281868873,
    },
    "a-55": {
      id: "a-55",
      title: "Layout 348 image 4 [Fade Out]",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-55-n",
              actionTypeId: "STYLE_OPACITY",
              config: {
                delay: 0,
                easing: "ease",
                duration: 500,
                target: {
                  selector: ".image-scroll_image.is-image4",
                  selectorGuids: [
                    "5e759ea3-6cfc-5294-65ea-960881d9c76a",
                    "5e759ea3-6cfc-5294-65ea-960881d9c777",
                  ],
                },
                value: 0,
                unit: "",
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: false,
      createdOn: 1651281868873,
    },
    "a-51": {
      id: "a-51",
      title: "Layout 348 image 3 [Fade In]",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-51-n",
              actionTypeId: "STYLE_OPACITY",
              config: {
                delay: 0,
                easing: "ease",
                duration: 200,
                target: {
                  selector: ".image-scroll_image.is-image3",
                  selectorGuids: [
                    "5e759ea3-6cfc-5294-65ea-960881d9c76a",
                    "5e759ea3-6cfc-5294-65ea-960881d9c776",
                  ],
                },
                value: 0,
                unit: "",
              },
            },
          ],
        },
        {
          actionItems: [
            {
              id: "a-51-n-2",
              actionTypeId: "STYLE_OPACITY",
              config: {
                delay: 0,
                easing: "ease",
                duration: 500,
                target: {
                  selector: ".image-scroll_image.is-image3",
                  selectorGuids: [
                    "5e759ea3-6cfc-5294-65ea-960881d9c76a",
                    "5e759ea3-6cfc-5294-65ea-960881d9c776",
                  ],
                },
                value: 1,
                unit: "",
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: true,
      createdOn: 1651281868873,
    },
    "a-60": {
      id: "a-60",
      title: "Layout 348 image 3 [Fade Out]",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-60-n",
              actionTypeId: "STYLE_OPACITY",
              config: {
                delay: 0,
                easing: "ease",
                duration: 500,
                target: {
                  selector: ".image-scroll_image.is-image3",
                  selectorGuids: [
                    "5e759ea3-6cfc-5294-65ea-960881d9c76a",
                    "5e759ea3-6cfc-5294-65ea-960881d9c776",
                  ],
                },
                value: 0,
                unit: "",
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: false,
      createdOn: 1651281868873,
    },
    "a-53": {
      id: "a-53",
      title: "Layout 348 image 2 [Fade In]",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-53-n",
              actionTypeId: "STYLE_OPACITY",
              config: {
                delay: 0,
                easing: "ease",
                duration: 200,
                target: {
                  selector: ".image-scroll_image.is-image2",
                  selectorGuids: [
                    "5e759ea3-6cfc-5294-65ea-960881d9c76a",
                    "5e759ea3-6cfc-5294-65ea-960881d9c775",
                  ],
                },
                value: 0,
                unit: "",
              },
            },
          ],
        },
        {
          actionItems: [
            {
              id: "a-53-n-2",
              actionTypeId: "STYLE_OPACITY",
              config: {
                delay: 0,
                easing: "ease",
                duration: 500,
                target: {
                  selector: ".image-scroll_image.is-image2",
                  selectorGuids: [
                    "5e759ea3-6cfc-5294-65ea-960881d9c76a",
                    "5e759ea3-6cfc-5294-65ea-960881d9c775",
                  ],
                },
                value: 1,
                unit: "",
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: true,
      createdOn: 1651281868873,
    },
    "a-54": {
      id: "a-54",
      title: "Layout 348 image 2 [Fade Out]",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-54-n",
              actionTypeId: "STYLE_OPACITY",
              config: {
                delay: 0,
                easing: "ease",
                duration: 500,
                target: {
                  selector: ".image-scroll_image.is-image2",
                  selectorGuids: [
                    "5e759ea3-6cfc-5294-65ea-960881d9c76a",
                    "5e759ea3-6cfc-5294-65ea-960881d9c775",
                  ],
                },
                value: 0,
                unit: "",
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: false,
      createdOn: 1651281868873,
    },
    "a-13": {
      id: "a-13",
      title: "Accordion Services [Open Content]",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-13-n",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  useEventTarget: "SIBLINGS",
                  selector: ".fs_accordion-service_content",
                  selectorGuids: ["b0d9eee2-53b6-9eb5-301c-238d01737e0c"],
                },
                widthValue: 100,
                heightValue: 0,
                widthUnit: "%",
                heightUnit: "rem",
                locked: false,
              },
            },
            {
              id: "a-13-n-10",
              actionTypeId: "STYLE_BORDER",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  useEventTarget: "PARENT",
                  selector: ".fs_accordion-service_item",
                  selectorGuids: ["b0d9eee2-53b6-9eb5-301c-238d01737e11"],
                },
                globalSwatchId: "94bff2f3",
                rValue: 131,
                bValue: 131,
                gValue: 131,
                aValue: 1,
              },
            },
            {
              id: "a-13-n-8",
              actionTypeId: "STYLE_BACKGROUND_COLOR",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  useEventTarget: "PARENT",
                  selector: ".fs_accordion-service_item",
                  selectorGuids: ["b0d9eee2-53b6-9eb5-301c-238d01737e11"],
                },
                globalSwatchId: "37d5daba",
                rValue: 16,
                bValue: 16,
                gValue: 16,
                aValue: 1,
              },
            },
            {
              id: "a-13-n-6",
              actionTypeId: "STYLE_TEXT_COLOR",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".fs_accordion-service_header",
                  selectorGuids: ["b0d9eee2-53b6-9eb5-301c-238d01737e10"],
                },
                globalSwatchId: "3e917851",
                rValue: 235,
                bValue: 235,
                gValue: 235,
                aValue: 1,
              },
            },
          ],
        },
        {
          actionItems: [
            {
              id: "a-13-n-4",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 0,
                easing: "",
                duration: 100,
                target: {
                  useEventTarget: "SIBLINGS",
                  selector: ".fs_accordion-service_content",
                  selectorGuids: ["b0d9eee2-53b6-9eb5-301c-238d01737e0c"],
                },
                widthValue: 100,
                widthUnit: "%",
                heightUnit: "AUTO",
                locked: false,
              },
            },
            {
              id: "a-13-n-11",
              actionTypeId: "STYLE_BORDER",
              config: {
                delay: 0,
                easing: "",
                duration: 100,
                target: {
                  useEventTarget: "PARENT",
                  selector: ".fs_accordion-service_item",
                  selectorGuids: ["b0d9eee2-53b6-9eb5-301c-238d01737e11"],
                },
                globalSwatchId: "df2f5a22",
                rValue: 24,
                bValue: 24,
                gValue: 24,
                aValue: 1,
              },
            },
            {
              id: "a-13-n-9",
              actionTypeId: "STYLE_BACKGROUND_COLOR",
              config: {
                delay: 0,
                easing: "",
                duration: 100,
                target: {
                  useEventTarget: "PARENT",
                  selector: ".fs_accordion-service_item",
                  selectorGuids: ["b0d9eee2-53b6-9eb5-301c-238d01737e11"],
                },
                globalSwatchId: "df2f5a22",
                rValue: 24,
                bValue: 24,
                gValue: 24,
                aValue: 1,
              },
            },
            {
              id: "a-13-n-7",
              actionTypeId: "STYLE_TEXT_COLOR",
              config: {
                delay: 0,
                easing: "",
                duration: 100,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".fs_accordion-service_header",
                  selectorGuids: ["b0d9eee2-53b6-9eb5-301c-238d01737e10"],
                },
                globalSwatchId: "8502770e",
                rValue: 253,
                bValue: 60,
                gValue: 211,
                aValue: 1,
              },
            },
            {
              id: "a-13-n-5",
              actionTypeId: "TRANSFORM_ROTATE",
              config: {
                delay: 0,
                easing: "",
                duration: 100,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".fs_accordion-service_icon",
                  selectorGuids: ["b0d9eee2-53b6-9eb5-301c-238d01737e0d"],
                },
                zValue: 45,
                xUnit: "DEG",
                yUnit: "DEG",
                zUnit: "deg",
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: true,
      createdOn: 1663934233644,
    },
    "a-14": {
      id: "a-14",
      title: "Accordion Services [Close Content]",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-14-n",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 0,
                easing: "",
                duration: 100,
                target: {
                  useEventTarget: "SIBLINGS",
                  selector: ".fs_accordion-service_content",
                  selectorGuids: ["b0d9eee2-53b6-9eb5-301c-238d01737e0c"],
                },
                widthValue: 100,
                heightValue: 0,
                widthUnit: "%",
                heightUnit: "px",
                locked: false,
              },
            },
            {
              id: "a-14-n-6",
              actionTypeId: "STYLE_BORDER",
              config: {
                delay: 0,
                easing: "",
                duration: 100,
                target: {
                  useEventTarget: "PARENT",
                  selector: ".fs_accordion-service_item",
                  selectorGuids: ["b0d9eee2-53b6-9eb5-301c-238d01737e11"],
                },
                globalSwatchId: "94bff2f3",
                rValue: 131,
                bValue: 131,
                gValue: 131,
                aValue: 1,
              },
            },
            {
              id: "a-14-n-5",
              actionTypeId: "STYLE_BACKGROUND_COLOR",
              config: {
                delay: 0,
                easing: "",
                duration: 100,
                target: {
                  useEventTarget: "PARENT",
                  selector: ".fs_accordion-service_item",
                  selectorGuids: ["b0d9eee2-53b6-9eb5-301c-238d01737e11"],
                },
                globalSwatchId: "37d5daba",
                rValue: 16,
                bValue: 16,
                gValue: 16,
                aValue: 1,
              },
            },
            {
              id: "a-14-n-4",
              actionTypeId: "STYLE_TEXT_COLOR",
              config: {
                delay: 0,
                easing: "",
                duration: 100,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".fs_accordion-service_header",
                  selectorGuids: ["b0d9eee2-53b6-9eb5-301c-238d01737e10"],
                },
                globalSwatchId: "3e917851",
                rValue: 235,
                bValue: 235,
                gValue: 235,
                aValue: 1,
              },
            },
            {
              id: "a-14-n-2",
              actionTypeId: "TRANSFORM_ROTATE",
              config: {
                delay: 0,
                easing: "",
                duration: 100,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".fs_accordion-service_icon",
                  selectorGuids: ["b0d9eee2-53b6-9eb5-301c-238d01737e0d"],
                },
                zValue: 0,
                xUnit: "DEG",
                yUnit: "DEG",
                zUnit: "deg",
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: false,
      createdOn: 1663934233644,
    },
    "a-61": {
      id: "a-61",
      title: "Webdesign Services [Open]",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-61-n",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".webdesign-services_item_content",
                  selectorGuids: ["3d7d3e07-8e86-62d6-40c7-ba66e2d5dcea"],
                },
                heightValue: 0,
                widthUnit: "PX",
                heightUnit: "px",
                locked: false,
              },
            },
          ],
        },
        {
          actionItems: [
            {
              id: "a-61-n-2",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 0,
                easing: "ease",
                duration: 300,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".webdesign-services_item_content",
                  selectorGuids: ["3d7d3e07-8e86-62d6-40c7-ba66e2d5dcea"],
                },
                widthUnit: "PX",
                heightUnit: "AUTO",
                locked: false,
              },
            },
            {
              id: "a-61-n-4",
              actionTypeId: "TRANSFORM_ROTATE",
              config: {
                delay: 0,
                easing: "ease",
                duration: 300,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".home-service_link-icon.is-small",
                  selectorGuids: [
                    "d5ba34e3-5fd3-fa0c-8618-287b7eda15d7",
                    "12783e61-6ce6-9e89-f575-dde4ffdcbcfc",
                  ],
                },
                zValue: 180,
                xUnit: "DEG",
                yUnit: "DEG",
                zUnit: "deg",
              },
            },
            {
              id: "a-61-n-3",
              actionTypeId: "STYLE_TEXT_COLOR",
              config: {
                delay: 0,
                easing: "ease",
                duration: 300,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".home-service_link-description",
                  selectorGuids: ["e03c3e7c-0310-799f-a7aa-4c9829b72969"],
                },
                globalSwatchId: "--yellow--700",
                rValue: 253,
                bValue: 60,
                gValue: 211,
                aValue: 1,
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: true,
      createdOn: 1719921971035,
    },
    "a-62": {
      id: "a-62",
      title: "Webdesign Services [Close]",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-62-n-2",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 0,
                easing: "ease",
                duration: 300,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".webdesign-services_item_content",
                  selectorGuids: ["3d7d3e07-8e86-62d6-40c7-ba66e2d5dcea"],
                },
                heightValue: 0,
                widthUnit: "PX",
                heightUnit: "px",
                locked: false,
              },
            },
            {
              id: "a-62-n-3",
              actionTypeId: "TRANSFORM_ROTATE",
              config: {
                delay: 0,
                easing: "ease",
                duration: 300,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".home-service_link-icon.is-small",
                  selectorGuids: [
                    "d5ba34e3-5fd3-fa0c-8618-287b7eda15d7",
                    "12783e61-6ce6-9e89-f575-dde4ffdcbcfc",
                  ],
                },
                zValue: 0,
                xUnit: "DEG",
                yUnit: "DEG",
                zUnit: "deg",
              },
            },
            {
              id: "a-62-n-4",
              actionTypeId: "STYLE_TEXT_COLOR",
              config: {
                delay: 0,
                easing: "ease",
                duration: 300,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".home-service_link-description",
                  selectorGuids: ["e03c3e7c-0310-799f-a7aa-4c9829b72969"],
                },
                globalSwatchId: "--grey--0",
                rValue: 255,
                bValue: 255,
                gValue: 255,
                aValue: 1,
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: false,
      createdOn: 1719921971035,
    },
    "a-63": {
      id: "a-63",
      title: "Blogpost TOC [Open]",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-63-n",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 0,
                easing: "",
                duration: 500,
                target: {
                  selector: ".blogpost_navigation-toc-wrapper",
                  selectorGuids: ["c35742ae-fe7b-30cd-7962-6b4f8daecf3d"],
                },
                heightValue: 0,
                widthUnit: "PX",
                heightUnit: "px",
                locked: false,
              },
            },
          ],
        },
        {
          actionItems: [
            {
              id: "a-63-n-2",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 0,
                easing: "ease",
                duration: 500,
                target: {
                  selector: ".blogpost_navigation-toc-wrapper",
                  selectorGuids: ["c35742ae-fe7b-30cd-7962-6b4f8daecf3d"],
                },
                widthUnit: "PX",
                heightUnit: "AUTO",
                locked: false,
              },
            },
            {
              id: "a-63-n-3",
              actionTypeId: "TRANSFORM_ROTATE",
              config: {
                delay: 0,
                easing: "ease",
                duration: 500,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".button_icon-arrow.is-small",
                  selectorGuids: [
                    "4b7f30f4-18ba-b2d1-2e2b-6b55615c337b",
                    "21713d40-43b3-82aa-cdc3-617ea91a8f14",
                  ],
                },
                zValue: 180,
                xUnit: "DEG",
                yUnit: "DEG",
                zUnit: "deg",
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: true,
      createdOn: 1721983839419,
    },
    "a-64": {
      id: "a-64",
      title: "Blogpost TOC [Close]",
      actionItemGroups: [
        {
          actionItems: [
            {
              id: "a-64-n-2",
              actionTypeId: "STYLE_SIZE",
              config: {
                delay: 0,
                easing: "ease",
                duration: 500,
                target: {
                  selector: ".blogpost_navigation-toc-wrapper",
                  selectorGuids: ["c35742ae-fe7b-30cd-7962-6b4f8daecf3d"],
                },
                heightValue: 0,
                widthUnit: "PX",
                heightUnit: "px",
                locked: false,
              },
            },
            {
              id: "a-64-n-3",
              actionTypeId: "TRANSFORM_ROTATE",
              config: {
                delay: 0,
                easing: "ease",
                duration: 500,
                target: {
                  useEventTarget: "CHILDREN",
                  selector: ".button_icon-arrow.is-small",
                  selectorGuids: [
                    "4b7f30f4-18ba-b2d1-2e2b-6b55615c337b",
                    "21713d40-43b3-82aa-cdc3-617ea91a8f14",
                  ],
                },
                zValue: 0,
                xUnit: "DEG",
                yUnit: "DEG",
                zUnit: "deg",
              },
            },
          ],
        },
      ],
      useFirstGroupAsInitialState: false,
      createdOn: 1721983839419,
    },
    "a-65": {
      id: "a-65",
      title: "Blogpost [Scrolling]",
      continuousParameterGroups: [
        {
          id: "a-65-p",
          type: "SCROLL_PROGRESS",
          parameterLabel: "Scroll",
          continuousActionGroups: [
            {
              keyframe: 0,
              actionItems: [
                {
                  id: "a-65-n",
                  actionTypeId: "STYLE_SIZE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      selector: ".blogpost_navigation-bar-progress",
                      selectorGuids: ["fbd69e66-b529-7c84-18c9-6fbbfddfac95"],
                    },
                    widthValue: 0,
                    widthUnit: "%",
                    heightUnit: "PX",
                    locked: false,
                  },
                },
                {
                  id: "a-65-n-3",
                  actionTypeId: "STYLE_BACKGROUND_COLOR",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    globalSwatchId: "--grey--50",
                    target: {
                      useEventTarget: "SIBLINGS",
                      selector: ".blogpost_navigation-bar",
                      selectorGuids: ["899d7852-a785-f9e7-2902-fbae85d5d055"],
                    },
                    rValue: 248,
                    gValue: 248,
                    bValue: 248,
                    aValue: 1,
                  },
                },
              ],
            },
            {
              keyframe: 2,
              actionItems: [
                {
                  id: "a-65-n-4",
                  actionTypeId: "STYLE_BACKGROUND_COLOR",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    globalSwatchId: "--grey--700",
                    target: {
                      useEventTarget: "SIBLINGS",
                      selector: ".blogpost_navigation-bar",
                      selectorGuids: ["899d7852-a785-f9e7-2902-fbae85d5d055"],
                    },
                    rValue: 16,
                    gValue: 16,
                    bValue: 16,
                    aValue: 1,
                  },
                },
              ],
            },
            {
              keyframe: 100,
              actionItems: [
                {
                  id: "a-65-n-2",
                  actionTypeId: "STYLE_SIZE",
                  config: {
                    delay: 0,
                    easing: "",
                    duration: 500,
                    target: {
                      selector: ".blogpost_navigation-bar-progress",
                      selectorGuids: ["fbd69e66-b529-7c84-18c9-6fbbfddfac95"],
                    },
                    widthValue: 100,
                    widthUnit: "%",
                    heightUnit: "PX",
                    locked: false,
                  },
                },
              ],
            },
          ],
        },
      ],
      createdOn: 1721983985549,
    },
  },
  site: {
    mediaQueries: [
      { key: "main", min: 992, max: 10000 },
      { key: "medium", min: 768, max: 991 },
      { key: "small", min: 480, max: 767 },
      { key: "tiny", min: 0, max: 479 },
    ],
  },
});
