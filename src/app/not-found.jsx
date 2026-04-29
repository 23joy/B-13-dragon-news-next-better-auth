import Link from 'next/link';
import React from 'react';

const NotFound = () => {
    return (
        <div className=' h-[80vh] text-center flex flex-col items-center justify-center'>
            <h2 className='text-4xl font-extrabold text-fuchsia-500'>This page is not found</h2>
            <Link href='/'>
            <button className='bg-fuchsia-300 text-white btn'>GO home</button>
            </Link>
        </div>
    );
};

export default NotFound;