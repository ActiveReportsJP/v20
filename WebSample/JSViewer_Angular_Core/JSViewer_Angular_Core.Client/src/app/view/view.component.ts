import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Params } from '@angular/router';
import { ReportViewerComponent } from '../report-viewer/report-viewer.component';

@Component({
  selector: 'app-view',
  templateUrl: './view.component.html',
  styleUrls: ['./view.component.css'],
  imports: [ReportViewerComponent]
})
export class ViewComponent implements OnInit, OnDestroy {
  public reportName: string = "";
  private sub: any;

  constructor(private route: ActivatedRoute, private cdr: ChangeDetectorRef) {
  }

  ngOnInit() {
    this.sub = this.route.params.subscribe((params: Params) => {
      this.reportName = params['id'];
      this.cdr.markForCheck();
    });
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }
}
