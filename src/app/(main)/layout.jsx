import BreakingNews from '@/components/shared/BreakingNews';
import HeroSection from '@/components/shared/HeroSection';
import Navbar from '@/components/shared/Navbar';
import React from 'react';

const MainLayout = ({ children }) => {
    return (
        <div>
            <HeroSection></HeroSection>
            <BreakingNews></BreakingNews>
            <Navbar></Navbar>
            {children}
        </div>
    );
};

export default MainLayout;