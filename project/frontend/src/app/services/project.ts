import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
    providedIn:'root'
})
export class Project {

constructor(private http:HttpClient){}

getProducts(){
    return this.http.get("http://localhost:3000/project/product");
}

getuser(){
    return this.http.get("http://localhost:3000/project/user");
}

  getDelProduct(id:number){
    return this.http.delete(`http://localhost:3000/project/Delete/${id}`)
  }

  getLogin(username:string){
    return this.http.post('http://localhost:3000/project/login',
        {username:username}
    )
  }
}
