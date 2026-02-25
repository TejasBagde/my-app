import { isPlatformBrowser } from '@angular/common';
import { Component, inject, PLATFORM_ID } from '@angular/core';
import { CardModule } from 'primeng/card';

import { ChartModule } from 'primeng/chart';

@Component({
  selector: 'app-my-performance',
  imports: [ChartModule, CardModule],
  templateUrl: './my-performance.html',
  styleUrl: './my-performance.scss',
})
export class MyPerformance {
 data: any;
  options: any;
  platformId = inject(PLATFORM_ID);
  // configService = inject(AppConfigService);
  // designerService = inject(DesignerService);

  ngOnInit() {
    this.initChart();
  }

  initChart() {
    if (isPlatformBrowser(this.platformId)) {
      const documentStyle = getComputedStyle(document.documentElement);
      const textColor = documentStyle.getPropertyValue('--p-text-color');

      this.data = {
        labels: ['A', 'B', 'C'],
        datasets: [
          {
            data: [300, 50, 100],
            backgroundColor: [documentStyle.getPropertyValue('--p-cyan-500'), documentStyle.getPropertyValue('--p-orange-500'), documentStyle.getPropertyValue('--p-gray-500')],
            hoverBackgroundColor: [documentStyle.getPropertyValue('--p-cyan-400'), documentStyle.getPropertyValue('--p-orange-400'), documentStyle.getPropertyValue('--p-gray-400')]
          }
        ]
      };

      this.options = {
        cutout: '60%',
        plugins: {
          legend: {
            labels: {
              color: textColor
            }
          }
        }
      };
      // this.cd.markForCheck();
    }
  }
}
