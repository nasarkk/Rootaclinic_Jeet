import { useState, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  ChevronLeft,
  ChevronRight,
  X,
  Clock,
  Eye,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import type { Testimonial } from "@shared/schema";

function isInstagramUrl(url: string): boolean {
  return /instagram\.com\/(p|reel|tv)\//i.test(url);
}

function isYouTubeUrl(url: string): boolean {
  return /(?:youtube\.com|youtu\.be)\//i.test(url);
}

function getEmbedUrl(url: string): string | null {
  const ytMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]+)/);
  if (ytMatch) return `https://www.youtube-nocookie.com/embed/${ytMatch[1]}?autoplay=1&rel=0&modestbranding=1`;
  const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
  if (vimeoMatch) return `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`;
  const igMatch = url.match(/instagram\.com\/(p|reel|tv)\/([\w-]+)/);
  if (igMatch) return `https://www.instagram.com/${igMatch[1]}/${igMatch[2]}/embed/`;
  return null;
}

function getOriginalUrl(url: string): string {
  const ytMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]+)/);
  if (ytMatch) return `https://www.youtube.com/watch?v=${ytMatch[1]}`;
  return url;
}

function getYouTubeThumbnail(url: string): string | null {
  const ytMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]+)/);
  if (ytMatch) return `https://img.youtube.com/vi/${ytMatch[1]}/hqdefault.jpg`;
  return null;
}

const viewCounts = ["12K", "8.5K", "15K", "6.2K", "10K", "9.1K", "7.3K"];
const durations = ["4:32", "6:15", "3:48", "5:22", "7:10", "4:55", "3:30"];

export function VideoTestimonialsSlider() {
  const { data: testimonials } = useQuery<Testimonial[]>({
    queryKey: ["/api/testimonials"],
  });

  const videoTestimonials = testimonials?.filter((t) => t.videoUrl) ?? [];
  const scrollRef = useRef<HTMLDivElement>(null);
  const [modalVideo, setModalVideo] = useState<{ url: string; name: string; originalUrl: string } | null>(null);

  if (videoTestimonials.length === 0) return null;

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = 340;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  const openVideo = (videoUrl: string, name: string) => {
    const embedUrl = getEmbedUrl(videoUrl);
    if (embedUrl) {
      setModalVideo({ url: embedUrl, name, originalUrl: getOriginalUrl(videoUrl) });
    }
  };

  return (
    <>
      <section className="py-10 md:py-14 px-4 md:px-6" data-testid="section-video-slider">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-6">
              <Badge variant="secondary" className="mb-3 text-sm px-4 py-1 no-default-hover-elevate" data-testid="badge-video-stories">
                <Play className="w-3.5 h-3.5 mr-1.5" />
                Hair Science
              </Badge>
              <SectionHeading
                title="Understanding Hair Health"
                subtitle="Explore the science behind hair growth, follicle behavior, and modern treatment methods."
              />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <div className="relative group">
              <button
                onClick={() => scroll("left")}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 z-10 w-10 h-10 rounded-full bg-background border shadow-md flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors hidden md:flex"
                data-testid="button-video-scroll-left"
                aria-label="Scroll left"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                onClick={() => scroll("right")}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 z-10 w-10 h-10 rounded-full bg-background border shadow-md flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors hidden md:flex"
                data-testid="button-video-scroll-right"
                aria-label="Scroll right"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              <div
                ref={scrollRef}
                className="flex gap-5 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-4"
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
              >
                {videoTestimonials.map((video, index) => {
                  const isIg = video.videoUrl ? isInstagramUrl(video.videoUrl) : false;
                  const isYt = video.videoUrl ? isYouTubeUrl(video.videoUrl) : false;
                  const thumbnail = video.videoUrl && isYt ? getYouTubeThumbnail(video.videoUrl) : null;
                  const duration = durations[index % durations.length];
                  const views = viewCounts[index % viewCounts.length];

                  return (
                    <div
                      key={video.id}
                      className={`flex-shrink-0 snap-start cursor-pointer group/card ${isIg ? "w-[220px] sm:w-[240px]" : "w-[300px] sm:w-[320px]"}`}
                      onClick={() => video.videoUrl && openVideo(video.videoUrl, video.name)}
                      data-testid={`card-video-${video.id}`}
                    >
                      <div className="rounded-xl overflow-hidden border bg-card shadow-sm hover:shadow-lg transition-all duration-300">
                        <div className={`relative overflow-hidden ${isIg ? "aspect-[9/16]" : "aspect-video"}`}>
                          {thumbnail ? (
                            <img
                              src={thumbnail}
                              alt={`${video.name} video testimonial`}
                              className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-500"
                              loading="lazy"
                              data-testid={`img-video-thumb-${video.id}`}
                            />
                          ) : isIg ? (
                            <div className="w-full h-full bg-gradient-to-b from-purple-600/20 via-pink-500/20 to-orange-400/20 flex flex-col items-center justify-center gap-3">
                              <div className="w-16 h-16 rounded-full border-2 border-pink-500/50 flex items-center justify-center bg-white/10 backdrop-blur-sm">
                                <Play className="w-7 h-7 text-pink-500 ml-0.5 fill-pink-500" />
                              </div>
                              <span className="text-xs font-medium text-muted-foreground">Instagram Reel</span>
                            </div>
                          ) : (
                            <div className="w-full h-full bg-muted flex items-center justify-center">
                              <Play className="w-10 h-10 text-muted-foreground" />
                            </div>
                          )}

                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                          {!isIg && (
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="w-14 h-14 rounded-full bg-white/90 dark:bg-white/80 flex items-center justify-center shadow-lg group-hover/card:scale-110 transition-transform duration-300">
                                <Play className="w-6 h-6 text-primary ml-0.5 fill-primary" />
                              </div>
                            </div>
                          )}

                          <div className="absolute bottom-2 right-2">
                            <Badge className="bg-black/80 text-white text-[10px] px-1.5 py-0.5 no-default-hover-elevate border-0">
                              <Clock className="w-2.5 h-2.5 mr-1" />
                              {duration}
                            </Badge>
                          </div>

                          {isIg && (
                            <div className="absolute top-2 left-2 right-2 flex items-center gap-2">
                              <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 flex items-center justify-center">
                                <div className="w-5.5 h-5.5 rounded-full bg-card flex items-center justify-center text-[8px] font-bold">R</div>
                              </div>
                              <span className="text-white text-[11px] font-semibold truncate drop-shadow-md">rootahairclinic</span>
                            </div>
                          )}

                          {!isIg && (
                            <div className="absolute top-2 left-2">
                              <Badge className="bg-primary text-primary-foreground text-[10px] px-2 py-0.5 no-default-hover-elevate border-0">
                                {video.condition}
                              </Badge>
                            </div>
                          )}
                        </div>

                        <div className="p-3.5">
                          <h3 className="font-semibold text-sm truncate" data-testid={`text-video-name-${video.id}`}>
                            {video.name}
                          </h3>
                          <div className="flex items-center gap-3 mt-1.5 text-xs text-muted-foreground">
                            {video.age && <span>Age {video.age}</span>}
                            <span className="flex items-center gap-1">
                              <Eye className="w-3 h-3" />
                              {views} views
                            </span>
                            {isIg && (
                              <Badge variant="outline" className="text-[9px] px-1.5 py-0 h-4 border-pink-300 text-pink-600">
                                Reel
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <AnimatePresence>
        {modalVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            onClick={() => setModalVideo(null)}
            data-testid="modal-video-player"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-4xl rounded-xl overflow-hidden bg-black shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="aspect-video">
                <iframe
                  src={modalVideo.url}
                  title={`${modalVideo.name} video`}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  data-testid="iframe-video-player"
                />
              </div>
              <div className="flex items-center justify-between px-4 py-2.5 bg-black/90">
                <span className="text-white text-sm font-medium truncate mr-4">{modalVideo.name}</span>
                <a
                  href={modalVideo.originalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-blue-400 hover:text-blue-300 whitespace-nowrap underline"
                >
                  Watch on YouTube
                </a>
              </div>
              <Button
                size="icon"
                variant="ghost"
                className="absolute top-3 right-3 bg-black/50 text-white hover:bg-black/70"
                onClick={() => setModalVideo(null)}
                data-testid="button-close-video-modal"
              >
                <X className="w-5 h-5" />
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
