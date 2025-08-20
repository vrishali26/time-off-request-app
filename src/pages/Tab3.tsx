import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import ExploreContainer from '../components/CustomField';
import './Tab3.css';

const Tab3: React.FC = () => {
  return (
    <IonPage>
      <IonButtons slot="end" className="ion-padding-end">
              <IonSegment value={role} onIonChange={(e) => setRole((e.detail.value as any) ?? "employee")}>
                <IonSegmentButton value="employee">
                  <IonIcon icon={personCircle} />
                </IonSegmentButton>
                <IonSegmentButton value="supervisor">
                  <IonIcon icon={shieldHalf} />
                </IonSegmentButton>
              </IonSegment>
            </IonButtons>
    </IonPage>
  );
};

export default Tab3;
