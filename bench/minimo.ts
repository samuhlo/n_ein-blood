// [CHECK] El cliente más pequeño que sirve de referencia: una línea de entrada, streaming y una
// herramienta. Dice cuánto cuesta Bun por sí solo, sin interfaz ni comprobaciones.
const base = process.env.BENCH_API ?? "http://127.0.0.1:4599/v1";
const { stdin, stdout } = process;
let line = "", busy = false;
const input: unknown[] = [];
const paint = (): void => { stdout.write(`\x1b[30;1H▸ ${line}\x1b[K`); };
const say = (text: string): void => { stdout.write(`\x1b[29;1H\x1b[2K${text}\n`); paint(); };

async function turn(): Promise<void> {
  const reply = await fetch(`${base}/responses`, { method: "POST", headers: { authorization: "Bearer banco", "content-type": "application/json" },
    body: JSON.stringify({ model: "gpt-6.2-sol", stream: true, store: false, input, tools: [{ type: "function", name: "bash", parameters: { type: "object" } }] }) });
  let pending = "", said = "";
  const calls: { call_id: string; arguments: string }[] = [], decoder = new TextDecoder();
  for await (const chunk of reply.body!) {
    pending += decoder.decode(chunk, { stream: true });
    const parts = pending.split("\n\n");
    pending = parts.pop() ?? "";
    for (const part of parts) {
      const data = part.split("\n").find((one) => one.startsWith("data:"))?.slice(5);
      if (!data || data.trim() === "[DONE]") continue;
      const event = JSON.parse(data);
      if (event.type === "response.output_text.delta") { said += event.delta; say(said.replaceAll("\n", " ")); }
      if (event.type === "response.output_item.done") { input.push(event.item); if (event.item.type === "function_call") calls.push(event.item); }
    }
  }
  for (const call of calls) {
    const out = await new Response(Bun.spawn(["bash", "-c", JSON.parse(call.arguments).command], { stdout: "pipe", stderr: "pipe" }).stdout).text();
    input.push({ type: "function_call_output", call_id: call.call_id, output: out });
  }
  if (calls.length > 0) await turn();
}

stdin.setRawMode(true);
stdin.setEncoding("utf8");
stdin.on("data", (data: string) => {
  for (const key of data) {
    if (key === "\x03") process.exit(0);
    if (key === "\x15") line = "";
    else if (key === "\r" && !busy) {
      input.push({ role: "user", content: [{ type: "input_text", text: line }] });
      line = "";
      busy = true;
      void turn().finally(() => { busy = false; });
    } else line += key;
  }
  paint();
});
stdout.write("\x1b[?1049h\x1b[2J");
paint();
