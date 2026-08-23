import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Project } from '../services/project';
import { CommonModule } from '@angular/common';

@Component({
  imports: [CommonModule],
  selector: 'app-product',
  styleUrl: './product.css',
  templateUrl: './product.html',
})
export class Product  implements OnInit{
products: any[] = [];
  constructor(private project:Project,
    private cdr:ChangeDetectorRef
  ){}

ngOnInit() {

  this.project.getProducts().subscribe({
    next:(res:any)=>{
      console.log(res)
      this.products=res;
      this.cdr.detectChanges();
    },
    error:(err:any)=>{
      console.log(err)
    }
  });


    
}

delProduct(id:number){
  this.project.getDelProduct(id).subscribe({
    next:(res:any)=>{
  console.log("delete products",res)
  this.products =this.products.filter(
    product => product.id !== id
  )
  this.cdr.detectChanges();  
    },
    error:(err:any)=>{
      console.log("delete error",err)
    }
  })
}
}
