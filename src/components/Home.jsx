import React from 'react';
import '../styles/home.css';
import AcademicBar from './AcademicBar';
import introImage from '../assets/introImage.png';
import Skills from './Skills';
import Projects from './Projects';
import Contact from './Contact';

const Home = () => {

        const heroText = [
                <div>
                        Diploma IT, B.Tech IT, Rai University,Ahmedabad &nbsp;|&nbsp; Gujarat ,India
                        <div className='academic-hero'>
                                <AcademicBar className='academic-hero' />
                        </div>
                </div>
        ];

        const introText = [
                <p style={{ marginLeft: '10%', marginRight: 0 }}>
                        I am a current <b>B.tech</b> scholar at the <b> Information Tecnology (IT) ,
                        Rai University, Ahmedabab ,Gujarat ,India</b>. I am a front-end Devloper for
                        e-commerce websites.
                        <br /><br />
                        I recently completed my diploma degree in Information Tecnology (<b>Diploma IT</b>) at
                        universities Rai University, Ahmedabab ,Gujarat ,India, graduating with a 8.40/10 GPA and placing second in my batch.
                        I have a passion for building beautiful and functional websites.
                        <br /><br />
                        My academic journey began with a Bachelor of Technology degree from Rai University in Ahmedabad, India, in 2025. 
                        My undergraduate thesis focused on a front-End Devlopment project in the realms of image processing and deep learning, earning 
                        "<i>extraordinary</i>" remarks. This project built upon work I undertook during a summer internship at the prestigious 
                        Indian Statistical Institute.
                        <br /><br />
                </p>
        ];

        return (
                <div className='main-div-home'>
                        <div id='home'>
                                <div className='hero'>
                                        {/* <HeroImage /> */}
                                        <h1>Darshan Dhamecha</h1>
                                        {heroText}
                                </div>
                        </div>

                        <div id='about' className='sections-home' />
                        <div className='about'>
                                <h1 className='home-headers'>Introduction</h1>
                                <div className='intro-grid'>
                                        <div className='intro-img-container'>
                                                <img src={introImage} alt='self-intro' className='intro-image' />
                                        </div>
                                        <div className='intro-text-container'>
                                                {introText}
                                        </div>
                                </div>
                        </div>

                        <div id='skills' className='sections-home' />
                        <div className='skills-main'>
                                <h1 className='home-headers'>Technical Expertise</h1>
                                <Skills />
                        </div>
                        
                        <div id='projects' className='sections-home' />
                        <div style={{ maxWidth: '100vw' }}>
                                <h1 className='home-headers'>Research Projects</h1>
                                <div className='projects-main'>
                                        <Projects />
                                </div>


                        </div>
                        <div id='contact' className='sections-home' />
                        <div className='contact-main'>
                                <h1 className='home-headers'>Contact me</h1>
                                <Contact />
                        </div>
                </div>
        )
};

export default Home;