import { Component, AfterViewInit, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { DataService } from '../../services/data.service';
import { CommonModule } from '@angular/common';

declare var $: any;
declare var AOS: any;
declare var WOW: any;

@Component({
  selector: 'app-blogs-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './blogs-details.component.html',
  styleUrl: './blogs-details.component.css'
})
export class BlogsDetailsComponent implements AfterViewInit, OnInit {
  blog: any;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private dataService: DataService
  ) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const slug = params['slug'];
      if (slug) {
        this.dataService.getBlogs().subscribe(blogs => {
          this.blog = blogs.find(b => b.slug === slug);
        });
      }
    });
  }

  ngAfterViewInit(): void {
    // ---------------- Data CSS Js
    $("[data-background]").each(function (this: any) {
      $(this).css("background-image", "url( " + $(this).attr("data-background") + "  )");
    });

    // ---------------- AOS Animation
    if (typeof AOS !== 'undefined') {
      AOS.init();
    }

    // ---------------- WOW Animation
    if (typeof WOW !== 'undefined') {
      new WOW().init();
    }
  }

  gotoHome() {
    this.router.navigate(['/']);
  }

  gotoBlogs() {
    this.router.navigate(['/blogs']);
  }

  gotoBlogsDetails() {
    this.router.navigate(['/blogs-details']);
  }
}
