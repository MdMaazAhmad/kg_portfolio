'use client';

import { useEffect, useState, useMemo } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import axios from 'axios';

// Import our unified, reusable components
import NavigationButtons from '@/components/common/NavigationButtons';
import VideoHero from '@/components/common/VideoHero';
import ImageGallery from '@/components/common/ImageGallery';
import ScrollingFooter from '@/components/molecule/ScrollingCategory/ScrollingFooter';
import ImageCollage from '@/components/pages/Blogs/ImageCollage';
import { Lightbox } from '@/components/pages/Photography/Lightbox';

// Import static assets
import brand1 from '@/Assets/BrandInFrame/brand-img-1.png';
import brand2 from '@/Assets/BrandInFrame/brand-img-2.png';
import brand3 from '@/Assets/BrandInFrame/brand-img-3.png';
import brand4 from '@/Assets/BrandInFrame/brand-img-4.png';
import brand5 from '@/Assets/BrandInFrame/brand-img-5.png';

// Layout data with improved positioning - keeping original structure
const defaultImages = [
    { src: brand1, position: 'image1', col: 'col-span-12 md:col-span-6 md:row-span-2 h-96 sm:h-auto sm:row-span-2' },
    { src: brand2, position: 'image2', col: 'col-span-12 md:col-span-3' },
    { src: brand3, position: 'image3', col: 'col-span-12 md:col-span-3' },
    { src: brand4, position: 'image4', col: 'col-span-12 md:col-span-6' },
    { src: brand3, position: 'image6', col: 'col-span-12 md:col-span-3' },
    { src: brand4, position: 'image7', col: 'col-span-12 md:col-span-3 ' },
    { src: brand2, position: 'image3', col: 'col-span-12 md:col-span-6 md:row-span-2 h-96 sm:h-auto sm:row-span-2'  },

];

export default function BrandInFramePage() {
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
                const res = await axios.get(`${API_URL}/api/services/brand_in_frame/media`);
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

    const nestedGalleryMedia = useMemo(() => {
        const processItem = (item) => {
            if (item.src) {
                const m = media[item.position];
                return m ? { ...item, src: `${process.env.NEXT_PUBLIC_API_URL}${m.file_path}`, type: m.media_type }
                         : { ...item, type: 'image' };
            }
            if (item.children) {
                return { ...item, children: item.children.map(processItem) };
            }
            return item;
        };
        return defaultImages.map(processItem);
    }, [media]);

    const flatGalleryMedia = useMemo(() => {
        const flattened = [];
        const processArray = (items) => {
            items.forEach(item => {
                if (item.src) flattened.push(item);
                else if (item.children) processArray(item.children);
            });
        };
        processArray(nestedGalleryMedia);
        return flattened;
    }, [nestedGalleryMedia]);

    const handleImageClick = (clickedItem) => {
        const index = flatGalleryMedia.findIndex(item => item.position === clickedItem.position);
        if (index !== -1) {
            setLightboxIndex(index);
            setLightboxOpen(true);
        }
    };

    return (
        <div className="bg-black text-white min-h-screen">
            <section className="py-12" data-aos="fade-in">
                <NavigationButtons />

                <VideoHero
                    media={media}
                    defaultVideo="/videos/kg-video.mp4"
                    title="Brand in Frame"
                />

                <ImageGallery
                    items={nestedGalleryMedia}
                    onImageClick={handleImageClick}
                    gridClass="md:grid-cols-12 auto-rows-[16rem]"
                />
            </section>

            <Lightbox
                open={lightboxOpen}
                media={flatGalleryMedia[lightboxIndex]}
                onClose={() => setLightboxOpen(false)}
                onPrev={() => setLightboxIndex((prev) => (prev - 1 + flatGalleryMedia.length) % flatGalleryMedia.length)}
                onNext={() => setLightboxIndex((prev) => (prev + 1) % flatGalleryMedia.length)}
                showNav={flatGalleryMedia.length > 1}
            />

            <ScrollingFooter />
            <ImageCollage />
        </div>
    );
}