const fs = require("fs");
const path = require("path");
const { Resvg } = require("@resvg/resvg-js");

const ASSETS_DIR = path.join(__dirname, "../assets");
const FONT_FAMILY = "IBM Plex Mono";
const FONT_FILES = ["IBMPlexMono-Medium.ttf", "IBMPlexMono-Bold.ttf"].map(
    (file) => path.join(ASSETS_DIR, "fonts", file),
);

const CARD = { width: 1200, height: 630, margin: 100, headerHeight: 68 };
const TITLE = {
    maxWidth: CARD.width - 2 * CARD.margin,
    maxHeight: 400,
    maxSize: 128,
    lineHeight: 1.08,
    letterSpacing: -0.04,
};
const CHAR_WIDTH = 0.6 + TITLE.letterSpacing;
const keepTogether = (text) => text.replaceAll(" ", "\u00a0");

const css = fs.readFileSync(path.join(ASSETS_DIR, "css/style.css"), "utf-8");
const themeColor = (name) => css.match(`--${name}-color: ([^;]+);`)[1];

function renderPng(svg, { width, background }) {
    return new Resvg(svg, {
        background,
        fitTo: { mode: "width", value: width },
        font: {
            fontFiles: FONT_FILES,
            loadSystemFonts: false,
            defaultFontFamily: FONT_FAMILY,
        },
    })
        .render()
        .asPng();
}

function wrapWords(words, maxChars) {
    const lines = [];
    for (const word of words) {
        const line = lines.length ? `${lines.at(-1)} ${word}` : word;
        if (lines.length && line.length <= maxChars) {
            lines[lines.length - 1] = line;
        } else {
            lines.push(word);
        }
    }
    return lines;
}

/** Relies on the font being monospaced: line width is just a character count. */
function fitTitle(title) {
    const words = title.split(" ");
    const longestWord = Math.max(...words.map((word) => word.length));
    let best = { size: 0 };

    for (let chars = longestWord; chars <= title.length; chars++) {
        const lines = wrapWords(words, chars);
        const size = Math.min(
            TITLE.maxSize,
            TITLE.maxWidth / (chars * CHAR_WIDTH),
            TITLE.maxHeight / (lines.length * TITLE.lineHeight),
        );
        if (size > best.size) best = { size, lines };
    }
    return best;
}

function escapeXml(value) {
    return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
}

function renderCard({ title, accent = "", siteTitle }) {
    if (!title.includes(accent)) {
        throw new Error(`Accent "${accent}" is not in the title: ${title}`);
    }

    const typeset = (text) => text.replace(/(?<=\w)'/g, "’");
    const accentText = keepTogether(typeset(accent));
    const titleText = typeset(title)
        .replace(typeset(accent), accentText)
        .replace(/ -(?= )|\(.*?\)/g, keepTogether);

    const { size, lines } = fitTitle(titleText);
    const lineHeight = size * TITLE.lineHeight;
    const letterSpacing = size * TITLE.letterSpacing;
    const top =
        (CARD.height - CARD.headerHeight - lines.length * lineHeight) / 2;
    const right = CARD.width - CARD.margin;
    const accentColor = themeColor("accent");

    const titleLines = lines.map((line, i) => {
        const y = top + CARD.headerHeight + lineHeight * (i + 0.8);
        const content = accent
            ? escapeXml(line).replace(
                  escapeXml(accentText),
                  `<tspan fill="${accentColor}">$&</tspan>`,
              )
            : escapeXml(line);
        return `<text x="${right - letterSpacing}" y="${y}">${content}</text>`;
    });

    return renderPng(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${CARD.width} ${CARD.height}" fill="${themeColor("text")}" font-family="${FONT_FAMILY}" text-anchor="end">
            <text x="${right}" y="${top + 40}" font-size="40" font-weight="500"${accent ? "" : ` fill="${accentColor}"`}>${escapeXml(siteTitle)}</text>
            <g font-size="${size}" font-weight="700" letter-spacing="${letterSpacing}">${titleLines.join("")}</g>
        </svg>`,
        { width: CARD.width, background: themeColor("bg") },
    );
}

module.exports = { renderPng, renderCard };
