import { Component, AfterViewInit } from '@angular/core';
import { Router } from '@angular/router';

declare var $: any;

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements AfterViewInit {

  constructor(private router: Router) { }

  ngAfterViewInit(): void {
    $(".hamburger-menu").on("click", function (this: any, e: any) {
      e.preventDefault();
      $(".ht-menu-wrapper").addClass('ht-body-visible');
    });

    $(".ht-menu-toggle").on("click", function (this: any, e: any) {
      e.preventDefault();
      $(".ht-menu-wrapper").removeClass('ht-body-visible');
    });

    $(".ht-menu-wrapper").on("click", function (this: any, e: any) {
      // e.preventDefault(); // This might break link clicks inside the menu if not careful
      $(".ht-menu-wrapper").removeClass('ht-body-visible');
    });

    // Prevent menu close when clicking inside the menu area
    $(".ht-menu-area").on("click", function (e: any) {
      e.stopPropagation();
    });
  }

  closeSidebar() {
    $(".ht-menu-wrapper").removeClass('ht-body-visible');
  }

  gotoHome() {
    this.router.navigate(['/']);
  }

  gotoBlogs() {
    this.router.navigate(['/blogs']);
  }

  gotoAboutUs() {
    this.router.navigate(['/about-us']);
  }

  gotoContactUs() {
    this.router.navigate(['/contact-us']);
  }
}
