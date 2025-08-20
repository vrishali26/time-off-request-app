import { Route, useHistory } from 'react-router-dom';
import {
    IonButton,
    IonContent,
    IonHeader,
    IonInput,
    IonItem,
    IonLabel,
    IonList,
    IonPage,
    IonRadio,
    IonRadioGroup,
    IonTitle,
    IonToolbar
} from '@ionic/react';
import { useState } from 'react';

const Home: React.FC = () => {
    const history = useHistory();
    const [role, setRole] = useState<"employee" | "supervisor">("employee");
    const [name, setName] = useState<string>('');
    const [nameError, setNameError] = useState<boolean>(false);

    const handleSubmit = () => {
        if (role === 'employee') {
            if (name) history.push('/employeeView', {name});
            else setNameError(true);
        } else {
            history.push('/supervisorView');
        }
    };
    return (

        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonTitle className="ion-text-center">Leave Management System</IonTitle>
                </IonToolbar>
            </IonHeader>

            <IonContent className="ion-padding">
                {
                    role === 'employee' && (

                        <IonItem>
                            <IonLabel position="floating">Name</IonLabel>
                            <IonInput
                                value={name}
                                onIonChange={e => setName(e.detail.value!)}
                            />
                            { nameError && <span style={{color: 'red'}}>Please enter name</span> }
                        </IonItem>
                    )
                }
                <IonList>
                    <IonRadioGroup value={role} onIonChange={e => setRole(e.detail.value)}>
                        <IonItem>
                            <IonLabel>Employee</IonLabel>
                            <IonRadio slot="start" value="employee" />
                        </IonItem>
                        <IonItem>
                            <IonLabel>Supervisor</IonLabel>
                            <IonRadio slot="start" value="supervisor" />
                        </IonItem>
                    </IonRadioGroup>
                </IonList>

                <IonButton expand="block" onClick={handleSubmit}>Login</IonButton>
            </IonContent>
        </IonPage>
    )
};

export default Home;