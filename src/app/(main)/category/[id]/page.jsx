import LeftsideBar from '@/components/homepage/news/LeftsideBar';
import NewsCard from '@/components/homepage/news/NewsCard';
import RightsideBar from '@/components/homepage/news/RightsideBar';
import { getCategories, getNewsCategoriesId } from '@/lib/data';
import React from 'react';



const NewsCategoryPage = async ({ params }) => {
    const { id } = await params;
    // console.log(id)
    const catagories = await getCategories();
    const news = await getNewsCategoriesId(id);
    return (
        <div className="grid grid-cols-12 gap-4 container mx-auto my-[60px]">
            <div className="p-1 col-span-3">
                <LeftsideBar catagories={catagories} activeId={id}></LeftsideBar>
            </div>
            <div className="font-bold text-3xl p-1  col-span-6">
                <h2 className="text-lg">All news</h2>
                <div className="bg-amber-100 text-black p-2">
                    {
                        news.length > 0 ? news.map((n)=> {
                            return <NewsCard key={n._id} n={n}>
                            </NewsCard>
                        }):<h2 className='text-center font-bold p-9'>This news not found</h2>
                    }
                </div>
            </div>
            <div className=" p-1 col-span-3">
                <RightsideBar></RightsideBar>
            </div>
        </div>
    );
};

export default NewsCategoryPage;