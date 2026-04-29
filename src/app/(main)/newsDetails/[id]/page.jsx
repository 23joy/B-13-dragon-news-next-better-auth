import { getNewsDetailsbyId } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { CiBookmark, CiShare2, CiStar } from 'react-icons/ci';
import { FaEye, FaLongArrowAltLeft } from 'react-icons/fa';

export const generateMetadata = async ({ params }) => {
    const { id } = await params;
    console.log(id)
    const news = await getNewsDetailsbyId(id);
    console.log(news)
    return{
        title:news.title,
        description:news.description,
    }
   
}

const newDetailsPage = async ({ params }) => {
    const { id } = await params;
    // console.log(id)
    const news = await getNewsDetailsbyId(id);
    // console.log(news);
    return (
        <div className='max-w-xl mx-auto mt-10'>
            <Link href={`/category/${news.category_id}`} className='flex gap-1'><FaLongArrowAltLeft /><p>Back to home</p></Link>
            <div className="card-body">
                <div className={`${news.rating.badge==='Excellent' && "text-green-300"}`}>{news.rating.badge}</div>
                <div className='flex justify-between items-center'>
                    <div className='flex gap-1 items-center'>
                        <Image src={news.author?.img}
                            alt={"author img"}
                            height={40}
                            width={40}
                            className='rounded-full'>

                        </Image>
                        <div>
                            <h2>{news.author?.name}</h2>
                            <h2>{news.author?.published_date}</h2>
                        </div>
                    </div>
                    <div className='flex justify-between items-center'>
                        <CiShare2></CiShare2>
                        <CiBookmark></CiBookmark>
                    </div>
                </div>
                <h2 className="card-title">{news.title}</h2>
                <figure>
                    <Image
                        src={news.image_url}
                        alt={news.title}
                        width={400}
                        height={400}
                        className='w-full' />
                </figure>
                <p>{news.details}</p>
            </div>
            <div className='flex items-center justify-between'>
                <div className='flex items-center justify-between'>
                    <div className='flex items-center gap-4'>
                        <p className='flex gap-2 text-lg items-center'><CiStar className='text-yellow-700'></CiStar>{news.rating.number}</p>
                        <p className='flex gap-2 text-lg items-center'><FaEye></FaEye> {news.total_view}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default newDetailsPage;