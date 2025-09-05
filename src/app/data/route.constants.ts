export class RouteConstants {
    public static readonly HOME: string = 'home';
    public static readonly ABOUT_US: string = 'about-us';
    public static readonly CATALOGUE : string = 'catalogue';
    public static readonly PRODUCTS: string = 'products';
    public static readonly PRIVACY_POLICY: string = 'privacy';
    public static readonly TERMS_OF_SERVICE: string = 'terms';
    public static readonly TIRES: string = 'tires';
    public static readonly WHEELS: string = 'wheels';
    public static readonly OFFERS: string = 'offers';
}

export class TireConnectRoutes {
    private static url: string = 'https://wl.tireconnect.ca/api/v2';
    private static tireSearch: string = 'tire/search';
    private static vehicle: string = 'vehicle';
    public static readonly OFFERS: string = `${this.url}/offer`;
    public static readonly TIRE_PARAMS: string = `${this.url}/${this.tireSearch}/parameters`;
    public static readonly YEARS: string = `${this.url}/${this.vehicle}/years`;
    public static readonly MAKE: string = `${this.url}/${this.vehicle}/makes`;
    public static readonly MODEL: string = `${this.url}/${this.vehicle}/models`;
    public static readonly TRIM: string = `${this.url}/${this.vehicle}/trims`;
    public static readonly TIRE_SIZE: string = `${this.url}/${this.vehicle}/tireSizes`;
    public static readonly TIRE_COMBOS: string = `${this.url}/${this.tireSearch}/sizes`;
}