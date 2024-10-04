import { IVector3D } from '@nitrots/api';
import { RoomObjectUpdateMessage } from './RoomObjectUpdateMessage';

export class ObjectMoveUpdateMessage extends RoomObjectUpdateMessage
{
    private _targetLocation: IVector3D;
    private _isSlide: boolean;
    private _animationTime: number;
    private _skipUpdatePosition: boolean;

    constructor(location: IVector3D, targetLocation: IVector3D, direction: IVector3D, isSlide: boolean = false, _animationTime: number = NaN, skipUpdatePosition: boolean = false)
    {
        super(location, direction);

        this._targetLocation = targetLocation;
        this._isSlide = isSlide;
        this._animationTime = _animationTime || NaN;
        this._skipUpdatePosition = skipUpdatePosition;
    }

    public get targetLocation(): IVector3D
    {
        if(!this._targetLocation) return this.location;

        return this._targetLocation;
    }

    public get isSlide(): boolean
    {
        return this._isSlide;
    }

    public get animationTime(): number
    {
        return this._animationTime;
    }

    public get skipUpdatePosition(): boolean
    {
        return this._skipUpdatePosition;
    }
}
