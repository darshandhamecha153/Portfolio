import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faGithub,
  faLinkedin,

} from '@fortawesome/free-brands-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import '../styles/academicbar.css';

const AcademicBar = () => {
  return (
    <div className="academic-bar">
      <a href="mailto:darshandhamecha82@gmail.com" target="_blank" rel="noopener noreferrer" className='email'>
        <FontAwesomeIcon icon={faEnvelope} />
      </a>
      <a href="https://www.linkedin.com/in/darshan-dhamecha-591510339/" target="_blank" rel="noopener noreferrer" className='linkedin'>
        <FontAwesomeIcon icon={faLinkedin} />
      </a>
      <a href="https://github.com/darshandhamecha153" target="_blank" rel="noopener noreferrer">
        <FontAwesomeIcon icon={faGithub} />
      </a>
      {/* <a href="https://scholar.google.com/citations?user=uU-S0zMAAAAJ&hl=en&inst=16061989973938494330" target="_blank" rel="noopener noreferrer" className='google-scholar'>
        <FontAwesomeIcon icon={faGoogleScholar} />
      </a>
      <a href="https://orcid.org/0009-0002-4120-1979" target="_blank" rel="noopener noreferrer" className='orcid'>
        <FontAwesomeIcon icon={faOrcid} />
      </a>
      <a href="https://kaggle.com/subhamshome" target="_blank" rel="noopener noreferrer" className='kaggle'>
        <FontAwesomeIcon icon={faKaggle} />
      </a> */}
    </div>
  );
};

export default AcademicBar;