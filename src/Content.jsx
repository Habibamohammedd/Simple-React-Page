import react from './assets/reactjs-icon 2.png'

function Content() {
  return (
    <div className="content">
      <h2>Fun facts about React</h2>
      <ul className="blue-list">
        <li>Was first released in 2013</li>
        <li>Was originally created by Jordan Walke</li>
        <li>Has well over 200K stars on GitHub</li>
        <li>Is maintained by Meta</li>
        <li>Powers thousands of enterprise apps, including mobile apps</li>
      </ul>
      <div className="imageContent">
        <img src={react} alt="react in body" />
      </div>
    </div>
  );
}

export default Content;
