// cureskin.component.ts
import { Component } from '@angular/core';
import { Router,ActivatedRoute } from '@angular/router';
import { RoutineService } from '../routine.service';

@Component({
  selector: 'app-cureskin',
  templateUrl: './cureskin.component.html',
  styleUrls: ['./cureskin.component.css'],
})
export class CureskinComponent {
  skinType: string = '';
  routine: string = '';
  //private _router:Router;

  constructor(private routineService:RoutineService,private router:Router) {}

  selectSkinType(type: string) {
    this.skinType = type;
    this.routine = this.routineService.getRoutineByType(this.skinType);
   
    this.router.navigate(['/normal', this.skinType]);
  }

  onSubmit() {
    this.routine = this.routineService.getRoutineByType(this.skinType);
    
  }
}
