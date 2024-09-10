import { INitroEvent } from '../../../common';

export interface IRoomAreaSelectionManager
{
    startSelecting(): void;
    clearHighlight(): void;
    handleTileMouseEvent(event: INitroEvent): void;
    finishSelecting(): boolean;
    selectingStarted(): boolean;
    activate(callback: (rootX: number, rootY: number, width: number, height: number) => void): boolean;
    deactivate(): void;
    setHighlight(rootX: number, rootY: number, width: number, height: number): void;
    readonly areaSelectionState: number;
}
