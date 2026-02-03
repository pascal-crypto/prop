'use client';

import { useRouter } from 'next/navigation';
import { useRef } from 'react';
import Image from 'next/image';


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

        <Image
          src="/love.gif"
          alt="Love"
          width={260}
          height={260}
          priority
          style={styles.gif}
        />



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
    padding: '50px 40px',
    borderRadius: '28px',
    textAlign: 'center',
    width: '90%',
    maxWidth: '420px',
    boxShadow: '0 25px 50px rgba(0,0,0,0.2)',
  },

  gif: {
    display: 'block',
    margin: '0 auto 25px auto',
    animation: 'float 3s ease-in-out infinite',
  },

  title: {
    color: '#ff2e63',
    fontWeight: 700,
    marginBottom: '10px',
  },

  text: {
    fontSize: '20px',
    color: '#222',
    fontWeight: 500,
    marginBottom: '40px',
  },

  buttonBox: {
    position: 'relative',
    height: '140px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '20px',
  },

  yesBtn: {
    padding: '16px 36px',
    borderRadius: '40px',
    border: 'none',
    background: '#ff4d6d',
    color: '#fff',
    fontSize: '18px',
    fontWeight: 600,
    cursor: 'pointer',
    boxShadow: '0 10px 25px rgba(255, 77, 109, 0.45)',
  },

  noBtn: {
    position: 'absolute',
    top: '70px',
    left: '50%',
    transform: 'translateX(-50%)',
    padding: '14px 28px',
    borderRadius: '30px',
    border: 'none',
    background: '#eee',
    fontSize: '16px',
    cursor: 'pointer',
  },

};
