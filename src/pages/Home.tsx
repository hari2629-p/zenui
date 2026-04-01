import React from 'react';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonButton,
  IonIcon,
  IonBadge,
} from '@ionic/react';
import { playSharp, chevronBackOutline, chevronForwardOutline } from 'ionicons/icons';
import './Home.css';

const Home: React.FC = () => {
  return (
    <IonContent fullscreen className="zen-content">
      <div className="hero-container">
        <div className="hero-image-wrapper">
          <img
            src="/assets/image 2.png"
            alt="Little Hearts Billboard"
            className="hero-image"
          />
          <div className="hero-overlay"></div>
        </div>

        <div className="hero-content">
          <div className="hero-details">
            <h1 className="hero-title">
              Little Hearts
              <IonBadge className="rating-badge">U/A 7+</IonBadge>
            </h1>
            <p className="hero-meta">
              2025 • Telugu • Comedy, Romance, Drama
            </p>
            <p className="hero-duration">2h 8m</p>

            <IonButton className="continue-btn" color="primary">
              <IonIcon slot="start" icon={playSharp} />
              Continue watching
            </IonButton>
          </div>
        </div>

        <div className="carousel-nav">
          <div className="nav-arrow nav-left">
            <IonIcon icon={chevronBackOutline} />
          </div>
          <div className="nav-arrow nav-right">
            <IonIcon icon={chevronForwardOutline} />
          </div>
        </div>
      </div>

      {/* Additional sections can be added here (Trending, etc.) */}
    </IonContent>
  );
};

export default Home;
