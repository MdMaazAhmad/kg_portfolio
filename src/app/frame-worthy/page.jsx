// /app/frame-worthy/page.jsx
'use client';

import { useEffect, useState, useMemo } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import axios from 'axios';

// Import our unified, reusable components
import NavigationButtons from '@/components/common/NavigationButtons';
import VideoHero from '@/components/common/VideoHero';
import FrameWorthyImageGallery from '@/components/common/FrameWorthyImageGallery';
import ScrollingFooter from '@/components/molecule/ScrollingCategory/ScrollingFooter';
import { Lightbox } from '@/components/pages/Photography/Lightbox';

// Import static assets
import model1 from '@/Assets/FrameWorthy/models-img-1.png';
import model2 from '@/Assets/FrameWorthy/models-img-2.png';
import model3 from '@/Assets/FrameWorthy/models-img-3.png';
import model4 from '@/Assets/FrameWorthy/models-img-4.png';
import model5 from '@/Assets/FrameWorthy/models-img-5.png';
import model6 from '@/Assets/FrameWorthy/models-img-6.png';
import model7 from '@/Assets/FrameWorthy/models-img-7.png';
import model8 from '@/Assets/FrameWorthy/models-img-8.png';
import model9 from '@/Assets/FrameWorthy/models-img-9.png';
import model10 from '@/Assets/FrameWorthy/models-img-10.png';
import model11 from '@/Assets/FrameWorthy/models-img-11.png';
import model12 from '@/Assets/FrameWorthy/models-img-12.png';
import model13 from '@/Assets/FrameWorthy/models-img-13.png';
import model14 from '@/Assets/FrameWorthy/models-img-14.png';
import model15 from '@/Assets/FrameWorthy/models-img-15.png';
import model16 from '@/Assets/FrameWorthy/models-img-16.png';
import model17 from '@/Assets/FrameWorthy/models-img-17.png';
import model18 from '@/Assets/FrameWorthy/models-img-18.png';
import model19 from '@/Assets/FrameWorthy/models-img-19.png';


// THIS IS THE CORE OF THE LAYOUT
// All complex grid logic is defined here as data.
const defaultImages = [
    // Section 1
    { src: model1, position: 'image1', col: 'col-span-6 sm:col-span-4 h-96 sm:h-auto sm:row-span-2' },
    { src: model2, position: 'image2', col: 'col-span-6 sm:col-span-4 h-96 sm:h-auto sm:row-span-2' },
    { src: model3, position: 'image3', col: 'col-span-12 sm:col-span-4 h-96 sm:h-auto sm:row-span-2' },
    // Section 2
    { src: model4, position: 'image4', col: 'col-span-6 sm:col-span-2 h-64 sm:h-auto' },
    { src: model5, position: 'image5', col: 'col-span-6 sm:col-span-2 h-64 sm:h-auto' },
    { src: model6, position: 'image6', col: 'col-span-6 sm:col-span-3 h-64 sm:h-auto' },
    { src: model7, position: 'image7', col: 'col-span-6 sm:col-span-5 h-64 sm:h-auto' },
    // Section 3
    { src: model8, position: 'image8', col: 'col-span-12 sm:col-span-4 h-96 sm:h-auto sm:row-span-2' },
    { src: model9, position: 'image9', col: 'col-span-6 sm:col-span-5 md:col-span-5 lg:col-span-5 h-64 sm:h-auto' },
    { src: model10, position: 'image10', col: 'col-span-6 sm:col-span-3 md:col-span-3 lg:col-span-3 h-64 sm:h-auto' },
    { src: model11, position: 'image11', col: 'col-span-4 sm:col-span-3 md:col-span-3 lg:col-span-3 h-64 sm:h-auto' },
    { src: model12, position: 'image12', col: 'col-span-4 sm:col-span-2 md:col-span-2 lg:col-span-2 h-64 sm:h-auto' },
    { src: model13, position: 'image13', col: 'col-span-4 sm:col-span-3 md:col-span-3 lg:col-span-3 h-64 sm:h-auto' },
    // Section 4
    { src: model14, position: 'image14', col: 'col-span-6 sm:col-span-5 md:col-span-5 lg:col-span-5 h-64 sm:h-auto' },
    { src: model15, position: 'image15', col: 'col-span-6 sm:col-span-3 md:col-span-3 lg:col-span-3 h-64 sm:h-auto' },
    
    { src: model19, position: 'image19', col: 'col-span-12 sm:col-span-4 h-96 sm:h-auto sm:row-span-2' },
    { src: model16, position: 'image16', col: 'col-span-4 sm:col-span-3 md:col-span-3 lg:col-span-3 h-64 sm:h-auto' },
    { src: model17, position: 'image17', col: 'col-span-4 sm:col-span-2 md:col-span-2 lg:col-span-2 h-64 sm:h-auto' },
    { src: model18, position: 'image18', col: 'col-span-4 sm:col-span-3 md:col-span-3 lg:col-span-3 h-64 sm:h-auto' },
];

export default function FrameWorthyPage() {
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
                const res = await axios.get(`${API_URL}/api/services/frame_worthy/media`);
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
                    title="Frame Worthy"
                />
                
                {/* We pass a class to define the base height of our grid rows */}
                <FrameWorthyImageGallery
                    items={galleryMedia}
                    onImageClick={handleImageClick}
                    gridClass="auto-rows-[24rem]"
                />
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
            {/* You can add your ImageCollage component here if needed */}
        </div>
    );
}