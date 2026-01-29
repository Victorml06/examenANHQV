import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'pMayuscula'
})
export class PMayusculaPipe implements PipeTransform {

  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }

}
