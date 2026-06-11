import React from 'react';
import styles from './Home.module.css';

const Home: React.FC = () => {
  return (
    <>
      {/* Hero Section */}
      <section id="hero" className={`${styles.homeSection} ${styles.hero}`}>
        <h1>Welcome to My Cape Cod Disney Inspired Portfolio</h1>
        <p>
          Showcasing my passion for creativity and development, with a touch of coastal charm and magical inspiration.
        </p>
        <a href="#projects" className={styles.heroButton}>View My Work</a>
      </section>

      {/* About Section */}
      <section id="about" className={styles.homeSection}>
        <h2>About Me</h2>
        <p>
          Hello! I'm [Your Name], a passionate [Your Profession/Role] with a love for creating engaging and beautiful digital experiences.
          My journey in development is inspired by the storytelling and immersive environments found in places like Disney's Cape Cod.
          I strive to bring that same attention to detail and user delight into every project I undertake.
          When I'm not coding, you can find me [Your Hobby/Interest].
        </p>
      </section>

      {/* Projects Section */}
      <section id="projects" className={styles.homeSection}>
        <h2>My Projects</h2>
        <div className={styles.projectsGrid}>
          {/* Project Card 1 */}
          <div className={styles.projectCard}>
            <h3>Project Title One</h3>
            <p>A brief description of Project One, highlighting its key features and technologies used. This project demonstrates [skill 1] and [skill 2].</p>
            <a href="https://github.com/yourusername/project-one" target="_blank" rel="noopener noreferrer">View on GitHub</a>
          </div>

          {/* Project Card 2 */}
          <div className={styles.projectCard}>
            <h3>Project Title Two</h3>
            <p>Description for Project Two, focusing on the problem it solves and the impact it made. Technologies: [Tech 1], [Tech 2].</p>
            <a href="https://github.com/yourusername/project-two" target="_blank" rel="noopener noreferrer">View on GitHub</a>
          </div>

          {/* Project Card 3 */}
          <div className={styles.projectCard}>
            <h3>Project Title Three</h3>
            <p>An exciting third project showcasing [unique aspect]. This was a fun challenge involving [challenge] and [solution].</p>
            <a href="https://github.com/yourusername/project-three" target="_blank" rel="noopener noreferrer">View on GitHub</a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={styles.homeSection}>
        <h2>Get in Touch</h2>
        <p>
          Have a project in mind or just want to say hello? Feel free to reach out!
        </p>
        <form className={styles.contactForm}>
          <label htmlFor="name">Name:</label>
          <input type="text" id="name" name="name" required />

          <label htmlFor="email">Email:</label>
          <input type="email" id="email" name="email" required />

          <label htmlFor="message">Message:</label>
          <textarea id="message" name="message" rows={5} required></textarea>

          <button type="submit">Send Message</button>
        </form>
      </section>
    </>
  );
};

export default Home;
