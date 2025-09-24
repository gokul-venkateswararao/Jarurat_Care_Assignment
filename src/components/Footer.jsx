import React from "react";

function Footer() {
  return (
    <footer className="footer">
      <p>
        <strong className="name">Gokul V</strong> | Aspiring Web Developer
      </p>
      <p>
        📧<a href="mailto:gokulvenkateswararao03@gmail.com">
          gokulvenkateswararao03@gmail.com
        </a>
      </p>
      <p>
        🌐 
        <a 
          href="https://github.com/gokulv2003" 
          target="_blank" 
          rel="noopener noreferrer"
        >
          GitHub
        </a> | 
        <a 
          href="https://www.linkedin.com/in/gokul-venkateswararao/" 
          target="_blank" 
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
      </p>
      <p>© {new Date().getFullYear()} Gokul. All rights reserved.</p>
    </footer>
  );
}

export default Footer;