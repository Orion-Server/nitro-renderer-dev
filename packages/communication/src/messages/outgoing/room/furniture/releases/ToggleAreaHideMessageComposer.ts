import { IMessageComposer } from '@nitrots/api';

export class ToggleAreaHideMessageComposer implements IMessageComposer<ConstructorParameters<typeof ToggleAreaHideMessageComposer>>
{
    private _data: ConstructorParameters<typeof ToggleAreaHideMessageComposer>;

    constructor(objectId: number)
    {
        this._data = [objectId];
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
