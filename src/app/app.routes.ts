import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', redirectTo: '', pathMatch: 'full' },
    {
        path: '',
        loadChildren: () =>
            import('./customer-app/customer-app.module').then(m => m.CustomerAppModule)
    },
    {
        path: 'admin',
        loadChildren: () =>
            import('./administration/administration.module').then(m => m.AdministrationModule)
    },
];
