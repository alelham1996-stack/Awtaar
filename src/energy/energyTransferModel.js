// Two stages of the same lamp circuit.
// The battery is the source, the wires are the path, and the lamp is the receiver.
// The lamp then becomes the source, light and heat are the path, and the room is the receiver.
// OpenStax College Physics 2e, §20.4:
// https://openstax.org/books/college-physics-2e/pages/20-4-electric-power-and-energy

export const TRANSFER_STAGES = [
    {
        source: 'battery',
        path: 'wires',
        receiver: 'lamp',
        blank: 'path'
    },
    {
        source: 'lamp',
        path: 'radiation',
        receiver: 'room',
        blank: 'receiver'
    }
]

export function stageRole(stageIndex, role) {
    const stage = TRANSFER_STAGES[stageIndex]

    if (!stage || !stage[role]) {
        throw new Error('That stage or role is not in the model.')
    }

    return stage[role]
}

export function gradeTransferRole(stageIndex, choice) {
    const stage = TRANSFER_STAGES[stageIndex]

    return choice === stage[stage.blank]
}
