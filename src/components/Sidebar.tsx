import React from 'react';
import {
  IonContent,
  IonHeader,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonMenu,
  IonMenuToggle,
} from '@ionic/react';
import {
  libraryOutline,
  timeOutline,
  gridOutline,
  settingsOutline,
  shareSocialOutline,
  logOutOutline,
} from 'ionicons/icons';
import './Sidebar.css';

const Sidebar: React.FC = () => {
  const menuItems = [
    { title: 'Library', icon: libraryOutline },
    { title: 'History', icon: timeOutline },
    { title: 'Genres', icon: gridOutline },
    { title: 'Settings', icon: settingsOutline },
    { title: 'Share', icon: shareSocialOutline },
    { title: 'Logout', icon: logOutOutline },
  ];

  return (
    <IonMenu contentId="main-content" className="zen-sidebar">
      <IonContent className="ion-no-border" scrollY={false}>
        <div className="sidebar-header">
           <div className="logo-placeholder">
             <span className="zen-logo-small">zen<span className="zen-logo-bold">Stream</span></span>
           </div>
        </div>
        <IonList className="zen-menu-list">
          {menuItems.map((item, index) => (
            <IonMenuToggle key={index} autoHide={false}>
              <IonItem
                button
                routerLink={`/${item.title.toLowerCase()}`}
                routerDirection="none"
                detail={false}
                lines="none"
                className="zen-menu-item"
              >
                <IonIcon slot="start" icon={item.icon} className="zen-icon" />
                <IonLabel className="zen-label">{item.title}</IonLabel>
              </IonItem>
            </IonMenuToggle>
          ))}
        </IonList>
      </IonContent>
    </IonMenu>
  );
};

export default Sidebar;
