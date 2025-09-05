import { Component, Input } from '@angular/core';
import { AccordionInfo } from 'src/app/data/objects';

@Component({
  selector: 'app-accordion',
  templateUrl: './accordion.component.html',
  styleUrls: ['./accordion.component.scss']
})
export class AccordionComponent {

  @Input() accordionInfo: AccordionInfo[] = [];

}
