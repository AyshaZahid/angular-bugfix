import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { TireConnectRoutes } from '../data/route.constants';
import { Offers, Params, StringData, TireCombo, TireData } from '../data/objects';
import { Observable } from 'rxjs';

@Injectable()
export class TireConnectSerive {
    private readonly API_KEY: string = '2f7589c35dd51428fc5d33de32dedb22'
    constructor(private http: HttpClient) {}

    public getOffers(): Observable<Offers> {
        return this.http.get<Offers>(TireConnectRoutes.OFFERS,
            {
                params: {
                    key: this.API_KEY, locale: 'en_CA'
                }
            });
    }

    public getParameters(): Observable<Params> {
        return this.http.get<Params>(TireConnectRoutes.TIRE_PARAMS,
            {
                params: {
                    key: this.API_KEY
                }
            });
    }

    public getYears(): Observable<StringData> {
        return this.http.get<StringData>(TireConnectRoutes.YEARS,
            {
                params: {
                    key: this.API_KEY
                }
            });
    }
    
    public getMakes(year: string): Observable<StringData> {
        return this.http.get<StringData>(TireConnectRoutes.MAKE,
            {
                params: {
                    key: this.API_KEY, year: year
                }
            });
    }

    public getModels(year: string, make: string): Observable<StringData> {
        return this.http.get<StringData>(TireConnectRoutes.MODEL,
            {
                params: {
                    key: this.API_KEY, year: year, make: make
                }
            });
    }

    public getTrims(year: string, make: string, model: string): Observable<StringData> {
        return this.http.get<StringData>(TireConnectRoutes.TRIM,
            {
                params: {
                    key: this.API_KEY, year: year, make: make, model: model
                }
            });
    }

    public getTireSize(year: string, make: string, model: string, trim: string): Observable<TireData> {
        return this.http.get<TireData>(TireConnectRoutes.TIRE_SIZE,
            {
                params: {
                    key: this.API_KEY, year: year, make: make, model: model, trim: trim
                }
            });
    }

    public getTireSizeCombos(): Observable<TireCombo> {
        return this.http.get<TireCombo>(TireConnectRoutes.TIRE_COMBOS,
            {
                params: {
                    key: this.API_KEY
                }
            });
    }
}