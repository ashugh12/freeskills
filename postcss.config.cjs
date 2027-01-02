/** The build looks for plugins from its own folder, so the address must be a full one. */
module.exports = { plugins: { [`${process.cwd()}/lib/palette-plugin.cjs`]: {} } };
