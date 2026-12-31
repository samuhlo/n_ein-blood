// [UI] LA VISTA LOCAL DEL ENCARGO -> Estado, comprobaciones, sesiones y diseños. Sale de pi-package/workspace de n_ein;
// lo del proyecto se dibuja como texto, nunca como HTML de confianza.

async function showDesigns(token) {
  const host = document.querySelector("#designs");
  const warn = (error) => {
    document.querySelector("#error").textContent = String(error);
  };
  const list = async () => {
    try {
      const data = await api("/designs");
      host.replaceChildren();
      if (!data.designs.length)
        host.append(el("p", "Aquí aparecerán las variantes de diseño que prepares con n_ein."));
      for (const d of data.designs) {
        const b = el("button", d.title);
        b.onclick = () => {
          open(d.slug);
        };
        host.append(b);
      }
      if (data.invalid.length)
        host.append(el("p", `Diseños no legibles: ${data.invalid.join(", ")}`));
    } catch (e) {
      warn(e);
    }
  };
  let picked;
  const open = async (slug, file) => {
    try {
      const data = await api(`/design?slug=${encodeURIComponent(slug)}`), d = data.design, selected = file ?? d.chosen ?? d.artboards[0].file;
      if (picked)
        window.removeEventListener("message", picked);
      host.replaceChildren();
      const back = el("button", "Todos los diseños");
      back.onclick = () => {
        list();
      };
      host.append(back, el("h3", d.title), el("p", d.brief));
      for (const a of d.artboards) {
        const b = el("button", `${d.chosen === a.file ? "✓ " : ""}${a.title}`);
        b.title = a.tradeoff;
        b.onclick = () => {
          open(slug, a.file);
        };
        host.append(b);
      }
      const frame = document.createElement("iframe");
      frame.title = "Variante de diseño";
      frame.sandbox.add("allow-scripts");
      frame.referrerPolicy = "no-referrer";
      frame.style.cssText = "width:100%;height:580px;border:1px solid #555;background:white";
      frame.src = `/artboard?slug=${encodeURIComponent(slug)}&file=${encodeURIComponent(selected)}&token=${encodeURIComponent(token)}`;
      host.append(frame);
      const post = async (body) => {
        try {
          await api(`/design?slug=${encodeURIComponent(slug)}`, body);
          await open(slug, selected);
        } catch (e) {
          warn(e);
        }
      };
      const choose = el("button", d.chosen === selected ? "Dirección elegida" : "Elegir esta dirección");
      choose.disabled = d.chosen === selected;
      choose.onclick = () => {
        post({ action: "choose", file: selected });
      };
      host.append(choose);
      const request = el("button", "Preparar implementación / comentarios");
      request.onclick = () => {
        const message = `Trabaja sobre el diseño docs/design/${slug}. Dirección: ${selected}. ${d.chosen === selected ? "Implementa la dirección elegida y aplica los comentarios abiertos dentro del alcance acordado." : "Revisa esta alternativa; todavía no autoriza implementarla."} Consulta el manifiesto y comments.json antes de cambiar código.`;
        const text = el("pre", message);
        host.append(text);
        navigator.clipboard?.writeText(message).catch(() => {});
      };
      host.append(request, el("p", "Copia el encargo a la conversación para que el agente continúe. Señala un elemento del boceto y escribe tu comentario."));
      const target = el("small", "Sin elemento señalado"), input = document.createElement("textarea"), image = document.createElement("input");
      input.placeholder = "Qué quieres cambiar";
      input.setAttribute("aria-label", "Comentario sobre el diseño");
      input.style.cssText = "display:block;width:95%;min-height:80px";
      image.type = "file";
      image.accept = "image/png,image/jpeg";
      image.setAttribute("aria-label", "Captura opcional");
      let selector = "", excerpt = "";
      picked = (e) => {
        if (e.source !== frame.contentWindow || e.data?.kind !== "nein-design-pick" || e.data.file !== selected)
          return;
        selector = String(e.data.selector).slice(0, 500);
        excerpt = String(e.data.excerpt).slice(0, 500);
        target.textContent = `Elemento: ${excerpt || selector}`;
      };
      window.addEventListener("message", picked);
      const screenshot = async () => {
        const f = image.files?.[0];
        if (!f)
          return;
        if (f.size > 2000000)
          throw new Error("La captura debe ocupar menos de 2 MB");
        const bytes = new Uint8Array(await f.arrayBuffer());
        let binary = "";
        for (const b of bytes)
          binary += String.fromCharCode(b);
        return { type: f.type, data: btoa(binary) };
      };
      const add = el("button", "Guardar comentario");
      add.onclick = () => {
        screenshot().then((s) => post({
          action: "comment",
          file: selected,
          selector,
          excerpt,
          text: input.value,
          screenshot: s
        })).catch(warn);
      };
      host.append(target, input, image, add);
      for (const c of data.comments.filter((c) => c.file === selected)) {
        const row = el("article");
        row.append(el("b", c.status === "resolved" ? "Resuelto" : "Pendiente"), el("p", c.text), el("small", c.excerpt || c.selector));
        if (c.screenshot) {
          const img = document.createElement("img");
          img.alt = "Captura del comentario";
          img.style.maxWidth = "100%";
          img.src = `/image?slug=${encodeURIComponent(slug)}&file=${encodeURIComponent(c.screenshot)}&token=${encodeURIComponent(token)}`;
          row.append(img);
        }
        host.append(row);
      }
      const impl = d.implementation;
      if (impl?.file === selected) {
        host.append(el("h3", impl.status === "implemented" ? "Implementación entregada" : "Implementación en curso"), el("p", impl.note));
        if (impl.preview) {
          const preview = document.createElement("iframe");
          preview.title = "Aplicación implementada";
          preview.src = impl.preview;
          preview.sandbox.add("allow-scripts", "allow-forms");
          if (new URL(impl.preview).origin !== location.origin)
            preview.sandbox.add("allow-same-origin");
          preview.referrerPolicy = "no-referrer";
          preview.style.cssText = frame.style.cssText;
          host.append(el("h3", "Comparar con la aplicación"), preview);
          const link = el("a", "Abrir aplicación en otra pestaña");
          link.href = impl.preview;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          host.append(link);
        }
        if (impl.status === "implemented" && d.chosen === selected) {
          const note = document.createElement("textarea");
          note.placeholder = "Qué comprobaste: pantallas, vacío, carga, error y recuperación";
          note.setAttribute("aria-label", "Comprobación visual");
          const accept = el("button", "Registrar comprobación visual");
          accept.onclick = () => {
            screenshot().then((s) => post({
              action: "accept",
              file: selected,
              note: note.value,
              screenshot: s
            })).catch(warn);
          };
          host.append(el("h3", "Comprobación visual"), note, accept);
        }
      }
      if (d.acceptance) {
        host.append(el("p", `${d.acceptanceCurrent ? "Comprobación visual registrada para este código" : "Comprobación visual histórica; hay que contrastarla con el estado actual"}: ${d.acceptance.note}`));
      }
    } catch (e) {
      warn(e);
    }
  };
  await list();
}


var key = "nein-work-token";
var token = location.hash.slice(1) || sessionStorage.getItem(key) || "";
if (token) {
  sessionStorage.setItem(key, token);
  history.replaceState(null, "", location.pathname);
}
async function api(path, body) {
  const r = await fetch(path, {
    method: body === undefined ? "GET" : "POST",
    headers: {
      authorization: `Bearer ${token}`,
      ...body === undefined ? {} : { "content-type": "application/json" }
    },
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  if (!r.ok)
    throw new Error(await r.text());
  return r.json();
}
function el(tag, text = "") {
  const n = document.createElement(tag);
  n.textContent = text;
  return n;
}
var label = {
  verified: "comprobación superada",
  stale: "evidencia obsoleta",
  failed: "comprobación fallida",
  unknown: "vigencia desconocida"
};
var generation = 0;
async function refresh() {
  const mine = ++generation;
  try {
    const data = await api(`/state?query=${encodeURIComponent(document.querySelector("#search").value)}`), w = data.work;
    if (mine !== generation)
      return;
    const box = document.querySelector("#work");
    box.replaceChildren(el("p", w.objective || "Sin documento activo"));
    const tasks = el("section");
    tasks.append(el("h2", "TAREAS"));
    for (const t of w.tasks)
      tasks.append(el("p", `${t.done ? "Implementado" : "Pendiente"} · ${t.text}`));
    box.append(tasks);
    const section = el("section");
    section.append(el("h2", "PETICIONES Y EVIDENCIA"), el("small", "El resultado acredita la ejecución. El alcance de cada prueba está declarado por el agente; comprueba que cubre lo pedido."));
    const table = el("table"), head = el("tr");
    for (const t of ["Petición / tarea", "Estado", "Comprobación"])
      head.append(el("th", t));
    table.append(head);
    for (const c of w.criteria) {
      const e = w.evidence.find((e) => e.criterion === c.text), r = el("tr");
      r.append(el("td", c.text), el("td", e ? label[e.state] : "Sin comprobar"));
      const detail = el("td");
      if (e) {
        const d = el("details");
        d.append(el("summary", e.command.join(" ")), el("pre", `exit: ${e.exit ?? "desconocido"}
${e.ended}
${e.error ?? ""}
Log: ${e.log}`));
        detail.append(d);
      }
      r.append(detail);
      table.append(r);
    }
    section.append(table);
    box.append(section);
    if (w.invalid || w.omitted)
      box.append(el("p", `${w.invalid} registros no legibles · ${w.omitted} históricos omitidos`));
    box.append(el("h2", "SIGUIENTE PASO"), el("p", w.next || "Sin publicar"));
    const sessions = document.querySelector("#sessions");
    sessions.replaceChildren();
    for (const s of data.sessions.sessions) {
      const row = el("article");
      row.append(el("b", `${s.objective || "Sin objetivo publicado"}`), el("p", `${s.progress}
Siguiente: ${s.next || "sin publicar"}`), el("small", `${s.recordedAt}${s.stale ? " · resumen antiguo" : ""} · ${s.id}`));
      sessions.append(row);
    }
    document.querySelector("#error").textContent = "";
  } catch (e) {
    document.querySelector("#error").textContent = String(e);
  }
}
document.querySelector("#refresh").addEventListener("click", refresh);
var searchTimer;
document.querySelector("#search").addEventListener("input", () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(refresh, 150);
});
refresh();
showDesigns(token);
export {
  api,
  el
};
