export interface TicketmasterImage {
    ratio: string;
    url: string;
    width: number;
    height: number;
    fallback: boolean;
}
export interface TicketmasterVenue {
    name: string;
    type: string;
    id: string;
    test: boolean;
    url: string;
    locale: string;
    images: TicketmasterImage[];
    postalCode: string;
    timezone: string;
    city: {
        name: string;
    };
    state: {
        name: string;
        stateCode: string;
    };
    country: {
        name: string;
        countryCode: string;
    };
    address: {
        line1: string;
    };
    location: {
        longitude: string;
        latitude: string;
    };
    markets: Array<{
        name: string;
        id: string;
    }>;
    dmas: Array<{
        id: number;
    }>;
    upcomingEvents: {
        ticketmaster: number;
        _total: number;
        _filtered: number;
    };
}
export interface TicketmasterAttraction {
    name: string;
    type: string;
    id: string;
    test: boolean;
    url: string;
    locale: string;
    images: TicketmasterImage[];
    classifications: Array<{
        primary: boolean;
        segment: {
            id: string;
            name: string;
        };
        genre: {
            id: string;
            name: string;
        };
        subGenre: {
            id: string;
            name: string;
        };
        type: {
            id: string;
            name: string;
        };
        subType: {
            id: string;
            name: string;
        };
        family: boolean;
    }>;
    upcomingEvents: {
        ticketmaster: number;
        _total: number;
        _filtered: number;
    };
}
export interface TicketmasterDates {
    start: {
        localDate: string;
        localTime: string;
        dateTime: string;
        dateTBD: boolean;
        dateTBA: boolean;
        timeTBA: boolean;
        noSpecificTime: boolean;
    };
    timezone: string;
    status: {
        code: string;
    };
    spanMultipleDays: boolean;
}
export interface TicketmasterClassification {
    primary: boolean;
    segment: {
        id: string;
        name: string;
    };
    genre: {
        id: string;
        name: string;
    };
    subGenre: {
        id: string;
        name: string;
    };
    type: {
        id: string;
        name: string;
    };
    subType: {
        id: string;
        name: string;
    };
    family: boolean;
}
export interface TicketmasterPriceRange {
    type: string;
    currency: string;
    min: number;
    max: number;
}
export interface TicketmasterEvent {
    name: string;
    type: string;
    id: string;
    test: boolean;
    url: string;
    locale: string;
    images: TicketmasterImage[];
    dates: TicketmasterDates;
    classifications: TicketmasterClassification[];
    promoter?: {
        id: string;
        name: string;
        description: string;
    };
    info?: string;
    pleaseNote?: string;
    priceRanges?: TicketmasterPriceRange[];
    _embedded: {
        venues: TicketmasterVenue[];
        attractions?: TicketmasterAttraction[];
    };
}
export interface TicketmasterResponse {
    _embedded?: {
        events: TicketmasterEvent[];
    };
    _links: {
        self: {
            href: string;
            templated?: boolean;
        };
        next?: {
            href: string;
            templated?: boolean;
        };
        prev?: {
            href: string;
            templated?: boolean;
        };
        first: {
            href: string;
            templated?: boolean;
        };
        last: {
            href: string;
            templated?: boolean;
        };
    };
    page: {
        size: number;
        totalElements: number;
        totalPages: number;
        number: number;
    };
}
export interface ProcessedEvent {
    id: string;
    name: string;
    description?: string;
    url: string;
    date: string;
    time?: string;
    datetime: string;
    timezone: string;
    status: string;
    category: string;
    genre?: string;
    subGenre?: string;
    venue: {
        name: string;
        address: string;
        city: string;
        state?: string;
        country: string;
        postalCode: string;
        coordinates: {
            latitude: number;
            longitude: number;
        };
    };
    priceRange?: {
        min: number;
        max: number;
        currency: string;
    };
    images: Array<{
        url: string;
        width: number;
        height: number;
        ratio: string;
    }>;
    attractions?: Array<{
        name: string;
        id: string;
        url: string;
    }>;
}
export interface ProcessedEventsResponse {
    events: ProcessedEvent[];
    pagination: {
        page: number;
        size: number;
        totalElements: number;
        totalPages: number;
    };
    location: {
        city?: string;
        country?: string;
        coordinates?: {
            latitude: number;
            longitude: number;
        };
    };
}
export interface EventsQueryArgs {
    city?: string;
    countryCode?: string;
    startDateTime?: string;
    endDateTime?: string;
    keyword?: string;
    segmentName?: string;
    genreId?: string;
    radius?: number;
    unit?: 'miles' | 'km';
    page?: number;
    size?: number;
    sort?: string;
    latitude?: number;
    longitude?: number;
}
