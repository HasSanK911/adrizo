import { Component, AfterViewInit, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DataService } from '../../services/data.service';
import { CommonModule } from '@angular/common';

declare var $: any;
declare var AOS: any;
declare var WOW: any;

@Component({
  selector: 'app-about-us',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about-us.component.html',
  styleUrl: './about-us.component.css'
})
export class AboutUsComponent implements AfterViewInit, OnInit {
  profile: any;
  team: any[] = [];
  feedbacks: any[] = [];

  constructor(private router: Router, private dataService: DataService) { }

  ngOnInit(): void {
    this.dataService.getProfile().subscribe(data => {
      this.profile = data;
    });

    this.dataService.getTeam().subscribe(data => {
      this.team = data;
      this.refreshSliders();
    });

    this.dataService.getFeedback().subscribe(data => {
      this.feedbacks = data;
      this.refreshSliders();
    });
  }

  refreshSliders() {
    setTimeout(() => {
      this.initSliders();
    }, 100);
  }

  gotoHome() {
    this.router.navigate(['/']);
  }

  gotoAboutUs() {
    this.router.navigate(['/about-us']);
  }

  gotoContactUs() {
    this.router.navigate(['/contact-us']);
  }

  gotoBlogs() {
    this.router.navigate(['/blogs']);
  }

  gotoBlogsDetails(slug: string) {
    this.router.navigate(['/blogs-details', slug]);
  }

  ngAfterViewInit(): void {
    this.initSliders();
  }

  initSliders() {
    // ---------------- Data CSS Js
    $("[data-background]").each(function (this: any) {
      $(this).css("background-image", "url( " + $(this).attr("data-background") + "  )");
    });

    // ---------------- Counter Up
    let counter = $('.counter');
    if (counter.length > 0) {
      (counter as any).counterUp({
        delay: 10,
        time: 1000
      });
    }

    // ---------------- Slick Slider
    let htCarousel = $(".ht-carousel");
    if (htCarousel.length > 0) {
      (htCarousel as any).each(function (this: any) {
        if ($(this).hasClass('slick-initialized')) {
          $(this).slick('unslick');
        }
        $(this).slick({
          dots: $(this).data("dots") || false,
          arrows: $(this).data("arrows") || false,
          infinite: $(this).data("infinite") || true,
          speed: $(this).data("speed") || 500,
          slidesToShow: $(this).data("slide-show") || 1,
          slidesToScroll: $(this).data("slide-scroll") || 1,
          autoplay: $(this).data("autoplay") || false,
          autoplaySpeed: $(this).data("autoplay-speed") || 3000,
          prevArrow: '<button type="button" class="slick-prev"><i class="bi bi-chevron-left"></i></button>',
          nextArrow: '<button type="button" class="slick-next"><i class="bi bi-chevron-right"></i></button>',
          responsive: [
            {
              breakpoint: 1200,
              settings: {
                slidesToShow: $(this).data("lg-slide-show") || $(this).data("slide-show") || 1,
              }
            },
            {
              breakpoint: 992,
              settings: {
                slidesToShow: $(this).data("md-slide-show") || $(this).data("slide-show") || 1,
              }
            },
            {
              breakpoint: 768,
              settings: {
                slidesToShow: $(this).data("sm-slide-show") || $(this).data("slide-show") || 1,
              }
            },
            {
              breakpoint: 576,
              settings: {
                slidesToShow: $(this).data("xs-slide-show") || $(this).data("slide-show") || 1,
              }
            }
          ]
        });
      });
    }

    // ---------------- AOS Animation
    if (typeof AOS !== 'undefined') {
      AOS.init();
    }

    // ---------------- WOW Animation
    if (typeof WOW !== 'undefined') {
      new WOW().init();
    }
  }

}
