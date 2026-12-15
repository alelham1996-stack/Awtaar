/*
 * Keep Tab inside an open dialog.
 * Elements with tabindex="-1" stay out of the tab order
 * so a roving grid cell is the only tile reached by Tab.
 */

const TAB_SELECTOR = [
    'a[href]',
    'button:not([disabled]):not([tabindex="-1"])',
    'input:not([disabled])',
    'select:not([disabled])',
    'textarea:not([disabled])'
].join(',')


export function tabbableIn(
    container
) {

    return [...container.querySelectorAll(TAB_SELECTOR)]
        .filter(
            element => !element.closest('[hidden]')
        )
}


export function keepFocusIn(
    event,
    container
) {

    if (
        event.key !== 'Tab' ||
        !container
    ) {

        return false
    }

    const items =
        tabbableIn(container)

    if (
        items.length === 0
    ) {

        event.preventDefault()
        return true
    }

    const first =
        items[0]

    const last =
        items[items.length - 1]

    const active =
        container.ownerDocument.activeElement

    const inside =
        container.contains(active)

    if (
        event.shiftKey &&
        (
            !inside ||
            active === first
        )
    ) {

        event.preventDefault()
        last.focus()
        return true
    }

    if (
        !event.shiftKey &&
        (
            !inside ||
            active === last
        )
    ) {

        event.preventDefault()
        first.focus()
        return true
    }

    return false
}
