import React from 'react';
import {
  IonHeader,
  IonToolbar,
  IonButtons,
  IonMenuButton,
  IonIcon,
  IonSearchbar,
  IonAvatar,
  IonTitle,
} from '@ionic/react';
import { settingsSharp } from 'ionicons/icons';
import './Header.css';

const Header: React.FC = () => {
  return (
    <IonHeader className="zen-header ion-no-border">
      <IonToolbar className="zen-toolbar">
        <IonButtons slot="start" className="zen-buttons-left">
          <IonMenuButton />
          <IonIcon icon={settingsSharp} className="zen-header-icon" />
        </IonButtons>

        <div className="search-container">
          <IonSearchbar
            placeholder=""
            className="zen-searchbar"
            inputmode="search"
          />
        </div>

        <IonButtons slot="end" className="zen-buttons-right">
          <span className="zen-logo">
            zen<span className="zen-logo-bold">Stream</span>
          </span>
          <IonAvatar className="zen-avatar">
            <img alt="profile" src="https://ionicframework.com/docs/img/demos/avatar.svg" />
          </IonAvatar>
        </IonButtons>
      </IonToolbar>
    </IonHeader>
  );
};

export default Header;
