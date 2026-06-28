import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { Iproduct } from 'src/app/models/product';
import { ProductService } from 'src/app/services/product.service';
import { GetConfirmComponent } from '../../get-confirm/get-confirm.component';
import { SnackbarService } from 'src/app/services/snackbar.service';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss']
})
export class ProductComponent implements OnInit {
productObj!:Iproduct
productId!:string
  constructor(
    private _productservice:ProductService,
    private _router:Router,
    private _routers:ActivatedRoute,
    private _matdialog:MatDialog,
    private _snackbar:SnackbarService
  ) { }

  ngOnInit(): void {
    this.getproduct()
  }

  getproduct(){
    this._routers.params.subscribe(params=>{
      this.productId=params['id']
      this._productservice.fetchproductId(this.productId)
      .subscribe({
        next:data=>{
          this.productObj=data
        },
        error:err=>{
          console.log(err);
        }
      })
    })
  }

  onRemove() {
  let matconfig = new MatDialogConfig();
  matconfig.width = '450px';
  matconfig.disableClose = true;
  matconfig.data = `Are you sure do you want to remove this product?`;

  let dialogRef = this._matdialog.open(GetConfirmComponent, matconfig);

  dialogRef.afterClosed().subscribe(res => {

    if (res) {

      this._productservice.removeProduct(this.productId)
        .subscribe({
          next: data => {

            this._snackbar.openSuccesssnackbar(data.msg);

            this._productservice.fetchproductdata()
              .subscribe(products => {

                if (products.length > 0) {
                  this._router.navigate(['/products', products[0].pid]);
                } else {
                  this._router.navigate(['/products']);
                }

              });

          },
          error: err => {
            this._snackbar.openErrorsnackbar(err.msg);
          }
        });

    } else {
      this._snackbar.openErrorsnackbar('Product removal cancelled!!');
    }

  });
}
}
