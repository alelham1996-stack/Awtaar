// The curved sheet is a two-dimensional drawing of a spatial slice.
// The drawing leaves out time and one spatial dimension.
// The downward dip is a direction in the drawing, not a direction in space.
// OpenStax Astronomy 2e, §24.1:
// https://openstax.org/books/astronomy-2e/pages/24-1-introducing-general-relativity

export const SHEET = {
    represents: 'spatial-slice',
    hidden: ['time', 'one-spatial-dimension']
}

export function gradeSheetMeaning(choice) {
    return choice === 'hidden-dimensions'
}
