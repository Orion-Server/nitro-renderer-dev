import { IMessageEvent } from '@nitrots/api';
import { MessageEvent } from '@nitrots/events';
import { WiredObjectMovementsParser } from '../../../../parser';

export class WiredObjectMovementsEvent extends MessageEvent implements IMessageEvent
{
    constructor(callBack: Function)
    {
        super(callBack, WiredObjectMovementsParser);
    }

    public getParser(): WiredObjectMovementsParser
    {
        return this.parser as WiredObjectMovementsParser;
    }
}
