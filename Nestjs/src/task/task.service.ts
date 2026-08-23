import { Injectable } from '@nestjs/common';


interface User{
    name:string;
    password:string;
    email:string;
    age:number

}
@Injectable()
export class TaskService {

    public user: User[]=[
        {
            name:'user1',
            password:'admin',
            email:'user3@gamil.com',
            age:20


        },
         {
            name:'user2',
            password:'admin',
            email:'user3@gamil.com',
            age:20


        },
         {
            name:'user3',
            password:'admin',
            email:'user3@gamil.com',
            age:20


        }
    ]

    
}
