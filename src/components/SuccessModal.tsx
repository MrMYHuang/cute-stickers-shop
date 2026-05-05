type SuccessModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function SuccessModal({ isOpen, onClose }: SuccessModalProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="modal-shell" role="dialog" aria-modal="true" aria-labelledby="success-title">
      <div className="sparkle-field" aria-hidden="true">
        <span>✦</span>
        <span>✧</span>
        <span>✦</span>
        <span>✧</span>
        <span>✦</span>
      </div>
      <div className="success-modal">
        <div className="success-icon" aria-hidden="true">
          ✨
        </div>
        <h2 id="success-title">Payment Successful!</h2>
        <p>✨ Payment Successful! Your stickers are on the way! ✨</p>
        <button className="gradient-button" type="button" onClick={onClose}>
          Shop More Stickers
        </button>
      </div>
    </div>
  );
}
