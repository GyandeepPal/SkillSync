import React from 'react'
import './Feature.css'
import { FaGithub, FaFolder, FaUsers } from 'react-icons/fa'
import { LuBrainCircuit } from 'react-icons/lu'

const Feature = () => {
    return (
        <section className="Feature">
            
            <div className="SkillSync" >
                <h2>Why Choose SkillSync?</h2>
                <p>Everything you need to build your dream team.</p>
            </div>

            <div className="Cards">
                <div className="icon"><FaUsers /></div>
                <h4>Find Teammates</h4>
                <p>Skills ke according teammates find karo.</p>
            </div>

            <div className="Cards">
                <div className="icon"><FaFolder /></div>
                <h4>Create Projects</h4>
                <p>Apne ideas ko real projects mein badlo.</p>
            </div>

            <div className="Cards">
                <div className="icon"><LuBrainCircuit /></div>
                <h4>Smart Matching</h4>
                <p>Skills, interests aur availability se matching.</p>
            </div>

            <div className="Cards">
                <div className="icon"><FaGithub /></div>
                <h4>Open Source</h4>
                <p>Public projects par contribute karo aur collaborators khojo.</p>
            </div>

        </section>
    )
}

export default Feature