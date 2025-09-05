import { Injectable, OnInit } from '@angular/core';

export interface StoreObject {
    year: string;
    make: string;
    model: string;
    trim: string;
    tireSize: string;
    season: string;
    fWidth: string;
    fProfile: string;
    fWheel: string;
    rWidth: string;
    rProfile: string;
    rWheel: string;
    speedRating: string;
    loadIndex: string;
}

@Injectable()
export class LocalStoreService {

    public storeBuffer: StoreObject;

    constructor() {
        let keys = [
        'year', 
        'make', 
        'model', 
        'trim', 
        'tireSize', 
        'season', 
        'fWidth', 
        'fProfile', 
        'fWheel', 
        'rWidth', 
        'rProfile', 
        'rWheel', 
        'speedRating', 
        'loadIndex'
        ];
        let buffer = this.getBuffer();
        if(this.keysInStorage(keys, buffer)){
            this.storeBuffer = this.getBuffer();
        }else{
            this.storeBuffer = {
                year: '',
                make: '',
                model: '',
                trim: '',
                tireSize: '',
                season: '',
                fWidth: '',
                fProfile: '',
                fWheel: '',
                rWidth: '',
                rProfile: '',
                rWheel: '',
                speedRating: '',
                loadIndex: ''
            }
            localStorage.setItem('widget-data', JSON.stringify(this.storeBuffer));
        }
    }

    keysInStorage(keys: string[], obj: object): boolean {
        try{
            let refKeys = Object.keys(obj); 
            for(let k of keys){
                if(!refKeys.includes(k)){
                    return false;
                }
            }
        }catch{
            return false;
        }
        return true;
    }

    getBuffer(): StoreObject {
        return JSON.parse(localStorage.getItem('widget-data')!) as StoreObject;
    }

    setYear(year: string): void {
        year != null ? this.storeBuffer.year=year : null;
        localStorage.setItem('widget-data', JSON.stringify(this.storeBuffer));
    }

    setMake(make: string): void {
        console.log(make);
        make != null ? this.storeBuffer.make=make : null;
        localStorage.setItem('widget-data', JSON.stringify(this.storeBuffer));
    }

    setModel(model: string): void {
        model != null ? this.storeBuffer.model=model : null;
        localStorage.setItem('widget-data', JSON.stringify(this.storeBuffer));
    }

    setTrim(trim: string): void {
        trim != null ? this.storeBuffer.trim=trim : null;
        localStorage.setItem('widget-data', JSON.stringify(this.storeBuffer));
    }

    setTireSize(tireSize: string): void {
        tireSize != null ? this.storeBuffer.tireSize=tireSize : null;
        localStorage.setItem('widget-data', JSON.stringify(this.storeBuffer));
    }

    setSeason(season: string): void {
        season != null ? this.storeBuffer.season=season : null;
        localStorage.setItem('widget-data', JSON.stringify(this.storeBuffer));
    }

    setFrontWidth(width: string): void {
        width != null ? this.storeBuffer.fWidth=width : null;
        localStorage.setItem('widget-data', JSON.stringify(this.storeBuffer));
    }

    setFrontProfile(profile: string): void {
        profile != null ? this.storeBuffer.fProfile=profile : null;
        localStorage.setItem('widget-data', JSON.stringify(this.storeBuffer));
    }

    setFrontWheel(wheel: string): void {
        wheel != null ? this.storeBuffer.fWheel=wheel : null;
        localStorage.setItem('widget-data', JSON.stringify(this.storeBuffer));
    }

    setRearWidth(width: string): void {
        width != null ? this.storeBuffer.rWidth=width : null;
        localStorage.setItem('widget-data', JSON.stringify(this.storeBuffer));
    }

    setRearProfile(profile: string): void {
        profile != null ? this.storeBuffer.rProfile=profile : null;
        localStorage.setItem('widget-data', JSON.stringify(this.storeBuffer));
    }

    setRearWheel(wheel: string): void {
        wheel != null ? this.storeBuffer.rWheel=wheel : null;
        localStorage.setItem('widget-data', JSON.stringify(this.storeBuffer));
    }

    setSpeedRating(rating: string): void {
        rating != null ? this.storeBuffer.speedRating=rating : null;
        localStorage.setItem('widget-data', JSON.stringify(this.storeBuffer));
    }

    setLoadIndex(index: string): void {
        index != null ? this.storeBuffer.loadIndex=index : null;
        localStorage.setItem('widget-data', JSON.stringify(this.storeBuffer));
    }

}