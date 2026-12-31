// [UI] GRABADOS -> Cronómetro, esferas y candado, dichos como luz para halftone.ts.
import { type Shade, clamp, lit } from "./halftone";

/** Cronómetro centrado en un cuadrado de lado `size`. `hot` tiñe la caja. */
export function stopwatch(size: number, hot: boolean): Shade {
	const middle = size / 2;
	const unit = size * 0.43;
	return (px, py, dot) => {
		const x = (px - middle) / unit;
		const y = (py - middle - size * 0.045) / unit;
		const r = Math.hypot(x, y);
		if (r > 0.97) {
			const crown = Math.abs(x) < 0.13 && y < -0.9 && y > -1.16;
			// El pulsador del lado, girado 45 grados.
			const u = (x + y) * Math.SQRT1_2;
			const v = (x - y) * Math.SQRT1_2;
			const side = Math.abs(u) < 0.07 && v > 0.9 && v < 1.09;
			if (!crown && !side) return;
			dot.hot = hot;
			dot.light = 0.75 - Math.abs(crown ? x : u) * 5 + (crown && y < -1.09 ? 0.3 : 0);
			return;
		}
		if (r > 0.8) {
			// La caja es un anillo redondo: su normal va del canto de dentro al de fuera.
			const bend = clamp((r - 0.885) / 0.09, -1, 1);
			dot.hot = hot;
			dot.light = lit((x / r) * bend, (y / r) * bend);
			return;
		}
		const turn = (Math.atan2(y, x) / (Math.PI * 2)) * 60;
		const mark = Math.round(turn);
		const major = mark % 5 === 0;
		if (r > (major ? 0.58 : 0.67) && r < 0.75 && Math.abs(turn - mark) < (major ? 0.2 : 0.13)) return;
		dot.light = 0.62 - r * 0.22 + 0.1 * Math.sin(r * 90) - (x + y) * 0.1;
	};
}

type Crater = readonly [x: number, y: number, size: number];

/** Una esfera de radio `radius` con cráteres suaves. */
export function sphere(cx: number, cy: number, radius: number, hot: boolean, craters: readonly Crater[] = []): Shade {
	return (px, py, dot) => {
		const x = (px - cx) / radius;
		const y = (py - cy) / radius;
		if (x * x + y * y > 1) return;
		let nx = x;
		let ny = y;
		for (const [ox, oy, size] of craters) {
			const dx = (x - ox) / size;
			const dy = (y - oy) / size;
			const d = Math.hypot(dx, dy);
			if (d >= 1) continue;
			nx -= dx * 0.55 * Math.sin(d * Math.PI);
			ny -= dy * 0.55 * Math.sin(d * Math.PI);
		}
		const length = Math.max(1, Math.hypot(nx, ny));
		dot.hot = hot;
		dot.light = lit(nx / length, ny / length);
	};
}

/** Candado en un cuadrado de lado `size`; `open` de 0 a 1 levanta el arco. */
export function padlock(size: number, open: number): Shade {
	const unit = size / 2;
	const lift = 0.3 * open;
	return (px, py, dot) => {
		const x = (px - unit) / unit;
		const y = (py - unit) / unit;
		if (Math.abs(x) < 0.56 && y > -0.06 && y < 0.78) {
			if (Math.hypot(x, y - 0.28) < 0.095 || (Math.abs(x) < 0.045 && y > 0.28 && y < 0.52)) {
				dot.hot = true;
				dot.light = 0.85;
				return;
			}
			const bevel = Math.min(0.56 - Math.abs(x), y + 0.06, 0.78 - y);
			dot.light = bevel < 0.06 ? (x < -0.5 || y < 0 ? 0.95 : 0.2) : 0.5 - x * 0.22 - (y - 0.3) * 0.3 + 0.07 * Math.sin(y * 85);
			return;
		}
		// El arco: medio anillo sobre dos patas. Abierto, la derecha queda fuera del cuerpo.
		const sy = y + 0.3 + lift;
		const away = sy < 0 ? Math.hypot(x, sy) : Math.abs(x);
		const bend = (away - 0.36) / 0.09;
		if (Math.abs(bend) > 1 || sy > (x > 0 ? 0.24 : 0.3 + lift)) return;
		dot.hot = open > 0.5;
		dot.light = lit((sy < 0 ? x / away : Math.sign(x)) * bend, (sy < 0 ? sy / away : 0) * bend);
	};
}
