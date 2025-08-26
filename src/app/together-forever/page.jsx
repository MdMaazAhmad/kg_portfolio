'use client';
import { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import TogetherImageGallery from '@/components/pages/TogetherForever/TogetherImageGallery';
import VideoHero from '@/components/pages/TogetherForever/VideoHero';
import NavigationButtons from '@/components/pages/TogetherForever/NavigationButtons';
import {Lightbox} from '@/components/pages/Photography/Lightbox';
import ScrollingFooter from '@/components/molecule/ScrollingCategory/ScrollingFooter';
import ImageCollage from '@/components/pages/Blogs/ImageCollage';
import axios from 'axios';

// Import static images (these should work fine)
import couple1 from '@/Assets/Couple/couple-img-1.png';
import couple2 from '@/Assets/Couple/couple-img-2.png';
import couple3 from '@/Assets/Couple/couple-img-3.png';
import couple4 from '@/Assets/Couple/couple-img-4.png';
import couple5 from '@/Assets/Couple/couple-img-5.png';
import couple6 from '@/Assets/Couple/couple-img-6.png';
import couple7 from '@/Assets/Couple/couple-img-7.png';
import couple8 from '@/Assets/Couple/couple-img-8.png';
import couple9 from '@/Assets/Couple/couple-img-9.png';
import couple10 from '@/Assets/Couple/couple-img-10.png';

// Video should be placed in public/videos/ folder and referenced as a string
const kgVideo = '/videos/kg-video.mp4';

const defaultImages = [
  { src: couple1, col: 'col-12 sm:col-6 md:col-6 lg:col-6', customClass: 'together-img-1', position: 'image1' },
  { src: couple2, col: 'col-6 sm:col-6 md:col-6 lg:col-6', customClass: 'together-img-2', position: 'image2' },
  { src: couple3, col: 'col-6 sm:col-6 md:col-3 lg:col-3', customClass: 'together-img-3', position: 'image3' },
  { src: couple4, col: 'col-12 sm:col-6 md:col-3 lg:col-3', customClass: 'together-img-4', position: 'image4' },
  { src: couple5, col: 'col-6 sm:col-6 md:col-3 lg:col-3', customClass: 'together-img-5', position: 'image5' },
  { src: couple6, col: 'col-6 sm:col-6 md:col-3 lg:col-3', customClass: 'together-img-6', position: 'image6' },
  { src: couple7, col: 'col-12 sm:col-6 md:col-6 lg:col-6', customClass: 'together-img-7', position: 'image7' },
  { src: couple8, col: 'col-12 sm:col-6 md:col-6 lg:col-6', customClass: 'together-img-8', position: 'image8' },
  { src: couple9, col: 'col-12 sm:col-6 md:col-8 lg:col-8', customClass: 'together-img-9', position: 'image9' },
  { src: couple10, col: 'col-12 sm:col-6 md:col-4 lg:col-4', customClass: 'together-img-10', position: 'image10' },
];

export default function CouplePage() {
  const [media, setMedia] = useState({});
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Prepare gallery media array
  const galleryMedia = defaultImages.map((img, index) => {
    const m = media[img.position];
    if (m) {
      return {
        src: process.env.NEXT_PUBLIC_API_URL + m.file_path,
        type: m.media_type,
      };
    }
    return {
      src: img.src,
      type: "image",
    };
  });

  useEffect(() => {
    async function fetchMedia() {
      try {
        const API_URL = process.env.NEXT_PUBLIC_API_URL || '';
        const res = await axios.get(`${API_URL}/api/services/couple/media`);
        const mediaMap = {};
        res.data.forEach(item => {
          mediaMap[item.position] = item;
        });
        setMedia(mediaMap);
      } catch (err) {
        setMedia({});
      }
    }
    fetchMedia();
  }, []);

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const handleImageClick = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <section className="py-12 px-4" data-aos="fade-in">
        <NavigationButtons />
        
        <VideoHero 
          media={media} 
          defaultVideo={kgVideo}
          title="Together forever"
        />
        
        <TogetherImageGallery 
          images={defaultImages}
          media={media}
          onImageClick={handleImageClick}
        />
      </section>

      <Lightbox
        open={lightboxOpen}
        media={galleryMedia[lightboxIndex]}
        onClose={() => setLightboxOpen(false)}
        onPrev={() => setLightboxIndex((lightboxIndex - 1 + galleryMedia.length) % galleryMedia.length)}
        onNext={() => setLightboxIndex((lightboxIndex + 1) % galleryMedia.length)}
        showNav={galleryMedia.length > 1}
      />
      <ScrollingFooter/>
      <ImageCollage/>
    </div>
  );
}