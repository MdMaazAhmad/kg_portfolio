'use client';

import React, { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import AOS from 'aos';
import 'aos/dist/aos.css';

import {Lightbox} from '@/components/pages/Photography/Lightbox';
import CinematographyHeader from '@/components/pages/Cinematography/CinematographyHeader';
import MediaGrid from '@/components/pages/Cinematography/MediaGrid ';
import ScrollingFooter from '@/components/molecule/ScrollingCategory/ScrollingFooter';
import ImageGallery from '@/components/pages/Blogs/ImageCollage';

// Static images
import f_img_1 from "../../assets/BrandInFrame/f-img-1.png";
import f_img_2 from "../../assets/BrandInFrame/f-img-2.png";
import f_img_3 from "../../assets/BrandInFrame/f-img-3.png";
import f_img_4 from "../../assets/BrandInFrame/f-img-4.png";
import f_img_5 from "../../assets/BrandInFrame/f-img-5.png";
import f_img_6 from "../../assets/BrandInFrame/f-img-6.png";

import cinematography_image1 from "../../assets/Cinematography/Cinematography-img-1.png";
import cinematography_image2 from "../../assets/Cinematography/Cinematography-img-2.png";
import cinematography_image3 from "../../assets/Cinematography/Cinematography-img-3.png";
import cinematography_image4 from "../../assets/Cinematography/Cinematography-img-4.png";
import cinematography_image5 from "../../assets/Cinematography/Cinematography-img-5.png";
import cinematography_image6 from "../../assets/Cinematography/Cinematography-img-6.png";

const categories = [
  { key: "Brand in Frame", label: "Brand in Frame", staticImg: cinematography_image1 },
  { key: "Self Initiated Stories", label: "Self Initiated Stories", staticImg: cinematography_image2 },
  { key: "Couple", label: "Couple", staticImg: cinematography_image3 },
  { key: "Food", label: "Food", staticImg: cinematography_image4 },
  { key: "Event", label: "Event", staticImg: cinematography_image5 },
  { key: "Fashion Photography", label: "Fashion Cinematography", staticImg: cinematography_image6 },
];

const footerImages = [f_img_1, f_img_2, f_img_3, f_img_4, f_img_5, f_img_6];

const getMediaType = (filename) => {
  if (!filename) return 'image';
  const ext = filename.split('.').pop().toLowerCase();
  if (["mp4", "webm", "mov", "avi", "mkv"].includes(ext)) return 'video';
  return 'image';
};

const Cinematography = () => {
  const [mediaMap, setMediaMap] = useState({});
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  // Prepare gallery for Lightbox
  const galleryMedia = categories.map((cat) => {
    const backend = mediaMap[cat.key];
    if (backend && backend.url) {
      return {
        src: backend.url,
        type: backend.type,
        label: cat.label,
      };
    }
    return {
      src: cat.staticImg,
      type: 'image',
      label: cat.label,
    };
  });

  // Fetch media data
  useEffect(() => {
    const fetchMedia = async () => {
      if (!API_URL) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const response = await axios.get(`${API_URL}/api/cinematography`, {
          timeout: 10000,
          headers: {
            'Content-Type': 'application/json',
          },
        });

        const { data } = response;
        const map = {};
        
        if (Array.isArray(data)) {
          data.forEach(item => {
            if (item.category && item.video_url) {
              map[item.category] = {
                url: `${API_URL}/uploads/${item.video_url}`,
                type: getMediaType(item.video_url),
              };
            }
          });
        }
        
        setMediaMap(map);
      } catch (err) {
        console.error('Error fetching cinematography data:', err);
        setError(err.message);
        setMediaMap({});
      } finally {
        setLoading(false);
      }
    };

    fetchMedia();
  }, [API_URL]);

  // Initialize AOS
  useEffect(() => {
    AOS.init({ 
      duration: 800, 
      once: true,
      easing: 'ease-out-cubic'
    });
  }, []);

  const handleMediaClick = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const handleLightboxNav = (direction) => {
    const newIndex = direction === 'prev' 
      ? (lightboxIndex - 1 + galleryMedia.length) % galleryMedia.length
      : (lightboxIndex + 1) % galleryMedia.length;
    setLightboxIndex(newIndex);
  };

  return (
    <>
      
            
      <section className="py-20 text-white bg-black min-h-screen" data-aos="fade-in">
        <CinematographyHeader />
        
        <MediaGrid 
          categories={categories}
          mediaMap={mediaMap}
          onMediaClick={handleMediaClick}
          loading={loading}
        />
      </section>

      <Lightbox
        open={lightboxOpen}
        media={galleryMedia[lightboxIndex]}
        onClose={() => setLightboxOpen(false)}
        onPrev={() => handleLightboxNav('prev')}
        onNext={() => handleLightboxNav('next')}
        showNav={galleryMedia.length > 1}
      />

      <ScrollingFooter categories={categories} />
      
      <ImageGallery images={footerImages} />

    </>
  );
};

export default Cinematography;