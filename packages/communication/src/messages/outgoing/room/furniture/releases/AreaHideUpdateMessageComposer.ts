import { IMessageComposer } from '@nitrots/api';

export class AreaHideUpdateMessageComposer implements IMessageComposer<ConstructorParameters<typeof AreaHideUpdateMessageComposer>>
{
    private _data: ConstructorParameters<typeof AreaHideUpdateMessageComposer>;

    constructor(objectId: number, rootX: number, rootY: number, width: number, height: number, hideItems: number, walkable: number, inverted: number)
    {
        this._data = [objectId, rootX, rootY, width, height, hideItems, walkable, inverted];
    }

    public getMessageArray()
    {
        return this._data;
    }

    public dispose(): void
    {
        return;
    }
}
