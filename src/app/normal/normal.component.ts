// normal.component.ts
import { Component, Input } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RoutineService } from '../routine.service';
@Component({
  selector: 'app-normal',
  templateUrl: './normal.component.html',
  styleUrls: ['./normal.component.css'],
})
export class NormalComponent {
  @Input() routine: string = '';

  constructor(
    private route: ActivatedRoute,
    private routineService: RoutineService
  ) {
    const skinType = this.route.snapshot.paramMap.get('skinType');
    this.routine = this.routineService.getRoutineByType(skinType || '');
  }
}
