// =============================================================================
// [UI] LA GOTA
// El _ de la marca se derrite: las gotas crecen colgadas de él, se sueltan y
// caen en el charco del final. Se tratan como bolas que se funden entre sí y se
// pintan en semitono: lisas junto al _, que es sólido, y en puntos según se
// alejan. Con movimiento reducido queda un fotograma quieto.
// =============================================================================
import { clamp, halftone, lit, still } from "./halftone";

const FRAME_MS = 1000 / 30;
const GRAVITY = 520;
/** El ancho del _ en pantalla grande: todo lo demás se mide respecto a él. */
const FULL = 96;

/** Una gota: colgada mientras `hang` < 1; después cae y `fall` dice cuánto. */
type Drop = { x: number; size: number; hang: number; fall: number; speed: number; pace: number; wait: number };
type Ball = { x: number; y: number; r: number };

export function drip(canvas: HTMLCanvasElement, bar: Element): void {
	let drops: Drop[] = [];
	let ripple = 0;
	let left = 0;
	let right = 0;
	let top = 0;
	let floor = 0;
	let scale = 1;
	let neck = 0;

	const fresh = (slot: number, wait: number): Drop => {
		const size = (8 + Math.random() * 6) * scale;
		// Con su grosor, ninguna asoma por los lados del _.
		const room = size * 1.25;
		const at = left + (right - left) * ((slot + 0.5) / 4 + (Math.random() - 0.5) * 0.12);
		return { x: clamp(at, left + room, right - room), size, hang: 0, fall: 0, speed: 0, pace: 0.2 + Math.random() * 0.2, wait };
	};

	const measure = (): void => {
		const area = canvas.getBoundingClientRect();
		const from = bar.getBoundingClientRect();
		left = from.left - area.left;
		right = from.right - area.left;
		top = from.bottom - area.top;
		floor = area.height - 16;
		scale = (right - left) / FULL;
		neck = 74 * scale;
	};

	const step = (seconds: number): void => {
		ripple = Math.max(0, ripple - seconds * 1.4);
		drops = drops.map((drop, slot) => {
			if (drop.wait > 0) return { ...drop, wait: drop.wait - seconds };
			if (drop.hang < 1) return { ...drop, hang: Math.min(1, drop.hang + seconds * drop.pace) };
			const speed = drop.speed + GRAVITY * seconds;
			const fall = drop.fall + speed * seconds;
			if (top + neck + fall < floor) return { ...drop, fall, speed };
			ripple = 1;
			return fresh(slot, 0.2 + Math.random() * 1.6);
		});
	};

	const balls = (): Ball[] => {
		const all: Ball[] = [];
		for (const drop of drops) {
			if (drop.wait > 0) continue;
			if (drop.hang < 1) {
				// Sale de la película del _ sin aparecer de golpe; el cuello se estira y la gota engorda en la punta.
				const born = Math.min(1, drop.hang * 4);
				const reach = neck * drop.hang ** 2.2;
				all.push({ x: drop.x, y: top + reach, r: drop.size * (0.45 + 0.55 * drop.hang) * born });
				all.push({ x: drop.x, y: top + reach * 0.45, r: drop.size * 0.52 * (1.1 - drop.hang * 0.6) * born });
				all.push({ x: drop.x, y: top, r: drop.size * 0.62 * born });
			} else {
				// Al soltarse, el cuello se recoge hacia arriba mientras la gota gana cola.
				const loose = Math.min(1, drop.speed / (GRAVITY * 0.22));
				const y = top + neck + drop.fall;
				all.push({ x: drop.x, y, r: drop.size });
				all.push({ x: drop.x, y: y - drop.size * (0.9 + drop.speed / 700), r: drop.size * 0.5 * loose });
				all.push({ x: drop.x, y: top + neck * 0.45 * (1 - loose), r: drop.size * 0.26 * (1 - loose) });
				all.push({ x: drop.x, y: top, r: drop.size * 0.62 * (1 - loose) });
			}
		}
		return all;
	};

	const draw = (time: number): void => {
		const all = balls();
		const middle = (left + right) / 2;
		const reach = Math.min(middle - 6, canvas.clientWidth - middle - 6, 128);
		const melt = 34 * scale;
		const cell = clamp(4.2 * scale, 2.6, 4.2);
		halftone(canvas, cell, (x, y, dot) => {
			// La primera fila pisa el _: si empezara justo debajo, se vería la junta.
			if (y < top - cell) return;
			let sum = 0;
			let gx = 0;
			let gy = 0;
			for (const ball of all) {
				const dx = x - ball.x;
				const dy = y - ball.y;
				const near = dx * dx + dy * dy + 0.01;
				if (near > ball.r * ball.r * 16) continue;
				const pull = (ball.r * ball.r) / near;
				sum += pull;
				gx += (pull * dx) / near;
				gy += (pull * dy) / near;
			}
			// La película que moja el canto del _: más fina en las puntas, para que no acabe en escalón.
			// Se descuenta el radio del punto: cuenta lo que pinta, no su centro.
			const rim = Math.min(x - left, right - x) - cell * 0.64;
			if (rim > 0 && y < top + melt) {
				const depth = scale * (7 + 2.5 * Math.sin(x / (9 * scale) + time * 1.1)) * Math.min(1, rim / (14 * scale));
				const pull = 1.7 * Math.exp((top - y) / (depth + 0.01));
				sum += pull;
				gy += pull / (depth + 0.01);
			}
			// Dentro de la pala nada pasa del ancho del _.
			if (sum > 1 && (y > top + melt || rim > 0)) {
				const steep = Math.hypot(gx, gy) || 1;
				// En el centro la normal mira de frente; en el borde, hacia fuera.
				const edge = clamp(1.15 / Math.sqrt(sum));
				dot.hot = true;
				const light = lit((gx / steep) * edge, (gy / steep) * edge);
				// Pegado al _ es liso como él; la trama se abre poco a poco al alejarse.
				const solid = clamp(1 - (y - top) / melt);
				dot.light = solid > 0 ? Math.min(light, 0.92) * (1 - solid) + 1.3 * solid : light;
				if (solid > 0 && dot.light > 0.93) dot.light = Math.max(dot.light, 1.01);
				return;
			}
			const across = (x - middle) / reach;
			if (Math.abs(across) >= 1) return;
			const bulge = Math.sqrt(1 - across * across);
			const surface = floor + 8 - 9 * bulge + Math.sin(across * 16 - time * 9) * ripple * 3 * bulge;
			if (y < surface || y > floor + 8 + 5 * bulge) return;
			dot.hot = true;
			dot.light = 0.28 + 0.5 * Math.max(0, 1 - Math.abs(across + 0.35) * 1.5) + (y - surface < cell ? 0.28 : 0);
		});
	};

	const start = (): void => {
		measure();
		drops = [0.94, 0.3, 0.72, 0.1].map((hang, slot) => ({ ...fresh(slot, 0), hang }));
	};

	if (still()) {
		new ResizeObserver(() => { start(); draw(0); }).observe(canvas);
		return;
	}

	let running = false;
	let last = 0;
	const loop = (now: number): void => {
		if (!running) return;
		if (now - last >= FRAME_MS) {
			step(Math.min(0.05, (now - last) / 1000));
			last = now;
			draw(now / 1000);
		}
		requestAnimationFrame(loop);
	};
	new ResizeObserver(start).observe(canvas);
	// Fuera de la vista no gasta.
	new IntersectionObserver((entries) => {
		const visible = entries.at(-1)?.isIntersecting ?? false;
		if (visible === running) return;
		running = visible;
		if (visible) requestAnimationFrame(loop);
	}).observe(canvas);
}
