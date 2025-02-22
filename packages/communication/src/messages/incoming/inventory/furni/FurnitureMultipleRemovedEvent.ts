import { IMessageEvent } from '@nitrots/api';
import { MessageEvent } from '@nitrots/events';
import { FurnitureMultipleRemovedParser } from '../../../parser';

export class FurnitureMultipleRemovedEvent extends MessageEvent implements IMessageEvent
{
    constructor(callBack: Function)
    {
        super(callBack, FurnitureMultipleRemovedParser);
    }

    public getParser(): FurnitureMultipleRemovedParser
    {
        return this.parser as FurnitureMultipleRemovedParser;
    }
}
