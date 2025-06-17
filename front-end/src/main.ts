import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { Chart } from 'chart.js';
import { AppModule } from './app/app.module';
(window as any).Chart = Chart;

platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.error(err));
