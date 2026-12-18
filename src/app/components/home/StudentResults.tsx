"use client";

import useEmblaCarousel from "embla-carousel-react";
import { EmblaCarouselType, EmblaEventType } from "embla-carousel";

import { useCallback, useEffect, useRef } from "react";
import Image from "next/image";

import { siteStudentResultsConfig as studentResults } from "@/config/site";
import Title from "../ui/Title";

const SCALE_FACTOR = 0.15;
const OPACITY_FACTOR = 0.5;

const numberWithinRange = (number: number, min: number, max: number): number =>
  Math.min(Math.max(number, min), max);

export default function StudentResults() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    containScroll: false,
    slidesToScroll: 1,

    breakpoints: {
      "(min-width: 768px)": {
        align: "start",
        slidesToScroll: 2,
      },
      "(min-width: 1250px)": {
        align: "start",
        slidesToScroll: 3,
      },
    },
    watchDrag: (emblaApi) => {
      return emblaApi.canScrollNext() || emblaApi.canScrollPrev();
    },
  });

  const scaleTweenFactor = useRef(0);
  const opacityTweenFactor = useRef(0);

  const tweenNodes = useRef<HTMLElement[]>([]);

  const setScaleFactor = useCallback((emblaApi: EmblaCarouselType) => {
    scaleTweenFactor.current = SCALE_FACTOR * emblaApi.scrollSnapList().length;
  }, []);

  const setOpacityFactor = useCallback((emblaApi: EmblaCarouselType) => {
    opacityTweenFactor.current =
      OPACITY_FACTOR * emblaApi.scrollSnapList().length;
  }, []);

  const setTweenNodes = useCallback((emblaApi: EmblaCarouselType) => {
    tweenNodes.current = emblaApi
      .slideNodes()
      .map(
        (slideNode) =>
          slideNode.querySelector(".embla_slideNode") as HTMLElement,
      );
  }, []);

  const applySlideEffects = useCallback(
    (emblaApi: EmblaCarouselType, eventName?: EmblaEventType) => {
      if (window.matchMedia("(min-width: 768px)").matches) {
        tweenNodes.current.forEach((node) => {
          node.style.transform = "";
        });

        emblaApi.slideNodes().forEach((node) => {
          node.style.opacity = "";
        });
        return;
      }

      const engine = emblaApi.internalEngine();
      const scrollProgress = emblaApi.scrollProgress();
      const slidesInView = emblaApi.slidesInView();
      const isScrollEvent = eventName === "scroll";

      emblaApi.scrollSnapList().forEach((scrollSnap, snapIndex) => {
        let diffToSnap = scrollSnap - scrollProgress;
        const slidesInSnap = engine.slideRegistry[snapIndex];

        slidesInSnap.forEach((slideIndex) => {
          if (isScrollEvent && !slidesInView.includes(slideIndex)) return;

          if (engine.options.loop) {
            engine.slideLooper.loopPoints.forEach((loopPoint) => {
              const target = loopPoint.target();

              if (slideIndex === loopPoint.index && target != 0) {
                const sign = Math.sign(target);

                if (sign === -1) {
                  diffToSnap = scrollSnap - (1 + scrollProgress);
                }

                if (sign === 1) {
                  diffToSnap = scrollSnap + (1 - scrollProgress);
                }
              }
            });
          }

          const scaleValue =
            1 - Math.abs(diffToSnap * scaleTweenFactor.current);
          const opacityValue =
            1 - Math.abs(diffToSnap * opacityTweenFactor.current);

          const tweenNode = tweenNodes.current[slideIndex];

          tweenNode.style.transform = `scale(${numberWithinRange(scaleValue, 0, 1)})`;
          emblaApi.slideNodes()[slideIndex].style.opacity = numberWithinRange(
            opacityValue,
            0,
            1,
          ).toString();
        });
      });
    },
    [],
  );

  useEffect(() => {
    if (!emblaApi) return;

    setScaleFactor(emblaApi);
    setOpacityFactor(emblaApi);

    setTweenNodes(emblaApi);
    applySlideEffects(emblaApi);

    emblaApi
      .on("reInit", setScaleFactor)
      .on("reInit", setOpacityFactor)
      .on("reInit", setTweenNodes)
      .on("reInit", applySlideEffects)
      .on("scroll", applySlideEffects)
      .on("slideFocus", applySlideEffects);
  }, [
    emblaApi,
    setScaleFactor,
    setOpacityFactor,
    setTweenNodes,
    applySlideEffects,
  ]);

  return (
    <section
      className="px-6 py-24 bg-background-secondary tablet:px-12 tablet:py-32 desktop:px-16"
      aria-label="Student results"
    >
      <div className="mb-16 grid grid-cols-1 gap-12 items-end desktop:grid-cols-12">
        <div className="desktop:col-span-7 reveal">
          <Title
            subtitle={studentResults.subtitle}
            title={studentResults.title}
            titleAccent={studentResults.titleAccent}
          />
        </div>

        <ul className="grid grid-cols-3 gap-2 desktop:col-span-5 min-[425px]:gap-6 reveal">
          {studentResults.statistics.map(({ value, label }) => (
            <li
              key={label}
              className="pl-2 border-l border-[#D8D0C5] min-[375px]:pl-4"
            >
              <p className="font-serif text-[36px] leading-none text-[#815e37] tablet:text-[48px]">
                {value}
              </p>
              <p className="mt-2 text-[11px] uppercase tracking-[0.15em] text-[#3c3733] min-[375px]:text-[12px] min-[375px]:tracking-[0.2em]">
                {label}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div className="mb-16 w-full min-w-0 reveal">
        <div
          className="overflow-hidden touch-pan-y"
          ref={emblaRef}
          aria-roledescription="carousel"
          aria-label="Student testimonials"
        >
          <div
            className={[
              "grid grid-flow-col auto-cols-[75%]",
              "tablet:auto-cols-[50%]",
              "desktop:auto-cols-[33.33333%] desktop:-ml-4",
            ].join(" ")}
          >
            {studentResults.testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className="min-w-0 tablet:px-4 desktop:px-4"
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${studentResults.testimonials.length}`}
              >
                <div className="embla_slideNode flex h-full flex-col">
                  <div className="relative aspect-[4/5] w-[100%] overflow-hidden rounded-sm">
                    <Image
                      src={testimonial.image.src}
                      alt={testimonial.image.alt}
                      fill
                      sizes="
                        (min-width: 1250px) calc(33.333vw - 69.333px),
                        (min-width: 768px) calc(50vw - 80px),
                        calc(75vw - 36px)
                      "
                      className={[
                        "w-full h-full object-cover object-top",
                        "hover:scale-105 transition-transform duration-1000",
                        "!opacity-100",
                      ].join(" ")}
                      loading={index === 0 ? "eager" : "lazy"}
                      fetchPriority={index === 0 ? "high" : "auto"}
                    />
                  </div>

                  <div className="p-8 mt-8 flex flex-1 flex-col item-center border border-[#815e37]/10 bg-[#F7F0E8] tablet:p-10">
                    <svg
                      width="32"
                      height="36"
                      aria-hidden="true"
                      className="fill-[#bb986c]"
                    >
                      <use href={studentResults.icon} />
                    </svg>
                    <p className="mt-4 mb-8 font-serif italic text-[20px] leading-snug text-[#0d0a0b] tablet:text-[24px] tablet:leading-loose">
                      {testimonial.quote}
                    </p>

                    <div className="pt-6 mt-auto border-t border-[#815e37]/10">
                      <p className="text-[14px] leading-tight text-[#060404]">
                        {testimonial.studentName}
                      </p>
                      <p className="mt-1 text-[12px] tracking-wide text-[#57514d]">
                        {testimonial.detail}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
