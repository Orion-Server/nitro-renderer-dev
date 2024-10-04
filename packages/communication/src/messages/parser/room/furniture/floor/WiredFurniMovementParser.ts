import { IMessageDataWrapper } from '@nitrots/api';
import { Vector3d } from '@nitrots/utils';

export class WiredFurniMovementParser
{
    private _itemId: number;
    private _sourcePosition: Vector3d;
    private _targetPosition: Vector3d;
    private _animationTime: number;
    private _rotation: number;

    constructor(wrapper: IMessageDataWrapper)
    {
        if(!wrapper) throw new Error('invalid_wrapper');

        this.flush();
        this.parse(wrapper);
    }

    public flush(): boolean
    {
        this._itemId = 0;

        return true;
    }

    public parse(wrapper: IMessageDataWrapper): boolean
    {
        if(!wrapper) return false;

        this._itemId = wrapper.readInt();
        this._sourcePosition = new Vector3d(wrapper.readInt(), wrapper.readInt(), parseFloat(wrapper.readString()));
        this._targetPosition = new Vector3d(wrapper.readInt(), wrapper.readInt(), parseFloat(wrapper.readString()));
        this._animationTime = wrapper.readInt();
        this._rotation = wrapper.readInt();

        return true;
    }

    public get itemId(): number
    {
        return this._itemId;
    }

    public get sourcePosition(): Vector3d
    {
        return this._sourcePosition;
    }

    public get targetPosition(): Vector3d
    {
        return this._targetPosition;
    }

    public get animationTime(): number
    {
        return this._animationTime;
    }

    public get rotation(): number
    {
        return this._rotation;
    }
}
