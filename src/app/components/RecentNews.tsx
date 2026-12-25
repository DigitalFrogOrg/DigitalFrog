import Link from 'next/link'
import React from 'react'
import Image from 'next/image'
import { data } from '@/app/blog/[id]/data'
import sv from '@/styles/service.module.css'

// Real publish date from the blog data, so cards never drift from the articles
const dateOf = (id: number) => data.find((p) => p.id === id)?.section1?.date

function RecentNews() {
  return (
    <section className='recent_news appMobilePaddingSmall'>
        <div className='container'>
            <div className={`${sv.head} ${sv.center}`}>
                <span className={sv.eyebrow}>From the blog</span>
                <h2 className={sv.h2}>Insights on AI, Apps <span>and Growth</span></h2>
            </div>
            <div className='row m-swipe'>
                <div className='col-sm-4'>
                    <div className='blog_col'>
                    <Link href="/blog/1">
                        
                        {/* <Image src="/images/recent2.webp" alt="Blog 01" layout="responsive"  width={100} height={100} /> */}
                        
                        <img src='/images/recent2.webp' alt='Blog 01' className='img-fluid'/>
                        </Link>
                        <span className='date'>{dateOf(1)}</span>
                        <Link href="/blog/1">
                            <h4 className='subHeading blogcardHeading'>How To Develop an App For Apple Vision Pro</h4>
                        </Link>
                        <p>Delve into the Apple Vision Pro app development with us and unleash...</p>
                        <button type='button' className='blog-btn'>#softwaredevelopment</button>
                    </div>
                </div>
                <div className='col-sm-4'>
                    <div className='blog_col'>
                        <div className='blog_col'>
                    <Link href="/blog/2">
                    {/* <Image src="/images/recentOne.webp" alt="Blog 02" layout="responsive"  width={100} height={100} /> */}
                            <img src='/images/recentOne.webp' alt='Blog 02' className='img-fluid'/>
                        </Link>
                            <span className='date'>{dateOf(2)}</span>
                                <Link href="/blog/2">
                           
                            <h4 className='subHeading blogcardHeading'>AI Technology In Education Industry: Detailed Article</h4>
                            </Link>
                            <p>Forget outdated classrooms! AI is revolutionizing education, creati...</p>
                            <button type='button' className='blog-btn'>#softwaredevelopment</button>
                        </div>
                    </div>
                </div>
                <div className='col-sm-4'>
                    <div className='blog_col'>
                        <div className='blog_col'>
                    <Link href="/blog/3">
                            <img src='/images/recent3.webp' alt='Blog 03' className='img-fluid'/>
                            {/* <Image src="/images/recent3.webp" alt="Blog 03" layout="responsive"  width={100} height={100} /> */}

                    </Link>
                                <span className='date'>{dateOf(3)}</span>
                        <Link href="/blog/3">
                            
                            <h4 className='subHeading blogcardHeading'>How to Integrate ChatGPT into Your Existing Software</h4>
                            </Link>
                            <p>Discover the process of incorporating ChatGPT into your current sof...</p>
                            <button type='button' className='blog-btn'>#softwarechat</button>
                        </div>
                    </div>
                </div>
            </div>
            <div className='text-center mt-4'>
                <Link href="/blog" className='blog-view-all' style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '12px 26px', borderRadius: 40, border: '1.5px solid #2b90c3', color: '#2b90c3', fontWeight: 600 }}>
                    View all posts &rarr;
                </Link>
            </div>
        </div>
    </section>
  )
}

export default RecentNews
