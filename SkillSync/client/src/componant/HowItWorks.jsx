import React from 'react'
import './HowItWorks.css'
import { FaUserPlus, FaUsers, FaRocket } from 'react-icons/fa'

const HowItWorks = () => {
    return (
        <section className="HowItWorks">

            <div className="How-heading">
                <h2>How SkillSync Works</h2>
            </div>
                <p className='How-headings' >Three simple steps to build your dream team.</p>

            <div className="steps-container">

                <div className="Cardrs83">
                    <FaUserPlus />
                    <h3>Create Profile</h3>
                    <p>Add your skills and interests.</p>
                </div>

                <div className="Cardrs83">
                    <FaUsers />
                    <h3>Find Teammates</h3>
                    <p>Discover students with matching skills.</p>
                </div>

                <div className="Cardrs83">
                    <FaRocket />
                    <h3>Start Building</h3>
                    <p>Build your team and start collaborating.</p>
                </div>

            </div>
        </section>
    )
}

export default HowItWorks