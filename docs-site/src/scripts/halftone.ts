// =============================================================================
// [UI] SEMITONO
// Los grabados de la portada: una función dice cuánta luz hay en cada punto y
// aquí se convierte en una trama de puntos. Nada es una imagen: se dibujan al
// tamaño y la densidad de cada pantalla.
// =============================================================================

const PEACH = "#ff9160";
const PALE = "#ffd0b5";
const CONCRETE = "#e9e0dc";

/** Luz de 0 a 1 en un punto; por encima, los puntos se tocan y queda color liso. `hot` dice si va en melocotón. */
export type Dot = { light: number; hot: boolean };
export type Shade = (x: number, y: number, dot: Dot) => void;

export const clamp = (n: number, low = 0, high = 1): number => Math.min(high, Math.max(low, n));
export const still = (): boolean => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Dibuja `shade` en puntos separados `cell` píxeles. Las filas alternas van corridas medio punto. */
export function halftone(canvas: HTMLCanvasElement, cell: number, shade: Shade): void {
	const pen = canvas.getContext("2d");
	if (!pen) return;
	const scale = Math.min(devicePixelRatio || 1, 2);
	const width = canvas.clientWidth;
	const height = canvas.clientHeight;
	// Asignar el tamaño vacía el lienzo, aunque sea el mismo.
	canvas.width = Math.round(width * scale);
	canvas.height = Math.round(height * scale);
	pen.scale(scale, scale);

	const dot: Dot = { light: 0, hot: false };
	const cold = new Path2D();
	const hot = new Path2D();
	const bright = new Path2D();
	const step = cell * 0.866;
	let row = 0;
	for (let y = step / 2; y < height; y += step, row++) {
		for (let x = row % 2 ? cell : cell / 2; x < width; x += cell) {
			dot.light = 0;
			dot.hot = false;
			shade(x, y, dot);
			if (dot.light < 0.03) continue;
			const radius = cell * 0.56 * Math.sqrt(clamp(dot.light, 0, 1.3));
			const path = !dot.hot ? cold : dot.light > 0.93 && dot.light <= 1 ? bright : hot;
			path.moveTo(x + radius, y);
			path.arc(x, y, radius, 0, Math.PI * 2);
		}
	}
	pen.fillStyle = CONCRETE;
	pen.fill(cold);
	pen.fillStyle = PEACH;
	pen.fill(hot);
	pen.fillStyle = PALE;
	pen.fill(bright);
}

/** Luz sobre una superficie cuya normal es (nx, ny) en pantalla: el foco está arriba a la izquierda. */
export function lit(nx: number, ny: number): number {
	const nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny));
	const facing = Math.max(0, -0.5 * nx - 0.55 * ny + 0.67 * nz);
	return clamp(0.1 + 0.72 * facing + 0.6 * facing ** 18);
}

/** Dibuja al entrar en pantalla y al cambiar de tamaño. */
export function onView(canvas: HTMLCanvasElement, draw: () => void): void {
	let seen = false;
	new IntersectionObserver((entries) => {
		seen = entries.at(-1)?.isIntersecting ?? false;
		if (seen) draw();
	}, { rootMargin: "120px" }).observe(canvas);
	new ResizeObserver(() => { if (seen) draw(); }).observe(canvas);
}
