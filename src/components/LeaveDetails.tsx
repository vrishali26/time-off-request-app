import { IonBadge, IonContent, IonItem, IonLabel, IonList, IonPage } from "@ionic/react";

interface Leave {
  startDate: string;
  endDate: string;
  type: string;
  reason: string;
  status: string;
  note?: string;
}
const LeaveDetails: React.FC<{ leaves: Leave[] }> = ({ leaves  }) => {
    return (
            <div className="ion-padding">
                <h2>Your Leave Details</h2>
                <IonList>
                    {leaves.map((leave, index) => (

                        <IonItem key={index} lines="full">
                        <IonLabel>
                            <h3>{leave.type} Leave</h3>
                            <p>
                            From: {leave.startDate} To: {leave.endDate}
                            </p>
                            <p>Reason: {leave.reason}</p>
                            {leave.note && <p>Note: {leave.note}</p>}
                            <p>Status: <IonBadge color={leave.status === 'Submitted' ? 'medium' : leave.status === 'Approved' ? 'success' : 'danger'}>
                            {leave.status}
                            </IonBadge></p>
                        </IonLabel>
                        </IonItem>
                    ))}
                </IonList>
                </div>
    );
};

export default LeaveDetails;