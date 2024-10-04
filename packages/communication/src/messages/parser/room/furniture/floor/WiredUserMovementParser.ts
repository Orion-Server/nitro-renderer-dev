import { IMessageDataWrapper } from '@nitrots/api';
import { Vector3d } from '@nitrots/utils';

export class WiredUserMovementParser
{
    private _userId: number;
    private _sourcePosition: Vector3d;
    private _targetPosition: Vector3d;
    private _moveType: string;
    private _animationTime: number;
    private _bodyDirection: number;
    private _headDirection: number;

    constructor(wrapper: IMessageDataWrapper)
    {
        if(!wrapper) throw new Error('invalid_wrapper');

        this.flush();
        this.parse(wrapper);
    }

    public flush(): boolean
    {
        this._userId = 0;

        return true;
    }

    public parse(wrapper: IMessageDataWrapper): boolean
    {
        if(!wrapper) return false;

        this._userId = wrapper.readInt();
        this._sourcePosition = new Vector3d(wrapper.readInt(), wrapper.readInt(), parseFloat(wrapper.readString()));
        this._targetPosition = new Vector3d(wrapper.readInt(), wrapper.readInt(), parseFloat(wrapper.readString()));
        this._moveType = wrapper.readInt() == 0 ? "mv" : "sld";
        this._animationTime = wrapper.readInt();
        this._bodyDirection = wrapper.readInt();
        this._headDirection = wrapper.readInt();

        return true;
    }

    public get userId(): number
    {
        return this._userId;
    }

    public get sourcePosition(): Vector3d
    {
        return this._sourcePosition;
    }

    public get targetPosition(): Vector3d
    {
        return this._targetPosition;
    }

    public get moveType(): string
    {
        return this._moveType;
    }

    public get animationTime(): number
    {
        return this._animationTime;
    }

    public get bodyDirection(): number
    {
        return this._bodyDirection;
    }

    public get headDirection(): number
    {
        return this._headDirection;
    }
}
