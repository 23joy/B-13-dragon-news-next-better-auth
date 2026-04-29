'use client'
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import userAvatar from '@/assets/user.png'
import { usePathname } from 'next/navigation';
import NavLink from './NavLink';


const Navbar = () => {
    const pathaname=usePathname()
    return (
        <div className='container mx-auto mt-4 flex justify-between items-center gap-7'>
            <div></div>
            <ul className='flex  gap-4 justify-center items-center'>
                <li>
                    <NavLink href='/'>Home</NavLink>
                </li>
                <li>
                    <NavLink href='/about'>About</NavLink>
                </li>
                <li>
                    <NavLink href='/carrer'>Career</NavLink>
                </li>
            </ul>
            <div className='flex gap-4 justify-center items-center'>
                <Image src={userAvatar} alt='user'/>
                <Link href={'/login'}>
                <button className='bg-blue-500 text-white p-2'>Login</button>
                </Link>
            </div>
        </div>
    );
};

export default Navbar;