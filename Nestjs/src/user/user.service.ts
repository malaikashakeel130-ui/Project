import { Injectable } from '@nestjs/common';


 export interface Book{
        title:string;
        name:string;
        id:number;
    }

@Injectable()
export class UserService {

   
 public book : Book[] = [];

    addBook() : string{
        return " this will add book"
    }

    removeBook() : string{
        return " this will  remove book"
    }

    updateBook() : string{
        return " this will update book"
    }

    findBooks() : string{
        return " this will find  all books"
    }

//array

     AddBooks(book :Book):string{
        this.book.push(book);
        return "book has been added successfully"
     }

     RemoveBook( book:Book):string{
        this.book.push(book);
        return "book has been deleted successfully"
     }
      

    updateBooks( book : Book) : string{
      let index= this.book.findIndex((currentBook)=>{
        return currentBook.id===book.id;
      });
       return "update book successfully"
    }

   removebooks(bookid: string): string {

  this.book = this.book.filter((currentBook) => {
    return currentBook.id != Number(bookid);
  });

  return "deleted book successfully";
}

        //find 

        FindBooks():Book[]{
            return this.book;
        }

    
}
