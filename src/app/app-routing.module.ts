import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './component/home/home.component';
import { ProductDashboardComponent } from './component/product-dashboard/product-dashboard.component';
import { ProductFormComponent } from './component/product-dashboard/product-form/product-form.component';
import { ProductComponent } from './component/product-dashboard/product/product.component';
import { FairsDashboardComponent } from './component/fairs-dashboard/fairs-dashboard.component';
import { FairsDetailsComponent } from './component/fairs-dashboard/fairs-details/fairs-details.component';
import { PageNotFoundComponent } from './component/page-not-found/page-not-found.component';
import { AuthComponent } from './component/auth/auth.component';
import { AuthGuard } from './services/auth.guard';
import { userRoleGuard } from './services/userRole.guard';
import { CanDeactivateGuard } from './services/can-deactivate.guard';
import { UsersDashboardComponent } from './component/users-dashboard/users-dashboard.component';
import { UserFormComponent } from './component/users-dashboard/user-form/user-form.component';
import { UserComponent } from './component/users-dashboard/user/user.component';

const routes: Routes = [
  {
    path:'',
    component:AuthComponent
  },
  {
    path:'home',
    component:HomeComponent ,
    canActivate:[AuthGuard,userRoleGuard],
    title: 'Home',
     data: {
      userRole: ['buyer', 'Admin', 'superAdmin']
    }
  },
 
  {
    path:'products',
    component:ProductDashboardComponent,
    children:[
      {
    path:'addproducts',
    component:ProductFormComponent
  },
  {
    path:':id',
    component:ProductComponent
  },
  {
    path:':id/edit',
    component:ProductFormComponent,
    canDeactivate:[CanDeactivateGuard]
  }
    ]
  },
   {
    path: 'users',
    component: UsersDashboardComponent,
    canActivate:[AuthGuard,userRoleGuard],
     data: {
      userRole: ['Admin', 'superAdmin']
    },
    title: 'Users',
    children: [
      {
        path: 'addusers',
        component: UserFormComponent,
      },
      {
        path: ':uid',
        component: UserComponent
      },
      {
        path: ':uid/edit',
        component: UserFormComponent,
    canDeactivate:[CanDeactivateGuard]
      }
    ]
  },
 {
  path: 'fairs',
  component: FairsDashboardComponent,
  children: [
    {
      path: ':id',
      component: FairsDetailsComponent
    }
  ]
},
 {
    path: 'path-not-found',
    component: PageNotFoundComponent,
    data: {
      msg: `page not found using static data !!!`
    }
  },
  {
    path: '**',
    redirectTo: 'path-not-found'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }