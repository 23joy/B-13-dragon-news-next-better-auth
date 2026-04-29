import React from 'react';
import { FaGithub, FaGoogle } from 'react-icons/fa';

const RightsideBar = () => {
    return (
        <div className='space-y-2'>
            <h2 className='font-lg font-bold'>Login With</h2>
            <div className='flex flex-col gap-2' >
                <button className='btn text-blue-500'>
                    <FaGoogle/>Login with Google
                </button>
                <button className='btn'>
                    <FaGithub/>
                    Login with Github
                    </button>
            </div>
        </div>
    );
};

export default RightsideBar;