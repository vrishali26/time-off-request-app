import { IonBadge, IonButton, IonContent, IonHeader, IonItem, IonLabel, IonList, IonPage, IonTitle, IonToolbar } from '@ionic/react';

import './SupervisorView.css';
import { useHistory } from 'react-router';
import { useEffect, useState } from 'react';
import Modal from '../components/common/Modal';

interface Leave {
  name: string;
  startDate: string;
  endDate: string;
  type: string;
  reason: string;
  status?: 'Submitted' | 'Approved' | 'Rejected';
  note?: string;
}

const SupervisorView: React.FC = () => {
  const history = useHistory();
  const [leaves, setLeaves] = useState<Leave[]>([]);
  const [action, setAction] = useState<'Approved' | 'Rejected'>();
  const [currentIndex, setCurrentIndex] = useState<number>();
  const [modalOpen, setModalOpen] = useState<boolean>(false);

  useEffect(() => {
    const stored = localStorage.getItem('allLeaves');
    if (stored) setLeaves(JSON.parse(stored));
  }, []);

  const updateStatus = (index: number, status: 'Approved' | 'Rejected') => {
    setAction(status);
    setCurrentIndex(index);
    if (action && currentIndex) setModalOpen(true);

  };
  const addNote = (index: number, note: string, status: 'Approved' | 'Rejected') => {
    
    const updated = [...leaves];
    updated[index].status = status;

    updated[index].note = note;
    
    localStorage.setItem('allLeaves', JSON.stringify(updated));
    setLeaves(updated);
    setModalOpen(false);
  }
  
  const cancelModal = () => {
    setModalOpen(false);
  }

  const handleSignOut = () => {
    history.push('/');
  };

  return (
    <IonPage>
      <IonHeader className='header-wrapper'>
        <IonToolbar>
          <IonTitle>Supervisor View</IonTitle>
        </IonToolbar>
        <IonButton size="small" style={{ marginRight: 20}} color="danger" onClick={handleSignOut}>
          Sign Out
        </IonButton>
      </IonHeader>

      <IonContent>
        

        <IonList>
          {leaves.length === 0 ? (
            <IonItem>No leave requests available</IonItem>
          ) : (
            leaves.map((leave, index) => (
              <IonItem key={index} lines="full">
                <IonLabel>
                  <h3>{leave.type} Leave</h3>
                  <p>Employee Name: {leave.name}</p>
                  <p>
                    From: {leave.startDate} To: {leave.endDate}
                  </p>
                  <p>Reason: {leave.reason}</p>
                  <p>Status: <IonBadge color={leave.status === 'Submitted' ? 'medium' : leave.status === 'Approved' ? 'success' : 'danger'}>
                    {leave.status}
                  </IonBadge></p>
                </IonLabel>
                {leave.status === 'Submitted' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    <IonButton color="success" size="small" onClick={() => updateStatus(index, 'Approved')}>
                      Approve
                    </IonButton>
                    <IonButton color="danger" size="small" onClick={() => updateStatus(index, 'Rejected')}>
                      Reject
                    </IonButton>
                  </div>
                )}
              </IonItem>
            ))
          )}
        </IonList>
        { modalOpen && <Modal cancelModal={cancelModal} sendNote={addNote} action={action} currentIndex={currentIndex} /> }
      </IonContent>
    </IonPage>
  );
};

export default SupervisorView;
