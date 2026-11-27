// Everything that talks to the Miro board: a mark is added as an image at
// the center of the view, or where it was dropped, then selected.

export interface Mark {
    /** The file on jsDelivr, or a data URL for a tinted mono mark. */
    url: string
    /** What it shows, e.g. "Vietnam Airlines logo", for its title and alt text. */
    name: string
    /** Width on the board; marks are square, so it is the height too. */
    size: number
}

export interface Point {
    x: number
    y: number
}

// Miro cuts notifications at 80 characters and alt text at 140
const NOTICE_LENGTH = 80
const ALT_LENGTH = 140

const clip = (text: string, length: number): string =>
    text.length > length ? `${text.slice(0, length - 1)}…` : text

// Outside Miro (the panel opened on its own while developing) the SDK
// script loads but has no board to talk to; the panel isn't in a frame then
export const inMiro = (): boolean =>
    typeof miro !== 'undefined' && window.parent !== window

export const notify = (
    message: string,
    type: 'info' | 'error' = 'info',
): void => {
    if (inMiro()) {
        const { notifications } = miro.board
        const text = clip(message, NOTICE_LENGTH)
        const shown =
            type === 'error'
                ? notifications.showError(text)
                : notifications.showInfo(text)
        shown.catch(() => {})
    } else {
        console.info(`[${type}] ${message}`)
    }
}

// The middle of what the user sees of the board
const viewCenter = async (): Promise<Point> => {
    const { x, y, width, height } = await miro.board.viewport.get()

    return { x: x + width / 2, y: y + height / 2 }
}

// Adds a mark to the board at `at`, or at the center of the view, and
// selects it. Throws when it couldn't.
export const addMark = async (mark: Mark, at?: Point): Promise<void> => {
    if (!inMiro()) {
        notify(`Open the app on a Miro board to add ${mark.name}.`)

        return
    }
    const { x, y } = at ?? (await viewCenter())
    const image = await miro.board.createImage({
        url: mark.url,
        x,
        y,
        width: mark.size,
        title: mark.name,
        alt: clip(mark.name, ALT_LENGTH),
    })
    await miro.board.deselect()
    await miro.board.select({ id: image.id })
}

// Calls `handle` with the dragged element and where it was dropped, for a
// panel element with the miro-draggable class dragged onto the board
export const onDrop = (
    handle: (target: HTMLElement, at: Point) => void,
): void => {
    if (!inMiro()) return
    miro.board.ui.on('drop', ({ x, y, target }) => handle(target, { x, y }))
}
