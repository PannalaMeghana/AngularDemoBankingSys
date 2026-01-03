import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'genderTitle',
})
export class GenderTitlePipe implements PipeTransform {

 transform(gender: string): string {
    return gender === 'F' ? 'Miss.' : 'Mr.';
  }
}
