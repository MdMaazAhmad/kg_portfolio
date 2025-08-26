
// /app/taste-meet-frames/page.jsx
'use client';

import { useEffect, useState, useMemo } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import axios from 'axios';

// Import your NEW, UNIFIED components from the /common directory
import NavigationButtons from '@/components/common/NavigationButtons';
import VideoHero from '@/components/common/VideoHero';
import ImageGallery from '@/components/common/ImageGallery';
import ScrollingFooter from '@/components/molecule/ScrollingCategory/ScrollingFooter';
// import ImageCollage from '@/components/common/ImageCollage'; // Assuming you create this too
import { Lightbox } from '@/components/pages/Photography/Lightbox'; // Your existing Lightbox

// Import static image assets
import food1 from "@/Assets/Food/food-img-1.png";
import food2 from "@/Assets/Food/food-img-2.png";
import food3 from "@/Assets/Food/food-img-3.png";
import food4 from "@/Assets/Food/food-img-4.png";
import food5 from "@/Assets/Food/food-img-5.png";
import food6 from "@/Assets/Food/food-img-6.png";
import food7 from "@/Assets/Food/food-img-7.png";
import food8 from "@/Assets/Food/food-img-8.png";
import food9 from "@/Assets/Food/food-img-9.png";

// The layout for THIS specific page is defined in this data structure
const defaultImages = [
    { src: food1, col: 'col-span-12 sm:col-span-6 md:col-span-4', position: 'image1' },
    { src: food2, col: 'col-span-12 sm:col-span-6 md:col-span-4', position: 'image2' },
    { src: food3, col: 'col-span-12 sm:col-span-6 md:col-span-4', position: 'image3' },
    { src: food4, col: 'col-span-12 sm:col-span-6 md:col-span-3', position: 'image4' },
    { src: food5, col: 'col-span-12 sm:col-span-6 md:col-span-5', position: 'image5' },
    { src: food6, col: 'col-span-12 sm:col-span-6 md:col-span-4', position: 'image6' },
    { src: food7, col: 'col-span-12 sm:col-span-6 md:col-span-3', position: 'image7' },
    { src: food5, col: 'col-span-12 sm:col-span-6 md:col-span-5', position: 'image8' },
    { src: food6, col: 'col-span-12 sm:col-span-6 md:col-span-4', position: 'image9' },
    { src: food6, col: 'col-span-12 sm:col-span-6 md:col-span-4', position: 'image10' },
    { src: food4, col: 'col-span-12 sm:col-span-6 md:col-span-3', position: 'image11' },
    { src: food5, col: 'col-span-12 sm:col-span-6 md:col-span-5', position: 'image12' },
    { src: food8, col: 'col-span-12 sm:col-span-6 md:col-span-7', position: 'image13' },
    { src: food9, col: 'col-span-12 sm:col-span-6 md:col-span-5', position: 'image14' }
];

export default function TasteMeetFramesPage() {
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
                const res = await axios.get(`${API_URL}/api/services/food/media`);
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

    const galleryMedia = useMemo(() => defaultImages.map(img => {
        const m = media[img.position];
        return m ? {
            ...img,
            src: `${process.env.NEXT_PUBLIC_API_URL}${m.file_path}`,
            type: m.media_type,
        } : {
            ...img,
            type: 'image',
        };
    }), [media]);

    const handleImageClick = (index) => {
        setLightboxIndex(index);
        setLightboxOpen(true);
    };

    return (
        <div className="bg-black text-white min-h-screen">
            <section className="py-12" data-aos="fade-in">
                <NavigationButtons />
                <VideoHero
                    media={media}
                    defaultVideo="/videos/kg-video.mp4"
                    title="Taste Meet Frames"
                />
                <ImageGallery items={galleryMedia} onImageClick={handleImageClick} />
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
            {/* <ImageCollage /> */}
        </div>
    );
}