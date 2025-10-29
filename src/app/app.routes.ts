import { Routes } from '@angular/router';
import { DataTableComponent } from './data-table/data-table.component';
import { VideoPlayerComponent } from './video-player/video-player.component';


export const routes: Routes = [
  { path: '', redirectTo: 'video', pathMatch: 'full' },
  { path: 'video', component: VideoPlayerComponent },
  { path: 'data', component: DataTableComponent }
];
