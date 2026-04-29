import React from 'react';

const LoadingPage = () => {
    return (
        <div className='flex w-[80vh] items-center justify-center'>
            <div>Global loadding
                <span className="loading loading-spinner text-success"></span>

            </div>
        </div>
    );
};

export default LoadingPage;