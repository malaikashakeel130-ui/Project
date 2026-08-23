import { Injectable,BadRequestException } from '@nestjs/common';

@Injectable()
export class StudentService {

calculateResult(marks:number[]){


    for(const mark of marks)
    if(mark<0 || mark>100){
        throw new BadRequestException(

            'numbers must be between 0 and 100'
        );

        }
    
 const total = marks.reduce((sum,mark)=>sum+mark,0);
    const average = total/marks.length;

    let grade : string;

    if(average>=80){
        grade='A';
    }else if(average >=70){
        grade='B';
    }else if (average >= 60){
        grade='C';
    }else if (average >= 50){
        grade='D';
    }


    return{
        marks,
        total,
        average,
       
    }
}

}
