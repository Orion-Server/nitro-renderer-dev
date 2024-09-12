import { IMessageDataWrapper, IMessageParser } from '@nitrots/api';
import { FurnitureFloorDataParser } from './FurnitureFloorDataParser';

export class VisibleFurnitureFloorParser implements IMessageParser
{
    private _roomId: number;
    private _owners: Map<number, string>;
    private _items: FurnitureFloorDataParser[];
    private _itemIds: number[];

    public flush(): boolean
    {
        this._roomId = 0;
        this._owners = new Map();
        this._items = [];
        this._itemIds = [];

        return true;
    }

    public parse(wrapper: IMessageDataWrapper): boolean
    {
        if(!wrapper) return false;

        this._roomId = wrapper.readInt();

        if(!this.parseOwners(wrapper)) return false;

        let totalItems = wrapper.readInt();

        while(totalItems > 0)
        {
            const item = new FurnitureFloorDataParser(wrapper);

            if(!item) continue;

            const username = this._owners.get(item.userId);

            if(username) item.username = username;

            this._items.push(item);
            this._itemIds.push(item.itemId);

            totalItems--;
        }

        return true;
    }

    private parseOwners(wrapper: IMessageDataWrapper): boolean
    {
        if(!wrapper) return false;

        let totalOwners = wrapper.readInt();

        while(totalOwners > 0)
        {
            this._owners.set(wrapper.readInt(), wrapper.readString());

            totalOwners--;
        }

        return true;
    }

    public hasItem(itemId: number): boolean
    {
        return this._itemIds.includes(itemId);
    }

    public removeItem(itemId: number): void
    {
        const index = this._itemIds.indexOf(itemId);

        if(index === -1) return;

        this._items.splice(index, 1);
        this._itemIds.splice(index, 1);
    }

    public get roomId(): number
    {
        return this._roomId;
    }

    public get owners(): Map<number, string>
    {
        return this._owners;
    }

    public get items(): FurnitureFloorDataParser[]
    {
        return this._items;
    }
}
