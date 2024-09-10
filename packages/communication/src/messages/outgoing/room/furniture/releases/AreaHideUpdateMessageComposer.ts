import { IMessageComposer } from '@nitrots/api';

export class AreaHideUpdateMessageComposer implements IMessageComposer<ConstructorParameters<typeof AreaHideUpdateMessageComposer>>
{
    private _data: ConstructorParameters<typeof AreaHideUpdateMessageComposer>;

    constructor(objectId: number, rootX: number, rootY: number, width: number, height: number, inverted: boolean, model: string)
    {
        this._data = [objectId, rootX, rootY, width, height, inverted, model];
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
