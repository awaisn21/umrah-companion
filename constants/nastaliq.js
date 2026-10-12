// nastaliq ink climbs far above and drops far below the baseline.
// android clips whatever falls outside the line box, so urdu text needs
// about 2.55x its font size as line height (measured on the bold cut).
export function urduLineHeight(fontSize)
{
    return Math.ceil(fontSize * 2.55);
}
