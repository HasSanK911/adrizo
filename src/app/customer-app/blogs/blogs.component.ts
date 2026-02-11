import { Component, AfterViewInit, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DataService } from '../../services/data.service';
import { CommonModule } from '@angular/common';

declare var $: any;
declare var AOS: any;
declare var WOW: any;

@Component({
  selector: 'app-blogs',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './blogs.component.html',
  styleUrl: './blogs.component.css'
})
export class BlogsComponent implements AfterViewInit, OnInit {
  blogs: any[] = [];

  constructor(private router: Router, private dataService: DataService) { }

  ngOnInit(): void {
    this.dataService.getBlogs().subscribe(data => {
      this.blogs = data;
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

  gotoBlogsDetails(slug?: string) {
    if (slug) {
      this.router.navigate(['/blogs-details', slug]);
    } else {
      this.router.navigate(['/blogs']);
    }
  }
}
