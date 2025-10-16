import React from 'react';
import { Link } from "react-router-dom";
import subscribeImg from './../assets/subscribe-img.png';

function Contact() {
    return (
        <>
            {/* page Section */}
            <div className="page-section py-3 bg-light border-top border-bottom">
                <div className="container">
                    <span><Link to='/'>Home</Link> &nbsp;|&nbsp; Contact</span>
                </div>
            </div>

            <section className="bg-white">
                <div className="container mt-3 py-3">
                    <div className="row">
                        <div className="col-lg-6">
                            <div className="row">
                                <div className="col-sm-6">
                                    <h6>Office Address</h6>
                                    <div className="d-flex mt-3 gap-3">
                                        <i className="fa-solid fa-location-dot text-primary"></i>
                                        <p className="text-secondary">
                                            The Business Centre 132, My Street Kingston, New York 12401 United States
                                        </p>
                                    </div>
                                </div>

                                <div className="col-lg-6 mt-4 mt-sm-0">
                                    <h6>Call Information</h6>
                                    <div className="d-flex mt-3 gap-3">
                                        <i className="fa-solid fa-mobile-screen-button text-primary"></i>
                                        <p>Phone: <span className="text-secondary">(+1) 234 567 89</span></p>
                                    </div>
                                    <div className="d-flex gap-3">
                                        <i className="fa-solid fa-phone-volume text-primary"></i>
                                        <p>Tel: <span className="text-secondary">+1-541-234-3010</span></p>
                                    </div>
                                    <div className="d-flex gap-3">
                                        <i className="fa-solid fa-envelope text-primary"></i>
                                        <p>Email: <span className="text-secondary">envato@gmail.com</span></p>
                                    </div>
                                </div>
                            </div>


                            <div className="mt-5">
                                <h3>Get in Touch</h3>
                                <p className="mt-3 text-secondary">
                                    Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.
                                </p>

                                <form className="row g-3 mt-4">
                                    <div className="col-md-6">
                                        <input className="form-control p-3 bg-transparent border-secondary text-white shadow-none" placeholder="Name" type="text" />
                                    </div>
                                    <div className="col-md-6">
                                        <input className="form-control p-3 bg-transparent border-secondary text-white shadow-none" placeholder="Email" type="email" />
                                    </div>
                                    <div className="col-md-6">
                                        <input className="form-control p-3 bg-transparent border-secondary text-white shadow-none" placeholder="Phone Number" type="text" />
                                    </div>
                                    <div className="col-md-6">
                                        <input className="form-control p-3 bg-transparent border-secondary text-white shadow-none" placeholder="Website" type="text" />
                                    </div>
                                    <div className="col-12">
                                        <textarea className="form-control bg-transparent border-secondary text-white shadow-none" rows="5" placeholder="Message"></textarea>
                                    </div>
                                    <div className="col-12">
                                        <button className="btn btn-primary px-4 rounded-pill mt-2">Submit</button>
                                    </div>
                                </form>
                            </div>
                        </div>


                        <div className="col-lg-6 mt-4 mt-md-4 d-flex justify-content-center">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d1753.8733743828132!2d73.17867938742748!3d22.34071993011308!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sen!2sin!4v1745666152793!5m2!1sen!2sin"
                                style={{ border: "0px", width: "100%" }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Google Map"
                            ></iframe>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-5 subscribe border-top">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6 mb-4 mb-md-5">
                            <h2 className="fw-bold">Get the best blog stories into your inbox!</h2>
                            <form className="d-flex mt-4">
                                <div className="input-group shadow-sm overflow-hidden">
                                    <span className="input-group-text bg-white border-0">
                                        <i className="bi bi-envelope"></i>
                                    </span>
                                    <input type="email" className="form-control border-0" placeholder="Enter Your Email" required />
                                    <button className="btn ab-sub-btn px-4  d-flex align-items-center rounded-pill" type="submit">
                                        <i className="bi bi-send me-2"></i> SUBSCRIBE
                                    </button>
                                </div>
                            </form>
                        </div>
                        <div className="col-lg-6 text-center">
                            <img src={subscribeImg} alt="Subscribe" className="subcribe-img-fluid" />
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Contact;