import React from 'react';
import Marquee from 'react-fast-marquee';

const news=[
    {
        id:'1',
        title:'Breaking News:one day a girl successs her dreams'
    },
    {
        id:'2',
        title:'Breaking News:New Policy Anounced by the Government'
    },
    {
        id:'3',
        title:"Breaking News:Sports Team Wins Chanmpionship"
    }
]

const BreakingNews = () => {
    return (
        <div className='flex gap-4 justify-between items-center py-2 container mx-auto px-2'>
            <h2 className='btn bg-red-600'>latast</h2>
           <Marquee pauseOnHover={true}>
            {news.map(n=><span key={n.id}>{n.title}</span>
            )}
            </Marquee> 
        </div>
    );
};

export default BreakingNews;