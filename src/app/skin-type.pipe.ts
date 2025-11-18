import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'skinType',
})
export class SkinTypePipe implements PipeTransform {
  transform(value: string): string {
    switch (value.toLowerCase()) {
      case 'dry':
        return 'Dry Skin';
      case 'oily':
        return 'Oily Skin';
      case 'acne':
        return 'Acne-prone Skin';
      case 'normal':
        return 'Normal Skin';
      default:
        return 'Unknown Skin Type';
    }
  }
}