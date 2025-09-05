import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';
import { TireConnectSerive } from 'src/app/@service/tire-connect.service';
import { FormControl } from '@angular/forms';
import { ArrayValues, SearchBySize, SearchBySizeDouble, SearchByVehicle, TireCombo, TireComboData, TireDataValues } from 'src/app/data/objects';
import { BreakpointObserver } from '@angular/cdk/layout';
import { LocalStoreService } from 'src/app/@service/local-store.service';

export interface Tires {
  name: string | undefined;
  id: string | undefined;
  description: string | undefined;
}

@Component({
  selector: 'app-tire-widget',
  templateUrl: './tire-widget.component.html',
  styleUrls: ['./tire-widget.component.scss']
})
export class TireWidgetComponent implements OnInit {
  @Input() offerId: string = '';
  @Output() submitEvent = new EventEmitter<boolean>();

  byVehicle: boolean = true;
  byTireSize: boolean = false;
  differentRearSize: boolean = false;

  MAX_BREAK: string = '(min-width: 1178px)';
  MEDIUM_LOWER_BREAK: string = '(min-width: 615px)';
  MEDIUM_UPPER_BREAK: string = '(max-width: 1177.98px)';
  MIN_BREAK: string = '(max-width: 614.98px)';

  isDefaultLayout: boolean = false;
  isMediumLayout: boolean = false;
  isMobileLayout: boolean = false;

  yearsFormControl: FormControl = new FormControl({ value: '', disabled: false });
  makesFormControl: FormControl = new FormControl({ value: '', disabled: true });
  modelsFormControl: FormControl = new FormControl({ value: '', disabled: true });
  trimsFormControl: FormControl = new FormControl({ value: '', disabled: true });
  tireSizesFormControl: FormControl = new FormControl({ value: '', disabled: true });
  seasonsFormControl: FormControl = new FormControl({ value: '', disabled: false });

  frontWidthFormControl: FormControl = new FormControl({ value: '', disabled: false });
  frontProfileFromControl: FormControl = new FormControl({ value: '', disabled: true });
  frontWheelSizeFormControl: FormControl = new FormControl({ value: '', disabled: true });
  rearWidthFormControl: FormControl = new FormControl({ value: '', disabled: false });
  rearProfileFromControl: FormControl = new FormControl({ value: '', disabled: true });
  rearWheelSizeFormControl: FormControl = new FormControl({ value: '', disabled: true });
  speedRatingFormControl: FormControl = new FormControl({ value: '', disabled: false });
  loadIndexFormControl: FormControl = new FormControl({ value: '', disabled: false });

  years: string[] = [];
  makes: string[] = [];
  models: string[] = [];
  trims: string[] = [];
  tires: Tires[] = [];
  seasons: ArrayValues[] = [];

  tireCombos: TireCombo = { data: [] };
  frontWidth: ArrayValues[] = [];
  frontFilteredCombos: TireComboData[] = [];
  rearFilteredCombos: TireComboData[] = [];
  frontFilteredProfiles: string[] = [];
  rearFilteredProfiles: string[] = [];
  frontFilteredWheelSizes: string[] = [];
  rearFilteredWheelSizes: string[] = [];
  rearWidth: ArrayValues[] = [];
  speedRating: ArrayValues[] = [];
  loadIndex: ArrayValues[] = [];

  searchByVehicleArgs: SearchByVehicle = {
    year: '',
    make: '',
    model: '',
    trim: '',
    car_tire_id: '',
    season_id: ''
  };

  searchBySizeArgs: SearchBySize = {
    width: '',
    height: '',
    rim: '',
    season_id: '',
    load_index: '',
    speed_rating: ''
  };

  searchBySizeDoubleArgs: SearchBySizeDouble = {
    width: { f: '', r: '' },
    height: { f: '', r: '' },
    rim: { f: '', r: '' },
    season_id: ''
  };

  constructor(private tcService: TireConnectSerive, 
    private router: Router, 
    private breakpointObserver: BreakpointObserver, 
    private localStoreService: LocalStoreService) { 
    breakpointObserver.observe([
      this.MAX_BREAK, 
      this.MEDIUM_LOWER_BREAK,
      this.MEDIUM_UPPER_BREAK,
      this.MIN_BREAK
      ]).subscribe(result => {
        if(result.breakpoints[this.MAX_BREAK]){
          this.isDefaultLayout = true;
          this.isMediumLayout = false;
          this.isMobileLayout = false;
        }
        else if(result.breakpoints[this.MEDIUM_LOWER_BREAK] && result.breakpoints[this.MEDIUM_UPPER_BREAK]){
          this.isDefaultLayout = false;
          this.isMediumLayout = true;
          this.isMobileLayout = false;
        }
        else if(result.breakpoints[this.MIN_BREAK]){
          this.isDefaultLayout = false;
          this.isMediumLayout = false;
          this.isMobileLayout = true;
        }
      });
  }

  ngOnInit(): void {
    this.initSearchByVehicleForm();
    this.initSearchByTire();
    this.tcService.getYears().subscribe(v => {
      this.years = v.data.values;
    });
    this.tcService.getParameters().subscribe(v => {
      this.seasons = v.data.season;
      this.frontWidth = v.data.width;
      this.rearWidth = v.data.width;
      this.speedRating = v.data.speed_rating;
      this.loadIndex = v.data.load_index;
    });
    this.tcService.getTireSizeCombos().subscribe(v => {
      this.tireCombos = v;
      this.localStoreService.getBuffer().fWidth != '' ? this.frontWidthFormControl.setValue(this.localStoreService.getBuffer().fWidth) : null;
      this.localStoreService.getBuffer().fProfile != '' ? this.frontProfileFromControl.setValue(this.localStoreService.getBuffer().fProfile) : null;
      this.localStoreService.getBuffer().fWheel != '' ? this.frontWheelSizeFormControl.setValue(this.localStoreService.getBuffer().fWheel) : null;
      this.localStoreService.getBuffer().rWidth != '' ? this.rearWidthFormControl.setValue(this.localStoreService.getBuffer().rWidth) : null;
      this.localStoreService.getBuffer().rProfile != '' ? this.rearProfileFromControl.setValue(this.localStoreService.getBuffer().rProfile) : null;
      this.localStoreService.getBuffer().rWheel != '' ? this.rearWheelSizeFormControl.setValue(this.localStoreService.getBuffer().rWheel) : null;
      this.localStoreService.getBuffer().speedRating != '' ? this.speedRatingFormControl.setValue(this.localStoreService.getBuffer().speedRating) : null;
      this.localStoreService.getBuffer().loadIndex != '' ? this.loadIndexFormControl.setValue(this.localStoreService.getBuffer().loadIndex) : null;
    });
    this.localStoreService.getBuffer().year != '' ? this.yearsFormControl.setValue(this.localStoreService.getBuffer().year) : null;
    this.localStoreService.getBuffer().make != '' ? this.makesFormControl.setValue(this.localStoreService.getBuffer().make) : null;
    this.localStoreService.getBuffer().model != '' ? this.modelsFormControl.setValue(this.localStoreService.getBuffer().model) : null;
    this.localStoreService.getBuffer().trim != '' ? this.trimsFormControl.setValue(this.localStoreService.getBuffer().trim) : null;
    this.localStoreService.getBuffer().tireSize != '' ? this.tireSizesFormControl.setValue(this.localStoreService.getBuffer().tireSize) : null;
    this.localStoreService.getBuffer().season != '' ? this.seasonsFormControl.setValue(this.localStoreService.getBuffer().season) : null;
  }

  submitSearchByVehicle(): void {
    localStorage.setItem('auth', 'true');
    this.router.navigate(['/tires'],
      {
        queryParams:
        {
          year: this.searchByVehicleArgs.year,
          make: this.searchByVehicleArgs.make,
          model: this.searchByVehicleArgs.model,
          trim: this.searchByVehicleArgs.trim,
          car_tire_id: this.searchByVehicleArgs.car_tire_id,
          season_id: this.searchByVehicleArgs.season_id,
          search_by: 'vehicle',
          offer_id: this.offerId
        }
      }
    );
    this.localStoreService.setYear(this.searchByVehicleArgs.year);
    this.localStoreService.setMake(this.searchByVehicleArgs.make);
    this.localStoreService.setModel(this.searchByVehicleArgs.model);
    this.localStoreService.setTrim(this.searchByVehicleArgs.trim);
    this.localStoreService.setTireSize(this.searchByVehicleArgs.car_tire_id);
    this.localStoreService.setSeason(this.searchByVehicleArgs.season_id);
    this.submitEvent.emit(true);
  }

  submitSearchByTireSame(): void {
    localStorage.setItem('auth', 'true');
    this.router.navigate(['/tires'],
      {
        queryParams:
        {
          width: this.searchBySizeArgs.width,
          height: this.searchBySizeArgs.height,
          rim: this.searchBySizeArgs.rim,
          season_id: this.searchBySizeArgs.season_id,
          load_index: this.searchBySizeArgs.load_index,
          speed_rating: this.searchBySizeArgs.speed_rating,
          search_by: 'size',
          offer_id: this.offerId
        }
      }
    );
    this.localStoreService.setFrontWidth(this.searchBySizeArgs.width);
    this.localStoreService.setFrontProfile(this.searchBySizeArgs.height);
    this.localStoreService.setFrontWheel(this.searchBySizeArgs.rim);
    this.localStoreService.setSeason(this.searchBySizeArgs.season_id);
    this.localStoreService.setSpeedRating(this.searchBySizeArgs.speed_rating);
    this.localStoreService.setLoadIndex(this.searchBySizeArgs.load_index);
    this.submitEvent.emit(true);
  }

  submitSearchByTireDiff(): void {
    localStorage.setItem('auth', 'true');
    this.router.navigate(['/tires'],
      {
        queryParams:
        {
          width_f: this.searchBySizeDoubleArgs.width.f,
          height_f: this.searchBySizeDoubleArgs.height.f,
          rim_f: this.searchBySizeDoubleArgs.rim.f,
          width_r: this.searchBySizeDoubleArgs.width.r,
          height_r: this.searchBySizeDoubleArgs.height.r,
          rim_r: this.searchBySizeDoubleArgs.rim.r,
          season_id: this.searchBySizeArgs.season_id,
          search_by: 'sizeDouble',
          offer_id: this.offerId
        }
      }
    );
  this.localStoreService.setFrontWidth(this.searchBySizeDoubleArgs.width.f);
  this.localStoreService.setFrontProfile(this.searchBySizeDoubleArgs.height.f);
  this.localStoreService.setFrontWheel(this.searchBySizeDoubleArgs.rim.f);
  this.localStoreService.setRearWidth(this.searchBySizeDoubleArgs.width.r);
  this.localStoreService.setRearProfile(this.searchBySizeDoubleArgs.height.r);
  this.localStoreService.setRearWheel(this.searchBySizeDoubleArgs.rim.r);
  this.localStoreService.setSeason(this.searchBySizeDoubleArgs.season_id);
  this.submitEvent.emit(true);
  }

  initSearchByVehicleForm(): void {
    this.yearsFormControl.valueChanges.subscribe(val => {
      this.searchByVehicleArgs.year = val;
      val != '' ? this.tcService.getMakes(val).subscribe(makes => {
        this.makes = makes.data.values;
      }) : null;
      this.makesFormControl.setValue('');
      this.modelsFormControl.setValue('');
      this.trimsFormControl.setValue('');
      this.tireSizesFormControl.setValue('');
      this.makesFormControl.enable();
      this.modelsFormControl.disable();
      this.trimsFormControl.disable();
      this.tireSizesFormControl.disable();
    });
    this.makesFormControl.valueChanges.subscribe(val => {
      this.searchByVehicleArgs.make = val;
      val != '' ? this.tcService.getModels(this.searchByVehicleArgs.year, val).subscribe(models => {
        this.models = models.data.values;
      }) : null;
      this.modelsFormControl.setValue('');
      this.trimsFormControl.setValue('');
      this.tireSizesFormControl.setValue('');
      this.modelsFormControl.enable();
      this.trimsFormControl.disable();
      this.tireSizesFormControl.disable();
    });
    this.modelsFormControl.valueChanges.subscribe(val => {
      this.searchByVehicleArgs.model = val;
      val != '' ? this.tcService.getTrims(this.searchByVehicleArgs.year, this.searchByVehicleArgs.make, val).subscribe(trims => {
        this.trims = trims.data.values;
      }) : null;
      this.trimsFormControl.setValue('');
      this.tireSizesFormControl.setValue('');
      this.trimsFormControl.enable();
      this.tireSizesFormControl.disable();
    });
    this.trimsFormControl.valueChanges.subscribe(val => {
      this.searchByVehicleArgs.trim = val;
      val != '' ? this.tcService.getTireSize(this.searchByVehicleArgs.year, this.searchByVehicleArgs.make, this.searchByVehicleArgs.model, val).subscribe(tires => {
        this.tires = this.groupTiresByGroupId(tires.data.values);
      }) : null;
      this.tireSizesFormControl.setValue('');
      this.tireSizesFormControl.enable();
    });
    this.tireSizesFormControl.valueChanges.subscribe(val => {
      this.searchByVehicleArgs.car_tire_id = val;
    });
    this.seasonsFormControl.valueChanges.subscribe(val => {
      this.searchByVehicleArgs.season_id = val;
    });
  }

  initSearchByTire(): void {
    this.frontWidthFormControl.valueChanges.subscribe(val => {
      this.searchBySizeArgs.width = val;
      this.searchBySizeDoubleArgs.width.f = val;
      this.frontFilteredWheelSizes = [];
      this.frontFilteredProfiles = [];
      this.frontProfileFromControl.setValue('');
      this.frontProfileFromControl.enable();
      this.frontWheelSizeFormControl.setValue('');
      this.frontWheelSizeFormControl.disable();
      if (val != '') {
        this.frontFilteredCombos = this.tireCombos.data.filter(d => d.w == val);
        this.frontFilteredProfiles = [...new Set(this.frontFilteredCombos.map(d => d.h))];
      }
    });
    this.rearWidthFormControl.valueChanges.subscribe(val => {
      this.searchBySizeDoubleArgs.width.r = val;
      this.rearFilteredWheelSizes = [];
      this.rearFilteredProfiles = [];
      this.rearProfileFromControl.setValue('');
      this.rearProfileFromControl.enable();
      this.rearWheelSizeFormControl.setValue('');
      this.rearWheelSizeFormControl.disable();
      if (val != '') {
        this.rearFilteredCombos = this.tireCombos.data.filter(d => d.w == val);
        this.rearFilteredProfiles = [...new Set(this.rearFilteredCombos.map(d => d.h))];
      }
    });
    this.frontProfileFromControl.valueChanges.subscribe(val => {
      this.searchBySizeDoubleArgs.height.f = val;
      this.searchBySizeArgs.height = val;
      this.frontFilteredWheelSizes = [];
      this.frontWheelSizeFormControl.setValue('');
      this.frontWheelSizeFormControl.enable();
      if (val.toString() != '') {
        let smallerSet = this.frontFilteredCombos.filter(d => d.h == val);
        this.frontFilteredWheelSizes = [...new Set(smallerSet.map(d => d.r))];
      }
    });
    this.rearProfileFromControl.valueChanges.subscribe(val => {
      this.searchBySizeDoubleArgs.height.r = val;
      this.rearFilteredWheelSizes = [];
      this.rearWheelSizeFormControl.setValue('');
      this.rearWheelSizeFormControl.enable();
      if (val.toString() != '') {
        let smallerSet = this.rearFilteredCombos.filter(d => d.h == val);
        this.rearFilteredWheelSizes = [...new Set(smallerSet.map(d => d.r))];
      }
    });
    this.frontWheelSizeFormControl.valueChanges.subscribe(val => {
      this.searchBySizeDoubleArgs.rim.f = val;
      this.searchBySizeArgs.rim = val;
    });
    this.rearWheelSizeFormControl.valueChanges.subscribe(val => {
      this.searchBySizeDoubleArgs.rim.r = val;
    });
    this.seasonsFormControl.valueChanges.subscribe(val => {
      this.searchBySizeArgs.season_id = val;
      this.searchBySizeDoubleArgs.season_id = val;
    });
    this.speedRatingFormControl.valueChanges.subscribe(val => {
      this.searchBySizeArgs.speed_rating = val;
    });
    this.loadIndexFormControl.valueChanges.subscribe(val => {
      this.searchBySizeArgs.load_index = val;
    });
  }

  findByVehicleDisabled(): boolean {
    return this.yearsFormControl.hasError('required') ||
      this.makesFormControl.hasError('required') ||
      this.modelsFormControl.hasError('required') ||
      this.trimsFormControl.hasError('required') ||
      this.tireSizesFormControl.hasError('required') ||
      this.seasonsFormControl.hasError('required');
  }

  findByTireSizeSameTiresDisabed(): boolean {
    return this.frontWidthFormControl.hasError('required') ||
      this.frontProfileFromControl.hasError('required') ||
      this.frontWheelSizeFormControl.hasError('required') ||
      this.seasonsFormControl.hasError('required');
  }

  findByTireSizeDiffTiresDisabed(): boolean {
    return this.frontWidthFormControl.hasError('required') ||
      this.frontProfileFromControl.hasError('required') ||
      this.frontWheelSizeFormControl.hasError('required') ||
      this.rearWidthFormControl.hasError('required') ||
      this.rearProfileFromControl.hasError('required') ||
      this.rearWheelSizeFormControl.hasError('required') ||
      this.seasonsFormControl.hasError('required');
  }

  setByVehicle(): void {
    this.byVehicle = true;
    this.byTireSize = false;
  }

  setByTireSize(): void {
    this.byVehicle = false;
    this.byTireSize = true;
  }

  setDifferentRearSizeOn(): void {
    this.differentRearSize = true;
  }

  setDifferentRearSizeOff(): void {
    this.differentRearSize = false;
  }

  groupTiresByGroupId(tires: TireDataValues[]): Tires[] {
    let finalTires: Tires[] = [];
    let grouped = tires.reduce((groupedTires, tire) => {
      const key = tire.group;
      if (!groupedTires[key]) {
        groupedTires[key] = [];
      }
      groupedTires[key].push(tire);
      return groupedTires;
    }, {} as Record<string, TireDataValues[]>);
    let keys = Object.keys(grouped);
    keys.forEach(key => {
      let t: Tires = {
        name: '',
        id: '',
        description: ''
      };
      if(grouped[key].length == 1) {
        t.name = grouped[key][0].rim + '"';
        t.description = grouped[key][0].size_description;
        t.id = grouped[key][0].cartireid;
      }
      else if(grouped[key].length == 2) {
        let front = grouped[key].find(t => t.frb == 'F');
        let rear = grouped[key].find(t => t.frb == 'R');
        t.name = 'Front : Rear ';
        t.description = front?.size_description + ' : ' + rear?.size_description;
        t.id = front?.cartireid + '||' + rear?.cartireid;
      }
      finalTires.push(t);
    });

    return finalTires;
  }

}
