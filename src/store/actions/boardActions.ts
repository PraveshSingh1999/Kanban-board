import type { Board } from "../../models/board";
import type { KanbanState } from "../kanbanSlice";

export function addBoardAction(
    state: KanbanState,
    board: Board
): Partial<KanbanState> {
    return {
        boards: { ...state.boards, [board.id]: board },
    };
}

export function updateBoardAction(
    state: KanbanState,
    id: string,
    board: Partial<Board>
): Partial<KanbanState> {
    return {
        boards: {
            ...state.boards,
            [id]: { ...state.boards[id], ...board },
        },
    };
}

export function deleteBoardAction(
    state: KanbanState,
    id: string
): Partial<KanbanState> {
    const boards = { ...state.boards };
    delete boards[id];
    return { boards };
}

