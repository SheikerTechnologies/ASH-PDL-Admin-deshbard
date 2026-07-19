import ConfirmDialog from '../ConfirmDialog';

export default function DeleteDialog({ isOpen, title, message, onConfirm, onCancel }) {
  return (
    <ConfirmDialog
      isOpen={isOpen}
      title={title}
      message={message}
      onConfirm={onConfirm}
      onCancel={onCancel}
    />
  );
}
