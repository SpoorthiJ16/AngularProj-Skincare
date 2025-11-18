// routine.service.ts
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class RoutineService {
  private routines = [
    {
      type: 'dry',
      routine:
        'Dry Skin Routine: Wash your face once a day with a gentle, hydrating cleanser and lukewarm water.\n Avoid overscrubbing or using hot water. Pat your face dry with a soft towel. \nTone your skin with an alcohol-free toner to restore skin pH.\n Apply a serum to target specific skin concerns, such as dryness, dullness, or wrinkles. Moisturize your skin with a nourishing, noncomedogenic moisturizer to lock in hydration.',
    },
    {
      type: 'oily',
      routine:
        'Oily Skin Routine: Cleanse your skin twice a day with a gentle cleanser. Follow up with a glycolic acid toner. Try a gel moisturizer. Treat your skin with benzoyl peroxide or retinol. Moisturize morning and night with a lightweight moisturizer.',
    },
    {
      type: 'acne',
      routine:
        'Washing your face gently with a cleanser twice a day.\n Applying an acne treatment medication, such as benzoyl peroxide or salicylic acid.\n Applying a non-greasy moisturizer to hydrate your skin.\n Applying sunscreen to protect your skin from UV rays.\n Drinking water, lemon juice, or apple cider vinegar to detoxify your body',
    },
    {
      type: 'normal',
      routine:
        'A Normal Skin Care Routine Should Include:Cleansing twice a day with a gentle, nonfoaming cleanser.Moisturizing with a light, hydrating moisturizer. Protecting your skin from sun damage with an SPF of 30 or more.Exfoliating at least once a week with a product designed for your skin type.Using a normal skin mask once or twice per week, ideally after exfoliation.',
    },
  ];

  getRoutineByType(skinType: string): string {
    const routineObj = this.routines.find(
      (routine) => routine.type === skinType
    );
    if (routineObj) {
      const routineItems = routineObj.routine.split('. ');
      const formattedRoutine = routineItems.join('.\n');
      return formattedRoutine;
    }
    return 'No routine found for this skin type.';
  }
}
