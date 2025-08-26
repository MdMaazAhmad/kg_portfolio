'use client';

import { useEffect, useState, useMemo } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import axios from 'axios';

// Import our unified, reusable components
import NavigationButtons from '@/components/common/NavigationButtons';
import VideoHero from '@/components/common/VideoHero';
import ScrollingFooter from '@/components/molecule/ScrollingCategory/ScrollingFooter';
import ImageCollage from '@/components/pages/Blogs/ImageCollage';
import { Lightbox } from '@/components/pages/Photography/Lightbox';

// Import static assets
import self1 from '@/Assets/SelfInitiatedStories/self-img-1.png';
import self2 from '@/Assets/SelfInitiatedStories/self-img-2.png';
import self3 from '@/Assets/SelfInitiatedStories/self-img-3.png';
import self4 from '@/Assets/SelfInitiatedStories/self-img-4.png';
import self5 from '@/Assets/SelfInitiatedStories/self-img-5.png';
import self6 from '@/Assets/SelfInitiatedStories/self-img-6.png';
import self7 from '@/Assets/SelfInitiatedStories/self-img-7.png';
import self9 from '@/Assets/SelfInitiatedStories/self-img-9.png';

// Grid layout configuration matching the provided image layout
const defaultImages = [
  { src: self1, position: 'image1', gridClass: 'col-span-1 row-span-1', alt: 'Image 1' },
  { src: self4, position: 'image2', gridClass: 'col-span-1 row-span-1', alt: 'Image 2' },
  { src: self3, position: 'image3', gridClass: 'col-span-1 row-span-1', alt: 'Image 3' },
  { src: self2, position: 'image4', gridClass: 'col-span-1 row-span-1', alt: 'Image 4' },
  { src: self9, position: 'image5', gridClass: 'col-span-1 row-span-2', alt: 'Image 5' },
  { src: self5, position: 'image6', gridClass: 'col-span-1 row-span-1', alt: 'Image 6' },
  { src: self2, position: 'image7', gridClass: 'col-span-1 row-span-1', alt: 'Image 7' },
  { src: self7, position: 'image8', gridClass: 'col-span-1 row-span-1', alt: 'Image 8' },
];

export default function SelfInitiatedStoriesPage() {
  const [media, setMedia] = useState({});
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  useEffect(() => {
    async function fetchMedia() {
      try {
        const API_URL = process.env.NEXT_PUBLIC_API_URL || '';
        const res = await axios.get(`${API_URL}/api/services/self_initiated_stories/media`);
        const mediaMap = res.data.reduce((acc, item) => {
          acc[item.position] = item;
          return acc;
        }, {});
        setMedia(mediaMap);
      } catch (err) {
        console.error("Failed to fetch media:", err);
        setMedia({});
      }
    }
    fetchMedia();
  }, []);

  // Prepare gallery media array for lightbox
  const galleryMedia = useMemo(() => {
    return defaultImages.map((img, index) => {
      const m = media[img.position];
      if (m) {
        return {
          src: process.env.NEXT_PUBLIC_API_URL + m.file_path,
          type: m.media_type,
          position: img.position,
        };
      }
      return {
        src: img.src,
        type: "image",
        position: img.position,
      };
    });
  }, [media]);

  const handleImageClick = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const renderMedia = (img, index) => {
    const m = media[img.position];
    const baseClasses = `w-full h-full object-cover rounded-xl cursor-pointer transition-transform hover:scale-105`;
    
    if (m) {
      if (m.media_type === 'image') {
        return (
          <img
            key={index}
            src={process.env.NEXT_PUBLIC_API_URL + m.file_path}
            alt={img.alt}
            className={baseClasses}
            onClick={() => handleImageClick(index)}
            data-aos="fade-up"
            data-aos-delay={400 + index * 100}
          />
        );
      } else if (m.media_type === 'video') {
        return (
          <video
            key={index}
            src={process.env.NEXT_PUBLIC_API_URL + m.file_path}
            className={baseClasses}
            controls
            onClick={() => handleImageClick(index)}
            data-aos="fade-up"
            data-aos-delay={400 + index * 100}
          />
        );
      }
    }
    
    // Default fallback image
    return (
      <img
        key={index}
        src={img.src}
        alt={img.alt}
        className={baseClasses}
        onClick={() => handleImageClick(index)}
        data-aos="fade-up"
        data-aos-delay={400 + index * 100}
      />
    );
  };

  return (
    <div className="bg-black text-white min-h-screen">
      <section className="py-12 pl-4 sm:pl-8 md:pl-12 lg:pl-16" data-aos="fade-in">
        <NavigationButtons />

        <VideoHero
          media={media}
          defaultVideo="/videos/kg-video.mp4"
          title="Self Initiated Stories"
          containerClass="my-12 -ml-4 sm:-ml-8 md:-ml-12 lg:-ml-16"
        />

        {/* Custom Grid Gallery - 3x3 Layout with specific positioning */}
        <div className="w-full max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 grid-rows-3 gap-2 sm:gap-3 md:gap-4 lg:gap-6 w-full h-auto aspect-square">
            {/* Row 1 */}
            <div className="col-start-1 row-start-1">
              {renderMedia(defaultImages[0], 0)}
            </div>
            <div className="col-start-2 row-start-1">
              {renderMedia(defaultImages[1], 1)}
            </div>
            <div className="col-start-3 row-start-1 row-span-2">
              {renderMedia(defaultImages[2], 2)}
            </div>
            
            {/* Row 2 */}
            <div className="col-start-1 row-start-2">
              {renderMedia(defaultImages[3], 3)}
            </div>
            <div className="col-start-2 row-start-2">
              {renderMedia(defaultImages[4], 4)}
            </div>
            
            {/* Row 3 */}
            <div className="col-start-1 row-start-3">
              {renderMedia(defaultImages[5], 5)}
            </div>
            <div className="col-start-2 row-start-3">
              {renderMedia(defaultImages[6], 6)}
            </div>
            <div className="col-start-3 row-start-3">
              {renderMedia(defaultImages[7], 7)}
            </div>
          </div>
        </div>
      </section>

      <Lightbox
        open={lightboxOpen}
        media={galleryMedia[lightboxIndex]}
        onClose={() => setLightboxOpen(false)}
        onPrev={() => setLightboxIndex((prev) => (prev - 1 + galleryMedia.length) % galleryMedia.length)}
        onNext={() => setLightboxIndex((prev) => (prev + 1) % galleryMedia.length)}
        showNav={galleryMedia.length > 1}
      />

      <ScrollingFooter />
      <ImageCollage />
    </div>
  );
}

// If you need the CSS for additional custom styling, add this to your globals.css:
/*
@media (max-width: 426px) {
  .custom-grid-mobile {
    grid-template-columns: repeat(4, 1fr) !important;
    gap: 10px !important;
    padding-right: 30px;
    padding-left: 0px;
    margin-left: -15px;
  }
  
  .for-margin {
    margin-left: -60px !important;
  }
}

@media (max-width: 480px) {
  .services-scroll-hint {
    font-family: 'Work Sans', sans-serif;
    font-size: 18px !important;
    font-weight: bold;
    position: relative;
    z-index: 2 !important;
    bottom: -234px !important;
    text-align: center;
    width: max-content;
    margin-left: -28px;
  }
}
*/