import { IonButton, IonInput, IonModal, IonTextarea } from "@ionic/react";
import { useState } from "react";


interface Props {
  action: 'Approved' | 'Rejected';
  currentIndex: number;
  sendNote: (currentIndex: number, note: string, action: 'Approved' | 'Rejected') => void
  cancelModal: () => void
}

const Modal: React.FC<Props> = ({action, currentIndex, sendNote, cancelModal}) => {
    
  const [note, setNote] = useState('');

  const saveNote = () => {
    sendNote(currentIndex, note, action);
  }
  const closeModal = () => {
    cancelModal();
  }
  
    return (
        <IonModal isOpen={action? true : false} onDidDismiss={closeModal}>
          <div style={{ padding: 20 }}>
            <h2>{action} Leave</h2>
            <IonInput
              placeholder="Add a note (optional)"
              value={note}
              onIonChange={e => setNote(e.detail.value ?? '')}
            />
            <IonButton expand="block" onClick={saveNote} style={{ marginTop: 10 }}>
              Save
            </IonButton>
            <IonButton expand="block" color="medium" onClick={closeModal} style={{ marginTop: 10 }}>
              Cancel
            </IonButton>
          </div>
        </IonModal>
    )

}

export default Modal;