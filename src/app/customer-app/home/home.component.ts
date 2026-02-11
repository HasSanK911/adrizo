import { Component, AfterViewInit, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DataService } from '../../services/data.service';
import { CommonModule } from '@angular/common';

declare var $: any;

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements AfterViewInit, OnInit {
  profile: any;
  blogs: any[] = [];
  feedbacks: any[] = [];

  constructor(private router: Router, private dataService: DataService) { }

  ngOnInit(): void {
    this.dataService.getProfile().subscribe(data => {
      this.profile = data;
    });

    this.dataService.getBlogs().subscribe(data => {
      this.blogs = data.slice(0, 3); // Show top 3 on home page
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

  gotoServices() {
    this.router.navigate(['/services']);
  }

  gotoPortfolio() {
    this.router.navigate(['/portfolio']);
  }

  gotoBlogs() {
    this.router.navigate(['/blogs']);
  }

  gotoContactUs() {
    this.router.navigate(['/contact-us']);
  }

  gotoBlogsDetails(slug?: string) {
    if (slug) {
      this.router.navigate(['/blogs-details', slug]);
    } else {
      this.router.navigate(['/blogs']);
    }
  }

  ngAfterViewInit(): void {
    this.initSliders();
  }

  initSliders() {
    // ---------------- Data CSS Js
    $("[data-background]").each(function (this: any) {
      $(this).css("background-image", "url( " + $(this).attr("data-background") + "  )");
    });

    // Initialize Hero Slider 2
    var $slider = $('.ht-carousel-2');
    var $status1 = $('.pagingInfo1');
    var $status2 = $('.pagingInfo2');

    if ($slider.length > 0) {
      if ($slider.hasClass('slick-initialized')) {
        $slider.slick('unslick');
      }
      $slider.on('init reInit afterChange', function (event: any, slick: any, currentSlide: any, nextSlide: any) {
        if (!slick.$dots) {
          return;
        }
        var i = (currentSlide ? currentSlide : 0) + 0;
        $status1.text(i + 1);
        $status2.text(slick.slideCount);
      });

      $slider.slick({
        arrows: true,
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        nextArrow: $('.next-p2'),
        prevArrow: $('.prev-p2'),
      });
    }

    // Initialize General Carousels
    $(".ht-carousel").each(function (this: any) {
      var themeSlide = $(this);
      function d(data: string) {
        return themeSlide.data(data);
      }

      var prevButton =
        '<button type="button" class="slick-prev"><i class="' +
        d("prev-arrow") +
        '"></i></button>',
        nextButton =
          '<button type="button" class="slick-next"><i class="' +
          d("next-arrow") +
          '"></i></button>';

      if (themeSlide.hasClass('slick-initialized')) {
        themeSlide.slick('unslick');
      }

      themeSlide.slick({
        dots: d("dots") ? true : false,
        fade: d("fade") ? true : false,
        arrows: d("arrows") ? true : false,
        speed: d("speed") ? d("speed") : 1000,
        asNavFor: d("asnavfor") ? d("asnavfor") : false,
        autoplay: d("autoplay") == false ? false : true,
        infinite: d("infinite") == false ? false : true,
        slidesToShow: d("slide-show") ? d("slide-show") : 1,
        adaptiveHeight: d("adaptive-height") ? true : false,
        centerMode: d("center-mode") ? true : false,
        autoplaySpeed: d("autoplay-speed") ? d("autoplay-speed") : 8000,
        centerPadding: d("center-padding") ? d("center-padding") : "0",
        focusOnSelect: d("focuson-select") == false ? false : true,
        pauseOnFocus: d("pauseon-focus") ? true : false,
        pauseOnHover: d("pauseon-hover") ? true : false,
        variableWidth: d("variable-width") ? true : false,
        variableHeight: d("variable-height") ? true : false,
        swipeToSlide: (d('swipetoslide') ? true : false),
        prevArrow: d("prev-arrow")
          ? prevButton
          : '<button type="button" class="slick-prev"><i class="bi bi-arrow-left"></i></button>',
        nextArrow: d("next-arrow")
          ? nextButton
          : '<button type="button" class="slick-next"><i class="bi bi-arrow-right"></i></button>',
        rtl: $("html").attr("dir") == "rtl" ? true : false,
        responsive: [
          {
            breakpoint: 1600,
            settings: {
              arrows: d("xl-arrows") ? true : false,
              dots: d("xl-dots") ? true : false,
              slidesToShow: d("xl-slide-show") ? d("xl-slide-show") : d("slide-show"),
              centerMode: d("xl-center-mode") ? true : false,
              centerPadding: "0",
            },
          },
          {
            breakpoint: 1400,
            settings: {
              arrows: d("ml-arrows") ? true : false,
              dots: d("ml-dots") ? true : false,
              slidesToShow: d("ml-slide-show") ? d("ml-slide-show") : d("slide-show"),
              centerMode: d("ml-center-mode") ? true : false,
              centerPadding: 0,
            },
          },
          {
            breakpoint: 1200,
            settings: {
              arrows: d("lg-arrows") ? true : false,
              dots: d("lg-dots") ? true : false,
              slidesToShow: d("lg-slide-show") ? d("lg-slide-show") : d("slide-show"),
              centerMode: d("lg-center-mode") ? d("lg-center-mode") : false,
              centerPadding: 0,
            },
          },
          {
            breakpoint: 992,
            settings: {
              arrows: d("md-arrows") ? true : false,
              dots: d("md-dots") ? true : false,
              slidesToShow: d("md-slide-show") ? d("md-slide-show") : 1,
              centerMode: d("md-center-mode") ? d("md-center-mode") : false,
              centerPadding: 0,
            },
          },
          {
            breakpoint: 768,
            settings: {
              arrows: d("sm-arrows") ? true : false,
              dots: d("sm-dots") ? true : false,
              slidesToShow: d("sm-slide-show") ? d("sm-slide-show") : 1,
              centerMode: d("sm-center-mode") ? d("sm-center-mode") : false,
              centerPadding: 0,
            },
          },
          {
            breakpoint: 576,
            settings: {
              arrows: d("xs-arrows") ? true : false,
              dots: d("xs-dots") ? true : false,
              slidesToShow: d("xs-slide-show") ? d("xs-slide-show") : 1,
              centerMode: d("xs-center-mode") ? d("xs-center-mode") : false,
              centerPadding: 0,
            },
          }
        ],
      });
    });

    // Custom Arrow Buttons for [data-slick-next] and [data-slick-prev]
    $("[data-slick-next]").each(function (this: any) {
      $(this).off("click").on("click", function (this: any, e: any) {
        e.preventDefault();
        $($(this).data("slick-next")).slick("slickNext");
      });
    });

    $("[data-slick-prev]").each(function (this: any) {
      $(this).off("click").on("click", function (this: any, e: any) {
        e.preventDefault();
        $($(this).data("slick-prev")).slick("slickPrev");
      });
    });

    // Initialize Counters
    if (($.fn as any).counterUp) {
      ($('.counter') as any).each(function (this: any) {
        $(this).counterUp({
          delay: 10,
          time: 1000
        });
      });
    }

    // Initialize AOS
    if ((window as any).AOS) {
      (window as any).AOS.init();
    }

    // Initialize WOW
    if ((window as any).WOW) {
      new (window as any).WOW({
        offset: 100,
        mobile: true
      }).init();
    }
  }
}
