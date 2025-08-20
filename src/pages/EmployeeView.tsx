import React, { useEffect, useState } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonSegment,
  IonSegmentButton,
  IonLabel,
  IonButton
} from '@ionic/react';
import { useLocation, useHistory } from 'react-router';
import LeaveRequest from '../components/LeaveRequest';
import LeaveDetails from '../components/LeaveDetails';

interface Leave {
  name: string;
  startDate: string;
  endDate: string;
  type: string;
  reason: string;
  status: string;
}

interface LocationState {
  name: string;
}
const EmployeeView: React.FC = () => {
  const history = useHistory();
  const location = useLocation<LocationState>();

  const [selectedTab, setSelectedTab] = useState<'request' | 'details'>('request');
  const { name } = location.state;
  const [leaves, setLeaves] = useState<Leave[]>([]);
  const [employeeLeaves, setEmployeeLeaves] = useState<Leave[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('allLeaves');
    if (stored) setLeaves(JSON.parse(stored));
  }, []);
  
  const handleAddLeave = (leave: Leave) => {
    const updatedLeaves = [...leaves, leave];
    localStorage.setItem('allLeaves', JSON.stringify(updatedLeaves));
    setLeaves(updatedLeaves);
  };

  const handleSignOut = () => {
    history.push('/');
  };

  return (
    <IonPage>
      <IonHeader className='header-wrapper'>
        <IonToolbar>
          <IonTitle>Employee View</IonTitle>
        </IonToolbar>
        <IonButton size="small" style={{ marginRight: 20}} color="danger" onClick={handleSignOut}>
          Sign Out
        </IonButton>
      </IonHeader>

      <IonContent>
        <h2 className="ion-padding">Hello {name}..!</h2>

        <IonSegment
          value={selectedTab}
          onIonChange={e => setSelectedTab(e.detail.value as 'request' | 'details')}
        >
          <IonSegmentButton value="request">
            <IonLabel>Leave Request</IonLabel>
          </IonSegmentButton>
          <IonSegmentButton value="details">
            <IonLabel>Leave Details</IonLabel>
          </IonSegmentButton>
        </IonSegment>

        {selectedTab === 'request' && <LeaveRequest onAddLeave={handleAddLeave} name={name} />}
        {selectedTab === 'details' && <LeaveDetails leaves={leaves.filter((e) => e.name === name)} />}
      </IonContent>
    </IonPage>
  );
};

export default EmployeeView;
