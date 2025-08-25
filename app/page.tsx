import React from 'react';

export default function Home() {
  return (
    <div className="body">
      <header>
        <nav>
          <img src="/images/logo.png" alt="" className="logo-img" />
          <a href="#Home" className="flex-item">Home</a>
          <a href="#skills" className="flex-item">Skills</a>
          <a href="#education" className="flex-item">Education</a>
          <a href="#certifications" className="flex-item">Certifications</a>
          <a href="#projects" className="flex-item">Projects</a>
          <a href="https://leetcode.com/u/Aaysha_Sheikh/" className="flex-item">Leetcode</a>
          <a href="/cv.pdf" download="Aaysha_Sheikh_CV.pdf">
            <button id='download_butn'>Download CV</button>
          </a>
        </nav>
      </header>

      <main>
        <section className="hero-section-container" id='Home'>
          <div className="hero-section-text">
            <span id="intro-1" className="intro">Hi I am</span>
            <p id="intro-2" className="intro">Aaysha Sheikh</p>
            <p id="intro-3" className="intro">Data Analyst</p>
            <p id="intro-4" className="intro">& Vibe Coder</p>
            <p id="intro-5">A passionate learner exploring Data Science, Data Analytics and Web Development. I enjoy turning data into insights and building simple, impactful solutions. This portfolio highlights my projects and journey as I grow my skills.</p>
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=sheikhaaysha927@gmail.com" 
               target="_blank" 
               rel="noopener noreferrer"
               className="px-6 py-3 rounded-xl bg-green-500 text-white font-semibold shadow hover:bg-green-600 transition">
              <button>Hire me</button>
            </a>
          </div>
          <div className="hero-section-image">
            {/* <div className="rectangle"></div> */}
            <img src="/images/profileimage.png" alt="" className="hero-img" />
            <div className="social">
              <a href="https://mail.google.com/mail/?view=cm&fs=1&to=sheikhaaysha927@gmail.com" 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="px-6 py-3 rounded-2xl bg-blue-500 text-white font-semibold shadow hover:bg-blue-600 transition"><img src="/images/mail-icon.png" alt="" title='Email' className='links'/></a>
              <a href="https://www.linkedin.com/in/aaysha-sheikh-b1118123a" target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-2xl bg-blue-700 text-white font-semibold shadow hover:bg-blue-800 transition"><img src="/images/linkedin.png" alt="" id="social-img" title='LinkedIn' className='links' /></a>
              <a href="https://ijcrt.org/viewfulltext.php?&p_id=IJCRT2506861"><img src="/images/advertising.png" alt="" title='Publication' className='links' /></a>
            </div>
          </div>
        </section>

        <section className="section-2" id='skills'>
          {/* <div className="section-2-item">
            <div className="rectangle-2"></div>
            <img src="/images/Boy-2.png" alt="" className="hero-img-2" />
          </div> */}
          <div className="section-2-item">
            <p id="about-1">Skills</p>
            <p id="about-2">Fun fact: This portfolio was built entirely with the help of AI-powered tools ✨ — from design to code (React, components, and styling). I believe in embracing innovation, and using AI as a teammate makes the creative process faster, more fun, and more impactful.</p>
            <div id="section-2-div">
              <div className="section-2-div-item">
                <p>Data Analysis (Python, SQL, Excel, Tableu, Power BI)</p>
                <img src="/images/line.png" alt="" className="line-img" />
              </div>
              <div className="section-2-div-item">
                <p>Data Science (Statistics, Machine Learning)</p>
                <img src="/images/line-2.png" alt="" className="line-img" />
              </div>
              <div className="section-2-div-item">
                <p>Frontend (HTML, CSS, Javascript)</p>
                <img src="/images/line-3.png" alt="" className="line-img" />
              </div>
              <div className="section-2-div-item">
                <p>Backend (Python, Django, Flask)</p>
                <img src="/images/line-4.png" alt="" className="line-img" />
              </div>
              <div className="section-2-div-item">
                <p>Vibe Coding (Gen AI, Genarative tools and Development)</p>
                <img src="/images/line-4.png" alt="" className="line-img" />
              </div>
            </div>
          </div>
        </section>

        <section className="section-3" id='education'>
          <p className="section-3-item-1">Education</p>
          {/* <p className="section-3-item-2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus accusamus aspernatur illo <br/>maiores ut nisi,  soluta autem molestiae aliquam dolorum.</p> */}
          <div id="section-3-item-3">
            <div className="section-3-item-3-1">
              <img src="/images/dbatu-logo.jpeg" alt="" className="sec-3-img"/>
              <p className="sec-3-para-1">B.Tech CSE</p>
              <p className="sec-3-para-2" >2021-2025</p>
              <p className="sec-3-para-2" >Dr. Babasaheb Ambedkar Technological University</p>
            </div>
            <div className="section-3-item-3-1">
              <img src="/images/kgn-logo.jpg" alt="" className="sec-3-img" />
              <p className="sec-3-para-1">XIIth</p>
              <p className="sec-3-para-2" >2019-2021</p>
              <p className="sec-3-para-2" >KGN Jr. College</p>
            </div>
            <div className="section-3-item-3-1">
              <img src="/images/school.png" alt="" className="sec-3-img" id="app-img" />
              <p className="sec-3-para-1">Xth</p>
              <p className="sec-3-para-2" >2018-2019</p>
              <p className="sec-3-para-2" >Ideal English Medium High School</p>
            </div>
          </div>
        </section>

         <section className="section-3" id='certifications'>
          <p className="section-3-item-1">Certifications</p>
          {/* <p className="section-3-item-2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus accusamus aspernatur illo <br/>maiores ut nisi,  soluta autem molestiae aliquam dolorum.</p> */}
          <div id="section-3-item-3">
            <div className="section-3-item-3-1">
              <img src="/images/the_skillians_logo.jpeg" alt="" className="sec-3-img" />
              <p className="sec-3-para-1">Data Science</p>
              <p className="sec-3-para-2" >Nine months bootcamp from The Skillian</p>
            </div>
            <div className="section-3-item-3-1">
              <img src="/images/micro-logo.jpeg" alt="" className="sec-3-img" id='sec-3-img-id'/>
              <p className="sec-3-para-1">Web Development</p>
              <p className="sec-3-para-2" >Microsoft Student Ambassador program</p>
            </div>
            <div className="section-3-item-3-1">
              <img src="/images/ibm.png" alt="" className="sec-3-img" id="app-img" />
              <p className="sec-3-para-1">Databased and SQL</p>
              <p className="sec-3-para-2" >Databases and SQL for Data science with Python</p>
            </div>
            <div className="section-3-item-3-1">
              <img src="/images/Udemy-Logo.png" alt="" className="sec-3-img" id='udemy-img' />
              <p className="sec-3-para-1">Full Stack</p>
              <p className="sec-3-para-2" >Full stack with Python from Udemy</p>
            </div>
          </div>
        </section>

        <section className="section-4" id='projects'>
          <span>My Projects</span>
          {/* <p id="sec-4-para">Lorem ipsum dolor sit amet consectetur, adipisicing elit. , nesciunt saepe<br/> ommodi magnam assumenda corrupti voluptate accusantium.</p> */}
          {/* <div className="div-container-1">
            <div className="container-items" id="container-item-1">All</div>
            <div className="container-items" id="container-item-2">UI/UX</div>
            <div className="container-items" id="container-item-3">Web Designing</div>
            <div className="container-items" id="container-item-4">App Designing</div>
            <div className="container-items" id="container-item-5">Graphic Designing</div>
          </div> */}
          <div className="div-container-2">
            <div>
              <img src="/images/stylesync.png" alt="" id="project-img"/>
              <p>StyleSync: A Frontend project</p>
            </div>
            <div>
              <img src="/images/ML.png" alt="" id="project-img"/>
              <p>Comparative Analysis of Tree Based Learning and Deep Learning for STD Prediction: Innovative Approach</p>
            </div>
          </div>
        </section>

        {/* <section className="section-5">
          <span>Testimonials</span>
          <p id="sec-5-para">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quasi perferendis a laudantium. <br/> Lorem ipsum dolor sit amet consectetur.</p>
          <div className="sec-5-div-1">
            <div className="sec-5-flex-item-1"></div>
            <div className="sec-5-flex-item-2"></div>
            <div className="sec-5-flex-item-3"></div>
          </div>
          <img src="/images/scroll.png" alt="" id="scroll-img"/>
        </section>

        <section className="section-6">
          <span>Lets Design Together</span>
          <p id="sec-5-para">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quasi perferendis a laudantium. <br/> Lorem ipsum dolor sit amet consectetur.</p>
          <div id="form">
            <input type="email" placeholder="Enter Your Email" id="inp-email"  />
            <button id="cm">Contact Me</button>
          </div>
        </section> */}
      </main>

      <footer>
        <section className="foot-sec-1">
          <img src="/images/logo.png" alt="" id="logo-img-foot"/>
          {/* <div className="foot-div">
            <a href="#" className="flex-item">Home</a>
            <a href="#" className="flex-item">Skills</a>
            <a href="#" className="flex-item">Services</a>
            <a href="#" className="flex-item">Projects</a>
            <a href="#" className="flex-item">Testimonials</a>
            <a href="#" className="flex-item">Contacts</a>
          </div> */}
          {/* <img src="/images/social.png" alt="" id="social-img"/> */}
        </section>
        <div id="footer"><p><span id="mum-span">&copy; 2023 </span> <span id="mumair"> Aaysha </span> <span id="mum-span"> All Rights Reserved, Inc</span></p></div>
      </footer>
    </div>
  );
}
