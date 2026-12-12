const interests = [
  { number: "01", title: "Technology & AI", text: "Making digital tools, programming and emerging technologies accessible through practical learning." },
  { number: "02", title: "Meditation & Mindfulness", text: "Encouraging calm attention, self-awareness and a balanced approach to everyday life." },
  { number: "03", title: "Techno-Spiritual Training", text: "Bringing technology skills and inner development together for more conscious, capable learners." }
];

export default function Home() {
  return (
    <main>
      <nav className="nav wrap">
        <a className="brand" href="#home">ST<span>.</span></a>
        <div className="navlinks">
          <a href="#about">About</a><a href="#focus">Focus Areas</a><a href="#resources">Resources</a><a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero wrap" id="home">
        <div className="hero-copy">
          <p className="eyebrow">EDUCATION · TECHNOLOGY · INNER GROWTH</p>
          <h1>Technology with purpose.<br /><em>Wisdom with awareness.</em></h1>
          <p className="intro">I’m Shekhar Todkar — an educator with 20+ years of experience, exploring how technology and spiritual practices can support thoughtful learning and meaningful living.</p>
          <div className="actions">
            <a className="btn primary" href="#contact">Connect with me <span>↗</span></a>
            <a className="text-link" href="#focus">Explore my approach ↓</a>
          </div>
        </div>
        <div className="hero-art" aria-label="Abstract illustration representing technology and mindfulness">
          <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
          <div className="sun"><span>∞</span></div>
          <div className="art-label label-top">THOUGHTFUL TECHNOLOGY</div>
          <div className="art-label label-bottom">MINDFUL LIVING</div>
          <div className="spark spark-one">✳</div><div className="spark spark-two">✦</div>
        </div>
      </section>

      <section className="credentials">
        <div className="wrap credential-grid">
          <div><strong>20+</strong><span>Years of experience</span></div>
          <div><strong>Educator</strong><span>Assistant Professor</span></div>
          <div><strong>Techno-Spiritual</strong><span>Learning focus</span></div>
        </div>
      </section>

      <section className="section wrap" id="about">
        <div className="section-kicker">01 / ABOUT</div>
        <div className="about-grid">
          <h2>Helping people grow<br />in a changing world.</h2>
          <div className="about-text">
            <p>I am <strong>Shekhar Todkar</strong>, an Assistant Professor passionate about education, computing and human development. With more than two decades of professional experience, I value learning that develops both competence and clarity.</p>
            <p>My techno-spiritual approach connects practical technology education with values such as awareness, balance, compassion and responsible action. The goal is simple: use technology intelligently while staying connected to what makes us human.</p>
          </div>
        </div>
      </section>

      <section className="focus-section" id="focus">
        <div className="wrap">
          <div className="section-kicker">02 / AREAS OF FOCUS</div>
          <div className="focus-heading"><h2>Two dimensions.<br /><em>One integrated journey.</em></h2><p>Building capable minds and grounded individuals through learning, practice and reflection.</p></div>
          <div className="cards">
            {interests.map((item) => <article className="focus-card" key={item.number}>
              <span className="card-number">{item.number}</span><h3>{item.title}</h3><p>{item.text}</p><span className="card-arrow">↗</span>
            </article>)}
          </div>
        </div>
      </section>

      <section className="section wrap" id="resources">
        <div className="section-kicker">03 / LEARNING RESOURCES</div>
        <div className="resource-heading"><h2>Learn. Practice.<br /><em>Explore further.</em></h2><p>A couple of starting points for technology learning and spiritual exploration.</p></div>
        <div className="resource-list">
          <a href="https://www.tutorialspoint.com/python/" target="_blank" rel="noreferrer" className="resource">
            <span className="resource-icon">⌘</span><span><b>Python Learning</b><small>Tutorials, concepts and programming practice</small></span><span className="external">↗</span>
          </a>
          <a href="https://www.artofliving.org/" target="_blank" rel="noreferrer" className="resource">
            <span className="resource-icon">ॐ</span><span><b>Art of Living</b><small>Meditation, yoga, wisdom and well-being</small></span><span className="external">↗</span>
          </a>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="wrap contact-inner">
          <div><div className="section-kicker light">04 / GET IN TOUCH</div><h2>Let’s create a more<br /><em>conscious future.</em></h2><p>For techno-spiritual training, academic collaboration, workshops or meaningful conversations, feel free to reach out.</p></div>
          <div className="contact-card">
            <span className="contact-label">EMAIL</span><a href="mailto:sntodkar@gmail.com">sntodkar@gmail.com</a>
            <span className="contact-label">PHONE</span><a href="tel:+917038258455">+91 70382 58455</a>
            <a className="btn light-btn" href="mailto:sntodkar@gmail.com?subject=Techno-Spiritual%20Training%20Enquiry">Send an enquiry ↗</a>
          </div>
        </div>
      </section>
      <footer className="wrap footer"><a className="brand" href="#home">ST<span>.</span></a><span>© {new Date().getFullYear()} Shekhar Todkar. Built for learning and growth.</span><a href="#home">Back to top ↑</a></footer>
    </main>
  );
}
