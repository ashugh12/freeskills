/** While the styles are built, each lavender becomes a variable with the same colour behind it. So a theme can change all of them, and the files stay easy to read. */
const list = new Set(require("./palette.json").all);
const plugin = () => ({ postcssPlugin: "palette", Declaration(d) { if (d.value.includes("#") && !d.value.includes("--p-")) { const v = d.value.replace(/#[0-9a-f]{6}\b/gi, (h) => (list.has(h.toLowerCase()) ? `var(--p-${h.slice(1).toLowerCase()}, ${h})` : h)); if (v !== d.value) d.value = v; } } });
plugin.postcss = true;
module.exports = plugin;
