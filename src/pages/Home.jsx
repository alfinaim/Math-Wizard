import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { BookOpen, Sparkles, BarChart3, User, Sigma, Calculator } from 'lucide-react';

import OperationCard from '../components/math/OperationCard';
import Avatar from '../components/avatar/Avatar';

import './Home.css';

export default function Home() {
  const navigate = useNavigate();
  const [avatar, setAvatar] = useState(null);

  const operations = ['addition', 'subtraction', 'multiplication', 'division', 'fractions', 'decimals'];

  return (
    <div className="home">
      <div className="home__container">

        <div className="home__header">
          <button className="home__header-button"
            onClick={() => navigate('/AvatarCustomize')}>
            <User className="home__header-icon" />
            Customize Avatar
          </button>
          <button className="home__header-button"
            onClick={() => navigate('/Stats')} >
            <BarChart3 className="home__header-icon" />
            View Stats
          </button>
        </div>

        <div className="hero__container">
          {avatar && (
            <div className="hero__avatar">
              <Avatar
                character={avatar.selected_character}
                color={avatar.selected_color}
                size="lg"
              />
            </div>
          )}
          <div className="hero__title-container">
            <Sparkles className="hero__title-icon text-color__purple" />
            <h1 className="hero__title">
              Math Adventure
            </h1>
            <Calculator className="hero__title-icon text-color__pink" />
          </div>
          <p className="hero__subtitle">
            Choose your math challenge and start learning!
          </p>
        </div>

        <div className="hero__operations">
          {operations.map((operation, index) => (
            <div className={`operation delay-${index}`}>
              <OperationCard
                operation={operation}
                onClick={() => navigate(`/Game?operation=${operation}`)}
              />
            </div>
          ))}
        </div>

        <div className="home__footer">
          <div className="home__footer-buttons">
            <button className="home__footer-button home__footer-button-orange"
              onClick={() => navigate('/Adventure')}>
              🗺️ Adventure Mode
            </button>
            <button
              onClick={() => navigate('/EndlessMode')}
              className="home__footer-button home__footer-button-purple">
              ♾️ Endless Mode
            </button>
            <button
              onClick={() => navigate('/Game?mode=timed')}
              className="home__footer-button home__footer-button-blue">
              ⏰ Timed Challenge
            </button>
          </div>
          <div className="home__instructions-container">
            <p className="home__instructions">
              🎮 Choose a game mode or pick an operation above!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}