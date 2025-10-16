import React, { useState } from 'react'

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Autoplay } from 'swiper/modules';


import sidePost1 from './../assets/side-post-1.jpg';
import sidePost2 from './../assets/side-post-2.jpg';
import sidePost3 from './../assets/side-post-3.jpg';
import sidePost4 from './../assets/side-post-4.jpg';
import sidePost5 from './../assets/side-post-5.jpg';
import sidePost6 from './../assets/side-post-6.png';
import sidePost7 from './../assets/side-post-7.png';
import sidePost8 from './../assets/side-post-8.jpg';
import sidePost9 from './../assets/side-post-9.jpg';
import sidePost10 from './../assets/side-post-10.jpg';
import banner from './../assets/banner.png';
import editorPack1 from './../assets/editor-pack-1.jpg';
import editorPack2 from './../assets/editor-pack-2.jpg';
import editorPack3 from './../assets/editor-pack-3.jpg';
import heroPost4 from './../assets/hero-post-4.png';
import postAuthor from './../assets/post-author.png';
import post1 from './../assets/post-1.jpg';
import post2 from './../assets/post-2.jpg';
import img1 from './../assets/categori-img-1.jpg';
import img2 from './../assets/categori-img-2.jpg';
import img3 from './../assets/categori-img-3.jpg';
import img4 from './../assets/categori-img-4.jpg';
import blog1 from './../assets/blog-1.jpg';
import blog2 from './../assets/blog-2.jpg';
import blog3 from './../assets/blog-3.jpg';
import blog4 from './../assets/blog-4.jpg';
import blog5 from './../assets/blog-5.jpg';
import blogBg from './../assets/blog-bg.png';
import subscribeImg from './../assets/subscribe-img.png';

import Datas from './../Data.json';
import { Link } from 'react-router-dom';

function Index() {

    const [activeTab, setActiveTab] = useState('trending');

    const trendingPosts = [
        { img: sidePost1, category: 'Business', text: 'Navigation System as anything Doesn’t Space?' },
        { img: sidePost2, category: 'Tech', text: '15 ways you can your phone your productivity' },
        { img: sidePost3, category: 'Tech', text: 'How To Change The Icons For Your Favorite Apps On' },
        { img: sidePost4, category: 'Business', text: 'How Product Designers Can Gamification for any Good.' },
        { img: sidePost5, category: 'Food', text: 'The 6 Best & Worst Foods for Your Skin and' },
    ];

    const latestPosts = [
        { img: sidePost6, category: 'Illustration', text: '64 Creative Marketing Ideas to Boost Your Business' },
        { img: sidePost7, category: 'Illustration', text: 'A Guide to Effective SEO Tactics to Improve Ranking' },
        { img: sidePost8, category: 'Illustration', text: 'Graphic Design Trends That Will Help Your Business' },
        { img: sidePost9, category: 'Illustration', text: 'Marketing Trends Insights in Design and Graphics' },
        { img: sidePost10, category: 'Illustration', text: 'Why UX Designers Should Learn the Graphic Design?' },
    ]

    const postToDisplay = activeTab === 'trending' ? trendingPosts : latestPosts;

    const categories = [
        { title: "Business", Posts: 3, image: img1 },
        { title: "Travel", Posts: 8, image: img2 },
        { title: "Lifestyle", Posts: 5, image: img3 },
        { title: "Tech", Posts: 3, image: img4 },
    ];

    return (
        <>
            <div className="container mt-3">
                <div className="d-flex align-items-center gap-4">
                    <span className="headline-title"><i className="bi bi-lightning"></i>Top News</span>
                    {/* Headline Text */}
                    <Swiper
                        slidesPerView={1}
                        spaceBetween={10}
                        loop={true}
                        direction={'vertical'}
                        modules={[Autoplay]}
                        autoplay={{
                            delay: 1500,
                            disableOnInteraction: false,
                        }}
                        className='headline-text-swiper'
                    >
                        {Datas.map((Data, index) => {
                            return (
                                <SwiperSlide key={index}>
                                    <Link to={`/blog/${Data.id}`}  className="headline d-flex align-items-center gap-2">
                                        <p className='m-0'>{Data.title}</p>
                                    </Link>
                                </SwiperSlide>
                            )
                        })}
                    </Swiper>
                </div>
                {/* Headline Post */}
                <div className="row mt-5">
                    <Swiper
                        slidesPerView={3}
                        spaceBetween={30}
                        loop={true}
                        modules={[Autoplay]}
                        autoplay={{
                            delay: 1500,
                            disableOnInteraction: false,
                        }}
                        breakpoints={{
                            1399:{slidesPerView: 3},
                            991:{slidesPerView: 2},
                            767:{slidesPerView: 1},
                            0:{slidesPerView: 1},
                        }}
                        className='headline-post-swiper'
                    >
                        {Datas.map((Data, index) => {
                            return (
                                <SwiperSlide>
                                    <Link to={`/blog/${Data.id}`} className="headline-card d-flex align-items-center gap-2">
                                        <div className="headline-image">
                                            <img src={Data.image} className='img-fluid' alt="" />
                                        </div>
                                        <div className="headline-det">
                                            <span>{Data.tag}</span>
                                            <p>{Data.paragraph}</p>
                                        </div>
                                    </Link>
                                </SwiperSlide>
                            )
                        }
                        )}
                    </Swiper>
                </div>
                <div className="row mt-5">
                    <div className="col-lg-3">
                        {Datas.slice(2, 4).map((Data, index) => {
                            return (
                                <Link to={`/blog/${Data.id}`} className="post-card" key={index}>
                                    <div className="post-img">
                                        <img src={Data.image} className='img-fluid rounded' alt="" />
                                    </div>
                                    <div className="post-content mt-3">
                                        <span className="post-span post-span1">{Data.tag}</span>
                                        <h2>{Data.title}</h2>
                                    </div>
                                </Link>
                            )
                        })}
                    </div>
                    <div className="col-lg-6 blog-swiper">
                        <Swiper
                            slidesPerView={1}
                            spaceBetween={10}
                            loop={true}
                            modules={[Autoplay]}
                            autoplay={{
                                delay: 2000,
                                disableOnInteraction: false,
                            }}
                            className='rounded'
                        >
                            {Datas.map((Data, index) => (
                                <SwiperSlide key={Data.id}>
                                    <div className={`post-wrap-card  post-wrap-card${index + 1}`} style={{ background: `url(${Data.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
                                        <div className="post-wrap-content w-100 p-5">
                                            <span className="post-span3">{Data.tag}</span>
                                            <h2>{Data.title}</h2>
                                            <p>{Data.paragraph}</p>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                    <div className="col-lg-3">
                        <div className="post-box-wrap">
                            <div className="post-box-tab d-flex gap-3">
                                <button className={`btn ${activeTab === 'trending' ? 'btn-primary' : 'btn-outline-primary'}`}
                                    onClick={() => setActiveTab('trending')}
                                >Trending News</button>
                                <button className={`btn ${activeTab === 'latest' ? 'btn-primary' : 'btn-outline-primary'}`}
                                    onClick={() => setActiveTab('latest')}
                                >Latest News</button>
                            </div>
                            <div className="mt-5 shadow px-3 py-2 rounded">
                                {postToDisplay.map((post, index) => (
                                    <div className={`post-box d-flex align-items-center gap-2 border-bottom pb-2 ${index === 0 ? 'mt-3' : 'mt-3'}`}
                                        key={index}
                                    >
                                        <div className="post-box-img">
                                            <img src={post.img} className='img-fluid' alt="" />
                                        </div>
                                        <div className="post-box-content">
                                            <span>{post.category}</span>
                                            <p>{post.text}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Banner */}
            <div className="banner-img py-5 my-5">
                <div className="container">
                    <div className="col-lg-12 top-banner-img">
                        <img src={banner} className='img-fluid rounded-4' alt="" />
                    </div>
                </div>
            </div>
            {/* Editor Pick */}
            <div className="container my-5">
                <div className="row">
                    <div className="col-lg-8">
                        <h4 className="mb-4 editor-title">Editor's Pick</h4>
                        <div className="col-lg-8">
                            <div className="position-relative mb-3">
                                <img src={editorPack2} className='img-fluid rounded w-100' alt="" />
                                <div className="sport-card position-absolute bg-white p-3 shadow">
                                    <span className="tag food post-span post-span4 post-tag">SPORTS</span>
                                    <h5 className="mt-2">Credit Shouldn’t Affect Health Insurance, Experts Say</h5>
                                    <p className="text-muted small mb-2">Tuesday's primary is the first big test of the legislation,
                                        which was opposed by voting rights groups and Democrats. Struggling</p>
                                    <p className="small text-muted mt-2">by <strong>Ricky</strong> &nbsp; - &nbsp; January 29, 2024 &nbsp; <span>0</span></p>
                                </div>
                            </div>
                        </div>

                        <div className="row g-3">
                            <div className="col-md-4 post-wrap">
                                <img src={editorPack1} className='img-fluid rounded mb-2' alt="" />
                                <span className="post-span post-tag post-span1">FOOD</span>
                                <p className="mb-0 fw-bold mt-2">19 Cold Soup Recipes for Hot Summer Days</p>
                                <small>by Ricky - January 29, 2024</small>
                            </div>
                            <div className="col-md-4 post-wrap">
                                <img src={editorPack3} className='img-fluid rounded mb-2' alt="" />
                                <span className="post-span post-tag post-span2">TECH</span>
                                <p className="mb-0 fw-bold mt-2">Winners of the 2023 the Nature Conservancy any Contest</p>
                                <small>by Ricky - January 29, 2024</small>
                            </div>
                            <div className="col-md-4 post-wrap">
                                <img src={heroPost4} className='img-fluid rounded mb-2' alt="" />
                                <span className="post-span post-tag post-span3">LIFESTYLE</span>
                                <p className="mb-0 fw-bold mt-2">Timeless and Chic Outfits for Your an Endless Wardrobe</p>
                                <small>by Ricky - January 29, 2024</small>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 follow">
                        <h4 className="mb-3">Follow Us</h4>
                        <div className="row">
                            <div className="col-6 mb-2">
                                <div className="social-box facebook d-flex align-items-center gap-3 mb-3">
                                    <i className="ri-facebook-box-line"></i>
                                    <div>
                                        <h5 className="mb-0">Facebook</h5>
                                        <small>23K Likes</small>
                                    </div>
                                </div>
                            </div>
                            <div class="col-6 mb-2">
                                <div class="social-box twitter d-flex align-items-center gap-3 mb-3">
                                    <i class="ri-twitter-fill"></i>
                                    <div>
                                        <h5 class="mb-0">Twitter</h5>
                                        <small>56k Followers</small>
                                    </div>
                                </div>
                            </div>
                            <div class="col-6 mb-2">
                                <div class="social-box youtube d-flex align-items-center gap-3 mb-3">
                                    <i class="ri-youtube-line"></i>
                                    <div>
                                        <h5 class="mb-0">Youtube</h5>
                                        <small>48k Subscribe</small>
                                    </div>
                                </div>
                            </div>
                            <div class="col-6 mb-2">
                                <div class="social-box spotify d-flex align-items-center gap-3 mb-3">
                                    <i class="ri-spotify-line"></i>
                                    <div>
                                        <h5 class="mb-0">Spotify</h5>
                                        <small>14k Followers</small>
                                    </div>
                                </div>
                            </div>
                            <div class="col-6 mb-2">
                                <div class="social-box instagram d-flex align-items-center gap-3 mb-3">
                                    <i class="ri-instagram-line"></i>
                                    <div>
                                        <h5 class="mb-0">Instagram</h5>
                                        <small>4m Followers</small>
                                    </div>
                                </div>
                            </div>
                            <div class="col-6 mb-2">
                                <div class="social-box pinterest d-flex align-items-center gap-3 mb-3">
                                    <i class="ri-pinterest-line"></i>
                                    <div>
                                        <h5 class="mb-0">Pinterest</h5>
                                        <small>59k Followers</small>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="author-card mt-4 text-center border rounded shadow p-5 mt-5">
                            <img src={postAuthor} className='img-fluid' alt="" />
                            <h6 className="mt-2">Hello, I'm James</h6>
                            <p className="small">Lorem ipsum dolor sit amet consectetur. Ut tellus suspendisse nulla
                                aliquam. Risus rutrum tellus eget ultrices pretium.</p>
                            <button className="btn btn-primary btn-sm">About Me</button>
                        </div>
                    </div>
                </div>
            </div>
            {/* Most Read */}
            <div className="container my-5">
                <div className="row">
                    <div className="head-wrap my-3 d-flex justify-content-between align-items-center">
                        <h2>Most Read</h2>
                        <button className="btn">Read More</button>
                    </div>
                </div>
                <div className="row">
                    <div className="col-lg-6">
                        <div className="mr-card-wrap position-relative">
                            <div className="mr-content position-absolute">
                                <span className='post-span  post-span2'>Travel</span>
                                <h3 className="title">Extraordinary Snoqualmie falls and sattle Tour</h3>
                                <p className="small mt-2">by <strong>Ricky</strong> &nbsp; - &nbsp; January 29, 2024 &nbsp; <span>0</span></p>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-3">
                        <div className="post-card">
                            <div className="post-img mr-card-img">
                                <img src={post1} className='img-fluid rounded' alt="" />
                            </div>
                            <div className="post-content mt-3">
                                <span className="post-span post-span1">Food</span>
                                <h2>Who Owns Your Body: 10 Steps to the Best Shape</h2>
                            </div>
                        </div>
                        <div className="post-card">
                            <div className="post-img mr-card-img">
                                <img src={post2} className='img-fluid rounded' alt="" />
                            </div>
                            <div className="post-content mt-3">
                                <span className="post-span post-span3">Travel</span>
                                <h2>The Best Therapy for Your Mind and Soul done</h2>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-3">
                        <div className="post-box-wrap">
                            <div className="post-box-tab d-flex gap-3">
                                <button className={`btn ${activeTab === 'trending' ? 'btn-primary' : 'btn-outline-primary'}`}
                                    onClick={() => setActiveTab('trending')}
                                >Trending News</button>
                                <button className={`btn ${activeTab === 'latest' ? 'btn-primary' : 'btn-outline-primary'}`}
                                    onClick={() => setActiveTab('latest')}
                                >Latest News</button>
                            </div>
                            <div className="mt-5 shadow px-3 py-2 rounded">
                                {postToDisplay.map((post, index) => (
                                    <div className={`post-box d-flex align-items-center gap-2 border-bottom pb-2 ${index === 0 ? 'mt-3' : 'mt-3'}`}
                                        key={index}
                                    >
                                        <div className="post-box-img">
                                            <img src={post.img} className='img-fluid' alt="" />
                                        </div>
                                        <div className="post-box-content">
                                            <span>{post.category}</span>
                                            <p>{post.text}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Category */}
            <div className="container categorys py-5">
                <div className="row g-4">
                    {categories.map((cat, i) => (
                        <div className="col-12 col-md-6 col-lg-3" key={i}>
                            <div className="card text-white border-0 position-relative overflow-hidden"
                                style={{
                                    borderRadius: '16px',
                                    height: '100%',
                                }}>
                                <img src={cat.image}
                                    className='card-img'
                                    style={{
                                        height: '100%',
                                        objectFit: 'cover',
                                        borderRadius: '16px'
                                    }}
                                    alt="" />
                                <div className="card-img-overlay d-flex flex-column justify-content-end text-center bg-dark bg-opacity-50 rounded">
                                    <p className="mb-1 fs-57">{cat.Posts} Posts</p>
                                    <h5 className="card-title fw-bold">{cat.title}</h5>
                                    <button className="btn btn-outline-light btn-sm w-auto mx-auto mt-2 rounded-pill px-4">
                                        See All Post
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            {/* Latest Posts */}
            <div className="container my-5">
                <div className="row">
                    <div className="head-wrap my-3 d-flex justify-content-between align-items-center">
                        <h2>Latest Posts</h2>
                    </div>
                </div>
                <div className="row">
                    <div className="col-lg-8">
                        {Datas.map((Data, index) => (
                            <div key={Data.id} className="card lp-post-card border rounded p-3 my-3 d-flex flex-row align-items-start gap-3">
                                <img src={Data.image} alt={Data.title}
                                    className='rounded img-fluid lp-post'
                                    style={{ width: '280px', height: '200px', objectFit: 'cover' }}
                                />
                                <div className="fex-grow-1">
                                    <span className={`post-span ${Data.tag === 'Lifestyle'
                                        ? 'post-span'
                                        : Data.tag === 'Tech'
                                            ? 'post-span2'
                                            : Data.tag === 'Business'
                                                ? 'post-span3'
                                                : ""
                                        } px-3 py-1 text-uppercase`}>
                                        {Data.tag}
                                    </span>
                                    <h5 className="fw-bold fs-4 my-3">{Data.title}</h5>
                                    <p className="mb-2 text-muted ">{Data.author_date} - <i className="bi bi-chart"></i> 0</p>
                                    <button className="btn btn-light mt-3 rounded-circle border shadow-sm d-flex align-items-center justify-content-center"
                                        style={{ width: "36px", height: '36px' }}
                                    >
                                        <i className="bi bi-arrow-right"></i>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="col-lg-4 lp-right-wrap">
                        <div className="promo-card mb-4">
                            <img src={blogBg} className='img-fluid' alt="" />
                        </div>
                        <div className="search-card">
                            <h4 className="fw-bold">Search</h4>
                            <div className="input-btn d-flex gap-3 mb-4">
                                <input type="text" />
                                <button>Search</button>
                            </div>
                        </div>
                        <div className="trending-post">
                            <h4 className="mb-4">Trending Posts</h4>
                            {[blog1, blog2, blog3, blog4].map((imgSrc, idx) => (
                                <div className="d-flex align-items-center mb-4">
                                    <img src={imgSrc} className='me-3' alt="" />
                                    <div>
                                        <h5 className="mb-1 fw-bold">{
                                            ["Why Organizers Think They Got Creamed", "The surprising benefit of Scary play on way out", "12 food you can eat lot of without getting", "Our company creates with a hobby"][idx]
                                        }</h5>
                                        <small>January 29, 2024</small>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            {/* Recent Posts */}
            <div className="container my-5">
                <div className="row">
                    <div className="head-wrap my-3 d-flex justify-content-between align-items-center">
                        <h2>Recent Posts</h2>
                    </div>
                </div>
                <div className="row">
                    {Datas.map((data) => (
                        <div className="col-lg-6" key={data.id}>
                            <div className="card lp-post-card border rounded p-3 my-3 d-flex flex-row align-items-start gap-3">
                                <img
                                    src={data.image}
                                    alt={data.title}
                                    className="rounded img-fluid lp-post"
                                    style={{ width: "280px", height: "200px", objectFit: "cover" }}
                                />
                                <div className="flex-grow-1">
                                    <span
                                        className={`post-span ${data.tag === 'Lifestyle'
                                            ? 'post-span1'
                                            : data.tag === 'Tech'
                                                ? 'post-span2'
                                                : data.tag === 'Business'
                                                    ? 'post-span3'
                                                    : ''
                                            } px-3 py-1 text-uppercase`}
                                    >
                                        {data.tag}
                                    </span>
                                    <h5 className="fw-bold fs-4 my-3">{data.title}</h5>
                                    <p className="mb-2 text-muted">
                                        {data.author_date} — <i className="bi bi-chat"></i> 0
                                    </p>
                                    <p className="text-muted small mb-0">{data.paragraph}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            {/* Newsletter */}
            <section className="py-5 subscribe norder-top">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6 mb-4 mb-md-5">
                            <h2 className="fw-bold">Get the best blog stories into your inbox!</h2>
                            <form className="d-flex mt-4">
                                <div className="input-group shadow-sm overflow-hidden">
                                    <span className="input-group-text bg-white border-0">
                                        <i className="bi bi-envelope"></i>
                                    </span>
                                    <input type="email" className='form-control border-0' placeholder='Enter Your Email' required />
                                    <button className="btn ab-sub-btn px-4 d-flex align-items-center rounded-pill" type='submit'>
                                        <i className="bi bi-send me-2"></i> SUBSCRIBE
                                    </button>
                                </div>
                            </form>
                        </div>
                        <div className="col-lg-6 text-center">
                            <img src={subscribeImg} className='subscribe-img-fluid' alt="" />
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Index