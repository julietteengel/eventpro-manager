import { IEvent } from '../../interfaces/IEvent.js';
export declare const eventQueries: {
    events: () => Promise<IEvent[]>;
    event: (_: any, { id }: {
        id: string;
    }) => Promise<IEvent | null>;
};
