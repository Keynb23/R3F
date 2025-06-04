import { useEffect, useState } from 'react';

export default function ClickToStart() {
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const handleClick = () => {
      setStarted(true);
      document.body.requestPointerLock();
    };

    if (!started) {
      window.addEventListener('click', handleClick);
    }

    return () => window.removeEventListener('click', handleClick);
  }, [started]);

  if (started) return null;

  return (
    <div
      style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        background: 'rgba(0, 0, 0, 0.8)',
        color: 'white',
        padding: '20px',
        borderRadius: '10px',
        zIndex: 1000,
        textAlign: 'center',
      }}
    >
      Click to enter the haunted house
    </div>
  );
}
