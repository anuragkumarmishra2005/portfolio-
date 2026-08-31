import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My projects <span>&</span>
          <br />
          experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>

          {/* Chat Buddy AI */}
          <div className="career-info-box">
            <div className="career-info-left">
              <div className="career-role">
                <h4>Chat Buddy AI</h4>
                <h5>React 18, TypeScript, Vite, Groq API</h5>
                <h5 className="career-location">Personal Project</h5>
              </div>
              <h3>2024</h3>
            </div>
            <div className="career-info-right">
              <p>
                Built a sleek, ChatGPT-style web app using React 18, TypeScript,
                and Vite with Tailwind CSS and Framer Motion for a polished,
                responsive UI.
              </p>
              <p>
                Integrated Groq API (Llama 3.1) for ultra-fast AI inference
                using real-time Server-Sent Events (SSE) streaming. Persisted
                full chat history and API keys in localStorage. Rendered rich AI
                responses with react-markdown and KaTeX support.
              </p>
            </div>
          </div>

          {/* Student Performance Prediction */}
          <div className="career-info-box">
            <div className="career-info-left">
              <div className="career-role">
                <h4>Student Performance Predictor</h4>
                <h5>Python, scikit-learn, Streamlit, pandas</h5>
                <h5 className="career-location">Personal Project</h5>
              </div>
              <h3>2024</h3>
            </div>
            <div className="career-info-right">
              <p>
                Preprocessed a student dataset by handling missing values,
                encoding categorical features, and normalizing data. Trained and
                compared ML models — Logistic Regression, Random Forest, and
                Decision Tree — to select the best performer.
              </p>
              <p>
                Deployed an interactive Streamlit dashboard where users input
                student data and receive instant grade predictions. Visualized
                feature importance and model accuracy metrics.
              </p>
            </div>
          </div>

          {/* Music Streaming App */}
          <div className="career-info-box">
            <div className="career-info-left">
              <div className="career-role">
                <h4>Music Streaming App</h4>
                <h5>Python, Flask, JavaScript, MySQL, HTML/CSS</h5>
                <h5 className="career-location">Spotify-Inspired · Personal Project</h5>
              </div>
              <h3>2023</h3>
            </div>
            <div className="career-info-right">
              <p>
                Designed a modern responsive UI with sidebar navigation, a
                persistent player bar, and playlist management inspired by
                Spotify. Implemented audio playback controls: play/pause,
                next/previous track, volume slider, and dynamic seek bar.
              </p>
              <p>
                Built a Flask REST backend to manage users, songs, albums,
                playlists, and liked songs. Added user authentication
                (register/login/logout) and a full search feature to find songs
                and artists.
              </p>
            </div>
          </div>

          {/* Academic Experience */}
          <div className="career-info-box">
            <div className="career-info-left">
              <div className="career-role">
                <h4>Academic &amp; Competitive Programming</h4>
                <h5>KR Mangalam University · BCA</h5>
                <h5 className="career-location">Gurugram, Haryana</h5>
              </div>
              <h3>ONGOING</h3>
            </div>
            <div className="career-info-right">
              <p>
                Active competitive programmer on LeetCode and GeeksforGeeks,
                regularly solving DSA problems across arrays, trees, graphs, and
                dynamic programming.
              </p>
              <p>
                Applied programming knowledge through coursework, self-initiated
                projects, and online learning platforms. Participated in
                inter-college coding events and online hackathons. Consistent
                GitHub activity with multiple project repositories.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
