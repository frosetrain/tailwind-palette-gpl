import { clampRgb, converter, parse } from "culori";
import colors from "tailwindcss/colors";
const fs = require("node:fs");

const colorToRgb = (value) => {
    const parsed = typeof value === "string" ? parse(value) : value;
    const clamped = clampRgb(parsed);
    const rgbColor = converter("rgb")(clamped);

    return `${Math.round(rgbColor.r * 255)}\t${Math.round(rgbColor.g * 255)}\t${Math.round(rgbColor.b * 255)}`;
};

let gplContent = `GIMP Palette
Name: Tailwind CSS
Columns: 11
#
`;

let endContent = "";

for (const [colorName, steps] of Object.entries(colors)) {
    if (colorName === "inherit" || colorName === "current" || colorName === "transparent") continue;

    if (typeof steps === "string") {
        const rgb = colorToRgb(steps);
        endContent += `${rgb}\t${colorName}\n`;
    } else {
        for (const [step, oklchStr] of Object.entries(steps)) {
            const rgb = colorToRgb(oklchStr);
            gplContent += `${rgb}\t${colorName}-${step}\n`;
        }
    }
}

fs.writeFile("Tailwind.gpl", gplContent + endContent, (err) => {
    if (err) {
        console.error(err);
    }
});
