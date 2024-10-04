import { IRoomObject } from '@nitrots/api';
import { RoomObjectEvent } from './RoomObjectEvent';

export class RoomObjectMoveEvent extends RoomObjectEvent
{
    public static POSITION_CHANGED: string = 'ROME_POSITION_CHANGED';
    public static OBJECT_REMOVED: string = 'ROME_OBJECT_REMOVED';
    public static SLIDE_ANIMATION: string = 'ROME_SLIDE_ANIMATION';

    constructor(k: string, _arg_2: IRoomObject)
    {
        super(k, _arg_2);
    }
}
