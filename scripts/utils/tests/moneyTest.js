import { formatCruncy } from '../money.js';

console.log('test suit : format cruncyj')

console.log('convert Cents into Dollars')

if (formatCruncy(2095) === '20.95') {
    console.log('passed');
}else {
    console.log ('failed')
}
  console.log('working with 0')
if (formatCruncy(0) === '0.00'){
    console.log('passed');
} else {
    console.log('failed')
}
console.log('roundup to the nearest cents');
if(formatCruncy(2000.5)=== '20.01'){
    console.log('passed');
}else{
    console.log('failed');
}