import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import Highcharts from 'highcharts';
import { SAMPLE_DATA } from '../../sample-data';


@Component({
  selector: 'app-data-table',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './data-table.component.html',
  styleUrls: ['./data-table.component.css'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA], // ⚡ allow <highcharts-chart>
})
export class DataTableComponent implements OnInit {
  data = SAMPLE_DATA;
  viewMode: 'table' | 'chart' = 'table';
  chartType: 'line' | 'column' = 'line';
  Highcharts: typeof Highcharts = Highcharts;
  chartOptions!: Highcharts.Options;

  ngOnInit() {
    this.updateChart();
  }

  updateChart() {
    const categories = this.data.map((d) => d.dayOfWeek);
    const visitors = this.data.map((d) => d.visistorCounts);

    this.chartOptions = {
      chart: { type: this.chartType },
      title: { text: 'Visitors by Day' },
      xAxis: { categories },
      yAxis: { title: { text: 'Visitor Count' } },
      series: [{ name: 'Visitors', type: this.chartType, data: visitors }],
    };
  }

  toggleView(view: 'table' | 'chart') {
    this.viewMode = view;
  }

  changeChartType(event: Event) {
    this.chartType = (event.target as HTMLSelectElement).value as 'line' | 'column';
    this.updateChart();
  }

  isAboveThreshold(value: number, total: number) {
    return (value / total) * 100 > 15;
  }
}
