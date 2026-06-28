import { Injectable } from '@angular/core';
import { Iproduct, IresProduct } from '../models/product';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
productsArr: Array<Iproduct> = [
  {
    pname: 'Samsung Galaxy S25 Ultra',
    pid: '301',
    pstatus: 'Delivered',
    canReturn: 1,
    productimg: 'https://picsum.photos/id/1015/300/200'
  },
  {
    pname: 'Sony PlayStation 5',
    pid: '302',
    pstatus: 'In-Progress',
    canReturn: 1,
    productimg: 'https://picsum.photos/id/1040/300/200'
  },
  {
    pname: 'Apple Watch Series 10',
    pid: '303',
    pstatus: 'Dispatched',
    canReturn: 0,
    productimg: 'https://picsum.photos/id/1050/300/200'
  },
  {
    pname: 'Asus ROG Strix Laptop',
    pid: '304',
    pstatus: 'Delivered',
    canReturn: 1,
    productimg: 'https://picsum.photos/id/1060/300/200'
  },
  {
    pname: 'Canon PIXMA Printer',
    pid: '305',
    pstatus: 'In-Progress',
    canReturn: 1,
    productimg: 'https://picsum.photos/id/1070/300/200'
  },
  {
    pname: 'Noise Smart Watch',
    pid: '306',
    pstatus: 'Dispatched',
    canReturn: 0,
    productimg: 'https://picsum.photos/id/1084/300/200'
  },
  {
    pname: 'Lenovo IdeaPad Slim 5',
    pid: '307',
    pstatus: 'Delivered',
    canReturn: 1,
    productimg: 'https://picsum.photos/id/1081/300/200'
  },
  {
    pname: 'Marshall Bluetooth Speaker',
    pid: '308',
    pstatus: 'In-Progress',
    canReturn: 1,
    productimg: 'https://picsum.photos/id/1082/300/200'
  }
];
  constructor() { }

  fetchproductdata():Observable<Iproduct[]>{
    return of(this.productsArr)
  }
  
  fetchproductId(id:string):Observable<Iproduct>{
    let productId=this.productsArr.find(t=>t.pid===id)!
    return of(productId)
  }

  createproduct(product:Iproduct):Observable<IresProduct<Iproduct>>{
    this.productsArr.push(product)
    return of({
      msg:`The product ${product.pname} is added succefully!!`,
      data:product
    })
  }

  updateProduct(product:Iproduct){
    let get_index=this.productsArr.findIndex(t=>t.pid===product.pid)
    this.productsArr[get_index]=product
    return of({
      msg:`The product ${product.pname} is Updated succefully!!`,
      data:product
    })
  }

  removeProduct(product:string):Observable<IresProduct<Iproduct>>{
    let get_index=this.productsArr.findIndex(t=>t.pid===product)
    let productId=this.productsArr.splice(get_index,1)
    return of({
      msg:`The product ${productId[0].pname} is removed Successfully!!`,
      data:productId[0]
    })
  }
}
