import { IMessageDataWrapper } from '@nitrots/api';
import { Triggerable } from './Triggerable';

export class ConditionDefinition extends Triggerable
{
    private _type: number;
    private _matchType: number;

    constructor(wrapper: IMessageDataWrapper)
    {
        super(wrapper);

        this._type = wrapper.readInt();
        this._matchType = wrapper.readInt();
    }

    public get type(): number
    {
        return this._type;
    }

    public get matchType(): number
    {
        return this._matchType;
    }

    public get code(): number
    {
        return this._type;
    }
}
