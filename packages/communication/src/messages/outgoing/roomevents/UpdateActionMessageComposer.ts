import { IMessageComposer } from '@nitrots/api';

export class UpdateActionMessageComposer implements IMessageComposer<unknown[]>
{
    private _data: unknown[];

    constructor(id: number, ints: number[], string: string, stuffs: number[], delay: number, selectionCode: number, advancedParams: number[])
    {
        this._data = [id, ints.length, ...ints, string, stuffs.length, ...stuffs, delay, selectionCode, advancedParams.length, ...advancedParams];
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
