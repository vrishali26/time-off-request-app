import { IonButton, IonInput, IonItem, IonLabel, IonSelect, IonSelectOption } from "@ionic/react";
import { useState } from "react";

interface Leave {
  name: string;
  startDate: string;
  endDate: string;
  type: string;
  reason: string;
  status: string;
}

interface Props {
  name: string;
  onAddLeave: (leave: Leave) => void;
}
const LeaveRequest: React.FC<Props> = ({name, onAddLeave }) => {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [type, setType] = useState('');
    const [reason, setReason] = useState<string>('');


    const handleSubmit = () => {
    if (startDate && endDate && type && reason) {
      onAddLeave({ name, startDate, endDate, type, reason, status:'Submitted' });
      setStartDate('');
      setEndDate('');
      setType('');
      setReason('');
      alert('Leave request submitted!');
    } else {
      alert('Please fill all fields.');
    }
    };

    return (
            <div className="ion-padding">
                <h2>Hello, Submit Leave Request 📝</h2>
                <IonItem>
        <IonLabel position="floating">Start Date</IonLabel>
        <IonInput
          type="date"
          value={startDate}
          onIonChange={e => setStartDate(e.detail.value ?? '')}
        />
      </IonItem>

      <IonItem>
        <IonLabel position="floating">End Date</IonLabel>
        <IonInput
          type="date"
          value={endDate}
          onIonChange={e => setEndDate(e.detail.value ?? '')}
        />
      </IonItem>

      <IonItem>
        <IonLabel>Time Off Type</IonLabel>
        <IonSelect
          value={type}
          placeholder="Select Type"
          onIonChange={e => setType(e.detail.value)}
        >
          <IonSelectOption value="Vacation">Vacation</IonSelectOption>
          <IonSelectOption value="Sick">Sick</IonSelectOption>
          <IonSelectOption value="Personal">Personal</IonSelectOption>
        </IonSelect>
      </IonItem>

      <IonItem>
        <IonLabel position="floating">Reason</IonLabel>
        <IonInput
          value={reason}
          onIonChange={e => setReason(e.detail.value ?? '')}
        />
      </IonItem>
                <IonButton expand="block" onClick={handleSubmit}>
                    Submit Request
                </IonButton>
            </div>
    );
};

export default LeaveRequest;