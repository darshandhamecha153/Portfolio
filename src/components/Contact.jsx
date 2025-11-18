import React from 'react';
import '../styles/contact.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot, faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { faFacebook, faInstagram, faMedium, faLinkedin } from '@fortawesome/free-brands-svg-icons';

const Contact = () => {

   const address = [<p>Amrapali Flats, NR, Bhaktinagar, Bapunagar, Ahmedabad, Gujarat 380024</p>];
   
   const email = [<a href="darshandhamecha82.com" target="_blank" rel="noopener noreferrer" className="contact-links">
      <p>darshandhamecha82</p>
   </a>];
   
   const blog = [<a href="https://medium.com/@darshandhamecha82" target="_blank" rel="noopener noreferrer" className="contact-links">
      <p>Personal Blog</p>
   </a>];

   const facebook = [<a href="https://www.facebook.com/darshan.dhamecha.2025" target="_blank" rel="noopener noreferrer" className="contact-links">
      <p>Facebook</p>
   </a>];

   const instagram = [<a href="https://instagram.com/darshandhamecha82" target="_blank" rel="noopener noreferrer" className="contact-links">
      <p>Instagram</p>
   </a>];

   const linkedin = [<a href="https://www.linkedin.com/in/darshan-dhamecha-591510339/" target="_blank" rel="noopener noreferrer" className="contact-links">
      <p>LinkedIn</p>
   </a>];

   return(
      <div className='contact-div-main'>
            <div className='contact-grid'>
               <div className='contact-text'>
                  <div>
                     <div className='contact-item'>
                        <FontAwesomeIcon icon={faLocationDot} />{address}
                     </div>
                     <div className='contact-item'>
                        <FontAwesomeIcon icon={faEnvelope} />{email}
                     </div>
                     <div className='contact-item'>
                        <FontAwesomeIcon icon={faMedium} />{blog}
                     </div>
                     <div className='contact-item'>
                        <FontAwesomeIcon icon={faLinkedin} />{linkedin}
                     </div>
                     <div className='contact-item'>
                        <FontAwesomeIcon icon={faFacebook} />{facebook}
                     </div>
                     <div className='contact-item'>
                        <FontAwesomeIcon icon={faInstagram} />{instagram}
                     </div>
                  </div>
               </div>
               <div className='contact-grid-2'>
                  <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3672.0830047279!2d72.63205!3d23.036768!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e8734d05fe2b7%3A0x9e43e02bdea7e957!2sKhatu%20Shyam%20Mandir%20Bapunagar!5e0!3m2!1sen!2sin!4v1697302800000!5m2!1sen!2sin"
                  title="Map to Khatu Shyam Mandir, Bapunagar"
                  width="600"
                  height="450"
                  className="map-contact"
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade">
                  </iframe>
               </div>
            </div>
     </div>
   )
};
   
export default Contact;