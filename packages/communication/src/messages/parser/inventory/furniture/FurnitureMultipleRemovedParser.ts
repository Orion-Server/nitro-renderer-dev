import { IMessageDataWrapper, IMessageParser } from '@nitrots/api';

export class FurnitureMultipleRemovedParser implements IMessageParser
{
    private _quantity: number;

    private _itemIds: number[];

    private _pickerId: number;

    public flush(): boolean
    {
        this._quantity = 0;
        this._itemIds = [];

        return true;
    }

    public parse(wrapper: IMessageDataWrapper): boolean
    {
        if(!wrapper) return false;

        this._itemIds = [];
        this._quantity = wrapper.readInt();

        let i = this._quantity;

        while (i > 0)
        {
            this._itemIds.push(wrapper.readInt());

            i--;
        }

        this._pickerId = wrapper.readInt();

        return true;
    }

    public get quantity(): number
    {
        return this._quantity;
    }

    public get itemIds(): number[]
    {
        return this._itemIds;
    }

    public get pickerId(): number
    {
        return this._pickerId;
    }
}
