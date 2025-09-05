export interface AccordionInfo {
    title: string;
    body: string;
}



export interface Offers {
    notice: string;
    data: OffersInfo;
}

export interface OffersInfo {
    offers: OffersDetail[];
}

export interface OffersDetail {
    id: number;
    value: number;
    type: number;
    on_search: boolean;
    name: string;
    description: string;
    valid_range: OffersDateInfo;
    minimum_qualifiers: OffersQualifiersInfo;
    legal_line: string;
    legal_link: string;
    coupon_line: string;
    coupon_link: string;
}

export interface OffersDateInfo {
    start_date: string;
    end_date: string;
}

export interface OffersQualifiersInfo {
    quantity: number;
    maximum_quantity: number;
}

export interface TireCombo {
    data: TireComboData[];
}

export interface TireComboData {
    w: string;
    h: string;
    r: string;
    s: string;
}

export interface Params {
    data: ParamsData;
}

export interface ParamsData {
    season: ArrayValues[];
    width: ArrayValues[];
    speed_rating: ArrayValues[];
    load_index: ArrayValues[];
}

export interface ArrayValues {
    value: string;
    description: string;
}

export interface StringData {
    data: StringDataInfo;
}

export interface StringDataInfo {
    values: string[];
}


export interface TireData {
    data: TireDataInfo;
}

export interface TireDataInfo {
    values: TireDataValues[];
}

export interface TireDataValues {
    cartireid: string;
    make: string;
    model: string;
    rim: string;
    size_description: string;
    speed_rating: string;
    trim: string;
    width: string;
    year: string;
    group: string;
    frb: string;
}

export interface SearchByVehicle {
    year: string;
	make: string;
	model: string;
	trim: string;
	car_tire_id: string;
	season_id: string;
}

export interface SearchBySize {
    width: string;
	height: string;
	rim: string;
	season_id: string;
	load_index: string;
	speed_rating: string;
}

export interface SearchBySizeDouble {
    width: FrontRearData;
	height: FrontRearData;
	rim: FrontRearData;
	season_id: string;
}

export interface FrontRearData {
    f: string;
    r: string;
}
