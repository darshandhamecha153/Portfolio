import React, { useState } from 'react';
import codepen from '../assets/skills/codepen.png';
import astropy from '../assets/skills/astropy.png';
import figma from '../assets/skills/figma.png';
import cpp from '../assets/skills/cpp.png';
import git from '../assets/skills/git.png';
import ChromaDevtools from '../assets/skills/ChromaDevtools.png';
import Github from '../assets/skills/Github.png';
import JavaScript from '../assets/skills/JavaScript.png';
import matplotlib from '../assets/skills/matplotlib.png';
import sql from '../assets/skills/mssql.png';
import numpy from '../assets/skills/numpy.png';
import opencv from '../assets/skills/opencv.png';
import pandas from '../assets/skills/pandas.png';
import pillow from '../assets/skills/pillow.png';
import Reactjs from '../assets/skills/Reactjs.png';
import pytorch from '../assets/skills/pytorch.png';
import skimage from '../assets/skills/skimage.png';
import sklearn from '../assets/skills/sklearn.png';
import tensorflow from '../assets/skills/tensorflow.png';
import Nextjs from '../assets/skills/Nextjs.png';
import vscode from '../assets/skills/vscode.png';
import '../styles/skills.css';

const languages = [Reactjs, JavaScript, cpp, sql, Nextjs];

const libraries = [tensorflow, pytorch, opencv, sklearn, skimage, astropy, pillow, numpy, pandas, matplotlib];

const tools = [git, Github, ChromaDevtools, codepen, vscode,figma];
const all = [...languages, ...libraries, ...tools];

const labels = {
    [Reactjs]: 'React',
    [JavaScript]: 'JavaScript',
    [cpp]: 'C++',
    [git]: 'Git',
    [astropy]: 'Astropy',
    [Github]: 'Github',
    [matplotlib]: 'Matplotlib',
    [numpy]: 'NumPy',
    [opencv]: 'OpenCV',
    [pandas]: 'Pandas',
    [pillow]: 'Pillow',
    [pytorch]: 'PyTorch',
    [skimage]: 'Scikit-Image',
    [sklearn]: 'Scikit-Learn',
    [tensorflow]: 'TensorFlow',
    [sql]: 'SQL (MS-SQL)',
    [ChromaDevtools]: ' Chroma Devtools',
    [codepen]: 'Codepen',
    [vscode]: 'Visual Studio Code',
    [figma]: 'Figma',
    [Nextjs]: 'Nextjs',
};

const Skills = () => {
const [activeTab, setActiveTab] = useState('languages');

const renderSkillsList = (skillList) => (
    <div className="icon-grid">
    {skillList.map((company, index) => (
        <div className="icon-item" key={index}>
        <img src={company} alt={`Company ${index + 1}`} />
        <div className="label">{labels[company] || 'Label not available'}</div>
        </div>
    ))}
    </div>
);

return (
    <div className="skills">

        <div className="tab-container">
            <div className="tabs">
            <button
                onClick={() => setActiveTab('languages')}
                className={activeTab === 'languages' ? 'active' : ''}
            >
                Languages
            </button>
            <button
                onClick={() => setActiveTab('libraries')}
                className={activeTab === 'libraries' ? 'active' : ''}
            >
                Libraries
            </button>
            <button
                onClick={() => setActiveTab('tools')}
                className={activeTab === 'tools' ? 'active' : ''}
            >
                Tools
            </button>
            <button
                onClick={() => setActiveTab('all')}
                className={activeTab === 'all' ? 'active' : ''}
            >
                All
            </button>
            </div>
            {activeTab === 'languages' && renderSkillsList(languages)}
            {activeTab === 'libraries' && renderSkillsList(libraries)}
            {activeTab === 'tools' && renderSkillsList(tools)}
            {activeTab === 'all' && renderSkillsList(all)}
        </div>
    </div>
    );
};
  
export default Skills;