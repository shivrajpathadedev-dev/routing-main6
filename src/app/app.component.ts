import { Component, Inject, inject } from '@angular/core';
import { AuthService } from './services/auth.service';
import { SpinnerService } from './services/spinner.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'routing-main6';
   islogidIn: boolean = false
  private _authservice = Inject(AuthService)
  private _spinnerService=inject(SpinnerService)
  ngOnInit(): void {
   setTimeout(()=>{
     this._spinnerService.isLoadingObj$.subscribe(res=>{
      this.islogidIn=res
    })
   },1000)
  }
}
