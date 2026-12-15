// A secreted protein moves rough ER, then Golgi, then a vesicle, then the plasma membrane.
// OpenStax Biology 2e, §4.4:
// https://openstax.org/books/biology-2e/pages/4-4-the-endomembrane-system-and-proteins

export const SECRETORY_PATH = ['rough-er', 'golgi', 'vesicle', 'membrane']

export function gradeSecretory(choice) {
    return choice === 'er-golgi-membrane'
}
