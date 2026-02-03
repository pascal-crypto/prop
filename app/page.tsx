'use client';

import { useRouter } from 'next/navigation';
import { useRef } from 'react';

export default function ValentinePage() {
  const router = useRouter();
  const noBtnRef = useRef<HTMLButtonElement>(null);

  const moveNoButton = () => {
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 150 - 75;

    if (noBtnRef.current) {
      noBtnRef.current.style.transform = `translate(${x}px, ${y}px)`;
    }
  };

  return (
    <main style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Hey My Love 💖</h1>
        <p style={styles.text}>Will you be my Valentine?</p>

        <div style={styles.buttonBox}>
          <button
            style={styles.yesBtn}
            onClick={() => router.push('/yes')}
          >
            Yes 💕
          </button>

          <button
            ref={noBtnRef}
            style={styles.noBtn}
            onMouseEnter={moveNoButton}
            onTouchStart={moveNoButton}
          >
            No 🙈
          </button>
        </div>
      </div>
    </main>
  );
}

const styles: any = {
  container: {
    height: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #ff9a9e, #fad0c4)',
  },
  card: {
  background: '#ffffff',
  padding: '40px',
  borderRadius: '20px',
  textAlign: 'center',
  width: '90%',
  maxWidth: '420px',
  boxShadow: '0 20px 40px rgba(0,0,0,0.18)',
},

 title: {
  color: '#ff2e63',
  fontWeight: 700,
},

text: {
  fontSize: '18px',
  marginBottom: '30px',
  color: '#222',
  fontWeight: 500,
  lineHeight: '1.6',
},

  buttonBox: { position: 'relative', height: '120px' },
  yesBtn: {
    padding: '14px 28px',
    borderRadius: '30px',
    border: 'none',
    background: '#ff4d6d',
    color: '#fff',
    fontSize: '16px',
    cursor: 'pointer',
  },
  noBtn: {
    position: 'absolute',
    top: '60px',
    left: '50%',
    transform: 'translateX(-50%)',
    padding: '14px 28px',
    borderRadius: '30px',
    border: 'none',
    background: '#eee',
    cursor: 'pointer',
  },
};
