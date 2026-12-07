import { Link } from "react-router-dom";

const features = [
  {
    icon: "✅",
    title: "Easy to Use",
    desc: "Add, edit, delete and complete tasks in one click.",
  },
  {
    icon: "🎯",
    title: "Stay Focused",
    desc: "Filter by priority and status to focus on what matters.",
  },
  {
    icon: "⏰",
    title: "Never Late",
    desc: "Overdue tasks are highlighted so you never miss a deadline.",
  },
];

const About = () => {
  return (
    <div className="container about-page">
      <div className="tasks-header">
        <span className="logo">💡</span>
        <div>
          <h1>About TaskFlow</h1>
          <p>Your smart way to stay organized</p>
        </div>
      </div>

      <p className="about-desc">
        TaskFlow is a simple and powerful task manager that helps you organize
        your day, track your priorities, and never miss a deadline. Add tasks,
        filter them, and watch your productivity grow!
      </p>

      <div className="about-cards">
        {features.map((f) => (
          <div className="about-card" key={f.title}>
            <span>{f.icon}</span>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>

      <div className="about-tech">
        <h3>Built With</h3>
        <div className="tech-badges">
          <span>React</span>
          <span>JavaScript</span>
          <span>CSS</span>
          <span>Firebase / API</span>
        </div>
      </div>

      <div className="about-me">
        <h3>Made with ❤️ by Amira</h3>
        <p>A student who loves building clean and useful web apps.</p>
      </div>

      <div className="about-actions">
        <Link to="/tasks" className="about-btn">
          Start Now →
        </Link>
        <Link to="/" className="about-btn-outline">
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default About;
