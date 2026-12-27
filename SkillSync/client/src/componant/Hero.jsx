import React from 'react'
import './Hero.css'
const Hero = () => {
    return (
        <section className='Hero'>
            <div className="hero-content">
                <span className="hero-badge">
                    ✦ Build Something Amazing
                </span>
                <h1>Find Your Prefect <span>Team</span></h1>
                <h3>Connect. Collaborate. Create.</h3>
                <div className='Cards'>

                </div>
                <p>
                    Connect with talented students, build amazing projects
                    and turn your ideas into reality with SkillSync.
                </p>
                <div className="hero-buttons">
                    <button className="Explore">Explore Projects</button>
                    <button className='Find'>Find Teammates</button>
                </div>
            </div>

            <div className="hero-image">
                {/* Illustration baad mein add karenge */}
            </div>
        </section>
    )
}

export default Hero