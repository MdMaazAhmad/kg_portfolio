'use client';
import React from 'react';
import Image from 'next/image';
import FImg1 from '@/Assets/BrandInFrame/f-img-1.png';
import FImg2 from '@/Assets/BrandInFrame/f-img-2.png';
import FImg3 from '@/Assets/BrandInFrame/f-img-3.png';
import FImg4 from '@/Assets/BrandInFrame/f-img-4.png';
import FImg5 from '@/Assets/BrandInFrame/f-img-5.png';
import FImg6 from '@/Assets/BrandInFrame/f-img-6.png';

const ImageCollage = () => {
  return (
    <div className="bg-black py-2 px-6 md:px-[6rem] md:py-10">
      <div className="relative max-w-[1280px] mx-auto px-4
                      h-[300px] sm:h-[350px] md:h-[400px] lg:h-[450px] xl:h-[500px]">
        
        {/* Main large image - Couple closeup */}
        <Image
          src={FImg1}
          alt="Couple closeup"
          className="absolute top-0 left-0 rounded-lg md:rounded-2xl z-30 object-cover
                     w-[50%] h-[45%] 
                     sm:w-[52%] sm:h-[62%]
                     md:w-[49%] md:h-[62%]
                     lg:w-[49%] lg:h-[62%]"
        />
        
        {/* Small bottom left - Black and white girl */}
        <Image
          src={FImg2}
          alt="Black and white girl"
          className="absolute left-0 rounded-lg md:rounded-2xl z-20 object-cover
                     top-[47%] w-[13%] h-[20%]
                     sm:top-[63%] sm:w-[17%] sm:h-[23%]
                     md:top-[63%] md:w-[13%] md:h-[24%]
                     lg:top-[64.5%] lg:w-[16%] lg:h-[24.5%]"
        />
        
        {/* Center vertical - Woman in city */}
        <Image
          src={FImg3}
          alt="Woman in city"
          className="absolute rounded-lg md:rounded-2xl z-30 object-cover
                     top-[20.2%] left-[16%] w-[37%] h-[48%]
                     sm:top-[26%] sm:left-[19%] sm:w-[34%] sm:h-[63%]
                     md:top-[27%] md:left-[15%] md:w-[39%] md:h-[62%]
                     lg:top-[27.8%] lg:left-[17.2%] lg:w-[39%] lg:h-[61.5%]
                     xl:w-[41%]"
        />
        
        {/* Tall right center - Two women at cafe */}
        <Image
          src={FImg4}
          alt="Two women at cafe"
          className="absolute top-0 rounded-lg md:rounded-2xl z-20 object-cover
                     right-[20%] w-[28%] h-[69%]
                     sm:right-[19%] sm:w-[30%] sm:h-[87%]
                     md:right-[18.8%] md:w-[31%] md:h-[89%]
                     lg:right-[18.4%] lg:w-[32%] lg:h-[90%]"
        />
        
        {/* Top right small - Woman arm on table */}
        <Image
          src={FImg5}
          alt="Woman arm on table"
          className="absolute top-0 right-0 rounded-lg md:rounded-2xl z-10 object-cover
                     w-[19%] h-[27%]
                     sm:w-[18%] sm:h-[36%]
                     md:w-[17.5%] md:h-[39%]
                     lg:w-[17.2%] lg:h-[37.8%]"
        />
        
        {/* Bottom right - Couple walking */}
        <Image
          src={FImg6}
          alt="Couple walking"
          className="absolute right-0 rounded-lg md:rounded-2xl z-20 object-cover
                     top-[29%] w-[19%] h-[40%]
                     sm:top-[41%] sm:w-[18%] sm:h-[47%]
                     md:top-[41.5%] md:w-[17.5%] md:h-[47%]
                     lg:top-[42.2%] lg:w-[17.2%] lg:h-[46.7%]"
        />
      </div>
    </div>
  );
};

export default ImageCollage;