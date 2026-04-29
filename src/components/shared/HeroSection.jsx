import React from 'react';
import Logo from '@/assets/logo.png'
import Image from 'next/image';
import { format } from "date-fns";


const HeroSection = () => {
    return (
        <div className='text-center py-8 space-y-3'>
            <Image src={Logo} width={300} height={100} alt='logo' className='mx-auto'></Image>
            <p>Journalism without fear or favour</p>
            <p>{format(new Date(), "EEEE,MMM dd,yyyy")}</p>
        </div>
    );
};

export default HeroSection;