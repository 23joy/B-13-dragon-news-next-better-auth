import Link from 'next/link';
import React from 'react';

const LeftsideBar = ({ catagories, activeId }) => {
    return (
        <div>
            <h2 className="font-lg font-bold">All catagories</h2>
            <ul className="flex flex-col gap-3  mt-3">
                {
                    catagories.news_category.map((category) =>
                        <li key={category.category_id} className={`
                            ${activeId === category.category_id && 'bg-amber-100 text-black'}
                             p-2 rounded-xl text-center text-xl
                            `}>
                            <Link href={`/category/${category.category_id}`} className=' block'>{category.category_name}</Link>
                        </li>
                    )
                }
            </ul>
        </div>
    );
};

export default LeftsideBar;