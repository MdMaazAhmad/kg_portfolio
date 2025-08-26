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
import { Lightbox } from '@/components/pages/Photography/Lightbox';

// Import static assets
import revel1 from '@/Assets/RevelRetham/revel-img-1.png';
import revel2 from '@/Assets/RevelRetham/revel-img-2.png';
import revel3 from '@/Assets/RevelRetham/revel-img-3.png';
import revel4 from '@/Assets/RevelRetham/revel-img-4.png';
import revel5 from '@/Assets/RevelRetham/revel-img-5.png';
import revel6 from '@/Assets/RevelRetham/revel-img-6.png';
import revel7 from '@/Assets/RevelRetham/revel-img-7.png';
import revel8 from '@/Assets/RevelRetham/revel-img-8.png';
import revel9 from '@/Assets/RevelRetham/revel-img-9.png';
import revel10 from '@/Assets/RevelRetham/revel-img-10.png';
import revel11 from '@/Assets/RevelRetham/revel-img-11.png';

// MODIFIED LAYOUT DATA TO MATCH YOUR SCREENSHOT
const defaultImages = [
    // Row 1
    { src: revel1, position: 'image1', col: 'col-span-12 md:col-span-4' },
    { src: revel2, position: 'image2', col: 'col-span-12 md:col-span-4' },
    { src: revel3, position: 'image3', col: 'col-span-12 md:col-span-4' },
    // Row 2
    { src: revel4, position: 'image4', col: 'col-span-12' },
    // Row 3
    { src: revel5, position: 'image5', col: 'col-span-12 md:col-span-4' },
    { src: revel6, position: 'image6', col: 'col-span-12 md:col-span-4' },
    { src: revel7, position: 'image7', col: 'col-span-12 md:col-span-4' },
    // Row 4
    { src: revel8, position: 'image8', col: 'col-span-12 md:col-span-4' },
    { src: revel9, position: 'image9', col: 'col-span-12 md:col-span-8' },
    // Row 5
    { src: revel10, position: 'image10', col: 'col-span-12 md:col-span-6' },
    { src: revel11, position: 'image11', col: 'col-span-12 md:col-span-6' },
];

export default function RevelRhythmPage() {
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
                const res = await axios.get(`${API_URL}/api/services/revel_rhythm/media`);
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
                return m ? {
                    ...item,
                    src: `${process.env.NEXT_PUBLIC_API_URL}${m.file_path}`,
                    type: m.media_type,
                } : {
                    ...item,
                    type: 'image',
                };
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
                if (item.src) {
                    flattened.push(item);
                } else if (item.children) {
                    processArray(item.children);
                }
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
                    defaultVideo="/videos/Video33.mp4"
                    title="Revel & Rhythm"
                />

                <ImageGallery
                    items={nestedGalleryMedia}
                    onImageClick={handleImageClick}
                    gridClass="auto-rows-[24rem]"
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
        </div>
    );
}