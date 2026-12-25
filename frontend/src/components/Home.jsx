import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
    return (
        <div className="home">
            <header className="site-header">
                <div className="container header-inner">
                    <p className="logo">Task Manager</p>
                    <nav className="links">
                        <Link to='/signin' id="sign-in" className='sign'>Sign In</Link>
                        <Link to='/signup' id="sign-up" className='sign'>Sign Up</Link>
                    </nav>
                </div>
            </header>
            <main className="container">
                <section className="hero">
                    <div className="hero-copy">
                        <h1>
                            Manage your projects and tasks <span className="gradient-text">without complications</span>
                        </h1>
                        <p>
                            Create boards, assign tasks, and track your team's progress—all in one place. Simple, fast, and always at your fingertips.
                        </p>
                        <div className="hero-actions">
                            <Link to='/signup' className="btn btn-primary">Start for free</Link>
                        </div>
                    </div>
                    <div className="hero-visual">
                        <div className="board">
                            <div className="board-head">
                                <h3>My tasks</h3>
                                <span className="board-add">+</span>
                            </div>
                            <div className="task done">
                                <span className="task-check">✓</span>
                                <span className="task-title">Design the landing page</span>
                                <span className="tag">Design</span>
                            </div>
                            <div className="task">
                                <span className="task-check"></span>
                                <span className="task-title">Review customer feedback</span>
                                <span className="tag blue">Revision</span>
                            </div>
                            <div className="task">
                                <span className="task-check"></span>
                                <span className="task-title">Publish version 1.0</span>
                                <span className="tag">Launch</span>
                            </div>
                        </div>
                        <div className="stat-card">
                            <span className="stat-icon">✓</span>
                            <div>
                                <strong>12/15</strong>
                                <span>Completed tasks</span>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}

export default Home;
