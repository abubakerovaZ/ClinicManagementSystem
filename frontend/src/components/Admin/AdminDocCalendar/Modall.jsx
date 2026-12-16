import ReactModal from 'react-modal';

const Modall = ({ isOpen, onRequestClose, children, className, overlayClassName }) => {
    return (
        <ReactModal
            isOpen={isOpen}
            onRequestClose={onRequestClose}
            className={className}
            overlayClassName={overlayClassName}
        >
            {children}
        </ReactModal>
    );
};

export default Modall;