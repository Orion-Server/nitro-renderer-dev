import { IMessageEvent } from '@nitrots/api';
import { MessageEvent } from '@nitrots/events';
import { VisibleFurnitureFloorParser } from '../../../../parser';

export class VisibleFurnitureFloorEvent extends MessageEvent implements IMessageEvent
{
    constructor(callBack: Function)
    {
        super(callBack, VisibleFurnitureFloorParser);
    }

    public getParser(): VisibleFurnitureFloorParser
    {
        return this.parser as VisibleFurnitureFloorParser;
    }
}
