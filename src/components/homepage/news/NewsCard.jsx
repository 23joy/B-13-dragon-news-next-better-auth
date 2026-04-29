import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { CiBookmark, CiShare2, CiStar } from 'react-icons/ci';
import { FaEye } from 'react-icons/fa';

const NewsCard = ({ n }) => {
    return (
        <div className="card shadow-sm">
            <div className="card-body">
                <div className='flex justify-between items-center'>
                    <div className='flex gap-1 items-center'>
                        <Image src={n.author?.img}
                            alt={"author img"}
                            height={40}
                            width={40}
                            className='rounded-full'>

                        </Image>
                        <div>
                            <h2>{n.author?.name}</h2>
                            <h2>{n.author?.published_date}</h2>
                        </div>
                    </div>
                    <div className='flex justify-between items-center'>
                        <CiShare2></CiShare2>
                        <CiBookmark></CiBookmark>
                    </div>
                </div>
                <h2 className="card-title">{n.title}</h2>
                <figure>
                    <Image
                        src={n.image_url}
                        alt={n.title}
                        width={400}
                        height={400}
                        className='w-full' />
                </figure>
                <p className='line-clamp-3'>{n.details}</p>
            </div>
            <div className='flex items-center justify-between'>
                <div className='flex items-center justify-between'>
                    <div className='flex items-center gap-4'>
                       <p className='flex gap-2 text-lg items-center'><CiStar className='text-yellow-700'></CiStar>{n.rating.number}</p>
                        <p className='flex gap-2 text-lg items-center'><FaEye></FaEye> {n.total_view}</p>
                    </div>
                </div>
                <Link href={`/newsDetails/${n._id}`}>
                <button className='btn mb-4 '>See details</button></Link>
            </div>

        </div>
    );
};

export default NewsCard;