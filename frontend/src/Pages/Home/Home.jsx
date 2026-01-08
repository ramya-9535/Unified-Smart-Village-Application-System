import React from 'react';
import Header from '../../Components/Header/Header.jsx';
import Services from '../../Components/Services/Services.jsx';
import MiddleHome from '../../Components/MiddleHome/MiddleHome.jsx';
import Chatbot from '../../Components/Agribot/Agribot.jsx';

const Home = ({ setShowLogin }) => {
  return (
    <div>
      <Header setShowLogin={setShowLogin} />
      <Services />
      <MiddleHome setShowLogin={setShowLogin} />
      <Chatbot />
    </div>
  );
};

export default Home;
