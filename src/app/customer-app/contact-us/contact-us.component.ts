import { Component, AfterViewInit } from '@angular/core';
import { Router } from '@angular/router';

declare var $: any;
declare var AOS: any;
declare var WOW: any;

@Component({
  selector: 'app-contact-us',
  standalone: true,
  imports: [],
  templateUrl: './contact-us.component.html',
  styleUrl: './contact-us.component.css'
})
export class ContactUsComponent implements AfterViewInit {
  constructor(private router: Router) { }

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

  gotoContactUs() {
    this.router.navigate(['/contact-us']);
  }
}
