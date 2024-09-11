import { IMessageDataWrapper } from '@nitrots/api';

export class AreaHideMessageData
{
    private _furniId: number;
    private _on: boolean;
    private _rootX: number;
    private _rootY: number;
    private _width: number;
    private _length: number;
    private _hideItems: boolean;
    private _walkable: boolean;
    private _invert: boolean;

    constructor(wrapper: IMessageDataWrapper)
    {
        this._furniId = wrapper.readInt();
        this._on = wrapper.readBoolean();
        this._rootX = wrapper.readInt();
        this._rootY = wrapper.readInt();
        this._width = wrapper.readInt();
        this._length = wrapper.readInt();
        this._hideItems = wrapper.readInt() == 1;
        this._walkable = wrapper.readInt() == 1;
        this._invert = wrapper.readInt() == 1;
    }

    public get furniId(): number
    {
        return this._furniId;
    }

    public get on(): boolean
    {
        return this._on;
    }

    public get rootX(): number
    {
        return this._rootX;
    }

    public get rootY(): number
    {
        return this._rootY;
    }

    public get width(): number
    {
        return this._width;
    }

    public get length(): number
    {
        return this._length;
    }

    public get hideItems(): boolean
    {
        return this._hideItems;
    }

    public get walkable(): boolean
    {
        return this._walkable;
    }

    public get invert(): boolean
    {
        return this._invert;
    }
}
