# Cursor artwork

The site uses static SVG cursor files through CSS `cursor: url(...)` declarations. No follower element, animation script, or cursor component is used.

Artwork source: [Pixelarticons](https://github.com/halfmage/pixelarticons), by Gerrit Halfmann, MIT License.

The original SVG paths are retained and colored for light/dark surfaces in this portfolio. The CSS uses browser-native cursor fallbacks when a custom SVG cursor is unsupported, and does not override cursors on coarse/touch input.
