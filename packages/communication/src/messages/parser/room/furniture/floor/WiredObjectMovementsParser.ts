import { IMessageDataWrapper, IMessageParser } from '@nitrots/api';
import { WiredFurniMovementParser } from './WiredFurniMovementParser';
import { WiredUserMovementParser } from './WiredUserMovementParser';

export class WiredObjectMovementsParser implements IMessageParser
{
    private _furniMoves: WiredFurniMovementParser[];
    private _userMoves: WiredUserMovementParser[];

    public flush(): boolean
    {
        this._furniMoves = [];
        this._userMoves = [];

        return true;
    }

    public parse(wrapper: IMessageDataWrapper): boolean
    {
        if(!wrapper) return false;

        let quantity = wrapper.readInt();

        for (let i = 0; i < quantity; i++) {
            switch (wrapper.readInt()) {
                case 0:
                    this._userMoves.push(new WiredUserMovementParser(wrapper));
                    break;
                case 1:
                    this._furniMoves.push(new WiredFurniMovementParser(wrapper));
                    break;
            }
        }

        return true;
    }

    public get furniMoves(): WiredFurniMovementParser[]
    {
        return this._furniMoves;
    }

    public get userMoves(): WiredUserMovementParser[]
    {
        return this._userMoves;
    }
}
