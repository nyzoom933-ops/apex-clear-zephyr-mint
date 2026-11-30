import { o as __toESM } from "../_runtime.mjs";
import { S as require_jsx_runtime, Y as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/signature-pad-CBVvMLmj.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function SignaturePad({ onChange }) {
	const ref = (0, import_react.useRef)(null);
	const drawing = (0, import_react.useRef)(false);
	const last = (0, import_react.useRef)(null);
	const notify = (0, import_react.useRef)(onChange);
	notify.current = onChange;
	(0, import_react.useEffect)(() => {
		const canvas = ref.current;
		if (!canvas) return;
		const pointer = typeof window.PointerEvent === "function";
		function paint() {
			const current = ref.current;
			const ctx = current?.getContext("2d");
			if (!current || !ctx) return null;
			const rect = current.getBoundingClientRect();
			const width = Math.max(1, Math.round(rect.width || current.clientWidth || 300));
			const height = Math.max(1, Math.round(rect.height || current.clientHeight || 128));
			const scale = Math.min(window.devicePixelRatio || 1, 2);
			if (current.width !== Math.round(width * scale) || current.height !== Math.round(height * scale)) {
				current.width = Math.round(width * scale);
				current.height = Math.round(height * scale);
			}
			ctx.setTransform(scale, 0, 0, scale, 0, 0);
			ctx.lineWidth = 2.5;
			ctx.lineCap = "round";
			ctx.lineJoin = "round";
			ctx.strokeStyle = "#17201c";
			return ctx;
		}
		function locate(source) {
			const current = ref.current;
			if (!current) return {
				x: 0,
				y: 0
			};
			const rect = current.getBoundingClientRect();
			return {
				x: source.clientX - rect.left,
				y: source.clientY - rect.top
			};
		}
		function ink(from, to) {
			const ctx = paint();
			if (!ctx) return;
			ctx.beginPath();
			ctx.moveTo(from.x, from.y);
			ctx.lineTo(to.x, to.y);
			ctx.stroke();
		}
		function publish() {
			const current = ref.current;
			const ctx = current?.getContext("2d");
			if (!current || !ctx) return;
			try {
				const pixels = ctx.getImageData(0, 0, current.width, current.height).data;
				let marked = false;
				for (let index = 3; index < pixels.length; index += 16) if (pixels[index] > 8) {
					marked = true;
					break;
				}
				notify.current(marked ? current.toDataURL("image/png") : null);
			} catch {
				notify.current(null);
			}
		}
		function down(point, event) {
			event?.preventDefault();
			paint();
			drawing.current = true;
			last.current = point;
			ink(point, {
				x: point.x + .01,
				y: point.y + .01
			});
		}
		function move(point, event) {
			if (!drawing.current || !last.current) return;
			event?.preventDefault();
			ink(last.current, point);
			last.current = point;
		}
		function up() {
			if (!drawing.current) return;
			drawing.current = false;
			last.current = null;
			publish();
		}
		function onPointerDown(event) {
			if (event.pointerType === "mouse" && event.button !== 0) return;
			try {
				canvas.setPointerCapture(event.pointerId);
			} catch {}
			down(locate(event), event);
		}
		function onPointerMove(event) {
			move(locate(event), event);
		}
		function onMouseDown(event) {
			if (event.button !== 0) return;
			down(locate(event), event);
		}
		function onMouseMove(event) {
			move(locate(event), event);
		}
		function onTouchStart(event) {
			const touch = event.changedTouches[0];
			if (!touch) return;
			down(locate(touch), event);
		}
		function onTouchMove(event) {
			const touch = event.changedTouches[0];
			if (!touch) return;
			move(locate(touch), event);
		}
		paint();
		if (pointer) {
			canvas.addEventListener("pointerdown", onPointerDown);
			canvas.addEventListener("pointermove", onPointerMove);
			canvas.addEventListener("pointerup", up);
			canvas.addEventListener("pointercancel", up);
		} else {
			canvas.addEventListener("mousedown", onMouseDown);
			window.addEventListener("mousemove", onMouseMove);
			window.addEventListener("mouseup", up);
			canvas.addEventListener("touchstart", onTouchStart, { passive: false });
			canvas.addEventListener("touchmove", onTouchMove, { passive: false });
			canvas.addEventListener("touchend", up);
			canvas.addEventListener("touchcancel", up);
		}
		window.addEventListener("resize", paint);
		return () => {
			canvas.removeEventListener("pointerdown", onPointerDown);
			canvas.removeEventListener("pointermove", onPointerMove);
			canvas.removeEventListener("pointerup", up);
			canvas.removeEventListener("pointercancel", up);
			canvas.removeEventListener("mousedown", onMouseDown);
			window.removeEventListener("mousemove", onMouseMove);
			window.removeEventListener("mouseup", up);
			canvas.removeEventListener("touchstart", onTouchStart);
			canvas.removeEventListener("touchmove", onTouchMove);
			canvas.removeEventListener("touchend", up);
			canvas.removeEventListener("touchcancel", up);
			window.removeEventListener("resize", paint);
		};
	}, []);
	function clear() {
		const canvas = ref.current;
		const ctx = canvas?.getContext("2d");
		if (!canvas || !ctx) return;
		ctx.setTransform(1, 0, 0, 1, 0, 0);
		ctx.clearRect(0, 0, canvas.width, canvas.height);
		notify.current(null);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-1",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
			ref,
			className: "h-32 w-full rounded-md border border-border bg-white",
			style: { touchAction: "none" }
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "mt-1 text-sm font-semibold text-primary",
			onClick: clear,
			children: "Clear"
		})]
	});
}
//#endregion
export { SignaturePad as t };
